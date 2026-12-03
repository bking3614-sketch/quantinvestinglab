# -*- coding: utf-8 -*-
"""
update_seasonal_picks.py
1) 한국(KR) 코스피(^KS11) & 미국(US) S&P 500(^GSPC) 28년(1998~현재) 월별 통계 검증 및 산출
2) static/seasonal_picks.js 내 KR 1~12월 top10 / bottom10 종목 교차 검증 (yfinance 1순위 -> 네이버 월봉 2순위)
3) 한국 KRX(krx_listed_stocks.json) 및 미국 S&P 500 + NASDAQ 100(~500종목) 대상 10년+ & 상승확률 70%+ 종목 자동 스크리닝
4) quant_cache/seasonal_verify_report.json 리포트 저장 및 static/seasonal_picks.js({ KR, US }) 최신화
"""

import argparse
import datetime
import json
import subprocess
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor, as_completed
from io import StringIO
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import numpy as np
import pandas as pd
import requests

try:
    import yfinance as yf
    HAS_YFINANCE = True
except ImportError:
    yf = None
    HAS_YFINANCE = False

from naver_stock import HEADERS, resolve_korean_ticker

BASE_DIR = Path(__file__).resolve().parent
SEASONAL_JS_PATH = BASE_DIR / "static" / "seasonal_picks.js"
KRX_STOCKS_PATH = BASE_DIR / "quant_cache" / "krx_listed_stocks.json"
DATA_CACHE_CSV = BASE_DIR / "data_cache.csv"
REPORT_PATH = BASE_DIR / "quant_cache" / "seasonal_verify_report.json"

ENGINE_MARKER = "\n(function () {\n  'use strict';"

