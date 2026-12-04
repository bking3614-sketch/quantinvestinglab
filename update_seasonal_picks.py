# -*- coding: utf-8 -*-
"""
update_seasonal_picks.py
1) 한국(KR) 코스피(^KS11) & 미국(US) S&P 500(^GSPC) 28년(1998~현재) 월별 통계 검증 및 산출
2) KR/US 공통 월간 수익률 = (월봉 Close - 월봉 Open) / 월봉 Open * 100 (미완성 당월 제외, 직전 마감월까지 최근 20년)
3) KR/US 공통 70% 규칙: 관측 연수 10년 이상 & 상승확률 70% 이상만 qualified70Plus/top10 편입 (미달 시 자동 탈락 기록)
4) yfinance MultiIndex (Ticker, Price) / (Price, Ticker) 양방향 안전 파싱 지원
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

US_MAJOR_TICKERS = [
    {"ticker": "AAPL", "name": "애플 (AAPL)", "sector": "빅테크·하드웨어"},
    {"ticker": "MSFT", "name": "마이크로소프트 (MSFT)", "sector": "소프트웨어·AI"},
    {"ticker": "NVDA", "name": "엔비디아 (NVDA)", "sector": "반도체"},
    {"ticker": "AMZN", "name": "아마존 (AMZN)", "sector": "이커머스·클라우드"},
    {"ticker": "GOOGL", "name": "알파벳 A (GOOGL)", "sector": "인터넷·AI"},
    {"ticker": "META", "name": "메타 (META)", "sector": "소셜·AI"},
    {"ticker": "TSLA", "name": "테슬라 (TSLA)", "sector": "전기차·자율주행"},
    {"ticker": "AVGO", "name": "브로드컴 (AVGO)", "sector": "반도체"},
    {"ticker": "LLY", "name": "일라이릴리 (LLY)", "sector": "제약·바이오"},
    {"ticker": "JPM", "name": "JP모건 체이스 (JPM)", "sector": "금융"},
    {"ticker": "V", "name": "비자 (V)", "sector": "결제·핀테크"},
    {"ticker": "MA", "name": "마스터카드 (MA)", "sector": "결제·핀테크"},
    {"ticker": "UNH", "name": "유나이티드헬스 (UNH)", "sector": "헬스케어"},
    {"ticker": "XOM", "name": "엑슨모빌 (XOM)", "sector": "에너지"},
    {"ticker": "COST", "name": "코스트코 (COST)", "sector": "유통·소비재"},
    {"ticker": "HD", "name": "홈디포 (HD)", "sector": "유통·건자재"},
    {"ticker": "PG", "name": "프록터앤갬블 (PG)", "sector": "필수소비재"},
    {"ticker": "JNJ", "name": "존슨앤존슨 (JNJ)", "sector": "제약·의료기기"},
    {"ticker": "ABBV", "name": "애브비 (ABBV)", "sector": "제약·바이오"},
    {"ticker": "NFLX", "name": "넷플릭스 (NFLX)", "sector": "미디어·스트리밍"},
    {"ticker": "AMD", "name": "AMD (AMD)", "sector": "반도체"},
    {"ticker": "CRM", "name": "세일즈포스 (CRM)", "sector": "클라우드·SW"},
    {"ticker": "ADBE", "name": "어도비 (ADBE)", "sector": "소프트웨어"},
    {"ticker": "ORCL", "name": "오라클 (ORCL)", "sector": "클라우드·DB"},
    {"ticker": "CSCO", "name": "시스코 (CSCO)", "sector": "네트워크·통신"},
    {"ticker": "PEP", "name": "펩시코 (PEP)", "sector": "식음료"},
    {"ticker": "KO", "name": "코카콜라 (KO)", "sector": "식음료"},
    {"ticker": "WMT", "name": "월마트 (WMT)", "sector": "유통·필수소비재"},
    {"ticker": "DIS", "name": "월트디즈니 (DIS)", "sector": "엔터테인먼트"},
    {"ticker": "NKE", "name": "나이키 (NKE)", "sector": "의류·소비재"},
    {"ticker": "MCD", "name": "맥도날드 (MCD)", "sector": "외식·소비재"},
    {"ticker": "BA", "name": "보잉 (BA)", "sector": "항공우주·방산"},
    {"ticker": "CAT", "name": "캐터필러 (CAT)", "sector": "건설기계"},
    {"ticker": "GE", "name": "GE 에어로스페이스 (GE)", "sector": "항공우주·방산"},
    {"ticker": "GS", "name": "골드만삭스 (GS)", "sector": "투자은행"},
    {"ticker": "MS", "name": "모건스탠리 (MS)", "sector": "투자은행"},
    {"ticker": "BLK", "name": "블랙록 (BLK)", "sector": "자산운용"},
    {"ticker": "AXP", "name": "아메리칸익스프레스 (AXP)", "sector": "금융·결제"},
    {"ticker": "INTU", "name": "인튜이트 (INTU)", "sector": "핀테크·SW"},
    {"ticker": "QCOM", "name": "퀄컴 (QCOM)", "sector": "반도체"},
    {"ticker": "TXN", "name": "텍사스인스트루먼트 (TXN)", "sector": "반도체"},
    {"ticker": "AMAT", "name": "어플라이드머티리얼즈 (AMAT)", "sector": "반도체장비"},
    {"ticker": "LRCX", "name": "램리서치 (LRCX)", "sector": "반도체장비"},
    {"ticker": "KLAC", "name": "KLA (KLAC)", "sector": "반도체장비"},
    {"ticker": "MU", "name": "마이크론 (MU)", "sector": "메모리 반도체"},
    {"ticker": "ISRG", "name": "인튜이티브서지컬 (ISRG)", "sector": "의료로봇"},
    {"ticker": "AMGN", "name": "암젠 (AMGN)", "sector": "바이오"},
    {"ticker": "GILD", "name": "길리어드사이언스 (GILD)", "sector": "바이오"},
    {"ticker": "VRTX", "name": "버텍스파마 (VRTX)", "sector": "바이오"},
    {"ticker": "REGN", "name": "리제네론 (REGN)", "sector": "바이오"},
    {"ticker": "PFE", "name": "화이자 (PFE)", "sector": "제약"},
    {"ticker": "MRK", "name": "머크 (MRK)", "sector": "제약"},
    {"ticker": "TMO", "name": "써모피셔 (TMO)", "sector": "바이오장비"},
    {"ticker": "DHR", "name": "다나허 (DHR)", "sector": "생명과학"},
    {"ticker": "NEE", "name": "넥스트에라에너지 (NEE)", "sector": "유틸리티·신재생"},
    {"ticker": "UNP", "name": "유니온퍼시픽 (UNP)", "sector": "철도·물류"},
    {"ticker": "HON", "name": "허니웰 (HON)", "sector": "산업재"},
    {"ticker": "RTX", "name": "RTX (RTX)", "sector": "방위산업·항공"},
    {"ticker": "LMT", "name": "록히드마틴 (LMT)", "sector": "방위산업"},
    {"ticker": "COP", "name": "코노코필립스 (COP)", "sector": "에너지"},
    {"ticker": "SLB", "name": "슐럼버거 (SLB)", "sector": "에너지장비"},
    {"ticker": "SPG", "name": "사이먼프로퍼티 (SPG)", "sector": "리츠·부동산"},
    {"ticker": "PLD", "name": "프로로지스 (PLD)", "sector": "물류리츠"},
    {"ticker": "AMT", "name": "아메리칸타워 (AMT)", "sector": "인프라리츠"},
    {"ticker": "BKNG", "name": "부킹홀딩스 (BKNG)", "sector": "여행·플랫폼"},
    {"ticker": "SBUX", "name": "스타벅스 (SBUX)", "sector": "외식·소비재"},
    {"ticker": "TJX", "name": "TJX (TJX)", "sector": "유통"},
    {"ticker": "LOW", "name": "로우스 (LOW)", "sector": "유통·건자재"},
    {"ticker": "TGT", "name": "타겟 (TGT)", "sector": "유통"},
    {"ticker": "F", "name": "포드 (F)", "sector": "자동차"},
    {"ticker": "GM", "name": "제너럴모터스 (GM)", "sector": "자동차"},
    {"ticker": "UBER", "name": "우버 (UBER)", "sector": "모빌리티"},
    {"ticker": "PANW", "name": "팔로알토네트웍스 (PANW)", "sector": "사이버보안"},
    {"ticker": "CRWD", "name": "크라우드스트라이크 (CRWD)", "sector": "사이버보안"},
    {"ticker": "NOW", "name": "서비스나우 (NOW)", "sector": "엔터프라이즈 SW"},
    {"ticker": "SNOW", "name": "스노우플레이크 (SNOW)", "sector": "클라우드 데이터"},
    {"ticker": "PLTR", "name": "팔란티어 (PLTR)", "sector": "AI·국방SW"},
    {"ticker": "BRK-B", "name": "버크셔 해서웨이 B (BRK-B)", "sector": "금융·지주"},
    {"ticker": "BAC", "name": "뱅크오브아메리카 (BAC)", "sector": "금융"},
    {"ticker": "WFC", "name": "웰스파고 (WFC)", "sector": "금융"},
    {"ticker": "C", "name": "씨티그룹 (C)", "sector": "금융"},
    {"ticker": "CVX", "name": "셰브론 (CVX)", "sector": "에너지"},
    {"ticker": "LIN", "name": "린데 (LIN)", "sector": "산업가스·소재"},
    {"ticker": "ACN", "name": "액센츄어 (ACN)", "sector": "IT컨설팅"},
    {"ticker": "IBM", "name": "IBM (IBM)", "sector": "IT·클라우드"},
    {"ticker": "INTC", "name": "인텔 (INTC)", "sector": "반도체"},
    {"ticker": "ASML", "name": "ASML (ASML)", "sector": "반도체장비"},
    {"ticker": "TSM", "name": "TSMC (TSM)", "sector": "파운드리 반도체"},
    {"ticker": "ARM", "name": "ARM (ARM)", "sector": "반도체 IP"},
    {"ticker": "MRVL", "name": "마벨테크놀로지 (MRVL)", "sector": "반도체"},
    {"ticker": "SNPS", "name": "시놉시스 (SNPS)", "sector": "반도체 EDA"},
    {"ticker": "CDNS", "name": "케이던스 (CDNS)", "sector": "반도체 EDA"},
    {"ticker": "ADI", "name": "아날로그디바이스 (ADI)", "sector": "반도체"},
    {"ticker": "NXPI", "name": "NXP반도체 (NXPI)", "sector": "차량용 반도체"},
    {"ticker": "FTNT", "name": "포티넷 (FTNT)", "sector": "보안"},
    {"ticker": "PYPL", "name": "페이팔 (PYPL)", "sector": "핀테크"},
    {"ticker": "SQ", "name": "블록 (SQ)", "sector": "핀테크"},
    {"ticker": "COIN", "name": "코인베이스 (COIN)", "sector": "가상자산"},
    {"ticker": "SHOP", "name": "쇼피파이 (SHOP)", "sector": "이커머스 SW"},
    {"ticker": "ABNB", "name": "에어비앤비 (ABNB)", "sector": "여행·플랫폼"},
    {"ticker": "T", "name": "AT&T (T)", "sector": "통신"},
    {"ticker": "VZ", "name": "버라이즌 (VZ)", "sector": "통신"},
    {"ticker": "TMUS", "name": "T모바일 (TMUS)", "sector": "통신"},
    {"ticker": "CMCSA", "name": "컴캐스트 (CMCSA)", "sector": "미디어·통신"},
    {"ticker": "PM", "name": "필립모리스 (PM)", "sector": "필수소비재"},
    {"ticker": "MO", "name": "알트리아 (MO)", "sector": "필수소비재"},
    {"ticker": "CL", "name": "콜게이트 (CL)", "sector": "생활용품"},
    {"ticker": "MDLZ", "name": "몬델리즈 (MDLZ)", "sector": "식품"},
    {"ticker": "EL", "name": "에스티로더 (EL)", "sector": "화장품"},
    {"ticker": "ABT", "name": "애보트 (ABT)", "sector": "의료기기"},
    {"ticker": "SYK", "name": "스트라이커 (SYK)", "sector": "의료기기"},
    {"ticker": "BSX", "name": "보스턴사이언티픽 (BSX)", "sector": "의료기기"},
    {"ticker": "BMY", "name": "브리스톨마이어스 (BMY)", "sector": "제약"},
    {"ticker": "ZTS", "name": "조에티스 (ZTS)", "sector": "동물의약품"},
    {"ticker": "DE", "name": "디어앤컴퍼니 (DE)", "sector": "농기계"},
    {"ticker": "UPS", "name": "UPS (UPS)", "sector": "물류"},
    {"ticker": "FDX", "name": "페덱스 (FDX)", "sector": "물류"},
    {"ticker": "MMM", "name": "3M (MMM)", "sector": "산업재"},
    {"ticker": "ETN", "name": "이튼 (ETN)", "sector": "전력기기"},
    {"ticker": "EMR", "name": "에머슨일렉트릭 (EMR)", "sector": "자동화·산업재"},
    {"ticker": "PH", "name": "파커하니핀 (PH)", "sector": "산업재"},
    {"ticker": "NOC", "name": "노스롭그루먼 (NOC)", "sector": "방위산업"},
    {"ticker": "GD", "name": "제너럴다이내믹스 (GD)", "sector": "방위산업"},
    {"ticker": "SO", "name": "서던컴퍼니 (SO)", "sector": "전력·유틸리티"},
    {"ticker": "DUK", "name": "듀크에너지 (DUK)", "sector": "전력·유틸리티"},
    {"ticker": "CEG", "name": "콘스텔레이션에너지 (CEG)", "sector": "원자력·전력"},
    {"ticker": "VST", "name": "비스트라 (VST)", "sector": "전력·에너지"},
    {"ticker": "FCX", "name": "프리포트맥모란 (FCX)", "sector": "구리·광업"},
    {"ticker": "NEM", "name": "뉴몬트 (NEM)", "sector": "금광업"},
    {"ticker": "SHW", "name": "셔윈윌리엄스 (SHW)", "sector": "화학·도료"},
    {"ticker": "ECL", "name": "이콜랩 (ECL)", "sector": "화학·수처리"},
    {"ticker": "APD", "name": "에어프로덕츠 (APD)", "sector": "산업가스"},
    {"ticker": "O", "name": "리얼티인컴 (O)", "sector": "리츠·배당"},
    {"ticker": "EQIX", "name": "에퀴닉스 (EQIX)", "sector": "데이터센터 리츠"},
    {"ticker": "PSA", "name": "퍼블릭스토리지 (PSA)", "sector": "리츠"},
    {"ticker": "SCHW", "name": "찰스슈왑 (SCHW)", "sector": "증권·금융"},
    {"ticker": "SPGI", "name": "S&P 글로벌 (SPGI)", "sector": "금융데이터"},
    {"ticker": "MCO", "name": "무디스 (MCO)", "sector": "신용평가"},
    {"ticker": "CME", "name": "CME그룹 (CME)", "sector": "거래소"},
    {"ticker": "ICE", "name": "인터컨티넨탈익스체인지 (ICE)", "sector": "거래소"},
    {"ticker": "PGR", "name": "프로그레시브 (PGR)", "sector": "손해보험"},
    {"ticker": "CB", "name": "처브 (CB)", "sector": "손해보험"},
    {"ticker": "TRV", "name": "트래블러스 (TRV)", "sector": "손해보험"},
    {"ticker": "KKR", "name": "KKR (KKR)", "sector": "사모펀드·운용"},
    {"ticker": "BX", "name": "블랙스톤 (BX)", "sector": "대체투자"},
    {"ticker": "MAR", "name": "메리어트 (MAR)", "sector": "호텔·레저"},
    {"ticker": "HLT", "name": "힐튼 (HLT)", "sector": "호텔·레저"},
    {"ticker": "CMG", "name": "치폴레 (CMG)", "sector": "외식"},
    {"ticker": "ORLY", "name": "오라일리오토 (ORLY)", "sector": "자동차부품"},
    {"ticker": "AZO", "name": "오토존 (AZO)", "sector": "자동차부품"},
    {"ticker": "ADSK", "name": "오토데스크 (ADSK)", "sector": "설계 SW"},
    {"ticker": "WDAY", "name": "워크데이 (WDAY)", "sector": "엔터프라이즈 SW"},
    {"ticker": "MELI", "name": "메르카도리브레 (MELI)", "sector": "이커머스·핀테크"},
    {"ticker": "MSTR", "name": "마이크로스트래티지 (MSTR)", "sector": "SW·비트코인"},
    {"ticker": "MMC", "name": "마시앤맥레넌 (MMC)", "sector": "보험중개·컨설팅"},
    {"ticker": "AON", "name": "에이온 (AON)", "sector": "보험중개·리스크"},
    {"ticker": "ITW", "name": "일리노이툴웍스 (ITW)", "sector": "산업재"},
    {"ticker": "TT", "name": "트레인테크놀로지스 (TT)", "sector": "공조·산업재"},
    {"ticker": "CARR", "name": "캐리어글로벌 (CARR)", "sector": "공조·설비"},
    {"ticker": "OTIS", "name": "오티스월드와이드 (OTIS)", "sector": "승강기·설비"},
    {"ticker": "GWW", "name": "그레인저 (GWW)", "sector": "산업유통"},
    {"ticker": "URI", "name": "유나이티드렌탈스 (URI)", "sector": "장비렌탈"},
    {"ticker": "WM", "name": "웨이스트매니지먼트 (WM)", "sector": "환경·폐기물"},
    {"ticker": "RSG", "name": "리퍼블릭서비시스 (RSG)", "sector": "환경·폐기물"},
    {"ticker": "PCG", "name": "PG&E (PCG)", "sector": "전력·유틸리티"},
    {"ticker": "SRE", "name": "셈프라 (SRE)", "sector": "에너지·유틸리티"},
    {"ticker": "AEP", "name": "아메리칸일렉트릭파워 (AEP)", "sector": "전력·유틸리티"},
    {"ticker": "D", "name": "도미니언에너지 (D)", "sector": "전력·유틸리티"},
    {"ticker": "EXC", "name": "엑셀론 (EXC)", "sector": "전력·유틸리티"},
    {"ticker": "XEL", "name": "엑셀에너지 (XEL)", "sector": "전력·유틸리티"},
    {"ticker": "ED", "name": "콘솔리데이티드에디슨 (ED)", "sector": "전력·유틸리티"},
    {"ticker": "WEC", "name": "WEC에너지 (WEC)", "sector": "전력·유틸리티"},
    {"ticker": "ES", "name": "에버소스 (ES)", "sector": "전력·유틸리티"},
    {"ticker": "AWK", "name": "아메리칸워터웍스 (AWK)", "sector": "수자원·유틸리티"},
    {"ticker": "EOG", "name": "EOG리소스 (EOG)", "sector": "원유·가스"},
    {"ticker": "MPC", "name": "마라톤페트롤리엄 (MPC)", "sector": "정유"},
    {"ticker": "PSX", "name": "필립스66 (PSX)", "sector": "정유·화학"},
    {"ticker": "VLO", "name": "발레로에너지 (VLO)", "sector": "정유"},
    {"ticker": "OXY", "name": "옥시덴탈페트롤리엄 (OXY)", "sector": "에너지"},
    {"ticker": "HAL", "name": "할리버튼 (HAL)", "sector": "에너지장비"},
    {"ticker": "BKR", "name": "베이커휴즈 (BKR)", "sector": "에너지장비"},
    {"ticker": "KMI", "name": "킨더모건 (KMI)", "sector": "에너지인프라"},
    {"ticker": "WMB", "name": "윌리엄스컴퍼니스 (WMB)", "sector": "에너지인프라"},
    {"ticker": "OKE", "name": "원오크 (OKE)", "sector": "에너지인프라"},
    {"ticker": "TRGP", "name": "타가리소스 (TRGP)", "sector": "에너지인프라"},
    {"ticker": "NUE", "name": "뉴코 (NUE)", "sector": "철강"},
    {"ticker": "STLD", "name": "스틸다이내믹스 (STLD)", "sector": "철강"},
    {"ticker": "DD", "name": "듀폰 (DD)", "sector": "화학·소재"},
    {"ticker": "DOW", "name": "다우 (DOW)", "sector": "화학"},
    {"ticker": "PPG", "name": "PPG인더스트리스 (PPG)", "sector": "화학·도료"},
    {"ticker": "CTVA", "name": "코르테바 (CTVA)", "sector": "농업·종자"},
    {"ticker": "VMC", "name": "벌컨머티리얼즈 (VMC)", "sector": "건자재"},
    {"ticker": "MLM", "name": "마틴마리에타 (MLM)", "sector": "건자재"},
]


def _drop_incomplete_current_month(df: pd.DataFrame) -> pd.DataFrame:
    """아직 마감되지 않은 진행 중인 현재 달(당월)의 미완성 월봉 제외"""
    if df is None or df.empty:
        return df
    df = df.copy()
    df.index = pd.to_datetime(df.index)
    curr_period = pd.Timestamp.today().to_period("M")
    return df[df.index.to_period("M") < curr_period]


def _calc_open_to_close_monthly_returns(df: pd.DataFrame) -> pd.Series:
    """월봉 Open 대비 Close 수익률(%) = (Close - Open) / Open * 100"""
    if df is None or df.empty:
        return pd.Series(dtype=float)
    df = _drop_incomplete_current_month(df)
    if df.empty or "Open" not in df.columns or "Close" not in df.columns:
        return pd.Series(dtype=float)
    o = pd.to_numeric(df["Open"], errors="coerce")
    c = pd.to_numeric(df["Close"], errors="coerce")
    valid = (o > 0) & (c > 0) & o.notna() & c.notna()
    rets = ((c[valid] - o[valid]) / o[valid]) * 100.0
    return rets.dropna()


def _extract_ohlc_from_download(raw_df: pd.DataFrame, ticker: str, batch_len: int) -> pd.DataFrame:
    """yfinance MultiIndex ((Ticker, Price) 또는 (Price, Ticker)) 및 단일 DataFrame 안전 파싱"""
    if raw_df is None or raw_df.empty:
        return pd.DataFrame()
    if not isinstance(raw_df.columns, pd.MultiIndex):
        if "Open" in raw_df.columns and "Close" in raw_df.columns:
            return raw_df[["Open", "Close"]].dropna()
        return pd.DataFrame()

    lvl0 = raw_df.columns.get_level_values(0)
    lvl1 = raw_df.columns.get_level_values(1)
    sub = None
    if ticker in lvl0:
        sub = raw_df[ticker]
    elif ticker in lvl1:
        sub = raw_df.xs(ticker, axis=1, level=1)

    if sub is None or not isinstance(sub, pd.DataFrame):
        return pd.DataFrame()
    if "Open" in sub.columns and "Close" in sub.columns:
        return sub[["Open", "Close"]].dropna()
    return pd.DataFrame()


def load_krx_master() -> List[Dict[str, str]]:
    if not KRX_STOCKS_PATH.exists():
        return []
    with KRX_STOCKS_PATH.open("r", encoding="utf-8") as f:
        data = json.load(f)
    return data if isinstance(data, list) else []


def load_us_universe() -> List[Dict[str, str]]:
    """S&P 500 + NASDAQ 100 구성 종목(~500여 개) 수집 (내장 190+ 대표 티커 우선 보장)"""
    us_map: Dict[str, Dict[str, str]] = {}
    for it in US_MAJOR_TICKERS:
        us_map[it["ticker"]] = dict(it)

    for url, default_sec in (
        ("https://en.wikipedia.org/wiki/List_of_S%26P_500_companies", "US Equity"),
        ("https://en.wikipedia.org/wiki/Nasdaq-100", "NASDAQ 100"),
    ):
        try:
            r = requests.get(url, headers=HEADERS, timeout=8)
            if r.status_code != 200:
                continue
            tables = pd.read_html(StringIO(r.text))
            for df in tables:
                cols = [str(c) for c in df.columns]
                sym_col = "Symbol" if "Symbol" in cols else ("Ticker" if "Ticker" in cols else None)
                if not sym_col:
                    continue
                name_col = "Security" if "Security" in cols else ("Company" if "Company" in cols else None)
                sec_col = "GICS Sector" if "GICS Sector" in cols else ("ICB Industry" if "ICB Industry" in cols else None)
                for _, row in df.iterrows():
                    sym = str(row.get(sym_col, "")).strip().upper().replace(".", "-")
                    if sym and sym != "NAN" and sym not in us_map:
                        us_map[sym] = {
                            "ticker": sym,
                            "name": str(row.get(name_col, sym)).strip() if name_col else sym,
                            "sector": str(row.get(sec_col, default_sec)).strip() if sec_col else default_sec,
                        }
                break
        except Exception:
            continue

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
        encoding="utf-8",
        errors="replace",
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
    if HAS_YFINANCE:
        try:
            df = yf.download("^KS11", start=start_date, interval="1mo", auto_adjust=True, progress=False)
            ohlc = _extract_ohlc_from_download(df, "^KS11", 1)
            rets = _calc_open_to_close_monthly_returns(ohlc)
            if len(rets) >= 24:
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
                o_v, c_v = float(parts[1]), float(parts[4])
                if o_v > 0 and c_v > 0 and dt >= pd.Timestamp(start_date):
                    rows.append((dt, o_v, c_v))
            except Exception:
                continue
    if len(rows) < 24:
        raise RuntimeError("코스피 월간 데이터를 충분히 수집하지 못했습니다.")
    df = pd.DataFrame(rows, columns=["dt", "Open", "Close"]).set_index("dt").sort_index()
    return _calc_open_to_close_monthly_returns(df)


def fetch_sp500_monthly_returns(start_date: str = "1998-01-01") -> pd.Series:
    if HAS_YFINANCE:
        try:
            df = yf.download("^GSPC", start=start_date, interval="1mo", auto_adjust=True, progress=False)
            ohlc = _extract_ohlc_from_download(df, "^GSPC", 1)
            rets = _calc_open_to_close_monthly_returns(ohlc)
            if len(rets) >= 24:
                return rets
        except Exception:
            pass

    if DATA_CACHE_CSV.exists():
        df = pd.read_csv(DATA_CACHE_CSV, index_col=0, parse_dates=True)
        if "^GSPC" in df.columns:
            s = df["^GSPC"].dropna()
            s = s[s.index >= pd.Timestamp(start_date)]
            monthly = s.resample("ME").agg(Open="first", Close="last").dropna()
            rets = _calc_open_to_close_monthly_returns(monthly)
            if len(rets) >= 24:
                return rets

    raise RuntimeError("S&P 500(^GSPC) 월간 데이터를 수집하지 못했습니다.")


def fetch_naver_monthly_ohlc(code: str, count: int = 245) -> pd.DataFrame:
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
                o_v, c_v = float(parts[1]), float(parts[4])
                if o_v > 0 and c_v > 0:
                    rows.append((dt, o_v, c_v))
            except Exception:
                continue
    if not rows:
        return pd.DataFrame()
    df = pd.DataFrame(rows, columns=["dt", "Open", "Close"]).set_index("dt").sort_index()
    return df[~df.index.duplicated(keep="last")]


def fetch_stock_monthly_returns(code: str, prefer_yfinance: bool = True) -> pd.Series:
    if prefer_yfinance and HAS_YFINANCE:
        for suffix in (".KS", ".KQ"):
            try:
                tk = yf.Ticker(f"{code}{suffix}")
                hist = tk.history(period="20y", interval="1mo", auto_adjust=True)
                rets = _calc_open_to_close_monthly_returns(hist)
                if len(rets) >= 12:
                    return rets.tail(240)
            except Exception:
                continue

    df = fetch_naver_monthly_ohlc(code, count=245)
    rets = _calc_open_to_close_monthly_returns(df)
    return rets.tail(240)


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


def run_seasonal_picks_update(
    max_screen_stocks: Optional[int] = None,
    max_workers: int = 16,
    only_us: bool = False,
    only_kr: bool = False,
) -> Dict[str, Any]:
    all_data, engine_code = parse_seasonal_js()
    kr_data = all_data["KR"]
    us_data = all_data["US"]

    krx_list = load_krx_master()
    name_map = build_name_to_code_map(krx_list)
    us_list = load_us_universe()

    report: Dict[str, Any] = {
        "updated_at": datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "return_formula": "(month_close - month_open) / month_open * 100 (excluding incomplete current month)",
        "kospi_changes": [],
        "us_sp500_stats": {},
        "stock_modifications": [],
        "kr_added_above_70": {str(m): [] for m in range(1, 13)},
        "kr_dropped_below_70": {str(m): [] for m in range(1, 13)},
        "us_added_above_70": {str(m): [] for m in range(1, 13)},
        "us_dropped_below_70": {str(m): [] for m in range(1, 13)},
        "errors": [],
    }

    run_kr = not only_us
    run_us = not only_kr

    # ── [KR] 1~3단계 ──────────────────────────────────────────
    if run_kr:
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

        # KR 기존 종목 교차 검증
        existing_names = {
            item["name"]
            for m in range(1, 13)
            for list_key in ("top10", "bottom10")
            for item in kr_data.get(m, {}).get(list_key, [])
            if item.get("name")
        }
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

        # KR 전 종목 스크리닝 (10년+ & 70%+ 편입/탈락)
        kr_pool = krx_list[:max_screen_stocks] if max_screen_stocks else krx_list
        kr_all_by_month: Dict[int, List[Dict[str, Any]]] = {m: [] for m in range(1, 13)}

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
                if st["totalYears"] >= 10:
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
                            kr_all_by_month[m].append(entry)
                except Exception:
                    pass

        for m in range(1, 13):
            all_m = kr_all_by_month[m]
            if not all_m or m not in kr_data:
                continue
            if len(all_m) < 20:
                report["errors"].append(f"KR {m}월 스크리닝 표본 부족({len(all_m)}종목)으로 기존 데이터 보존")
                continue
            q70 = [x for x in all_m if x["prob"] >= 70]
            q70.sort(key=lambda x: (x["prob"], x["avgReturn"]), reverse=True)
            low_sorted = sorted(all_m, key=lambda x: (x["prob"], x["avgReturn"]))

            prev_top = {it.get("name") for it in kr_data[m].get("qualified70Plus", kr_data[m].get("top10", [])) if it.get("name")}
            new_top = {x["name"] for x in q70}
            report["kr_added_above_70"][str(m)] = sorted(list(new_top - prev_top))[:30]
            report["kr_dropped_below_70"][str(m)] = sorted(list(prev_top - new_top))[:30]

            sector_lookup = {
                it["name"]: it.get("sector")
                for k in ("top10", "bottom10")
                for it in kr_data[m].get(k, [])
                if it.get("name") and it.get("sector")
            }
            for entry in q70 + low_sorted[:10]:
                if entry["name"] in sector_lookup:
                    entry["sector"] = sector_lookup[entry["name"]]

            kr_data[m]["qualified70Plus"] = q70
            kr_data[m]["top10"] = q70[:10]
            kr_data[m]["bottom10"] = low_sorted[:10]

    # ── [US] S&P 500 지수 + 미국 개별 종목 스크리닝 ────────────
    if run_us:
        try:
            sp500_rets = fetch_sp500_monthly_returns("1998-01-01")
            us_stats = _compute_index_stats(sp500_rets)
            for m, st in us_stats.items():
                us_data.setdefault(m, {"top10": [], "bottom10": [], "qualified70Plus": []})
                us_data[m].update(st)
                report["us_sp500_stats"][str(m)] = st
        except Exception as e:
            report["errors"].append(f"US S&P 500 검증 실패: {e}")

        if HAS_YFINANCE and us_list:
            us_pool = us_list[:max_screen_stocks] if max_screen_stocks else us_list
            us_meta = {it["ticker"]: it for it in us_pool}
            us_all_by_month: Dict[int, List[Dict[str, Any]]] = {m: [] for m in range(1, 13)}

            batch_size = 50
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
                            ohlc = _extract_ohlc_from_download(raw_df, tk, len(batch))
                            rets = _calc_open_to_close_monthly_returns(ohlc).tail(240)
                            if len(rets) < 12:
                                continue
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
                if len(all_m) < 10:
                    report["errors"].append(f"US {m}월 스크리닝 표본 부족({len(all_m)}종목)으로 기존 데이터 보존")
                    continue
                q70 = [x for x in all_m if x["prob"] >= 70]
                q70.sort(key=lambda x: (x["prob"], x["avgReturn"]), reverse=True)
                low_sorted = sorted(all_m, key=lambda x: (x["prob"], x["avgReturn"]))

                us_data.setdefault(m, {})
                prev_top = {it.get("ticker") or it.get("name") for it in us_data[m].get("qualified70Plus", us_data[m].get("top10", [])) if it.get("ticker") or it.get("name")}
                new_top = {x["ticker"] for x in q70}
                report["us_added_above_70"][str(m)] = sorted(list(new_top - prev_top))[:30]
                report["us_dropped_below_70"][str(m)] = sorted(list(prev_top - new_top))[:30]

                us_data[m]["qualified70Plus"] = q70
                us_data[m]["top10"] = q70[:10]
                us_data[m]["bottom10"] = low_sorted[:10]
        elif not HAS_YFINANCE:
            report["errors"].append("US 종목 스크리닝 생략: yfinance 패키지가 설치되지 않았습니다.")

    REPORT_PATH.parent.mkdir(parents=True, exist_ok=True)
    with REPORT_PATH.open("w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)

    write_seasonal_js({"KR": kr_data, "US": us_data}, engine_code)
    return report


def main():
    parser = argparse.ArgumentParser(description="KR/US 계절별 추천종목 검증 및 70%+ 편입·탈락 자동화")
    parser.add_argument("--max-stocks", type=int, default=None, help="스크리닝할 최대 종목 수 (테스트용)")
    parser.add_argument("--workers", type=int, default=16, help="병렬 스레드 수")
    parser.add_argument("--only-us", action="store_true", help="미국(US) S&P 500 및 개별 종목 스크리닝만 단독 실행")
    parser.add_argument("--only-kr", action="store_true", help="한국(KR) 코스피 및 개별 종목 스크리닝만 단독 실행")
    args = parser.parse_args()

    report = run_seasonal_picks_update(
        max_screen_stocks=args.max_stocks,
        max_workers=args.workers,
        only_us=args.only_us,
        only_kr=args.only_kr,
    )
    print("=" * 60)
    print(f"[KR/US 검증 완료] 시각: {report['updated_at']}")
    print(f"- 수익률 공식: {report['return_formula']}")
    print(f"- KR 코스피 월별 통계 보정: {len(report['kospi_changes'])}건")
    print(f"- US S&P 500(^GSPC) 월별 통계 산출: {len(report['us_sp500_stats'])}개월")
    print(f"- KR 70%+ 신규 편입: {sum(len(v) for v in report['kr_added_above_70'].values())}건 / 70% 미만 탈락: {sum(len(v) for v in report['kr_dropped_below_70'].values())}건")
    print(f"- US 70%+ 신규 편입: {sum(len(v) for v in report['us_added_above_70'].values())}건 / 70% 미만 탈락: {sum(len(v) for v in report['us_dropped_below_70'].values())}건")
    if report["errors"]:
        print(f"- 경고/오류: {report['errors']}")
    print("=" * 60)


if __name__ == "__main__":
    main()
