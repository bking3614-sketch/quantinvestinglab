# -*- coding: utf-8 -*-
"""
sec_10q.py - [10-Q] 미국 상장 기업 SEC EDGAR(10-Q / 10-K / 8-K) 12개 분기 재무·AI 브리핑 엔진
- Blueprint: sec_10q_bp (url_prefix="/api/sec_10q")
- 데이터 저장: data/sec_10q/ (Vercel 등 읽기 전용 환경에서는 /tmp/sec_10q/ 자동 폴백)
- SEC EDGAR API: API 키 불필요, User-Agent 필수, 초당 10회 이하(보수적으로 최소 0.15초 간격)
- AI 브리핑: my_dart.py의 Gemini API(1순위) -> Antigravity CLI agy(2순위) -> none(3순위) 재사용
  ※ Claude / Anthropic 호출은 일절 포함하지 않습니다.
"""
from __future__ import annotations

import csv
import datetime as dt
import json
import logging
import math
import os
import re
import threading
import time
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import requests
from flask import Blueprint, jsonify, request

import my_dart

logger = logging.getLogger(__name__)

sec_10q_bp = Blueprint("sec_10q_bp", __name__, url_prefix="/api/sec_10q")

_BASE_DIR = Path(__file__).resolve().parent
_MEMORY_CACHE: Dict[str, Any] = {}
_CACHE_LOCK = threading.RLock()
_TICKER_MAP_LOCK = threading.RLock()
_RATE_LOCK = threading.Lock()
_LAST_SEC_REQ_TS = 0.0
_MIN_SEC_INTERVAL = 0.15  # <= 6.6 req/s (SEC ceiling 10 req/s)
_US_BRIEF_LOCK = threading.Lock()
_US_BRIEF_INFLIGHT: Dict[str, threading.Event] = {}
_US_BRIEF_RESULT: Dict[str, Dict[str, Any]] = {}
_US_COOLDOWN_UNTIL: Dict[str, float] = {}
_US_COOLDOWN_SEC = 60.0

DEFAULT_USER_AGENT_FALLBACK = "MyQuantInvestingLabs contact@example.com"

# 기본 미국 관심 기업 5곳 (서로 다른 결산월 & Amazon 특수 영업비용 구조 포함)
DEFAULT_US_COMPANIES: List[Dict[str, Any]] = [
    {"ticker": "AAPL", "name": "Apple Inc.", "name_kr": "애플", "cik": "0000320193", "fiscal_end_month": 9},
    {"ticker": "MSFT", "name": "Microsoft Corp.", "name_kr": "마이크로소프트", "cik": "0000789019", "fiscal_end_month": 6},
    {"ticker": "NVDA", "name": "NVIDIA Corp.", "name_kr": "엔비디아", "cik": "0001045810", "fiscal_end_month": 1},
    {"ticker": "AMZN", "name": "Amazon.com Inc.", "name_kr": "아마존", "cik": "0001018724", "fiscal_end_month": 12},
    {"ticker": "GOOGL", "name": "Alphabet Inc.", "name_kr": "알파벳(구글)", "cik": "0001652044", "fiscal_end_month": 12},
]

# XBRL US-GAAP 태그 폴백 우선순위 매핑
XBRL_TAGS: Dict[str, List[str]] = {
    "revenue": [
        "RevenueFromContractWithCustomerExcludingAssessedTax",
        "RevenueFromContractWithCustomerIncludingAssessedTax",
        "Revenues",
        "SalesRevenueNet",
        "SalesRevenueGoodsNet",
        "TotalRevenuesAndOtherIncome",
    ],
    "cost_of_revenue": [
        "CostOfRevenue",
        "CostOfGoodsAndServicesSold",
        "CostOfGoodsSold",
        "CostOfProductsAndServicesSold",
        "CostOfGoodsAndServiceExcludingDepreciationDepletionAndAmortization",
    ],
    "gross_profit": [
        "GrossProfit",
    ],
    "rnd": [
        "ResearchAndDevelopmentExpense",
        "ResearchAndDevelopmentExpenseExcludingAcquiredInProcessCost",
    ],
    "sga": [
        "SellingGeneralAndAdministrativeExpense",
    ],
    "sm": [
        "SellingAndMarketingExpense",
    ],
    "ga": [
        "GeneralAndAdministrativeExpense",
    ],
    "fulfillment": [
        "FulfillmentExpense",
    ],
    "tech_content": [
        "TechnologyAndContentExpense",
        "TechnologyAndInfrastructureExpense",
    ],
    "operating_expenses": [
        "OperatingExpenses",
        "CostsAndExpenses",
    ],
    "operating_income": [
        "OperatingIncomeLoss",
    ],
    "pretax_income": [
        "IncomeLossFromContinuingOperationsBeforeIncomeTaxesExtraordinaryItemsNoncontrollingInterest",
        "IncomeLossFromContinuingOperationsBeforeIncomeTaxesMinorityInterestAndIncomeLossFromEquityMethodInvestments",
        "IncomeLossFromContinuingOperationsBeforeIncomeTaxesDomestic",
    ],
    "net_income": [
        "NetIncomeLoss",
        "ProfitLoss",
        "NetIncomeLossAvailableToCommonStockholdersBasic",
    ],
    "diluted_eps": [
        "EarningsPerShareDiluted",
    ],
}

ALLOWED_FORMS = {"10-Q", "10-Q/A", "10-K", "10-K/A"}


# ==============================================================================
# 0. 스토리지 · User-Agent · SEC 공용 Rate Limiter
# ==============================================================================

def _get_storage_dir() -> Path:
    candidates = []
    if os.environ.get("VERCEL"):
        candidates.append(Path("/tmp") / "sec_10q")
    else:
        candidates.append(_BASE_DIR / "data" / "sec_10q")
        candidates.append(Path("/tmp") / "sec_10q")

    for base in candidates:
        try:
            (base / "companies").mkdir(parents=True, exist_ok=True)
            (base / "briefings").mkdir(parents=True, exist_ok=True)
            probe = base / ".write_probe"
            probe.write_text("ok", encoding="utf-8")
            probe.unlink(missing_ok=True)
            return base
        except OSError:
            continue
    return Path("/tmp") / "sec_10q"


def _safe_json_read(path: Path) -> Optional[Any]:
    with _CACHE_LOCK:
        mem = _MEMORY_CACHE.get(str(path))
        if mem is not None:
            return mem
    if not path.exists():
        return None
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        with _CACHE_LOCK:
            _MEMORY_CACHE[str(path)] = data
        return data
    except Exception:
        return None


def _safe_json_write(path: Path, data: Any) -> None:
    with _CACHE_LOCK:
        _MEMORY_CACHE[str(path)] = data
    try:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    except OSError as exc:
        logger.debug("sec_10q JSON write skipped (%s): %s", path.name, exc)


def _mask_email_in_text(text: Any) -> str:
    s = str(text or "")
    return re.sub(r"[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}", "[REDACTED_EMAIL]", s)


def _clean_user_agent(raw: Any) -> str:
    """앞뒤 공백·개행·따옴표(', \")를 반복 제거하여 정규화된 User-Agent 반환."""
    s = str(raw or "").replace("\r", " ").replace("\n", " ").strip()
    while len(s) >= 2 and s[0] == s[-1] and s[0] in ('"', "'"):
        s = s[1:-1].strip()
    # 한쪽에만 잘못 들어간 따옴표도 정리
    s = s.strip('"').strip("'").strip()
    return s