US_FALLBACK_TICKERS = [
    {"ticker": "AAPL", "name": "Apple Inc.", "sector": "Information Technology"},
    {"ticker": "MSFT", "name": "Microsoft Corp.", "sector": "Information Technology"},
    {"ticker": "NVDA", "name": "NVIDIA Corp.", "sector": "Information Technology"},
    {"ticker": "AMZN", "name": "Amazon.com Inc.", "sector": "Consumer Discretionary"},
    {"ticker": "META", "name": "Meta Platforms Inc.", "sector": "Communication Services"},
    {"ticker": "GOOGL", "name": "Alphabet Inc. (Class A)", "sector": "Communication Services"},
    {"ticker": "GOOG", "name": "Alphabet Inc. (Class C)", "sector": "Communication Services"},
    {"ticker": "TSLA", "name": "Tesla Inc.", "sector": "Consumer Discretionary"},
    {"ticker": "BRK-B", "name": "Berkshire Hathaway Inc.", "sector": "Financials"},
    {"ticker": "AVGO", "name": "Broadcom Inc.", "sector": "Information Technology"},
    {"ticker": "LLY", "name": "Eli Lilly and Co.", "sector": "Health Care"},
    {"ticker": "JPM", "name": "JPMorgan Chase & Co.", "sector": "Financials"},
    {"ticker": "V", "name": "Visa Inc.", "sector": "Financials"},
    {"ticker": "UNH", "name": "UnitedHealth Group Inc.", "sector": "Health Care"},
    {"ticker": "XOM", "name": "Exxon Mobil Corp.", "sector": "Energy"},
    {"ticker": "MA", "name": "Mastercard Inc.", "sector": "Financials"},
    {"ticker": "COST", "name": "Costco Wholesale Corp.", "sector": "Consumer Staples"},
    {"ticker": "HD", "name": "Home Depot Inc.", "sector": "Consumer Discretionary"},
    {"ticker": "PG", "name": "Procter & Gamble Co.", "sector": "Consumer Staples"},
    {"ticker": "JNJ", "name": "Johnson & Johnson", "sector": "Health Care"},
    {"ticker": "NFLX", "name": "Netflix Inc.", "sector": "Communication Services"},
    {"ticker": "ORCL", "name": "Oracle Corp.", "sector": "Information Technology"},
    {"ticker": "CRM", "name": "Salesforce Inc.", "sector": "Information Technology"},
    {"ticker": "AMD", "name": "Advanced Micro Devices", "sector": "Information Technology"},
    {"ticker": "ADBE", "name": "Adobe Inc.", "sector": "Information Technology"},
    {"ticker": "PEP", "name": "PepsiCo Inc.", "sector": "Consumer Staples"},
    {"ticker": "KO", "name": "Coca-Cola Co.", "sector": "Consumer Staples"},
    {"ticker": "WMT", "name": "Walmart Inc.", "sector": "Consumer Staples"},
    {"ticker": "MRK", "name": "Merck & Co. Inc.", "sector": "Health Care"},
    {"ticker": "ABBV", "name": "AbbVie Inc.", "sector": "Health Care"},
    {"ticker": "BAC", "name": "Bank of America Corp.", "sector": "Financials"},
    {"ticker": "CVX", "name": "Chevron Corp.", "sector": "Energy"},
    {"ticker": "TMO", "name": "Thermo Fisher Scientific", "sector": "Health Care"},
    {"ticker": "CSCO", "name": "Cisco Systems Inc.", "sector": "Information Technology"},
    {"ticker": "ACN", "name": "Accenture plc", "sector": "Information Technology"},
    {"ticker": "MCD", "name": "McDonald's Corp.", "sector": "Consumer Discretionary"},
    {"ticker": "LIN", "name": "Linde plc", "sector": "Materials"},
    {"ticker": "ABT", "name": "Abbott Laboratories", "sector": "Health Care"},
    {"ticker": "INTU", "name": "Intuit Inc.", "sector": "Information Technology"},
    {"ticker": "TXN", "name": "Texas Instruments Inc.", "sector": "Information Technology"},
    {"ticker": "QCOM", "name": "QUALCOMM Inc.", "sector": "Information Technology"},
    {"ticker": "AMGN", "name": "Amgen Inc.", "sector": "Health Care"},
    {"ticker": "CAT", "name": "Caterpillar Inc.", "sector": "Industrials"},
    {"ticker": "GE", "name": "GE Aerospace", "sector": "Industrials"},
    {"ticker": "ISRG", "name": "Intuitive Surgical Inc.", "sector": "Health Care"},
    {"ticker": "AMAT", "name": "Applied Materials Inc.", "sector": "Information Technology"},
    {"ticker": "BKNG", "name": "Booking Holdings Inc.", "sector": "Consumer Discretionary"},
    {"ticker": "HON", "name": "Honeywell International", "sector": "Industrials"},
    {"ticker": "LRCX", "name": "Lam Research Corp.", "sector": "Information Technology"},
    {"ticker": "KLAC", "name": "KLA Corp.", "sector": "Information Technology"},
]


def load_krx_master() -> List[Dict[str, str]]:
    if not KRX_STOCKS_PATH.exists():
        return []
    with KRX_STOCKS_PATH.open("r", encoding="utf-8") as f:
        data = json.load(f)
    return data if isinstance(data, list) else []


def load_us_universe() -> List[Dict[str, str]]:
    """S&P 500 + NASDAQ 100 구성 종목(~500여 개) 수집"""
    us_map: Dict[str, Dict[str, str]] = {}

    # 1) S&P 500 (Wikipedia)
    try:
        r = requests.get("https://en.wikipedia.org/wiki/List_of_S%26P_500_companies", headers=HEADERS, timeout=10)
        if r.status_code == 200:
            tables = pd.read_html(StringIO(r.text))
            if tables:
                df = tables[0]
                for _, row in df.iterrows():
                    sym = str(row.get("Symbol", "")).strip().upper().replace(".", "-")
                    name = str(row.get("Security", sym)).strip()
                    sec = str(row.get("GICS Sector", "US Equity")).strip()
                    if sym and sym != "NAN":
                        us_map[sym] = {"ticker": sym, "name": name, "sector": sec}
    except Exception:
        pass

    # 2) NASDAQ 100 (Wikipedia)
    try:
        r = requests.get("https://en.wikipedia.org/wiki/Nasdaq-100", headers=HEADERS, timeout=10)
        if r.status_code == 200:
            tables = pd.read_html(StringIO(r.text))
            for df in tables:
                cols = [str(c) for c in df.columns]
                if "Ticker" in cols or "Symbol" in cols:
                    sym_col = "Ticker" if "Ticker" in cols else "Symbol"
                    name_col = "Company" if "Company" in cols else ("Security" if "Security" in cols else None)
                    sec_col = "GICS Sector" if "GICS Sector" in cols else ("ICB Industry" if "ICB Industry" in cols else None)
                    for _, row in df.iterrows():
                        sym = str(row.get(sym_col, "")).strip().upper().replace(".", "-")
                        if sym and sym != "NAN" and sym not in us_map:
                            us_map[sym] = {
                                "ticker": sym,
                                "name": str(row.get(name_col, sym)).strip() if name_col else sym,
                                "sector": str(row.get(sec_col, "NASDAQ 100")).strip() if sec_col else "NASDAQ 100",
                            }
                    break
    except Exception:
        pass

    if not us_map:
        for item in US_FALLBACK_TICKERS:
            us_map[item["ticker"]] = item

    return list(us_map.values())


