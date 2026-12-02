import ast
from io import StringIO
import time
import requests
import pandas as pd
from bs4 import BeautifulSoup
from urllib.parse import quote

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    "Referer": "https://finance.naver.com/"
}


def get_company_overview_and_financials(ticker: str) -> dict:
    """
    기업 개요, 연간/분기 재무제표(컨센서스 포함), 현재 PER/PBR을 한 번의 요청으로 수집
    """
    url = f"https://finance.naver.com/item/main.naver?code={ticker}"
    res = requests.get(url, headers=HEADERS, timeout=10)
    res.encoding = "euc-kr"
    html_text = res.text
    soup = BeautifulSoup(html_text, "lxml")

    # 1. 종목명 및 기업 개요
    name_tag = soup.select_one(".wrap_company h2 a")
    stock_name = name_tag.text.strip() if name_tag else ticker
    summary_tags = soup.select("#summary_info p")
    overview = [p.text.strip() for p in summary_tags if p.text.strip()]

    # 2. 현재 투자지표 (PER, PBR, 배당수익률 등)
    metrics = {}
    for id_name, label in [("_per", "PER"), ("_pbr", "PBR"), ("_dvr", "배당수익률"), ("_cns_per", "추정PER")]:
        tag = soup.select_one(f"#{id_name}")
        metrics[label] = tag.text.strip() if tag else None

    # 3. 재무제표 및 컨센서스 (기업실적분석 테이블)
    try:
        tables = pd.read_html(StringIO(html_text))
    except ValueError:
        tables = []

    financial_df = None
    for df in tables:
        if isinstance(df.columns, pd.MultiIndex) and "주요재무정보" in str(df.columns[0]):
            financial_df = df
            break

    financial_records = []
    if financial_df is not None:
        flat_cols = ["항목"]
        for col in financial_df.columns[1:]:
            period_type = "연간" if "연간" in str(col[0]) else "분기"
            flat_cols.append(f"{period_type}_{col[1]}")
        financial_df.columns = flat_cols
        financial_df = financial_df.dropna(how="all")
        financial_records = financial_df.fillna("-").to_dict(orient="records")

    return {
        "ticker": ticker,
        "name": stock_name,
        "overview": overview,
        "valuation": metrics,
        "financials_and_consensus": financial_records
    }


def get_investor_trends(ticker: str, rows: int = 20) -> list:
    """
    투자자별 매매동향 (일별 종가, 기관/외국인 순매매량, 외국인 보유율) 수집
    """
    url = f"https://finance.naver.com/item/frgn.naver?code={ticker}"
    res = requests.get(url, headers=HEADERS, timeout=10)
    res.encoding = "euc-kr"

    try:
        tables = pd.read_html(StringIO(res.text))
    except ValueError:
        return []

    trend_df = None
    for df in tables:
        if "날짜" in str(df.columns) and "기관" in str(df.columns) and "외국인" in str(df.columns):
            trend_df = df
            break

    if trend_df is None:
        return []

    if isinstance(trend_df.columns, pd.MultiIndex):
        trend_df.columns = [
            f"{c[0]}_{c[1]}" if c[0] != c[1] else str(c[0])
            for c in trend_df.columns
        ]

    trend_df = trend_df.dropna(subset=[trend_df.columns[0]]).head(rows)
    return trend_df.fillna("-").to_dict(orient="records")


def get_daily_ohlcv(ticker: str, start_date: str = "20240101", end_date: str = "20261231") -> list:
    """
    네이버 증권 일봉 차트 데이터 (날짜, 시가, 고가, 저가, 종가, 거래량, 외국인소진율) 수집
    """
    url = (
        f"https://api.finance.naver.com/siseJson.naver?"
        f"symbol={ticker}&requestType=1&startTime={start_date}&endTime={end_date}&timeframe=day"
    )
    res = requests.get(url, headers=HEADERS, timeout=10)
    raw_data = ast.literal_eval(res.text.strip())

    if not raw_data or len(raw_data) < 2:
        return []

    columns = [col.strip() for col in raw_data[0]]
    df = pd.DataFrame(raw_data[1:], columns=columns)
    return df.to_dict(orient="records")


def fetch_all_stock_data(ticker: str) -> dict:
    """
    단일 종목의 모든 핵심 정보를 통합 반환
    """
    base_info = get_company_overview_and_financials(ticker)
    time.sleep(0.3)
    investors = get_investor_trends(ticker, rows=15)
    time.sleep(0.3)
    ohlcv = get_daily_ohlcv(ticker)

    return {
        **base_info,
        "investor_trends": investors,
        "daily_chart": ohlcv
    }

import os
from pathlib import Path
import re
from urllib.parse import quote


