# -*- coding: utf-8 -*-
"""
my_dart.py - [My dart] 관심 기업 12개 분기(3년) 연결 실적 · 잠정실적 공시일 · 주가 · AI 브리핑 엔진
- Blueprint: my_dart_bp (url_prefix="/api/my_dart")
- 데이터 저장: data/my_dart/ (Vercel 등 읽기 전용 환경에서는 /tmp/my_dart/ 자동 폴백)
- AI 브리핑 엔진: 1순위 Gemini API(google-genai Interactions API + Google Search 그라운딩)
                  2순위 Antigravity CLI(agy -p, 로컬 PC 전용)
                  3순위 안내 폴백(none)
  ※ Claude / Anthropic 호출은 일절 포함하지 않습니다.
"""
from __future__ import annotations

import csv
import datetime as dt
import io
import json
import logging
import math
import os
import re
import shutil
import subprocess
import threading
import time
import zipfile
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple
from urllib.parse import urlparse

import requests
from requests.adapters import HTTPAdapter
from bs4 import BeautifulSoup
from flask import Blueprint, jsonify, make_response, request

logger = logging.getLogger(__name__)

my_dart_bp = Blueprint("my_dart_bp", __name__, url_prefix="/api/my_dart")

_BASE_DIR = Path(__file__).resolve().parent
_MEMORY_CACHE: Dict[str, Any] = {}
_CACHE_LOCK = threading.RLock()
_CORP_CODE_LOCK = threading.RLock()
_BRIEFING_LOCK = threading.Lock()
_BRIEFING_INFLIGHT: Dict[str, threading.Event] = {}
_BRIEFING_INFLIGHT_RESULT: Dict[str, Dict[str, Any]] = {}
_GEMINI_COOLDOWN_UNTIL: Dict[str, float] = {}
_GEMINI_COOLDOWN_SEC = 60.0
_HTTP_TIMEOUT = (4, 8)
_DART_MAX_WORKERS = 6

# 연결 풀링 Session (TCP/TLS 핸드셰이크 재사용)
_HTTP_SESSION_LOCK = threading.Lock()
_HTTP_SESSION: Optional[requests.Session] = None
_STATIC_CORP_CODES_CACHE: Optional[Dict[str, str]] = None


def _get_http_session() -> requests.Session:
    global _HTTP_SESSION
    with _HTTP_SESSION_LOCK:
        if _HTTP_SESSION is None:
            s = requests.Session()
            adapter = HTTPAdapter(pool_connections=12, pool_maxsize=12, max_retries=0)
            s.mount("https://", adapter)
            s.mount("http://", adapter)
            s.headers.update(HTTP_HEADERS)
            _HTTP_SESSION = s
        return _HTTP_SESSION


def _load_static_kr_corp_codes() -> Dict[str, str]:
    """번들된 경량 정적 상장사 매핑(quant_cache/kr_corp_codes.json, ~53KB) 메모리 캐시 로드."""
    global _STATIC_CORP_CODES_CACHE
    if _STATIC_CORP_CODES_CACHE is not None:
        return _STATIC_CORP_CODES_CACHE
    loaded: Dict[str, str] = {}
    for cand in (
        _BASE_DIR / "quant_cache" / "kr_corp_codes.json",
        _BASE_DIR / "data" / "kr_corp_codes.json",
    ):
        if cand.exists():
            try:
                raw = json.loads(cand.read_text(encoding="utf-8"))
                if isinstance(raw, dict):
                    loaded = {str(k).zfill(6): str(v).strip() for k, v in raw.items() if len(str(v).strip()) == 8}
                    if loaded:
                        break
            except Exception:
                continue
    # 기본 5개사 내장 보강
    for c in DEFAULT_COMPANIES:
        if c.get("stock_code") and len(c.get("corp_code", "")) == 8:
            loaded.setdefault(c["stock_code"], c["corp_code"])
    _STATIC_CORP_CODES_CACHE = loaded
    return loaded

# 기본 관심 기업 5곳 (추후 추가·변경 가능)
DEFAULT_COMPANIES: List[Dict[str, str]] = [
    {"name": "LG전자", "stock_code": "066570", "corp_code": "00401731"},
    {"name": "삼성전자", "stock_code": "005930", "corp_code": "00126380"},
    {"name": "한화오션", "stock_code": "042660", "corp_code": "00113410"},
    {"name": "HD현대중공업", "stock_code": "329180", "corp_code": "01390344"},
    {"name": "NAVER", "stock_code": "035420", "corp_code": "00266961"},
]

# OpenDART 보고서 코드 (정기보고서)
REPRT_CODE_MAP = {
    1: "11013",  # 1분기보고서
    2: "11012",  # 반기보고서
    3: "11014",  # 3분기보고서
    4: "11011",  # 사업보고서 (연간)
}

OPEN_DART_BASE = "https://opendart.fss.or.kr/api"
HTTP_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "ko-KR,ko;q=0.9,en-US;q=0.8",
}

DEFAULT_GEMINI_MODEL = "gemini-4-hydrogen"

# 투자 권유·전망 금칙어 필터
FORBIDDEN_ADVICE_PATTERNS = [
    r"사라",
    r"팔아라",
    r"매수\s*추천",
    r"매도\s*추천",
    r"강력\s*매수",
    r"강력\s*매도",
    r"적극\s*매수",
    r"적극\s*매도",
    r"비중\s*확대\s*추천",
    r"오를\s*것\s*같",
    r"내릴\s*것\s*같",
    r"떨어질\s*것\s*같",
    r"상승할\s*전망입니다",
    r"하락할\s*전망입니다",
    r"목표\s*주가\s*\d",
]

# AI 브리핑 JSON 스키마 (Gemini API response_format & agy --json-schema 공용)
BRIEFING_JSON_SCHEMA: Dict[str, Any] = {
    "type": "object",
    "properties": {
        "reasons": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "direction": {"type": "string", "enum": ["up", "down"]},
                    "headline": {"type": "string"},
                    "detail": {"type": "string"},
                    "media": {"type": "string"},
                    "date": {"type": "string"},
                    "url": {"type": "string"},
                    "verify_keywords": {
                        "type": "array",
                        "items": {"type": "string"},
                    },
                },
                "required": ["direction", "headline", "detail", "media", "date", "url"],
            },
        },
        "next_watch": {"type": "string"},
    },
    "required": ["reasons", "next_watch"],
}


# ==============================================================================
# 0. 스토리지 · .env · 보안 유틸
# ==============================================================================

def _get_storage_dir() -> Path:
    """data/my_dart/ 우선, 읽기 전용 환경(Vercel 등)에서는 /tmp/my_dart/ 폴백."""
    candidates = []
    if os.environ.get("VERCEL"):
        candidates.append(Path("/tmp") / "my_dart")
    else:
        candidates.append(_BASE_DIR / "data" / "my_dart")
        candidates.append(Path("/tmp") / "my_dart")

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
    return Path("/tmp") / "my_dart"


def _read_dotenv_value(var_name: str) -> str:
    """서버 환경변수 우선, 없으면 프로젝트 루트 .env에서 키 조회 (평문 로그 금지)."""
    env_val = (os.environ.get(var_name) or "").strip()
    if env_val:
        return env_val

    dotenv_path = _BASE_DIR / ".env"
    if not dotenv_path.exists():
        return ""
    try:
        for raw_line in dotenv_path.read_text(encoding="utf-8", errors="ignore").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            if k.strip() == var_name:
                return v.strip().strip('"').strip("'")
    except OSError:
        pass
    return ""


def _sanitize_secret(text: Any, *secrets: str) -> str:
    """오류 메시지·응답에 API 키가 절대 노출되지 않도록 마스킹."""
    out = str(text or "")
    for sec in secrets:
        s = (sec or "").strip()
        if s and len(s) >= 6:
            out = out.replace(s, "[REDACTED]")
    # 일반적인 키 패턴 추가 마스킹
    out = re.sub(r"crtfc_key=[A-Za-z0-9_\-]+", "crtfc_key=[REDACTED]", out)
    out = re.sub(r"key=[A-Za-z0-9_\-]{12,}", "key=[REDACTED]", out)
    out = re.sub(r"AIza[0-9A-Za-z_\-]{20,}", "[REDACTED]", out)
    return out


def _resolve_dart_api_key(body: Optional[Dict[str, Any]] = None) -> Tuple[str, str]:
    """(key, source) 반환: 환경설정 헤더/바디 1순위 -> .env/환경변수 폴백."""
    hdr = (request.headers.get("X-OpenDART-Key") or "").strip()
    if hdr:
        return hdr, "settings"
    if isinstance(body, dict):
        bk = str(body.get("dart_api_key") or "").strip()
        if bk:
            return bk, "settings"
    for env_name in ("DART_API_KEY", "OPENDART_API_KEY"):
        val = _read_dotenv_value(env_name)
        if val:
            return val, "env"
    return "", "none"


def _resolve_gemini_api_key(body: Optional[Dict[str, Any]] = None) -> Tuple[str, str]:
    """(key, source) 반환: 환경설정 헤더/바디 1순위 -> .env/환경변수 폴백."""
    hdr = (request.headers.get("X-Gemini-Key") or "").strip()
    if hdr:
        return hdr, "settings"
    if isinstance(body, dict):
        bk = str(body.get("gemini_api_key") or "").strip()
        if bk:
            return bk, "settings"
    val = _read_dotenv_value("GEMINI_API_KEY")
    if val:
        return val, "env"
    return "", "none"


def _is_agy_available() -> bool:
    """로컬 PC 환경에서만 Antigravity CLI(agy) 사용 가능 여부 확인."""
    if os.environ.get("VERCEL"):
        return False
    return bool(shutil.which("agy"))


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
        logger.debug("my_dart JSON write skipped (%s): %s", path.name, exc)


def _normalize_code6(raw: str) -> str:
    digits = re.sub(r"\D", "", str(raw or ""))
    return digits.zfill(6) if 1 <= len(digits) <= 6 else ""


def _parse_amount(raw: Any) -> Optional[float]:
    """OpenDART 금액 문자열('1,234,567', '-', '')을 float(원)으로 파싱. 없으면 None."""
    if raw is None:
        return None
    s = str(raw).strip().replace(",", "").replace(" ", "")
    if not s or s in ("-", "--", "N/A", "null", "None"):
        return None
    # 괄호 음수 표기 방어: (1234) -> -1234
    if s.startswith("(") and s.endswith(")"):
        s = "-" + s[1:-1]
    try:
        val = float(s)
        return val if math.isfinite(val) else None
    except ValueError:
        return None


# ==============================================================================
# 1. 관심 기업 관리 & OpenDART corpCode.xml 캐시/매핑
# ==============================================================================

def _watchlist_path() -> Path:
    return _get_storage_dir() / "watchlist.json"


def get_watchlist() -> List[Dict[str, str]]:
    saved = _safe_json_read(_watchlist_path())
    if isinstance(saved, list) and len(saved) > 0:
        cleaned = []
        seen = set()
        for it in saved:
            code = _normalize_code6(it.get("stock_code", ""))
            name = str(it.get("name") or "").strip()
            if not code or code in seen:
                continue
            seen.add(code)
            cleaned.append({
                "name": name or code,
                "stock_code": code,
                "corp_code": str(it.get("corp_code") or "").strip(),
            })
        if cleaned:
            return cleaned
    return [dict(c) for c in DEFAULT_COMPANIES]


def save_watchlist(items: List[Dict[str, str]]) -> None:
    _safe_json_write(_watchlist_path(), items)


def _corp_code_cache_path() -> Path:
    return _get_storage_dir() / "corp_code_map.json"


