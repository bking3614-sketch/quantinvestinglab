from __future__ import annotations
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
    bundled_krx = Path(__file__).resolve().parent / "quant_cache" / "krx_listed_stocks.json"
    cache_dir = Path("/tmp/.quant_cache") if os.environ.get("VERCEL") else Path(".quant_cache")
    cache_dir.mkdir(parents=True, exist_ok=True)
    krx_cache = cache_dir / "krx_listed_stocks.json"

    # 1) 프로젝트 번들 quant_cache/krx_listed_stocks.json 우선 로드 (Vercel/로컬 공통)
    for cand_path in (krx_cache, bundled_krx):
        if cand_path.exists():
            try:
                import json
                with cand_path.open("r", encoding="utf-8") as f:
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



def search_naver_autocomplete(query: str, limit: int = 10) -> list[dict]:
    """네이버 금융 실시간 자동완성 API(ac.stock.naver.com -> searchListJson.nhn)로 종목코드·시장(KOSPI/KOSDAQ) 조회"""
    q = str(query or "").strip()
    if not q:
        return []
    results = []
    seen = set()

    # 1) ac.stock.naver.com
    try:
        url = f"https://ac.stock.naver.com/ac?q={quote(q)}&target=stock"
        res = requests.get(url, headers={"User-Agent": "Mozilla/5.0"}, timeout=4)
        if res.status_code == 200:
            data = res.json()
            for it in (data.get("items") or []):
                code = str(it.get("code") or "").strip()
                name = str(it.get("name") or "").strip()
                tcode = str(it.get("typeCode") or it.get("nationCode") or "").upper()
                if code.isdigit() and len(code) == 6 and code not in seen:
                    mkt = "KOSDAQ" if "KOSDAQ" in tcode else ("KOSPI" if "KOSPI" in tcode else "KRX")
                    seen.add(code)
                    results.append({"ticker": code, "name": name or code, "market": mkt})
                    if len(results) >= limit:
                        return results
    except Exception:
        pass

    # 2) m.stock.naver.com searchListJson.nhn 폴백
    try:
        url2 = f"https://m.stock.naver.com/api/json/search/searchListJson.nhn?keyword={quote(q)}"
        res2 = requests.get(url2, headers={"User-Agent": "Mozilla/5.0"}, timeout=4)
        if res2.status_code == 200:
            d2 = res2.json()
            for it in ((d2.get("result") or {}).get("d") or []):
                code = str(it.get("cd") or "").strip()
                name = str(it.get("nm") or "").strip()
                mks = str(it.get("mks") or "").upper()
                if code.isdigit() and len(code) == 6 and code not in seen:
                    mkt = "KOSDAQ" if "KOSDAQ" in mks else ("KOSPI" if "KOSPI" in mks else "KRX")
                    seen.add(code)
                    results.append({"ticker": code, "name": name or code, "market": mkt})
                    if len(results) >= limit:
                        return results
    except Exception:
        pass

    return results


_KR_COMMON_ALIASES = {
    "현대차": ("005380", "현대자동차", "KOSPI"),
    "기아차": ("000270", "기아", "KOSPI"),
    "포스코": ("005490", "POSCO홀딩스", "KOSPI"),
    "네이버": ("035420", "NAVER", "KOSPI"),
    "엘지에너지솔루션": ("373220", "LG에너지솔루션", "KOSPI"),
    "에스케이하이닉스": ("000660", "SK하이닉스", "KOSPI"),
}


