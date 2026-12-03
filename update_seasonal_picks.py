# -*- coding: utf-8 -*-
"""
update_seasonal_picks.py
1) 코스피(^KS11, 1998-01-01 ~ 현재) 28년 월별 통계 검증 및 교정
2) static/seasonal_picks.js 내 1~12월 top10 / bottom10 종목 교차 검증 (yfinance 1순위 -> 네이버 월봉 2순위)
3) quant_cache/krx_listed_stocks.json 전체 코스피·코스닥 종목 대상 10년+ & 상승확률 70%+ 종목 자동 스크리닝
4) quant_cache/seasonal_verify_report.json 리포트 저장 및 static/seasonal_picks.js 최신화
"""

import argparse
import datetime
import json
import os
import re
import subprocess
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor, as_completed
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
REPORT_PATH = BASE_DIR / "quant_cache" / "seasonal_verify_report.json"

ENGINE_MARKER = "\n(function () {\n  'use strict';"


def load_krx_master() -> List[Dict[str, str]]:
    if not KRX_STOCKS_PATH.exists():
        return []
    with KRX_STOCKS_PATH.open("r", encoding="utf-8") as f:
        data = json.load(f)
    return data if isinstance(data, list) else []


def build_name_to_code_map(krx_list: List[Dict[str, str]]) -> Dict[str, str]:
    mapping: Dict[str, str] = {}
    for item in krx_list:
        name = str(item.get("name", "")).strip()
        ticker = str(item.get("ticker", "")).strip().zfill(6)
        if name and ticker.isdigit():
            mapping[name.upper()] = ticker
    return mapping


def parse_seasonal_js() -> Tuple[Dict[int, Dict[str, Any]], str]:
    """static/seasonal_picks.js에서 window.SEASONAL_PICKS_DATA 객체와 하단 렌더러 엔진 코드를 분리 추출"""
    raw = SEASONAL_JS_PATH.read_text(encoding="utf-8")
    if ENGINE_MARKER not in raw:
        raise RuntimeError("static/seasonal_picks.js에서 렌더링 엔진 시작 마커를 찾을 수 없습니다.")

    _, engine_tail = raw.split(ENGINE_MARKER, 1)
    engine_code = ENGINE_MARKER + engine_tail

    # Node.js가 있으면 JS 객체 리터럴을 정확히 JSON으로 직렬화
    try:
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
        return {int(k): v for k, v in parsed.items()}, engine_code
    except Exception as e:
        raise RuntimeError(f"seasonal_picks.js 파싱 실패: {e}")