def get_corp_code_mapping(dart_api_key: str, allow_download: bool = True) -> Dict[str, Any]:
    """
    경량 정적 상장사 매핑(quant_cache/kr_corp_codes.json, ~53KB)을 1순위로 사용하고,
    로컬에 없는 신규 종목 추가 시에만 OpenDART corpCode.xml ZIP을 fallback으로 다운로드.
    """
    static_map = _load_static_kr_corp_codes()
    with _CORP_CODE_LOCK:
        cache_path = _corp_code_cache_path()
        cached = _safe_json_read(cache_path)
        if isinstance(cached, dict) and isinstance(cached.get("by_stock"), dict) and len(cached["by_stock"]) > 100:
            merged_by_stock = {**static_map, **cached["by_stock"]}
            return {**cached, "by_stock": merged_by_stock}

        # 정적 번들 맵에 상장사가 충분하면 실시간 corpCode.xml 다운로드 생략
        if len(static_map) > 100 and not allow_download:
            return {"by_stock": dict(static_map), "by_name": {}, "is_static": True}

        # 기존 프로젝트 캐시 재사용 시도
        for legacy in (
            _BASE_DIR / ".quant_cache" / "dart_corp_code_map.json",
            _BASE_DIR / "quant_cache" / "dart_corp_code_map.json",
        ):
            if legacy.exists():
                try:
                    raw = json.loads(legacy.read_text(encoding="utf-8"))
                    if isinstance(raw, dict) and len(raw) > 100:
                        packed = {"by_stock": {**static_map, **raw}, "by_name": {}, "updated_at": dt.date.today().isoformat()}
                        _safe_json_write(cache_path, packed)
                        return packed
                except Exception:
                    pass

        if len(static_map) > 100:
            # 기본 경량 맵 반환 (미등록 종목일 때만 resolve_company_with_meta에서 allow_download=True 강제 호출)
            return {"by_stock": dict(static_map), "by_name": {}, "is_static": True}

        if not dart_api_key or not allow_download:
            fallback_by_stock = {c["stock_code"]: c["corp_code"] for c in DEFAULT_COMPANIES if c.get("corp_code")}
            fallback_by_name = {
                c["name"].replace(" ", "").upper(): {
                    "corp_code": c["corp_code"],
                    "stock_code": c["stock_code"],
                    "name": c["name"],
                }
                for c in DEFAULT_COMPANIES if c.get("corp_code")
            }
            return {"by_stock": {**static_map, **fallback_by_stock}, "by_name": fallback_by_name, "is_fallback": True}

        # OpenDART corpCode.xml ZIP 다운로드 (로컬 정적 맵 미보유 종목 추가 시에만 fallback)
        try:
            resp = _get_http_session().get(
                f"{OPEN_DART_BASE}/corpCode.xml",
                params={"crtfc_key": dart_api_key},
                timeout=(4, 10),
            )
            resp.raise_for_status()
            if not resp.content[:2] == b"PK":
                raise RuntimeError("OpenDART corpCode 응답이 ZIP 형식이 아닙니다. 인증키 상태를 확인해 주세요.")

            by_stock: Dict[str, str] = {}
            by_name: Dict[str, Dict[str, str]] = {}
            with zipfile.ZipFile(io.BytesIO(resp.content)) as zf:
                xml_names = [n for n in zf.namelist() if n.lower().endswith(".xml")]
                if not xml_names:
                    raise RuntimeError("corpCode ZIP 내 XML 파일이 없습니다.")
                with zf.open(xml_names[0]) as xf:
                    tree = ET.parse(xf)
                    for el in tree.findall(".//list"):
                        corp_code = (el.findtext("corp_code") or "").strip()
                        stock_code = (el.findtext("stock_code") or "").strip()
                        corp_name = (el.findtext("corp_name") or "").strip()
                        if len(corp_code) != 8:
                            continue
                        if stock_code and len(stock_code) == 6 and stock_code.isdigit():
                            by_stock[stock_code] = corp_code
                            if corp_name:
                                by_name[corp_name.replace(" ", "").upper()] = {
                                    "corp_code": corp_code,
                                    "stock_code": stock_code,
                                    "name": corp_name,
                                }
            packed = {
                "by_stock": by_stock,
                "by_name": by_name,
                "updated_at": dt.date.today().isoformat(),
            }
            _safe_json_write(cache_path, packed)
            return packed
        except Exception as exc:
            err_msg = _sanitize_secret(exc, dart_api_key)
            logger.warning("corpCode.xml download failed: %s", err_msg)
            fallback_by_stock = {c["stock_code"]: c["corp_code"] for c in DEFAULT_COMPANIES if c.get("corp_code")}
            fallback_by_name = {
                c["name"].replace(" ", "").upper(): {
                    "corp_code": c["corp_code"],
                    "stock_code": c["stock_code"],
                    "name": c["name"],
                }
                for c in DEFAULT_COMPANIES if c.get("corp_code")
            }
            return {
                "by_stock": fallback_by_stock,
                "by_name": fallback_by_name,
                "is_fallback": True,
                "error_message": err_msg,
            }


def _lookup_krx_listed_fallback(query: str) -> Optional[Dict[str, str]]:
    """quant_cache/krx_listed_stocks.json에서 종목명 또는 6자리 코드 보조 매핑."""
    q = str(query or "").strip()
    if not q:
        return None
    code6 = _normalize_code6(q) if re.fullmatch(r"\d{1,6}", q) else ""
    norm = q.replace(" ", "").upper()
    for p in (
        _BASE_DIR / "quant_cache" / "krx_listed_stocks.json",
        _BASE_DIR / ".quant_cache" / "krx_listed_stocks.json",
    ):
        if not p.exists():
            continue
        try:
            items = json.loads(p.read_text(encoding="utf-8"))
            if not isinstance(items, list):
                continue
            for it in items:
                tk = _normalize_code6(it.get("ticker") or it.get("stock_code") or "")
                nm = str(it.get("name") or "").strip()
                if not tk:
                    continue
                if (code6 and tk == code6) or (nm and nm.replace(" ", "").upper() == norm):
                    return {"name": nm or tk, "stock_code": tk, "corp_code": ""}
        except Exception:
            continue
    return None


def resolve_company_with_meta(query: str, dart_api_key: str) -> Tuple[Optional[Dict[str, str]], str, str]:
    """
    종목코드(6자리) 또는 회사명으로 ({name, stock_code, corp_code}, error_code, error_message) 반환.
    - corpCode.xml 실패나 키 미설정 시에도 기본 5개사 + KRX 목록 폴백으로 500 에러 방지.
    """
    q = str(query or "").strip()
    if not q:
        return None, "EMPTY_QUERY", "추가할 회사명 또는 종목코드를 입력해 주세요."
    code6 = _normalize_code6(q) if re.fullmatch(r"\d{1,6}", q) else ""
    norm_name = q.replace(" ", "").upper()

    # 1) 기존 관심 기업
    for c in get_watchlist():
        if (code6 and c["stock_code"] == code6) or c["name"].replace(" ", "").upper() == norm_name:
            if len(c.get("corp_code", "")) == 8:
                return dict(c), "", ""
            code6 = c["stock_code"]
            norm_name = c["name"].replace(" ", "").upper()
            break

    # 2) 기본 5개사 내장 매핑 (네트워크/키 불필요)
    for c in DEFAULT_COMPANIES:
        if (code6 and c["stock_code"] == code6) or c["name"].replace(" ", "").upper() == norm_name:
            return dict(c), "", ""

    # 2.5) 경량 정적 상장사 맵(quant_cache/kr_corp_codes.json) 즉시 조회 (0ms 수준, ZIP 다운로드 불필요)
    static_codes = _load_static_kr_corp_codes()
    krx_hit = _lookup_krx_listed_fallback(q)
    if code6 and code6 in static_codes:
        nm = krx_hit["name"] if krx_hit else code6
        return {"name": nm, "stock_code": code6, "corp_code": static_codes[code6]}, "", ""
    if krx_hit and krx_hit["stock_code"] in static_codes:
        krx_hit["corp_code"] = static_codes[krx_hit["stock_code"]]
        return krx_hit, "", ""

    # 3) OpenDART corpCode.xml 캐시/다운로드 매핑 (정적 맵에 없는 종목만 fallback)
    mapping = get_corp_code_mapping(dart_api_key, allow_download=bool(dart_api_key))
    by_stock = mapping.get("by_stock") or {}
    by_name = mapping.get("by_name") or {}

    if code6 and code6 in by_stock:
        corp_code = by_stock[code6]
        matched_name = next((v.get("name") for v in by_name.values() if v.get("stock_code") == code6), None)
        if not matched_name:
            matched_name = krx_hit["name"] if krx_hit else code6
        return {"name": matched_name, "stock_code": code6, "corp_code": corp_code}, "", ""

    if norm_name in by_name:
        it = by_name[norm_name]
        return {"name": it["name"], "stock_code": it["stock_code"], "corp_code": it["corp_code"]}, "", ""

    # 4) KRX 상장 목록 폴백 (키 미설정/다운로드 실패 시에도 종목코드 기반으로 추가 허용)
    if krx_hit:
        corp_c = by_stock.get(krx_hit["stock_code"], "")
        krx_hit["corp_code"] = corp_c
        return krx_hit, "", ""

    if mapping.get("is_fallback") and not dart_api_key:
        return (
            None,
            "MISSING_DART_KEY",
            f"'{q}' 기업을 KRX 기본 목록에서 찾지 못했습니다. [환경설정]에 OpenDART API 키를 입력하면 전체 공시 기업 검색이 가능합니다.",
        )
    if mapping.get("is_fallback") and mapping.get("error_message"):
        return (
            None,
            "CORP_CODE_UNAVAILABLE",
            f"OpenDART 기업코드 목록 다운로드에 실패했습니다 ({mapping['error_message']}).",
        )
    return None, "COMPANY_NOT_FOUND", f"'{q}' 기업을 찾지 못했습니다. 정확한 회사명 또는 6자리 종목코드를 입력해 주세요."


def resolve_company_corp_code(query: str, dart_api_key: str) -> Optional[Dict[str, str]]:
    """종목코드(6자리) 또는 회사명으로 {name, stock_code, corp_code} 매핑."""
    comp, _, _ = resolve_company_with_meta(query, dart_api_key)
    return comp


# ==============================================================================
# 2. OpenDART 계정명 매핑 & 12개 분기(CFS 단독) 파싱/검증 엔진
# ==============================================================================

_REVENUE_NAMES = [
    "매출액", "영업수익", "수익(매출액)", "매출", "영업수익(매출액)", "수익",
]
_COGS_NAMES = [
    "매출원가",
]
_GROSS_PROFIT_NAMES = [
    "매출총이익", "매출총손익",
]
_SGA_NAMES = [
    "판매비와관리비", "판관비", "판매비와 관리비", "판매비및관리비",
]
_OP_EXPENSE_NAMES = [
    "영업비용", "영업비용합계", "영업비용 총계", "영업비용계",
]
_OP_PROFIT_NAMES = [
    "영업이익", "영업이익(손실)", "영업손익", "계속영업영업이익",
]
_PRETAX_NAMES = [
    "법인세비용차감전순이익", "법인세비용차감전순이익(손실)", "법인세차감전순이익",
    "법인세차감전 순이익", "법인세비용차감전계속영업이익", "법인세비용차감전계속사업이익",
    "법인세비용차감전순손익", "법인세비용차감전이익",
]
_NET_INCOME_NAMES = [
    "당기순이익", "당기순이익(손실)", "분기순이익", "분기순이익(손실)",
    "반기순이익", "반기순이익(손실)", "연결당기순이익", "연결분기순이익",
    "연결반기순이익", "당기순손익", "분기순손익", "반기순손익",
]

# IFRS 표준 account_id 보조 매칭
_ACCOUNT_ID_MAP = {
    "revenue": ["ifrs-full_Revenue", "ifrs_Revenue"],
    "cogs": ["ifrs-full_CostOfSales", "ifrs_CostOfSales"],
    "gross_profit": ["ifrs-full_GrossProfit", "ifrs_GrossProfit"],
    "sga": [
        "dart_TotalSellingGeneralAdministrativeExpenses",
        "ifrs-full_SellingGeneralAndAdministrativeExpenses",
    ],
    "op_expense": ["dart_OperatingExpenses", "ifrs-full_OperatingExpenses"],
    "operating_profit": ["dart_OperatingIncomeLoss", "ifrs-full_ProfitLossFromOperatingActivities"],
    "pretax_income": ["ifrs-full_ProfitLossBeforeTax", "ifrs_ProfitLossBeforeTax"],
    "net_income": ["ifrs-full_ProfitLoss", "ifrs_ProfitLoss"],
}


def _norm_account_name(name: str) -> str:
    s = re.sub(r"\s+", "", str(name or ""))
    # 로마숫자/번호 접두 제거 예: "I.매출액" -> "매출액"
    s = re.sub(r"^(?:[IVXⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩ]+|\d+)[\.\)\]]*", "", s)
    return s.strip()