def resolve_korean_stock_info(query: str) -> dict | None:
    """한글 종목명/6자리 코드를 {ticker, name, market, yf_ticker}로 변환"""
    q = str(query or "").strip()
    if not q:
        return None
    q_norm = q.replace(" ", "").upper()
    if q_norm in _KR_COMMON_ALIASES:
        c, nm, mk = _KR_COMMON_ALIASES[q_norm]
        return {"ticker": c, "name": nm, "market": mk, "yf_ticker": f"{c}.KS"}

    # 1) 로컬 KRX 마스터 정확 일치 -> 부분 일치
    krx_rows = _load_krx_stock_list()
    exact_row = None
    partial_row = None
    for row in krx_rows:
        code = str(row.get("ticker", "")).zfill(6)
        nm = str(row.get("name", "")).strip()
        if q.isdigit() and len(q) == 6 and code == q:
            exact_row = row
            break
        if nm.replace(" ", "").upper() == q_norm:
            exact_row = row
            break
        if partial_row is None and q_norm in nm.replace(" ", "").upper():
            partial_row = row

    chosen = exact_row or partial_row
    # 네이버 자동완성으로 KOSPI/KOSDAQ 구분 보강 (또는 로컬 미발견 시 검색)
    ac_list = search_naver_autocomplete(chosen["name"] if chosen else q, limit=5)
    if chosen:
        code = str(chosen["ticker"]).zfill(6)
        name = str(chosen["name"]).strip()
        mkt = str(chosen.get("market") or "KRX").upper()
        for ac in ac_list:
            if ac["ticker"] == code and ac["market"] in ("KOSPI", "KOSDAQ"):
                mkt = ac["market"]
                break
        suffix = ".KQ" if "KOSDAQ" in mkt else ".KS"
        return {"ticker": code, "name": name, "market": mkt, "yf_ticker": f"{code}{suffix}"}

    if ac_list:
        ac_exact = next((a for a in ac_list if a["name"].replace(" ", "").upper() == q_norm or a["ticker"] == q_norm), ac_list[0])
        suffix = ".KQ" if ac_exact["market"] == "KOSDAQ" else ".KS"
        return {
            "ticker": ac_exact["ticker"],
            "name": ac_exact["name"],
            "market": ac_exact["market"],
            "yf_ticker": f"{ac_exact['ticker']}{suffix}",
        }
    return None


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


# ==============================================================================
# [통합 스크리너 전용] KRX 유니버스 / 일봉 OHLCV / 수급·재무 수집 헬퍼
# ==============================================================================
def fetch_screener_kr_universe(market: str = "ALL", pages_per_market: int = 2) -> list[dict]:
    """
    네이버 금융 시가총액 순위 페이지에서 KOSPI/KOSDAQ 주요 종목 목록과 기본 지표를 고속 수집.
    반환 필드: ticker, name, market, price, change_pct, market_cap(억), per, roe, foreign_exhaust_pct
    """
    m_upper = (market or "ALL").strip().upper()
    targets = []
    if m_upper in ("ALL", "KOSPI"):
        targets.append(("KOSPI", 0))
    if m_upper in ("ALL", "KOSDAQ"):
        targets.append(("KOSDAQ", 1))
    if not targets:
        targets = [("KOSPI", 0), ("KOSDAQ", 1)]

    results = []
    seen = set()

    def _to_num(txt):
        if not txt:
            return None
        s = str(txt).replace(",", "").replace("%", "").replace("+", "").strip()
        if s in ("", "N/A", "-", "nan"):
            return None
        try:
            return float(s)
        except Exception:
            return None

    for mkt_name, sosok in targets:
        for page in range(1, pages_per_market + 1):
            try:
                url = f"https://finance.naver.com/sise/sise_market_sum.naver?sosok={sosok}&page={page}"
                res = requests.get(url, headers=HEADERS, timeout=8)
                res.encoding = "euc-kr"
                soup = BeautifulSoup(res.text, "lxml")
                rows = soup.select("table.type_2 tbody tr")
                for tr in rows:
                    a_tag = tr.select_one("a.tltle")
                    if not a_tag:
                        continue
                    href = a_tag.get("href", "")
                    m = re.search(r"code=(\d{6})", href)
                    if not m:
                        continue
                    code = m.group(1)
                    if code in seen:
                        continue
                    seen.add(code)
                    name = a_tag.get_text(strip=True)
                    tds = tr.find_all("td")
                    if len(tds) < 12:
                        continue
                    price = _to_num(tds[2].get_text(strip=True))
                    change_pct = _to_num(tds[4].get_text(strip=True))
                    # 등락률 부호 보정 (하락 아이콘/클래스 확인)
                    rate_txt = tds[4].get_text(strip=True)
                    if "-" in rate_txt and change_pct is not None and change_pct > 0:
                        change_pct = -change_pct
                    mcap = _to_num(tds[6].get_text(strip=True))
                    foreign_pct = _to_num(tds[8].get_text(strip=True))
                    per = _to_num(tds[10].get_text(strip=True))
                    roe = _to_num(tds[11].get_text(strip=True))
                    results.append({
                        "ticker": code,
                        "name": name,
                        "market": mkt_name,
                        "price": price,
                        "change_pct": change_pct if change_pct is not None else 0.0,
                        "market_cap": mcap,
                        "foreign_exhaust_pct": foreign_pct,
                        "per": per,
                        "roe": roe,
                    })
            except Exception:
                continue

    if not results:
        for item in _load_krx_stock_list()[:100]:
            results.append({
                "ticker": item["ticker"],
                "name": item["name"],
                "market": item.get("market", "KOSPI"),
                "price": None,
                "change_pct": 0.0,
                "market_cap": None,
                "foreign_exhaust_pct": None,
                "per": None,
                "roe": None,
            })

    return results