def build_name_to_code_map(krx_list: List[Dict[str, str]]) -> Dict[str, str]:
    mapping: Dict[str, str] = {}
    for item in krx_list:
        name = str(item.get("name", "")).strip()
        ticker = str(item.get("ticker", "")).strip().zfill(6)
        if name and ticker.isdigit():
            mapping[name.upper()] = ticker
    return mapping


def parse_seasonal_js() -> Tuple[Dict[str, Dict[int, Dict[str, Any]]], str]:
    """static/seasonal_picks.js에서 window.SEASONAL_PICKS_DATA({ KR, US })와 하단 렌더러 분리 추출"""
    raw = SEASONAL_JS_PATH.read_text(encoding="utf-8")
    if ENGINE_MARKER not in raw:
        raise RuntimeError("static/seasonal_picks.js에서 렌더링 엔진 시작 마커를 찾을 수 없습니다.")

    _, engine_tail = raw.split(ENGINE_MARKER, 1)
    engine_code = ENGINE_MARKER + engine_tail

    proc = subprocess.run(
        [
            "node",
            "-e",
            (
                "global.window={};"
                "global.document={readyState:'loading',addEventListener:()=>{},getElementById:()=>null,querySelectorAll:()=>[]};"
                f"require({json.dumps(str(SEASONAL_JS_PATH))});"
                "console.log(JSON.stringify(global.window.SEASONAL_PICKS_DATA));"
            ),
        ],
        capture_output=True,
        text=True,
        check=True,
        timeout=10,
    )
    parsed = json.loads(proc.stdout)
    if "KR" in parsed or "US" in parsed:
        kr = {int(k): v for k, v in (parsed.get("KR") or {}).items()}
        us = {int(k): v for k, v in (parsed.get("US") or {}).items()}
        return {"KR": kr, "US": us}, engine_code
    return {"KR": {int(k): v for k, v in parsed.items()}, "US": {}}, engine_code


def write_seasonal_js(data: Dict[str, Dict[int, Dict[str, Any]]], engine_code: str) -> None:
    payload = {
        "KR": {str(m): data["KR"][m] for m in sorted(data["KR"].keys())},
        "US": {str(m): data["US"][m] for m in sorted(data["US"].keys())},
    }
    json_str = json.dumps(payload, ensure_ascii=False, indent=2)
    header = (
        "/**\n"
        " * seasonal_picks.js - [🧪 실험실 -> 계절별 추천종목] 대시보드 데이터(KR/US), 렌더링 및 인터랙션 엔진\n"
        " */\n"
        f"window.SEASONAL_PICKS_DATA = {json_str};\n"
    )
    SEASONAL_JS_PATH.write_text(header + engine_code, encoding="utf-8")