def _match_is_row(rows: List[Dict[str, Any]], names: List[str], field_key: str, exclude_keywords: Tuple[str, ...] = ()) -> Optional[Dict[str, Any]]:
    """손익계산서(IS/CIS) 행에서 우선순위(account_id -> 정확명 -> 포함명)로 단일 항목 추출."""
    norm_targets = [_norm_account_name(n) for n in names]
    target_ids = set(_ACCOUNT_ID_MAP.get(field_key, []))

    def _is_excluded(nm: str) -> bool:
        return any(ex in nm for ex in exclude_keywords)

    # 1) 손익계산서(IS) 우선, 없으면 포괄손익계산서(CIS)
    for sj_pref in (("IS",), ("CIS",)):
        scoped = [r for r in rows if str(r.get("sj_div") or "").upper() in sj_pref]
        if not scoped:
            continue
        # 1-a) 표준 account_id 정확 일치
        if target_ids:
            for r in scoped:
                aid = str(r.get("account_id") or "").strip()
                nm = _norm_account_name(r.get("account_nm", ""))
                if aid in target_ids and not _is_excluded(nm):
                    return r
        # 1-b) 계정명 정확 일치
        for target in norm_targets:
            for r in scoped:
                nm = _norm_account_name(r.get("account_nm", ""))
                if nm == target and not _is_excluded(nm):
                    return r
        # 1-c) 짧은 계정명 우선 부분 일치 (단, 기타/총괄/주석/지배 비지배 제외)
        for target in norm_targets:
            if len(target) < 3:
                continue
            for r in scoped:
                nm = _norm_account_name(r.get("account_nm", ""))
                if nm.startswith(target) and not _is_excluded(nm) and len(nm) <= len(target) + 6:
                    return r
    return None


def _extract_statement_values(raw_rows: List[Dict[str, Any]]) -> Dict[str, Dict[str, Optional[float]]]:
    """
    fnlttSinglAcntAll.json 응답 행 리스트에서 각 계정의
      {thstrm_3m, thstrm_add, frmtrm_3m, frmtrm_add} 원 단위 값 추출.
    """
    is_rows = [
        r for r in (raw_rows or [])
        if str(r.get("sj_div") or "").upper() in ("IS", "CIS")
    ]

    specs = [
        ("revenue", _REVENUE_NAMES, ("금융", "이자", "기타", "배당", "외환", "처분")),
        ("cogs", _COGS_NAMES, ("금융", "기타")),
        ("gross_profit", _GROSS_PROFIT_NAMES, ()),
        ("sga", _SGA_NAMES, ("기타", "비율")),
        ("op_expense", _OP_EXPENSE_NAMES, ("기타영업비용", "금융", "영업외")),
        ("operating_profit", _OP_PROFIT_NAMES, ("차감", "계속", "중단", "법인세", "이전")),
        ("pretax_income", _PRETAX_NAMES, ("중단", "기타포괄")),
        ("net_income", _NET_INCOME_NAMES, ("지배", "비지배", "포괄", "주당", "중단", "계속영업순", "기본", "희석")),
    ]

    out: Dict[str, Dict[str, Optional[float]]] = {}
    for key, names, excludes in specs:
        row = _match_is_row(is_rows, names, key, excludes)
        if not row:
            out[key] = {"thstrm_3m": None, "thstrm_add": None, "frmtrm_3m": None, "frmtrm_add": None, "account_nm": None}
            continue
        out[key] = {
            "thstrm_3m": _parse_amount(row.get("thstrm_amount")),
            "thstrm_add": _parse_amount(row.get("thstrm_add_amount")),
            "frmtrm_3m": _parse_amount(row.get("frmtrm_amount")),
            "frmtrm_add": _parse_amount(row.get("frmtrm_add_amount")),
            "account_nm": str(row.get("account_nm") or "").strip(),
        }
    return out


def _fetch_dart_fnltt_all(corp_code: str, bsns_year: int, reprt_code: str, dart_api_key: str, fs_div: str = "CFS") -> Tuple[List[Dict[str, Any]], str]:
    """OpenDART fnlttSinglAcntAll.json 호출 (Session 연결 풀링 + timeout=(4,8)). 반환: (rows, status_code)."""
    try:
        resp = _get_http_session().get(
            f"{OPEN_DART_BASE}/fnlttSinglAcntAll.json",
            params={
                "crtfc_key": dart_api_key,
                "corp_code": corp_code,
                "bsns_year": str(bsns_year),
                "reprt_code": reprt_code,
                "fs_div": fs_div,
            },
            timeout=_HTTP_TIMEOUT,
        )
        resp.raise_for_status()
        data = resp.json()
        status = str(data.get("status") or "")
        if status == "000":
            return list(data.get("list") or []), "000"
        return [], status
    except Exception as exc:
        logger.warning("OpenDART fnltt failed (%s %s %s): %s", corp_code, bsns_year, reprt_code, _sanitize_secret(exc, dart_api_key))
        return [], "ERR"


def _fetch_dart_filing_list(corp_code: str, dart_api_key: str, bgn_de: str = "", end_de: str = "") -> List[Dict[str, Any]]:
    """
    OpenDART list.json 호출 (Session 연결 풀링 + timeout=(4,8), 8자리 corp_code 포함).
    최근 3.5년 정기보고서 + 잠정실적 공시 수집.
    """
    if not bgn_de:
        bgn_de = (dt.date.today() - dt.timedelta(days=365 * 4)).strftime("%Y%m%d")
    if not end_de:
        end_de = dt.date.today().strftime("%Y%m%d")

    items: List[Dict[str, Any]] = []
    sess = _get_http_session()
    for page_no in range(1, 5):
        try:
            resp = sess.get(
                f"{OPEN_DART_BASE}/list.json",
                params={
                    "crtfc_key": dart_api_key,
                    "corp_code": corp_code,
                    "bgn_de": bgn_de,
                    "end_de": end_de,
                    "page_no": str(page_no),
                    "page_count": "100",
                },
                timeout=_HTTP_TIMEOUT,
            )
            resp.raise_for_status()
            data = resp.json()
            if str(data.get("status") or "") != "000":
                break
            page_list = list(data.get("list") or [])
            items.extend(page_list)
            total_page = int(data.get("total_page") or 1)
            if page_no >= total_page:
                break
        except Exception as exc:
            logger.warning("OpenDART list.json failed (%s): %s", corp_code, _sanitize_secret(exc, dart_api_key))
            break
    return items


def _parse_provisional_dates(filings: List[Dict[str, Any]]) -> Dict[str, str]:
    """
    '연결재무제표 기준 잠정실적' 공시 중 분기별 가장 이른 공시일을 { '2025Q3': '2025-10-14', ... }로 매핑.
    """
    prov_map: Dict[str, str] = {}
    for f in filings:
        report_nm = str(f.get("report_nm") or "")
        if "잠정" not in report_nm or "실적" not in report_nm:
            continue
        if "연결재무제표" not in report_nm.replace(" ", ""):
            continue
        rcept_dt = str(f.get("rcept_dt") or "").strip()
        if not (len(rcept_dt) == 8 and rcept_dt.isdigit()):
            continue
        iso_dt = f"{rcept_dt[:4]}-{rcept_dt[4:6]}-{rcept_dt[6:8]}"
        dt_obj = dt.date(int(rcept_dt[:4]), int(rcept_dt[4:6]), int(rcept_dt[6:8]))

        # 분기 추론: 제목에 '2025년3분기' 등이 있으면 우선, 없으면 공시 월 기반 직전 분기 추정
        qk = None
        m = re.search(r"(20\d{2})\s*년?\s*([1-4])\s*분기", report_nm)
        if m:
            qk = f"{m.group(1)}Q{m.group(2)}"
        else:
            m_half = re.search(r"(20\d{2})\s*년?\s*반기", report_nm)
            if m_half:
                qk = f"{m_half.group(1)}Q2"
            elif dt_obj.month in (1, 2):
                qk = f"{dt_obj.year - 1}Q4"
            elif dt_obj.month in (4, 5):
                qk = f"{dt_obj.year}Q1"
            elif dt_obj.month in (7, 8):
                qk = f"{dt_obj.year}Q2"
            elif dt_obj.month in (10, 11):
                qk = f"{dt_obj.year}Q3"

        if qk:
            # 같은 분기에 여러 번 나왔으면 가장 이른 날 저장
            if qk not in prov_map or iso_dt < prov_map[qk]:
                prov_map[qk] = iso_dt
    return prov_map


def _parse_regular_filing_signature(filings: List[Dict[str, Any]]) -> Tuple[str, Dict[str, str]]:
    """정기보고서(분기/반기/사업보고서) 최신 접수번호 시그니처와 분기별 공시일 추출."""
    reg_dates: Dict[str, str] = {}
    sig_parts: List[str] = []
    for f in filings:
        rnm = str(f.get("report_nm") or "")
        if not any(k in rnm for k in ("분기보고서", "반기보고서", "사업보고서")):
            continue
        rcept_no = str(f.get("rcept_no") or "").strip()
        rcept_dt = str(f.get("rcept_dt") or "").strip()
        if rcept_no:
            sig_parts.append(rcept_no)
        m = re.search(r"\((\d{4})\.(\d{2})\)", rnm)
        if m and len(rcept_dt) == 8:
            yr, mo = int(m.group(1)), int(m.group(2))
            q = 1 if mo == 3 else (2 if mo == 6 else (3 if mo == 9 else (4 if mo == 12 else 0)))
            if q:
                qk = f"{yr}Q{q}"
                iso = f"{rcept_dt[:4]}-{rcept_dt[4:6]}-{rcept_dt[6:8]}"
                if qk not in reg_dates or iso > reg_dates[qk]:
                    reg_dates[qk] = iso
    sig_parts_sorted = sorted(set(sig_parts), reverse=True)[:12]
    return "|".join(sig_parts_sorted), reg_dates