def fetch_screener_ohlcv(code: str, count: int = 265) -> pd.DataFrame:
    """
    네이버 금융 fchart XML에서 일봉 OHLCV(최대 count일)를 DataFrame으로 고속 반환
    """
    import xml.etree.ElementTree as ET

    url = (
        f"https://fchart.stock.naver.com/sise.nhn"
        f"?symbol={code}&timeframe=day&count={count}&requestType=0"
    )
    res = requests.get(url, headers=HEADERS, timeout=8)
    res.raise_for_status()
    root = ET.fromstring(res.text.strip())
    chartdata = root.find("chartdata")
    if chartdata is None:
        return pd.DataFrame()

    rows = []
    for item in chartdata.findall("item"):
        parts = item.attrib.get("data", "").split("|")
        if len(parts) < 6:
            continue
        try:
            dt = pd.to_datetime(parts[0][:8], format="%Y%m%d")
            o_v, h_v, l_v, c_v, v_v = float(parts[1]), float(parts[2]), float(parts[3]), float(parts[4]), float(parts[5])
            if c_v <= 0:
                continue
            rows.append({
                "date": dt,
                "open": o_v if o_v > 0 else c_v,
                "high": h_v if h_v > 0 else c_v,
                "low": l_v if l_v > 0 else c_v,
                "close": c_v,
                "volume": v_v,
            })
        except Exception:
            continue

    if not rows:
        return pd.DataFrame()
    return pd.DataFrame(rows).set_index("date").sort_index()