def _inspect_sec_user_agent(body: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    """
    SEC_USER_AGENT 검증 및 진단 메타 반환 (원문 값/이메일 절대 미노출).
    반환: {ua, source, configured, has_email, valid, error_code, error_message}
    """
    raw_val = ""
    source = "none"

    try:
        hdr = request.headers.get("X-SEC-User-Agent") or ""
        if str(hdr).strip():
            raw_val = hdr
            source = "settings"
    except RuntimeError:
        pass

    if not raw_val and isinstance(body, dict) and str(body.get("sec_user_agent") or "").strip():
        raw_val = str(body.get("sec_user_agent") or "")
        source = "settings"

    if not raw_val:
        env_direct = os.getenv("SEC_USER_AGENT")
        if env_direct is not None and str(env_direct).strip():
            raw_val = env_direct
            source = "env"
        else:
            dotenv_val = my_dart._read_dotenv_value("SEC_USER_AGENT")
            if dotenv_val:
                raw_val = dotenv_val
                source = "env"

    cleaned = _clean_user_agent(raw_val)
    configured = bool(cleaned)
    has_email = bool(configured and re.search(r"[^\s@]+@[^\s@]+\.[^\s@]+", cleaned))

    if not configured:
        return {
            "ua": "",
            "source": "none",
            "configured": False,
            "has_email": False,
            "valid": False,
            "error_code": "SEC_UA_MISSING",
            "error_message": "SEC_USER_AGENT 환경변수 누락: Vercel 환경변수(Production) 또는 .env에 '앱이름 실제이메일@도메인' 형식으로 설정 후 재배포해 주세요.",
        }

    if not has_email:
        return {
            "ua": "",
            "source": source,
            "configured": True,
            "has_email": False,
            "valid": False,
            "error_code": "SEC_UA_INVALID",
            "error_message": "SEC_USER_AGENT 형식 오류: 이메일 주소('@' 포함)가 없습니다. '앱이름 실제이메일@도메인' 형식으로 따옴표 없이 설정해 주세요.",
        }

    return {
        "ua": cleaned,
        "source": source,
        "configured": True,
        "has_email": True,
        "valid": True,
        "error_code": "",
        "error_message": "",
    }


def _resolve_sec_user_agent(body: Optional[Dict[str, Any]] = None) -> Tuple[str, str, bool]:
    """기존 시그니처 호환용 래퍼: (ua_string, source, is_missing_or_invalid)."""
    info = _inspect_sec_user_agent(body)
    return info["ua"], info["source"], not info["valid"]


def _sec_rate_limit_wait() -> None:
    global _LAST_SEC_REQ_TS
    with _RATE_LOCK:
        now = time.monotonic()
        elapsed = now - _LAST_SEC_REQ_TS
        if elapsed < _MIN_SEC_INTERVAL:
            time.sleep(_MIN_SEC_INTERVAL - elapsed)
        _LAST_SEC_REQ_TS = time.monotonic()


def _sec_get_json(url: str, user_agent: str, timeout: Any = (4, 8), max_retries: int = 2) -> Dict[str, Any]:
    """SEC EDGAR 공용 GET 래퍼 (UA 사전 검증 + 속도 제한 + 403 원인 구분 + 429/5xx 백오프)."""
    cleaned_ua = _clean_user_agent(user_agent)
    if not cleaned_ua:
        raise RuntimeError("SEC_USER_AGENT 환경변수 누락: '앱이름 실제이메일@도메인' 형식으로 설정해 주세요.")
    if "@" not in cleaned_ua:
        raise RuntimeError("SEC_USER_AGENT 형식 오류: 이메일 주소('@' 포함)가 필요합니다.")

    headers = {
        "User-Agent": cleaned_ua,
        "Accept": "application/json",
        "Accept-Encoding": "gzip, deflate",
    }
    last_err = ""
    for attempt in range(max_retries):
        _sec_rate_limit_wait()
        try:
            resp = requests.get(url, headers=headers, timeout=timeout)
        except requests.exceptions.Timeout:
            last_err = "SEC EDGAR 응답 시간이 초과되었습니다. 잠시 후 다시 시도해 주세요."
            if attempt < max_retries - 1:
                time.sleep(0.5 * (2 ** attempt))
                continue
            raise RuntimeError(last_err)
        except requests.exceptions.RequestException as exc:
            last_err = f"SEC EDGAR 네트워크 연결에 실패했습니다 ({_mask_email_in_text(exc)})."
            if attempt < max_retries - 1:
                time.sleep(0.5 * (2 ** attempt))
                continue
            raise RuntimeError(last_err)

        status = resp.status_code
        if status == 200:
            try:
                return resp.json()
            except ValueError:
                raise RuntimeError("SEC EDGAR 응답이 올바른 JSON 형식이 아닙니다.")
        if status == 403:
            body_l = str(resp.text or "")[:1500].lower()
            if "undeclared automated tool" in body_l:
                raise RuntimeError(
                    "SEC EDGAR User-Agent 거부 (HTTP 403): 선언되지 않은 자동화 도구로 차단되었습니다. "
                    "SEC_USER_AGENT에 따옴표·공백 없이 '앱이름 실제이메일@도메인' 형식을 설정해 주세요."
                )
            raise RuntimeError(
                "SEC EDGAR 속도 제한 또는 IP 일시 차단 (HTTP 403): "
                "짧은 시간 과다 요청 또는 공유 IP 제한일 수 있으니 약 10분 대기 후 다시 시도해 주세요."
            )
        if status == 404:
            raise RuntimeError("SEC EDGAR에서 해당 기업 공시 데이터를 찾지 못했습니다 (HTTP 404).")
        if status == 429 or status >= 500:
            retry_after = 0.0
            try:
                ra = resp.headers.get("Retry-After")
                if ra:
                    retry_after = min(float(ra), 4.0)
            except (TypeError, ValueError):
                retry_after = 0.0
            wait_s = retry_after if retry_after > 0 else (0.7 * (2 ** attempt))
            last_err = (
                "SEC EDGAR 요청 제한(HTTP 429)에 도달했습니다. 잠시 후 다시 시도해 주세요."
                if status == 429
                else f"SEC EDGAR 서버 일시 오류(HTTP {status})가 발생했습니다."
            )
            if attempt < max_retries - 1:
                time.sleep(wait_s)
                continue
            raise RuntimeError(last_err)

        raise RuntimeError(f"SEC EDGAR 요청이 실패했습니다 (HTTP {status}).")

    raise RuntimeError(last_err or "SEC EDGAR 조회에 실패했습니다.")


def _normalize_ticker(raw: str) -> str:
    return re.sub(r"[^A-Za-z0-9.\-]", "", str(raw or "").strip().upper())


def _pad_cik(raw: Any) -> str:
    digits = re.sub(r"\D", "", str(raw or ""))
    return digits.zfill(10) if digits else ""


# ==============================================================================
# 1. 관심 기업 관리 & SEC company_tickers.json 캐시/매핑
# ==============================================================================

def _watchlist_path() -> Path:
    return _get_storage_dir() / "watchlist.json"


def get_watchlist() -> List[Dict[str, Any]]:
    saved = _safe_json_read(_watchlist_path())
    if isinstance(saved, list) and len(saved) > 0:
        cleaned = []
        seen = set()
        for it in saved:
            tk = _normalize_ticker(it.get("ticker", ""))
            if not tk or tk in seen:
                continue
            seen.add(tk)
            cleaned.append({
                "ticker": tk,
                "name": str(it.get("name") or tk).strip(),
                "name_kr": str(it.get("name_kr") or "").strip(),
                "cik": _pad_cik(it.get("cik") or ""),
                "fiscal_end_month": it.get("fiscal_end_month"),
            })
        if cleaned:
            return cleaned
    return [dict(c) for c in DEFAULT_US_COMPANIES]


def save_watchlist(items: List[Dict[str, Any]]) -> None:
    _safe_json_write(_watchlist_path(), items)


def get_ticker_cik_mapping(user_agent: str, allow_download: bool = True) -> Dict[str, Any]:
    """company_tickers.json 다운로드·캐시 + 기본 5개사 내장 폴백."""
    with _TICKER_MAP_LOCK:
        cache_path = _get_storage_dir() / "company_tickers_map.json"
        cached = _safe_json_read(cache_path)
        if isinstance(cached, dict) and isinstance(cached.get("by_ticker"), dict) and len(cached["by_ticker"]) > 100:
            # 캐시가 14일 이내면 즉시 반환
            upd = str(cached.get("updated_at") or "")
            if upd >= (dt.date.today() - dt.timedelta(days=14)).isoformat():
                return cached

        if not allow_download:
            return _default_ticker_fallback_map()

        try:
            raw = _sec_get_json("https://www.sec.gov/files/company_tickers.json", user_agent=user_agent, timeout=(4, 8), max_retries=2)
            by_ticker: Dict[str, Dict[str, str]] = {}
            by_name: Dict[str, str] = {}
            if isinstance(raw, dict):
                for entry in raw.values():
                    if not isinstance(entry, dict):
                        continue
                    tk = _normalize_ticker(entry.get("ticker", ""))
                    cik10 = _pad_cik(entry.get("cik_str", ""))
                    title = str(entry.get("title") or "").strip()
                    if not tk or len(cik10) != 10:
                        continue
                    by_ticker[tk] = {"ticker": tk, "cik": cik10, "name": title or tk}
                    if title:
                        norm_nm = re.sub(r"[^A-Z0-9]", "", title.upper())
                        if norm_nm and norm_nm not in by_name:
                            by_name[norm_nm] = tk
            if len(by_ticker) > 100:
                packed = {
                    "by_ticker": by_ticker,
                    "by_name": by_name,
                    "updated_at": dt.date.today().isoformat(),
                }
                _safe_json_write(cache_path, packed)
                return packed
        except Exception as exc:
            err_msg = _mask_email_in_text(exc)
            logger.warning("SEC company_tickers.json download failed: %s", err_msg)
            if isinstance(cached, dict) and isinstance(cached.get("by_ticker"), dict) and len(cached["by_ticker"]) > 10:
                return cached
            fb = _default_ticker_fallback_map()
            fb["error_message"] = err_msg
            return fb

        return _default_ticker_fallback_map()


def _default_ticker_fallback_map() -> Dict[str, Any]:
    by_ticker = {
        c["ticker"]: {"ticker": c["ticker"], "cik": c["cik"], "name": c["name"], "name_kr": c.get("name_kr", "")}
        for c in DEFAULT_US_COMPANIES
    }
    by_name = {re.sub(r"[^A-Z0-9]", "", c["name"].upper()): c["ticker"] for c in DEFAULT_US_COMPANIES}
    return {"by_ticker": by_ticker, "by_name": by_name, "is_fallback": True}


def resolve_us_company_with_meta(query: str, user_agent: str, allow_download: bool = True) -> Tuple[Optional[Dict[str, Any]], str, str]:
    """티커 또는 영문/한글 회사명으로 ({ticker, name, name_kr, cik, fiscal_end_month}, err_code, err_msg) 반환."""
    q = str(query or "").strip()
    if not q:
        return None, "EMPTY_QUERY", "추가할 미국 티커(예: TSLA, META) 또는 회사명을 입력해 주세요."

    tk_q = _normalize_ticker(q)
    norm_q = re.sub(r"[^A-Z0-9가-힣]", "", q.upper())

    # 1) 현재 관심 목록 확인
    for c in get_watchlist():
        c_nm = re.sub(r"[^A-Z0-9가-힣]", "", str(c.get("name") or "").upper())
        c_kr = re.sub(r"[^A-Z0-9가-힣]", "", str(c.get("name_kr") or "").upper())
        if c["ticker"] == tk_q or (norm_q and norm_q in (c_nm, c_kr)):
            if len(c.get("cik", "")) == 10:
                return dict(c), "", ""

    # 2) 내장 기본 5개사 확인
    for c in DEFAULT_US_COMPANIES:
        c_nm = re.sub(r"[^A-Z0-9가-힣]", "", c["name"].upper())
        c_kr = re.sub(r"[^A-Z0-9가-힣]", "", c.get("name_kr", "").upper())
        if c["ticker"] == tk_q or (norm_q and (norm_q == c_nm or norm_q == c_kr or (len(norm_q) >= 2 and norm_q in c_kr))):
            return dict(c), "", ""

    # 3) SEC company_tickers.json 매핑
    mapping = get_ticker_cik_mapping(user_agent, allow_download=allow_download)
    by_ticker = mapping.get("by_ticker") or {}
    by_name = mapping.get("by_name") or {}

    if tk_q in by_ticker:
        it = by_ticker[tk_q]
        return {
            "ticker": it["ticker"],
            "name": it["name"],
            "name_kr": it.get("name_kr", ""),
            "cik": it["cik"],
            "fiscal_end_month": None,
        }, "", ""

    norm_en = re.sub(r"[^A-Z0-9]", "", q.upper())
    if norm_en in by_name:
        hit_tk = by_name[norm_en]
        it = by_ticker[hit_tk]
        return {"ticker": it["ticker"], "name": it["name"], "name_kr": "", "cik": it["cik"], "fiscal_end_month": None}, "", ""

    # 부분 회사명 검색 (2자 이상 영문)
    if len(norm_en) >= 3:
        for nm_key, hit_tk in by_name.items():
            if norm_en in nm_key:
                it = by_ticker[hit_tk]
                return {"ticker": it["ticker"], "name": it["name"], "name_kr": "", "cik": it["cik"], "fiscal_end_month": None}, "", ""

    if mapping.get("is_fallback") and mapping.get("error_message"):
        return (
            None,
            "SEC_TICKERS_UNAVAILABLE",
            f"SEC 티커 목록 조회에 실패해 '{q}' 기업을 확인하지 못했습니다. ({mapping['error_message']})",
        )
    return None, "TICKER_NOT_FOUND", f"'{q}' 미국 상장 티커 또는 기업을 SEC 목록에서 찾지 못했습니다."


# ==============================================================================
# 2. SEC submissions(10-Q/10-K/8-K 2.02) & XBRL companyfacts 12분기 파싱
# ==============================================================================

def _parse_iso_date(raw: Any) -> Optional[dt.date]:
    s = str(raw or "").strip()[:10]
    if not re.match(r"^\d{4}-\d{2}-\d{2}$", s):
        return None
    try:
        return dt.date.fromisoformat(s)
    except ValueError:
        return None


def _duration_days(start_str: str, end_str: str) -> Optional[int]:
    sd = _parse_iso_date(start_str)
    ed = _parse_iso_date(end_str)
    if not sd or not ed:
        return None
    return (ed - sd).days + 1


def _extract_filings_meta(submissions: Dict[str, Any], cik10: str) -> Dict[str, Any]:
    """
    submissions JSON에서 최근 10-Q / 10-K / 8-K(Item 2.02) 목록과 시그니처 추출.
    """
    cik_int = str(int(cik10)) if cik10.isdigit() else cik10.lstrip("0")
    recent = ((submissions or {}).get("filings") or {}).get("recent") or {}
    forms = recent.get("form") or []
    filing_dates = recent.get("filingDate") or []
    report_dates = recent.get("reportDate") or []
    acc_nos = recent.get("accessionNumber") or []
    primary_docs = recent.get("primaryDocument") or []
    items_list = recent.get("items") or []

    periodic_filings: List[Dict[str, str]] = []
    earnings_8k: List[Dict[str, str]] = []
    sig_parts: List[str] = []

    n = min(len(forms), len(filing_dates))
    for i in range(n):
        form = str(forms[i] or "").strip().upper()
        fdate = str(filing_dates[i] or "").strip()[:10]
        rdate = str(report_dates[i] or "").strip()[:10] if i < len(report_dates) else ""
        acc = str(acc_nos[i] or "").strip() if i < len(acc_nos) else ""
        pdoc = str(primary_docs[i] or "").strip() if i < len(primary_docs) else ""
        raw_items = items_list[i] if i < len(items_list) else []
        if isinstance(raw_items, str):
            item_tokens = [raw_items]
        else:
            item_tokens = [str(x) for x in (raw_items or [])]

        acc_nodash = acc.replace("-", "")
        doc_url = (
            f"https://www.sec.gov/Archives/edgar/data/{cik_int}/{acc_nodash}/{pdoc}"
            if (cik_int and acc_nodash and pdoc)
            else ""
        )

        if form in ("10-Q", "10-Q/A", "10-K", "10-K/A"):
            if acc:
                sig_parts.append(acc)
            periodic_filings.append({
                "form": form,
                "filing_date": fdate,
                "report_date": rdate,
                "accession": acc,
                "url": doc_url,
            })
        elif form in ("8-K", "8-K/A"):
            has_202 = any("2.02" in tok for tok in item_tokens)
            if has_202 and fdate:
                earnings_8k.append({
                    "form": form,
                    "filing_date": fdate,
                    "report_date": rdate,
                    "accession": acc,
                    "url": doc_url,
                })

    sig = "|".join(sorted(set(sig_parts), reverse=True)[:16])
    return {
        "signature": sig,
        "periodic_filings": periodic_filings,
        "earnings_8k": earnings_8k,
        "fiscal_year_end_mmdd": str((submissions or {}).get("fiscalYearEnd") or "").strip(),
        "entity_name": str((submissions or {}).get("name") or "").strip(),
    }


def _extract_tag_facts(us_gaap: Dict[str, Any], tag_names: List[str], preferred_units: Tuple[str, ...]) -> Dict[str, Dict[Tuple[str, str], Dict[str, Any]]]:
    """
    XBRL 태그 우선순위대로 조회하여 duration 버킷별 {(start, end): best_fact} 반환.
    동일 (start, end)에 정정·재분류 수치가 여러 개면 가장 최근 filed 날짜 채택.
    """
    buckets: Dict[str, Dict[Tuple[str, str], Dict[str, Any]]] = {
        "3M": {},
        "6M": {},
        "9M": {},
        "FY": {},
    }
    if not isinstance(us_gaap, dict):
        return buckets

    for tag in tag_names:
        node = us_gaap.get(tag)
        if not isinstance(node, dict):
            continue
        units_map = node.get("units") or {}
        selected_unit = None
        for u in preferred_units:
            if u in units_map and isinstance(units_map[u], list) and units_map[u]:
                selected_unit = u
                break
        if not selected_unit:
            continue

        for entry in units_map[selected_unit]:
            if not isinstance(entry, dict):
                continue
            form = str(entry.get("form") or "").strip().upper()
            if form and form not in ALLOWED_FORMS:
                continue
            start_s = str(entry.get("start") or "").strip()[:10]
            end_s = str(entry.get("end") or "").strip()[:10]
            filed_s = str(entry.get("filed") or "").strip()[:10]
            val_raw = entry.get("val")
            if not start_s or not end_s or val_raw is None:
                continue
            try:
                val = float(val_raw)
                if not math.isfinite(val):
                    continue
            except (TypeError, ValueError):
                continue

            days = _duration_days(start_s, end_s)
            if days is None:
                continue
            if 75 <= days <= 110:
                bkt = "3M"
            elif 165 <= days <= 200:
                bkt = "6M"
            elif 255 <= days <= 290:
                bkt = "9M"
            elif 345 <= days <= 385:
                bkt = "FY"
            else:
                continue

            key = (start_s, end_s)
            existing = buckets[bkt].get(key)
            if existing is None:
                buckets[bkt][key] = {
                    "val": val,
                    "filed": filed_s,
                    "form": form,
                    "tag": tag,
                    "priority": tag_names.index(tag),
                    "fy": entry.get("fy"),
                    "fp": str(entry.get("fp") or "").strip().upper(),
                }
            else:
                # 같은 (start, end)에서 더 최근 filed 우선; 날짜 같으면 태그 우선순위
                cand_rank = (filed_s, -tag_names.index(tag))
                prev_rank = (existing["filed"], -existing["priority"])
                if cand_rank > prev_rank:
                    buckets[bkt][key] = {
                        "val": val,
                        "filed": filed_s,
                        "form": form,
                        "tag": tag,
                        "priority": tag_names.index(tag),
                        "fy": entry.get("fy"),
                        "fp": str(entry.get("fp") or "").strip().upper(),
                    }
    return buckets


def _pick_by_end(bkt_map: Dict[Tuple[str, str], Dict[str, Any]], end_date: dt.date, tol_days: int = 10) -> Optional[Tuple[Tuple[str, str], Dict[str, Any]]]:
    """end 날짜 기준 가장 가까운(오차 tol_days 이내) 항목 반환."""
    best = None
    best_dist = tol_days + 1
    for (s, e), fact in bkt_map.items():
        ed = _parse_iso_date(e)
        if not ed:
            continue
        dist = abs((ed - end_date).days)
        if dist <= tol_days and (dist < best_dist or (dist == best_dist and best and fact["filed"] > best[1]["filed"])):
            best = ((s, e), fact)
            best_dist = dist
    return best


def _pick_by_start_end(
    bkt_map: Dict[Tuple[str, str], Dict[str, Any]],
    start_date: dt.date,
    end_date: dt.date,
    tol_days: int = 10,
) -> Optional[Dict[str, Any]]:
    best = None
    best_score = (999, "")
    for (s, e), fact in bkt_map.items():
        sd = _parse_iso_date(s)
        ed = _parse_iso_date(e)
        if not sd or not ed:
            continue
        ds = abs((sd - start_date).days)
        de = abs((ed - end_date).days)
        if ds <= tol_days and de <= tol_days:
            score = (ds + de, "" if not best else fact["filed"])
            if best is None or (ds + de < best_score[0]) or (ds + de == best_score[0] and fact["filed"] > best["filed"]):
                best = fact
                best_score = score
    return best


def _infer_fiscal_end_month(fy_facts: Dict[Tuple[str, str], Dict[str, Any]], submissions_fye: str = "", default_month: Optional[int] = None) -> int:
    if submissions_fye and re.match(r"^\d{4}$", submissions_fye):
        mm = int(submissions_fye[:2])
        if 1 <= mm <= 12:
            return mm
    months = []
    for (_, e), _ in fy_facts.items():
        ed = _parse_iso_date(e)
        if ed:
            months.append(ed.month)
    if months:
        return Counter(months).most_common(1)[0][0]
    if default_month and 1 <= int(default_month) <= 12:
        return int(default_month)
    return 12


def _compute_fiscal_label(end_date: dt.date, fiscal_end_month: int) -> Tuple[int, int]:
    """
    결산월(fiscal_end_month) 기준 (fy, fp) 산출.
    - 52/53주 결산 기업(예: AAPL 9월말=9/27, NVDA 1월말=1/26)의 월초/월말 흔들림 보정.
    """
    eff_month = end_date.month
    eff_year = end_date.year
    # 예: 2025-10-01~03 처럼 다음달 초로 며칠 넘어간 52/53주 결산 보정
    if end_date.day <= 7:
        prev_m = end_date - dt.timedelta(days=end_date.day)
        eff_month = prev_m.month
        eff_year = prev_m.year

    # 회계연도 시작월 기준 경과 월수
    months_since_start = (eff_month - fiscal_end_month - 1) % 12 + 1
    fp = int(round(months_since_start / 3.0))
    fp = max(1, min(4, fp))

    if fiscal_end_month == 12:
        fy = eff_year
    else:
        fy = eff_year + 1 if eff_month > fiscal_end_month else eff_year
    return fy, fp


def _compute_calendar_label(end_date: dt.date) -> str:
    """3개월 분기의 중간일(end - 45일)을 기준으로 달력 분기(CYyyyy Qn) 산출 (NVDA 1월 결산 등 정확 매핑)."""
    mid = end_date - dt.timedelta(days=45)
    q = (mid.month - 1) // 3 + 1
    return f"CY{mid.year} Q{q}"


def _match_earnings_and_filing(
    end_date: dt.date,
    fp: int,
    filings_meta: Dict[str, Any],
) -> Dict[str, Optional[str]]:
    """해당 분기 종료일 이후 가장 가까운 8-K Item 2.02(1순위) / 10-Q·10-K(폴백) 및 원문 링크 매칭."""
    # 1) 10-Q / 10-K 매칭
    want_forms = ("10-K", "10-K/A") if fp == 4 else ("10-Q", "10-Q/A")
    matched_doc = None
    best_dist = 999
    for f in filings_meta.get("periodic_filings") or []:
        if f["form"] not in want_forms:
            continue
        rd = _parse_iso_date(f.get("report_date") or "")
        if rd:
            dist = abs((rd - end_date).days)
            if dist <= 12 and dist < best_dist:
                matched_doc = f
                best_dist = dist
        else:
            fd = _parse_iso_date(f.get("filing_date") or "")
            if fd and 0 <= (fd - end_date).days <= 95 and (fd - end_date).days < best_dist:
                matched_doc = f
                best_dist = (fd - end_date).days

    # 2) 8-K Item 2.02 (가장 이른 제출일, 종료일 이후 0~95일)
    matched_8k = None
    for f in sorted(filings_meta.get("earnings_8k") or [], key=lambda x: x.get("filing_date") or "9999"):
        fd = _parse_iso_date(f.get("filing_date") or "")
        if not fd:
            continue
        diff = (fd - end_date).days
        if 0 <= diff <= 95:
            matched_8k = f
            break

    if matched_8k:
        earnings_date = matched_8k["filing_date"]
        earnings_source = "8-K 2.02"
    elif matched_doc:
        earnings_date = matched_doc["filing_date"]
        earnings_source = matched_doc["form"].replace("/A", "")
    else:
        earnings_date = None
        earnings_source = None

    return {
        "earnings_date": earnings_date,
        "earnings_source": earnings_source,
        "filing_date": matched_doc["filing_date"] if matched_doc else None,
        "filing_form": matched_doc["form"] if matched_doc else ("10-K" if fp == 4 else "10-Q"),
        "filing_url": matched_doc["url"] if matched_doc else (matched_8k["url"] if matched_8k else ""),
    }


def _compute_us_waterfall(cur: Dict[str, Any], prev: Optional[Dict[str, Any]]) -> Dict[str, Any]:
    """
    미국 GAAP 영업이익 YoY 증감 요인 분해 (정확히 합계 = OP1 - OP0).
      - 판매 규모 = (Rev1 - Rev0) * (OP0 / Rev0)
      - 원가율 효과 = (CoR0/Rev0 - CoR1/Rev1) * Rev1
      - 영업비용률(R&D·SG&A) 효과 = (OpEx0/Rev0 - OpEx1/Rev1) * Rev1
    """
    if not prev:
        return {"available": False, "reason": "전년 동일 회계분기 데이터가 없어 요인 분해를 계산할 수 없습니다.", "bars": []}

    r1, r0 = cur.get("revenue"), prev.get("revenue")
    op1, op0 = cur.get("operating_income"), prev.get("operating_income")
    if None in (r1, r0, op1, op0) or r0 == 0 or r1 == 0:
        return {"available": False, "reason": "매출 또는 영업이익 누락으로 요인 분해를 계산할 수 없습니다.", "bars": []}

    actual_diff = float(op1 - op0)
    op_margin_0 = float(op0) / float(r0)
    sales_scale = (float(r1) - float(r0)) * op_margin_0

    cor1, cor0 = cur.get("cost_of_revenue"), prev.get("cost_of_revenue")
    opex1, opex0 = cur.get("operating_expenses"), prev.get("operating_expenses")

    # 영업비용(원가 제외) 계산: 원가와 영업비용이 모두 있을 때 검증
    has_split = None not in (cor1, cor0, opex1, opex0)
    if has_split:
        cor_r0, cor_r1 = float(cor0) / float(r0), float(cor1) / float(r1)
        ox_r0, ox_r1 = float(opex0) / float(r0), float(opex1) / float(r1)
        cor_eff = (cor_r0 - cor_r1) * float(r1)
        ox_eff = (ox_r0 - ox_r1) * float(r1)

        # R&D / SG&A 세부 내역 (계산 과정 드로어용)
        sub_breakdown = []
        for sk, slabel in (("rnd", "R&D (연구개발)"), ("sga", "SG&A (판관비)"), ("other_opex", "기타 영업비용")):
            v1, v0 = cur.get(sk), prev.get(sk)
            if v1 is not None and v0 is not None:
                sr0, sr1 = float(v0) / float(r0), float(v1) / float(r1)
                sub_breakdown.append({
                    "key": sk,
                    "label": slabel,
                    "prev": v0,
                    "curr": v1,
                    "rate_0_pct": round(sr0 * 100, 2),
                    "rate_1_pct": round(sr1 * 100, 2),
                    "effect": round((sr0 - sr1) * float(r1), 0),
                })

        bars = [
            {
                "key": "sales_scale",
                "label": "판매 규모",
                "value": round(sales_scale, 0),
                "formula": "(올해 매출 − 전년 매출) × 전년 영업이익률",
                "detail": {"r1": r1, "r0": r0, "op_margin_0_pct": round(op_margin_0 * 100, 2)},
            },
            {
                "key": "cor_effect",
                "label": "원가율 효과",
                "value": round(cor_eff, 0),
                "formula": "(전년 원가율 − 올해 원가율) × 올해 매출",
                "detail": {"rate_0_pct": round(cor_r0 * 100, 2), "rate_1_pct": round(cor_r1 * 100, 2), "r1": r1},
            },
            {
                "key": "opex_effect",
                "label": "영업비용률 효과",
                "value": round(ox_eff, 0),
                "formula": "(전년 영업비용률 − 올해 영업비용률) × 올해 매출",
                "detail": {
                    "rate_0_pct": round(ox_r0 * 100, 2),
                    "rate_1_pct": round(ox_r1 * 100, 2),
                    "r1": r1,
                    "sub_breakdown": sub_breakdown,
                },
            },
        ]

        resid = actual_diff - sum(b["value"] for b in bars)
        if abs(resid) > max(1e6, abs(actual_diff) * 0.005):
            bars.append({
                "key": "other_effect",
                "label": "기타 영업손익",
                "value": round(resid, 0),
                "formula": "실제 영업이익 증감 − (판매 규모 + 원가율 + 영업비용률)",
                "detail": {},
            })
        elif abs(resid) > 0:
            bars[-1]["value"] = round(bars[-1]["value"] + resid, 0)

        bars_sum = round(sum(b["value"] for b in bars), 0)
        return {
            "available": True,
            "mode": "split_cor_opex",
            "op_prev": op0,
            "op_curr": op1,
            "actual_diff": round(actual_diff, 0),
            "bars_sum": bars_sum,
            "is_reconciled": abs(round(actual_diff, 0) - bars_sum) <= max(1e6, abs(actual_diff) * 0.005),
            "bars": bars,
        }

    # 원가/영업비용 분리 불가 시 총비용률 효과 1막대 합산
    tc1 = float(r1) - float(op1)
    tc0 = float(r0) - float(op0)
    tcr0, tcr1 = tc0 / float(r0), tc1 / float(r1)
    tc_eff = (tcr0 - tcr1) * float(r1)
    bars = [
        {
            "key": "sales_scale",
            "label": "판매 규모",
            "value": round(sales_scale, 0),
            "formula": "(올해 매출 − 전년 매출) × 전년 영업이익률",
            "detail": {"r1": r1, "r0": r0, "op_margin_0_pct": round(op_margin_0 * 100, 2)},
        },
        {
            "key": "total_cost_effect",
            "label": "총비용률 효과",
            "value": round(tc_eff, 0),
            "formula": "(전년 총비용률 − 올해 총비용률) × 올해 매출",
            "detail": {"rate_0_pct": round(tcr0 * 100, 2), "rate_1_pct": round(tcr1 * 100, 2), "r1": r1},
        },
    ]
    resid = actual_diff - sum(b["value"] for b in bars)
    if abs(resid) > 0:
        bars[-1]["value"] = round(bars[-1]["value"] + resid, 0)
    bars_sum = round(sum(b["value"] for b in bars), 0)
    return {
        "available": True,
        "mode": "combined_cost",
        "op_prev": op0,
        "op_curr": op1,
        "actual_diff": round(actual_diff, 0),
        "bars_sum": bars_sum,
        "is_reconciled": abs(round(actual_diff, 0) - bars_sum) <= max(1e6, abs(actual_diff) * 0.005),
        "note": "매출원가와 영업비용이 분리 공시되지 않아 총비용률 효과로 합산했습니다.",
        "bars": bars,
    }


def _calc_pair_deltas_us(cur: Dict[str, Any], prev: Optional[Dict[str, Any]]) -> Dict[str, Any]:
    fields = ("revenue", "cost_of_revenue", "gross_profit", "rnd", "sga", "other_opex", "operating_expenses", "operating_income", "pretax_income", "net_income", "diluted_eps")
    out: Dict[str, Any] = {}
    for fld in fields:
        v1 = cur.get(fld)
        v0 = prev.get(fld) if prev else None
        if v1 is None or v0 is None:
            out[fld] = {"diff": None, "pct": None, "multiple": None, "turn": None}
            continue
        diff = float(v1 - v0)
        if v0 == 0:
            out[fld] = {"diff": round(diff, 4 if fld == "diluted_eps" else 0), "pct": None, "multiple": None, "turn": None}
        elif v0 < 0 and v1 > 0:
            out[fld] = {"diff": round(diff, 4 if fld == "diluted_eps" else 0), "pct": None, "multiple": None, "turn": "흑자전환"}
        elif v0 > 0 and v1 < 0:
            out[fld] = {"diff": round(diff, 4 if fld == "diluted_eps" else 0), "pct": None, "multiple": None, "turn": "적자전환"}
        elif v0 < 0 and v1 < 0:
            out[fld] = {"diff": round(diff, 4 if fld == "diluted_eps" else 0), "pct": None, "multiple": None, "turn": "적자축소" if v1 > v0 else "적자확대"}
        else:
            pct = ((v1 - v0) / abs(v0)) * 100.0
            mult = (v1 / v0) if (v0 > 0 and v1 > 0 and (v1 / v0) > 3.0) else None
            out[fld] = {
                "diff": round(diff, 4 if fld == "diluted_eps" else 0),
                "pct": round(pct, 1),
                "multiple": round(mult, 1) if mult is not None else None,
                "turn": None,
            }
    return out


def _fmt_usd(val: Optional[float]) -> str:
    if val is None:
        return "-"
    sign = "-" if val < 0 else ""
    av = abs(float(val))
    if av >= 1e9:
        return f"{sign}${av / 1e9:.1f}B"
    if av >= 1e6:
        return f"{sign}${av / 1e6:.0f}M"
    return f"{sign}${av:,.0f}"


def build_us_deterministic_summary(quarter: Dict[str, Any]) -> Tuple[str, str]:
    """앱이 계산한 GAAP 수치로 한국어 YoY 요약 1~2문장 및 QoQ 1줄 생성."""
    yoy = quarter.get("yoy") or {}
    qoq = quarter.get("qoq") or {}

    def _verb(d: Dict[str, Any], connect: bool = False) -> str:
        if d.get("turn"):
            t = str(d["turn"])
            return f"{t}했으며" if connect else f"{t}했어요"
        if d.get("multiple") is not None:
            return f"{d['multiple']}배 크게 늘었으며" if connect else f"{d['multiple']}배 크게 늘었어요"
        pct = d.get("pct")
        if pct is None:
            return "비교 수치가 없으며" if connect else "비교 수치가 없어요"
        if pct > 0:
            return f"{pct:.1f}% 늘었고" if connect else f"{pct:.1f}% 늘었어요"
        if pct < 0:
            return f"{abs(pct):.1f}% 줄었고" if connect else f"{abs(pct):.1f}% 줄었어요"
        return "변동이 없었고" if connect else "보합 수준이었어요"

    rev_d = yoy.get("revenue") or {}
    op_d = yoy.get("operating_income") or {}
    ni_d = yoy.get("net_income") or {}

    if quarter.get("yoy_prev_snapshot"):
        s1 = f"매출은 전년 동기 대비 {_verb(rev_d, True)}, 영업이익은 {_verb(op_d, False)}."
        s2 = f"순이익은 {_verb(ni_d, False)}."
        if op_d.get("pct") is not None and ni_d.get("pct") is not None and op_d["pct"] > 0 and ni_d["pct"] < 0:
            s2 = f"하지만 순이익은 {abs(ni_d['pct']):.1f}% 줄었어요."
        yoy_text = f"{s1} {s2}"
    else:
        yoy_text = (
            f"매출 {_fmt_usd(quarter.get('revenue'))}, "
            f"영업이익 {_fmt_usd(quarter.get('operating_income'))}, "
            f"순이익 {_fmt_usd(quarter.get('net_income'))}입니다. (전년 동일 회계분기 자료 없음)"
        )

    if quarter.get("qoq_prev_snapshot"):
        q_rev = qoq.get("revenue") or {}
        q_op = qoq.get("operating_income") or {}
        qoq_text = (
            f"직전 분기({quarter['qoq_prev_snapshot']['period']}) 대비 매출은 "
            f"{_verb(q_rev, True)}, 영업이익은 {_verb(q_op, False)}."
        )
    else:
        qoq_text = "직전 분기 비교 자료가 없습니다."
    return yoy_text, qoq_text


def parse_companyfacts_to_quarters(
    company: Dict[str, Any],
    companyfacts: Dict[str, Any],
    submissions: Dict[str, Any],
) -> Dict[str, Any]:
    """
    순수 파싱 함수 (단위 테스트에서 Mock JSON으로 직접 검증 가능).
    """
    cik10 = _pad_cik(company.get("cik") or companyfacts.get("cik") or "")
    us_gaap = ((companyfacts or {}).get("facts") or {}).get("us-gaap") or {}
    if not us_gaap:
        raise RuntimeError(f"[{company.get('ticker')}] SEC XBRL us-gaap 데이터가 비어 있습니다.")

    filings_meta = _extract_filings_meta(submissions, cik10)

    usd_units = ("USD",)
    eps_units = ("USD/shares",)
    extracted: Dict[str, Dict[str, Dict[Tuple[str, str], Dict[str, Any]]]] = {}
    for k, tags in XBRL_TAGS.items():
        extracted[k] = _extract_tag_facts(us_gaap, tags, eps_units if k == "diluted_eps" else usd_units)

    fiscal_end_month = _infer_fiscal_end_month(
        extracted["revenue"]["FY"] or extracted["operating_income"]["FY"] or extracted["net_income"]["FY"],
        submissions_fye=filings_meta.get("fiscal_year_end_mmdd") or "",
        default_month=company.get("fiscal_end_month"),
    )

    # 앵커 기간 수집: (end_date -> start_date, is_fy)
    q_anchors: Dict[dt.date, dt.date] = {}
    for metric_key in ("revenue", "operating_income", "net_income"):
        for (s_str, e_str), _ in extracted[metric_key]["3M"].items():
            sd, ed = _parse_iso_date(s_str), _parse_iso_date(e_str)
            if sd and ed:
                # 5일 이내 동일 분기말 중복 병합
                if not any(abs((ed - existing).days) <= 7 for existing in q_anchors):
                    q_anchors[ed] = sd

    fy_anchors: Dict[dt.date, dt.date] = {}
    for metric_key in ("revenue", "operating_income", "net_income"):
        for (s_str, e_str), _ in extracted[metric_key]["FY"].items():
            sd, ed = _parse_iso_date(s_str), _parse_iso_date(e_str)
            if sd and ed:
                if not any(abs((ed - existing).days) <= 7 for existing in fy_anchors):
                    fy_anchors[ed] = sd

    # 최근 5개년 범위의 분기 후보 생성 (Q1~Q3: 3M 앵커, Q4: FY 앵커)
    def _val_3m_or_diff(mkey: str, sd: dt.date, ed: dt.date, fy_start: Optional[dt.date], fp: int) -> Optional[float]:
        # 1) 단독 3M 우선
        direct = _pick_by_start_end(extracted[mkey]["3M"], sd, ed, tol_days=10)
        if direct is not None:
            return direct["val"]
        # 2) 누적 차감 폴백 (Q2 = 6M - Q1, Q3 = 9M - 6M)
        if fy_start and fp == 2:
            c6 = _pick_by_start_end(extracted[mkey]["6M"], fy_start, ed, tol_days=10)
            q1_ed = sd - dt.timedelta(days=1)
            q1 = _pick_by_start_end(extracted[mkey]["3M"], fy_start, q1_ed, tol_days=12)
            if c6 and q1:
                return c6["val"] - q1["val"]
        if fy_start and fp == 3:
            c9 = _pick_by_start_end(extracted[mkey]["9M"], fy_start, ed, tol_days=10)
            q2_ed = sd - dt.timedelta(days=1)
            c6 = _pick_by_start_end(extracted[mkey]["6M"], fy_start, q2_ed, tol_days=12)
            if c9 and c6:
                return c9["val"] - c6["val"]
        return None

    def _val_q4(mkey: str, fy_sd: dt.date, fy_ed: dt.date) -> Tuple[Optional[float], str]:
        fy_fact = _pick_by_start_end(extracted[mkey]["FY"], fy_sd, fy_ed, tol_days=10)
        if not fy_fact:
            return None, ""
        # 같은 회계연도 시작(fy_sd)의 9개월 누적(255~290일) 탐색
        best_9m = None
        for (s_s, e_s), f9 in extracted[mkey]["9M"].items():
            sd9, ed9 = _parse_iso_date(s_s), _parse_iso_date(e_s)
            if not sd9 or not ed9:
                continue
            if abs((sd9 - fy_sd).days) <= 10 and 60 <= (fy_ed - ed9).days <= 120:
                if best_9m is None or f9["filed"] > best_9m["filed"]:
                    best_9m = f9
        if best_9m is not None:
            return fy_fact["val"] - best_9m["val"], ""
        return None, "Q3(9개월 누적) XBRL 값이 없어 Q4 단독 실적을 계산할 수 없습니다."

    def _find_fy_start_for_q(ed: dt.date, fp: int) -> Optional[dt.date]:
        # 해당 회계분기말 기준 회계연도 시작일 근사치 탐색
        target_days = fp * 91
        approx = ed - dt.timedelta(days=target_days - 1)
        for fy_sd in list(fy_anchors.values()):
            if abs((fy_sd - approx).days) <= 25:
                return fy_sd
        # 6M/9M 시작일에서도 탐색
        for bkt in ("6M", "9M"):
            for (s_s, e_s) in extracted["revenue"][bkt]:
                sd_b, ed_b = _parse_iso_date(s_s), _parse_iso_date(e_s)
                if sd_b and ed_b and abs((ed_b - ed).days) <= 10:
                    return sd_b
        return None

    core_metrics = ("revenue", "cost_of_revenue", "gross_profit", "rnd", "sga", "sm", "ga", "fulfillment", "tech_content", "operating_expenses", "operating_income", "pretax_income", "net_income", "diluted_eps")
    quarter_map: Dict[Tuple[int, int], Dict[str, Any]] = {}

    # 1) Q1~Q3 구축
    for ed, sd in sorted(q_anchors.items()):
        fy, fp = _compute_fiscal_label(ed, fiscal_end_month)
        if fp == 4:
            # 혹시 3M Q4가 직접 공시된 기업이면 우선 기록, 아래 FY-9M 있으면 최신 filed 비교 가능
            pass
        fy_sd = _find_fy_start_for_q(ed, fp)
        rec: Dict[str, Any] = {
            "fy": fy,
            "fp": fp,
            "period": f"FY{fy}Q{fp}",
            "period_start": sd.isoformat(),
            "period_end": ed.isoformat(),
            "calendar_label": _compute_calendar_label(ed),
            "fiscal_end_month": fiscal_end_month,
            "missing_reasons": {},
            "reconciliation_note": "",
            "is_q4_derived": False,
        }
        for mk in core_metrics:
            rec[mk] = _val_3m_or_diff(mk, sd, ed, fy_sd, fp)
        quarter_map[(fy, fp)] = rec

    # 2) Q4 구축 (10-K FY − Q3 9M 누적, Q4 3M 직접 공시보다도 보수적 일치 검증)
    for fy_ed, fy_sd in sorted(fy_anchors.items()):
        fy, _ = _compute_fiscal_label(fy_ed, fiscal_end_month)
        fp = 4
        q4_sd_approx = fy_ed - dt.timedelta(days=90)
        rec = quarter_map.get((fy, fp)) or {
            "fy": fy,
            "fp": fp,
            "period": f"FY{fy}Q4",
            "period_start": q4_sd_approx.isoformat(),
            "period_end": fy_ed.isoformat(),
            "calendar_label": _compute_calendar_label(fy_ed),
            "fiscal_end_month": fiscal_end_month,
            "missing_reasons": {},
            "reconciliation_note": "",
            "is_q4_derived": True,
        }
        rec["period_end"] = fy_ed.isoformat()
        rec["calendar_label"] = _compute_calendar_label(fy_ed)
        for mk in core_metrics:
            derived, reason = _val_q4(mk, fy_sd, fy_ed)
            if derived is not None:
                rec[mk] = derived
                rec["is_q4_derived"] = True
            elif rec.get(mk) is None and reason and mk in ("revenue", "operating_income", "net_income"):
                rec["missing_reasons"][mk] = reason
        quarter_map[(fy, fp)] = rec

    # 3) 계정 보정 · 세부 영업비용(R&D / SG&A / Amazon 등) 정리 · 합산 검증
    for (fy, fp), rec in quarter_map.items():
        rev = rec.get("revenue")
        cor = rec.get("cost_of_revenue")
        gp = rec.get("gross_profit")
        op = rec.get("operating_income")
        opex_raw = rec.get("operating_expenses")
        rnd = rec.get("rnd")
        sga = rec.get("sga")
        sm = rec.get("sm")
        ga = rec.get("ga")
        fulfill = rec.get("fulfillment")
        tech = rec.get("tech_content")

        # SG&A가 없으면 S&M + G&A 합산
        if sga is None and (sm is not None or ga is not None):
            sga = (sm or 0.0) + (ga or 0.0)
            rec["sga"] = sga

        # 매출총이익 보완 (둘 다 있고 태그가 없을 때)
        if gp is None and rev is not None and cor is not None:
            gp = rev - cor
            rec["gross_profit"] = gp

        # CostsAndExpenses / OperatingExpenses가 원가 포함 총비용인지 판별 (예: AMZN, GOOGL)
        opex_eff = None
        note_parts = []
        if opex_raw is not None and rev is not None and op is not None:
            tol_op = max(1e6, abs(op) * 0.01)
            # 케이스 A: 원가 제외 순수 영업비용 (GP - opex == OP)
            if gp is not None and abs((gp - opex_raw) - op) <= tol_op:
                opex_eff = opex_raw
            # 케이스 B: 원가 포함 총비용 (Rev - opex == OP) -> 원가 차감하여 순수 영업비용 추출
            elif cor is not None and abs((rev - opex_raw) - op) <= tol_op:
                opex_eff = opex_raw - cor
                note_parts.append("공시 총비용(Costs & Expenses)에서 매출원가를 제외한 순수 영업비용을 산출했습니다.")
            else:
                opex_eff = opex_raw
        elif opex_raw is not None:
            opex_eff = opex_raw

        # 세부 항목 합산으로 영업비용 보완 (예: R&D + SG&A, 또는 Amazon Fulfillment + Tech + S&M + G&A)
        parts_known = [x for x in (rnd, sga, fulfill, tech) if x is not None]
        if opex_eff is None and parts_known:
            # Amazon형(Fulfillment / Tech / S&M / G&A)은 중복 방지
            if fulfill is not None or tech is not None:
                opex_eff = sum(x for x in (fulfill, tech, sm if rec.get("sga") is None else sga, ga if rec.get("sga") is None else None) if x is not None)
                note_parts.append("물류(Fulfillment)·기술/인프라 등 고유 영업비용 항목 기준으로 합산했습니다.")
            else:
                opex_eff = (rnd or 0.0) + (sga or 0.0)
        elif opex_eff is None and gp is not None and op is not None:
            opex_eff = gp - op
            note_parts.append("매출총이익 − 영업이익 기준으로 영업비용을 산출했습니다.")

        rec["operating_expenses"] = round(opex_eff, 0) if opex_eff is not None else None
        # 기타 영업비용 계산 (영업비용 - R&D - SG&A)
        if rec["operating_expenses"] is not None and (rnd is not None or sga is not None):
            other_ox = rec["operating_expenses"] - (rnd or 0.0) - (sga or 0.0)
            rec["other_opex"] = round(other_ox, 0) if abs(other_ox) >= 1e6 else 0.0
        else:
            rec["other_opex"] = None

        # 반올림 정리 (EPS는 소수 2자리 유지)
        for mk in ("revenue", "cost_of_revenue", "gross_profit", "rnd", "sga", "operating_expenses", "operating_income", "pretax_income", "net_income"):
            rec[mk] = round(rec[mk], 0) if rec.get(mk) is not None else None
        rec["diluted_eps"] = round(rec["diluted_eps"], 2) if rec.get("diluted_eps") is not None else None

        # 내부 임시 태그 제거
        for tmp_k in ("sm", "ga", "fulfillment", "tech_content"):
            rec.pop(tmp_k, None)

        # 누락 사유 기록
        for mk, mlabel in (("revenue", "매출"), ("cost_of_revenue", "매출원가"), ("operating_expenses", "영업비용"), ("operating_income", "영업이익"), ("pretax_income", "세전이익"), ("net_income", "순이익")):
            if rec.get(mk) is None and mk not in rec["missing_reasons"]:
                rec["missing_reasons"][mk] = f"SEC XBRL에서 해당 분기 {mlabel} 태그가 미기재되었습니다."

        # 매출 − 매출원가 − 영업비용 = 영업이익 합산 검증
        if None not in (rec.get("revenue"), rec.get("cost_of_revenue"), rec.get("operating_expenses"), rec.get("operating_income")):
            calc_op = rec["revenue"] - rec["cost_of_revenue"] - rec["operating_expenses"]
            diff = rec["operating_income"] - calc_op
            tol = max(2e6, abs(rec["operating_income"]) * 0.005)
            if abs(diff) > tol:
                note_parts.append(f"매출 − 원가 − 영업비용과 공시 영업이익 간 {_fmt_usd(diff)} 차이 (기타영업손익/구조조정 등)")

        rec["reconciliation_note"] = " ".join(note_parts).strip()

        # 실적 발표일(8-K Item 2.02 1순위) 및 10-Q/10-K 링크 매칭
        ed_obj = _parse_iso_date(rec["period_end"])
        if ed_obj:
            fmeta = _match_earnings_and_filing(ed_obj, fp, filings_meta)
            rec.update(fmeta)

    # 최근 12개 분기(오래된 -> 최신) 선별
    sorted_keys = sorted(quarter_map.keys())
    recent_keys = sorted_keys[-12:]
    quarters_out = [quarter_map[k] for k in recent_keys]

    # YoY(전년 동일 회계분기), QoQ(직전 분기), 이익률, 폭포 차트 계산
    for q in quarters_out:
        fy, fp = q["fy"], q["fp"]
        yoy_prev = quarter_map.get((fy - 1, fp))
        py, pq = (fy - 1, 4) if fp == 1 else (fy, fp - 1)
        qoq_prev = quarter_map.get((py, pq))
        rev = q.get("revenue")
        q["margins"] = {
            "gross_margin": round(q["gross_profit"] / rev * 100.0, 2) if (rev and q.get("gross_profit") is not None) else None,
            "op_margin": round(q["operating_income"] / rev * 100.0, 2) if (rev and q.get("operating_income") is not None) else None,
            "net_margin": round(q["net_income"] / rev * 100.0, 2) if (rev and q.get("net_income") is not None) else None,
        }
        q["yoy"] = _calc_pair_deltas_us(q, yoy_prev)
        q["qoq"] = _calc_pair_deltas_us(q, qoq_prev)
        q["yoy_prev_snapshot"] = {
            k: yoy_prev.get(k) for k in ("period", "revenue", "cost_of_revenue", "gross_profit", "rnd", "sga", "other_opex", "operating_expenses", "operating_income", "pretax_income", "net_income", "diluted_eps")
        } if yoy_prev else None
        q["qoq_prev_snapshot"] = {
            k: qoq_prev.get(k) for k in ("period", "revenue", "operating_income", "net_income")
        } if qoq_prev else None
        q["waterfall"] = _compute_us_waterfall(q, yoy_prev)
        yoy_t, qoq_t = build_us_deterministic_summary(q)
        q["summary_text"] = yoy_t
        q["qoq_text"] = qoq_t

    return {
        "company": {
            **company,
            "cik": cik10,
            "name": filings_meta.get("entity_name") or company.get("name") or company.get("ticker"),
            "fiscal_end_month": fiscal_end_month,
        },
        "fiscal_end_month": fiscal_end_month,
        "filing_signature": filings_meta.get("signature", ""),
        "updated_at": dt.datetime.now().isoformat(timespec="seconds"),
        "quarters": quarters_out,
    }


def _save_us_csv(csv_path: Path, quarters: List[Dict[str, Any]]) -> None:
    try:
        csv_path.parent.mkdir(parents=True, exist_ok=True)
        with csv_path.open("w", encoding="utf-8-sig", newline="") as f:
            writer = csv.writer(f)
            writer.writerow([
                "period", "fy", "fp", "period_end", "calendar_label",
                "revenue", "cost_of_revenue", "gross_profit", "rnd", "sga", "other_opex",
                "operating_expenses", "operating_income", "pretax_income", "net_income", "diluted_eps",
                "earnings_date", "earnings_source", "filing_date", "filing_form", "filing_url", "reconciliation_note",
            ])
            for q in quarters:
                writer.writerow([
                    q.get("period", ""), q.get("fy", ""), q.get("fp", ""), q.get("period_end", ""), q.get("calendar_label", ""),
                    "" if q.get("revenue") is None else int(q["revenue"]),
                    "" if q.get("cost_of_revenue") is None else int(q["cost_of_revenue"]),
                    "" if q.get("gross_profit") is None else int(q["gross_profit"]),
                    "" if q.get("rnd") is None else int(q["rnd"]),
                    "" if q.get("sga") is None else int(q["sga"]),
                    "" if q.get("other_opex") is None else int(q["other_opex"]),
                    "" if q.get("operating_expenses") is None else int(q["operating_expenses"]),
                    "" if q.get("operating_income") is None else int(q["operating_income"]),
                    "" if q.get("pretax_income") is None else int(q["pretax_income"]),
                    "" if q.get("net_income") is None else int(q["net_income"]),
                    "" if q.get("diluted_eps") is None else q["diluted_eps"],
                    q.get("earnings_date") or "", q.get("earnings_source") or "",
                    q.get("filing_date") or "", q.get("filing_form") or "", q.get("filing_url") or "",
                    q.get("reconciliation_note") or "",
                ])
    except OSError as exc:
        logger.debug("sec_10q CSV save skipped: %s", exc)


def fetch_and_build_us_financials(company: Dict[str, Any], user_agent: str, force_refresh: bool = False) -> Dict[str, Any]:
    """SEC EDGAR에서 최신 10-Q/10-K/8-K + XBRL companyfacts 수집 및 CSV/JSON 캐시 (실패·0건은 캐시 금지)."""
    ticker = _normalize_ticker(company["ticker"])
    cik10 = _pad_cik(company["cik"])
    if len(cik10) != 10:
        raise RuntimeError(f"[{ticker}] 유효한 10자리 SEC CIK 번호가 없습니다.")

    storage_dir = _get_storage_dir()
    fin_json_path = storage_dir / "companies" / f"{ticker}_financials.json"
    fin_csv_path = storage_dir / "companies" / f"{ticker}_financials.csv"

    cached = _safe_json_read(fin_json_path)

    # 캐시가 있으면 submissions 시그니처만 먼저 확인; 없으면 submissions + companyfacts 병렬 호출
    if not force_refresh and isinstance(cached, dict) and isinstance(cached.get("quarters"), list) and len(cached["quarters"]) > 0:
        submissions = _sec_get_json(f"https://data.sec.gov/submissions/CIK{cik10}.json", user_agent=user_agent, timeout=(4, 8), max_retries=2)
        meta = _extract_filings_meta(submissions, cik10)
        latest_sig = meta.get("signature", "")
        if latest_sig and cached.get("filing_signature") == latest_sig:
            return cached
        facts = _sec_get_json(f"https://data.sec.gov/api/xbrl/companyfacts/CIK{cik10}.json", user_agent=user_agent, timeout=(4, 10), max_retries=2)
    else:
        with ThreadPoolExecutor(max_workers=2) as pool:
            sub_fut = pool.submit(_sec_get_json, f"https://data.sec.gov/submissions/CIK{cik10}.json", user_agent, (4, 8), 2)
            facts_fut = pool.submit(_sec_get_json, f"https://data.sec.gov/api/xbrl/companyfacts/CIK{cik10}.json", user_agent, (4, 10), 2)
            submissions = sub_fut.result()
            facts = facts_fut.result()

    payload = parse_companyfacts_to_quarters(company, facts, submissions)
    if not payload.get("quarters"):
        # 빈 결과(0건)는 절대 정상 캐시로 저장하지 않음
        raise RuntimeError(f"[{ticker}] SEC XBRL에서 최근 분기 실적을 추출하지 못했습니다.")

    payload["csv_path"] = fin_csv_path.name
    _save_us_csv(fin_csv_path, payload["quarters"])
    _safe_json_write(fin_json_path, payload)
    return payload


# ==============================================================================
# 3. 미국 주가(주 단위, 최근 3년) — Yahoo Finance 기존 로더 패턴 재사용
# ==============================================================================

def fetch_weekly_us_prices(ticker: str, force_refresh: bool = False) -> List[Dict[str, Any]]:
    tk = _normalize_ticker(ticker)
    price_path = _get_storage_dir() / "companies" / f"{tk}_prices.json"
    today_str = dt.date.today().isoformat()

    if not force_refresh:
        cached = _safe_json_read(price_path)
        if isinstance(cached, dict) and cached.get("fetched_date") == today_str and isinstance(cached.get("weekly"), list):
            return cached["weekly"]

    weekly: List[Dict[str, Any]] = []
    # 1) yfinance 시도
    try:
        import yfinance as yf
        hist = yf.Ticker(tk).history(period="3y", interval="1wk", auto_adjust=True)
        if hist is not None and not hist.empty and "Close" in hist.columns:
            for idx_dt, row in hist.iterrows():
                c_val = row.get("Close")
                if c_val is not None and math.isfinite(float(c_val)) and float(c_val) > 0:
                    weekly.append({
                        "date": str(idx_dt)[:10],
                        "close": round(float(c_val), 2),
                    })
    except Exception as exc:
        logger.debug("yfinance weekly US price failed (%s): %s", tk, exc)

    # 2) app.py 동일 Yahoo Finance v8 Chart API 직접 조회 폴백
    if not weekly:
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
            "Accept": "application/json",
        }
        for host in ("query1.finance.yahoo.com", "query2.finance.yahoo.com"):
            try:
                url = f"https://{host}/v8/finance/chart/{requests.utils.quote(tk)}?range=3y&interval=1wk"
                r = requests.get(url, headers=headers, timeout=(4, 6))
                if r.status_code != 200:
                    continue
                res_list = (r.json().get("chart") or {}).get("result") or []
                if not res_list:
                    continue
                res0 = res_list[0]
                ts_list = res0.get("timestamp") or []
                closes = (((res0.get("indicators") or {}).get("quote") or [{}])[0]).get("close") or []
                for ts_v, c_v in zip(ts_list, closes):
                    if c_v is None or float(c_v) <= 0:
                        continue
                    d_str = dt.datetime.fromtimestamp(int(ts_v), tz=dt.timezone.utc).strftime("%Y-%m-%d")
                    weekly.append({"date": d_str, "close": round(float(c_v), 2)})
                if weekly:
                    break
            except Exception:
                continue

    if weekly:
        _safe_json_write(price_path, {"fetched_date": today_str, "weekly": weekly})
        return weekly

    old = _safe_json_read(price_path)
    if isinstance(old, dict) and isinstance(old.get("weekly"), list):
        return old["weekly"]
    return []