def _compute_waterfall_decomposition(cur: Dict[str, Any], prev: Optional[Dict[str, Any]]) -> Dict[str, Any]:
    """
    영업이익 전년 동기 대비(YoY) 증감 요인 분해 (정확히 3막대 합 = OP1 - OP0).
      - 판매 규모 = (R1 - R0) * (OP0 / R0)
      - 원가율 효과 = (C0/R0 - C1/R1) * R1  (원가율 하락 시 +)
      - 판관비율 효과 = (S0/R0 - S1/R1) * R1 (판관비율 하락 시 +)
      - 매출원가/판관비 미구분(영업비용 구조): 영업비용률 효과 = (E0/R0 - E1/R1) * R1
    """
    if not prev:
        return {"available": False, "reason": "전년 동기 데이터가 없어 요인 분해를 계산할 수 없습니다.", "bars": []}

    r1 = cur.get("revenue")
    r0 = prev.get("revenue")
    op1 = cur.get("operating_profit")
    op0 = prev.get("operating_profit")
    if None in (r1, r0, op1, op0) or r0 == 0 or r1 == 0:
        return {"available": False, "reason": "매출 또는 영업이익 누락으로 요인 분해를 계산할 수 없습니다.", "bars": []}

    actual_diff = float(op1 - op0)
    op_margin_0 = float(op0) / float(r0)
    sales_scale = (float(r1) - float(r0)) * op_margin_0

    c1, c0 = cur.get("cogs"), prev.get("cogs")
    s1, s0 = cur.get("sga"), prev.get("sga")
    e1, e0 = cur.get("op_expense"), prev.get("op_expense")

    # 매출원가+판관비 분해 가능 여부 및 영업이익 합계 정합성 확인
    has_split = None not in (c1, c0, s1, s0)
    split_matches = False
    if has_split:
        re1 = float(r1) - float(c1) - float(s1)
        re0 = float(r0) - float(c0) - float(s0)
        tol1 = max(1e8, abs(float(op1)) * 0.005)
        tol0 = max(1e8, abs(float(op0)) * 0.005)
        split_matches = abs(re1 - float(op1)) <= tol1 and abs(re0 - float(op0)) <= tol0

    if has_split and split_matches:
        cogs_rate_0 = float(c0) / float(r0)
        cogs_rate_1 = float(c1) / float(r1)
        sga_rate_0 = float(s0) / float(r0)
        sga_rate_1 = float(s1) / float(r1)
        cogs_eff = (cogs_rate_0 - cogs_rate_1) * float(r1)
        sga_eff = (sga_rate_0 - sga_rate_1) * float(r1)
        residual = actual_diff - (sales_scale + cogs_eff + sga_eff)
        # 반올림/미세 기타항목(0.5% 이내)만 마지막 막대 보정
        sga_eff_adj = sga_eff + residual if abs(residual) <= max(1e8, abs(actual_diff) * 0.01) else sga_eff
        bars = [
            {
                "key": "sales_scale",
                "label": "판매 규모",
                "value": round(sales_scale, 0),
                "formula": "(올해 매출 - 작년 매출) × 작년 영업이익률",
                "detail": {
                    "r1": r1, "r0": r0, "op_margin_0_pct": round(op_margin_0 * 100, 2),
                },
            },
            {
                "key": "cogs_effect",
                "label": "원가율 효과",
                "value": round(cogs_eff, 0),
                "formula": "(작년 원가율 - 올해 원가율) × 올해 매출",
                "detail": {
                    "rate_0_pct": round(cogs_rate_0 * 100, 2),
                    "rate_1_pct": round(cogs_rate_1 * 100, 2),
                    "r1": r1,
                },
            },
            {
                "key": "sga_effect",
                "label": "판관비율 효과",
                "value": round(sga_eff_adj, 0),
                "formula": "(작년 판관비율 - 올해 판관비율) × 올해 매출",
                "detail": {
                    "rate_0_pct": round(sga_rate_0 * 100, 2),
                    "rate_1_pct": round(sga_rate_1 * 100, 2),
                    "r1": r1,
                },
            },
        ]
        if abs(actual_diff - sum(b["value"] for b in bars)) > max(1e6, abs(actual_diff) * 0.01):
            bars.append({
                "key": "other_effect",
                "label": "기타 영업손익",
                "value": round(actual_diff - sum(b["value"] for b in bars), 0),
                "formula": "실제 영업이익 증감 - (판매 규모 + 원가율 + 판관비율)",
                "detail": {},
            })
        return {
            "available": True,
            "mode": "split_cogs_sga",
            "op_prev": op0,
            "op_curr": op1,
            "actual_diff": round(actual_diff, 0),
            "bars_sum": round(sum(b["value"] for b in bars), 0),
            "is_reconciled": abs(round(actual_diff, 0) - round(sum(b["value"] for b in bars), 0)) <= max(1e6, abs(actual_diff) * 0.005),
            "bars": bars,
        }

    # 영업비용(OP Expense) 합산 구조 (예: NAVER)
    op_exp_1 = e1 if e1 is not None else (float(r1) - float(op1))
    op_exp_0 = e0 if e0 is not None else (float(r0) - float(op0))
    exp_rate_0 = float(op_exp_0) / float(r0)
    exp_rate_1 = float(op_exp_1) / float(r1)
    exp_eff = (exp_rate_0 - exp_rate_1) * float(r1)
    exp_source = "공시 영업비용" if (e1 is not None and e0 is not None) else "매출 - 영업이익(영업비용 합산)"
    bars = [
        {
            "key": "sales_scale",
            "label": "판매 규모",
            "value": round(sales_scale, 0),
            "formula": "(올해 매출 - 작년 매출) × 작년 영업이익률",
            "detail": {"r1": r1, "r0": r0, "op_margin_0_pct": round(op_margin_0 * 100, 2)},
        },
        {
            "key": "opex_effect",
            "label": "영업비용률 효과",
            "value": round(exp_eff, 0),
            "formula": "(작년 영업비용률 - 올해 영업비용률) × 올해 매출",
            "detail": {
                "rate_0_pct": round(exp_rate_0 * 100, 2),
                "rate_1_pct": round(exp_rate_1 * 100, 2),
                "r1": r1,
                "source": exp_source,
            },
        },
    ]
    return {
        "available": True,
        "mode": "combined_opex",
        "op_prev": op0,
        "op_curr": op1,
        "actual_diff": round(actual_diff, 0),
        "bars_sum": round(sum(b["value"] for b in bars), 0),
        "is_reconciled": abs(round(actual_diff, 0) - round(sum(b["value"] for b in bars), 0)) <= max(1e6, abs(actual_diff) * 0.005),
        "note": "매출원가와 판관비를 구분 공시하지 않는 구조이므로 영업비용률 효과로 합산했습니다.",
        "bars": bars,
    }


def fetch_and_build_financials(company: Dict[str, str], dart_api_key: str, force_refresh: bool = False) -> Dict[str, Any]:
    """
    OpenDART에서 최근 12개 분기(비교 계산을 위해 최대 4개년 정기보고서) CFS 단독 실적 수집 및 CSV/JSON 저장.
    - 정정 수치 반영: 더 최신 연도 보고서의 frmtrm(전기 비교 수치) 우선 적용
    - Q1/Q2/Q3: thstrm_amount(3개월 단독) 우선, 없을 때 누적 차감
    - Q4: FY(11011) - Q3 9개월 누적(11014)
    """
    stock_code = company["stock_code"]
    corp_code = company["corp_code"]
    name = company["name"]

    storage_dir = _get_storage_dir()
    fin_json_path = storage_dir / "companies" / f"{stock_code}_financials.json"
    fin_csv_path = storage_dir / "companies" / f"{stock_code}_financials.csv"

    cached = _safe_json_read(fin_json_path)

    # 공시 목록 조회 + 다중 분기 fnlttSinglAcntAll.json 병렬 실행
    filings: List[Dict[str, Any]] = []
    latest_sig = ""
    reg_dates: Dict[str, str] = {}
    prov_dates: Dict[str, str] = {}

    if not dart_api_key:
        if isinstance(cached, dict) and cached.get("quarters"):
            return cached
        raise RuntimeError("환경설정에서 OpenDART API 키를 먼저 입력해 주세요.")

    # 캐시가 있으면 공시 목록만 먼저 짧게 확인해 변경 없을 시 다중 호출 생략
    dart_list_ms = 0
    dart_fs_ms = 0
    cache_hit = False
    partial_warnings: List[str] = []

    if not force_refresh and isinstance(cached, dict) and cached.get("quarters"):
        _t_list0 = time.perf_counter()
        try:
            filings = _fetch_dart_filing_list(corp_code, dart_api_key)
        except Exception:
            filings = []
            partial_warnings.append("잠정실적 공시 목록 조회 지연으로 캐시 공시일을 유지했습니다.")
        dart_list_ms = int(round((time.perf_counter() - _t_list0) * 1000))
        latest_sig, reg_dates = _parse_regular_filing_signature(filings)
        prov_dates = _parse_provisional_dates(filings)
        if not latest_sig or cached.get("filing_signature") == latest_sig:
            cache_hit = True
            if prov_dates:
                cached["provisional_dates"] = {**(cached.get("provisional_dates") or {}), **prov_dates}
                for q in cached.get("quarters", []):
                    pk = q.get("period")
                    if pk in prov_dates:
                        q["provisional_date"] = prov_dates[pk]
                _safe_json_write(fin_json_path, cached)
            cached_out = dict(cached)
            cached_out["_timings"] = {"dart_list_ms": dart_list_ms, "dart_fs_ms": 0, "cache_hit": True, "partial_warnings": partial_warnings}
            return cached_out

    # 최대 최근 4개 연도(올해 포함 5년치 창)의 정기보고서 작업 목록 구성
    this_year = dt.date.today().year
    cur_q = (dt.date.today().month - 1) // 3 + 1
    years_to_query = list(range(this_year - 4, this_year + 1))
    query_targets: List[Tuple[int, int, str]] = []
    for yr in years_to_query:
        for q_num in (1, 2, 3, 4):
            if yr == this_year and q_num > cur_q:
                continue
            query_targets.append((yr, q_num, REPRT_CODE_MAP[q_num]))

    # raw_reports[(year, q)] = {"fs_div": "CFS"|"OFS", "data": extracted}
    raw_reports: Dict[Tuple[int, int], Dict[str, Any]] = {}
    has_any_cfs = False

    def _timed_list_fetch() -> Tuple[List[Dict[str, Any]], int]:
        tl0 = time.perf_counter()
        try:
            res_l = _fetch_dart_filing_list(corp_code, dart_api_key)
        except Exception:
            res_l = []
        return res_l, int(round((time.perf_counter() - tl0) * 1000))

    _t_fs0 = time.perf_counter()
    with ThreadPoolExecutor(max_workers=_DART_MAX_WORKERS) as pool:
        list_future = None
        if not filings:
            list_future = pool.submit(_timed_list_fetch)
        cfs_futures = {
            pool.submit(_fetch_dart_fnltt_all, corp_code, yr, rc, dart_api_key, "CFS"): (yr, q_num, rc)
            for (yr, q_num, rc) in query_targets
        }
        missing_for_ofs: List[Tuple[int, int, str]] = []
        for fut in as_completed(cfs_futures):
            yr, q_num, rc = cfs_futures[fut]
            rows, st = fut.result()
            if st == "000" and rows:
                has_any_cfs = True
                raw_reports[(yr, q_num)] = {
                    "fs_div": "CFS",
                    "data": _extract_statement_values(rows),
                }
            elif st == "013":
                missing_for_ofs.append((yr, q_num, rc))

        # CFS가 전혀 없는 기업일 때만 OFS 병렬 폴백 (불필요한 추가 왕복 방지)
        if not has_any_cfs and missing_for_ofs:
            ofs_futures = {
                pool.submit(_fetch_dart_fnltt_all, corp_code, yr, rc, dart_api_key, "OFS"): (yr, q_num)
                for (yr, q_num, rc) in missing_for_ofs
            }
            for fut in as_completed(ofs_futures):
                yr, q_num = ofs_futures[fut]
                rows_ofs, st_ofs = fut.result()
                if st_ofs == "000" and rows_ofs:
                    raw_reports[(yr, q_num)] = {
                        "fs_div": "OFS",
                        "data": _extract_statement_values(rows_ofs),
                    }

        dart_fs_ms = int(round((time.perf_counter() - _t_fs0) * 1000))

        # 부가 데이터(list.json 잠정실적일) 지연/실패 시에도 메인 재무제표는 정상 반환(부분 성공)
        if list_future is not None:
            try:
                filings, dart_list_ms = list_future.result(timeout=4)
                latest_sig, reg_dates = _parse_regular_filing_signature(filings)
                prov_dates = _parse_provisional_dates(filings)
            except Exception:
                partial_warnings.append("잠정실적 공시일(list.json) 응답이 지연되어 재무제표만 우선 표시했습니다.")

    if not raw_reports:
        raise RuntimeError(f"[{name}] OpenDART에서 정기보고서 재무제표를 찾지 못했습니다.")

    # CFS가 존재하는 기업이면 OFS 보고서를 섞지 않음
    if has_any_cfs:
        raw_reports = {k: v for k, v in raw_reports.items() if v["fs_div"] == "CFS"}

    # 각 연도/분기별 (1) 정정 반영 누적값(cum) (2) 3개월 단독값(standalone) 산출
    fields = ("revenue", "cogs", "sga", "op_expense", "operating_profit", "pretax_income", "net_income")
    quarter_records: Dict[Tuple[int, int], Dict[str, Any]] = {}

    def _get_field_val(yr: int, q_num: int, field: str, kind: str) -> Optional[float]:
        """최신 보고서의 전기 비교수치(yr+1의 frmtrm)를 우선 적용하여 정정 수치 반영."""
        next_rep = raw_reports.get((yr + 1, q_num))
        if next_rep:
            alt_kind = "frmtrm_3m" if kind == "thstrm_3m" else "frmtrm_add"
            v_next = next_rep["data"].get(field, {}).get(alt_kind)
            if v_next is not None:
                return v_next
        cur_rep = raw_reports.get((yr, q_num))
        if cur_rep:
            return cur_rep["data"].get(field, {}).get(kind)
        return None

    for yr in sorted({k[0] for k in raw_reports.keys()}):
        for q_num in (1, 2, 3, 4):
            rep = raw_reports.get((yr, q_num))
            if not rep:
                continue
            period_key = f"{yr}Q{q_num}"
            rec: Dict[str, Any] = {
                "period": period_key,
                "year": yr,
                "quarter": q_num,
                "fs_div": rep["fs_div"],
                "provisional_date": prov_dates.get(period_key),
                "filing_date": reg_dates.get(period_key),
                "missing_reasons": {},
                "reconciliation_note": "",
                "uses_opex_structure": False,
            }

            for fld in fields:
                val: Optional[float] = None
                if q_num == 1:
                    val = _get_field_val(yr, 1, fld, "thstrm_3m")
                    if val is None:
                        val = _get_field_val(yr, 1, fld, "thstrm_add")
                elif q_num in (2, 3):
                    # 3개월 단독 금액 우선, 없으면 누적 차감
                    val = _get_field_val(yr, q_num, fld, "thstrm_3m")
                    if val is None:
                        cur_cum = _get_field_val(yr, q_num, fld, "thstrm_add")
                        prev_cum = _get_field_val(yr, q_num - 1, fld, "thstrm_add")
                        if prev_cum is None and q_num == 2:
                            prev_cum = _get_field_val(yr, 1, fld, "thstrm_3m")
                        if cur_cum is not None and prev_cum is not None:
                            val = cur_cum - prev_cum
                else:
                    # Q4 = 연간(11011) - 9개월 누적(11014) (정정 반영 최신 값 사용)
                    fy_val = _get_field_val(yr, 4, fld, "thstrm_3m")
                    if fy_val is None:
                        fy_val = _get_field_val(yr, 4, fld, "thstrm_add")
                    q3_cum = _get_field_val(yr, 3, fld, "thstrm_add")
                    if fy_val is not None and q3_cum is not None:
                        val = fy_val - q3_cum
                    elif fy_val is not None and q3_cum is None:
                        rec["missing_reasons"][fld] = "3분기(9개월 누적) 보고서 값이 없어 Q4 단독 실적을 계산할 수 없습니다."

                rec[fld] = round(val, 0) if val is not None else None
                if rec[fld] is None and fld not in rec["missing_reasons"]:
                    if fld in ("cogs", "sga"):
                        rec["missing_reasons"][fld] = "원가/판관비 구분 미공시(또는 영업비용 통합 계정)"
                    elif fld == "op_expense":
                        rec["missing_reasons"][fld] = "영업비용 통합 계정 없음(원가/판관비 구분 공시)"
                    else:
                        rec["missing_reasons"][fld] = "OpenDART 해당 분기 보고서 계정 미기재"

            # 계정 매핑 검증 (매출 - 매출원가 - 판관비 vs 영업이익)
            rev = rec.get("revenue")
            cogs = rec.get("cogs")
            sga = rec.get("sga")
            opex = rec.get("op_expense")
            op = rec.get("operating_profit")

            if None not in (rev, cogs, sga, op):
                calc_op = rev - cogs - sga
                tol = max(1e8, abs(op) * 0.005)
                diff = op - calc_op
                if abs(diff) > tol:
                    rec["reconciliation_note"] = (
                        f"매출 − 매출원가 − 판관비 결과와 공시 영업이익 간 {_fmt_eok(diff)} 차이 "
                        f"(기타영업손익 또는 계정 분류 차이)"
                    )
            elif (cogs is None or sga is None) and opex is not None and rev is not None and op is not None:
                rec["uses_opex_structure"] = True
                calc_op = rev - opex
                tol = max(1e8, abs(op) * 0.005)
                diff = op - calc_op
                if abs(diff) > tol:
                    rec["reconciliation_note"] = (
                        f"매출(영업수익) − 영업비용과 공시 영업이익 간 {_fmt_eok(diff)} 차이"
                    )
                else:
                    rec["reconciliation_note"] = "매출원가·판관비 구분 없는 영업비용 통합 구조로 검증되었습니다."
            elif (cogs is None or sga is None) and rev is not None and op is not None:
                rec["uses_opex_structure"] = True
                rec["reconciliation_note"] = "원가·판관비 세부 미공시로 영업비용(매출 − 영업이익) 기준 표시됩니다."

            quarter_records[(yr, q_num)] = rec

    # 최신 12개 분기(정렬: 오래된 -> 최신) 선별
    all_sorted_keys = sorted(quarter_records.keys())
    recent_keys = all_sorted_keys[-12:]
    quarters_out = [quarter_records[k] for k in recent_keys]

    # 전체 계산을 위해 전년 동기(4분기 전) 데이터도 보조 맵으로 저장
    prev_yoy_map = {q["period"]: quarter_records.get((q["year"] - 1, q["quarter"])) for q in quarters_out}
    prev_qoq_map = {}
    for q in quarters_out:
        py, pq = (q["year"] - 1, 4) if q["quarter"] == 1 else (q["year"], q["quarter"] - 1)
        prev_qoq_map[q["period"]] = quarter_records.get((py, pq))

    # YoY / QoQ / 이익률 / 폭포 차트 미리 계산
    for q in quarters_out:
        pk = q["period"]
        yoy_prev = prev_yoy_map.get(pk)
        qoq_prev = prev_qoq_map.get(pk)
        rev = q.get("revenue")
        q["margins"] = {
            "op_margin": round((q["operating_profit"] / rev) * 100.0, 2) if (rev and q.get("operating_profit") is not None) else None,
            "net_margin": round((q["net_income"] / rev) * 100.0, 2) if (rev and q.get("net_income") is not None) else None,
        }
        q["yoy"] = _calc_pair_deltas(q, yoy_prev)
        q["qoq"] = _calc_pair_deltas(q, qoq_prev)
        q["yoy_prev_snapshot"] = {
            k: yoy_prev.get(k) for k in ("period", "revenue", "cogs", "sga", "op_expense", "operating_profit", "pretax_income", "net_income")
        } if yoy_prev else None
        q["qoq_prev_snapshot"] = {
            k: qoq_prev.get(k) for k in ("period", "revenue", "operating_profit", "net_income")
        } if qoq_prev else None
        q["waterfall"] = _compute_waterfall_decomposition(q, yoy_prev)

    # CSV 저장 (누락 칸은 빈칸)
    try:
        fin_csv_path.parent.mkdir(parents=True, exist_ok=True)
        with fin_csv_path.open("w", encoding="utf-8-sig", newline="") as f:
            writer = csv.writer(f)
            writer.writerow([
                "period", "fs_div", "revenue", "cogs", "sga", "op_expense",
                "operating_profit", "pretax_income", "net_income",
                "provisional_date", "filing_date", "reconciliation_note",
            ])
            for q in quarters_out:
                writer.writerow([
                    q["period"],
                    q["fs_div"],
                    "" if q.get("revenue") is None else int(q["revenue"]),
                    "" if q.get("cogs") is None else int(q["cogs"]),
                    "" if q.get("sga") is None else int(q["sga"]),
                    "" if q.get("op_expense") is None else int(q["op_expense"]),
                    "" if q.get("operating_profit") is None else int(q["operating_profit"]),
                    "" if q.get("pretax_income") is None else int(q["pretax_income"]),
                    "" if q.get("net_income") is None else int(q["net_income"]),
                    q.get("provisional_date") or "",
                    q.get("filing_date") or "",
                    q.get("reconciliation_note") or "",
                ])
    except OSError as exc:
        logger.debug("my_dart CSV save skipped: %s", exc)

    payload = {
        "company": company,
        "fs_type": "CFS" if has_any_cfs else "OFS",
        "fs_notice": "" if has_any_cfs else "연결재무제표(CFS) 공시가 없어 별도재무제표(OFS) 기준으로 표시합니다.",
        "filing_signature": latest_sig,
        "updated_at": dt.datetime.now().isoformat(timespec="seconds"),
        "provisional_dates": prov_dates,
        "quarters": quarters_out,
        "csv_path": str(fin_csv_path.name),
    }
    _safe_json_write(fin_json_path, payload)
    payload_out = dict(payload)
    payload_out["_timings"] = {
        "dart_list_ms": dart_list_ms,
        "dart_fs_ms": dart_fs_ms,
        "cache_hit": cache_hit,
        "partial_warnings": partial_warnings,
    }
    return payload_out