def fetch_screener_detail_and_flows(code: str, curr_price: float | None = None) -> dict:
    """
    네이버 모바일 API(/integration, /trend) + 종목 메인 페이지에서
    수급(외국인/기관/연기금/사모펀드 5일, 연속순매수, 외인소진율, 신용비율, 유통비율)과
    밸류/재무(PER, 예상PER, PBR, PSR, ROE, 영업이익률, 부채비율, 배당수익률, 업종, 상장일) 수집
    """
    out = {
        "industry": "",
        "foreign_5d": None,
        "inst_5d": None,
        "pension_5d": None,
        "private_fund_5d": None,
        "foreign_consec_days": 0,
        "inst_consec_days": 0,
        "foreign_exhaust_pct": None,
        "credit_ratio": None,
        "float_ratio": None,
        "per": None,
        "fwd_per": None,
        "pbr": None,
        "psr": None,
        "peg": None,
        "por": None,
        "div_yield": None,
        "roe": None,
        "opm_4q": None,
        "debt_ratio": None,
        "profit_only_4q": None,
        "revenue": None,
    }

    def _pnum(v):
        if v is None:
            return None
        s = str(v).replace(",", "").replace("배", "").replace("%", "").replace("원", "").replace("억", "").strip()
        try:
            return float(s)
        except Exception:
            return None

    # 1) 투자지표 & 업종 (/integration)
    try:
        r_int = requests.get(f"https://m.stock.naver.com/api/stock/{code}/integration", headers=HEADERS, timeout=6)
        if r_int.status_code == 200:
            jd = r_int.json()
            out["industry"] = str(jd.get("industryCodeName") or jd.get("sectorName") or "").strip()
            for item in jd.get("totalInfos", []):
                ck = item.get("code", "")
                val = _pnum(item.get("value"))
                if ck == "per" and val is not None:
                    out["per"] = val
                elif ck == "cnsPer" and val is not None:
                    out["fwd_per"] = val
                elif ck == "pbr" and val is not None:
                    out["pbr"] = val
                elif ck == "dividendYieldRatio" and val is not None:
                    out["div_yield"] = val
                elif ck == "foreignRate" and val is not None:
                    out["foreign_exhaust_pct"] = val
    except Exception:
        pass

    # 2) 투자자별 매매동향 5일 & 연속순매수 (/trend)
    try:
        r_tr = requests.get(f"https://m.stock.naver.com/api/stock/{code}/trend?pageSize=20&page=1", headers=HEADERS, timeout=6)
        if r_tr.status_code == 200:
            tr_list = r_tr.json()
            if isinstance(tr_list, list) and tr_list:
                def _to_q(val):
                    if val is None:
                        return 0.0
                    try:
                        return float(str(val).replace(",", "").replace("+", "").strip())
                    except Exception:
                        return 0.0

                ref_p = curr_price or _to_q(tr_list[0].get("closePrice")) or 0.0
                scale_eok = (ref_p / 1e8) if ref_p > 0 else 0.0

                sub5 = tr_list[:5]
                f_5d_q = sum(_to_q(x.get("foreignerPureBuyQuant")) for x in sub5)
                i_5d_q = sum(_to_q(x.get("organPureBuyQuant")) for x in sub5)
                if scale_eok > 0:
                    out["foreign_5d"] = round(f_5d_q * scale_eok, 2)
                    out["inst_5d"] = round(i_5d_q * scale_eok, 2)

                f_consec = 0
                for x in tr_list:
                    if _to_q(x.get("foreignerPureBuyQuant")) > 0:
                        f_consec += 1
                    else:
                        break
                i_consec = 0
                for x in tr_list:
                    if _to_q(x.get("organPureBuyQuant")) > 0:
                        i_consec += 1
                    else:
                        break
                out["foreign_consec_days"] = f_consec
                out["inst_consec_days"] = i_consec
    except Exception:
        pass

    # 3) 네이버 금융 메인 페이지 재무 테이블에서 매출액/영업이익률/부채비율/ROE 보완
    try:
        r_main = requests.get(f"https://finance.naver.com/item/main.naver?code={code}", headers=HEADERS, timeout=6)
        r_main.encoding = "euc-kr"
        tables = pd.read_html(StringIO(r_main.text))
        for df in tables:
            if isinstance(df.columns, pd.MultiIndex) and "주요재무정보" in str(df.columns[0]):
                df_copy = df.copy()
                df_copy.columns = [f"{c[0]}_{c[1]}" for c in df_copy.columns]
                first_col = df_copy.columns[0]
                annual_cols = [c for c in df_copy.columns[1:] if "연간" in str(c) and "E" not in str(c)]
                quarter_cols = [c for c in df_copy.columns[1:] if "분기" in str(c) and "E" not in str(c)]
                latest_a = annual_cols[-1] if annual_cols else None
                latest_q = quarter_cols[-1] if quarter_cols else None

                def _find_row(keyword):
                    m = df_copy[df_copy[first_col].astype(str).str.contains(keyword, na=False)]
                    return m.iloc[0] if not m.empty else None

                rev_row = _find_row("매출액")
                opm_row = _find_row("영업이익률")
                roe_row = _find_row("ROE")
                debt_row = _find_row("부채비율")
                ni_row = _find_row("당기순이익")

                if rev_row is not None and latest_a:
                    v = _pnum(rev_row[latest_a])
                    if v is not None:
                        out["revenue"] = v
                if opm_row is not None and (latest_a or latest_q):
                    v = _pnum(opm_row[latest_a or latest_q])
                    if v is not None:
                        out["opm_4q"] = v
                if roe_row is not None and (latest_a or latest_q):
                    v = _pnum(roe_row[latest_a or latest_q])
                    if v is not None:
                        out["roe"] = v
                if debt_row is not None and (latest_q or latest_a):
                    v = _pnum(debt_row[latest_q or latest_a])
                    if v is not None:
                        out["debt_ratio"] = v
                if ni_row is not None and quarter_cols:
                    q_vals = [_pnum(ni_row[c]) for c in quarter_cols[-4:]]
                    valid_q = [x for x in q_vals if x is not None]
                    if valid_q:
                        out["profit_only_4q"] = all(x > 0 for x in valid_q)
                        out["q_profit_only"] = valid_q[-1] > 0
                break
    except Exception:
        pass

    return out


_UNIVERSAL_US_KR_ALIASES = {
    "엔비디아": ("NVDA", "NVIDIA Corporation"),
    "애플": ("AAPL", "Apple Inc."),
    "테슬라": ("TSLA", "Tesla, Inc."),
    "마이크로소프트": ("MSFT", "Microsoft Corporation"),
    "아마존": ("AMZN", "Amazon.com, Inc."),
    "구글": ("GOOGL", "Alphabet Inc."),
    "알파벳": ("GOOGL", "Alphabet Inc."),
    "메타": ("META", "Meta Platforms, Inc."),
    "페이스북": ("META", "Meta Platforms, Inc."),
    "브로드컴": ("AVGO", "Broadcom Inc."),
    "넷플릭스": ("NFLX", "Netflix, Inc."),
    "팔란티어": ("PLTR", "Palantir Technologies"),
    "아이온큐": ("IONQ", "IonQ, Inc."),
    "마이크론": ("MU", "Micron Technology"),
    "스파이": ("SPY", "SPDR S&P 500 ETF Trust"),
    "큐큐큐": ("QQQ", "Invesco QQQ Trust"),
    "코카콜라": ("KO", "The Coca-Cola Company"),
    "스타벅스": ("SBUX", "Starbucks Corporation"),
    "일라이릴리": ("LLY", "Eli Lilly and Company"),
    "유나이티드헬스": ("UNH", "UnitedHealth Group"),
}