# ==============================================================================
# 4. AI 실적 브리핑 (my_dart.py 엔진 재사용 — Claude 완전 제외)
# ==============================================================================

def _build_us_briefing_prompt(company: Dict[str, Any], quarter: Dict[str, Any], earliest_date: str) -> str:
    return (
        f"당신은 미국 주식 공시·실적 리서치 도우미입니다. 아래 기업의 SEC 분기 실적 변화 원인을 찾아 쉬운 한국어로 정리하세요.\n"
        f"- 기업: {company.get('name')} ({company.get('ticker')}, CIK {company.get('cik')})\n"
        f"- 대상 분기: {quarter.get('period')} (종료일 {quarter.get('period_end')}, {quarter.get('calendar_label')})\n"
        f"- 실적 발표 기준일(이후 기사·보도자료만 채택): {earliest_date or '분기 종료일 이후'}\n"
        f"- 앱 계산 실적(참고용, 다시 계산 금지): 매출 {_fmt_usd(quarter.get('revenue'))}, "
        f"영업이익 {_fmt_usd(quarter.get('operating_income'))}, 순이익 {_fmt_usd(quarter.get('net_income'))}\n"
        f"규칙:\n"
        f"1. 검색 쿼리는 2~4회 이내로 핵심 영문·한글 기사 및 공식 보도자료만 찾으세요.\n"
        f"2. reasons 배열에 이익 증가 요인(direction='up') 또는 감소 요인(direction='down') 2~4개를 작성하세요.\n"
        f"3. 각 항목은 쉬운 한국어 요약(headline, detail), media(매체명), date(YYYY-MM-DD, 반드시 기준일 이후), url(실제 원문 HTTPS 링크), verify_keywords(원문 본문에 등장하는 핵심 영문/숫자 토큰 2~4개)를 포함하세요.\n"
        f"4. 투자 권유·매수/매도 추천·주가 전망 표현('사라', '팔아라', '오를 것 같다' 등)은 절대 쓰지 마세요.\n"
        f"5. next_watch에는 다음 분기에 확인할 핵심 지표 1문장을 한국어로 적으세요.\n"
        f"6. 반드시 지정된 JSON 스키마 형식으로만 응답하세요."
    )