def _calc_pair_deltas(cur: Dict[str, Any], prev: Optional[Dict[str, Any]]) -> Dict[str, Any]:
    """항목별 증감액 / 증감률(%) / 배수(3배 초과) 계산."""
    out: Dict[str, Any] = {}
    for fld in ("revenue", "cogs", "sga", "op_expense", "operating_profit", "pretax_income", "net_income"):
        v1 = cur.get(fld)
        v0 = prev.get(fld) if prev else None
        if v1 is None or v0 is None:
            out[fld] = {"diff": None, "pct": None, "multiple": None, "turn": None}
            continue
        diff = float(v1 - v0)
        if v0 == 0:
            out[fld] = {"diff": round(diff, 0), "pct": None, "multiple": None, "turn": None}
        elif v0 < 0 and v1 > 0:
            out[fld] = {"diff": round(diff, 0), "pct": None, "multiple": None, "turn": "흑자전환"}
        elif v0 > 0 and v1 < 0:
            out[fld] = {"diff": round(diff, 0), "pct": None, "multiple": None, "turn": "적자전환"}
        elif v0 < 0 and v1 < 0:
            out[fld] = {"diff": round(diff, 0), "pct": None, "multiple": None, "turn": "적자축소" if v1 > v0 else "적자확대"}
        else:
            pct = ((v1 - v0) / abs(v0)) * 100.0
            mult = (v1 / v0) if (v0 > 0 and v1 > 0 and (v1 / v0) > 3.0) else None
            out[fld] = {
                "diff": round(diff, 0),
                "pct": round(pct, 1),
                "multiple": round(mult, 1) if mult is not None else None,
                "turn": None,
            }
    return out


# ==============================================================================
# 3. 네이버 증권 최근 3년 주 단위 주가 조회 (naver_stock.py 재사용)
# ==============================================================================

def fetch_weekly_stock_prices(stock_code: str, force_refresh: bool = False) -> List[Dict[str, Any]]:
    """naver_stock.get_sim_chart_data(timeframe='1wk') 재사용. 실패 시 빈 배열 반환."""
    storage_dir = _get_storage_dir()
    price_path = storage_dir / "companies" / f"{stock_code}_prices.json"
    today_str = dt.date.today().isoformat()

    if not force_refresh:
        cached = _safe_json_read(price_path)
        if isinstance(cached, dict) and cached.get("fetched_date") == today_str and isinstance(cached.get("weekly"), list):
            return cached["weekly"]

    weekly: List[Dict[str, Any]] = []
    try:
        from naver_stock import get_sim_chart_data
        res = get_sim_chart_data(stock_code, timeframe="1wk", count=165)
        candles = (res or {}).get("candles") or []
        for c in candles:
            t_val = c.get("time")
            close_val = c.get("close")
            if t_val and close_val is not None:
                weekly.append({
                    "date": str(t_val)[:10],
                    "close": float(close_val),
                })
    except Exception as exc:
        logger.warning("Naver weekly price fetch failed (%s): %s", stock_code, exc)
        # 기존 캐시가 있으면 오래된 것이라도 반환
        old = _safe_json_read(price_path)
        if isinstance(old, dict) and isinstance(old.get("weekly"), list):
            return old["weekly"]
        return []

    if weekly:
        _safe_json_write(price_path, {"fetched_date": today_str, "weekly": weekly})
    return weekly


# ==============================================================================
# 4. 결정론적 숫자 문장 생성 + AI 실적 브리핑 (Gemini API -> agy CLI -> none)
# ==============================================================================

def _fmt_eok(val: Optional[float]) -> str:
    if val is None or not math.isfinite(float(val)):
        return "-"
    sign = "-" if val < 0 else ""
    eok = abs(float(val)) / 1e8
    if eok >= 10000:
        return f"{sign}{eok / 10000:.1f}조"
    return f"{sign}{round(eok):,}억"


def _fmt_change_phrase(delta: Dict[str, Any]) -> str:
    if not delta:
        return "비교 데이터 없음"
    if delta.get("turn"):
        return str(delta["turn"])
    if delta.get("multiple") is not None:
        return f"{delta['multiple']}배 증가"
    pct = delta.get("pct")
    if pct is None:
        return "변동폭 산출 불가"
    if pct > 0:
        return f"{pct:.1f}% 늘었고"
    if pct < 0:
        return f"{abs(pct):.1f}% 줄었어요"
    return "전년 동기 수준을 유지했고"


def build_deterministic_summary(quarter: Dict[str, Any]) -> Tuple[str, str]:
    """
    AI에게 숫자를 다시 계산시키지 않고, 백엔드가 DART 숫자로 계산한 값으로
    YoY 요약 1~2문장과 QoQ 1줄을 직접 생성.
    """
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
    op_d = yoy.get("operating_profit") or {}
    ni_d = yoy.get("net_income") or {}

    if quarter.get("yoy_prev_snapshot"):
        s1 = f"매출은 전년 동기 대비 {_verb(rev_d, True)}, 영업이익은 {_verb(op_d, False)}."
        s2 = f"순이익은 {_verb(ni_d, False)}."
        # 영업이익/순이익 방향이 엇갈리면 자연스럽게 강조
        if op_d.get("pct") is not None and ni_d.get("pct") is not None and op_d["pct"] > 0 and ni_d["pct"] < 0:
            s2 = f"하지만 순이익은 {abs(ni_d['pct']):.1f}% 줄었어요."
        yoy_text = f"{s1} {s2}"
    else:
        yoy_text = (
            f"매출 {_fmt_eok(quarter.get('revenue'))}, "
            f"영업이익 {_fmt_eok(quarter.get('operating_profit'))}, "
            f"순이익 {_fmt_eok(quarter.get('net_income'))}입니다. (전년 동기 비교 자료 없음)"
        )

    if quarter.get("qoq_prev_snapshot"):
        q_rev = qoq.get("revenue") or {}
        q_op = qoq.get("operating_profit") or {}
        qoq_text = (
            f"직전 분기({quarter['qoq_prev_snapshot']['period']}) 대비 매출은 "
            f"{_verb(q_rev, True)}, 영업이익은 {_verb(q_op, False)}."
        )
    else:
        qoq_text = "직전 분기 비교 자료가 없습니다."

    return yoy_text, qoq_text