def fetch_kospi_monthly_returns(start_date: str = "1998-01-01") -> pd.Series:
    """1순위 yfinance ^KS11, 2순위 네이버 증권 KOSPI 월봉"""
    if HAS_YFINANCE:
        try:
            df = yf.download("^KS11", start=start_date, interval="1mo", auto_adjust=True, progress=False)
            if df is not None and not df.empty:
                close = df["Close"].iloc[:, 0] if isinstance(df["Close"], pd.DataFrame) else df["Close"]
                close = close.dropna()
                if len(close) >= 24:
                    rets = close.pct_change().dropna() * 100.0
                    rets.index = pd.to_datetime(rets.index)
                    return rets
        except Exception:
            pass

    url = "https://fchart.stock.naver.com/sise.nhn?symbol=KOSPI&timeframe=month&count=360&requestType=0"
    res = requests.get(url, headers=HEADERS, timeout=10)
    res.raise_for_status()
    root = ET.fromstring(res.text.strip())
    rows = []
    for item in root.findall(".//item"):
        parts = item.attrib.get("data", "").split("|")
        if len(parts) >= 5:
            try:
                dt = pd.to_datetime(parts[0][:8], format="%Y%m%d")
                c = float(parts[4])
                if c > 0 and dt >= pd.Timestamp(start_date):
                    rows.append((dt, c))
            except Exception:
                continue
    if len(rows) < 24:
        raise RuntimeError("코스피 월간 데이터를 충분히 수집하지 못했습니다.")
    s = pd.Series([r[1] for r in rows], index=pd.DatetimeIndex([r[0] for r in rows])).sort_index()
    return s.pct_change().dropna() * 100.0


def fetch_sp500_monthly_returns(start_date: str = "1998-01-01") -> pd.Series:
    """1순위 yfinance ^GSPC, 2순위 로컬 data_cache.csv ^GSPC 폴백"""
    if HAS_YFINANCE:
        try:
            df = yf.download("^GSPC", start=start_date, interval="1mo", auto_adjust=True, progress=False)
            if df is not None and not df.empty:
                close = df["Close"].iloc[:, 0] if isinstance(df["Close"], pd.DataFrame) else df["Close"]
                close = close.dropna()
                if len(close) >= 24:
                    rets = close.pct_change().dropna() * 100.0
                    rets.index = pd.to_datetime(rets.index)
                    return rets
        except Exception:
            pass

    if DATA_CACHE_CSV.exists():
        df = pd.read_csv(DATA_CACHE_CSV, index_col=0, parse_dates=True)
        if "^GSPC" in df.columns:
            s = df["^GSPC"].dropna()
            s = s[s.index >= pd.Timestamp(start_date)]
            monthly = s.resample("ME").last().dropna()
            if len(monthly) >= 24:
                return monthly.pct_change().dropna() * 100.0

    raise RuntimeError("S&P 500(^GSPC) 월간 데이터를 수집하지 못했습니다.")


def fetch_naver_monthly_closes(code: str, count: int = 245) -> pd.Series:
    url = f"https://fchart.stock.naver.com/sise.nhn?symbol={code}&timeframe=month&count={count}&requestType=0"
    res = requests.get(url, headers=HEADERS, timeout=8)
    res.raise_for_status()
    root = ET.fromstring(res.text.strip())
    rows = []
    for item in root.findall(".//item"):
        parts = item.attrib.get("data", "").split("|")
        if len(parts) >= 5:
            try:
                dt = pd.to_datetime(parts[0][:8], format="%Y%m%d")
                c = float(parts[4])
                if c > 0:
                    rows.append((dt, c))
            except Exception:
                continue
    if not rows:
        return pd.Series(dtype=float)
    s = pd.Series([r[1] for r in rows], index=pd.DatetimeIndex([r[0] for r in rows])).sort_index()
    return s[~s.index.duplicated(keep="last")]


def fetch_stock_monthly_returns(code: str, prefer_yfinance: bool = True) -> pd.Series:
    if prefer_yfinance and HAS_YFINANCE:
        for suffix in (".KS", ".KQ"):
            try:
                tk = yf.Ticker(f"{code}{suffix}")
                hist = tk.history(period="20y", interval="1mo", auto_adjust=True)
                if hist is not None and not hist.empty and "Close" in hist.columns:
                    c = hist["Close"].dropna()
                    if len(c) >= 13:
                        rets = c.pct_change().dropna() * 100.0
                        rets.index = pd.to_datetime(rets.index)
                        return rets.tail(240)
            except Exception:
                continue

    closes = fetch_naver_monthly_closes(code, count=245)
    if len(closes) < 13:
        return pd.Series(dtype=float)
    return (closes.pct_change().dropna() * 100.0).tail(240)