def generate_us_quarter_briefing(
    company: Dict[str, Any],
    quarter: Dict[str, Any],
    filing_signature: str,
    gemini_api_key: str = "",
    force_refresh: bool = False,
    http_checker=None,
) -> Dict[str, Any]:
    ticker = _normalize_ticker(company["ticker"])
    period = quarter["period"]
    brief_path = _get_storage_dir() / "briefings" / f"{ticker}_{period}.json"
    flight_key = f"us:{ticker}:{period}"

    cached = _safe_json_read(brief_path)
    if (
        not force_refresh
        and isinstance(cached, dict)
        and cached.get("filing_signature") == filing_signature
        and cached.get("briefing_engine") in ("gemini_api", "antigravity_cli")
        and cached.get("briefing_status", "ok") in ("ok", "cached")
    ):
        return {**cached, "cached": True, "briefing_status": "cached"}

    yoy_text, qoq_text = build_us_deterministic_summary(quarter)
    cooldown_left = max(0.0, _US_COOLDOWN_UNTIL.get(flight_key, 0.0) - time.monotonic())
    if gemini_api_key and cooldown_left > 0:
        return {
            "status": "success",
            "period": period,
            "ticker": ticker,
            "briefing_engine": "gemini_api",
            "briefing_status": "rate_limited",
            "cooldown_remaining_sec": int(math.ceil(cooldown_left)),
            "cached": False,
            "filing_signature": filing_signature,
            "summary_text": yoy_text,
            "qoq_text": qoq_text,
            "reasons": [],
            "next_watch": "",
            "citations": [],
            "dropped_unverified": 0,
            "notice": f"{my_dart._GEMINI_RATE_LIMIT_MSG} (약 {int(math.ceil(cooldown_left))}초 후 다시 시도해 주세요.)",
            "updated_at": dt.datetime.now().isoformat(timespec="seconds"),
        }

    is_owner = False
    ev: Optional[threading.Event] = None
    with _US_BRIEF_LOCK:
        if flight_key in _US_BRIEF_INFLIGHT:
            ev = _US_BRIEF_INFLIGHT[flight_key]
        else:
            ev = threading.Event()
            _US_BRIEF_INFLIGHT[flight_key] = ev
            is_owner = True

    if not is_owner and ev is not None:
        ev.wait(timeout=30)
        with _US_BRIEF_LOCK:
            shared = _US_BRIEF_RESULT.get(flight_key)
        if isinstance(shared, dict):
            return dict(shared)

    try:
        earliest_date = quarter.get("earnings_date") or quarter.get("filing_date") or quarter.get("period_end") or ""
        prompt = _build_us_briefing_prompt(company, quarter, earliest_date)

        raw_ai: Optional[Dict[str, Any]] = None
        citations: List[Dict[str, str]] = []
        engine_used = "none"
        error_note = ""
        err_status = ""

        if gemini_api_key:
            raw_ai, citations, err, err_status = my_dart._unpack_gemini_result(
                my_dart._call_gemini_api_briefing(prompt, gemini_api_key)
            )
            if raw_ai:
                engine_used = "gemini_api"
            else:
                error_note = err
                if err_status == "rate_limited":
                    _US_COOLDOWN_UNTIL[flight_key] = time.monotonic() + _US_COOLDOWN_SEC

        if raw_ai is None and my_dart._is_agy_available():
            raw_ai, err = my_dart._call_antigravity_cli_briefing(prompt)
            if raw_ai:
                engine_used = "antigravity_cli"
                error_note = ""
                err_status = ""
            elif not error_note:
                error_note = err
                err_status = "error"

        if raw_ai is None:
            if err_status == "rate_limited":
                final_engine, final_status = "gemini_api", "rate_limited"
            elif not gemini_api_key and not my_dart._is_agy_available():
                final_engine, final_status = "none", "missing_key"
            else:
                final_engine, final_status = ("gemini_api" if gemini_api_key else "none"), "error"
            out = {
                "status": "success",
                "period": period,
                "ticker": ticker,
                "briefing_engine": final_engine,
                "briefing_status": final_status,
                "cooldown_remaining_sec": int(_US_COOLDOWN_SEC) if final_status == "rate_limited" else 0,
                "cached": False,
                "filing_signature": filing_signature,
                "summary_text": yoy_text,
                "qoq_text": qoq_text,
                "reasons": [],
                "next_watch": "",
                "citations": [],
                "dropped_unverified": 0,
                "notice": error_note or "[환경설정]에 Gemini API 키를 등록하거나, 로컬 PC에서 Antigravity CLI(agy) 로그인을 완료하면 영문/한글 기사 기반 원인 분석이 표시됩니다.",
                "updated_at": dt.datetime.now().isoformat(timespec="seconds"),
            }
            with _US_BRIEF_LOCK:
                _US_BRIEF_RESULT[flight_key] = out
            return out

        verified_reasons, dropped_cnt = my_dart._verify_briefing_reasons(
            raw_ai.get("reasons") or [],
            earliest_allowed_date=earliest_date,
            http_checker=http_checker,
        )
        next_watch = str(raw_ai.get("next_watch") or "").strip()
        if my_dart._contains_forbidden_advice(next_watch):
            next_watch = ""

        result = {
            "status": "success",
            "period": period,
            "ticker": ticker,
            "briefing_engine": engine_used,
            "briefing_status": "ok",
            "cached": False,
            "filing_signature": filing_signature,
            "summary_text": yoy_text,
            "qoq_text": qoq_text,
            "reasons": verified_reasons,
            "next_watch": next_watch,
            "citations": citations[:8],
            "dropped_unverified": dropped_cnt,
            "notice": "확인된 관련 기사를 못 찾았습니다." if len(verified_reasons) == 0 else "",
            "updated_at": dt.datetime.now().isoformat(timespec="seconds"),
        }
        _safe_json_write(brief_path, result)
        with _US_BRIEF_LOCK:
            _US_BRIEF_RESULT[flight_key] = result
        return result
    finally:
        if is_owner and ev is not None:
            with _US_BRIEF_LOCK:
                _US_BRIEF_INFLIGHT.pop(flight_key, None)
            ev.set()