def _contains_forbidden_advice(text: str) -> bool:
    s = str(text or "")
    return any(re.search(pat, s) for pat in FORBIDDEN_ADVICE_PATTERNS)


def _strip_html_text(raw_html: str) -> str:
    try:
        soup = BeautifulSoup(raw_html or "", "html.parser")
        for tag in soup(["script", "style", "noscript"]):
            tag.decompose()
        return re.sub(r"\s+", " ", soup.get_text(" ", strip=True))
    except Exception:
        return re.sub(r"<[^>]+>", " ", str(raw_html or ""))


def _verify_briefing_reasons(
    reasons: List[Dict[str, Any]],
    earliest_allowed_date: str,
    http_checker=None,
) -> Tuple[List[Dict[str, Any]], int]:
    """
    환각·규정 방지 서버 검증 필터:
      1) 투자 권유/전망 표현 제거
      2) 실적 발표일 이후 기사만 채택 (earliest_allowed_date 기준)
      3) 링크 HTTP 응답 확인 및 핵심 낱말·숫자가 원문 본문에 존재하는지 검증
    반환: (verified_reasons, dropped_count)
    """
    verified: List[Dict[str, Any]] = []
    dropped = 0
    seen_urls = set()

    for item in reasons or []:
        if not isinstance(item, dict):
            dropped += 1
            continue
        headline = str(item.get("headline") or "").strip()
        detail = str(item.get("detail") or "").strip()
        media = str(item.get("media") or "").strip()
        date_str = str(item.get("date") or "").strip()
        url = str(item.get("url") or "").strip()
        direction = "down" if str(item.get("direction") or "").lower() == "down" else "up"
        keywords = [str(k).strip() for k in (item.get("verify_keywords") or []) if str(k).strip()]

        if not headline or not url or url in seen_urls:
            dropped += 1
            continue

        # 1) URL 형식 확인
        parsed = urlparse(url)
        if parsed.scheme not in ("http", "https") or not parsed.netloc:
            dropped += 1
            continue

        # 2) 투자 권유/전망 문구 금지
        if _contains_forbidden_advice(headline) or _contains_forbidden_advice(detail):
            dropped += 1
            continue

        # 3) 날짜 필터: 해당 분기 실적 발표일 이후 기사만 채택
        norm_date = date_str[:10].replace(".", "-").replace("/", "-")
        if earliest_allowed_date and re.match(r"^\d{4}-\d{2}-\d{2}$", norm_date):
            if norm_date < earliest_allowed_date:
                dropped += 1
                continue

        # 4) 실제 링크 접속 + 원문 본문 핵심 키워드/숫자 교차 검증
        try:
            if http_checker is not None:
                ok_http, page_text = http_checker(url)
            else:
                resp = requests.get(url, headers=HTTP_HEADERS, timeout=6, allow_redirects=True)
                ok_http = 200 <= resp.status_code < 400
                page_text = _strip_html_text(resp.text[:150000]) if ok_http else ""
        except Exception:
            ok_http, page_text = False, ""

        if not ok_http:
            dropped += 1
            continue

        # 본문이 충분할 때 핵심 키워드 최소 1개 존재 검증 (JS 전용 봇차단 페이지 방어: 본문 200자 이상일 때 엄격 검증)
        if len(page_text) >= 200:
            check_tokens = list(keywords)
            if not check_tokens:
                # 숫자/한글 핵심 토큰 자동 추출
                check_tokens = re.findall(r"[가-힣]{2,}|\d+(?:\.\d+)?%?", headline)[:5]
            low_body = page_text.lower()
            matched_any = any(tok.lower() in low_body for tok in check_tokens if len(tok) >= 2)
            if check_tokens and not matched_any:
                dropped += 1
                continue

        seen_urls.add(url)
        verified.append({
            "direction": direction,
            "headline": headline[:80],
            "detail": detail[:220],
            "media": media[:30] or parsed.netloc,
            "date": norm_date or earliest_allowed_date,
            "url": url,
            "verified": True,
        })
        if len(verified) >= 4:
            break

    return verified, dropped


def _build_briefing_prompt(company: Dict[str, str], quarter: Dict[str, Any], earliest_date: str) -> str:
    return (
        f"당신은 한국 상장기업 실적 공시·뉴스 리서처입니다. 아래 기업의 해당 분기 실적 변동 원인만 사실에 근거해 조사해 주세요.\n"
        f"- 기업: {company['name']} ({company['stock_code']})\n"
        f"- 대상 분기: {quarter['year']}년 {quarter['quarter']}분기 ({quarter['period']})\n"
        f"- 참고 기준일(실적 발표일): {earliest_date or '미상'} 이후 기사만 채택\n"
        f"- 백엔드 확정 실적(재계산 금지): 매출 {_fmt_eok(quarter.get('revenue'))}, "
        f"영업이익 {_fmt_eok(quarter.get('operating_profit'))}, 순이익 {_fmt_eok(quarter.get('net_income'))}\n\n"
        f"규칙:\n"
        f"1. Google Search는 핵심 쿼리 2~4회 이내로만 수행하세요.\n"
        f"2. 이익을 늘린 요인은 direction='up', 줄인 요인은 direction='down'으로 2~4개를 작성하세요.\n"
        f"3. 반드시 {earliest_date or '해당 실적 발표일'} 이후 실제 존재하는 언론사/공시 기사 원문 URL만 넣고, "
        f"headline/detail 문장은 기사 문장을 베끼지 말고 쉬운 한국어로 짧게 풀어 쓰세요.\n"
        f"4. verify_keywords에는 원문 페이지 본문에 실제로 나오는 핵심 낱말이나 숫자를 2~3개 넣으세요.\n"
        f"5. '사라', '팔아라', '오를 것 같다', '매수 추천' 같은 투자 권유·전망 표현을 절대 쓰지 마세요.\n"
        f"6. next_watch에는 다음 분기 실적에서 확인할 관찰 포인트 1줄만 작성하세요.\n"
        f"7. 반드시 지정된 JSON 스키마로만 응답하세요."
    )


def _extract_json_object(raw_text: str) -> Optional[Dict[str, Any]]:
    text = str(raw_text or "").strip()
    if not text:
        return None
    try:
        parsed = json.loads(text)
        if isinstance(parsed, dict):
            return parsed
    except Exception:
        pass
    m = re.search(r"\{[\s\S]*\}", text)
    if m:
        try:
            parsed = json.loads(m.group(0))
            if isinstance(parsed, dict):
                return parsed
        except Exception:
            pass
    return None


_GEMINI_RATE_LIMIT_MSG = (
    "Gemini API 호출 한도(429)를 초과했습니다. "
    "무료 티어 키는 Google Search 그라운딩 한도가 제한될 수 있으니 Google AI Studio에서 "
    "결제 계층(Tier 1) 또는 사용량을 확인해 주세요."
)


def _is_rate_limit_error(status_code: int = 0, text: Any = "") -> bool:
    if status_code == 429:
        return True
    s = str(text or "").lower()
    return any(k in s for k in ("429", "resource_exhausted", "quota", "rate limit", "too many requests"))


def _unpack_gemini_result(res: Tuple[Any, ...]) -> Tuple[Optional[Dict[str, Any]], List[Dict[str, str]], str, str]:
    if len(res) >= 4:
        return res[0], res[1], str(res[2] or ""), str(res[3] or "")
    parsed, cits, err = res[0], res[1], str(res[2] or "")
    status = "rate_limited" if _is_rate_limit_error(0, err) else ("error" if err else "")
    return parsed, cits, err, status


def _call_gemini_api_briefing(prompt: str, gemini_api_key: str) -> Tuple[Optional[Dict[str, Any]], List[Dict[str, str]], str, str]:
    """
    1순위 AI 엔진: Gemini API (google-genai SDK Interactions API + Google Search 그라운딩 우선).
    - 429(호출 한도 초과) 발생 시 다른 엔드포인트로 연달아 재호출하지 않고 즉시 종료!
    - SDK 미설치 시 REST API(v1beta/interactions -> generateContent) 폴백.
    반환: (parsed_json, url_citations, error_msg, error_status)
    """
    model_name = _read_dotenv_value("MY_DART_GEMINI_MODEL") or DEFAULT_GEMINI_MODEL
    citations: List[Dict[str, str]] = []

    # 1-A) 최신 google-genai SDK Interactions API 시도
    try:
        from google import genai  # type: ignore

        client = genai.Client(api_key=gemini_api_key)
        interaction = client.interactions.create(
            model=model_name,
            input=prompt,
            tools=[{"type": "google_search"}],
            response_format=[{
                "type": "text",
                "mime_type": "application/json",
                "schema": BRIEFING_JSON_SCHEMA,
            }],
        )
        texts: List[str] = []
        outputs = getattr(interaction, "outputs", None) or []
        steps = getattr(interaction, "steps", None) or []
        for out in outputs:
            if getattr(out, "type", "") == "text" and getattr(out, "text", None):
                texts.append(str(out.text))
            for ann in (getattr(out, "annotations", None) or []):
                if getattr(ann, "type", "") == "url_citation" and getattr(ann, "url", None):
                    citations.append({"url": str(ann.url), "title": str(getattr(ann, "title", "") or "")})
        for step in steps:
            if getattr(step, "type", "") == "model_output":
                for block in (getattr(step, "content", None) or []):
                    if getattr(block, "type", "") == "text" and getattr(block, "text", None):
                        texts.append(str(block.text))
                    for ann in (getattr(block, "annotations", None) or []):
                        if getattr(ann, "type", "") == "url_citation" and getattr(ann, "url", None):
                            citations.append({"url": str(ann.url), "title": str(getattr(ann, "title", "") or "")})
        parsed = _extract_json_object("\n".join(texts))
        if parsed:
            return parsed, citations, "", ""
    except ImportError:
        pass
    except Exception as exc:
        if _is_rate_limit_error(0, exc):
            return None, [], _GEMINI_RATE_LIMIT_MSG, "rate_limited"
        logger.info("google-genai Interactions SDK fallback to REST: %s", _sanitize_secret(exc, gemini_api_key))

    # 1-B) REST Interactions API (google_search + response_format)
    try:
        resp = requests.post(
            "https://generativelanguage.googleapis.com/v1beta/interactions",
            headers={
                "x-goog-api-key": gemini_api_key,
                "Content-Type": "application/json",
                "Api-Revision": "2026-05-20",
            },
            json={
                "model": model_name,
                "input": prompt,
                "tools": [{"type": "google_search"}],
                "response_format": [{
                    "type": "text",
                    "mime_type": "application/json",
                    "schema": BRIEFING_JSON_SCHEMA,
                }],
            },
            timeout=(4, 25),
        )
        if _is_rate_limit_error(resp.status_code, resp.text[:300]):
            return None, [], _GEMINI_RATE_LIMIT_MSG, "rate_limited"
        if resp.status_code in (401, 403):
            return None, [], "Gemini API 키가 유효하지 않거나 권한이 없습니다.", "auth_error"
        if resp.status_code == 200:
            body = resp.json()
            texts = []
            for item in (body.get("outputs") or []):
                if item.get("type") == "text" and item.get("text"):
                    texts.append(str(item["text"]))
                for ann in (item.get("annotations") or []):
                    if ann.get("type") == "url_citation" and ann.get("url"):
                        citations.append({"url": str(ann["url"]), "title": str(ann.get("title") or "")})
            for step in (body.get("steps") or []):
                if step.get("type") == "model_output":
                    for block in (step.get("content") or []):
                        if block.get("type") == "text" and block.get("text"):
                            texts.append(str(block["text"]))
                        for ann in (block.get("annotations") or []):
                            if ann.get("type") == "url_citation" and ann.get("url"):
                                citations.append({"url": str(ann["url"]), "title": str(ann.get("title") or "")})
            parsed = _extract_json_object("\n".join(texts))
            if parsed:
                return parsed, citations, "", ""
    except Exception as exc:
        if _is_rate_limit_error(0, exc):
            return None, [], _GEMINI_RATE_LIMIT_MSG, "rate_limited"
        logger.info("Gemini REST interactions failed: %s", _sanitize_secret(exc, gemini_api_key))

    # 1-C) REST generateContent + Google Search 그라운딩 폴백 (429가 아닐 때만)
    try:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent"
        resp = requests.post(
            url,
            headers={"x-goog-api-key": gemini_api_key, "Content-Type": "application/json"},
            json={
                "contents": [{"parts": [{"text": prompt}]}],
                "tools": [{"google_search": {}}],
                "generationConfig": {"temperature": 0.2},
            },
            timeout=(4, 25),
        )
        if _is_rate_limit_error(resp.status_code, resp.text[:300]):
            return None, [], _GEMINI_RATE_LIMIT_MSG, "rate_limited"
        if resp.status_code in (401, 403):
            return None, [], "Gemini API 키가 유효하지 않거나 권한이 없습니다.", "auth_error"
        if resp.status_code != 200:
            return None, [], f"Gemini API 응답 오류 (HTTP {resp.status_code})", "error"

        data = resp.json()
        cand = (data.get("candidates") or [{}])[0]
        parts = ((cand.get("content") or {}).get("parts") or [])
        text = "\n".join(str(p.get("text") or "") for p in parts if p.get("text"))
        gm = cand.get("groundingMetadata") or {}
        for chunk in (gm.get("groundingChunks") or []):
            web = chunk.get("web") or {}
            if web.get("uri"):
                citations.append({"url": str(web["uri"]), "title": str(web.get("title") or "")})
        parsed = _extract_json_object(text)
        if parsed:
            return parsed, citations, "", ""
        return None, citations, "Gemini 응답을 JSON 구조로 해석하지 못했습니다.", "error"
    except Exception as exc:
        if _is_rate_limit_error(0, exc):
            return None, [], _GEMINI_RATE_LIMIT_MSG, "rate_limited"
        return None, [], _sanitize_secret(f"Gemini API 요청 실패: {exc}", gemini_api_key), "error"