def _load_krx_stock_list() -> list[dict]:
    """
    한국거래소(KRX) 공식 상장법인 목록을 로컬에 캐싱해 두고 반환 (외부 검색 API 장애 대비용)
    """
    cache_dir = Path("/tmp/.quant_cache") if os.environ.get("VERCEL") else Path(".quant_cache")
    cache_dir.mkdir(parents=True, exist_ok=True)
    krx_cache = cache_dir / "krx_listed_stocks.json"

    # 캐시가 존재하면 즉시 로드 (7일간 유효)
    if krx_cache.exists():
        try:
            age_days = (time.time() - krx_cache.stat().st_mtime) / 86400
            if age_days < 7:
                import json
                with krx_cache.open("r", encoding="utf-8") as f:
                    data = json.load(f)
                    if data:
                        return data
        except Exception:
            pass

    # KRX 공식 상장법인 엑셀(HTML 테이블) 다운로드
    try:
        krx_url = "https://kind.krx.co.kr/corpgeneral/corpList.do?method=download&searchType=13"
        res = requests.get(krx_url, headers=HEADERS, timeout=10)
        res.encoding = "euc-kr"
        tables = pd.read_html(StringIO(res.text))
        if tables:
            df = tables[0]
            stocks = []
            for _, row in df.iterrows():
                name = str(row.get("회사명", "")).strip()
                code = str(row.get("종목코드", "")).strip().zfill(6)
                if name and code.isdigit() and len(code) == 6:
                    stocks.append({"ticker": code, "name": name, "market": "KRX"})
            if stocks:
                import json
                with krx_cache.open("w", encoding="utf-8") as f:
                    json.dump(stocks, f, ensure_ascii=False)
                return stocks
    except Exception:
        pass

    return []


def search_korean_stocks(query: str, limit: int = 10) -> list[dict]:
    """
    한글 종목명 또는 종목코드로 국내 상장 종목 검색
    """
    q = query.strip()
    if not q:
        return []

    results = []
    seen = set()

    # 1순위: 네이버 금융 통합검색 (단일 종목 리다이렉트 + 복수 목록 모두 대응)
    try:
        encoded_q = quote(q.encode("euc-kr"))
        web_url = f"https://finance.naver.com/search/searchList.naver?query={encoded_q}"
        res = requests.get(web_url, headers=HEADERS, timeout=10)
        res.encoding = "euc-kr"

        # 단일 종목 일치 시 네이버가 /item/main.naver?code=000660 으로 바로 리다이렉트함
        if "code=" in res.url:
            code_match = re.search(r"code=(\d{6})", res.url)
            if code_match:
                code = code_match.group(1)
                soup = BeautifulSoup(res.text, "lxml")
                name_tag = soup.select_one(".wrap_company h2 a")
                name = name_tag.text.strip() if name_tag else q
                return [{"ticker": code, "name": name, "market": "KRX"}]

        # 복수 검색 결과 목록 파싱
        soup = BeautifulSoup(res.text, "lxml")
        for a_tag in soup.select("a[href*='code=']"):
            href = a_tag.get("href", "")
            code_match = re.search(r"code=(\d{6})", href)
            name = a_tag.text.strip()
            if code_match and name:
                code = code_match.group(1)
                if code not in seen:
                    seen.add(code)
                    results.append({"ticker": code, "name": name, "market": "KRX"})
                    if len(results) >= limit:
                        return results
    except Exception:
        pass

    # 2순위: KRX 공식 상장종목 캐시에서 검색 (부분 일치 + 정확 일치 우선 정렬)
    q_upper = q.upper()
    krx_stocks = _load_krx_stock_list()
    exact_matches = [s for s in krx_stocks if s["name"].upper() == q_upper or s["ticker"] == q_upper]
    partial_matches = [
        s for s in krx_stocks
        if (q_upper in s["name"].upper() or q_upper in s["ticker"]) and s not in exact_matches
    ]

    for item in (exact_matches + partial_matches):
        if item["ticker"] not in seen:
            seen.add(item["ticker"])
            results.append(item)
            if len(results) >= limit:
                break

    return results


def resolve_korean_ticker(query: str) -> str:
    """
    입력값이 '005930' 또는 '005930.KS'면 6자리 코드로 정제하고,
    '삼성전자', 'SK하이닉스' 같은 한글/영문 종목명이면 네이버 검색을 통해 6자리 종목코드로 변환
    """
    cleaned = query.strip().upper().split(".")[0]
    if cleaned.isdigit() and len(cleaned) == 6:
        return cleaned

    matches = search_korean_stocks(query, limit=5)
    if not matches:
        raise ValueError(f"'{query}'에 해당하는 국내 상장 종목을 찾을 수 없습니다.")

    # 정확히 일치하는 종목명이 있으면 우선 선택 (예: '삼성전자' 검색 시 '삼성전자우'보다 '삼성전자' 우선)
    exact = next((m for m in matches if m["name"].upper() == cleaned), None)
    return exact["ticker"] if exact else matches[0]["ticker"]