# ==============================================================================
# 5. Flask API 엔드포인트 (/api/sec_10q/*)
# ==============================================================================

@sec_10q_bp.route("/companies", methods=["GET", "POST", "DELETE"])
def api_companies():
    """미국 관심 기업 목록 조회 / 추가 / 삭제 (이메일·API 키·UA 원문 절대 미노출)."""
    try:
        ua_info = _inspect_sec_user_agent()
        ua = ua_info["ua"]
        ua_diag = {
            "configured": ua_info["configured"],
            "has_email": ua_info["has_email"],
        }
        gemini_key, gemini_src = my_dart._resolve_gemini_api_key()

        if request.method == "GET":
            return jsonify({
                "status": "success",
                "companies": get_watchlist(),
                "sec_ua_status": ua_diag,
                "sec_meta": {
                    "user_agent_source": ua_info["source"],
                    "is_default_ua": not ua_info["valid"],
                    "configured": ua_info["configured"],
                    "has_email": ua_info["has_email"],
                    "ua_notice": ua_info["error_message"],
                },
                "key_status": {
                    "has_gemini_key": bool(gemini_key),
                    "gemini_source": gemini_src,
                    "has_agy_cli": my_dart._is_agy_available(),
                },
            })

        body = request.get_json(force=True, silent=True) or {}
        ua_info = _inspect_sec_user_agent(body)
        ua = ua_info["ua"]
        if request.method == "POST":
            query = str(body.get("query") or body.get("ticker") or body.get("name") or "").strip()
            resolved, err_code, err_msg = resolve_us_company_with_meta(query, ua, allow_download=ua_info["valid"])
            if not resolved:
                return jsonify({
                    "status": "error",
                    "error_code": err_code or ua_info["error_code"],
                    "message": err_msg or ua_info["error_message"],
                    "sec_ua_status": {"configured": ua_info["configured"], "has_email": ua_info["has_email"]},
                }), 404 if err_code == "TICKER_NOT_FOUND" else 400
            items = get_watchlist()
            existing = next((it for it in items if it["ticker"] == resolved["ticker"]), None)
            if existing:
                return jsonify({
                    "status": "success",
                    "already_exists": True,
                    "added": existing,
                    "companies": items,
                    "message": f"'{existing['ticker']}' ({existing['name']})은(는) 이미 관심 목록에 있습니다.",
                })
            items.append(resolved)
            save_watchlist(items)
            return jsonify({
                "status": "success",
                "already_exists": False,
                "added": resolved,
                "companies": items,
                "message": f"'{resolved['ticker']}' ({resolved['name']})을(를) 추가했습니다.",
            })

        # DELETE
        tk = _normalize_ticker(body.get("ticker") or request.args.get("ticker", ""))
        items = [it for it in get_watchlist() if it["ticker"] != tk]
        if not items:
            return jsonify({
                "status": "error",
                "error_code": "MIN_WATCHLIST",
                "message": "최소 1개 이상의 미국 관심 기업이 필요합니다.",
            }), 400
        save_watchlist(items)
        return jsonify({"status": "success", "companies": items, "message": f"'{tk}' 기업을 목록에서 제거했습니다."})
    except Exception as exc:
        logger.exception("sec_10q api_companies failed")
        return jsonify({
            "status": "error",
            "error_code": "INTERNAL_ERROR",
            "message": f"관심 기업 처리 중 오류가 발생했습니다: {_mask_email_in_text(exc)}",
        }), 500