def calc_monthly_stats_from_returns(rets: pd.Series) -> Dict[int, Dict[str, Any]]:
    stats: Dict[int, Dict[str, Any]] = {}
    for m in range(1, 13):
        m_rets = rets[rets.index.month == m]
        total_years = int(len(m_rets))
        if total_years == 0:
            continue
        up_years = int((m_rets > 0).sum())
        avg_ret = round(float(m_rets.mean()), 2)
        prob = int(round((up_years / total_years) * 100))
        stats[m] = {
            "avgReturn": avg_ret,
            "upYears": up_years,
            "totalYears": total_years,
            "prob": prob,
        }
    return stats


def resolve_code_fast(name: str, name_map: Dict[str, str]) -> Optional[str]:
    clean = str(name or "").strip()
    if not clean:
        return None
    if clean.upper() in name_map:
        return name_map[clean.upper()]
    for k, v in name_map.items():
        if clean.upper() == k.replace("(주)", "").strip():
            return v
    try:
        return resolve_korean_ticker(clean)
    except Exception:
        return None


def _compute_index_stats(index_rets: pd.Series) -> Dict[int, Dict[str, Any]]:
    monthly_avgs = {}
    for m in range(1, 13):
        mr = index_rets[index_rets.index.month == m]
        if len(mr) == 0:
            continue
        odd_r = mr[mr.index.year % 2 == 1]
        even_r = mr[mr.index.year % 2 == 0]
        monthly_avgs[m] = {
            "avgReturn": round(float(mr.mean()), 2),
            "upCount": int((mr > 0).sum()),
            "totalYears": int(len(mr)),
            "oddAvg": round(float(odd_r.mean()), 2) if len(odd_r) else 0.0,
            "evenAvg": round(float(even_r.mean()), 2) if len(even_r) else 0.0,
        }
    ranked = sorted(monthly_avgs.items(), key=lambda x: x[1]["avgReturn"], reverse=True)
    for rank_idx, (m, st) in enumerate(ranked, start=1):
        st["rank"] = rank_idx
    return monthly_avgs