def get_sim_chart_data(code: str, timeframe: str = "1d", count: int = 300) -> dict:
    """
    네이버 금융 fchart XML 엔드포인트에서 국내주식 분봉/일/주/월봉 데이터를 조회하고
    필요 시 3m/5m/30m/1h/4h 단위로 OHLCV 리샘플링하여 반환.
    """
    import xml.etree.ElementTree as ET
    from datetime import datetime, timezone, timedelta

    tf = (timeframe or "1d").strip().lower()
    intraday_rules = {
        "1m": None,
        "3m": "3min",
        "5m": "5min",
        "30m": "30min",
        "1h": "60min",
        "4h": "240min",
    }
    daily_map = {
        "1d": "day",
        "1wk": "week",
        "1mo": "month",
    }

    is_intraday = tf in intraday_rules
    naver_tf = "minute" if is_intraday else daily_map.get(tf, "day")
    req_count = 1500 if (is_intraday and intraday_rules[tf]) else count

    url = (
        f"https://fchart.stock.naver.com/sise.nhn"
        f"?symbol={code}&timeframe={naver_tf}&count={req_count}&requestType=0"
    )
    res = requests.get(url, headers=HEADERS, timeout=10)
    res.raise_for_status()

    root = ET.fromstring(res.text.strip())
    chartdata = root.find("chartdata")
    stock_name = chartdata.attrib.get("name", code) if chartdata is not None else code

    rows = []
    if chartdata is not None:
        for item in chartdata.findall("item"):
            raw = item.attrib.get("data", "")
            parts = raw.split("|")
            if len(parts) < 6:
                continue
            dt_str, o_s, h_s, l_s, c_s, v_s = parts[:6]
            try:
                o_val = float(o_s)
                h_val = float(h_s)
                l_val = float(l_s)
                c_val = float(c_s)
                v_val = float(v_s)
                if c_val <= 0:
                    continue
                if is_intraday and len(dt_str) >= 12:
                    dt = datetime.strptime(dt_str[:12], "%Y%m%d%H%M")
                else:
                    dt = datetime.strptime(dt_str[:8], "%Y%m%d")
                rows.append({
                    "dt": dt,
                    "open": o_val if o_val > 0 else c_val,
                    "high": h_val if h_val > 0 else c_val,
                    "low": l_val if l_val > 0 else c_val,
                    "close": c_val,
                    "volume": v_val,
                })
            except Exception:
                continue

    if not rows:
        return {"name": stock_name, "current_price": 0, "change_pct": 0.0, "candles": []}

    df = pd.DataFrame(rows).set_index("dt").sort_index()
    df = df[~df.index.duplicated(keep="last")]

    if is_intraday and intraday_rules[tf]:
        df = df.resample(intraday_rules[tf], label="left", closed="left").agg({
            "open": "first",
            "high": "max",
            "low": "min",
            "close": "last",
            "volume": "sum",
        }).dropna(subset=["open", "close"])

    df = df.tail(count)

    kst = timezone(timedelta(hours=9))
    candles = []
    for idx_dt, row in df.iterrows():
        if is_intraday:
            time_val = int(idx_dt.replace(tzinfo=kst).timestamp())
        else:
            time_val = idx_dt.strftime("%Y-%m-%d")
        candles.append({
            "time": time_val,
            "open": round(float(row["open"]), 2),
            "high": round(float(row["high"]), 2),
            "low": round(float(row["low"]), 2),
            "close": round(float(row["close"]), 2),
            "volume": int(row["volume"]),
        })

    current_price = candles[-1]["close"] if candles else 0
    change_pct = 0.0

    # 전일대비 등락률은 일봉 기준 최근 2거래일 종가로 계산 (분봉일 때도 정확한 전일대비 제공)
    try:
        if is_intraday:
            d_url = f"https://fchart.stock.naver.com/sise.nhn?symbol={code}&timeframe=day&count=2&requestType=0"
            d_res = requests.get(d_url, headers=HEADERS, timeout=6)
            d_root = ET.fromstring(d_res.text.strip())
            d_items = d_root.findall(".//item")
            if len(d_items) >= 2:
                prev_c = float(d_items[-2].attrib["data"].split("|")[4])
                curr_c = float(d_items[-1].attrib["data"].split("|")[4])
                if prev_c > 0:
                    change_pct = round(((curr_c - prev_c) / prev_c) * 100.0, 2)
        elif len(candles) >= 2:
            prev_c = candles[-2]["close"]
            if prev_c > 0:
                change_pct = round(((current_price - prev_c) / prev_c) * 100.0, 2)
    except Exception:
        if len(candles) >= 2 and candles[-2]["close"] > 0:
            change_pct = round(((current_price - candles[-2]["close"]) / candles[-2]["close"]) * 100.0, 2)

    return {
        "name": stock_name,
        "current_price": current_price,
        "change_pct": change_pct,
        "candles": candles,
    }