def resolve_universal_ticker(query: str, preset_map: dict | None = None) -> dict:
    """
    한글 종목명('삼성전자', '삼성전기', '엔비디아'), 6자리 코드('005930'), 영문 티커('NVDA')를
    {ticker, candidates, name, market, currency}로 통합 변환
    """
    q = str(query or "").strip()
    q_upper = q.upper()
    q_norm = q.replace(" ", "").upper()

    # 1) 미국 인기 한글 별칭
    for alias, (tk, nm) in _UNIVERSAL_US_KR_ALIASES.items():
        if q_norm == alias.replace(" ", "").upper():
            return {"ticker": tk, "candidates": [tk], "name": nm, "market": "US", "currency": "USD"}

    # 2) PRESET_MAP 정확 일치 (티커 또는 종목명)
    if preset_map:
        if q_upper in preset_map:
            it = preset_map[q_upper]
            tk = str(it.get("ticker") or q_upper).upper()
            is_kr = tk.endswith(".KS") or tk.endswith(".KQ")
            return {"ticker": tk, "candidates": [tk], "name": it.get("name", tk), "market": "KR" if is_kr else "US", "currency": "KRW" if is_kr else "USD"}
        for tk, it in preset_map.items():
            if str(it.get("name", "")).replace(" ", "").upper() == q_norm:
                is_kr = tk.endswith(".KS") or tk.endswith(".KQ")
                return {"ticker": tk, "candidates": [tk], "name": it.get("name", tk), "market": "KR" if is_kr else "US", "currency": "KRW" if is_kr else "USD"}

    # 3) 이미 .KS/.KQ 접미사가 붙은 경우
    if q_upper.endswith(".KS") or q_upper.endswith(".KQ"):
        alt = q_upper[:-3] + (".KQ" if q_upper.endswith(".KS") else ".KS")
        return {"ticker": q_upper, "candidates": [q_upper, alt], "name": q_upper, "market": "KR", "currency": "KRW"}

    has_korean = any("\uac00" <= ch <= "\ud7a3" for ch in q)
    is_6digit = q.isdigit() and len(q) == 6

    # 4) KRX 마스터 + 네이버 자동완성
    if has_korean or is_6digit:
        info = resolve_korean_stock_info(q)
        if info and info.get("yf_ticker"):
            yf_tk = info["yf_ticker"]
            alt = yf_tk[:-3] + (".KQ" if yf_tk.endswith(".KS") else ".KS")
            return {
                "ticker": yf_tk,
                "candidates": [yf_tk, alt],
                "name": info.get("name") or yf_tk,
                "market": "KR",
                "currency": "KRW",
            }
        if is_6digit:
            return {"ticker": f"{q}.KS", "candidates": [f"{q}.KS", f"{q}.KQ"], "name": q, "market": "KR", "currency": "KRW"}

    # 5) Yahoo Finance Search 폴백
    if has_korean or (" " in q):
        try:
            url = f"https://query2.finance.yahoo.com/v1/finance/search?q={quote(q)}&quotesCount=5&newsCount=0"
            r = requests.get(url, headers={"User-Agent": "Mozilla/5.0"}, timeout=5)
            if r.status_code == 200:
                quotes = r.json().get("quotes") or []
                for qt in quotes:
                    sym = str(qt.get("symbol") or "").strip().upper()
                    if sym:
                        is_kr = sym.endswith(".KS") or sym.endswith(".KQ")
                        nm = qt.get("shortname") or qt.get("longname") or sym
                        return {"ticker": sym, "candidates": [sym], "name": nm, "market": "KR" if is_kr else "US", "currency": "KRW" if is_kr else "USD"}
        except Exception:
            pass

    return {"ticker": q_upper, "candidates": [q_upper], "name": q_upper, "market": "US", "currency": "USD"}