@sec_10q_bp.route("/company/<ticker>", methods=["GET", "POST"])
def api_company_detail(ticker: str):
    """미국 기업 12개 분기 SEC EDGAR GAAP 실적 + 8-K/10-Q/10-K 발표일 + Yahoo 주간 주가."""
    body = request.get_json(force=True, silent=True) or {} if request.method == "POST" else {}
    ua_info = _inspect_sec_user_agent(body)
    ua = ua_info["ua"]
    ua_diag = {
        "configured": ua_info["configured"],
        "has_email": ua_info["has_email"],
    }
    gemini_key, _ = my_dart._resolve_gemini_api_key(body)
    force_refresh = str(
        body.get("force_refresh") or body.get("force") or request.args.get("force_refresh") or request.args.get("force") or ""
    ).lower() in ("1", "true", "yes")

    # SEC 요청 전 SEC_USER_AGENT 누락/형식 오류 선제 진단
    if not ua_info["valid"]:
        return jsonify({
            "status": "error",
            "error_code": ua_info["error_code"],
            "message": ua_info["error_message"],
            "sec_ua_status": ua_diag,
        }), 400

    company, err_code, err_msg = resolve_us_company_with_meta(ticker, ua, allow_download=True)
    if not company:
        return jsonify({"status": "error", "error_code": err_code, "message": err_msg, "sec_ua_status": ua_diag}), 404

    # SEC EDGAR 실적 조회와 Yahoo 주간 주가 조회 병렬 실행
    with ThreadPoolExecutor(max_workers=2) as pool:
        fin_fut = pool.submit(fetch_and_build_us_financials, company, ua, force_refresh)
        price_fut = pool.submit(fetch_weekly_us_prices, company["ticker"], force_refresh)
        try:
            fin_data = fin_fut.result()
        except Exception as exc:
            cached_fin = _safe_json_read(_get_storage_dir() / "companies" / f"{company['ticker']}_financials.json")
            err_clean = _mask_email_in_text(exc)
            if not (isinstance(cached_fin, dict) and cached_fin.get("quarters")):
                return jsonify({
                    "status": "error",
                    "error_code": "SEC_FETCH_ERROR",
                    "company": company,
                    "message": err_clean,
                    "sec_ua_status": ua_diag,
                }), 502
            fin_data = dict(cached_fin)
            fin_data["stale_notice"] = f"최신 SEC 조회 실패로 캐시 데이터를 표시합니다 ({err_clean})."
        try:
            weekly_prices = price_fut.result()
        except Exception:
            weekly_prices = []

    briefings_dir = _get_storage_dir() / "briefings"
    for q in fin_data.get("quarters", []):
        bp = briefings_dir / f"{company['ticker']}_{q['period']}.json"
        cached_b = _safe_json_read(bp)
        q["has_cached_briefing"] = bool(
            isinstance(cached_b, dict)
            and cached_b.get("filing_signature") == fin_data.get("filing_signature")
            and cached_b.get("briefing_engine") in ("gemini_api", "antigravity_cli")
        )

    return jsonify({
        "status": "success",
        "company": fin_data.get("company", company),
        "fiscal_end_month": fin_data.get("fiscal_end_month"),
        "filing_signature": fin_data.get("filing_signature", ""),
        "updated_at": fin_data.get("updated_at", ""),
        "stale_notice": fin_data.get("stale_notice", ""),
        "quarters": fin_data.get("quarters", []),
        "weekly_prices": weekly_prices,
        "csv_path": fin_data.get("csv_path", ""),
        "sec_ua_status": ua_diag,
        "sec_meta": {
            "user_agent_source": ua_info["source"],
            "is_default_ua": not ua_info["valid"],
            "configured": ua_info["configured"],
            "has_email": ua_info["has_email"],
            "ua_notice": ua_info["error_message"],
        },
        "key_status": {
            "has_gemini_key": bool(gemini_key),
            "has_agy_cli": my_dart._is_agy_available(),
        },
    })