def run_seasonal_picks_update(max_screen_stocks: Optional[int] = None, max_workers: int = 16) -> Dict[str, Any]:
    all_data, engine_code = parse_seasonal_js()
    kr_data = all_data["KR"]
    us_data = all_data["US"]

    krx_list = load_krx_master()
    name_map = build_name_to_code_map(krx_list)
    us_list = load_us_universe()

    report: Dict[str, Any] = {
        "updated_at": datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "kospi_changes": [],
        "us_sp500_stats": {},
        "stock_modifications": [],
        "newly_qualified_70plus": {str(m): [] for m in range(1, 13)},
        "us_newly_qualified_70plus": {str(m): [] for m in range(1, 13)},
        "errors": [],
    }

    # ── 1단계 (KR): 코스피 28년 통계 검증 ─────────────────────
    try:
        kospi_rets = fetch_kospi_monthly_returns("1998-01-01")
        k_stats = _compute_index_stats(kospi_rets)
        for m, st in k_stats.items():
            if m in kr_data:
                before = {
                    "rank": kr_data[m].get("rank"),
                    "avgReturn": kr_data[m].get("avgReturn"),
                    "upCount": kr_data[m].get("upCount"),
                    "oddAvg": kr_data[m].get("oddAvg"),
                    "evenAvg": kr_data[m].get("evenAvg"),
                }
                if before != {k: st[k] for k in before}:
                    report["kospi_changes"].append({"month": m, "before": before, "after": st})
                kr_data[m].update(st)
    except Exception as e:
        report["errors"].append(f"KR 코스피 검증 실패: {e}")

    # ── 1단계 (US): S&P 500(^GSPC) 28년 통계 산출 ─────────────
    try:
        sp500_rets = fetch_sp500_monthly_returns("1998-01-01")
        us_stats = _compute_index_stats(sp500_rets)
        for m, st in us_stats.items():
            us_data.setdefault(m, {"top10": [], "bottom10": [], "qualified70Plus": []})
            us_data[m].update(st)
            report["us_sp500_stats"][str(m)] = st
    except Exception as e:
        report["errors"].append(f"US S&P 500 검증 실패: {e}")

    # ── 2단계 (KR): 기존 top10 / bottom10 교차 검증 & 수정 ────
    existing_names = set()
    for m in range(1, 13):
        md = kr_data.get(m, {})
        for list_key in ("top10", "bottom10"):
            for item in md.get(list_key, []):
                if item.get("name"):
                    existing_names.add(item["name"])

    existing_stats_cache: Dict[str, Dict[int, Dict[str, Any]]] = {}

    def _verify_one(name: str):
        code = resolve_code_fast(name, name_map)
        if not code:
            return name, {}
        rets = fetch_stock_monthly_returns(code, prefer_yfinance=True)
        return name, calc_monthly_stats_from_returns(rets)

    with ThreadPoolExecutor(max_workers=min(12, max_workers)) as pool:
        futs = [pool.submit(_verify_one, nm) for nm in sorted(existing_names)]
        for fut in as_completed(futs):
            try:
                nm, st = fut.result()
                if st:
                    existing_stats_cache[nm] = st
            except Exception:
                pass

    for m in range(1, 13):
        md = kr_data.get(m)
        if not md:
            continue
        for list_key in ("top10", "bottom10"):
            for item in md.get(list_key, []):
                nm = item.get("name")
                st = existing_stats_cache.get(nm, {}).get(m)
                if not st:
                    continue
                before = {
                    "avgReturn": item.get("avgReturn"),
                    "upYears": item.get("upYears"),
                    "totalYears": item.get("totalYears"),
                    "prob": item.get("prob"),
                }
                if before != st:
                    report["stock_modifications"].append({
                        "month": m,
                        "list": list_key,
                        "name": nm,
                        "before": before,
                        "after": st,
                    })
                    item.update(st)

    # ── 3단계 (KR): 코스피·코스닥 10년+ & 70%+ 종목 발굴 ───────
    kr_pool = krx_list[:max_screen_stocks] if max_screen_stocks else krx_list
    kr_qualified: Dict[int, List[Dict[str, Any]]] = {m: [] for m in range(1, 13)}

    def _screen_krx_item(stock_row: Dict[str, str]):
        code = str(stock_row.get("ticker", "")).strip().zfill(6)
        name = str(stock_row.get("name", "")).strip()
        if not code or not name:
            return None
        rets = fetch_stock_monthly_returns(code, prefer_yfinance=False)
        if rets.empty:
            return None
        st_map = calc_monthly_stats_from_returns(rets)
        hits = []
        for m, st in st_map.items():
            if st["totalYears"] >= 10 and st["prob"] >= 70:
                hits.append((m, {
                    "name": name,
                    "ticker": code,
                    "sector": stock_row.get("market", "KRX"),
                    **st,
                }))
        return hits

    with ThreadPoolExecutor(max_workers=max_workers) as pool:
        futs = [pool.submit(_screen_krx_item, row) for row in kr_pool]
        for fut in as_completed(futs):
            try:
                hits = fut.result()
                if hits:
                    for m, entry in hits:
                        kr_qualified[m].append(entry)
            except Exception:
                pass

    for m in range(1, 13):
        q_list = kr_qualified[m]
        if not q_list or m not in kr_data:
            continue
        q_list.sort(key=lambda x: (x["prob"], x["avgReturn"]), reverse=True)
        existing_top_names = {it.get("name") for it in kr_data[m].get("top10", [])}
        report["newly_qualified_70plus"][str(m)] = [x["name"] for x in q_list if x["name"] not in existing_top_names][:20]
        sector_lookup = {
            it["name"]: it.get("sector")
            for k in ("top10", "bottom10")
            for it in kr_data[m].get(k, [])
            if it.get("name") and it.get("sector")
        }
        for entry in q_list:
            if entry["name"] in sector_lookup:
                entry["sector"] = sector_lookup[entry["name"]]
        kr_data[m]["qualified70Plus"] = q_list
        kr_data[m]["top10"] = q_list[:10]

    # ── 4단계 (US): S&P 500 + NASDAQ 100 1~12월 계절성 일괄 스크리닝 ──
    if HAS_YFINANCE and us_list:
        us_pool = us_list[:max_screen_stocks] if max_screen_stocks else us_list
        us_meta = {it["ticker"]: it for it in us_pool}
        us_all_by_month: Dict[int, List[Dict[str, Any]]] = {m: [] for m in range(1, 13)}

        batch_size = 60
        tickers_only = [it["ticker"] for it in us_pool]
        for i in range(0, len(tickers_only), batch_size):
            batch = tickers_only[i : i + batch_size]
            try:
                raw_df = yf.download(
                    tickers=batch,
                    period="20y",
                    interval="1mo",
                    group_by="ticker",
                    auto_adjust=True,
                    progress=False,
                    threads=True,
                )
                if raw_df is None or raw_df.empty:
                    continue
                for tk in batch:
                    try:
                        if len(batch) == 1:
                            c = raw_df["Close"].dropna()
                        elif isinstance(raw_df.columns, pd.MultiIndex):
                            if tk not in raw_df.columns.levels[0]:
                                continue
                            c = raw_df[tk]["Close"].dropna()
                        else:
                            continue
                        if len(c) < 13:
                            continue
                        rets = (c.pct_change().dropna() * 100.0).tail(240)
                        rets.index = pd.to_datetime(rets.index)
                        st_map = calc_monthly_stats_from_returns(rets)
                        meta = us_meta.get(tk, {})
                        for m, st in st_map.items():
                            if st["totalYears"] >= 10:
                                us_all_by_month[m].append({
                                    "ticker": tk,
                                    "name": meta.get("name", tk),
                                    "sector": meta.get("sector", "US Equity"),
                                    **st,
                                })
                    except Exception:
                        continue
            except Exception as e:
                report["errors"].append(f"US 배치 다운로드 실패 ({i}): {e}")

        for m in range(1, 13):
            all_m = us_all_by_month[m]
            if not all_m:
                continue
            q70 = [x for x in all_m if x["prob"] >= 70]
            q70.sort(key=lambda x: (x["prob"], x["avgReturn"]), reverse=True)
            low_sorted = sorted(all_m, key=lambda x: (x["prob"], x["avgReturn"]))

            us_data.setdefault(m, {})
            us_data[m]["qualified70Plus"] = q70
            us_data[m]["top10"] = q70[:10]
            us_data[m]["bottom10"] = low_sorted[:10]
            report["us_newly_qualified_70plus"][str(m)] = [f"{x['name']} ({x['ticker']})" for x in q70[:15]]
    elif not HAS_YFINANCE:
        report["errors"].append("US 종목 스크리닝 생략: yfinance 패키지가 설치되지 않았습니다.")

    REPORT_PATH.parent.mkdir(parents=True, exist_ok=True)
    with REPORT_PATH.open("w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)

    write_seasonal_js({"KR": kr_data, "US": us_data}, engine_code)
    return report


def main():
    parser = argparse.ArgumentParser(description="KR/US 계절별 추천종목 검증 및 70%+ 종목 스크리닝")
    parser.add_argument("--max-stocks", type=int, default=None, help="스크리닝할 최대 종목 수 (테스트용)")
    parser.add_argument("--workers", type=int, default=16, help="병렬 스레드 수")
    args = parser.parse_args()

    report = run_seasonal_picks_update(max_screen_stocks=args.max_stocks, max_workers=args.workers)
    print("=" * 60)
    print(f"[KR/US 검증 완료] 시각: {report['updated_at']}")
    print(f"- KR 코스피 월별 통계 보정 건수: {len(report['kospi_changes'])}건")
    print(f"- US S&P 500(^GSPC) 월별 통계 산출: {len(report['us_sp500_stats'])}개월")
    print(f"- KR 기존 상/하위 종목 수치 수정 건수: {len(report['stock_modifications'])}건")
    kr_new = sum(len(v) for v in report["newly_qualified_70plus"].values())
    us_new = sum(len(v) for v in report["us_newly_qualified_70plus"].values())
    print(f"- KR 70%+ 발굴 종목(월별 합산): {kr_new}건 / US 70%+ 발굴 종목: {us_new}건")
    if report["errors"]:
        print(f"- 경고/오류: {report['errors']}")
    print("=" * 60)


if __name__ == "__main__":
    main()