def write_seasonal_js(data: Dict[int, Dict[str, Any]], engine_code: str) -> None:
    ordered = {str(m): data[m] for m in sorted(data.keys()) if m in data}
    json_str = json.dumps(ordered, ensure_ascii=False, indent=2)
    header = (
        "/**\n"
        " * seasonal_picks.js - [🧪 실험실 -> 계절별 추천종목] 대시보드 데이터, 렌더링 및 인터랙션 엔진\n"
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
                close = df["Close"]
                if isinstance(close, pd.DataFrame):
                    close = close.iloc[:, 0]
                close = close.dropna()
                if len(close) >= 24:
                    rets = close.pct_change().dropna() * 100.0
                    rets.index = pd.to_datetime(rets.index)
                    return rets
        except Exception:
            pass

    # 폴백: 네이버 증권 KOSPI 월봉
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


def fetch_naver_monthly_closes(code: str, count: int = 245) -> pd.Series:
    """네이버 증권 월봉 차트(최대 20년) 종가 시계열 조회"""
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
    """1순위 yfinance(.KS/.KQ 20y 1mo), 2순위 네이버 월봉"""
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
    # 부분 일치 보조
    for k, v in name_map.items():
        if clean.upper() == k.replace("(주)", "").strip():
            return v
    try:
        return resolve_korean_ticker(clean)
    except Exception:
        return None


def run_seasonal_picks_update(max_screen_stocks: Optional[int] = None, max_workers: int = 16) -> Dict[str, Any]:
    data, engine_code = parse_seasonal_js()
    krx_list = load_krx_master()
    name_map = build_name_to_code_map(krx_list)

    report: Dict[str, Any] = {
        "updated_at": datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "kospi_changes": [],
        "stock_modifications": [],
        "newly_qualified_70plus": {str(m): [] for m in range(1, 13)},
        "errors": [],
    }

    # ── 1단계: 코스피 28년 통계 검증 ──────────────────────────
    try:
        kospi_rets = fetch_kospi_monthly_returns("1998-01-01")
        monthly_avgs = {}
        for m in range(1, 13):
            mr = kospi_rets[kospi_rets.index.month == m]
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
            if m in data:
                before = {
                    "rank": data[m].get("rank"),
                    "avgReturn": data[m].get("avgReturn"),
                    "upCount": data[m].get("upCount"),
                    "oddAvg": data[m].get("oddAvg"),
                    "evenAvg": data[m].get("evenAvg"),
                }
                if before != {k: st[k] for k in before}:
                    report["kospi_changes"].append({"month": m, "before": before, "after": st})
                data[m]["rank"] = st["rank"]
                data[m]["avgReturn"] = st["avgReturn"]
                data[m]["upCount"] = st["upCount"]
                data[m]["totalYears"] = st["totalYears"]
                data[m]["oddAvg"] = st["oddAvg"]
                data[m]["evenAvg"] = st["evenAvg"]
    except Exception as e:
        report["errors"].append(f"1단계 코스피 검증 실패: {e}")

    # ── 2단계: 기존 top10 / bottom10 종목 교차 검증 & 수정 ───────
    existing_names = set()
    for m in range(1, 13):
        md = data.get(m, {})
        for list_key in ("top10", "bottom10"):
            for item in md.get(list_key, []):
                if item.get("name"):
                    existing_names.add(item["name"])

    existing_stats_cache: Dict[str, Dict[int, Dict[str, Any]]] = {}

    def _verify_one(name: str):
        code = resolve_code_fast(name, name_map)
        if not code:
            return name, None, {}
        rets = fetch_stock_monthly_returns(code, prefer_yfinance=True)
        return name, code, calc_monthly_stats_from_returns(rets)

    with ThreadPoolExecutor(max_workers=min(12, max_workers)) as pool:
        futs = [pool.submit(_verify_one, nm) for nm in sorted(existing_names)]
        for fut in as_completed(futs):
            try:
                nm, code, st = fut.result()
                if st:
                    existing_stats_cache[nm] = st
            except Exception:
                pass

    for m in range(1, 13):
        md = data.get(m)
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

    # ── 3단계: 코스피·코스닥 10년+ & 상승확률 70%+ 종목 전수 발굴 ───
    screen_pool = krx_list[:max_screen_stocks] if max_screen_stocks else krx_list
    qualified_by_month: Dict[int, List[Dict[str, Any]]] = {m: [] for m in range(1, 13)}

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
        futs = [pool.submit(_screen_krx_item, row) for row in screen_pool]
        for fut in as_completed(futs):
            try:
                hits = fut.result()
                if hits:
                    for m, entry in hits:
                        qualified_by_month[m].append(entry)
            except Exception:
                pass

    for m in range(1, 13):
        q_list = qualified_by_month[m]
        if not q_list or m not in data:
            continue
        q_list.sort(key=lambda x: (x["prob"], x["avgReturn"]), reverse=True)

        existing_top_names = {it.get("name") for it in data[m].get("top10", [])}
        new_entries = [x["name"] for x in q_list if x["name"] not in existing_top_names]
        report["newly_qualified_70plus"][str(m)] = new_entries[:20]

        # 기존 업종명 보존하면서 top10 및 qualified70Plus 업데이트
        sector_lookup = {
            it["name"]: it.get("sector")
            for k in ("top10", "bottom10")
            for it in data[m].get(k, [])
            if it.get("name") and it.get("sector")
        }
        for entry in q_list:
            if entry["name"] in sector_lookup:
                entry["sector"] = sector_lookup[entry["name"]]

        data[m]["qualified70Plus"] = q_list
        data[m]["top10"] = q_list[:10]

    REPORT_PATH.parent.mkdir(parents=True, exist_ok=True)
    with REPORT_PATH.open("w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)

    write_seasonal_js(data, engine_code)
    return report


def main():
    parser = argparse.ArgumentParser(description="계절별 추천종목 데이터 검증 및 70%+ 종목 스크리닝")
    parser.add_argument("--max-stocks", type=int, default=None, help="스크리닝할 최대 KRX 종목 수 (테스트용)")
    parser.add_argument("--workers", type=int, default=16, help="병렬 스레드 수")
    args = parser.parse_args()

    report = run_seasonal_picks_update(max_screen_stocks=args.max_stocks, max_workers=args.workers)
    print("=" * 60)
    print(f"[검증 완료] 시각: {report['updated_at']}")
    print(f"- 코스피 월별 통계 보정 건수: {len(report['kospi_changes'])}건")
    print(f"- 기존 상/하위 종목 수치 수정 건수: {len(report['stock_modifications'])}건")
    total_new = sum(len(v) for v in report["newly_qualified_70plus"].values())
    print(f"- 새로 발굴된 70% 이상 상승 종목(월별 합산): {total_new}건")
    if report["errors"]:
        print(f"- 경고/오류: {report['errors']}")
    print("=" * 60)


if __name__ == "__main__":
    main()