@sec_10q_bp.route("/briefing", methods=["POST", "OPTIONS"])
def api_briefing():
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200

    body = request.get_json(force=True, silent=True) or {}
    ticker = _normalize_ticker(body.get("ticker") or "")
    period = str(body.get("period") or "").strip().upper()
    force_refresh = bool(body.get("force_refresh", False))

    if not ticker or not re.match(r"^FY\d{4}Q[1-4]$", period):
        return jsonify({"status": "error", "error_code": "BAD_PARAMS", "message": "유효한 티커와 회계분기(예: FY2025Q3)를 입력해 주세요."}), 400

    ua_info = _inspect_sec_user_agent(body)
    ua = ua_info["ua"]
    gemini_key, _ = my_dart._resolve_gemini_api_key(body)

    company, err_code, err_msg = resolve_us_company_with_meta(ticker, ua, allow_download=ua_info["valid"])
    if not company:
        return jsonify({"status": "error", "error_code": err_code, "message": err_msg}), 404

    fin_path = _get_storage_dir() / "companies" / f"{ticker}_financials.json"
    fin_data = _safe_json_read(fin_path)
    if not (isinstance(fin_data, dict) and fin_data.get("quarters")):
        if not ua_info["valid"]:
            return jsonify({
                "status": "error",
                "error_code": ua_info["error_code"],
                "message": ua_info["error_message"],
                "sec_ua_status": {"configured": ua_info["configured"], "has_email": ua_info["has_email"]},
            }), 400
        try:
            fin_data = fetch_and_build_us_financials(company, ua)
        except Exception as exc:
            return jsonify({"status": "error", "error_code": "SEC_FETCH_ERROR", "message": _mask_email_in_text(exc)}), 502

    quarter = next((q for q in fin_data.get("quarters", []) if q.get("period") == period), None)
    if not quarter:
        return jsonify({"status": "error", "error_code": "QUARTER_NOT_FOUND", "message": f"{period} 분기 실적 데이터가 없습니다."}), 404

    try:
        result = generate_us_quarter_briefing(
            company=fin_data.get("company", company),
            quarter=quarter,
            filing_signature=str(fin_data.get("filing_signature") or ""),
            gemini_api_key=gemini_key,
            force_refresh=force_refresh,
        )
        return jsonify(result)
    except Exception as exc:
        return jsonify({"status": "error", "error_code": "BRIEFING_ERROR", "message": my_dart._sanitize_secret(_mask_email_in_text(exc), gemini_key)}), 500