def _ensure_briefing_schema_file() -> Path:
    schema_path = _get_storage_dir() / "briefing_schema.json"
    if not schema_path.exists():
        _safe_json_write(schema_path, BRIEFING_JSON_SCHEMA)
    return schema_path


def _parse_agy_envelope(raw_stdout: str) -> Tuple[Optional[Dict[str, Any]], str]:
    """Antigravity CLI JSON 봉투(structured_output / response) 파싱."""
    text = str(raw_stdout or "").strip()
    if not text:
        return None, "Antigravity CLI 응답이 비어 있습니다."
    env_obj = _extract_json_object(text)
    if not env_obj:
        return None, "Antigravity CLI JSON 응답 파싱에 실패했습니다."

    if isinstance(env_obj.get("structured_output"), dict):
        return env_obj["structured_output"], ""
    inner_resp = env_obj.get("response")
    if isinstance(inner_resp, dict):
        return inner_resp, ""
    if isinstance(inner_resp, str):
        inner_parsed = _extract_json_object(inner_resp)
        if inner_parsed:
            return inner_parsed, ""
    if "reasons" in env_obj:
        return env_obj, ""
    return None, "Antigravity CLI 결과에서 브리핑 필드를 찾지 못했습니다."


def _call_antigravity_cli_briefing(prompt: str) -> Tuple[Optional[Dict[str, Any]], str]:
    """
    2순위 AI 엔진: 로컬 PC 전용 Antigravity CLI (`agy -p`).
    - --output-format json + --json-schema 파일 경로 (PowerShell 따옴표 깨짐 방지)
    - -p "<프롬프트>" 반드시 맨 마지막 인자 (stdin 파이프 금지)
    - --print-timeout 3m, --dangerously-skip-permissions 절대 금지
    - Windows CREATE_NO_WINDOW로 콘솔 창 숨김
    """
    if os.environ.get("VERCEL"):
        return None, "서버리스 환경에서는 agy CLI를 사용할 수 없습니다."
    agy_path = shutil.which("agy")
    if not agy_path:
        return None, "로컬 PC에 Antigravity CLI(agy)가 설치되어 있지 않습니다."

    schema_path = _ensure_briefing_schema_file()
    cmd = [
        agy_path,
        "--output-format", "json",
        "--json-schema", str(schema_path),
        "--print-timeout", "3m",
        "-p", prompt,
    ]
    kwargs: Dict[str, Any] = {
        "capture_output": True,
        "text": True,
        "encoding": "utf-8",
        "errors": "replace",
        "timeout": 195,
    }
    if os.name == "nt" and hasattr(subprocess, "CREATE_NO_WINDOW"):
        kwargs["creationflags"] = subprocess.CREATE_NO_WINDOW

    try:
        proc = subprocess.run(cmd, **kwargs)
    except subprocess.TimeoutExpired:
        return None, "Antigravity CLI 응답 시간이 초과되었습니다(3분)."
    except Exception as exc:
        return None, f"Antigravity CLI 실행 실패: {_sanitize_secret(exc)}"

    combined_err = f"{proc.stderr or ''}\n{proc.stdout or ''}".lower()
    if proc.returncode != 0:
        if any(k in combined_err for k in ("quota", "429", "resource_exhausted", "한도")):
            return None, "Antigravity CLI 사용 한도를 초과했습니다. 잠시 후 다시 시도해 주세요."
        if any(k in combined_err for k in ("login", "auth", "unauthorized", "sign in", "로그인")):
            return None, "Antigravity CLI 로그인이 필요합니다. 터미널에서 로그인 후 다시 시도해 주세요."
        return None, "Antigravity CLI 브리핑 생성에 실패했습니다."

    return _parse_agy_envelope(proc.stdout)


def generate_quarter_briefing(
    company: Dict[str, str],
    quarter: Dict[str, Any],
    filing_signature: str,
    gemini_api_key: str = "",
    force_refresh: bool = False,
    http_checker=None,
) -> Dict[str, Any]:
    """
    단일 분기 AI 실적 브리핑 생성 및 캐싱.
    - 동일 기업/분기 동시 중복 호출(in-flight) 차단
    - Gemini 429 발생 시 60초 쿨다운으로 한도 추가 소모 방지
    - briefing_status: ok | rate_limited | missing_key | error | cached
    엔진 우선순위: gemini_api -> antigravity_cli -> none (Claude/Anthropic 완전 제외)
    """
    stock_code = company["stock_code"]
    period = quarter["period"]
    brief_path = _get_storage_dir() / "briefings" / f"{stock_code}_{period}.json"
    flight_key = f"kr:{stock_code}:{period}"

    cached = _safe_json_read(brief_path)
    if (
        not force_refresh
        and isinstance(cached, dict)
        and cached.get("filing_signature") == filing_signature
        and cached.get("briefing_engine") in ("gemini_api", "antigravity_cli")
        and cached.get("briefing_status", "ok") in ("ok", "cached")
    ):
        return {**cached, "cached": True, "briefing_status": "cached"}

    yoy_text, qoq_text = build_deterministic_summary(quarter)

    # 429 쿨다운 확인 (중복 재호출 방지)
    now_ts = time.monotonic()
    cooldown_left = max(0.0, _GEMINI_COOLDOWN_UNTIL.get(flight_key, 0.0) - now_ts)
    if gemini_api_key and cooldown_left > 0:
        return {
            "status": "success",
            "period": period,
            "stock_code": stock_code,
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
            "notice": f"{_GEMINI_RATE_LIMIT_MSG} (약 {int(math.ceil(cooldown_left))}초 후 다시 시도해 주세요.)",
            "updated_at": dt.datetime.now().isoformat(timespec="seconds"),
        }

    # 동일 기업·분기 in-flight 중복 요청 합치기
    is_owner = False
    ev: Optional[threading.Event] = None
    with _BRIEFING_LOCK:
        if flight_key in _BRIEFING_INFLIGHT:
            ev = _BRIEFING_INFLIGHT[flight_key]
        else:
            ev = threading.Event()
            _BRIEFING_INFLIGHT[flight_key] = ev
            is_owner = True

    if not is_owner and ev is not None:
        ev.wait(timeout=30)
        with _BRIEFING_LOCK:
            shared = _BRIEFING_INFLIGHT_RESULT.get(flight_key)
        if isinstance(shared, dict):
            return dict(shared)

    try:
        earliest_date = quarter.get("provisional_date") or quarter.get("filing_date") or ""
        prompt = _build_briefing_prompt(company, quarter, earliest_date)

        raw_ai: Optional[Dict[str, Any]] = None
        citations: List[Dict[str, str]] = []
        engine_used = "none"
        error_note = ""
        err_status = ""

        # 1순위: Gemini API
        if gemini_api_key:
            raw_ai, citations, err, err_status = _unpack_gemini_result(
                _call_gemini_api_briefing(prompt, gemini_api_key)
            )
            if raw_ai:
                engine_used = "gemini_api"
            else:
                error_note = err
                if err_status == "rate_limited":
                    _GEMINI_COOLDOWN_UNTIL[flight_key] = time.monotonic() + _GEMINI_COOLDOWN_SEC

        # 2순위: Antigravity CLI (로컬 전용 폴백)
        if raw_ai is None and _is_agy_available():
            raw_ai, err = _call_antigravity_cli_briefing(prompt)
            if raw_ai:
                engine_used = "antigravity_cli"
                error_note = ""
                err_status = ""
            elif not error_note:
                error_note = err
                err_status = "error"

        # 3순위: Graceful Fallback / 상태별 정확한 배지
        if raw_ai is None:
            if err_status == "rate_limited":
                final_engine = "gemini_api"
                final_status = "rate_limited"
            elif not gemini_api_key and not _is_agy_available():
                final_engine = "none"
                final_status = "missing_key"
            else:
                final_engine = "gemini_api" if gemini_api_key else "none"
                final_status = "error"

            out = {
                "status": "success",
                "period": period,
                "stock_code": stock_code,
                "briefing_engine": final_engine,
                "briefing_status": final_status,
                "cooldown_remaining_sec": int(_GEMINI_COOLDOWN_SEC) if final_status == "rate_limited" else 0,
                "cached": False,
                "filing_signature": filing_signature,
                "summary_text": yoy_text,
                "qoq_text": qoq_text,
                "reasons": [],
                "next_watch": "",
                "citations": [],
                "dropped_unverified": 0,
                "notice": error_note or "[환경설정]에 Gemini API 키를 등록하거나, 로컬 PC에서 Antigravity CLI(agy) 로그인을 완료하면 뉴스 원인 분석이 표시됩니다.",
                "updated_at": dt.datetime.now().isoformat(timespec="seconds"),
            }
            with _BRIEFING_LOCK:
                _BRIEFING_INFLIGHT_RESULT[flight_key] = out
            return out

        verified_reasons, dropped_cnt = _verify_briefing_reasons(
            raw_ai.get("reasons") or [],
            earliest_allowed_date=earliest_date,
            http_checker=http_checker,
        )
        next_watch = str(raw_ai.get("next_watch") or "").strip()
        if _contains_forbidden_advice(next_watch):
            next_watch = ""

        notice = ""
        if len(verified_reasons) == 0:
            notice = "확인된 관련 기사를 못 찾았습니다."

        result = {
            "status": "success",
            "period": period,
            "stock_code": stock_code,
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
            "notice": notice,
            "updated_at": dt.datetime.now().isoformat(timespec="seconds"),
        }
        _safe_json_write(brief_path, result)
        with _BRIEFING_LOCK:
            _BRIEFING_INFLIGHT_RESULT[flight_key] = result
        return result
    finally:
        if is_owner and ev is not None:
            with _BRIEFING_LOCK:
                _BRIEFING_INFLIGHT.pop(flight_key, None)
            ev.set()


# ==============================================================================
# 5. Flask API 엔드포인트 (/api/my_dart/*)
# ==============================================================================

@my_dart_bp.route("/companies", methods=["GET", "POST", "DELETE"])
def api_companies():
    """관심 기업 목록 조회 / 추가 / 삭제 (API 키 값은 절대 응답하지 않음)."""
    try:
        dart_key, dart_src = _resolve_dart_api_key()
        gemini_key, gemini_src = _resolve_gemini_api_key()

        if request.method == "GET":
            return jsonify({
                "status": "success",
                "companies": get_watchlist(),
                "key_status": {
                    "has_dart_key": bool(dart_key),
                    "dart_source": dart_src,
                    "has_gemini_key": bool(gemini_key),
                    "gemini_source": gemini_src,
                    "has_agy_cli": _is_agy_available(),
                },
            })

        body = request.get_json(force=True, silent=True) or {}
        if request.method == "POST":
            query = str(body.get("query") or body.get("stock_code") or body.get("name") or "").strip()
            if not query:
                return jsonify({
                    "status": "error",
                    "error_code": "EMPTY_QUERY",
                    "message": "추가할 회사명 또는 종목코드를 입력해 주세요.",
                }), 400
            dart_key, _ = _resolve_dart_api_key(body)
            resolved, err_code, err_msg = resolve_company_with_meta(query, dart_key)
            if not resolved:
                return jsonify({
                    "status": "error",
                    "error_code": err_code or "COMPANY_NOT_FOUND",
                    "message": err_msg or f"'{query}' 기업을 찾지 못했습니다.",
                }), 404
            items = get_watchlist()
            existing = next((it for it in items if it["stock_code"] == resolved["stock_code"]), None)
            if existing:
                return jsonify({
                    "status": "success",
                    "already_exists": True,
                    "added": existing,
                    "companies": items,
                    "message": f"'{existing['name']}'({existing['stock_code']})은(는) 이미 관심 기업 목록에 있습니다.",
                })
            items.append(resolved)
            save_watchlist(items)
            note = "" if len(resolved.get("corp_code", "")) == 8 else " (실적 조회 시 OpenDART 키가 필요합니다.)"
            return jsonify({
                "status": "success",
                "already_exists": False,
                "added": resolved,
                "companies": items,
                "message": f"'{resolved['name']}'({resolved['stock_code']})을(를) 추가했습니다.{note}",
            })

        # DELETE
        code = _normalize_code6(body.get("stock_code") or request.args.get("stock_code", ""))
        items = [it for it in get_watchlist() if it["stock_code"] != code]
        if not items:
            return jsonify({
                "status": "error",
                "error_code": "MIN_WATCHLIST",
                "message": "최소 1개 이상의 관심 기업이 필요합니다.",
            }), 400
        save_watchlist(items)
        return jsonify({"status": "success", "companies": items, "message": "관심 기업을 목록에서 제거했습니다."})
    except Exception as exc:
        logger.exception("api_companies failed")
        return jsonify({
            "status": "error",
            "error_code": "INTERNAL_ERROR",
            "message": f"관심 기업 처리 중 오류가 발생했습니다: {_sanitize_secret(exc)}",
        }), 500


@my_dart_bp.route("/company/<stock_code>", methods=["GET", "POST"])
def api_company_detail(stock_code: str):
    """
    관심 기업의 12개 분기 연결 실적 + 잠정실적 공시일 + 네이버 3년 주 단위 주가 조회.
    - timings_ms 계측 포함 (corp_code_ms, dart_fs_ms, dart_list_ms, price_ms, total_ms, cache_hit)
    - 순수 공시 데이터 성공 응답(오류/force/no-cache 제외)에 Vercel Edge CDN Cache-Control 부여
    """
    t_total0 = time.perf_counter()
    corp_code_ms = 0
    price_ms = 0
    partial_warnings: List[str] = []

    body = request.get_json(force=True, silent=True) or {} if request.method == "POST" else {}
    dart_key, dart_src = _resolve_dart_api_key(body)
    gemini_key, _ = _resolve_gemini_api_key(body)
    force_refresh = str(body.get("force_refresh") or request.args.get("force_refresh") or "").lower() in ("1", "true", "yes")
    client_no_cache = "no-cache" in str(request.headers.get("Cache-Control") or "").lower()

    def _timed_prices(tk_code: str) -> Tuple[List[Dict[str, Any]], int]:
        tp0 = time.perf_counter()
        try:
            wp = fetch_weekly_stock_prices(tk_code, force_refresh=force_refresh)
        except Exception:
            wp = []
        return wp, int(round((time.perf_counter() - tp0) * 1000))

    # OpenDART 키 확인을 corpCode.xml/주가 조회보다 맨 먼저 수행
    if not dart_key:
        code6_fast = _normalize_code6(stock_code) if re.fullmatch(r"\d{1,6}", str(stock_code or "").strip()) else ""
        default_hit = next((dict(c) for c in DEFAULT_COMPANIES if c["stock_code"] == code6_fast or c["name"] == stock_code), None)
        wl_hit = default_hit or next((dict(c) for c in get_watchlist() if c["stock_code"] == code6_fast or c["name"] == stock_code), None)
        cached_fin = _safe_json_read(_get_storage_dir() / "companies" / f"{(wl_hit['stock_code'] if wl_hit else code6_fast)}_financials.json") if (wl_hit or code6_fast) else None
        if not (isinstance(cached_fin, dict) and cached_fin.get("quarters")):
            err_resp = make_response(jsonify({
                "status": "error",
                "code": "MISSING_DART_KEY",
                "error_code": "MISSING_DART_KEY",
                "company": wl_hit or {"stock_code": code6_fast or stock_code, "name": stock_code},
                "message": "환경설정에서 OpenDART API 키를 먼저 입력해 주세요.",
            }), 200)
            err_resp.headers["Cache-Control"] = "private, no-store"
            return err_resp
        company = wl_hit or cached_fin.get("company") or {"stock_code": code6_fast, "name": code6_fast}
        fin_data = dict(cached_fin)
        fin_data["_timings"] = {"dart_list_ms": 0, "dart_fs_ms": 0, "cache_hit": True, "partial_warnings": []}
        weekly_prices, price_ms = _timed_prices(company["stock_code"])
    else:
        t_cc0 = time.perf_counter()
        company, c_err_code, c_err_msg = resolve_company_with_meta(stock_code, dart_key)
        corp_code_ms = int(round((time.perf_counter() - t_cc0) * 1000))
        if not company:
            err_resp = make_response(jsonify({
                "status": "error",
                "error_code": c_err_code or "COMPANY_NOT_FOUND",
                "message": c_err_msg or f"종목({stock_code})을 찾을 수 없습니다.",
            }), 404)
            err_resp.headers["Cache-Control"] = "private, no-store"
            return err_resp
        if len(company.get("corp_code", "")) != 8:
            err_resp = make_response(jsonify({
                "status": "error",
                "code": "CORP_CODE_UNAVAILABLE",
                "error_code": "CORP_CODE_UNAVAILABLE",
                "company": company,
                "message": f"'{company['name']}'({company['stock_code']})의 OpenDART 8자리 고유번호를 확인하지 못했습니다. 인증키와 네트워크 상태를 확인해 주세요.",
            }), 200)
            err_resp.headers["Cache-Control"] = "private, no-store"
            return err_resp
        # OpenDART 실적 수집과 네이버 주간 주가 조회 병렬 실행 (주가 실패/지연 시 부분 성공)
        with ThreadPoolExecutor(max_workers=2) as pool:
            fin_fut = pool.submit(fetch_and_build_financials, company, dart_key, force_refresh)
            price_fut = pool.submit(_timed_prices, company["stock_code"])
            try:
                fin_data = fin_fut.result()
            except Exception as exc:
                err_resp = make_response(jsonify({
                    "status": "error",
                    "code": "DART_FETCH_ERROR",
                    "company": company,
                    "message": _sanitize_secret(exc, dart_key, gemini_key),
                }), 500)
                err_resp.headers["Cache-Control"] = "private, no-store"
                return err_resp
            try:
                weekly_prices, price_ms = price_fut.result(timeout=6)
            except Exception:
                weekly_prices = []
                price_ms = 0
                partial_warnings.append("주가 데이터 조회가 지연되어 재무제표만 우선 표시했습니다.")

    t_meta = fin_data.get("_timings") or {}
    partial_warnings.extend(t_meta.get("partial_warnings") or [])
    total_ms = int(round((time.perf_counter() - t_total0) * 1000))
    timings_ms = {
        "corp_code_ms": corp_code_ms,
        "dart_fs_ms": int(t_meta.get("dart_fs_ms") or 0),
        "dart_list_ms": int(t_meta.get("dart_list_ms") or 0),
        "price_ms": price_ms,
        "total_ms": total_ms,
        "cache_hit": bool(t_meta.get("cache_hit")),
    }

    # 각 분기별 요약 문장(결정론적 YoY/QoQ)과 캐시된 브리핑 존재 여부 첨부
    briefings_dir = _get_storage_dir() / "briefings"
    for q in fin_data.get("quarters", []):
        yoy_text, qoq_text = build_deterministic_summary(q)
        q["summary_text"] = yoy_text
        q["qoq_text"] = qoq_text
        bp = briefings_dir / f"{company['stock_code']}_{q['period']}.json"
        cached_b = _safe_json_read(bp)
        q["has_cached_briefing"] = bool(
            isinstance(cached_b, dict)
            and cached_b.get("filing_signature") == fin_data.get("filing_signature")
            and cached_b.get("briefing_engine") in ("gemini_api", "antigravity_cli")
        )

    resp = make_response(jsonify({
        "status": "success",
        "company": company,
        "fs_type": fin_data.get("fs_type", "CFS"),
        "fs_notice": fin_data.get("fs_notice", ""),
        "filing_signature": fin_data.get("filing_signature", ""),
        "updated_at": fin_data.get("updated_at", ""),
        "quarters": fin_data.get("quarters", []),
        "provisional_dates": fin_data.get("provisional_dates", {}),
        "weekly_prices": weekly_prices,
        "csv_path": fin_data.get("csv_path", ""),
        "partial_warnings": partial_warnings,
        "timings_ms": timings_ms,
        "key_status": {
            "has_dart_key": bool(dart_key),
            "dart_source": dart_src,
            "has_gemini_key": bool(gemini_key),
            "has_agy_cli": _is_agy_available(),
        },
    }), 200)

    # 순수 공시 데이터 성공 응답에만 Vercel Edge CDN 캐시 헤더 부여 (force/no-cache 제외)
    if not force_refresh and not client_no_cache:
        resp.headers["Cache-Control"] = "public, s-maxage=3600, stale-while-revalidate=86400"
    else:
        resp.headers["Cache-Control"] = "private, no-store"
    return resp


@my_dart_bp.route("/briefing", methods=["POST", "OPTIONS"])
def api_briefing():
    """선택한 분기의 AI 실적 브리핑 비동기 조회/생성."""
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200

    body = request.get_json(force=True, silent=True) or {}
    stock_code = _normalize_code6(body.get("stock_code") or "")
    period = str(body.get("period") or "").strip().upper()
    force_refresh = bool(body.get("force_refresh", False))

    if not stock_code or not re.match(r"^\d{4}Q[1-4]$", period):
        return jsonify({"status": "error", "message": "유효한 종목코드와 분기(예: 2025Q3)를 입력해 주세요."}), 400

    dart_key, _ = _resolve_dart_api_key(body)
    gemini_key, _ = _resolve_gemini_api_key(body)

    company = resolve_company_corp_code(stock_code, dart_key)
    if not company:
        return jsonify({"status": "error", "message": "대상 기업 정보를 찾지 못했습니다."}), 404

    fin_path = _get_storage_dir() / "companies" / f"{stock_code}_financials.json"
    fin_data = _safe_json_read(fin_path)
    if not (isinstance(fin_data, dict) and fin_data.get("quarters")):
        if not dart_key:
            return jsonify({
                "status": "error",
                "code": "MISSING_DART_KEY",
                "message": "환경설정에서 OpenDART API 키를 먼저 입력해 주세요.",
            }), 400
        try:
            fin_data = fetch_and_build_financials(company, dart_key)
        except Exception as exc:
            return jsonify({"status": "error", "message": _sanitize_secret(exc, dart_key, gemini_key)}), 500

    quarter = next((q for q in fin_data.get("quarters", []) if q.get("period") == period), None)
    if not quarter:
        return jsonify({"status": "error", "message": f"{period} 분기 실적 데이터가 없습니다."}), 404

    try:
        result = generate_quarter_briefing(
            company=company,
            quarter=quarter,
            filing_signature=str(fin_data.get("filing_signature") or ""),
            gemini_api_key=gemini_key,
            force_refresh=force_refresh,
        )
        return jsonify(result)
    except Exception as exc:
        return jsonify({"status": "error", "message": _sanitize_secret(exc, dart_key, gemini_key)}), 500
