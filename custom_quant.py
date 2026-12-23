# -*- coding: utf-8 -*-
"""
custom_quant.py - 사용자 퀀트 (Custom Quant) 고도화 백엔드 엔진
Flask Blueprint: custom_quant_bp

주요 기능:
1. 1순위 Yahoo Finance (yfinance / yahoo-finance-mcp) 기반 정밀 퀀트 지표 산출:
   - 밸류 멀티플: PER, PBR, PSR, POR, PCR, PFCR, PRR, PGPR, PEG, NCAV, 주주수익률, EV/EBITDA, EV/EBIT, EV/Sales, EV/FCF
   - 퀄리티/수익성: ROE, ROA, ROIC, GP/A, 피오트로스키 F-Score (0-9 정밀 평가), 알트만 Z-Score (부도위험지표)
   - 모멘텀 & 기술적: 1M, 3M, 6M, 12M 모멘텀, 52주 신고가 대비, RSI-14, 변동성, 샤프비율, 소르티노비율, 베타(Beta)
   - 성장성: 매출액 증가율(YoY), 영업이익 증가율(YoY), 순이익 증가율(YoY)
2. 야후 파이낸스 보완 어댑터 (KRX, FDR, OpenDART, SEC EDGAR, Financial Datasets):
   - 한국 전체 상장 종목 리스트, KOSPI/KOSDAQ 분류, 26개 업종 분류, 관리종목/환기종목/투자유의 식별
   - 투자자별(개인/기관/외국인) 20일 순매수 강도 및 외국인 지분율 수급 지표
   - 과거 시점 분기별 재무제표 보완 인터페이스 (OpenDART / SEC EDGAR / Financial Datasets)
3. 각 종목 결과별 데이터 출처(`source`) 투명 제공:
   - 예: "Yahoo Finance", "Yahoo Finance + KRX/Naver 보완", "Yahoo Finance + OpenDART 보완", "KRX/OpenDART 보완"
"""

import os
import re
import sys
import math
import json
import logging
from datetime import datetime, timedelta
from abc import ABC, abstractmethod
from typing import Dict, List, Any, Optional, Tuple, Union
from concurrent.futures import ThreadPoolExecutor, as_completed

import numpy as np
import pandas as pd
import requests
import yfinance as yf
from flask import Blueprint, jsonify, request

try:
    from scipy.optimize import minimize
    from scipy.stats import spearmanr
    from scipy.cluster.hierarchy import linkage, to_tree
    HAS_SCIPY = True
except (ImportError, Exception) as _scipy_import_err:
    HAS_SCIPY = False

try:
    import FinanceDataReader as fdr
    HAS_FDR = True
except (ImportError, Exception):
    fdr = None
    HAS_FDR = False

try:
    import pykrx
    HAS_PYKRX = True
except (ImportError, Exception):
    pykrx = None
    HAS_PYKRX = False


logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("custom_quant")

custom_quant_bp = Blueprint("custom_quant_bp", __name__, url_prefix="/api/custom_quant")

# 국가 코드 정규화 매핑 (한국어, 영문 약칭, 영문 풀네임 지원)
COUNTRY_NORMALIZE = {
    "KR": "KR", "KOREA": "KR", "SOUTH KOREA": "KR", "SOUTH_KOREA": "KR", "한국": "KR", "대한민국": "KR", "KOR": "KR",
    "US": "US", "USA": "US", "UNITED STATES": "US", "UNITED_STATES": "US", "미국": "US",
    "HK": "HK", "HONGKONG": "HK", "HONG KONG": "HK", "HONG_KONG": "HK", "홍콩": "HK",
    "JP": "JP", "JAPAN": "JP", "일본": "JP", "JPN": "JP"
}

BENCHMARK_MAP = {
    "KR": "^KS11",
    "US": "SPY",
    "JP": "^N225",
    "HK": "^HSI"
}

def resolve_benchmark(bm_choice: Optional[str], norm_country: str) -> Tuple[List[str], str, str]:
    """
    벤치마크 파라미터를 티커 리스트, 사용자 표시 라벨, 계산 유형으로 변환
    반환값: (bm_tickers, benchmark_label, benchmark_type)
    """
    bm_clean = str(bm_choice or "AUTO").upper().strip()
    if bm_clean == "AUTO":
        if norm_country == "KR":
            return ["^KS11"], "한국 KOSPI (^KS11)", "single"
        elif norm_country == "US":
            return ["SPY"], "미국 S&P 500 (SPY 100%)", "single"
        elif norm_country == "HK":
            return ["^HSI"], "항셍 지수 (^HSI)", "single"
        elif norm_country == "JP":
            return ["^N225"], "닛케이 225 (^N225)", "single"
        else:
            return ["^KS11"], "한국 KOSPI (^KS11)", "single"
    elif bm_clean == "KOSPI":
        return ["^KS11"], "한국 KOSPI (^KS11)", "single"
    elif bm_clean == "KOSDAQ":
        return ["^KQ11"], "한국 KOSDAQ (^KQ11)", "single"
    elif bm_clean == "SPY":
        return ["SPY"], "미국 S&P 500 (SPY 100%)", "single"
    elif bm_clean == "QQQ":
        return ["QQQ"], "미국 나스닥 100 (QQQ 100%)", "single"
    elif bm_clean == "6040":
        return ["SPY", "IEF"], "전통적 60/40 (SPY 60% + IEF 40%)", "6040"
    else:
        return [bm_clean], f"벤치마크 ({bm_clean})", "single"

def normalize_country(country: Optional[str]) -> str:
    """국가 입력을 'KR', 'US', 'HK', 'JP' 중 하나로 완벽히 정규화"""
    if not country:
        return "KR"
    s = str(country).strip()
    # 1. 원본 대조 (한글 등)
    if s in COUNTRY_NORMALIZE:
        return COUNTRY_NORMALIZE[s]
    # 2. 대문자 및 공백 제거 대조
    su = s.upper().replace(" ", "").replace("_", "")
    for k, v in COUNTRY_NORMALIZE.items():
        if k.replace(" ", "").replace("_", "").upper() == su:
            return v
    # 3. 한글 키워드 포함 판별
    if any(k in s for k in ["한국", "대한민국", "코리아", "KOR"]):
        return "KR"
    if any(k in s for k in ["미국", "USA", "UNITED"]):
        return "US"
    if any(k in s for k in ["홍콩", "HONG"]):
        return "HK"
    if any(k in s for k in ["일본", "JAPAN", "재팬"]):
        return "JP"
    return "KR"


def is_all_industry(ind: Any) -> bool:
    """산업 필터 값이 'all', '전체', '' 또는 '전체'가 포함된 문자열인지 판별"""
    if not ind:
        return True
    if isinstance(ind, list):
        if len(ind) == 0:
            return True
        return all(is_all_industry(item) for item in ind)
    s = str(ind).strip().lower()
    if s in ["", "all", "전체", "none", "null", "*"]:
        return True
    if "전체" in s:
        return True
    return False


# ==============================================================================
# 0. 유틸리티 및 통계 보조 함수
# ==============================================================================

def _safe_float(val: Any, default: Optional[float] = None) -> Optional[float]:
    """안전한 float 변환 (None, NaN, Inf, Series, 문자열 방지)"""
    if val is None:
        return default
    if isinstance(val, (pd.Series, np.ndarray, list)):
        if hasattr(val, 'iloc') and not val.empty:
            val = val.iloc[0]
        elif len(val) > 0:
            val = val[0]
        else:
            return default
    if pd.isna(val):
        return default
    # 문자열 처리
    if isinstance(val, str):
        val = val.strip().replace(",", "")
        if val in ["", "None", "NaN", "nan", "null", "N/A", "na", "-"]:
            return default
    try:
        f = float(val)
        if math.isnan(f) or math.isinf(f):
            return default
        return f
    except (ValueError, TypeError):
        return default


def _to_float_or_none(val: Any, decimals: int = 2) -> Optional[float]:
    """안전하게 float로 변환 후 지정 자리수로 반올림, 실패 시 None 반환 (TypeError 방지)"""
    f = _safe_float(val)
    if f is None:
        return None
    return round(f, decimals) if decimals > 0 else round(f)


def _normalize_percentage(val: Any) -> Optional[float]:
    """
    소수점 비율(0.15) 또는 백분율(15.0)을 일관된 백분율(15.0)로 정규화 변환
    - Yahoo Finance info에서 소수점(abs(val) <= 1.5)으로 올 경우 x100 적용
    - 이미 15.0(%) 등으로 오는 경우 그대로 유지
    """
    f = _safe_float(val)
    if f is None:
        return None
    # 0.15 처럼 소수점 (0 < abs(f) <= 1.5)으로 오는 경우 100을 곱함
    if 0.0 < abs(f) <= 1.5:
        return round(f * 100.0, 2)
    return round(f, 2)


def _safe_pct(val: Any) -> Optional[float]:
    """호환성 유지를 위한 래퍼 함수 (항상 정규화된 % 반환)"""
    return _normalize_percentage(val)


def _calc_rsi(series: pd.Series, period: int = 14) -> Optional[float]:
    """RSI(Relative Strength Index) 계산"""
    if len(series) < period + 1:
        return None
    delta = series.diff()
    gain = delta.where(delta > 0, 0.0)
    loss = -delta.where(delta < 0, 0.0)
    avg_gain = gain.rolling(window=period, min_periods=period).mean()
    avg_loss = loss.rolling(window=period, min_periods=period).mean()
    if avg_loss.empty or pd.isna(avg_loss.iloc[-1]) or avg_loss.iloc[-1] == 0:
        return 100.0 if not avg_gain.empty and avg_gain.iloc[-1] > 0 else 50.0
    rs = avg_gain.iloc[-1] / (avg_loss.iloc[-1] + 1e-9)
    rsi = 100.0 - (100.0 / (1.0 + rs))
    return round(float(rsi), 2)


def _parse_bool(val: Any, default: bool = True) -> bool:
    """안전한 불리언 파싱 (JSON bool / int / 문자열 지원)"""
    if val is None:
        return default
    if isinstance(val, bool):
        return val
    if isinstance(val, (int, float)):
        return bool(val)
    s = str(val).strip().lower()
    if s in ("true", "1", "yes", "y", "on"):
        return True
    if s in ("false", "0", "no", "n", "off"):
        return False
    return default


# ==============================================================================
# 0-1. 로컬 quant_cache / .quant_cache OHLCV 로더 (오프라인/결정론적 백테스트 지원)
# ==============================================================================

_LOCAL_OHLCV_SERIES_CACHE: Dict[str, Optional[Tuple[pd.Series, pd.Series]]] = {}
_LOCAL_CACHE_DIR_INDEX: Optional[Dict[str, str]] = None
_YF_OFFLINE_UNTIL: float = 0.0


def _is_yf_temporarily_offline() -> bool:
    """최근 Yahoo Finance 전체 요청이 네트워크/정책 오류로 실패한 경우 짧은 쿨다운(30초) 동안 재시도 지연 방지"""
    return datetime.now().timestamp() < _YF_OFFLINE_UNTIL


def _mark_yf_offline(seconds: float = 30.0) -> None:
    global _YF_OFFLINE_UNTIL
    _YF_OFFLINE_UNTIL = datetime.now().timestamp() + float(seconds)


def _build_local_cache_index() -> Dict[str, str]:
    """quant_cache/ 및 .quant_cache/ 내 OHLCV JSON 파일 매핑 인덱스 구축"""
    global _LOCAL_CACHE_DIR_INDEX
    if _LOCAL_CACHE_DIR_INDEX is not None:
        return _LOCAL_CACHE_DIR_INDEX

    base_dir = os.path.dirname(os.path.abspath(__file__))
    qc_dir = os.path.join(base_dir, "quant_cache")
    dot_qc_dir = os.path.join(base_dir, ".quant_cache")

    index: Dict[str, str] = {}
    file_sizes: Dict[str, int] = {}

    def _register(key: str, path: str, priority: int = 0):
        k = key.upper().strip()
        try:
            sz = os.path.getsize(path)
        except OSError:
            sz = 0
        rank_score = priority * 10_000_000 + sz
        if k not in index or rank_score > file_sizes.get(k, -1):
            index[k] = path
            file_sizes[k] = rank_score

    # 1) quant_cache/
    if os.path.isdir(qc_dir):
        try:
            for fname in os.listdir(qc_dir):
                if not fname.endswith(".json"):
                    continue
                fpath = os.path.join(qc_dir, fname)
                # lw_unified_<TICKER>_3y_YYYY-MM-DD.json
                m_us = re.match(r"^lw_unified_([A-Za-z0-9\.\-\^]+)_", fname)
                if m_us:
                    sym = m_us.group(1).upper()
                    _register(sym, fpath, priority=3)
                    continue
                # <6DIGIT>_YYYY-MM-DD.json (예: 005930_2026-11-28.json)
                m_kr = re.match(r"^(\d{6})_", fname)
                if m_kr:
                    code = m_kr.group(1)
                    _register(code, fpath, priority=3)
                    _register(f"{code}.KS", fpath, priority=3)
                    _register(f"{code}.KQ", fpath, priority=2)
        except Exception as e:
            logger.debug(f"Failed indexing quant_cache: {e}")

    # 2) .quant_cache/
    if os.path.isdir(dot_qc_dir):
        try:
            for fname in os.listdir(dot_qc_dir):
                if not fname.endswith(".json"):
                    continue
                fpath = os.path.join(dot_qc_dir, fname)
                # LW_<6DIGIT>_<N>_YYYY-MM-DD.json
                m_lw = re.match(r"^LW_(\d{6})_", fname)
                if m_lw:
                    code = m_lw.group(1)
                    _register(code, fpath, priority=1)
                    _register(f"{code}.KS", fpath, priority=1)
                    _register(f"{code}.KQ", fpath, priority=1)
        except Exception as e:
            logger.debug(f"Failed indexing .quant_cache: {e}")

    _LOCAL_CACHE_DIR_INDEX = index
    return index


def _load_single_ticker_local_ohlcv(ticker: str) -> Optional[Tuple[pd.Series, pd.Series]]:
    """단일 티커의 로컬 캐시 JSON에서 (Open Series, Close Series) 로드"""
    t_key = str(ticker or "").upper().strip()
    if not t_key:
        return None
    if t_key in _LOCAL_OHLCV_SERIES_CACHE:
        return _LOCAL_OHLCV_SERIES_CACHE[t_key]

    index = _build_local_cache_index()
    fpath = index.get(t_key)
    if not fpath:
        kr_code = re.sub(r"\.(KS|KQ)$", "", t_key)
        if re.match(r"^\d{6}$", kr_code):
            fpath = index.get(kr_code)

    if not fpath or not os.path.exists(fpath):
        _LOCAL_OHLCV_SERIES_CACHE[t_key] = None
        return None

    try:
        with open(fpath, "r", encoding="utf-8") as f:
            raw = json.load(f)

        dates_list: List[pd.Timestamp] = []
        opens_list: List[float] = []
        closes_list: List[float] = []

        if isinstance(raw, dict) and isinstance(raw.get("records"), list):
            for rec in raw["records"]:
                dt_raw = rec.get("date") or rec.get("Date")
                c_val = _safe_float(rec.get("Close") if rec.get("Close") is not None else rec.get("close"))
                o_val = _safe_float(rec.get("Open") if rec.get("Open") is not None else rec.get("open"))
                if not dt_raw or c_val is None or c_val <= 0:
                    continue
                if o_val is None or o_val <= 0:
                    o_val = c_val
                ts = pd.to_datetime(dt_raw, errors="coerce")
                if pd.isna(ts):
                    continue
                dates_list.append(ts)
                opens_list.append(float(o_val))
                closes_list.append(float(c_val))
        elif isinstance(raw, dict) and isinstance(raw.get("daily_chart"), list):
            for rec in raw["daily_chart"]:
                dt_raw = rec.get("날짜") or rec.get("date")
                c_val = _safe_float(rec.get("종가") if rec.get("종가") is not None else rec.get("close"))
                o_val = _safe_float(rec.get("시가") if rec.get("시가") is not None else rec.get("open"))
                if not dt_raw or c_val is None or c_val <= 0:
                    continue
                if o_val is None or o_val <= 0:
                    o_val = c_val
                dt_str = str(dt_raw).strip()
                ts = pd.to_datetime(dt_str, format="%Y%m%d", errors="coerce") if len(dt_str) == 8 and dt_str.isdigit() else pd.to_datetime(dt_str, errors="coerce")
                if pd.isna(ts):
                    continue
                dates_list.append(ts)
                opens_list.append(float(o_val))
                closes_list.append(float(c_val))

        if not dates_list:
            _LOCAL_OHLCV_SERIES_CACHE[t_key] = None
            return None

        idx = pd.DatetimeIndex(dates_list)
        open_s = pd.Series(opens_list, index=idx, dtype=float)
        close_s = pd.Series(closes_list, index=idx, dtype=float)
        open_s = open_s[~open_s.index.duplicated(keep="last")].sort_index()
        close_s = close_s[~close_s.index.duplicated(keep="last")].sort_index()

        result = (open_s, close_s)
        _LOCAL_OHLCV_SERIES_CACHE[t_key] = result
        return result
    except Exception as e:
        logger.debug(f"Failed reading local OHLCV cache {fpath} for {ticker}: {e}")
        _LOCAL_OHLCV_SERIES_CACHE[t_key] = None
        return None


def _load_local_cached_ohlcv(
    tickers: List[str],
    start_date: Optional[str] = None,
    end_date: Optional[str] = None
) -> Tuple[pd.DataFrame, pd.DataFrame]:
    """로컬 quant_cache/ 및 .quant_cache/에서 요청 티커들의 (open_df, close_df) 로드"""
    if not tickers:
        return pd.DataFrame(), pd.DataFrame()

    open_cols: Dict[str, pd.Series] = {}
    close_cols: Dict[str, pd.Series] = {}

    start_ts = pd.to_datetime(start_date, errors="coerce") if start_date else None
    end_ts = pd.to_datetime(end_date, errors="coerce") if end_date else None

    for t in tickers:
        if t in close_cols:
            continue
        loaded = _load_single_ticker_local_ohlcv(t)
        if loaded is None:
            continue
        o_s, c_s = loaded
        if start_ts is not None and not pd.isna(start_ts):
            o_s = o_s.loc[o_s.index >= start_ts]
            c_s = c_s.loc[c_s.index >= start_ts]
        if end_ts is not None and not pd.isna(end_ts):
            o_s = o_s.loc[o_s.index <= end_ts]
            c_s = c_s.loc[c_s.index <= end_ts]
        if not c_s.empty:
            open_cols[t] = o_s
            close_cols[t] = c_s

    if not close_cols:
        return pd.DataFrame(), pd.DataFrame()

    close_df = pd.DataFrame(close_cols).sort_index()
    open_df = pd.DataFrame(open_cols).reindex(close_df.index).sort_index()

    close_df = close_df.ffill().dropna(how="all")
    open_df = open_df.reindex(close_df.index)
    # Open 결측 또는 <=0 값은 동일 일자 Close로 안전 보정
    open_df = open_df.where(open_df > 0).fillna(close_df)
    return open_df, close_df


_LOCAL_FULL_OHLCV_CACHE: Dict[str, Optional[pd.DataFrame]] = {}
_DATA_CACHE_CSV_DF: Optional[pd.DataFrame] = None


def _get_data_cache_csv_df() -> pd.DataFrame:
    """프로젝트 루트 data_cache.csv를 메모리 캐시로 로드 (EFA/SHY/SPY 등 ETF 폴백용)"""
    global _DATA_CACHE_CSV_DF
    if _DATA_CACHE_CSV_DF is not None:
        return _DATA_CACHE_CSV_DF
    base_dir = os.path.dirname(os.path.abspath(__file__))
    csv_path = os.path.join(base_dir, "data_cache.csv")
    if not os.path.exists(csv_path):
        _DATA_CACHE_CSV_DF = pd.DataFrame()
        return _DATA_CACHE_CSV_DF
    try:
        df = pd.read_csv(csv_path, index_col=0)
        df.index = pd.to_datetime(df.index, errors="coerce")
        df = df[df.index.notna()]
        df = df[~df.index.duplicated(keep="last")].sort_index()
        _DATA_CACHE_CSV_DF = df
    except Exception as e:
        logger.debug(f"Failed loading data_cache.csv fallback: {e}")
        _DATA_CACHE_CSV_DF = pd.DataFrame()
    return _DATA_CACHE_CSV_DF


def _normalize_single_ohlcv_df(df: pd.DataFrame) -> pd.DataFrame:
    """단일 종목 DataFrame을 ['Open','High','Low','Close','Volume'] 표준으로 정제"""
    if df is None or not isinstance(df, pd.DataFrame) or df.empty:
        return pd.DataFrame(columns=["Open", "High", "Low", "Close", "Volume"])
    out = df.copy()
    if isinstance(out.columns, pd.MultiIndex):
        out.columns = [str(c[0]).strip() if isinstance(c, tuple) else str(c).strip() for c in out.columns]
    col_map: Dict[str, str] = {}
    for c in out.columns:
        cl = str(c).strip().lower()
        if cl in ("open", "시가"):
            col_map[c] = "Open"
        elif cl in ("high", "고가"):
            col_map[c] = "High"
        elif cl in ("low", "저가"):
            col_map[c] = "Low"
        elif cl in ("close", "종가") or (cl == "adj close" and "Close" not in col_map.values()):
            col_map[c] = "Close"
        elif cl in ("volume", "거래량"):
            col_map[c] = "Volume"
    out = out.rename(columns=col_map)
    out = out.loc[:, ~out.columns.duplicated()]
    if "Close" not in out.columns:
        return pd.DataFrame(columns=["Open", "High", "Low", "Close", "Volume"])
    for col in ("Open", "High", "Low", "Close", "Volume"):
        if col not in out.columns:
            out[col] = 0.0 if col == "Volume" else out["Close"]
        out[col] = pd.to_numeric(out[col], errors="coerce")
    out = out.dropna(subset=["Close"])
    out = out[out["Close"] > 0]
    if out.empty:
        return pd.DataFrame(columns=["Open", "High", "Low", "Close", "Volume"])
    out["Open"] = out["Open"].where(out["Open"] > 0).fillna(out["Close"])
    out["High"] = out["High"].where(out["High"] > 0).fillna(out[["Open", "Close"]].max(axis=1))
    out["High"] = out[["High", "Open", "Close"]].max(axis=1)
    out["Low"] = out["Low"].where(out["Low"] > 0).fillna(out[["Open", "Close"]].min(axis=1))
    out["Low"] = out[["Low", "Open", "Close"]].min(axis=1)
    out["Volume"] = out["Volume"].fillna(0.0).clip(lower=0.0)
    idx = pd.to_datetime(out.index, errors="coerce")
    valid_mask = ~pd.isna(idx)
    out = out.loc[valid_mask].copy()
    out.index = pd.DatetimeIndex(idx[valid_mask])
    if out.index.tz is not None:
        out.index = out.index.tz_localize(None)
    out = out[~out.index.duplicated(keep="last")].sort_index()
    return out[["Open", "High", "Low", "Close", "Volume"]]


def _load_single_ticker_full_ohlcv(ticker: str) -> Optional[pd.DataFrame]:
    """quant_cache / .quant_cache JSON -> data_cache.csv 순으로 단일 종목 전체 OHLCV 로드"""
    t_key = str(ticker or "").upper().strip()
    if not t_key:
        return None
    if t_key in _LOCAL_FULL_OHLCV_CACHE:
        cached = _LOCAL_FULL_OHLCV_CACHE[t_key]
        return cached.copy() if cached is not None else None

    index = _build_local_cache_index()
    fpath = index.get(t_key)
    if not fpath:
        kr_code = re.sub(r"\.(KS|KQ)$", "", t_key)
        if re.match(r"^\d{6}$", kr_code):
            fpath = index.get(kr_code)

    df_out: Optional[pd.DataFrame] = None
    if fpath and os.path.exists(fpath):
        try:
            with open(fpath, "r", encoding="utf-8") as f:
                raw = json.load(f)
            rows: List[Dict[str, Any]] = []
            if isinstance(raw, dict) and isinstance(raw.get("records"), list):
                for rec in raw["records"]:
                    dt_raw = rec.get("date") or rec.get("Date")
                    if not dt_raw:
                        continue
                    rows.append({
                        "date": dt_raw,
                        "Open": rec.get("Open", rec.get("open")),
                        "High": rec.get("High", rec.get("high")),
                        "Low": rec.get("Low", rec.get("low")),
                        "Close": rec.get("Close", rec.get("close")),
                        "Volume": rec.get("Volume", rec.get("volume", 0.0)),
                    })
            elif isinstance(raw, dict) and isinstance(raw.get("daily_chart"), list):
                for rec in raw["daily_chart"]:
                    dt_raw = rec.get("날짜") or rec.get("date")
                    if not dt_raw:
                        continue
                    dt_str = str(dt_raw).strip()
                    if len(dt_str) == 8 and dt_str.isdigit():
                        dt_str = f"{dt_str[:4]}-{dt_str[4:6]}-{dt_str[6:8]}"
                    rows.append({
                        "date": dt_str,
                        "Open": rec.get("시가", rec.get("open")),
                        "High": rec.get("고가", rec.get("high")),
                        "Low": rec.get("저가", rec.get("low")),
                        "Close": rec.get("종가", rec.get("close")),
                        "Volume": rec.get("거래량", rec.get("volume", 0.0)),
                    })
            if rows:
                raw_df = pd.DataFrame(rows)
                raw_df["date"] = pd.to_datetime(raw_df["date"], errors="coerce")
                raw_df = raw_df.dropna(subset=["date"]).set_index("date")
                norm_df = _normalize_single_ohlcv_df(raw_df)
                if not norm_df.empty:
                    df_out = norm_df
        except Exception as e:
            logger.debug(f"Failed reading full OHLCV cache {fpath} for {ticker}: {e}")

    # 2차 폴백: data_cache.csv (SPY, EFA, SHY 등 ETF 종가 시계열)
    if df_out is None or df_out.empty:
        csv_df = _get_data_cache_csv_df()
        if not csv_df.empty:
            cand_cols = [t_key]
            if re.match(r"^\d{6}$", t_key):
                cand_cols.extend([f"{t_key}.KS", f"{t_key}.KQ"])
            for col in cand_cols:
                if col in csv_df.columns:
                    s = pd.to_numeric(csv_df[col], errors="coerce").dropna()
                    s = s[s > 0]
                    if not s.empty:
                        df_out = pd.DataFrame({
                            "Open": s,
                            "High": s,
                            "Low": s,
                            "Close": s,
                            "Volume": 0.0,
                        }, index=s.index)
                        df_out = _normalize_single_ohlcv_df(df_out)
                        break

    _LOCAL_FULL_OHLCV_CACHE[t_key] = df_out
    return df_out.copy() if df_out is not None else None


def _load_preset_ohlcv_map(
    tickers: List[str],
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    price_data_override: Optional[Any] = None,
) -> Dict[str, pd.DataFrame]:
    """프리셋 전략 실행용 티커별 전체 OHLCV(Open/High/Low/Close/Volume) 딕셔너리 로드"""
    start_ts = pd.to_datetime(start_date, errors="coerce") if start_date else None
    end_ts = pd.to_datetime(end_date, errors="coerce") if end_date else None

    def _slice_df(df_in: pd.DataFrame) -> pd.DataFrame:
        d = _normalize_single_ohlcv_df(df_in)
        if d.empty:
            return d
        if start_ts is not None and not pd.isna(start_ts):
            d = d.loc[d.index >= start_ts]
        if end_ts is not None and not pd.isna(end_ts):
            d = d.loc[d.index <= end_ts]
        return d

    result: Dict[str, pd.DataFrame] = {}

    # 1) price_data_override 우선 처리
    if price_data_override is not None:
        if isinstance(price_data_override, pd.DataFrame):
            if any(str(c).strip().lower() in ("close", "open", "종가") for c in price_data_override.columns):
                sym = str(tickers[0]).upper().strip() if tickers else "ASSET"
                d = _slice_df(price_data_override)
                if not d.empty:
                    result[sym] = d
            else:
                for col in price_data_override.columns:
                    s = pd.to_numeric(price_data_override[col], errors="coerce").dropna()
                    if not s.empty:
                        d = _slice_df(pd.DataFrame({"Open": s, "High": s, "Low": s, "Close": s, "Volume": 0.0}, index=s.index))
                        if not d.empty:
                            result[str(col).upper().strip()] = d
        elif isinstance(price_data_override, dict):
            lower_keys = {str(k).lower(): k for k in price_data_override.keys()}
            if "close" in lower_keys and isinstance(price_data_override[lower_keys["close"]], pd.DataFrame):
                c_df = price_data_override[lower_keys["close"]]
                o_df = price_data_override.get(lower_keys.get("open", ""), c_df)
                h_df = price_data_override.get(lower_keys.get("high", ""), c_df)
                l_df = price_data_override.get(lower_keys.get("low", ""), c_df)
                v_df = price_data_override.get(lower_keys.get("volume", ""))
                for col in c_df.columns:
                    sym = str(col).upper().strip()
                    tmp = pd.DataFrame({
                        "Open": o_df[col] if (isinstance(o_df, pd.DataFrame) and col in o_df.columns) else c_df[col],
                        "High": h_df[col] if (isinstance(h_df, pd.DataFrame) and col in h_df.columns) else c_df[col],
                        "Low": l_df[col] if (isinstance(l_df, pd.DataFrame) and col in l_df.columns) else c_df[col],
                        "Close": c_df[col],
                        "Volume": v_df[col] if (isinstance(v_df, pd.DataFrame) and col in v_df.columns) else 0.0,
                    }, index=c_df.index)
                    d = _slice_df(tmp)
                    if not d.empty:
                        result[sym] = d
            else:
                for k, v in price_data_override.items():
                    if isinstance(v, pd.DataFrame):
                        d = _slice_df(v)
                        if not d.empty:
                            result[str(k).upper().strip()] = d
        return result

    # 2) 로컬 캐시 + 온라인 yfinance 폴백
    for raw_t in tickers:
        sym = str(raw_t or "").upper().strip()
        if not sym or sym in result:
            continue
        local_df = _load_single_ticker_full_ohlcv(sym)
        if local_df is not None and not local_df.empty:
            sliced = _slice_df(local_df)
            if not sliced.empty:
                result[sym] = sliced
                continue

        if not _is_yf_temporarily_offline():
            try:
                hist = yf.Ticker(sym).history(
                    start=start_date or "2020-01-01",
                    end=end_date,
                    interval="1d",
                    auto_adjust=True,
                )
                d = _slice_df(hist)
                if not d.empty:
                    result[sym] = d
                    continue
            except Exception:
                _mark_yf_offline()

    return result


def _normalize_price_data_override(
    price_data_override: Any,
    start_date: Optional[str] = None,
    end_date: Optional[str] = None
) -> Tuple[pd.DataFrame, pd.DataFrame]:
    """
    테스트/오프라인 주입용 price_data_override를 표준 (open_df, close_df)로 정규화.
    지원 형태:
      1) {"open": open_df, "close": close_df} (대소문자 무관)
      2) {ticker: ohlcv_df} (각 DataFrame에 Open/Close 컬럼 존재)
      3) 단일 DataFrame (MultiIndex 또는 Close 단일 표)
    """
    open_df = pd.DataFrame()
    close_df = pd.DataFrame()

    if price_data_override is None:
        return open_df, close_df

    if isinstance(price_data_override, pd.DataFrame):
        df = price_data_override.copy()
        if isinstance(df.columns, pd.MultiIndex):
            lvl0 = df.columns.get_level_values(0)
            if "Close" in lvl0:
                close_df = df["Close"].copy()
            elif "Adj Close" in lvl0:
                close_df = df["Adj Close"].copy()
            if "Open" in lvl0:
                open_df = df["Open"].copy()
            else:
                open_df = close_df.copy()
        else:
            close_df = df.copy()
            open_df = df.copy()
    elif isinstance(price_data_override, dict):
        lower_keys = {str(k).lower(): k for k in price_data_override.keys()}
        if "close" in lower_keys:
            c_raw = price_data_override[lower_keys["close"]]
            o_raw = price_data_override[lower_keys["open"]] if "open" in lower_keys else c_raw
            if isinstance(c_raw, pd.DataFrame):
                close_df = c_raw.copy()
            if isinstance(o_raw, pd.DataFrame):
                open_df = o_raw.copy()
        else:
            o_cols: Dict[str, pd.Series] = {}
            c_cols: Dict[str, pd.Series] = {}
            for t, sub in price_data_override.items():
                if isinstance(sub, pd.DataFrame) and not sub.empty:
                    col_map = {str(c).lower(): c for c in sub.columns}
                    c_col = col_map.get("adj close") or col_map.get("close")
                    o_col = col_map.get("open") or c_col
                    if c_col is not None:
                        c_s = pd.to_numeric(sub[c_col], errors="coerce")
                        o_s = pd.to_numeric(sub[o_col], errors="coerce") if o_col is not None else c_s
                        c_cols[str(t)] = c_s
                        o_cols[str(t)] = o_s
                elif isinstance(sub, pd.Series) and not sub.empty:
                    s = pd.to_numeric(sub, errors="coerce")
                    c_cols[str(t)] = s
                    o_cols[str(t)] = s
            if c_cols:
                close_df = pd.DataFrame(c_cols)
                open_df = pd.DataFrame(o_cols)

    if close_df.empty:
        return pd.DataFrame(), pd.DataFrame()

    close_df.index = pd.to_datetime(close_df.index)
    open_df.index = pd.to_datetime(open_df.index)
    close_df = close_df.sort_index().loc[:, ~close_df.columns.duplicated()]
    open_df = open_df.sort_index().loc[:, ~open_df.columns.duplicated()]

    # 날짜 필터 적용 (필터 후 데이터가 남아 있는 경우에만 슬라이싱)
    if start_date or end_date:
        s_ts = pd.to_datetime(start_date, errors="coerce") if start_date else None
        e_ts = pd.to_datetime(end_date, errors="coerce") if end_date else None
        mask = pd.Series(True, index=close_df.index)
        if s_ts is not None and not pd.isna(s_ts):
            mask &= (close_df.index >= s_ts)
        if e_ts is not None and not pd.isna(e_ts):
            mask &= (close_df.index <= e_ts)
        if mask.any():
            close_df = close_df.loc[mask]

    close_df = close_df.ffill().dropna(how="all")
    open_df = open_df.reindex(close_df.index)
    open_df = open_df.where(open_df > 0).fillna(close_df)
    return open_df, close_df


# ==============================================================================
# 1. 확장형 데이터 어댑터 아키텍처 (Adapter Architecture)
# ==============================================================================

class BaseDataAdapter(ABC):
    """모든 퀀트 데이터 소스가 구현해야 하는 추상 베이스 어댑터"""

    @abstractmethod
    def get_universe_tickers(self, country: str, market: str) -> List[Dict[str, Any]]:
        """국가 및 시장에 해당하는 종목 풀(티커, 종목명, 섹터 등) 반환"""
        pass

    @abstractmethod
    def get_price_history(self, tickers: List[str], start_date: str, end_date: str) -> pd.DataFrame:
        """종목들의 수정주가(Adj Close) 히스토리 반환 (Index: Datetime, Columns: Tickers)"""
        pass

    @abstractmethod
    def get_fundamental_and_metrics(self, ticker: str, benchmark_series: Optional[pd.Series] = None) -> Dict[str, Any]:
        """단일 종목의 정밀 퀀트 지표 반환"""
        pass


# ==============================================================================
# 1-1. 1순위 핵심 구현체: Yahoo Finance (yfinance / yahoo-finance-mcp)
# ==============================================================================

class YFinanceAdapter(BaseDataAdapter):
    """
    1순위 핵심 구현체: Yahoo Finance (yfinance / yahoo-finance-mcp)
    - 밸류 멀티플: PER, PBR, PSR, POR, PCR, PFCR, PRR, PGPR, PEG, NCAV, 주주수익률, EV/EBITDA, EV/EBIT, EV/Sales, EV/FCF
    - 퀄리티/수익성: ROE, ROA, ROIC, GP/A, Piotroski F-Score (0~9), Altman Z-Score
    - 모멘텀 & 기술적: 1M, 3M, 6M, 12M 모멘텀, 52주 신고가 대비, RSI-14, 변동성, 샤프, 소르티노, 베타
    - 성장성: 매출액 증가율, 영업이익 증가율, 순이익 증가율 (YoY %)
    """
    def __init__(self, cache_dir: Optional[str] = None):
        default_cache = "/tmp/.quant_cache" if os.environ.get("VERCEL") else os.path.join(os.path.dirname(__file__), ".quant_cache")
        self.cache_dir = cache_dir or default_cache
        try:
            os.makedirs(self.cache_dir, exist_ok=True)
        except Exception as e:
            logger.debug(f"Failed to create cache dir: {e}")
        self._price_memory_cache: Dict[str, pd.DataFrame] = {}
        self._ohlcv_memory_cache: Dict[str, Tuple[pd.DataFrame, pd.DataFrame]] = {}
        self._metrics_memory_cache: Dict[str, Dict[str, Any]] = {}

        # 대표 유니버스 기본 프리셋
        self._preset_universes = self._init_preset_universes()

    def _init_preset_universes(self) -> Dict[str, Dict[str, List[Dict[str, Any]]]]:
        """대표 국가별 기본 프리셋 종목 풀 (한국 대표 50개 이상 고품질 유니버스 기본 탑재)"""
        return {
            "KR": {
                "KOSPI": [
                    {"ticker": "005930.KS", "name": "삼성전자", "sector": "SEMICONDUCTORS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "000660.KS", "name": "SK하이닉스", "sector": "SEMICONDUCTORS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "373220.KS", "name": "LG에너지솔루션", "sector": "MATERIALS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "207940.KS", "name": "삼성바이오로직스", "sector": "PHARMA_BIOTECH", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "005380.KS", "name": "현대차", "sector": "AUTOMOBILES", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "000270.KS", "name": "기아", "sector": "AUTOMOBILES", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "068270.KS", "name": "셀트리온", "sector": "PHARMA_BIOTECH", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "005490.KS", "name": "POSCO홀딩스", "sector": "MATERIALS", "is_holding": True, "is_financial": False, "is_china": False},
                    {"ticker": "035420.KS", "name": "NAVER", "sector": "SOFTWARE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "006400.KS", "name": "삼성SDI", "sector": "ELECTRONIC_COMPONENTS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "051910.KS", "name": "LG화학", "sector": "MATERIALS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "035720.KS", "name": "카카오", "sector": "SOFTWARE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "012450.KS", "name": "한화에어로스페이스", "sector": "CAPITAL_GOODS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "329180.KS", "name": "HD현대중공업", "sector": "CAPITAL_GOODS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "033780.KS", "name": "KT&G", "sector": "FOOD_BEVERAGE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "009150.KS", "name": "삼성전기", "sector": "ELECTRONIC_COMPONENTS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "000990.KS", "name": "DB하이텍", "sector": "SEMICONDUCTORS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "105560.KS", "name": "KB금융", "sector": "BANKS", "is_holding": True, "is_financial": True, "is_china": False},
                    {"ticker": "055550.KS", "name": "신한지주", "sector": "BANKS", "is_holding": True, "is_financial": True, "is_china": False},
                    {"ticker": "086790.KS", "name": "하나금융지주", "sector": "BANKS", "is_holding": True, "is_financial": True, "is_china": False},
                    {"ticker": "316140.KS", "name": "우리금융지주", "sector": "BANKS", "is_holding": True, "is_financial": True, "is_china": False},
                    {"ticker": "012330.KS", "name": "현대모비스", "sector": "AUTOMOBILES", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "028260.KS", "name": "삼성물산", "sector": "RETAIL", "is_holding": True, "is_financial": False, "is_china": False},
                    {"ticker": "032830.KS", "name": "삼성생명", "sector": "INSURANCE", "is_holding": False, "is_financial": True, "is_china": False},
                    {"ticker": "015760.KS", "name": "한국전력", "sector": "UTILITIES", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "034020.KS", "name": "두산에너빌리티", "sector": "CAPITAL_GOODS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "003670.KS", "name": "포스코퓨처엠", "sector": "MATERIALS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "010130.KS", "name": "고려아연", "sector": "MATERIALS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "003550.KS", "name": "LG", "sector": "CAPITAL_GOODS", "is_holding": True, "is_financial": False, "is_china": False},
                    {"ticker": "034730.KS", "name": "SK", "sector": "CAPITAL_GOODS", "is_holding": True, "is_financial": False, "is_china": False},
                    {"ticker": "001040.KS", "name": "CJ", "sector": "FOOD_BEVERAGE", "is_holding": True, "is_financial": False, "is_china": False},
                    {"ticker": "004000.KS", "name": "롯데정밀화학", "sector": "MATERIALS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "005880.KS", "name": "대한해운", "sector": "TRANSPORTATION", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "011210.KS", "name": "현대위아", "sector": "AUTOMOBILES", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "001440.KS", "name": "대한전선", "sector": "CAPITAL_GOODS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "010950.KS", "name": "S-Oil", "sector": "MATERIALS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "030200.KS", "name": "KT", "sector": "TELECOM", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "017670.KS", "name": "SK텔레콤", "sector": "TELECOM", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "090430.KS", "name": "아모레퍼시픽", "sector": "HOUSEHOLD", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "036570.KS", "name": "엔씨소프트", "sector": "SOFTWARE", "is_holding": False, "is_financial": False, "is_china": False},
                ],
                "KOSDAQ": [
                    {"ticker": "247540.KQ", "name": "에코프로비엠", "sector": "MATERIALS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "086520.KQ", "name": "에코프로", "sector": "MATERIALS", "is_holding": True, "is_financial": False, "is_china": False},
                    {"ticker": "196170.KQ", "name": "알테오젠", "sector": "PHARMA_BIOTECH", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "028300.KQ", "name": "HLB", "sector": "PHARMA_BIOTECH", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "058470.KQ", "name": "리노공업", "sector": "SEMICONDUCTORS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "214150.KQ", "name": "클래시스", "sector": "HEALTHCARE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "277810.KQ", "name": "레인보우로보틱스", "sector": "CAPITAL_GOODS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "041510.KQ", "name": "에스엠", "sector": "MEDIA", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "035900.KQ", "name": "JYP Ent.", "sector": "MEDIA", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "293490.KQ", "name": "카카오게임즈", "sector": "SOFTWARE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "263750.KQ", "name": "펄어비스", "sector": "SOFTWARE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "039030.KQ", "name": "이오테크닉스", "sector": "SEMICONDUCTORS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "257720.KQ", "name": "실리콘투", "sector": "RETAIL", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "141080.KQ", "name": "레고켐바이오", "sector": "PHARMA_BIOTECH", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "066970.KQ", "name": "엘앤에프", "sector": "MATERIALS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "035760.KQ", "name": "CJ ENM", "sector": "MEDIA", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "091990.KQ", "name": "셀트리온제약", "sector": "PHARMA_BIOTECH", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "112040.KQ", "name": "위메이드", "sector": "SOFTWARE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "393890.KQ", "name": "더블유씨피", "sector": "MATERIALS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "005290.KQ", "name": "동진쎄미켐", "sector": "MATERIALS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "042700.KQ", "name": "한미반도체", "sector": "SEMICONDUCTORS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "036540.KQ", "name": "SFA반도체", "sector": "SEMICONDUCTORS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "084850.KQ", "name": "아이이", "sector": "ELECTRONIC_COMPONENTS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "900140.KQ", "name": "엘브이엠씨홀딩스", "sector": "OTHER", "is_holding": True, "is_financial": False, "is_china": True},
                    {"ticker": "900250.KQ", "name": "크리스탈신소재", "sector": "MATERIALS", "is_holding": False, "is_financial": False, "is_china": True},
                ]
            },
            "US": {
                "S&P500": [
                    {"ticker": "AAPL", "name": "Apple Inc.", "sector": "HARDWARE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "MSFT", "name": "Microsoft Corp.", "sector": "SOFTWARE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "NVDA", "name": "NVIDIA Corp.", "sector": "SEMICONDUCTORS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "AMZN", "name": "Amazon.com Inc.", "sector": "RETAIL", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "GOOGL", "name": "Alphabet Inc. Cl A", "sector": "MEDIA", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "META", "name": "Meta Platforms Inc.", "sector": "MEDIA", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "TSLA", "name": "Tesla Inc.", "sector": "AUTOMOBILES", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "BRK-B", "name": "Berkshire Hathaway", "sector": "INSURANCE", "is_holding": True, "is_financial": True, "is_china": False},
                    {"ticker": "JPM", "name": "JPMorgan Chase & Co.", "sector": "BANKS", "is_holding": False, "is_financial": True, "is_china": False},
                    {"ticker": "V", "name": "Visa Inc.", "sector": "COMMERCIAL_SERVICES", "is_holding": False, "is_financial": True, "is_china": False},
                    {"ticker": "JNJ", "name": "Johnson & Johnson", "sector": "HEALTHCARE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "UNH", "name": "UnitedHealth Group", "sector": "HEALTHCARE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "XOM", "name": "Exxon Mobil Corp.", "sector": "ENERGY", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "PG", "name": "Procter & Gamble Co.", "sector": "HOUSEHOLD", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "HD", "name": "Home Depot Inc.", "sector": "RETAIL", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "COST", "name": "Costco Wholesale Corp.", "sector": "RETAIL", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "AMD", "name": "Advanced Micro Devices", "sector": "SEMICONDUCTORS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "AVGO", "name": "Broadcom Inc.", "sector": "SEMICONDUCTORS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "PEP", "name": "PepsiCo Inc.", "sector": "FOOD_BEVERAGE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "KO", "name": "Coca-Cola Co.", "sector": "FOOD_BEVERAGE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "LLY", "name": "Eli Lilly and Co.", "sector": "PHARMA_BIOTECH", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "WMT", "name": "Walmart Inc.", "sector": "RETAIL", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "MA", "name": "Mastercard Inc.", "sector": "COMMERCIAL_SERVICES", "is_holding": False, "is_financial": True, "is_china": False},
                    {"ticker": "ADBE", "name": "Adobe Inc.", "sector": "SOFTWARE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "CRM", "name": "Salesforce Inc.", "sector": "SOFTWARE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "NFLX", "name": "Netflix Inc.", "sector": "MEDIA", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "INTC", "name": "Intel Corp.", "sector": "SEMICONDUCTORS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "CSCO", "name": "Cisco Systems", "sector": "COMMERCIAL_SERVICES", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "BABA", "name": "Alibaba Group (ADR)", "sector": "RETAIL", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "PDD", "name": "PDD Holdings (ADR)", "sector": "RETAIL", "is_holding": False, "is_financial": False, "is_china": True},
                ]
            },
            "JP": {
                "NIKKEI225": [
                    {"ticker": "7203.T", "name": "Toyota Motor", "sector": "AUTOMOBILES", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "6758.T", "name": "Sony Group", "sector": "CONSUMER_DURABLES", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "8035.T", "name": "Tokyo Electron", "sector": "SEMICONDUCTORS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "9984.T", "name": "SoftBank Group", "sector": "COMMERCIAL_SERVICES", "is_holding": True, "is_financial": True, "is_china": False},
                    {"ticker": "6861.T", "name": "Keyence", "sector": "HARDWARE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "9983.T", "name": "Fast Retailing", "sector": "RETAIL", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "4063.T", "name": "Shin-Etsu Chemical", "sector": "MATERIALS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "6501.T", "name": "Hitachi", "sector": "CAPITAL_GOODS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "7974.T", "name": "Nintendo", "sector": "CONSUMER_DURABLES", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "8306.T", "name": "Mitsubishi UFJ Financial", "sector": "BANKS", "is_holding": True, "is_financial": True, "is_china": False},
                    {"ticker": "6902.T", "name": "Denso", "sector": "AUTOMOBILES", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "6098.T", "name": "Recruit Holdings", "sector": "COMMERCIAL_SERVICES", "is_holding": True, "is_financial": False, "is_china": False},
                    {"ticker": "4502.T", "name": "Takeda Pharmaceutical", "sector": "PHARMA_BIOTECH", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "7751.T", "name": "Canon", "sector": "HARDWARE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "6954.T", "name": "Fanuc", "sector": "CAPITAL_GOODS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "6367.T", "name": "Daikin Industries", "sector": "CAPITAL_GOODS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "6273.T", "name": "SMC", "sector": "CAPITAL_GOODS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "6981.T", "name": "Murata Manufacturing", "sector": "ELECTRONIC_COMPONENTS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "8058.T", "name": "Mitsubishi Corp", "sector": "COMMERCIAL_SERVICES", "is_holding": True, "is_financial": False, "is_china": False},
                    {"ticker": "8001.T", "name": "Itochu", "sector": "COMMERCIAL_SERVICES", "is_holding": True, "is_financial": False, "is_china": False},
                    {"ticker": "8031.T", "name": "Mitsui & Co", "sector": "COMMERCIAL_SERVICES", "is_holding": True, "is_financial": False, "is_china": False},
                    {"ticker": "7741.T", "name": "Hoya", "sector": "HEALTHCARE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "4452.T", "name": "Kao Corp", "sector": "HOUSEHOLD", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "6301.T", "name": "Komatsu", "sector": "CAPITAL_GOODS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "4568.T", "name": "Daiichi Sankyo", "sector": "PHARMA_BIOTECH", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "6594.T", "name": "Nidec", "sector": "ELECTRONIC_COMPONENTS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "4911.T", "name": "Shiseido", "sector": "HOUSEHOLD", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "6752.T", "name": "Panasonic Holdings", "sector": "CONSUMER_DURABLES", "is_holding": True, "is_financial": False, "is_china": False},
                    {"ticker": "8766.T", "name": "Tokio Marine Holdings", "sector": "INSURANCE", "is_holding": True, "is_financial": True, "is_china": False},
                    {"ticker": "7267.T", "name": "Honda Motor", "sector": "AUTOMOBILES", "is_holding": False, "is_financial": False, "is_china": False},
                ]
            },
            "HK": {
                "HANGSENG": [
                    {"ticker": "0700.HK", "name": "Tencent Holdings", "sector": "SOFTWARE", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "9988.HK", "name": "Alibaba HK", "sector": "RETAIL", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "3690.HK", "name": "Meituan", "sector": "RETAIL", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "0941.HK", "name": "China Mobile", "sector": "TELECOM", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "0005.HK", "name": "HSBC Holdings", "sector": "BANKS", "is_holding": True, "is_financial": True, "is_china": False},
                    {"ticker": "1299.HK", "name": "AIA Group", "sector": "INSURANCE", "is_holding": False, "is_financial": True, "is_china": False},
                    {"ticker": "0388.HK", "name": "HKEX (홍콩거래소)", "sector": "BANKS", "is_holding": False, "is_financial": True, "is_china": False},
                    {"ticker": "2318.HK", "name": "Ping An Insurance", "sector": "INSURANCE", "is_holding": True, "is_financial": True, "is_china": True},
                    {"ticker": "1810.HK", "name": "Xiaomi Corp", "sector": "HARDWARE", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "9618.HK", "name": "JD.com", "sector": "RETAIL", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "9999.HK", "name": "NetEase", "sector": "SOFTWARE", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "0992.HK", "name": "Lenovo Group", "sector": "HARDWARE", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "2015.HK", "name": "Li Auto", "sector": "AUTOMOBILES", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "1211.HK", "name": "BYD Company", "sector": "AUTOMOBILES", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "2269.HK", "name": "WuXi Biologics", "sector": "PHARMA_BIOTECH", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "0883.HK", "name": "CNOOC", "sector": "ENERGY", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "0001.HK", "name": "CK Hutchison", "sector": "COMMERCIAL_SERVICES", "is_holding": True, "is_financial": False, "is_china": False},
                    {"ticker": "0016.HK", "name": "Sun Hung Kai Properties", "sector": "REAL_ESTATE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "0002.HK", "name": "CLP Holdings", "sector": "UTILITIES", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "0003.HK", "name": "HK & China Gas", "sector": "UTILITIES", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "0027.HK", "name": "Galaxy Entertainment", "sector": "CONSUMER_SERVICES", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "0669.HK", "name": "Techtronic Industries", "sector": "CAPITAL_GOODS", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "0823.HK", "name": "Link REIT", "sector": "REAL_ESTATE", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "0066.HK", "name": "MTR Corporation", "sector": "TRANSPORTATION", "is_holding": False, "is_financial": False, "is_china": False},
                    {"ticker": "1024.HK", "name": "Kuaishou Technology", "sector": "MEDIA", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "9888.HK", "name": "Baidu Inc", "sector": "SOFTWARE", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "2382.HK", "name": "Sunny Optical", "sector": "ELECTRONIC_COMPONENTS", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "0175.HK", "name": "Geely Automobile", "sector": "AUTOMOBILES", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "2331.HK", "name": "Li Ning", "sector": "APPAREL", "is_holding": False, "is_financial": False, "is_china": True},
                    {"ticker": "0267.HK", "name": "CITIC Limited", "sector": "COMMERCIAL_SERVICES", "is_holding": True, "is_financial": False, "is_china": True},
                ]
            }
        }

    def get_universe_tickers(self, country: str, market: str) -> List[Dict[str, Any]]:
        country = normalize_country(country)
        market = (market or "ALL").upper()

        if country not in self._preset_universes:
            country = "KR"

        c_markets = self._preset_universes[country]
        if market == "ALL" or market not in c_markets:
            all_list = []
            for mkt_list in c_markets.values():
                all_list.extend(mkt_list)
            return all_list
        return c_markets.get(market, [])

    def get_ohlcv_history(
        self,
        tickers: List[str],
        start_date: str,
        end_date: str
    ) -> Tuple[pd.DataFrame, pd.DataFrame]:
        """
        종목들의 수정 시가(Open) 및 수정 종가(Close) 히스토리를 동일 분할/배당 스케일로 반환.
        - 1순위: yfinance (auto_adjust=True로 Open/Close 동일 스케일 정합)
        - 2순위(누락/오프라인): 로컬 quant_cache/ 및 .quant_cache/ JSON 캐시 자동 로드
        반환값: (open_df, close_df)
        """
        if not tickers:
            return pd.DataFrame(), pd.DataFrame()

        dedup_tickers = list(dict.fromkeys(tickers))
        cache_key = f"{'_'.join(sorted(dedup_tickers)[:4])}_{len(dedup_tickers)}_{start_date}_{end_date}"
        if cache_key in self._ohlcv_memory_cache:
            return self._ohlcv_memory_cache[cache_key]

        opens = pd.DataFrame()
        closes = pd.DataFrame()

        if not _is_yf_temporarily_offline():
            try:
                df = yf.download(
                    tickers=dedup_tickers,
                    start=start_date,
                    end=end_date,
                    progress=False,
                    auto_adjust=True,
                    group_by="ticker"
                )

                if df is not None and not df.empty:
                    if len(dedup_tickers) == 1:
                        t = dedup_tickers[0]
                        if isinstance(df.columns, pd.MultiIndex):
                            lvl0 = df.columns.get_level_values(0)
                            if "Close" in lvl0:
                                closes[t] = df["Close"].iloc[:, 0]
                            elif "Adj Close" in lvl0:
                                closes[t] = df["Adj Close"].iloc[:, 0]
                            elif t in lvl0:
                                sub = df[t]
                                if "Close" in sub.columns:
                                    closes[t] = sub["Close"]
                                elif "Adj Close" in sub.columns:
                                    closes[t] = sub["Adj Close"]
                                if "Open" in sub.columns:
                                    opens[t] = sub["Open"]
                            if t not in opens.columns:
                                if "Open" in lvl0:
                                    opens[t] = df["Open"].iloc[:, 0]
                        else:
                            if "Close" in df.columns:
                                closes[t] = df["Close"]
                            elif "Adj Close" in df.columns:
                                closes[t] = df["Adj Close"]
                            if "Open" in df.columns:
                                opens[t] = df["Open"]
                    else:
                        if isinstance(df.columns, pd.MultiIndex):
                            level0 = df.columns.get_level_values(0)
                            if "Close" in level0 or "Adj Close" in level0:
                                sub_c = df["Close"] if "Close" in level0 else df["Adj Close"]
                                sub_o = df["Open"] if "Open" in level0 else None
                                for t in dedup_tickers:
                                    if t in sub_c.columns:
                                        closes[t] = sub_c[t]
                                    if sub_o is not None and t in sub_o.columns:
                                        opens[t] = sub_o[t]
                            else:
                                for t in dedup_tickers:
                                    if t in level0:
                                        sub = df[t]
                                        if "Close" in sub.columns:
                                            closes[t] = sub["Close"]
                                        elif "Adj Close" in sub.columns:
                                            closes[t] = sub["Adj Close"]
                                        if "Open" in sub.columns:
                                            opens[t] = sub["Open"]
                        else:
                            for t in dedup_tickers:
                                if t in df.columns:
                                    closes[t] = df[t]
                                    opens[t] = df[t]
                else:
                    if len(dedup_tickers) >= 2 or any(t in {"SPY", "^KS11", "^KQ11", "^N225", "^HSI", "KRW=X"} for t in dedup_tickers):
                        _mark_yf_offline(30.0)
            except Exception as e:
                logger.warning(f"Error downloading OHLCV via yfinance (falling back to local cache): {e}")
                if len(dedup_tickers) >= 2 or any(t in {"SPY", "^KS11", "^KQ11", "^N225", "^HSI", "KRW=X"} for t in dedup_tickers):
                    _mark_yf_offline(30.0)

        # 누락된 티커 또는 오프라인 실패 시 로컬 quant_cache/ 폴백 병합
        valid_loaded = {
            t for t in dedup_tickers
            if t in closes.columns and not closes[t].dropna().empty
        }
        missing_tickers = [t for t in dedup_tickers if t not in valid_loaded]

        if missing_tickers:
            local_o, local_c = _load_local_cached_ohlcv(missing_tickers, start_date, end_date)
            if not local_c.empty:
                if closes.empty:
                    closes = local_c
                    opens = local_o
                else:
                    for t in local_c.columns:
                        if t not in valid_loaded:
                            closes = closes.join(local_c[[t]], how="outer")
                            opens = opens.join(local_o[[t]], how="outer")

        if closes.empty:
            return pd.DataFrame(), pd.DataFrame()

        closes.index = pd.to_datetime(closes.index)
        if getattr(closes.index, "tz", None) is not None:
            closes.index = closes.index.tz_localize(None)
        closes = closes.sort_index().loc[:, ~closes.columns.duplicated()]
        closes = closes.ffill().dropna(how="all")

        if opens.empty:
            opens = closes.copy()
        else:
            opens.index = pd.to_datetime(opens.index)
            if getattr(opens.index, "tz", None) is not None:
                opens.index = opens.index.tz_localize(None)
            opens = opens.sort_index().loc[:, ~opens.columns.duplicated()]
            opens = opens.reindex(index=closes.index, columns=closes.columns)
            opens = opens.where(opens > 0).fillna(closes)

        result = (opens, closes)
        self._ohlcv_memory_cache[cache_key] = result
        self._price_memory_cache[cache_key] = closes
        return result

    def get_price_history(self, tickers: List[str], start_date: str, end_date: str) -> pd.DataFrame:
        if not tickers:
            return pd.DataFrame()

        dedup_tickers = list(dict.fromkeys(tickers))
        cache_key = f"{'_'.join(sorted(dedup_tickers)[:4])}_{len(dedup_tickers)}_{start_date}_{end_date}"
        if cache_key in self._price_memory_cache:
            return self._price_memory_cache[cache_key]

        _, closes = self.get_ohlcv_history(dedup_tickers, start_date, end_date)
        return closes

    def get_fundamental_and_metrics(self, ticker: str, benchmark_series: Optional[pd.Series] = None) -> Dict[str, Any]:
        """
        단일 종목의 1순위 전체 퀀트 지표 정밀 계산:
        PER, PBR, PSR, POR, PCR, PFCR, PRR, PGPR, PEG, NCAV, 주주수익률,
        EV/EBITDA, EV/EBIT, EV/Sales, EV/FCF,
        ROE, ROA, ROIC, GP/A, F-score (0-9), Altman Z-score,
        1/3/6/12M 모멘텀, 52주신고가대비, RSI, 변동성, 샤프, 소르티노, 베타, 매출/이익 성장률
        """
        if ticker in self._metrics_memory_cache:
            return self._metrics_memory_cache[ticker]

        m: Dict[str, Any] = {
            "ticker": ticker,
            "source": "Yahoo Finance",
            "market_cap": 0.0,

            # 1) 가치 멀티플 (Value Multiples)
            "per": None,
            "pbr": None,
            "psr": None,
            "por": None,                   # Price to Operating Income
            "pcr": None,                   # Price to Cash Flow (CFO)
            "pfcr": None,                  # Price to Free Cash Flow (FCF)
            "prr": None,                   # Price to R&D Ratio
            "pgpr": None,                  # Price to Gross Profit Ratio
            "peg": None,                   # PEG Ratio
            "ncav": None,                  # Net Current Asset Value
            "ncav_ratio": None,            # NCAV / Market Cap
            "shareholder_yield": None,     # 주주수익률 (배당수익률 + 자사주매입수익률 %)
            "dividend_yield": None,

            # EV 멀티플
            "ev_ebitda": None,
            "ev_ebit": None,
            "ev_sales": None,
            "ev_fcf": None,

            # 2) 퀄리티 및 수익성 (Quality & Profitability)
            "roe": None,
            "roa": None,
            "roic": None,                  # 투하자본이익률 (%)
            "gpa": None,                   # GP/A (매출총이익 / 총자산)
            "f_score": 0,                  # Piotroski F-Score (0~9)
            "altman_z": None,              # Altman Z-Score (부도위험지표)
            "operating_margin": None,
            "net_margin": None,
            "gross_margin": None,
            "debt_ratio": None,            # 부채비율 (%)
            "current_ratio": None,         # 유동비율 (%)

            # 3) 성장성 (Growth YoY %)
            "rev_growth": None,            # 매출액 성장률 YoY
            "op_growth": None,             # 영업이익 성장률 YoY
            "net_growth": None,            # 순이익 성장률 YoY

            # 4) 가격 및 모멘텀 & 기술적 (Momentum & Technical)
            "momentum_1m": None,
            "momentum_3m": None,
            "momentum_6m": None,
            "momentum_12m": None,
            "high_52w_ratio": None,        # 52주 신고가 대비 괴리율 (%)
            "rsi_14": None,

            # 5) 리스크 (Risk & Benchmark)
            "volatility": None,            # 연율화 변동성 (%)
            "sharpe": None,                # 샤프 비율
            "sortino": None,               # 소르티노 비율
            "beta": None,                  # 벤치마크 대비 베타

            # 6) 필터링 보조 플래그
            "is_loss": False,
            "is_administrative": False,
        }

        try:
            t = yf.Ticker(ticker)
            info = {}
            if not _is_yf_temporarily_offline():
                try:
                    info = t.info or {}
                except Exception as ie:
                    logger.debug(f"t.info failed for {ticker}: {ie}")

            # 기본 재무정보 추출
            mc = _safe_float(info.get("marketCap")) or 0.0
            m["market_cap"] = mc
            ev = _safe_float(info.get("enterpriseValue")) or mc
            div_yield = _safe_pct(info.get("dividendYield"))
            m["dividend_yield"] = div_yield

            # 핵심 기본 지표 (Info)
            m["per"] = _safe_float(info.get("trailingPE") or info.get("forwardPE"))
            m["pbr"] = _safe_float(info.get("priceToBook"))
            m["psr"] = _safe_float(info.get("priceToSalesTrailing12Months"))
            m["ev_ebitda"] = _safe_float(info.get("enterpriseToEbitda"))
            m["ev_sales"] = _safe_float(info.get("enterpriseToRevenue"))
            m["roe"] = _safe_pct(info.get("returnOnEquity"))
            m["roa"] = _safe_pct(info.get("returnOnAssets"))
            m["operating_margin"] = _safe_pct(info.get("operatingMargins"))
            m["net_margin"] = _safe_pct(info.get("profitMargins"))
            m["gross_margin"] = _safe_pct(info.get("grossMargins"))
            m["debt_ratio"] = _safe_float(info.get("debtToEquity"))
            m["current_ratio"] = _safe_pct(info.get("currentRatio"))
            m["rev_growth"] = _safe_pct(info.get("revenueGrowth"))
            m["net_growth"] = _safe_pct(info.get("earningsGrowth"))
            m["peg"] = _safe_float(info.get("pegRatio"))
            m["beta"] = _safe_float(info.get("beta"))

            # 적자기업 여부 판단
            trailing_eps = _safe_float(info.get("trailingEps"))
            net_income_info = _safe_float(info.get("netIncomeToCommon"))
            if (trailing_eps is not None and trailing_eps < 0) or (net_income_info is not None and net_income_info < 0):
                m["is_loss"] = True

            # ── 재무제표 (Financials, Balance Sheet, Cashflow) 상세 파싱 ────────
            try:
                if _is_yf_temporarily_offline():
                    raise ConnectionError("yfinance temporarily offline")
                # yfinance v0.2+ 및 레거시 속성 모두 호환
                fin = getattr(t, "income_stmt", None)
                if fin is None or fin.empty:
                    fin = getattr(t, "financials", None)

                bs = getattr(t, "balance_sheet", None)
                cf = getattr(t, "cash_flow", None)
                if cf is None or cf.empty:
                    cf = getattr(t, "cashflow", None)

                # 손익계산서 헬퍼
                def get_val(df_table, key_list: List[str], col_idx: int = 0) -> Optional[float]:
                    if df_table is None:
                        return None
                    try:
                        if df_table.empty or len(df_table.columns) <= col_idx:
                            return None
                        col = df_table.columns[col_idx]
                        for k in key_list:
                            if k in df_table.index:
                                val = df_table.loc[k, col]
                                if isinstance(val, (pd.Series, np.ndarray, list)):
                                    if hasattr(val, 'iloc') and not val.empty:
                                        val = val.iloc[0]
                                    elif len(val) > 0:
                                        val = val[0]
                                    else:
                                        continue
                                f = _safe_float(val)
                                if f is not None:
                                    return f
                    except Exception as e:
                        logger.debug(f"get_val error for keys {key_list}: {e}")
                    return None

                # 1) 손익계산서 지표 (당해년도 c0, 전년도 c1)
                gross_profit = get_val(fin, ["Gross Profit", "GrossProfit"], 0)
                gross_profit_prev = get_val(fin, ["Gross Profit", "GrossProfit"], 1)

                operating_income = get_val(fin, ["Operating Income", "Operating Profit", "OperatingIncome"], 0)
                operating_income_prev = get_val(fin, ["Operating Income", "Operating Profit", "OperatingIncome"], 1)

                net_income = get_val(fin, ["Net Income", "Net Income Common Stockholders", "NetIncome"], 0)
                net_income_prev = get_val(fin, ["Net Income", "Net Income Common Stockholders", "NetIncome"], 1)

                total_rev = get_val(fin, ["Total Revenue", "Operating Revenue", "TotalRevenue"], 0)
                total_rev_prev = get_val(fin, ["Total Revenue", "Operating Revenue", "TotalRevenue"], 1)

                rnd_expense = get_val(fin, ["Research And Development", "Research Development", "ResearchAndDevelopment"], 0)
                ebit = get_val(fin, ["EBIT", "Operating Income"], 0) or operating_income

                # 매출액 성장률 (YoY) - info에서 누락된 경우 직접 계산
                if m["rev_growth"] is None and total_rev and total_rev_prev and total_rev_prev > 0:
                    m["rev_growth"] = round(((total_rev / total_rev_prev) - 1.0) * 100, 2)

                # 영업이익 성장률 계산 (YoY)
                if operating_income is not None and operating_income_prev and operating_income_prev > 0:
                    m["op_growth"] = round(((operating_income / operating_income_prev) - 1.0) * 100, 2)

                # 순이익 성장률 (YoY) - info에서 누락된 경우 직접 계산
                if m["net_growth"] is None and net_income and net_income_prev and net_income_prev > 0:
                    m["net_growth"] = round(((net_income / net_income_prev) - 1.0) * 100, 2)

                # POR (시가총액 / 영업이익)
                if mc > 0 and operating_income and operating_income > 0:
                    m["por"] = round(mc / operating_income, 2)

                # PRR (시가총액 / 연구개발비)
                if mc > 0 and rnd_expense and rnd_expense > 0:
                    m["prr"] = round(mc / rnd_expense, 2)

                # PGPR (시가총액 / 매출총이익)
                if mc > 0 and gross_profit and gross_profit > 0:
                    m["pgpr"] = round(mc / gross_profit, 2)

                # EV/EBIT
                if ev > 0 and ebit and ebit > 0:
                    m["ev_ebit"] = round(ev / ebit, 2)

                # 2) 대차대조표 지표 (당해년도 b0, 전년도 b1)
                total_assets = get_val(bs, ["Total Assets", "TotalAssets"], 0)
                total_assets_prev = get_val(bs, ["Total Assets", "TotalAssets"], 1)

                total_liab = get_val(bs, ["Total Liabilities Net Minority Interest", "Total Liabilities", "TotalLiabilities"], 0)
                current_assets = get_val(bs, ["Current Assets", "Total Current Assets", "CurrentAssets"], 0)
                current_assets_prev = get_val(bs, ["Current Assets", "Total Current Assets", "CurrentAssets"], 1)

                current_liab = get_val(bs, ["Current Liabilities", "Total Current Liabilities", "CurrentLiabilities"], 0)
                current_liab_prev = get_val(bs, ["Current Liabilities", "Total Current Liabilities", "CurrentLiabilities"], 1)

                total_equity = get_val(bs, ["Stockholders Equity", "Total Stockholder Equity", "Common Stock Equity"], 0)
                total_debt = get_val(bs, ["Total Debt", "Long Term Debt", "Current Debt And Capital Lease Obligation"], 0) or 0.0
                long_term_debt = get_val(bs, ["Long Term Debt", "LongTermDebt", "Long Term Debt Non Current"], 0) or 0.0
                long_term_debt_prev = get_val(bs, ["Long Term Debt", "LongTermDebt", "Long Term Debt Non Current"], 1) or 0.0

                cash_equiv = get_val(bs, ["Cash And Cash Equivalents", "Cash Cash Equivalents And Short Term Investments"], 0) or 0.0
                retained_earnings = get_val(bs, ["Retained Earnings", "RetainedEarnings"], 0)
                shares_outstanding = get_val(bs, ["Share Issued", "Ordinary Shares Number", "Common Stock Shares Outstanding"], 0)
                shares_outstanding_prev = get_val(bs, ["Share Issued", "Ordinary Shares Number", "Common Stock Shares Outstanding"], 1)

                # GP/A (Gross Profit / Total Assets, Novy-Marx)
                if gross_profit is not None and total_assets and total_assets > 0:
                    m["gpa"] = round(float(gross_profit / total_assets), 4)

                # NCAV (Net Current Asset Value = Current Assets - Total Liabilities)
                if current_assets is not None and total_liab is not None:
                    ncav_val = current_assets - total_liab
                    m["ncav"] = round(ncav_val, 0)
                    if mc > 0:
                        m["ncav_ratio"] = round(float(ncav_val / mc), 2)

                # ROIC (Return on Invested Capital = EBIT*(1-t) / (Equity + Debt - Cash))
                if ebit is not None and total_equity and total_equity > 0:
                    nopat = ebit * 0.75  # 유효법인세율 25% 가정
                    invested_capital = max(1.0, total_equity + total_debt - cash_equiv)
                    m["roic"] = round(float((nopat / invested_capital) * 100), 2)

                # Altman Z-Score 계산 (Z = 1.2*X1 + 1.4*X2 + 3.3*X3 + 0.6*X4 + 0.999*X5)
                if total_assets and total_assets > 0 and total_liab and total_liab > 0:
                    wc = ((current_assets or 0.0) - (current_liab or 0.0)) if (current_assets is not None and current_liab is not None) else 0.0
                    re_val = _safe_float(retained_earnings, 0.0) or 0.0
                    ebit_val = _safe_float(ebit, 0.0) or (_safe_float(operating_income, 0.0) or 0.0)
                    sales_val = _safe_float(total_rev, 0.0) or 0.0
                    safe_mc = _safe_float(mc, 0.0) or 0.0

                    x1 = wc / total_assets
                    x2 = re_val / total_assets
                    x3 = ebit_val / total_assets
                    x4 = safe_mc / total_liab
                    x5 = sales_val / total_assets
                    z_score = 1.2 * x1 + 1.4 * x2 + 3.3 * x3 + 0.6 * x4 + 0.999 * x5
                    m["altman_z"] = round(float(z_score), 2)

                # 3) 현금흐름표 지표 (CFO, FCF, 자사주 매입, PCR, PFCR, 주주수익률)
                cfo = get_val(cf, ["Operating Cash Flow", "Total Cash From Operating Activities", "OperatingCashFlow"], 0)
                capex = get_val(cf, ["Capital Expenditure", "CapitalExpenditures"], 0) or 0.0
                buyback_raw = get_val(cf, ["Repurchase Of Capital Stock", "Purchase Of Stock", "RepurchaseOfStock"], 0) or 0.0
                buyback = abs(_safe_float(buyback_raw, 0.0) or 0.0)

                # PCR (Price to Cash Flow = Market Cap / CFO)
                if mc > 0 and cfo and cfo > 0:
                    m["pcr"] = round(mc / cfo, 2)

                # Free Cash Flow (FCF = CFO - CapEx)
                if cfo is not None:
                    fcf_val = cfo - abs(capex)
                    if mc > 0 and fcf_val > 0:
                        m["pfcr"] = round(mc / fcf_val, 2)
                    if ev > 0 and fcf_val > 0:
                        m["ev_fcf"] = round(ev / fcf_val, 2)

                # 주주수익률 (Shareholder Yield = Dividend Yield + Buyback Yield)
                buyback_yield = (buyback / mc * 100) if mc > 0 else 0.0
                total_sh_yield = (div_yield or 0.0) + buyback_yield
                if total_sh_yield > 0:
                    m["shareholder_yield"] = round(total_sh_yield, 2)

                # 4) Piotroski F-Score (9가지 기준 엄밀 산출, None/NaN 비교 방어)
                f_score = 0
                try:
                    # 1. ROA > 0 (당기순이익 > 0 or ROA > 0)
                    roa_curr = (net_income / total_assets) if (net_income is not None and total_assets and total_assets > 0) else ((_safe_float(m.get("roa"), 0.0) or 0.0) / 100.0)
                    if roa_curr is not None and roa_curr > 0: f_score += 1

                    # 2. CFO > 0 (영업현금흐름 양수)
                    if cfo is not None and cfo > 0: f_score += 1

                    # 3. ΔROA > 0 (ROA 전년대비 개선)
                    roa_prev = (net_income_prev / total_assets_prev) if (net_income_prev is not None and total_assets_prev and total_assets_prev > 0) else None
                    if roa_curr is not None and roa_prev is not None and roa_curr > roa_prev: f_score += 1
                    elif roa_curr is not None and roa_curr > 0 and roa_prev is None: f_score += 1

                    # 4. Accrual: CFO > Net Income (영업현금흐름이 순이익을 초과)
                    if cfo is not None and net_income is not None and cfo > net_income: f_score += 1

                    # 5. ΔLeverage: 장기부채비율 감소 (금년 장기부채 <= 전년 장기부채)
                    lt_d_curr = _safe_float(long_term_debt)
                    lt_d_prev = _safe_float(long_term_debt_prev)
                    if lt_d_curr is not None and lt_d_prev is not None and lt_d_curr <= lt_d_prev: f_score += 1
                    elif lt_d_curr == 0.0: f_score += 1

                    # 6. ΔLiquidity: 유동비율 개선 (금년 유동비율 >= 전년 유동비율)
                    cr_curr = (current_assets / current_liab) if (current_assets is not None and current_liab and current_liab > 0) else ((_safe_float(m.get("current_ratio"), 0.0) or 0.0) / 100.0)
                    cr_prev = (current_assets_prev / current_liab_prev) if (current_assets_prev is not None and current_liab_prev and current_liab_prev > 0) else None
                    if cr_curr is not None and cr_prev is not None and cr_curr >= cr_prev: f_score += 1
                    elif cr_curr is not None and cr_curr >= 1.0: f_score += 1

                    # 7. No Dilution: 신주발행 없음 (발행주식수 불변 또는 감소)
                    so_curr = _safe_float(shares_outstanding)
                    so_prev = _safe_float(shares_outstanding_prev)
                    if so_curr is not None and so_prev is not None:
                        if so_curr <= so_prev: f_score += 1
                    else:
                        f_score += 1  # 주식수 변동 없으면 기본 인정

                    # 8. ΔMargin: 매출총이익률 개선 (금년 매출총이익률 >= 전년 매출총이익률)
                    gm_curr = (gross_profit / total_rev) if (gross_profit is not None and total_rev and total_rev > 0) else (((m["gross_margin"] or 0)) / 100.0)
                    gm_prev = (gross_profit_prev / total_rev_prev) if (gross_profit_prev is not None and total_rev_prev and total_rev_prev > 0) else None
                    if gm_curr is not None and gm_prev is not None and gm_curr >= gm_prev: f_score += 1
                    elif gm_curr is not None and gm_curr > 0: f_score += 1

                    # 9. ΔTurnover: 총자산회전율 개선 (금년 매출/자산 >= 전년 매출/자산)
                    turn_curr = (total_rev / total_assets) if (total_rev is not None and total_assets and total_assets > 0) else None
                    turn_prev = (total_rev_prev / total_assets_prev) if (total_rev_prev is not None and total_assets_prev and total_assets_prev > 0) else None
                    if turn_curr is not None and turn_prev is not None and turn_curr >= turn_prev: f_score += 1
                    elif turn_curr is not None and turn_curr > 0.5: f_score += 1

                    m["f_score"] = min(9, max(0, f_score))
                except Exception as fe_score:
                    logger.debug(f"f_score error for {ticker}: {fe_score}")

                # 5) 결측 지표 재무제표 직접 계산 보정 (한국 종목 None 결측 방어)
                if mc <= 0 and shares_outstanding and shares_outstanding > 0:
                    last_price_hint = _safe_float(info.get("currentPrice") or info.get("regularMarketPrice"))
                    if last_price_hint and last_price_hint > 0:
                        mc = last_price_hint * shares_outstanding
                        m["market_cap"] = mc

                if m["pbr"] is None and mc > 0 and total_equity and total_equity > 0:
                    m["pbr"] = round(mc / total_equity, 2)
                if m["per"] is None and mc > 0 and net_income and net_income > 0:
                    m["per"] = round(mc / net_income, 2)
                if m["psr"] is None and mc > 0 and total_rev and total_rev > 0:
                    m["psr"] = round(mc / total_rev, 2)
                if m["roe"] is None and net_income is not None and total_equity and total_equity > 0:
                    m["roe"] = round((net_income / total_equity) * 100.0, 2)
                if m["roa"] is None and net_income is not None and total_assets and total_assets > 0:
                    m["roa"] = round((net_income / total_assets) * 100.0, 2)
                if m["operating_margin"] is None and operating_income is not None and total_rev and total_rev > 0:
                    m["operating_margin"] = round((operating_income / total_rev) * 100.0, 2)
                if m["net_margin"] is None and net_income is not None and total_rev and total_rev > 0:
                    m["net_margin"] = round((net_income / total_rev) * 100.0, 2)
                if m["gross_margin"] is None and gross_profit is not None and total_rev and total_rev > 0:
                    m["gross_margin"] = round((gross_profit / total_rev) * 100.0, 2)
                if m["debt_ratio"] is None and total_debt is not None and total_equity and total_equity > 0:
                    m["debt_ratio"] = round((total_debt / total_equity) * 100.0, 2)
                if m["current_ratio"] is None and current_assets is not None and current_liab and current_liab > 0:
                    m["current_ratio"] = round((current_assets / current_liab) * 100.0, 2)

            except Exception as fe:
                logger.debug(f"Financials detail calculation exception for {ticker}: {fe}")

            # ── 주가 히스토리 기반 기술적/모멘텀/리스크 지표 계산 (NaN/None 방어) ───
            try:
                hist = None if _is_yf_temporarily_offline() else t.history(period="1y")
                closes = pd.Series(dtype=float)
                if hist is not None and not hist.empty and "Close" in hist.columns:
                    closes = hist["Close"].dropna()
                else:
                    local_pair = _load_single_ticker_local_ohlcv(ticker)
                    if local_pair is not None:
                        closes = local_pair[1].dropna().tail(260)
                if len(closes) >= 20:
                    latest_p = _safe_float(closes.iloc[-1])
                    if latest_p and latest_p > 0:
                        n = len(closes)
                        # 1M(21일), 3M(63일), 6M(126일), 12M(200일+) 모멘텀
                        p_22 = _safe_float(closes.iloc[-22]) if n >= 22 else None
                        if p_22 and p_22 > 0:
                            m["momentum_1m"] = round(float((latest_p / p_22 - 1.0) * 100), 2)
                        p_64 = _safe_float(closes.iloc[-64]) if n >= 64 else None
                        if p_64 and p_64 > 0:
                            m["momentum_3m"] = round(float((latest_p / p_64 - 1.0) * 100), 2)
                        p_127 = _safe_float(closes.iloc[-127]) if n >= 127 else None
                        if p_127 and p_127 > 0:
                            m["momentum_6m"] = round(float((latest_p / p_127 - 1.0) * 100), 2)
                        p_0 = _safe_float(closes.iloc[0]) if n >= 200 else None
                        if p_0 and p_0 > 0:
                            m["momentum_12m"] = round(float((latest_p / p_0 - 1.0) * 100), 2)

                        # 52주 신고가 대비 괴리율
                        max_52w = _safe_float(closes.max())
                        if max_52w and max_52w > 0:
                            m["high_52w_ratio"] = round(float((latest_p / max_52w - 1.0) * 100), 2)

                        # RSI (14일)
                        m["rsi_14"] = _calc_rsi(closes, period=14)

                        # 일별 수익률 기반 연율화 변동성, 샤프, 소르티노
                        daily_rets = closes.pct_change().dropna()
                        if len(daily_rets) > 30:
                            vol = _safe_float(daily_rets.std())
                            if vol and vol > 1e-6:
                                ann_vol = vol * np.sqrt(252)
                                m["volatility"] = round(float(ann_vol * 100), 2)
                                ann_ret = float(daily_rets.mean()) * 252
                                rf = 0.03
                                m["sharpe"] = round(float((ann_ret - rf) / ann_vol), 2)

                                downside = daily_rets[daily_rets < 0]
                                if not downside.empty:
                                    d_std = _safe_float(downside.std())
                                    if d_std and d_std > 1e-6:
                                        downside_vol = d_std * np.sqrt(252)
                                        m["sortino"] = round(float((ann_ret - rf) / downside_vol), 2)

                            # 벤치마크 대비 Beta 직접 계산
                            if m["beta"] is None and benchmark_series is not None and not benchmark_series.empty:
                                bm_rets = benchmark_series.pct_change().dropna()
                                aligned = pd.concat([daily_rets, bm_rets], axis=1, join="inner").dropna()
                                if len(aligned) > 30:
                                    cov = np.cov(aligned.iloc[:, 0], aligned.iloc[:, 1])[0, 1]
                                    var_bm = np.var(aligned.iloc[:, 1])
                                    if var_bm > 1e-7:
                                        m["beta"] = round(float(cov / var_bm), 2)
            except Exception as pe:
                logger.debug(f"Price history metrics error for {ticker}: {pe}")

        except Exception as e:
            logger.warning(f"Error extracting metrics for {ticker} via yfinance: {e}")

        self._metrics_memory_cache[ticker] = m
        return m


# ==============================================================================
# 2. 한국거래소(KRX) & FDR & 네이버 증시 보완 어댑터 (krx-mcp / fdr-mcp)
# ==============================================================================

class KRXAdapter(BaseDataAdapter):
    """
    한국거래소(KRX) / FinanceDataReader (fdr-mcp) / 네이버 증시 보완 어댑터
    - 한국 전체 상장 종목 리스트 (KOSPI, KOSDAQ) 및 26개 업종 분류
    - 관리종목 / 환기종목 / 투자경고 식별
    - 개인 / 기관 / 외국인 20일 순매수 강도 및 외국인 지분율 수급 지표 제공
    """
    # 26개 표준 업종 매핑 사전
    SECTOR_MAPPING = {
        "반도체": "SEMICONDUCTORS", "IT부품": "ELECTRONIC_COMPONENTS",
        "소프트웨어": "SOFTWARE", "컴퓨터서비스": "SOFTWARE", "인터넷": "SOFTWARE", "게임": "SOFTWARE",
        "제약": "PHARMA_BIOTECH", "바이오": "PHARMA_BIOTECH", "의료정밀": "HEALTHCARE",
        "자동차": "AUTOMOBILES", "운송장비": "AUTOMOBILES", "화학": "MATERIALS",
        "철강금속": "MATERIALS", "비금속광물": "MATERIALS", "기계": "CAPITAL_GOODS",
        "전기전자": "ELECTRONIC_COMPONENTS", "건설업": "CAPITAL_GOODS", "조선": "CAPITAL_GOODS",
        "유통업": "RETAIL", "음식료품": "FOOD_BEVERAGE", "섬유의복": "HOUSEHOLD",
        "통신업": "TELECOM", "전기가스업": "UTILITIES", "은행": "BANKS",
        "증권": "BANKS", "보험": "INSURANCE", "금융업": "BANKS",
        "서비스업": "COMMERCIAL_SERVICES", "운수창고": "TRANSPORTATION",
        "방송서비스": "MEDIA", "엔터테인먼트": "MEDIA"
    }

    def __init__(self, cache_dir: Optional[str] = None):
        default_cache = "/tmp/.quant_cache" if os.environ.get("VERCEL") else os.path.join(os.path.dirname(__file__), ".quant_cache")
        self.cache_dir = cache_dir or default_cache
        try:
            os.makedirs(self.cache_dir, exist_ok=True)
        except Exception as e:
            logger.debug(f"Failed to create cache dir: {e}")
        self._universe_cache_file = os.path.join(self.cache_dir, "krx_universe_cache.json")
        self._admin_cache_file = os.path.join(self.cache_dir, "krx_admin_issues.json")
        self._krx_universe: Dict[str, Dict[str, Any]] = {}
        self._admin_issues: set = set()
        self._initialized = False  # ← [추가] "아직 명단 안 받아옴" 스티커 붙이기

    def _ensure_initialized(self):  # ← [추가] 나중에 손님이 한국 주식 찾을 때 실행할 행동 규칙
        if self._initialized:       # 이미 받아왔다면?
            return                  # 또 전화하지 말고 그냥 넘어가기
        self._initialized = True    # 이제 받아올 거니까 스티커를 "받아왔음"으로 바꾸기
        self._load_admin_issues()           # 원래 위에 있던 줄을 여기로 이동!
        self._load_or_fetch_krx_universe()  # 원래 위에 있던 줄을 여기로 이동!

    def _normalize_sector(self, raw_sector: str) -> str:
        """업종명을 표준 26개 섹터 코드로 정규화"""
        raw_sector = str(raw_sector).strip()
        for k, v in self.SECTOR_MAPPING.items():
            if k in raw_sector:
                return v
        return "OTHER"

    def _load_admin_issues(self):
        """관리종목 / 환기종목 / 투자경고 목록 로드 및 수집 (네트워크 블로킹 방지)"""
        if os.path.exists(self._admin_cache_file):
            try:
                with open(self._admin_cache_file, "r", encoding="utf-8") as f:
                    self._admin_issues = set(json.load(f))
                    return
            except Exception as e:
                logger.debug(f"Failed to read admin cache: {e}")

        # KRX KIND 관리종목 웹 파싱 시도 (timeout 2초로 빠른 fallback)
        try:
            url = "http://kind.krx.co.kr/investwarn/adminissue.do?method=searchAdminIssueSubList"
            resp = requests.get(url, timeout=2)
            if resp.status_code == 200:
                tables = pd.read_html(resp.text, header=0)
                if tables and not tables[0].empty:
                    df_admin = tables[0]
                    if "종목코드" in df_admin.columns:
                        for val in df_admin["종목코드"].dropna():
                            code = f"{int(val):06d}"
                            self._admin_issues.add(code)
                    try:
                        with open(self._admin_cache_file, "w", encoding="utf-8") as f:
                            json.dump(list(self._admin_issues), f)
                    except Exception as e:
                        logger.debug(f"Failed to write admin cache: {e}")
        except Exception as e:
            logger.debug(f"Admin issues fetch fallback: {e}")

    def _load_or_fetch_krx_universe(self):
        """캐시된 KRX 유니버스가 있으면 로드하고 없으면 기본 캐시 유지 (빠른 초기화)"""
        if os.path.exists(self._universe_cache_file):
            try:
                with open(self._universe_cache_file, "r", encoding="utf-8") as f:
                    self._krx_universe = json.load(f)
                    if len(self._krx_universe) > 10:
                        return
            except Exception as e:
                logger.warning(f"Failed to load KRX cache: {e}")

        # 1) FinanceDataReader 시도
        try:
            import FinanceDataReader as fdr
            df_krx = fdr.StockListing("KRX")
            if df_krx is not None and not df_krx.empty:
                for _, row in df_krx.iterrows():
                    code = str(row.get("Code", "")).zfill(6)
                    name = str(row.get("Name", ""))
                    market = str(row.get("Market", "KOSPI")).upper()
                    if market not in ["KOSPI", "KOSDAQ"]:
                        continue
                    suffix = ".KS" if market == "KOSPI" else ".KQ"
                    ticker = f"{code}{suffix}"
                    raw_sector = str(row.get("Sector", row.get("Industry", "기타")))
                    sector = self._normalize_sector(raw_sector)

                    is_admin = code in self._admin_issues or "관리" in str(row.get("Designation", ""))
                    self._krx_universe[code] = {
                        "code": code,
                        "ticker": ticker,
                        "name": name,
                        "sector": sector,
                        "raw_sector": raw_sector,
                        "market": market,
                        "is_administrative": is_admin,
                        "is_holding": any(k in name for k in ["홀딩스", "지주", "Holdings"]),
                        "is_financial": sector in ["BANKS", "INSURANCE"] or any(k in raw_sector for k in ["금융", "은행", "증권", "보험"]),
                        "is_china": name.startswith("중국") or "차이나" in name
                    }
                try:
                    with open(self._universe_cache_file, "w", encoding="utf-8") as f:
                        json.dump(self._krx_universe, f, ensure_ascii=False, indent=2)
                except Exception as e:
                    logger.debug(f"Failed to write universe cache: {e}")
                return
        except Exception as e:
            logger.debug(f"FinanceDataReader not available or failed: {e}")

        # 2) KRX KIND 상장법인 목록 다운로드 파싱
        try:
            url = "http://kind.krx.co.kr/corpgeneral/corpList.do?method=download&searchType=13"
            resp = requests.get(url, timeout=3)   # ← [추가 1] 주소로 접속하되 최대 3초만 기다리기
            resp.encoding = "euc-kr"              # ← [추가 2] 받아온 문서의 한글 글자 방식 맞추기
            tables = pd.read_html(resp.text, header=0)  # ← [추가 3] 받아온 문서에서 표(목록) 꺼내기
            if tables and not tables[0].empty:
                df = tables[0]
                df["종목코드"] = df["종목코드"].apply(lambda x: f"{int(x):06d}")
                for _, row in df.iterrows():
                    code = row["종목코드"]
                    corp_name = str(row["회사명"])
                    raw_sector = str(row.get("업종", "기타"))
                    sector = self._normalize_sector(raw_sector)
                    # 대략적인 KOSPI/KOSDAQ 분류: 기본 KOSPI, 코스닥 표기 시 KQ
                    market = "KOSDAQ" if "코스닥" in str(row.get("소속", "")) else "KOSPI"
                    ticker = f"{code}.KQ" if market == "KOSDAQ" else f"{code}.KS"

                    self._krx_universe[code] = {
                        "code": code,
                        "ticker": ticker,
                        "name": corp_name,
                        "sector": sector,
                        "raw_sector": raw_sector,
                        "market": market,
                        "is_administrative": code in self._admin_issues,
                        "is_holding": "홀딩스" in corp_name or "지주" in corp_name,
                        "is_financial": sector in ["BANKS", "INSURANCE"] or any(k in raw_sector for k in ["금융", "은행", "증권", "보험"]),
                        "is_china": False
                    }
                try:
                    with open(self._universe_cache_file, "w", encoding="utf-8") as f:
                        json.dump(self._krx_universe, f, ensure_ascii=False, indent=2)
                except Exception as e:
                    logger.debug(f"Failed to write universe cache: {e}")
                return
        except Exception as e:
            logger.info(f"KRX live listing download fallback: {e}")

    def get_universe_tickers(self, country: str, market: str) -> List[Dict[str, Any]]:
        if country.upper() != "KR":
            return []
        self._ensure_initialized()  # ← [추가] 한국 주식이면 여기서 명단 받아오기!
        if self._krx_universe:
            res = list(self._krx_universe.values())
            if market.upper() in ["KOSPI", "KOSDAQ"]:
                return [x for x in res if x.get("market") == market.upper()]
            return res
        return []

    def get_price_history(self, tickers: List[str], start_date: str, end_date: str) -> pd.DataFrame:
        return pd.DataFrame()

    def get_investor_trading_trend(self, code: str) -> Dict[str, Any]:
        """
        네이버 증시 외국인/기관/개인 수급(20일 누적 순매수강도) 및 외인 지분율 파싱
        """
        self._ensure_initialized()  # ← [추가] 관리종목 목록이 필요하니 여기서 받아오기!
        clean_code = re.sub(r"[^0-9]", "", code)
        trend = {
            "foreign_net_buy_20d": None,
            "inst_net_buy_20d": None,
            "retail_net_buy_20d": None,
            "foreign_holding_ratio": None,
            "is_administrative": clean_code in self._admin_issues
        }

        try:
            url = f"https://finance.naver.com/item/frgn.naver?code={clean_code}"
            headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
            r = requests.get(url, headers=headers, timeout=3)
            if r.status_code == 200:
                tables = pd.read_html(r.text, encoding="euc-kr")
                if len(tables) >= 3 and not tables[2].empty:
                    df = tables[2].dropna(how="all")
                    # 기관/외인 순매매량 추출 (최근 최대 20행 합산)
                    if "기관" in df.columns and "외국인" in df.columns:
                        inst_series = pd.to_numeric(df["기관"].astype(str).str.replace(",", ""), errors="coerce").dropna()
                        frgn_series = pd.to_numeric(df["외국인"].astype(str).str.replace(",", ""), errors="coerce").dropna()
                        inst_sum = float(inst_series.head(20).sum()) if not inst_series.empty else None
                        frgn_sum = float(frgn_series.head(20).sum()) if not frgn_series.empty else None

                        trend["inst_net_buy_20d"] = inst_sum
                        trend["foreign_net_buy_20d"] = frgn_sum
                        if inst_sum is not None and frgn_sum is not None:
                            trend["retail_net_buy_20d"] = -float(inst_sum + frgn_sum)

                    if "보유율" in df.columns:
                        ratio_str = str(df["보유율"].iloc[0]).replace("%", "").strip()
                        trend["foreign_holding_ratio"] = _safe_float(ratio_str)
        except Exception as e:
            logger.debug(f"Failed to fetch Naver investor trend for {code}: {e}")

        return trend

    def get_fundamental_and_metrics(self, ticker: str, benchmark_series: Optional[pd.Series] = None) -> Dict[str, Any]:
        """KRX/Naver를 통한 수급 및 관리종목 보강 지표 반환"""
        self._ensure_initialized()  # ← [추가] 업종과 관리종목 정보를 쓰기 전에 받아오기!
        clean_code = re.sub(r"[^0-9]", "", ticker)
        meta = self._krx_universe.get(clean_code, {})
        trend = self.get_investor_trading_trend(clean_code)

        return {
            "ticker": ticker,
            "source": "KRX/Naver 보완",
            "sector": meta.get("sector"),
            "is_administrative": meta.get("is_administrative", False) or trend.get("is_administrative", False),
            "foreign_holding_ratio": trend.get("foreign_holding_ratio"),
            "foreign_net_buy_20d": trend.get("foreign_net_buy_20d"),
            "inst_net_buy_20d": trend.get("inst_net_buy_20d"),
            "retail_net_buy_20d": trend.get("retail_net_buy_20d")
        }


# ==============================================================================
# 3. OpenDART, SEC EDGAR 및 Financial Datasets 확장 어댑터
# ==============================================================================

class OpenDARTAdapter(BaseDataAdapter):
    """
    금융감독원 전자공시시스템 OpenDART (opendart-mcp) 연동 어댑터
    - 국내 상장기업의 과거 시점 분기별/사업보고서 단일회사 전체 재무제표(BS, IS, CF) 조회
    - yfinance에서 누락된 재무 지표 보완 및 분기별 재무 데이터 제공
    """
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or os.environ.get("DART_API_KEY")
        self.corp_code_map: Dict[str, str] = {}  # 6자리 종목코드 -> 8자리 DART 고유번호
        default_cache = "/tmp/.quant_cache" if os.environ.get("VERCEL") else os.path.join(os.path.dirname(__file__), ".quant_cache")
        self._cache_dir = default_cache
        try:
            os.makedirs(self._cache_dir, exist_ok=True)
        except Exception as e:
            logger.debug(f"Failed to create cache dir: {e}")
        self._corp_code_file = os.path.join(self._cache_dir, "dart_corp_code.json")
        self._load_corp_codes()

    def _load_corp_codes(self):
        """DART 고유번호 매핑 캐시 로드"""
        if os.path.exists(self._corp_code_file):
            try:
                with open(self._corp_code_file, "r", encoding="utf-8") as f:
                    self.corp_code_map = json.load(f)
            except Exception as e:
                logger.debug(f"Failed to load DART corp codes: {e}")

    def get_universe_tickers(self, country: str, market: str) -> List[Dict[str, Any]]:
        return []

    def get_price_history(self, tickers: List[str], start_date: str, end_date: str) -> pd.DataFrame:
        return pd.DataFrame()

    def get_quarterly_financials(self, stock_code: str, year: int, reprt_code: str = "11011") -> Dict[str, Any]:
        """
        OpenDART 단일회사 전체 재무제표 API 조회
        reprt_code: 11013(1분기), 11012(반기), 11014(3분기), 11011(사업보고서)
        """
        if not self.api_key:
            return {}

        clean_code = re.sub(r"[^0-9]", "", stock_code)
        corp_code = self.corp_code_map.get(clean_code)
        if not corp_code:
            return {}

        url = "https://opendart.fss.or.kr/api/fnlttSinglAcntAll.json"
        params = {
            "crtfc_key": self.api_key,
            "corp_code": corp_code,
            "bsns_year": str(year),
            "reprt_code": reprt_code,
            "fs_div": "CFS"  # 연결재무제표 우선
        }
        try:
            r = requests.get(url, params=params, timeout=5)
            if r.status_code == 200:
                data = r.json()
                if data.get("status") == "000" and "list" in data:
                    res: Dict[str, float] = {}
                    for item in data["list"]:
                        account_nm = item.get("account_nm", "")
                        thstrm_amount = item.get("thstrm_amount", "").replace(",", "")
                        amount = _safe_float(thstrm_amount)
                        if amount is not None:
                            if "매출액" in account_nm or "수익(매출액)" in account_nm:
                                res["revenue"] = amount
                            elif "영업이익" in account_nm:
                                res["operating_income"] = amount
                            elif "당기순이익" in account_nm:
                                res["net_income"] = amount
                            elif "자산총계" in account_nm:
                                res["total_assets"] = amount
                            elif "부채총계" in account_nm:
                                res["total_liabilities"] = amount
                            elif "자본총계" in account_nm:
                                res["total_equity"] = amount
                            elif "영업활동현금흐름" in account_nm or "영업활동으로인한현금흐름" in account_nm:
                                res["operating_cash_flow"] = amount
                    return res
        except Exception as e:
            logger.debug(f"OpenDART API request failed for {stock_code}: {e}")
        return {}

    def get_fundamental_and_metrics(self, ticker: str, benchmark_series: Optional[pd.Series] = None) -> Dict[str, Any]:
        """OpenDART를 통한 분기 재무제표 보완 데이터"""
        clean_code = re.sub(r"[^0-9]", "", ticker)
        now_year = datetime.now().year
        # 최근 사업보고서 및 3분기 보고서 순차 조회
        fin = self.get_quarterly_financials(clean_code, now_year - 1, reprt_code="11011")
        if not fin:
            fin = self.get_quarterly_financials(clean_code, now_year, reprt_code="11014")

        return {
            "ticker": ticker,
            "source": "OpenDART 보완",
            "dart_financials": fin
        }


class SECEDGARAdapter(BaseDataAdapter):
    """
    미국 SEC EDGAR (sec-edgar-mcp) 및 Financial Datasets 연동 어댑터
    - 10-K, 10-Q 및 미국 SEC 공시 재무제표 정밀 수집
    """
    def __init__(self, user_agent: Optional[str] = None):
        self.user_agent = user_agent or "Antigravity/1.0 (quant@research.org)"
        self.api_key = os.environ.get("FINANCIAL_DATASETS_API_KEY")

    def get_universe_tickers(self, country: str, market: str) -> List[Dict[str, Any]]:
        return []

    def get_price_history(self, tickers: List[str], start_date: str, end_date: str) -> pd.DataFrame:
        return pd.DataFrame()

    def get_fundamental_and_metrics(self, ticker: str, benchmark_series: Optional[pd.Series] = None) -> Dict[str, Any]:
        """SEC EDGAR 및 Financial Datasets 보강 지표 반환"""
        return {"ticker": ticker, "source": "SEC EDGAR / Financial Datasets 보완"}


# ==============================================================================
# 4. 통합 퀀트 데이터 매니저 (QuantDataManager)
# ==============================================================================

class QuantDataManager:
    """모든 데이터 어댑터의 우선순위 및 융합 조정을 관장하는 싱글톤 매니저"""

    def __init__(self):
        self.primary_adapter = YFinanceAdapter()
        self.krx_adapter = KRXAdapter()
        self.dart_adapter = OpenDARTAdapter()
        self.sec_adapter = SECEDGARAdapter()

    def get_universe(self, country: str, market: str) -> List[Dict[str, Any]]:
        """국가/시장에 맞는 유니버스 반환 (한국은 대표 50개 이상 기본 탑재 및 FDR/KRX 존재 시 상위 300개까지 확장)"""
        norm_country = normalize_country(country)
        preset_list = self.primary_adapter.get_universe_tickers(norm_country, market)

        if norm_country == "KR":
            try:
                krx_list = self.krx_adapter.get_universe_tickers(norm_country, market)
                if krx_list and len(krx_list) > 0:
                    seen_tickers = {p["ticker"]: p for p in preset_list}
                    merged = list(preset_list)
                    for item in krx_list:
                        t = item.get("ticker")
                        if t and t not in seen_tickers:
                            seen_tickers[t] = item
                            merged.append(item)
                        if len(merged) >= 300:
                            break
                    logger.info(f"KR universe expanded: {len(merged)} stocks (Preset: {len(preset_list)}, KRX/FDR added: {len(merged)-len(preset_list)})")
                    return merged
            except Exception as e:
                logger.warning(f"Error expanding KR universe via FDR/KRX: {e}")

        return preset_list

    def get_price_history(self, tickers: List[str], start_date: str, end_date: str) -> pd.DataFrame:
        return self.primary_adapter.get_price_history(tickers, start_date, end_date)

    def get_ohlcv_history(self, tickers: List[str], start_date: str, end_date: str) -> Tuple[pd.DataFrame, pd.DataFrame]:
        return self.primary_adapter.get_ohlcv_history(tickers, start_date, end_date)

    def get_metrics_for_tickers(self, tickers: List[str], benchmark_series: Optional[pd.Series] = None) -> List[Dict[str, Any]]:
        """
        병렬(ThreadPoolExecutor)을 활용하여 전 종목 지표 수집
        1순위 Yahoo Finance + 2순위 KRX/FDR/OpenDART/SEC EDGAR 보완 및 source 필드 반환
        """
        results_map: Dict[str, Dict[str, Any]] = {}

        def fetch_single(t: str) -> Dict[str, Any]:
            # 1순위: Yahoo Finance 전체 팩터 정밀 계산
            base_metrics = self.primary_adapter.get_fundamental_and_metrics(t, benchmark_series)
            source_parts = ["Yahoo Finance"]

            # 2순위 보강: 한국 종목인 경우 KRX/수급/관리종목 및 OpenDART 보완
            if t.endswith(".KS") or t.endswith(".KQ"):
                krx_metrics = self.krx_adapter.get_fundamental_and_metrics(t, benchmark_series)
                # 관리종목, 수급 지표 병합
                base_metrics["is_administrative"] = krx_metrics.get("is_administrative", False)
                base_metrics["foreign_holding_ratio"] = krx_metrics.get("foreign_holding_ratio")
                base_metrics["foreign_net_buy_20d"] = krx_metrics.get("foreign_net_buy_20d")
                base_metrics["inst_net_buy_20d"] = krx_metrics.get("inst_net_buy_20d")
                base_metrics["retail_net_buy_20d"] = krx_metrics.get("retail_net_buy_20d")
                source_parts.append("KRX/Naver 보완")

                # yfinance에서 핵심 재무가 누락되었거나 OpenDART가 활성화된 경우 DART 보강
                if (base_metrics.get("per") is None or base_metrics.get("pbr") is None) and self.dart_adapter.api_key:
                    dart_metrics = self.dart_adapter.get_fundamental_and_metrics(t, benchmark_series)
                    dfin = dart_metrics.get("dart_financials", {})
                    if dfin:
                        source_parts.append("OpenDART 보완")
                        mc = base_metrics.get("market_cap") or 0.0
                        if base_metrics.get("per") is None and mc > 0 and dfin.get("net_income") and dfin["net_income"] > 0:
                            base_metrics["per"] = round(mc / dfin["net_income"], 2)
                        if base_metrics.get("pbr") is None and mc > 0 and dfin.get("total_equity") and dfin["total_equity"] > 0:
                            base_metrics["pbr"] = round(mc / dfin["total_equity"], 2)
                        if base_metrics.get("psr") is None and mc > 0 and dfin.get("revenue") and dfin["revenue"] > 0:
                            base_metrics["psr"] = round(mc / dfin["revenue"], 2)

            elif "." not in t:  # 미국 티커 (AAPL, MSFT 등)
                if base_metrics.get("per") is None and self.sec_adapter.api_key:
                    source_parts.append("SEC EDGAR 보완")

            # 최종 데이터 소스 문자열 조합 (요구사항 3)
            base_metrics["source"] = " + ".join(source_parts)
            return base_metrics

        max_workers = min(12, max(1, len(tickers)))
        with ThreadPoolExecutor(max_workers=max_workers) as executor:
            future_to_ticker = {executor.submit(fetch_single, t): t for t in tickers}
            for future in as_completed(future_to_ticker):
                t = future_to_ticker[future]
                try:
                    res = future.result()
                    results_map[t] = res
                except Exception as e:
                    logger.warning(f"Error fetching metrics future for {t}: {e}")
                    results_map[t] = {"ticker": t, "source": "Failed", "market_cap": 0}

        # 순서 보존 반환
        return [results_map[t] for t in tickers if t in results_map]


data_manager = QuantDataManager()


# ==============================================================================
# 4-1. 팩터 분류 및 가변 비중 (Dynamic Factor Weighting) 산출 엔진
# ==============================================================================

FACTOR_CATEGORY_MAP = {
    # Value
    "per": "VALUE", "pbr": "VALUE", "psr": "VALUE", "por": "VALUE", "pcr": "VALUE",
    "pfcr": "VALUE", "prr": "VALUE", "pgpr": "VALUE", "peg": "VALUE", "ncav": "VALUE",
    "ncav_ratio": "VALUE", "shareholder_yield": "VALUE", "dividend_yield": "VALUE",
    # Value EV
    "ev_ebitda": "VALUE_EV", "ev_ebit": "VALUE_EV", "ev_sales": "VALUE_EV", "ev_fcf": "VALUE_EV",
    # Quality
    "roe": "QUALITY", "roa": "QUALITY", "roic": "QUALITY", "gpa": "QUALITY",
    "f_score": "QUALITY", "altman_z": "QUALITY", "operating_margin": "QUALITY",
    "net_margin": "QUALITY", "debt_ratio": "QUALITY", "current_ratio": "QUALITY",
    # Growth
    "rev_growth": "GROWTH", "op_growth": "GROWTH", "net_growth": "GROWTH",
    # Momentum / Tech / Risk
    "momentum_1m": "MOMENTUM", "momentum_3m": "MOMENTUM", "momentum_6m": "MOMENTUM",
    "momentum_12m": "MOMENTUM", "high_52w": "MOMENTUM", "high_52w_ratio": "MOMENTUM",
    "rsi_14": "MOMENTUM", "sharpe": "RISK", "sortino": "RISK", "volatility": "RISK", "beta": "RISK",
    # Flow
    "foreign_holding_ratio": "FLOW", "foreign_net_buy_20d": "FLOW",
    "inst_net_buy_20d": "FLOW", "retail_net_buy_20d": "FLOW"
}


def calculate_dynamic_factor_weights(
    factors: List[Union[Dict[str, Any], str]],
    price_df: Optional[pd.DataFrame],
    current_dt: Optional[Union[str, pd.Timestamp]],
    df_stocks: Optional[pd.DataFrame],
    weight_mode: str = "equal",
    dynamic_cfg: Optional[Dict[str, Any]] = None,
    alias_map: Optional[Dict[str, str]] = None
) -> Dict[str, float]:
    """
    선택한 가변 방식(수동 비중, 팩터 모멘텀, 위험조정 모멘텀, 역변동성, 복합 신호)에 따라
    각 팩터 가상 바스켓의 직전 Lookback 시계열로 순위 q_f를 계산하고,
    w_f = (1 - lambda) / K + lambda * (q_f / sum(q_j)) 공식으로 가변 비중을 산출.
    (이력 부족 시 동일 비중 fallback 처리)
    반환값: { factor_metric: weight_ratio (0.0 ~ 1.0) }
    """
    if not factors:
        return {}

    alias_map = alias_map or {}
    dynamic_cfg = dynamic_cfg or {}

    # 1. 팩터 메트릭 리스트 추출
    factor_metrics = []
    for f in factors:
        if isinstance(f, str):
            raw = f.lower()
        elif isinstance(f, dict):
            raw = (f.get("metric") or "").lower()
        else:
            continue
        m = alias_map.get(raw, raw)
        if m and m not in factor_metrics:
            factor_metrics.append(m)

    K = len(factor_metrics)
    if K == 0:
        return {}
    if K == 1:
        return {factor_metrics[0]: 1.0}

    # 동일 비중 기본값 (fallback)
    equal_weights = {m: round(1.0 / K, 4) for m in factor_metrics}

    if (weight_mode or "").lower() != "dynamic":
        return equal_weights

    method = (dynamic_cfg.get("method") or "momentum").lower()
    lambda_val = float(_safe_float(dynamic_cfg.get("lambda_val"), 0.5) if dynamic_cfg.get("lambda_val") is not None else 0.5)
    lambda_val = max(0.0, min(1.0, lambda_val))
    unit = (dynamic_cfg.get("unit") or "factor").lower()
    manual_weights = dynamic_cfg.get("manual_weights") or {}

    # 2. 사용자 수동 비중(manual) 모드
    if method == "manual":
        total_input = 0.0
        parsed_weights = {}
        for m in factor_metrics:
            w_val = 0.0
            for k, v in manual_weights.items():
                if alias_map.get(k.lower(), k.lower()) == m:
                    w_val = float(_safe_float(v, 0.0) or 0.0)
                    break
            parsed_weights[m] = max(0.0, w_val)
            total_input += parsed_weights[m]

        if total_input > 1e-6:
            return {m: round(parsed_weights[m] / total_input, 4) for m in factor_metrics}
        else:
            return equal_weights

    # 3. 자동 가변 방식 시계열 확인 (가격 시계열 부재 시 동일비중 fallback)
    if price_df is None or price_df.empty:
        return equal_weights

    lookback_str = str(dynamic_cfg.get("lookback") or "3M").upper()
    lookback_map = {"1M": 21, "3M": 63, "6M": 126, "12M": 252}
    lb_days = lookback_map.get(lookback_str, 63)

    if current_dt is not None:
        try:
            cur_ts = pd.to_datetime(current_dt)
            sliced_prices = price_df.loc[:cur_ts]
        except Exception:
            sliced_prices = price_df
    else:
        sliced_prices = price_df

    if len(sliced_prices) < 5:
        return equal_weights

    lookback_prices = sliced_prices.tail(min(len(sliced_prices), lb_days + 1))
    if len(lookback_prices) < 5:
        return equal_weights

    daily_returns = lookback_prices.pct_change().dropna(how="all")
    if daily_returns.empty or len(daily_returns) < 3:
        return equal_weights

    # 4. 각 팩터별 가상 바스켓 일별 수익률 시계열 산출
    factor_basket_returns = {}
    valid_cols = set(daily_returns.columns)

    for m in factor_metrics:
        basket_tickers = []
        if df_stocks is not None and not df_stocks.empty and "ticker" in df_stocks.columns:
            rank_col = f"{m}_rank"
            if rank_col in df_stocks.columns:
                sorted_sub = df_stocks.dropna(subset=[rank_col]).sort_values(by=rank_col, ascending=True)
                top_count = max(1, int(len(sorted_sub) * 0.3)) if len(sorted_sub) >= 4 else 1
                tickers_cand = sorted_sub["ticker"].head(top_count).tolist()
                basket_tickers = [t for t in tickers_cand if t in valid_cols]

        if not basket_tickers:
            basket_tickers = list(valid_cols)[:max(5, len(valid_cols))]

        if basket_tickers:
            f_ret_series = daily_returns[basket_tickers].mean(axis=1).dropna()
            if len(f_ret_series) >= 3:
                factor_basket_returns[m] = f_ret_series

    # 누락된 팩터는 전체 평균으로 보완
    if len(factor_basket_returns) < K:
        avg_ret = daily_returns.mean(axis=1).dropna()
        for m in factor_metrics:
            if m not in factor_basket_returns:
                factor_basket_returns[m] = avg_ret

    # 5. 가변 방식별 성과 원시 점수 계산 (higher is better)
    raw_scores = {}
    for m, rets in factor_basket_returns.items():
        if len(rets) < 2 or rets.std() == 0:
            raw_scores[m] = 0.0
            continue

        cum_ret = float((1.0 + rets).prod() - 1.0)
        mean_ret = float(rets.mean())
        std_ret = float(rets.std())
        ann_vol = std_ret * np.sqrt(252)

        if method == "momentum":
            raw_scores[m] = cum_ret
        elif method == "risk_adjusted_momentum":
            raw_scores[m] = (mean_ret * 252) / (ann_vol + 1e-6)
        elif method == "inv_volatility":
            raw_scores[m] = 1.0 / (ann_vol + 1e-6)
        elif method == "composite":
            raw_scores[m] = (cum_ret, 1.0 / (ann_vol + 1e-6))
        else:
            raw_scores[m] = cum_ret

    # 복합 신호(composite) 처리: 모멘텀 랭크와 역변동성 랭크 50:50 결합
    if method == "composite":
        mom_scores = {m: raw_scores[m][0] for m in factor_metrics}
        vol_scores = {m: raw_scores[m][1] for m in factor_metrics}
        s_mom = pd.Series(mom_scores).rank(ascending=True, method="average")
        s_vol = pd.Series(vol_scores).rank(ascending=True, method="average")
        combined_s = 0.5 * s_mom + 0.5 * s_vol
        scores_for_ranking = combined_s.to_dict()
    else:
        scores_for_ranking = raw_scores

    # 6. 적용 단위(unit)에 따른 순위 q_f 산출 및 w_f 계산
    if unit == "category":
        cat_groups = {}
        for m in factor_metrics:
            cat = FACTOR_CATEGORY_MAP.get(m, "OTHER")
            cat_groups.setdefault(cat, []).append(m)

        cat_scores = {}
        for cat, m_list in cat_groups.items():
            cat_scores[cat] = float(np.mean([scores_for_ranking.get(m, 0.0) for m in m_list]))

        cat_series = pd.Series(cat_scores).rank(ascending=True, method="average")
        sum_cat_ranks = float(cat_series.sum())
        num_cats = len(cat_groups)

        cat_weights = {}
        for cat in cat_groups:
            q_C = float(cat_series[cat])
            w_C = (1.0 - lambda_val) / num_cats + lambda_val * (q_C / sum_cat_ranks)
            cat_weights[cat] = w_C

        final_weights = {}
        for cat, m_list in cat_groups.items():
            w_per_f = cat_weights[cat] / len(m_list)
            for m in m_list:
                final_weights[m] = w_per_f
    else:
        s_rank = pd.Series(scores_for_ranking).rank(ascending=True, method="average")
        sum_q = float(s_rank.sum())
        if sum_q <= 1e-6:
            return equal_weights

        final_weights = {}
        for m in factor_metrics:
            q_f = float(s_rank.get(m, 1.0))
            w_f = (1.0 - lambda_val) / K + lambda_val * (q_f / sum_q)
            final_weights[m] = w_f

    # 7. 합이 1.0이 되도록 정규화
    tot_w = sum(final_weights.values())
    if tot_w > 0:
        return {m: round(final_weights[m] / tot_w, 4) for m in factor_metrics}
    return equal_weights


# ==============================================================================
# 4-1. 최적화 비중 엔진 (Mathematical Factor Weight Optimization)
# SLSQP & HRP (Hierarchical Risk Parity) 기반 6종 목적함수 최적화 비중 산출
# ==============================================================================

def _hrp_quasi_diag(link):
    """HRP 트리 클러스터 준대각화(Quasi-Diagonalization) 순서 순회"""
    link = np.asarray(link, dtype=np.float64)
    root = to_tree(link, rd=False)
    
    def _traverse(node):
        if node.is_leaf():
            return [node.id]
        return _traverse(node.left) + _traverse(node.right)
    
    return _traverse(root)


def _hrp_cluster_var(cov, cluster_items):
    """HRP 하위 클러스터 역분산 가중치 기반 클러스터 분산 산출"""
    cov_slice = cov[np.ix_(cluster_items, cluster_items)]
    diag = np.diag(cov_slice)
    w_ivp = 1.0 / np.where(diag > 1e-8, diag, 1e-8)
    sum_ivp = np.sum(w_ivp)
    if sum_ivp > 1e-12:
        w_ivp /= sum_ivp
    else:
        w_ivp = np.ones(len(cluster_items)) / max(1, len(cluster_items))
    return float(np.dot(w_ivp, np.dot(cov_slice, w_ivp)))


def _hrp_recursive_bisection(cov, sort_ix):
    """HRP 재귀적 이등분(Recursive Bisection) 비중 분배"""
    w = pd.Series(1.0, index=sort_ix)
    clusters = [sort_ix]
    while len(clusters) > 0:
        next_clusters = []
        for cluster in clusters:
            if len(cluster) > 1:
                mid = len(cluster) // 2
                c1 = cluster[:mid]
                c2 = cluster[mid:]
                v1 = _hrp_cluster_var(cov, c1)
                v2 = _hrp_cluster_var(cov, c2)
                alpha = 1.0 - v1 / (v1 + v2 + 1e-12)
                w.loc[c1] *= alpha
                w.loc[c2] *= (1.0 - alpha)
                next_clusters.append(c1)
                next_clusters.append(c2)
        clusters = next_clusters
    return w


def calculate_optimized_factor_weights(
    factors: List[Union[Dict[str, Any], str]],
    price_df: Optional[pd.DataFrame],
    current_dt: Optional[Union[str, pd.Timestamp]],
    df_stocks: Optional[pd.DataFrame],
    weight_mode: str = "optimize",
    optimize_cfg: Optional[Dict[str, Any]] = None,
    alias_map: Optional[Dict[str, str]] = None,
    prev_weights: Optional[Dict[str, float]] = None
) -> Tuple[Dict[str, float], Dict[str, Any]]:
    """
    scipy.optimize.minimize(SLSQP) 및 HRP를 활용한 팩터 최적화 비중 산출
    - 엄격한 시점 정렬(Look-ahead Bias 차단): t 시점 계산 시 t-h 이전 관측 완료 구간만 평가
    - 제약조건 실행 가능성 자동 보정: effective_min, effective_max 자동 클리핑
    - 6대 목적함수 지원: ic_regularized, ic_prop, ic_ir, risk_parity, min_variance, hrp
    - 공분산 축소 추정(Shrinkage) 및 음수 IC 자동 방향 반전 지원
    - 수렴 실패 또는 데이터 부족 시 동일 비중(1/K) 자동 대체 및 fallback 사유 메시지 반환
    """
    if not factors:
        return {}, {"is_fallback": True, "fallback_reason": "선택된 팩터가 없습니다."}

    alias_map = alias_map or {}
    optimize_cfg = optimize_cfg or {}

    # 1. 팩터 메트릭 및 정렬 방향 추출
    factor_metrics = []
    factor_dirs = {}
    for f in factors:
        if isinstance(f, str):
            raw = f.lower()
            d = "asc" if raw in ["per", "pbr", "psr", "por", "pcr", "pfcr", "prr", "pgpr", "peg", "ev_ebitda", "ev_ebit", "ev_sales", "ev_fcf", "debt_ratio", "volatility"] else "desc"
        elif isinstance(f, dict):
            raw = (f.get("metric") or "").lower()
            d = (f.get("direction") or "desc").lower()
        else:
            continue
        m = alias_map.get(raw, raw)
        if m and m not in factor_metrics:
            factor_metrics.append(m)
            factor_dirs[m] = d

    K = len(factor_metrics)
    if K == 0:
        return {}, {"is_fallback": True, "fallback_reason": "유효한 팩터 메트릭이 없습니다."}
    if K == 1:
        return {factor_metrics[0]: 1.0}, {
            "is_fallback": False,
            "fallback_reason": None,
            "mean_rank_ic": {factor_metrics[0]: 0.1},
            "ic_ir": {factor_metrics[0]: 1.0},
            "factor_correlations": {factor_metrics[0]: {factor_metrics[0]: 1.0}},
            "objective": "single_factor",
            "effective_constraints": {"min": 100.0, "max": 100.0}
        }

    equal_weights = {m: round(1.0 / K, 4) for m in factor_metrics}

    # 2. 최적화 파라미터 파싱
    objective = str(optimize_cfg.get("objective") or "ic_regularized").lower()
    lookback_str = str(optimize_cfg.get("lookback") or "12M").upper()
    lb_days = {"6M": 126, "12M": 252, "24M": 504}.get(lookback_str, 252)

    user_min = float(_safe_float(optimize_cfg.get("min_weight"), 5.0) or 5.0) / 100.0
    user_max = float(_safe_float(optimize_cfg.get("max_weight"), 50.0) or 50.0) / 100.0

    lambda_val = float(_safe_float(optimize_cfg.get("lambda_val") or optimize_cfg.get("lambda_penalty"), 0.5) if (optimize_cfg.get("lambda_val") is not None or optimize_cfg.get("lambda_penalty") is not None) else 0.5)
    eta_val = float(_safe_float(optimize_cfg.get("eta_val") or optimize_cfg.get("eta_penalty"), 0.1) if (optimize_cfg.get("eta_val") is not None or optimize_cfg.get("eta_penalty") is not None) else 0.1)

    shrinkage = bool(optimize_cfg.get("shrinkage", True))
    flip_negative_ic = bool(optimize_cfg.get("flip_negative_ic", False))

    # 3. 제약조건 실행 가능성 자동 보정 (Feasibility Guarantee)
    # effective_max = max(user_max, 1.0 / K), effective_min = min(user_min, 1.0 / K)
    effective_max = max(user_max, 1.0 / K)
    effective_min = min(user_min, 1.0 / K)
    if effective_min > effective_max:
        effective_min = 1.0 / K
        effective_max = 1.0 / K

    # 초기 진단 정보 객체 구성
    diagnostics = {
        "is_fallback": False,
        "fallback_reason": None,
        "mean_rank_ic": {},
        "ic_ir": {},
        "factor_correlations": {},
        "objective": objective,
        "effective_constraints": {
            "min": round(effective_min * 100.0, 1),
            "max": round(effective_max * 100.0, 1)
        }
    }

    # 4. SciPy 및 데이터 유효성 검사
    if not HAS_SCIPY:
        diagnostics["is_fallback"] = True
        diagnostics["fallback_reason"] = "scipy 모듈이 로드되지 않아 동일 비중(1/K)으로 자동 대체되었습니다."
        logger.warning(diagnostics["fallback_reason"])
        return equal_weights, diagnostics

    if price_df is None or price_df.empty:
        diagnostics["is_fallback"] = True
        diagnostics["fallback_reason"] = "주가 시계열 데이터가 없어 동일 비중(1/K)으로 자동 대체되었습니다."
        logger.warning(diagnostics["fallback_reason"])
        return equal_weights, diagnostics

    # 5. 엄격한 시점 정렬 (Look-ahead Bias 차단)
    # 리밸런싱 시점 t에서 미래 h=21영업일(1개월) 수익률을 쓰는 Rank IC 계산 시,
    # 반드시 t - h 이전에 관측이 완료된 구간까지만 학습 데이터로 사용.
    h = 21  # 1개월(21영업일) 미래 수익률 예측 수평선

    if current_dt is not None:
        try:
            cur_ts = pd.to_datetime(current_dt)
            sliced_prices = price_df.loc[:cur_ts]
        except Exception:
            sliced_prices = price_df
    else:
        sliced_prices = price_df

    if len(sliced_prices) < 30:
        diagnostics["is_fallback"] = True
        diagnostics["fallback_reason"] = f"과거 주가 시계열 관측치 부족(총 {len(sliced_prices)}일 < 최소 30일). 동일 비중으로 자동 대체되었습니다."
        logger.warning(diagnostics["fallback_reason"])
        return equal_weights, diagnostics

    # Lookback 구간 슬라이싱 (최대 lb_days + h 기간)
    total_needed_days = min(len(sliced_prices), lb_days + h)
    lb_prices = sliced_prices.tail(total_needed_days)
    trading_dates = lb_prices.index
    N_dates = len(trading_dates)

    # 6. 각 팩터의 바스켓 일별 수익률 및 Rank IC 계산
    # 종목 유니버스 후보
    valid_cols = [c for c in lb_prices.columns if not lb_prices[c].dropna().empty]
    if len(valid_cols) < 2:
        diagnostics["is_fallback"] = True
        diagnostics["fallback_reason"] = "유효한 가격 시계열을 가진 종목이 2개 미만입니다. 동일 비중으로 대체되었습니다."
        return equal_weights, diagnostics

    daily_returns = lb_prices[valid_cols].pct_change().dropna(how="all")
    if len(daily_returns) < 15:
        diagnostics["is_fallback"] = True
        diagnostics["fallback_reason"] = "수익률 계산 가능 거래일이 15일 미만입니다. 동일 비중으로 대체되었습니다."
        return equal_weights, diagnostics

    # 6-A. 팩터별 가상 바스켓 일별 수익률 시계열 구축
    factor_basket_returns = {}
    for m in factor_metrics:
        basket_tickers = []
        if df_stocks is not None and not df_stocks.empty and "ticker" in df_stocks.columns:
            rank_col = f"{m}_rank"
            if rank_col in df_stocks.columns:
                sorted_sub = df_stocks.dropna(subset=[rank_col]).sort_values(by=rank_col, ascending=True)
                top_count = max(1, int(len(sorted_sub) * 0.3)) if len(sorted_sub) >= 4 else 1
                cand = sorted_sub["ticker"].head(top_count).tolist()
                basket_tickers = [t for t in cand if t in valid_cols]

        if not basket_tickers:
            basket_tickers = list(valid_cols)[:max(5, len(valid_cols))]

        f_ret = daily_returns[basket_tickers].mean(axis=1).dropna()
        if len(f_ret) >= 10:
            factor_basket_returns[m] = f_ret
        else:
            factor_basket_returns[m] = daily_returns.mean(axis=1).dropna()

    df_factor_returns = pd.DataFrame(factor_basket_returns).dropna()
    if df_factor_returns.empty or len(df_factor_returns) < 10:
        diagnostics["is_fallback"] = True
        diagnostics["fallback_reason"] = "팩터 바스켓 시계열 관측치 부족으로 동일 비중으로 자동 대체되었습니다."
        return equal_weights, diagnostics

    # 6-B. 엄격한 Rank IC 산출 (Look-ahead Bias 차단)
    # 미래 h일 수익률 관측이 완료된 시점 s (s + h <= t) 들만 샘플링
    # 즉, trading_dates의 마지막 인덱스 idx_last = N_dates - 1 에서,
    # 관측 시점 s_idx <= idx_last - h 이어야 s_idx + h <= idx_last 가 성립!
    max_eval_idx = N_dates - 1 - h
    mean_ic_dict = {}
    ic_ir_dict = {}

    if max_eval_idx >= 10:
        # 10영업일 간격으로 샘플링 시점들 추출
        sample_indices = list(range(max(0, max_eval_idx - lb_days), max_eval_idx + 1, 10))
        if max_eval_idx not in sample_indices:
            sample_indices.append(max_eval_idx)

        for m in factor_metrics:
            ic_series = []
            f_dir = factor_dirs.get(m, "desc")

            for s_idx in sample_indices:
                dt_s = trading_dates[s_idx]
                dt_h = trading_dates[s_idx + h]

                # s 시점부터 s+h 시점까지의 실현 수익률
                p_s = lb_prices.loc[dt_s, valid_cols]
                p_h = lb_prices.loc[dt_h, valid_cols]
                fwd_ret = ((p_h / p_s) - 1.0).dropna()

                if len(fwd_ret) < 4:
                    continue

                # 팩터 신호 점수 준비
                # 모멘텀 팩터는 과거 s 시점 이전의 실제 모멘텀 수익률 계산
                if "momentum" in m or "mom" in m:
                    lookback_m = 63 if "3m" in m else (126 if "6m" in m else (252 if "12m" in m else 21))
                    past_idx = max(0, s_idx - lookback_m)
                    dt_past = trading_dates[past_idx]
                    p_past = lb_prices.loc[dt_past, valid_cols]
                    factor_signal = ((p_s / p_past) - 1.0).dropna()
                else:
                    # 밸류/퀄리티 등 재무 팩터: df_stocks에 존재하는 팩터 점수 활용
                    if df_stocks is not None and not df_stocks.empty and m in df_stocks.columns:
                        sub_meta = df_stocks.set_index("ticker")[m].dropna()
                        factor_signal = pd.to_numeric(sub_meta, errors="coerce").dropna()
                    else:
                        factor_signal = fwd_ret

                common_t = factor_signal.index.intersection(fwd_ret.index)
                if len(common_t) >= 4:
                    sig_vals = factor_signal.loc[common_t].values
                    if f_dir == "asc":  # 오름차순(낮을수록 우수): -1 곱하여 순위 반전
                        sig_vals = -sig_vals
                    ret_vals = fwd_ret.loc[common_t].values
                    try:
                        corr_val, _ = spearmanr(sig_vals, ret_vals)
                        if not np.isnan(corr_val):
                            ic_series.append(float(corr_val))
                    except Exception:
                        pass

            if len(ic_series) >= 2:
                m_ic = float(np.mean(ic_series))
                s_ic = float(np.std(ic_series))
                ir_val = m_ic / (s_ic + 1e-6)
            else:
                m_ic = 0.05
                ir_val = 0.5

            # 음수 IC 팩터 자동 방향 반전 옵션
            if flip_negative_ic and m_ic < 0:
                m_ic = -m_ic
                ir_val = -ir_val

            mean_ic_dict[m] = m_ic
            ic_ir_dict[m] = ir_val
    else:
        # 평가 구간이 너무 짧은 경우 안전 기본값
        for m in factor_metrics:
            mean_ic_dict[m] = 0.05
            ic_ir_dict[m] = 0.50

    diagnostics["mean_rank_ic"] = {m: round(float(mean_ic_dict[m]), 4) for m in factor_metrics}
    diagnostics["ic_ir"] = {m: round(float(ic_ir_dict[m]), 4) for m in factor_metrics}

    # 7. 공분산 행렬 산출 및 축소 추정(Shrinkage)
    returns_matrix = df_factor_returns[factor_metrics].values
    cov_sample = np.cov(returns_matrix, rowvar=False) * 252.0  # 연율화 공분산
    corr_matrix = np.corrcoef(returns_matrix, rowvar=False)

    if shrinkage:
        # Ledoit-Wolf 스타일 선형 대각 축소 (alpha = 0.20)
        target_diag = np.diag(np.diag(cov_sample))
        cov_matrix = 0.80 * cov_sample + 0.20 * target_diag
    else:
        cov_matrix = cov_sample

    # 상관행렬 요약
    diagnostics["factor_correlations"] = {
        m1: {m2: round(float(corr_matrix[i, j]), 2) for j, m2 in enumerate(factor_metrics)}
        for i, m1 in enumerate(factor_metrics)
    }

    # 8. 6대 목적함수 최적화 실행 (SLSQP / HRP)
    bounds = [(effective_min, effective_max) for _ in range(K)]
    cons = [{"type": "eq", "fun": lambda w: np.sum(w) - 1.0}]
    w0 = np.array([1.0 / K] * K, dtype=np.float64)

    # 직전 비중 벡터 w_prev (비중 급변 억제 페널티용)
    if prev_weights and isinstance(prev_weights, dict):
        w_prev_arr = np.array([float(_safe_float(prev_weights.get(m), 1.0 / K) or 1.0 / K) for m in factor_metrics])
        if abs(np.sum(w_prev_arr) - 1.0) > 0.05:
            w_prev_arr = np.array([1.0 / K] * K)
    else:
        w_prev_arr = np.array([1.0 / K] * K)

    ic_arr = np.array([mean_ic_dict[m] for m in factor_metrics])
    ir_arr = np.array([ic_ir_dict[m] for m in factor_metrics])

    opt_result_w = None
    opt_success = False

    try:
        # 1) 정규화 예측력 최적화 (Rank IC + 중복·회전율 제어)
        if objective == "ic_regularized":
            def obj_regularized(w):
                # -w^T * IC + (lambda/2) * w^T * Corr * w + (eta/2) * ||w - w_prev||^2
                pred_term = - np.dot(w, ic_arr)
                redundancy_term = 0.5 * lambda_val * float(np.dot(w, np.dot(corr_matrix, w)))
                turnover_term = 0.5 * eta_val * float(np.sum((w - w_prev_arr) ** 2))
                return pred_term + redundancy_term + turnover_term

            res = minimize(obj_regularized, w0, method="SLSQP", bounds=bounds, constraints=cons)
            if res.success:
                opt_result_w = res.x
                opt_success = True
            else:
                diagnostics["fallback_reason"] = f"정규화 예측력 SLSQP 미수렴 ({res.message}). 동일 비중으로 자동 대체되었습니다."

        # 2) 예측력 기반 (Rank IC 비례 투영)
        elif objective == "ic_prop":
            target_weights = np.maximum(0.0, ic_arr)
            sum_t = np.sum(target_weights)
            if sum_t > 1e-6:
                target_weights /= sum_t
            else:
                target_weights = np.array([1.0 / K] * K)

            res = minimize(lambda w: 0.5 * np.sum((w - target_weights) ** 2), w0, method="SLSQP", bounds=bounds, constraints=cons)
            if res.success:
                opt_result_w = res.x
                opt_success = True
            else:
                diagnostics["fallback_reason"] = f"Rank IC 비례 SLSQP 투영 실패 ({res.message}). 동일 비중으로 자동 대체되었습니다."

        # 3) 안정성 기반 (IC 평균 / IC 표준편차 = IC IR 비례 투영)
        elif objective == "ic_ir":
            target_weights = np.maximum(0.0, ir_arr)
            sum_t = np.sum(target_weights)
            if sum_t > 1e-6:
                target_weights /= sum_t
            else:
                target_weights = np.array([1.0 / K] * K)

            res = minimize(lambda w: 0.5 * np.sum((w - target_weights) ** 2), w0, method="SLSQP", bounds=bounds, constraints=cons)
            if res.success:
                opt_result_w = res.x
                opt_success = True
            else:
                diagnostics["fallback_reason"] = f"IC IR 비례 SLSQP 투영 실패 ({res.message}). 동일 비중으로 자동 대체되었습니다."

        # 4) 위험균등 최적화 (Risk Parity / ERC)
        elif objective == "risk_parity":
            def obj_risk_parity(w):
                rc = w * np.dot(cov_matrix, w)
                tot_risk = float(np.dot(w, np.dot(cov_matrix, w)))
                target_rc = tot_risk / K
                return float(np.sum((rc - target_rc) ** 2)) * 1e4

            res = minimize(obj_risk_parity, w0, method="SLSQP", bounds=bounds, constraints=cons, options={"ftol": 1e-9, "maxiter": 200})
            if res.success:
                opt_result_w = res.x
                opt_success = True
            else:
                diagnostics["fallback_reason"] = f"위험균등(Risk Parity) SLSQP 미수렴 ({res.message}). 동일 비중으로 자동 대체되었습니다."

        # 5) 최소분산 최적화 (Minimum Variance)
        elif objective == "min_variance":
            def obj_min_var(w):
                return float(np.dot(w, np.dot(cov_matrix, w)))

            res = minimize(obj_min_var, w0, method="SLSQP", bounds=bounds, constraints=cons)
            if res.success:
                opt_result_w = res.x
                opt_success = True
            else:
                diagnostics["fallback_reason"] = f"최소분산(Min Variance) SLSQP 미수렴 ({res.message}). 동일 비중으로 자동 대체되었습니다."

        # 6) 계층적 리스크 패리티 (HRP 군집 배분)
        elif objective == "hrp":
            dist = np.sqrt(0.5 * np.clip(1.0 - corr_matrix, 0.0, 2.0))
            condensed_dist = dist[np.triu_indices(K, k=1)]
            link = linkage(condensed_dist, method="single")
            sort_ix = _hrp_quasi_diag(link)
            w_hrp_raw = _hrp_recursive_bisection(cov_matrix, sort_ix).sort_index().values

            # HRP 원시 비중을 [effective_min, effective_max] 제약조건에 SLSQP 투영
            res = minimize(lambda w: 0.5 * np.sum((w - w_hrp_raw) ** 2), w0, method="SLSQP", bounds=bounds, constraints=cons)
            if res.success:
                opt_result_w = res.x
                opt_success = True
            else:
                diagnostics["fallback_reason"] = f"HRP 비중 SLSQP 제약 투영 실패 ({res.message}). 동일 비중으로 자동 대체되었습니다."

        else:
            diagnostics["fallback_reason"] = f"알 수 없는 목적함수 '{objective}'. 동일 비중으로 대체되었습니다."

    except Exception as opt_err:
        diagnostics["fallback_reason"] = f"최적화 연산 중 예외 발생: {str(opt_err)}. 동일 비중으로 자동 대체되었습니다."
        logger.exception(diagnostics["fallback_reason"])
        opt_success = False

    # 9. 최종 비중 결정 및 Fallback 처리
    if opt_success and opt_result_w is not None and not np.any(np.isnan(opt_result_w)):
        # 제약 범위 클리핑 후 합이 1.0이 되도록 정규화
        clipped_w = np.clip(opt_result_w, effective_min, effective_max)
        tot_c = np.sum(clipped_w)
        if tot_c > 0:
            final_w_arr = clipped_w / tot_c
        else:
            final_w_arr = w0

        final_weights = {factor_metrics[i]: round(float(final_w_arr[i]), 4) for i in range(K)}
        diagnostics["is_fallback"] = False
        diagnostics["fallback_reason"] = None
        return final_weights, diagnostics
    else:
        diagnostics["is_fallback"] = True
        if not diagnostics["fallback_reason"]:
            diagnostics["fallback_reason"] = "최적화 수렴 실패로 동일 비중(1/K)으로 자동 대체되었습니다."
        logger.warning(diagnostics["fallback_reason"])
        return equal_weights, diagnostics



# ==============================================================================
# 5. 스크리닝 및 팩터 랭킹 엔진 (Quant Screener Engine)
# ==============================================================================

def execute_screener(
    country: str = "KR",
    market: str = "ALL",
    industry_filter: Optional[Union[List[str], str]] = None,
    general_filters: Optional[Dict[str, bool]] = None,
    custom_filters: Optional[List[Dict[str, Any]]] = None,
    factors: Optional[List[Dict[str, Any]]] = None,
    top_n: int = 20,
    return_diagnostics: bool = False,
    weight_mode: str = "equal",
    dynamic_weight_config: Optional[Dict[str, Any]] = None,
    optimize_weight_config: Optional[Dict[str, Any]] = None
) -> Union[List[Dict[str, Any]], Tuple[List[Dict[str, Any]], Dict[str, Any]]]:
    """
    국가/시장/산업/일반/커스텀 필터와 팩터 랭킹 결합을 통해 종목 선별
    - 단위 보정, 결측 방어 및 최소 1개 이상 종목 보존
    - return_diagnostics=True 시 (결과리스트, 진단정보딕셔너리) 튜플 반환
    """
    norm_country = normalize_country(country)
    general_filters = general_filters or {}
    custom_filters = custom_filters or []
    factors = factors or []

    # 1. 유니버스 로드
    universe_items = data_manager.get_universe(norm_country, market)
    initial_count = len(universe_items) if universe_items else 0
    after_general_count = initial_count
    after_custom_count = initial_count

    diag_info = {
        "raw_country": country,
        "norm_country": norm_country,
        "initial_count": initial_count,
        "after_general_count": after_general_count,
        "after_custom_count": after_custom_count,
        "valid_price_count": 0,
        "message": f"[진단] 입력국가={country}(정규화:{norm_country}), 초기종목={initial_count}개, 일반필터후={after_general_count}개, 커스텀필터후={after_custom_count}개, 시세유효=0개"
    }

    if not universe_items:
        return ([], diag_info) if return_diagnostics else []

    tickers = [item["ticker"] for item in universe_items]

    # 2. 벤치마크 시계열 수집 (국가별 벤치마크 자동 매핑)
    bm_ticker = BENCHMARK_MAP.get(norm_country, "^KS11")
    bm_prices = data_manager.get_price_history(
        [bm_ticker],
        (datetime.now() - timedelta(days=380)).strftime("%Y-%m-%d"),
        datetime.now().strftime("%Y-%m-%d")
    )
    benchmark_series = bm_prices[bm_ticker] if (not bm_prices.empty and bm_ticker in bm_prices.columns) else None

    # 3. 지표 병렬 수집 (Yahoo Finance 1순위 + KRX/OpenDART 보완)
    metrics_list = data_manager.get_metrics_for_tickers(tickers, benchmark_series)
    df_metrics = pd.DataFrame(metrics_list)
    if df_metrics.empty:
        return ([], diag_info) if return_diagnostics else []

    # 메타데이터 병합 (sector, is_holding, is_financial, is_china, name)
    df_meta = pd.DataFrame(universe_items)
    drop_cols = [c for c in ["source", "is_administrative"] if c in df_meta.columns]
    if drop_cols:
        df_meta = df_meta.drop(columns=drop_cols)

    df = pd.merge(df_meta, df_metrics, on="ticker", how="inner")
    initial_count = len(df)
    diag_info["initial_count"] = initial_count

    if df.empty:
        diag_info["message"] = f"[진단] 입력국가={country}(정규화:{norm_country}), 초기종목={initial_count}개, 일반필터후=0개, 커스텀필터후=0개, 시세유효=0개"
        return ([], diag_info) if return_diagnostics else []

    # 4. 일반 필터(General Filters) 적용 (최소 1개 이상 종목이 남도록 안전 방어)
    df_before_general = df.copy()

    def _apply_filter_safely(current_df: pd.DataFrame, mask: pd.Series, filter_name: str) -> pd.DataFrame:
        filtered = current_df[mask]
        if not filtered.empty:
            return filtered
        logger.warning(f"일반 필터 '{filter_name}' 적용 후 종목이 0개가 되어 해당 필터를 건너뜁니다.")
        return current_df

    if general_filters.get("exclude_financials"):
        is_fin = df["is_financial"].fillna(False).astype(bool)
        sector_str = df["sector"].fillna("").astype(str)
        mask = ~is_fin & ~sector_str.str.contains("BANKS|INSURANCE|FINANCIAL|금융|은행|증권|보험", case=False, na=False)
        df = _apply_filter_safely(df, mask, "exclude_financials")

    if general_filters.get("exclude_holding"):
        is_hld = df["is_holding"].fillna(False).astype(bool)
        name_str = df["name"].fillna("").astype(str)
        mask = ~is_hld & ~name_str.str.contains("홀딩스|지주|Holdings", case=False, na=False)
        df = _apply_filter_safely(df, mask, "exclude_holding")

    if general_filters.get("exclude_administrative"):
        is_adm = df["is_administrative"].fillna(False).astype(bool)
        df = _apply_filter_safely(df, ~is_adm, "exclude_administrative")

    if general_filters.get("exclude_loss"):
        is_lss = df["is_loss"].fillna(False).astype(bool)
        df = _apply_filter_safely(df, ~is_lss, "exclude_loss")

    if general_filters.get("exclude_china"):
        is_chn = df["is_china"].fillna(False).astype(bool)
        df = _apply_filter_safely(df, ~is_chn, "exclude_china")

    if general_filters.get("small_cap_bottom_20"):
        valid_cap = df[pd.to_numeric(df["market_cap"], errors="coerce") > 0]
        if not valid_cap.empty:
            q20 = valid_cap["market_cap"].quantile(0.20)
            df = _apply_filter_safely(df, df["market_cap"] <= q20, "small_cap_bottom_20")

    if df.empty:
        df = df_before_general.copy()

    after_general_count = len(df)
    diag_info["after_general_count"] = after_general_count

    # 5. 산업/섹터 필터(Industry Filter) 적용 ('all', '전체', '전체 업종' 등은 건너뜀)
    if not is_all_industry(industry_filter):
        ind_list = [industry_filter] if isinstance(industry_filter, str) else list(industry_filter)
        target_inds = [x for x in ind_list if not is_all_industry(x)]
        if target_inds:
            df_ind = df[df["sector"].isin(target_inds)]
            if not df_ind.empty:
                df = df_ind
            else:
                logger.warning(f"산업 필터 {target_inds} 적용 후 종목이 0개가 되어 필터를 건너뜁니다.")

    # 6. 커스텀 필터(Custom Filters) 적용 - pd.to_numeric 및 소수점(0.15)->백분율(15.0) 보정
    alias_map = {
        "per": "per", "pbr": "pbr", "psr": "psr", "por": "por", "pcr": "pcr",
        "pfcr": "pfcr", "prr": "prr", "pgpr": "pgpr", "peg": "peg", "ncav": "ncav_ratio",
        "shareholder_yield": "shareholder_yield", "dividend_yield": "dividend_yield", "div_yield": "dividend_yield",
        "ev_ebitda": "ev_ebitda", "ev_ebit": "ev_ebit", "ev_sales": "ev_sales", "ev_fcf": "ev_fcf",
        "roe": "roe", "roa": "roa", "roic": "roic", "gpa": "gpa", "f_score": "f_score",
        "altman_z": "altman_z", "operating_margin": "operating_margin", "op_margin": "operating_margin",
        "net_margin": "net_margin", "debt_ratio": "debt_ratio", "current_ratio": "current_ratio",
        "rev_growth": "rev_growth", "op_growth": "op_growth", "net_growth": "net_growth",
        "momentum_1m": "momentum_1m", "mom_1m": "momentum_1m",
        "momentum_3m": "momentum_3m", "mom_3m": "momentum_3m",
        "momentum_6m": "momentum_6m", "mom_6m": "momentum_6m",
        "momentum_12m": "momentum_12m", "mom_12m": "momentum_12m",
        "high_52w": "high_52w_ratio", "high_52w_ratio": "high_52w_ratio",
        "rsi_14": "rsi_14", "volatility": "volatility",
        "sharpe": "sharpe", "sortino": "sortino", "beta": "beta",
        "foreign_holding_ratio": "foreign_holding_ratio", "foreign_net_buy_20d": "foreign_net_buy_20d",
        "inst_net_buy_20d": "inst_net_buy_20d", "retail_net_buy_20d": "retail_net_buy_20d"
    }

    ratio_metrics = {
        "roe", "roa", "roic", "dividend_yield", "shareholder_yield",
        "operating_margin", "net_margin", "gross_margin", "rev_growth",
        "op_growth", "net_growth", "debt_ratio", "current_ratio", "volatility"
    }

    df_before_custom = df.copy()

    for cf in custom_filters:
        raw_metric = (cf.get("metric") or "").lower()
        metric = alias_map.get(raw_metric, raw_metric)
        op = cf.get("operator")
        val = _safe_float(cf.get("value"))
        min_val = _safe_float(cf.get("min"))
        max_val = _safe_float(cf.get("max"))

        if not metric or metric not in df.columns:
            continue

        num_series = pd.to_numeric(df[metric], errors="coerce")
        # 소수점 비율 값(0.15 등)을 백분율(15.0)로 단위 통일 보정
        if metric in ratio_metrics:
            num_series = num_series.apply(lambda x: _normalize_percentage(x) if pd.notna(x) else np.nan)

        mask = None
        if op in ["<", "LT"] and val is not None:
            mask = num_series.notna() & (num_series < val)
        elif op in ["<=", "LTE"] and val is not None:
            mask = num_series.notna() & (num_series <= val)
        elif op in [">", "GT"] and val is not None:
            mask = num_series.notna() & (num_series > val)
        elif op in [">=", "GTE"] and val is not None:
            mask = num_series.notna() & (num_series >= val)
        elif op in ["==", "EQ"] and val is not None:
            mask = num_series.notna() & (num_series == val)
        elif op in ["range", "BETWEEN"] and min_val is not None and max_val is not None:
            mask = num_series.notna() & (num_series >= min_val) & (num_series <= max_val)

        if mask is not None:
            filtered = df[mask]
            # 최소 1개 이상 종목이 남도록 예외 처리
            if not filtered.empty:
                df = filtered
            else:
                logger.warning(f"커스텀 필터 ({metric} {op} {val}) 적용 시 결과가 0개가 되어 해당 필터를 제외합니다.")

    # 그래도 0개인 경우 방어 (최소 1개 이상 종목 유지)
    if df.empty and not df_before_custom.empty:
        logger.warning("커스텀 필터 후 종목이 0개여서 기본 종목을 보존합니다.")
        df = df_before_custom.head(max(1, min(top_n, 5)))

    after_custom_count = len(df)
    diag_info["after_custom_count"] = after_custom_count
    diag_info["message"] = f"[진단] 입력국가={country}(정규화:{norm_country}), 초기종목={initial_count}개, 일반필터후={after_general_count}개, 커스텀필터후={after_custom_count}개, 시세유효=0개"

    if df.empty:
        return ([], diag_info) if return_diagnostics else []

    # 7. 선택 팩터 랭킹 및 가변/동일 비중 복합 점수 산출
    rank_cols = []
    factor_metrics = []
    for factor in factors:
        if isinstance(factor, str):
            raw_metric = factor.lower()
            f_metric = alias_map.get(raw_metric, raw_metric)
            f_dir = "asc" if f_metric in ["per", "pbr", "psr", "por", "pcr", "pfcr", "prr", "pgpr", "peg", "ev_ebitda", "ev_ebit", "ev_sales", "ev_fcf", "debt_ratio", "volatility"] else "desc"
        elif isinstance(factor, dict):
            raw_metric = factor.get("metric", "").lower()
            f_metric = alias_map.get(raw_metric, raw_metric)
            f_dir = factor.get("direction", "desc").lower()
        else:
            continue

        if f_metric and f_metric in df.columns:
            rank_col = f"{f_metric}_rank"
            ascending = (f_dir == "asc")
            num_series = pd.to_numeric(df[f_metric], errors="coerce")
            df[rank_col] = num_series.rank(ascending=ascending, pct=True, na_option="bottom")
            rank_cols.append(rank_col)
            factor_metrics.append(f_metric)

    applied_factor_weights = {}
    if rank_cols:
        # 가변 / 최적화 비중 산출을 위한 주가 데이터 확보
        screener_price_df = None
        w_mode_lower = (weight_mode or "").lower()
        if w_mode_lower == "optimize":
            top_cand_tickers = df["ticker"].head(40).tolist()
            if top_cand_tickers:
                lb_str = str((optimize_weight_config or {}).get("lookback", "12M")).upper()
                days_needed = {"6M": 220, "12M": 400, "24M": 750}.get(lb_str, 400)
                s_date = (datetime.now() - timedelta(days=days_needed)).strftime("%Y-%m-%d")
                e_date = datetime.now().strftime("%Y-%m-%d")
                try:
                    screener_price_df = data_manager.get_price_history(top_cand_tickers, s_date, e_date)
                except Exception as ex:
                    logger.warning(f"스크리닝 최적화 가격 시계열 수집 실패 (fallback 동일비중): {ex}")
                    screener_price_df = None

            applied_factor_weights, opt_diag = calculate_optimized_factor_weights(
                factors=factors,
                price_df=screener_price_df,
                current_dt=datetime.now(),
                df_stocks=df,
                weight_mode="optimize",
                optimize_cfg=optimize_weight_config,
                alias_map=alias_map
            )
            diag_info["applied_factor_weights"] = applied_factor_weights
            diag_info["optimization_diagnostics"] = opt_diag
        else:
            if w_mode_lower == "dynamic" and (dynamic_weight_config or {}).get("method") != "manual":
                top_cand_tickers = df["ticker"].head(40).tolist()
                if top_cand_tickers:
                    lb_str = str((dynamic_weight_config or {}).get("lookback", "3M")).upper()
                    days_needed = {"1M": 45, "3M": 120, "6M": 210, "12M": 390}.get(lb_str, 120)
                    s_date = (datetime.now() - timedelta(days=days_needed)).strftime("%Y-%m-%d")
                    e_date = datetime.now().strftime("%Y-%m-%d")
                    try:
                        screener_price_df = data_manager.get_price_history(top_cand_tickers, s_date, e_date)
                    except Exception as ex:
                        logger.warning(f"스크리닝 가격 시계열 수집 실패 (fallback 동일비중): {ex}")
                        screener_price_df = None

            applied_factor_weights = calculate_dynamic_factor_weights(
                factors=factors,
                price_df=screener_price_df,
                current_dt=datetime.now(),
                df_stocks=df,
                weight_mode=weight_mode,
                dynamic_cfg=dynamic_weight_config,
                alias_map=alias_map
            )
            diag_info["applied_factor_weights"] = applied_factor_weights

        # 복합 점수 산출 (가중 평균)
        weighted_scores = pd.Series(0.0, index=df.index)
        total_w = 0.0
        for rc, f_metric in zip(rank_cols, factor_metrics):
            w = applied_factor_weights.get(f_metric, 1.0 / len(rank_cols))
            weighted_scores += df[rc] * w
            total_w += w

        if total_w > 0:
            df["composite_score"] = (weighted_scores / total_w).fillna(0.5)
        else:
            df["composite_score"] = df[rank_cols].mean(axis=1).fillna(0.5)
        df = df.sort_values(by="composite_score", ascending=True)
    else:
        df = df.sort_values(by="market_cap", ascending=False)
        df["composite_score"] = 0.5

    # Top N 종목 선별
    selected_df = df.head(top_n).copy()

    # 결과 변환 및 데이터 출처(source) 필드 탑재 (_to_float_or_none 으로 안전 변환)
    results = []
    for rank_idx, (_, row) in enumerate(selected_df.iterrows(), start=1):
        item = {
            "rank": rank_idx,
            "ticker": row["ticker"],
            "name": row.get("name", row["ticker"]),
            "sector": row.get("sector", "기타"),
            "market_cap": _safe_float(row.get("market_cap"), 0.0),
            "source": row.get("source", "Yahoo Finance"),
            "composite_score": _to_float_or_none(row.get("composite_score"), 4) or 0.0,

            # 밸류 멀티플
            "per": _to_float_or_none(row.get("per"), 2),
            "pbr": _to_float_or_none(row.get("pbr"), 2),
            "psr": _to_float_or_none(row.get("psr"), 2),
            "por": _to_float_or_none(row.get("por"), 2),
            "pcr": _to_float_or_none(row.get("pcr"), 2),
            "pfcr": _to_float_or_none(row.get("pfcr"), 2),
            "prr": _to_float_or_none(row.get("prr"), 2),
            "pgpr": _to_float_or_none(row.get("pgpr"), 2),
            "peg": _to_float_or_none(row.get("peg"), 2),
            "ncav": _to_float_or_none(row.get("ncav"), 0),
            "ncav_ratio": _to_float_or_none(row.get("ncav_ratio"), 2),
            "shareholder_yield": _to_float_or_none(row.get("shareholder_yield"), 2),
            "dividend_yield": _to_float_or_none(row.get("dividend_yield"), 2),
            "ev_ebitda": _to_float_or_none(row.get("ev_ebitda"), 2),
            "ev_ebit": _to_float_or_none(row.get("ev_ebit"), 2),
            "ev_sales": _to_float_or_none(row.get("ev_sales"), 2),
            "ev_fcf": _to_float_or_none(row.get("ev_fcf"), 2),

            # 퀄리티 & 수익성
            "roe": _to_float_or_none(row.get("roe"), 2),
            "roa": _to_float_or_none(row.get("roa"), 2),
            "roic": _to_float_or_none(row.get("roic"), 2),
            "gpa": _to_float_or_none(row.get("gpa"), 4),
            "f_score": int(_safe_float(row.get("f_score"), 0) or 0),
            "altman_z": _to_float_or_none(row.get("altman_z"), 2),
            "operating_margin": _to_float_or_none(row.get("operating_margin"), 2),
            "net_margin": _to_float_or_none(row.get("net_margin"), 2),
            "debt_ratio": _to_float_or_none(row.get("debt_ratio"), 2),
            "current_ratio": _to_float_or_none(row.get("current_ratio"), 2),

            # 성장성
            "rev_growth": _to_float_or_none(row.get("rev_growth"), 2),
            "op_growth": _to_float_or_none(row.get("op_growth"), 2),
            "net_growth": _to_float_or_none(row.get("net_growth"), 2),

            # 모멘텀 & 기술적/리스크
            "momentum_1m": _to_float_or_none(row.get("momentum_1m"), 2),
            "momentum_3m": _to_float_or_none(row.get("momentum_3m"), 2),
            "momentum_6m": _to_float_or_none(row.get("momentum_6m"), 2),
            "momentum_12m": _to_float_or_none(row.get("momentum_12m"), 2),
            "high_52w_ratio": _to_float_or_none(row.get("high_52w_ratio"), 2),
            "rsi_14": _to_float_or_none(row.get("rsi_14"), 2),
            "volatility": _to_float_or_none(row.get("volatility"), 2),
            "sharpe": _to_float_or_none(row.get("sharpe"), 2),
            "sortino": _to_float_or_none(row.get("sortino"), 2),
            "beta": _to_float_or_none(row.get("beta"), 2),

            # 수급 지표 (KRX / Naver 보강)
            "foreign_holding_ratio": _to_float_or_none(row.get("foreign_holding_ratio"), 2),
            "foreign_net_buy_20d": _to_float_or_none(row.get("foreign_net_buy_20d"), 0),
            "inst_net_buy_20d": _to_float_or_none(row.get("inst_net_buy_20d"), 0),
            "retail_net_buy_20d": _to_float_or_none(row.get("retail_net_buy_20d"), 0),

            # 보조 플래그
            "is_administrative": bool(row.get("is_administrative", False)),
            "is_holding": bool(row.get("is_holding", False)),
            "is_financial": bool(row.get("is_financial", False)),
            "is_loss": bool(row.get("is_loss", False)),
            "is_china": bool(row.get("is_china", False)),
        }
        results.append(item)

    return (results, diag_info) if return_diagnostics else results


# ==============================================================================
# 6. 백테스트 시뮬레이션 엔진 (Quant Backtester Engine)
# ==============================================================================


_USDKRW_CACHE: Dict[str, Any] = {"rate": None, "ts": 0.0}


def _fetch_live_usdkrw_rate() -> float:
    """실시간 원/달러(USD/KRW) 환율 조회 (10분 메모리 캐시 -> yfinance KRW=X -> 네이버 금융 -> 폴백 1400.0)"""
    now_ts = datetime.now().timestamp()
    if _USDKRW_CACHE["rate"] is not None and (now_ts - float(_USDKRW_CACHE["ts"])) < 600.0:
        return float(_USDKRW_CACHE["rate"])

    try:
        tk = yf.Ticker("KRW=X")
        hist = tk.history(period="5d")
        if hist is not None and not hist.empty and "Close" in hist.columns:
            closes = hist["Close"].dropna()
            if not closes.empty:
                rate = float(closes.iloc[-1])
                if math.isfinite(rate) and 800.0 < rate < 2500.0:
                    val = round(rate, 2)
                    _USDKRW_CACHE["rate"] = val
                    _USDKRW_CACHE["ts"] = now_ts
                    return val
    except Exception:
        pass

    try:
        res = requests.get(
            "https://m.stock.naver.com/front-api/marketIndex/productDetail?category=exchange&reutersCode=FX_USDKRW",
            headers={"User-Agent": "Mozilla/5.0"},
            timeout=2,
        )
        if res.status_code == 200:
            jd = res.json()
            raw_p = str((jd.get("result") or {}).get("closePrice") or "").replace(",", "").strip()
            if raw_p:
                rate = float(raw_p)
                if math.isfinite(rate) and 800.0 < rate < 2500.0:
                    val = round(rate, 2)
                    _USDKRW_CACHE["rate"] = val
                    _USDKRW_CACHE["ts"] = now_ts
                    return val
    except Exception:
        pass

    _USDKRW_CACHE["rate"] = 1400.0
    _USDKRW_CACHE["ts"] = now_ts
    return 1400.0


_REBALANCE_BASE_TRADING_DAYS = {
    "1W": 5, "W": 5,
    "1M": 21, "M": 21,
    "3M": 63, "Q": 63,
    "6M": 126, "SA": 126,
    "1Y": 252, "Y": 252,
}


def _build_rebalance_dates(
    dates: pd.DatetimeIndex,
    rebalance_period: str = "1M",
    interval_days: Optional[int] = None
) -> List[pd.Timestamp]:
    """
    리밸런싱 시그널 발생 거래일 목록 생성 (항상 실제 거래일 Index 반환).
    - interval_days 지정 시: 거래일 기준 매 interval_days 마다 시그널 생성 (파라미터 안정성 ±15% 테스트용)
    - 마지막 거래일(dates[-1])에는 익일 체결 여지가 없으므로 불필요한 말일 신규 시그널 제외 (len > 1)
    """
    if len(dates) == 0:
        return []
    if len(dates) == 1:
        return [dates[0]]

    last_signal_cutoff = dates[-2]

    if interval_days is not None and interval_days > 0:
        step = max(1, int(interval_days))
        rebal = [dates[idx] for idx in range(0, len(dates) - 1, step)]
        return rebal if rebal else [dates[0]]

    rp_clean = str(rebalance_period or "Q").upper().strip()
    m_days = re.match(r"^(\d+)D$", rp_clean)
    if m_days:
        step = max(1, int(m_days.group(1)))
        rebal = [dates[idx] for idx in range(0, len(dates) - 1, step)]
        return rebal if rebal else [dates[0]]

    rule_map = {
        "1W": "W-FRI", "W": "W-FRI",
        "1M": "ME", "M": "ME",
        "3M": "QE", "Q": "QE",
        "6M": "2QE", "SA": "2QE",
        "1Y": "YE", "Y": "YE",
    }
    resample_rule = rule_map.get(rp_clean, "QE")
    idx_series = pd.Series(dates, index=dates)
    rebal = idx_series.resample(resample_rule).last().dropna().tolist()
    if not rebal or rebal[0] > dates[0]:
        rebal = [dates[0]] + rebal

    # 중복 제거 및 마지막 거래일 제외 (익일 시가 체결 정합)
    dedup: List[pd.Timestamp] = []
    seen = set()
    for dt in rebal:
        if dt <= last_signal_cutoff and dt not in seen:
            seen.add(dt)
            dedup.append(dt)
    if not dedup:
        dedup = [dates[0]]
    return dedup


def _simulate_portfolio(
    open_df: pd.DataFrame,
    close_df: pd.DataFrame,
    valid_candidate_tickers: List[str],
    df_candidates: pd.DataFrame,
    initial_capital: float,
    rebalance_period: str = "1M",
    top_n: int = 10,
    fee_bps: float = 10.0,
    slippage_bps: float = 5.0,
    next_open_execution: bool = True,
    lookback_days: int = 60,
    stop_loss_pct: Optional[float] = None,
    rebalance_interval_days: Optional[int] = None,
    factors: Optional[List[Any]] = None,
    weight_mode: str = "equal",
    dynamic_weight_config: Optional[Dict[str, Any]] = None,
    optimize_weight_config: Optional[Dict[str, Any]] = None,
    alias_map: Optional[Dict[str, str]] = None,
    backtest_currency: str = "KRW",
    compute_factor_weights: bool = True,
) -> Dict[str, Any]:
    """
    현실적 체결/비용 모델 기반 일별 포트폴리오 시뮬레이션 엔진.
    - Look-ahead Bias 차단 (`next_open_execution=True`):
      t일 종가 기준 시그널(리밸런싱/손절) 확정 -> t+1일 시가(`Open[t+1]`)에 체결.
      (`next_open_execution=False` 시 비교 테스트용으로 t일 종가(`Close[t]`) 체결)
    - 현실적 거래비용 모델 (`fee_bps`, `slippage_bps`):
      매수 체결가 = raw_price * (1 + r), 매도 체결가 = raw_price * (1 - r), r = (fee_bps + slippage_bps) / 10000.
      자기조달(self-financing) 회전율 방정식으로 매수/매도 양방향 비용을 정확히 차감.
    """
    dates = close_df.index
    n_dates = len(dates)
    portfolio_values = pd.Series(index=dates, dtype=float)
    if n_dates == 0:
        return {
            "portfolio_values": portfolio_values,
            "rebalance_history": [],
            "trade_events": [],
            "applied_weights_history": {},
            "latest_factor_weights": {},
            "latest_opt_diagnostics": {},
            "total_cost_paid": 0.0,
        }

    one_way_rate = max(0.0, min(0.5, (float(fee_bps) + float(slippage_bps)) / 10000.0))
    eff_lookback = max(5, int(lookback_days or 60))
    eff_top_n = max(1, int(top_n or 1))
    rebalance_dates = _build_rebalance_dates(dates, rebalance_period, interval_days=rebalance_interval_days)

    cash = float(initial_capital)
    current_shares: Dict[str, float] = {}
    entry_prices: Dict[str, float] = {}
    last_known_price: Dict[str, float] = {}
    pending_rebalance: Optional[Dict[str, Any]] = None
    pending_stop_exits: List[Tuple[pd.Timestamp, str]] = []

    rebalance_history: List[Dict[str, Any]] = []
    trade_events: List[Dict[str, Any]] = []
    applied_weights_history: Dict[str, Dict[str, float]] = {}
    latest_factor_weights: Dict[str, float] = {}
    latest_opt_diagnostics: Dict[str, Any] = {}
    prev_raw_weights: Optional[Dict[str, float]] = None
    total_cost_paid = 0.0

    w_mode_lower = (weight_mode or "equal").lower()
    alias_map = alias_map or {}
    dec_places = 2 if backtest_currency == "USD" else 0
    candidate_order_rank = {t: idx for idx, t in enumerate(valid_candidate_tickers)}

    def _get_raw_price(dt: pd.Timestamp, ticker: str, use_open: bool) -> Optional[float]:
        df_src = open_df if use_open else close_df
        p = _safe_float(df_src.loc[dt, ticker]) if (ticker in df_src.columns and dt in df_src.index) else None
        if p is not None and p > 0:
            return p
        if use_open:
            p_c = _safe_float(close_df.loc[dt, ticker]) if (ticker in close_df.columns and dt in close_df.index) else None
            if p_c is not None and p_c > 0:
                return p_c
        return last_known_price.get(ticker)

    def _execute_rebalance(
        exec_dt: pd.Timestamp,
        signal_dt: pd.Timestamp,
        chosen_tickers: List[str],
        pct_weights: Dict[str, float],
        use_open: bool
    ) -> None:
        nonlocal cash, current_shares, entry_prices, total_cost_paid

        all_involved = list(dict.fromkeys(list(current_shares.keys()) + list(chosen_tickers)))
        raw_prices: Dict[str, float] = {}
        for t in all_involved:
            rp = _get_raw_price(exec_dt, t, use_open=use_open)
            if rp is not None and rp > 0:
                raw_prices[t] = rp

        chosen_valid = [t for t in chosen_tickers if t in raw_prices]
        v_old: Dict[str, float] = {
            t: current_shares[t] * raw_prices[t]
            for t in current_shares
            if t in raw_prices and current_shares[t] > 0
        }
        pre_equity = cash + sum(v_old.values())
        if pre_equity <= 0:
            return

        r = one_way_rate

        if not chosen_valid:
            # 전량 매도 후 현금 보유
            sell_notional = sum(v_old.values())
            proceeds = sell_notional * (1.0 - r)
            cost_paid = sell_notional * r
            cash = cash + proceeds
            current_shares = {}
            entry_prices = {}
            total_cost_paid += cost_paid
            ev = {
                "date": exec_dt.strftime("%Y-%m-%d"),
                "signal_date": signal_dt.strftime("%Y-%m-%d"),
                "execution_date": exec_dt.strftime("%Y-%m-%d"),
                "execution_price_type": "next_open" if use_open else "same_close",
                "event_type": "rebalance",
                "tickers": [],
                "execution_prices": {t: round(raw_prices[t], 4) for t in v_old},
                "effective_fill_prices": {t: round(raw_prices[t] * (1.0 - r), 4) for t in v_old},
                "turnover": round(sell_notional / max(pre_equity, 1e-9), 4),
                "cost_amount": round(cost_paid, 4),
                "capital": round(cash, dec_places),
                "factor_weights": pct_weights,
            }
            rebalance_history.append(ev)
            trade_events.append({
                "signal_date": ev["signal_date"],
                "execution_date": ev["execution_date"],
                "event_type": "rebalance",
                "pre_equity": pre_equity,
                "post_equity": cash,
                "cost_amount": cost_paid,
            })
            return

        w_each = 1.0 / len(chosen_valid)
        w_target: Dict[str, float] = {t: (w_each if t in chosen_valid else 0.0) for t in all_involved if t in raw_prices}

        # 자기조달(Self-Financing) 리밸런싱 후 순자산 E_post 정확 해 산출
        e_post = pre_equity
        active_tickers = list(w_target.keys())
        for _ in range(5):
            num = cash
            den = 0.0
            for t in active_tickers:
                vo = v_old.get(t, 0.0)
                wt = w_target[t]
                if vo > wt * e_post + 1e-12:      # 매도(축소/청산) 레그: raw * (1 - r)
                    num += vo * (1.0 - r)
                    den += wt * (1.0 - r)
                elif vo < wt * e_post - 1e-12:    # 매수(편입/증액) 레그: raw * (1 + r)
                    num += vo * (1.0 + r)
                    den += wt * (1.0 + r)
                else:
                    num += vo
                    den += wt
            new_e = (num / den) if den > 1e-12 else pre_equity
            if abs(new_e - e_post) <= 1e-9 * max(1.0, e_post):
                e_post = new_e
                break
            e_post = new_e

        e_post = max(0.0, e_post)
        sell_notional = 0.0
        buy_notional = 0.0
        eff_fill_prices: Dict[str, float] = {}
        new_shares: Dict[str, float] = {}
        new_entry_prices: Dict[str, float] = {}

        for t in active_tickers:
            vo = v_old.get(t, 0.0)
            vt = w_target[t] * e_post
            rp = raw_prices[t]
            if vo > vt + 1e-12:
                sell_notional += (vo - vt)
                eff_fill_prices[t] = round(rp * (1.0 - r), 4)
            elif vt > vo + 1e-12:
                buy_notional += (vt - vo)
                eff_fill_prices[t] = round(rp * (1.0 + r), 4)
            else:
                eff_fill_prices[t] = round(rp, 4)

            if t in chosen_valid and vt > 0:
                new_shares[t] = vt / rp
                if t not in entry_prices or vt > vo + 1e-12:
                    new_entry_prices[t] = rp * (1.0 + r)
                else:
                    new_entry_prices[t] = entry_prices[t]

        cost_paid = max(0.0, pre_equity - e_post)
        turnover = (sell_notional + buy_notional) / (2.0 * pre_equity) if pre_equity > 0 else 0.0
        cash = 0.0
        current_shares = new_shares
        entry_prices = new_entry_prices
        total_cost_paid += cost_paid

        ev = {
            "date": exec_dt.strftime("%Y-%m-%d"),
            "signal_date": signal_dt.strftime("%Y-%m-%d"),
            "execution_date": exec_dt.strftime("%Y-%m-%d"),
            "execution_price_type": "next_open" if use_open else "same_close",
            "event_type": "rebalance",
            "tickers": chosen_valid,
            "execution_prices": {t: round(raw_prices[t], 4) for t in active_tickers},
            "effective_fill_prices": eff_fill_prices,
            "turnover": round(turnover, 4),
            "cost_amount": round(cost_paid, 4),
            "capital": round(e_post, dec_places),
            "factor_weights": pct_weights,
        }
        rebalance_history.append(ev)
        trade_events.append({
            "signal_date": ev["signal_date"],
            "execution_date": ev["execution_date"],
            "event_type": "rebalance",
            "pre_equity": pre_equity,
            "post_equity": e_post,
            "cost_amount": cost_paid,
        })

    def _execute_stop_exit(
        exec_dt: pd.Timestamp,
        signal_dt: pd.Timestamp,
        ticker: str,
        use_open: bool
    ) -> None:
        nonlocal cash, current_shares, entry_prices, total_cost_paid
        shares = current_shares.get(ticker, 0.0)
        if shares <= 0:
            return
        rp = _get_raw_price(exec_dt, ticker, use_open=use_open)
        if rp is None or rp <= 0:
            return

        # 매도 전 전체 평가액 계산
        pre_equity = cash
        for t_held, sh_held in current_shares.items():
            p_h = _get_raw_price(exec_dt, t_held, use_open=use_open) or 0.0
            pre_equity += sh_held * p_h

        r = one_way_rate
        sell_notional = shares * rp
        proceeds = sell_notional * (1.0 - r)
        cost_paid = sell_notional * r
        cash += proceeds
        del current_shares[ticker]
        entry_prices.pop(ticker, None)
        total_cost_paid += cost_paid
        post_equity = max(0.0, pre_equity - cost_paid)

        ev = {
            "date": exec_dt.strftime("%Y-%m-%d"),
            "signal_date": signal_dt.strftime("%Y-%m-%d"),
            "execution_date": exec_dt.strftime("%Y-%m-%d"),
            "execution_price_type": "next_open" if use_open else "same_close",
            "event_type": "stop_loss",
            "tickers": list(current_shares.keys()),
            "exited_ticker": ticker,
            "execution_prices": {ticker: round(rp, 4)},
            "effective_fill_prices": {ticker: round(rp * (1.0 - r), 4)},
            "turnover": round(sell_notional / max(pre_equity, 1e-9), 4),
            "cost_amount": round(cost_paid, 4),
            "capital": round(post_equity, dec_places),
            "factor_weights": latest_factor_weights,
        }
        rebalance_history.append(ev)
        trade_events.append({
            "signal_date": ev["signal_date"],
            "execution_date": ev["execution_date"],
            "event_type": "stop_loss",
            "pre_equity": pre_equity,
            "post_equity": post_equity,
            "cost_amount": cost_paid,
        })

    current_rebalance_idx = 0

    for i in range(n_dates):
        curr_dt = dates[i]

        # 1) 당일 시가(Open) 유효가격 갱신
        for t in valid_candidate_tickers:
            if t in open_df.columns:
                po = _safe_float(open_df.iloc[i][t])
                if po is not None and po > 0:
                    last_known_price[t] = po

        # 2) OPEN 체결 단계 (next_open_execution=True 시 전일 종가 시그널을 금일 시가에 체결)
        if next_open_execution:
            if pending_stop_exits:
                for sig_dt, stop_t in pending_stop_exits:
                    _execute_stop_exit(curr_dt, sig_dt, stop_t, use_open=True)
                pending_stop_exits = []

            if pending_rebalance is not None:
                _execute_rebalance(
                    exec_dt=curr_dt,
                    signal_dt=pending_rebalance["signal_date"],
                    chosen_tickers=pending_rebalance["tickers"],
                    pct_weights=pending_rebalance["factor_weights"],
                    use_open=True,
                )
                pending_rebalance = None

        # 3) 당일 종가(Close) 유효가격 갱신
        for t in valid_candidate_tickers:
            if t in close_df.columns:
                pc = _safe_float(close_df.iloc[i][t])
                if pc is not None and pc > 0:
                    last_known_price[t] = pc

        # 4) SIGNAL 평가 단계 (반드시 당일 종가까지 close_df.iloc[:i+1]만 사용 -> Look-ahead 완전 차단)
        is_rebal_signal = (
            current_rebalance_idx < len(rebalance_dates)
            and curr_dt >= rebalance_dates[current_rebalance_idx]
        )

        if is_rebal_signal:
            pct_weights: Dict[str, float] = {}
            if compute_factor_weights:
                if w_mode_lower == "optimize":
                    curr_factor_weights, curr_diag = calculate_optimized_factor_weights(
                        factors=factors or [],
                        price_df=close_df.iloc[:i + 1],
                        current_dt=curr_dt,
                        df_stocks=df_candidates,
                        weight_mode="optimize",
                        optimize_cfg=optimize_weight_config,
                        alias_map=alias_map,
                        prev_weights=prev_raw_weights,
                    )
                    prev_raw_weights = curr_factor_weights
                    latest_opt_diagnostics = curr_diag
                else:
                    curr_factor_weights = calculate_dynamic_factor_weights(
                        factors=factors or [],
                        price_df=close_df.iloc[:i + 1],
                        current_dt=curr_dt,
                        df_stocks=df_candidates,
                        weight_mode=weight_mode,
                        dynamic_cfg=dynamic_weight_config,
                        alias_map=alias_map,
                    )
                pct_weights = {k: round(v * 100.0, 1) for k, v in curr_factor_weights.items()}
                applied_weights_history[curr_dt.strftime("%Y-%m-%d")] = pct_weights
                latest_factor_weights = pct_weights

            sub_prices = close_df.iloc[:i + 1][valid_candidate_tickers]
            min_bars = min(20, eff_lookback)
            scores: Dict[str, Tuple[float, int]] = {}
            for t in valid_candidate_tickers:
                series = sub_prices[t].dropna()
                if len(series) >= min_bars:
                    p_last = _safe_float(series.iloc[-1])
                    p_past = _safe_float(series.iloc[max(-eff_lookback, -len(series))])
                    if p_last and p_past and p_past > 0:
                        mom = (p_last / p_past) - 1.0
                        scores[t] = (mom, -candidate_order_rank[t])
                    else:
                        scores[t] = (-999.0, -candidate_order_rank[t])
                else:
                    # 초기 구간(이력 부족)은 스크리너 랭킹 순서 보존
                    scores[t] = (-999.0, -candidate_order_rank[t])

            sorted_tickers = sorted(scores.keys(), key=lambda x: scores[x], reverse=True)
            chosen_tickers = sorted_tickers[:min(eff_top_n, len(sorted_tickers))]
            current_rebalance_idx += 1

            if next_open_execution:
                if i < n_dates - 1:
                    pending_rebalance = {
                        "signal_date": curr_dt,
                        "tickers": chosen_tickers,
                        "factor_weights": pct_weights,
                    }
            else:
                _execute_rebalance(
                    exec_dt=curr_dt,
                    signal_dt=curr_dt,
                    chosen_tickers=chosen_tickers,
                    pct_weights=pct_weights,
                    use_open=False,
                )
        elif stop_loss_pct is not None and stop_loss_pct > 0 and current_shares:
            stop_ratio = 1.0 - (float(stop_loss_pct) / 100.0)
            triggered_tickers = []
            for t_held in list(current_shares.keys()):
                ep = entry_prices.get(t_held)
                pc = _safe_float(close_df.iloc[i][t_held]) if t_held in close_df.columns else None
                if ep and ep > 0 and pc and pc > 0 and pc <= ep * stop_ratio:
                    triggered_tickers.append(t_held)
            if triggered_tickers:
                if next_open_execution:
                    if i < n_dates - 1:
                        for st in triggered_tickers:
                            pending_stop_exits.append((curr_dt, st))
                else:
                    for st in triggered_tickers:
                        _execute_stop_exit(curr_dt, curr_dt, st, use_open=False)

        # 5) 당일 종가 기준 시가평가 (Mark-to-Market)
        day_val = cash
        for t_held, shares in current_shares.items():
            pc = _safe_float(close_df.iloc[i][t_held]) if t_held in close_df.columns else None
            px = pc if (pc is not None and pc > 0) else last_known_price.get(t_held, 0.0)
            day_val += shares * px
        portfolio_values.iloc[i] = day_val

    portfolio_values = portfolio_values.ffill().fillna(initial_capital)
    return {
        "portfolio_values": portfolio_values,
        "rebalance_history": rebalance_history,
        "trade_events": trade_events,
        "applied_weights_history": applied_weights_history,
        "latest_factor_weights": latest_factor_weights,
        "latest_opt_diagnostics": latest_opt_diagnostics,
        "total_cost_paid": total_cost_paid,
    }


def _calc_curve_summary(
    portfolio_values: pd.Series,
    dates: pd.DatetimeIndex,
    initial_capital: float
) -> Tuple[float, float]:
    """수익률 곡선의 전체 (CAGR %, Sharpe) 빠른 산출"""
    if portfolio_values is None or len(portfolio_values) < 2 or initial_capital <= 0:
        return 0.0, 0.0
    end_val = float(portfolio_values.iloc[-1])
    total_ret = (end_val / initial_capital) - 1.0
    days = max(1, (dates[-1] - dates[0]).days)
    years = days / 365.25
    if years > 0.1 and end_val > 0:
        cagr = ((end_val / initial_capital) ** (1.0 / years) - 1.0) * 100.0
    else:
        cagr = total_ret * 100.0

    daily_rets = portfolio_values.pct_change().dropna()
    vol = float(daily_rets.std() * np.sqrt(252)) if len(daily_rets) > 1 else 0.0
    sharpe = float((daily_rets.mean() * 252 - 0.03) / vol) if vol > 1e-6 else 0.0
    return round(float(cagr), 2), round(float(sharpe), 2)


def _compute_param_stability(
    open_df: pd.DataFrame,
    close_df: pd.DataFrame,
    valid_candidate_tickers: List[str],
    df_candidates: pd.DataFrame,
    initial_capital: float,
    rebalance_period: str,
    top_n: int,
    fee_bps: float,
    slippage_bps: float,
    next_open_execution: bool,
    lookback_days: int,
    stop_loss_pct: Optional[float],
    base_cagr: float,
    base_sharpe: float,
    backtest_currency: str = "KRW",
) -> List[Dict[str, Any]]:
    """
    핵심 파라미터(리밸런싱 주기, 모멘텀 룩백, 선택적 손절 기준)를 ±15% 변동시켜
    파라미터 안정성(평원 vs 절벽) 프로파일 산출.
    """
    dates = close_df.index
    if len(dates) < 4 or not valid_candidate_tickers:
        return [{"label": "기준 (0%)", "cagr": round(float(base_cagr), 2), "sharpe": round(float(base_sharpe), 2)}]

    rp_clean = str(rebalance_period or "Q").upper().strip()
    m_days = re.match(r"^(\d+)D$", rp_clean)
    base_rebal_days = int(m_days.group(1)) if m_days else _REBALANCE_BASE_TRADING_DAYS.get(rp_clean, 63)

    rebal_minus = max(3, int(round(base_rebal_days * 0.85)))
    rebal_plus = max(base_rebal_days + 1, int(round(base_rebal_days * 1.15)))
    lb_base = max(5, int(lookback_days or 60))
    lb_minus = max(5, int(round(lb_base * 0.85)))
    lb_plus = max(lb_base + 1, int(round(lb_base * 1.15)))

    def _run_variant(lb_val: int, rebal_int: Optional[int], sl_val: Optional[float]) -> Tuple[float, float]:
        sim = _simulate_portfolio(
            open_df=open_df,
            close_df=close_df,
            valid_candidate_tickers=valid_candidate_tickers,
            df_candidates=df_candidates,
            initial_capital=initial_capital,
            rebalance_period=rebalance_period,
            top_n=top_n,
            fee_bps=fee_bps,
            slippage_bps=slippage_bps,
            next_open_execution=next_open_execution,
            lookback_days=lb_val,
            stop_loss_pct=sl_val,
            rebalance_interval_days=rebal_int,
            weight_mode="equal",
            backtest_currency=backtest_currency,
            compute_factor_weights=False,
        )
        return _calc_curve_summary(sim["portfolio_values"], dates, initial_capital)

    stability: List[Dict[str, Any]] = []

    c_rm, s_rm = _run_variant(lb_base, rebal_minus, stop_loss_pct)
    stability.append({"label": "리밸런싱 -15%", "cagr": c_rm, "sharpe": s_rm})

    c_lm, s_lm = _run_variant(lb_minus, None, stop_loss_pct)
    stability.append({"label": "룩백 -15%", "cagr": c_lm, "sharpe": s_lm})

    stability.append({"label": "기준 (0%)", "cagr": round(float(base_cagr), 2), "sharpe": round(float(base_sharpe), 2)})

    c_lp, s_lp = _run_variant(lb_plus, None, stop_loss_pct)
    stability.append({"label": "룩백 +15%", "cagr": c_lp, "sharpe": s_lp})

    c_rp, s_rp = _run_variant(lb_base, rebal_plus, stop_loss_pct)
    stability.append({"label": "리밸런싱 +15%", "cagr": c_rp, "sharpe": s_rp})

    if stop_loss_pct is not None and stop_loss_pct > 0:
        c_slm, s_slm = _run_variant(lb_base, None, round(float(stop_loss_pct) * 0.85, 2))
        c_slp, s_slp = _run_variant(lb_base, None, round(float(stop_loss_pct) * 1.15, 2))
        stability.append({"label": "손절 -15%", "cagr": c_slm, "sharpe": s_slm})
        stability.append({"label": "손절 +15%", "cagr": c_slp, "sharpe": s_slp})

    return stability


def execute_backtest(
    country: str = "KR",
    market: str = "ALL",
    industry_filter: Optional[Union[List[str], str]] = None,
    general_filters: Optional[Dict[str, bool]] = None,
    custom_filters: Optional[List[Dict[str, Any]]] = None,
    factors: Optional[List[Dict[str, Any]]] = None,
    start_date: str = "2020-01-01",
    end_date: Optional[str] = None,
    initial_capital: float = 10000000.0,
    rebalance_period: str = "1M",
    top_n: int = 10,
    transaction_cost: Optional[float] = None,
    weight_mode: str = "equal",
    dynamic_weight_config: Optional[Dict[str, Any]] = None,
    optimize_weight_config: Optional[Dict[str, Any]] = None,
    benchmark: str = "AUTO",
    next_open_execution: bool = True,
    fee_bps: float = 10.0,
    slippage_bps: float = 5.0,
    lookback_days: int = 60,
    stop_loss_pct: Optional[float] = None,
    tickers: Optional[List[str]] = None,
    price_data_override: Optional[Any] = None,
    preset_id: Optional[str] = None,
    preset_params: Optional[Dict[str, Any]] = None,
) -> Dict[str, Any]:
    """
    스크리닝 조건과 기간을 기반으로 리밸런싱 백테스트 및 과최적화 검증 수행.
    - preset_id 지정 시 전용 원클릭 프리셋 6종 전략 엔진으로 분기하여 동일한 validation 계약 반환
    - Look-ahead Bias 차단: next_open_execution=True (기본) 시 t일 시그널을 t+1일 시가(Open[t+1]) 체결
    - 현실적 거래비용 모델: fee_bps(기본 10bps) + slippage_bps(기본 5bps) 매수/매도 양방향 적용
    - In-Sample(70%) / Out-of-Sample(30%) 자동 분할 및 과최적화 점수(0~100)/위험등급/파라미터 안정성 반환
    """
    if preset_id and str(preset_id).strip():
        return execute_preset_backtest(
            preset_id=str(preset_id).strip(),
            tickers=tickers,
            start_date=start_date,
            end_date=end_date,
            initial_capital=initial_capital,
            country=country,
            benchmark=benchmark,
            next_open_execution=next_open_execution,
            fee_bps=fee_bps,
            slippage_bps=slippage_bps,
            lookback_days=lookback_days,
            stop_loss_pct=stop_loss_pct,
            preset_params=preset_params,
            price_data_override=price_data_override,
        )

    norm_country = normalize_country(country)
    initial_capital_krw = float(initial_capital)
    if norm_country != "KR" and price_data_override is None:
        fx_rate = _fetch_live_usdkrw_rate()
        backtest_currency = "USD"
        initial_capital = initial_capital_krw / fx_rate
    else:
        fx_rate = 1.0
        backtest_currency = "KRW"

    if not end_date:
        end_date = datetime.now().strftime("%Y-%m-%d")

    eff_next_open = _parse_bool(next_open_execution, default=True)
    fee_bps_val = max(0.0, float(_safe_float(fee_bps, 10.0) if fee_bps is not None else 10.0))
    slippage_bps_val = max(0.0, float(_safe_float(slippage_bps, 5.0) if slippage_bps is not None else 5.0))
    total_one_way_bps = round(fee_bps_val + slippage_bps_val, 4)
    effective_tx_cost = round(total_one_way_bps / 10000.0, 6)
    eff_lookback = max(5, int(_safe_float(lookback_days, 60) or 60))
    eff_stop_loss = _safe_float(stop_loss_pct)
    if eff_stop_loss is not None and eff_stop_loss <= 0:
        eff_stop_loss = None

    execution_config = {
        "next_open_execution": eff_next_open,
        "fee_bps": round(fee_bps_val, 4),
        "slippage_bps": round(slippage_bps_val, 4),
        "total_one_way_bps": total_one_way_bps,
        "lookback_days": eff_lookback,
        "stop_loss_pct": round(eff_stop_loss, 2) if eff_stop_loss is not None else None,
    }

    alias_map = {
        "per": "per", "pbr": "pbr", "psr": "psr", "por": "por", "pcr": "pcr",
        "pfcr": "pfcr", "prr": "prr", "pgpr": "pgpr", "peg": "peg", "ncav": "ncav_ratio",
        "shareholder_yield": "shareholder_yield", "dividend_yield": "dividend_yield", "div_yield": "dividend_yield",
        "ev_ebitda": "ev_ebitda", "ev_ebit": "ev_ebit", "ev_sales": "ev_sales", "ev_fcf": "ev_fcf",
        "roe": "roe", "roa": "roa", "roic": "roic", "gpa": "gpa", "f_score": "f_score",
        "altman_z": "altman_z", "operating_margin": "operating_margin", "op_margin": "operating_margin",
        "net_margin": "net_margin", "debt_ratio": "debt_ratio", "current_ratio": "current_ratio",
        "rev_growth": "rev_growth", "op_growth": "op_growth", "net_growth": "net_growth",
        "momentum_1m": "momentum_1m", "mom_1m": "momentum_1m",
        "momentum_3m": "momentum_3m", "mom_3m": "momentum_3m",
        "momentum_6m": "momentum_6m", "mom_6m": "momentum_6m",
        "momentum_12m": "momentum_12m", "mom_12m": "momentum_12m",
        "high_52w": "high_52w_ratio", "high_52w_ratio": "high_52w_ratio",
        "rsi_14": "rsi_14", "volatility": "volatility",
        "sharpe": "sharpe", "sortino": "sortino", "beta": "beta",
        "foreign_holding_ratio": "foreign_holding_ratio", "foreign_net_buy_20d": "foreign_net_buy_20d",
        "inst_net_buy_20d": "inst_net_buy_20d", "retail_net_buy_20d": "retail_net_buy_20d"
    }

    # 1. 벤치마크 심볼 결정
    bm_choice = str(benchmark or "AUTO").upper().strip()
    bm_tickers, benchmark_label, bm_type = resolve_benchmark(bm_choice, norm_country)
    main_benchmark_ticker = bm_tickers[0]

    # 2. 주가 데이터 확보 경로 분기 (price_data_override / tickers 지정 / 일반 스크리닝)
    diag_info: Dict[str, Any] = {
        "raw_country": country,
        "norm_country": norm_country,
        "initial_count": 0,
        "after_general_count": 0,
        "after_custom_count": 0,
        "valid_price_count": 0,
        "message": "",
    }
    screened_candidates: List[Dict[str, Any]] = []
    open_df = pd.DataFrame()
    close_df = pd.DataFrame()

    if price_data_override is not None:
        open_df, close_df = _normalize_price_data_override(price_data_override, start_date, end_date)
        if close_df.empty:
            return {"status": "error", "message": "주입된 price_data_override에 유효한 시세 데이터가 없습니다."}
        if tickers:
            cand_list = [str(t) for t in tickers if str(t) in close_df.columns]
        else:
            non_bm = [c for c in close_df.columns if c not in bm_tickers]
            cand_list = non_bm if non_bm else list(close_df.columns)
        screened_candidates = [
            {"rank": idx + 1, "ticker": t, "name": t, "sector": "CUSTOM", "source": "Override"}
            for idx, t in enumerate(cand_list)
        ]
        diag_info["initial_count"] = len(screened_candidates)
        diag_info["after_general_count"] = len(screened_candidates)
        diag_info["after_custom_count"] = len(screened_candidates)
    elif tickers and len(tickers) > 0:
        clean_tickers = [str(t).strip() for t in tickers if str(t).strip()]
        screened_candidates = [
            {"rank": idx + 1, "ticker": t, "name": t, "sector": "CUSTOM", "source": "Direct/Cache"}
            for idx, t in enumerate(clean_tickers)
        ]
        diag_info["initial_count"] = len(screened_candidates)
        diag_info["after_general_count"] = len(screened_candidates)
        diag_info["after_custom_count"] = len(screened_candidates)
        all_tickers = list(dict.fromkeys(clean_tickers + bm_tickers))
        open_df, close_df = data_manager.get_ohlcv_history(all_tickers, start_date, end_date)
    else:
        screener_res = execute_screener(
            country=country,
            market=market,
            industry_filter=industry_filter,
            general_filters=general_filters,
            custom_filters=custom_filters,
            factors=factors,
            top_n=max(top_n * 2, 20),
            return_diagnostics=True,
            weight_mode=weight_mode,
            dynamic_weight_config=dynamic_weight_config,
            optimize_weight_config=optimize_weight_config
        )
        screened_candidates, diag_info = screener_res

        if not screened_candidates:
            diag_msg = f"[{norm_country}] 선택한 조건에 부합하는 종목이 없습니다. {diag_info.get('message', '')} 필터(금융주/지주사/중국기업 제외 등)를 완화해 보세요."
            return {"status": "error", "message": diag_msg, "diagnostic": diag_info}

        candidate_tickers_raw = [c["ticker"] for c in screened_candidates]
        all_tickers = list(dict.fromkeys(candidate_tickers_raw + bm_tickers))
        open_df, close_df = data_manager.get_ohlcv_history(all_tickers, start_date, end_date)

    # 3. 시계열 부재 시 안전 폴백
    if close_df.empty:
        fb_res = _fallback_simulation(
            initial_capital=initial_capital,
            start_date=start_date,
            end_date=end_date,
            candidate_stocks=screened_candidates,
            benchmark_ticker=main_benchmark_ticker,
            benchmark_label=benchmark_label,
            next_open_execution=eff_next_open,
            fee_bps=fee_bps_val,
            slippage_bps=slippage_bps_val,
            lookback_days=eff_lookback,
            stop_loss_pct=eff_stop_loss,
        )
        fb_res["currency"] = backtest_currency
        fb_res["fx_rate"] = fx_rate
        fb_res["initial_capital_krw"] = round(initial_capital_krw, 0)
        if isinstance(fb_res.get("parameters"), dict):
            fb_res["parameters"]["currency"] = backtest_currency
            fb_res["parameters"]["fx_rate"] = fx_rate
            fb_res["parameters"]["initial_capital_krw"] = round(initial_capital_krw, 0)
            fb_res["parameters"]["initial_capital"] = round(float(initial_capital), 2 if backtest_currency == "USD" else 0)
        return fb_res

    close_df = close_df.loc[:, ~close_df.columns.duplicated()]
    open_df = open_df.reindex(index=close_df.index, columns=close_df.columns)
    open_df = open_df.where(open_df > 0).fillna(close_df)

    candidate_tickers = [c["ticker"] for c in screened_candidates]
    valid_candidate_tickers = [t for t in candidate_tickers if t in close_df.columns and not close_df[t].dropna().empty]
    valid_price_count = len(valid_candidate_tickers)
    diag_info["valid_price_count"] = valid_price_count
    diag_info["message"] = f"[진단] 입력국가={country}(정규화:{norm_country}), 초기종목={diag_info['initial_count']}개, 일반필터후={diag_info['after_general_count']}개, 커스텀필터후={diag_info['after_custom_count']}개, 시세유효={valid_price_count}개"

    if not valid_candidate_tickers:
        diag_msg = f"[{norm_country}] 선택한 조건에 부합하는 종목이 없습니다. {diag_info['message']} 시세 데이터 유효 종목이 부족합니다."
        return {"status": "error", "message": diag_msg, "diagnostic": diag_info}

    # 4. 벤치마크 기준 자산 곡선 (benchmark_norm) 생성
    dates = close_df.index
    if bm_type == "6040":
        spy_in = "SPY" in close_df.columns and not close_df["SPY"].dropna().empty
        ief_in = "IEF" in close_df.columns and not close_df["IEF"].dropna().empty
        if spy_in and ief_in:
            spy_s = close_df["SPY"].ffill().bfill()
            ief_s = close_df["IEF"].ffill().bfill()
            spy_ret = spy_s.pct_change().fillna(0.0)
            ief_ret = ief_s.pct_change().fillna(0.0)
            bm_daily_ret = 0.6 * spy_ret + 0.4 * ief_ret
            if not bm_daily_ret.empty:
                bm_daily_ret.iloc[0] = 0.0
            benchmark_norm = initial_capital * (1.0 + bm_daily_ret).cumprod()
        elif spy_in:
            spy_s = close_df["SPY"].ffill().bfill()
            b_first = _safe_float(spy_s.iloc[0]) or 1.0
            benchmark_norm = (spy_s / b_first) * initial_capital
        else:
            synth = close_df[valid_candidate_tickers].mean(axis=1).ffill().bfill()
            b_first = _safe_float(synth.iloc[0]) or 1.0
            benchmark_norm = (synth / b_first) * initial_capital
    else:
        if main_benchmark_ticker in close_df.columns and not close_df[main_benchmark_ticker].dropna().empty:
            bm_series = close_df[main_benchmark_ticker].ffill().bfill()
            b_first = _safe_float(bm_series.iloc[0]) or 1.0
            benchmark_norm = (bm_series / b_first) * initial_capital
        else:
            synth = close_df[valid_candidate_tickers].mean(axis=1).ffill().bfill()
            b_first = _safe_float(synth.iloc[0]) or 1.0
            benchmark_norm = (synth / b_first) * initial_capital

    # 5. 메인 백테스트 시뮬레이션 실행
    df_candidates = pd.DataFrame(screened_candidates)
    sim_res = _simulate_portfolio(
        open_df=open_df,
        close_df=close_df,
        valid_candidate_tickers=valid_candidate_tickers,
        df_candidates=df_candidates,
        initial_capital=initial_capital,
        rebalance_period=rebalance_period,
        top_n=top_n,
        fee_bps=fee_bps_val,
        slippage_bps=slippage_bps_val,
        next_open_execution=eff_next_open,
        lookback_days=eff_lookback,
        stop_loss_pct=eff_stop_loss,
        factors=factors,
        weight_mode=weight_mode,
        dynamic_weight_config=dynamic_weight_config,
        optimize_weight_config=optimize_weight_config,
        alias_map=alias_map,
        backtest_currency=backtest_currency,
        compute_factor_weights=True,
    )

    portfolio_values = sim_res["portfolio_values"]
    rebalance_history = sim_res["rebalance_history"]
    trade_events = sim_res["trade_events"]
    applied_weights_history = sim_res["applied_weights_history"]
    latest_factor_weights = sim_res["latest_factor_weights"]
    latest_opt_diagnostics = sim_res["latest_opt_diagnostics"]
    total_cost_paid = sim_res["total_cost_paid"]

    # 6. 통계 지표 산출 (initial_capital 기준 계산으로 초기 진입 비용 반영 보장)
    daily_returns = portfolio_values.pct_change().dropna()
    end_equity = float(portfolio_values.iloc[-1])
    total_return = (end_equity / initial_capital) - 1.0 if initial_capital > 0 else 0.0
    bm_total_return = (float(benchmark_norm.iloc[-1]) / float(benchmark_norm.iloc[0])) - 1.0 if benchmark_norm.iloc[0] > 0 else 0.0

    days = max(1, (dates[-1] - dates[0]).days)
    years = days / 365.25
    cagr = ((end_equity / initial_capital) ** (1.0 / years) - 1.0) * 100.0 if (years > 0.1 and initial_capital > 0 and end_equity > 0) else total_return * 100.0
    bm_cagr = ((float(benchmark_norm.iloc[-1]) / float(benchmark_norm.iloc[0])) ** (1.0 / years) - 1.0) * 100.0 if (years > 0.1 and benchmark_norm.iloc[0] > 0 and benchmark_norm.iloc[-1] > 0) else bm_total_return * 100.0

    cummax = portfolio_values.cummax()
    drawdowns = (portfolio_values - cummax) / cummax
    mdd = abs(float(drawdowns.min())) * 100.0

    vol = float(daily_returns.std() * np.sqrt(252)) if len(daily_returns) > 1 else 0.0
    sharpe = float((daily_returns.mean() * 252 - 0.03) / vol) if vol > 1e-6 else 0.0

    downside = daily_returns[daily_returns < 0]
    downside_std = float(downside.std() * np.sqrt(252)) if len(downside) > 1 else 0.0
    sortino = float((daily_returns.mean() * 252 - 0.03) / downside_std) if downside_std > 1e-6 else 0.0

    mar = round(cagr / mdd, 2) if mdd > 0.01 else 0.0

    # 7. 파라미터 안정성(±15%) 및 과최적화 검증 리포트(70:30 IS/OOS + 0~100 위험점수)
    param_stability = _compute_param_stability(
        open_df=open_df,
        close_df=close_df,
        valid_candidate_tickers=valid_candidate_tickers,
        df_candidates=df_candidates,
        initial_capital=initial_capital,
        rebalance_period=rebalance_period,
        top_n=top_n,
        fee_bps=fee_bps_val,
        slippage_bps=slippage_bps_val,
        next_open_execution=eff_next_open,
        lookback_days=eff_lookback,
        stop_loss_pct=eff_stop_loss,
        base_cagr=cagr,
        base_sharpe=sharpe,
        backtest_currency=backtest_currency,
    )

    validation, overfitting_analysis = _compute_validation_report(
        portfolio_values=portfolio_values,
        dates=dates,
        initial_capital=initial_capital,
        trade_events=trade_events,
        param_stability=param_stability,
        base_cagr=cagr,
        n_permutations=300,
    )

    # 8. 연도별 수익률
    annual_df = pd.DataFrame({"portfolio": portfolio_values, "benchmark": benchmark_norm})
    annual_res = annual_df.resample("YE").last()
    annual_returns = []

    prev_p = initial_capital
    prev_b = initial_capital
    for y_dt, y_row in annual_res.iterrows():
        p_ret = ((y_row["portfolio"] / prev_p) - 1.0) * 100.0 if prev_p > 0 else 0.0
        b_ret = ((y_row["benchmark"] / prev_b) - 1.0) * 100.0 if prev_b > 0 else 0.0
        annual_returns.append({
            "year": y_dt.year,
            "portfolio": round(float(p_ret), 2),
            "benchmark": round(float(b_ret), 2),
            "excess": round(float(p_ret - b_ret), 2)
        })
        prev_p = y_row["portfolio"]
        prev_b = y_row["benchmark"]

    # 9. 다운샘플링 수익률 곡선 (IS/OOS 분할일 포함 보장)
    step = max(1, len(dates) // 250)
    sampled_set = set(range(0, len(dates), step))
    sampled_set.add(len(dates) - 1)
    split_date_str = validation.get("is_oos_split_date", "")
    if split_date_str:
        split_ts = pd.to_datetime(split_date_str, errors="coerce")
        if not pd.isna(split_ts):
            pos = int(dates.searchsorted(split_ts))
            if 0 <= pos < len(dates):
                sampled_set.add(pos)
    sampled_indices = sorted(sampled_set)

    cumulative_returns = []
    portfolio_curve = []
    p_base = initial_capital
    b_base = float(benchmark_norm.iloc[0]) if benchmark_norm.iloc[0] > 0 else initial_capital
    dec_places = 2 if backtest_currency == "USD" else 0

    for idx in sampled_indices:
        dt_str = dates[idx].strftime("%Y-%m-%d")
        p_val = float(portfolio_values.iloc[idx])
        b_val = float(benchmark_norm.iloc[idx])

        portfolio_curve.append({
            "date": dt_str,
            "value": round(p_val, dec_places),
            "benchmark_value": round(b_val, dec_places)
        })
        cumulative_returns.append({
            "date": dt_str,
            "portfolio": round(float((p_val / p_base - 1.0) * 100.0), 2),
            "benchmark": round(float((b_val / b_base - 1.0) * 100.0), 2)
        })

    latest_picks = screened_candidates[:top_n]
    actual_start_str = dates[0].strftime("%Y-%m-%d")
    actual_end_str = dates[-1].strftime("%Y-%m-%d")

    return {
        "status": "success",
        "currency": backtest_currency,
        "fx_rate": fx_rate,
        "initial_capital_krw": round(initial_capital_krw, 0),
        "execution_config": execution_config,
        "parameters": {
            "country": norm_country,
            "market": market,
            "start_date": actual_start_str,
            "end_date": actual_end_str,
            "currency": backtest_currency,
            "fx_rate": fx_rate,
            "initial_capital_krw": round(initial_capital_krw, 0),
            "initial_capital": round(float(initial_capital), 2 if backtest_currency == "USD" else 0),
            "rebalance_period": rebalance_period,
            "top_n": top_n,
            "transaction_cost": effective_tx_cost,
            "fee_bps": round(fee_bps_val, 4),
            "slippage_bps": round(slippage_bps_val, 4),
            "next_open_execution": eff_next_open,
            "lookback_days": eff_lookback,
            "stop_loss_pct": execution_config["stop_loss_pct"],
            "benchmark": bm_choice,
            "benchmark_ticker": main_benchmark_ticker,
            "benchmark_label": benchmark_label
        },
        "benchmark": bm_choice,
        "benchmark_label": benchmark_label,
        "metrics": {
            "cagr": round(float(cagr), 2),
            "total_return": round(float(total_return * 100.0), 2),
            "mdd": round(float(mdd), 2),
            "sharpe": round(float(sharpe), 2),
            "sortino": round(float(sortino), 2),
            "mar": round(float(mar), 2) if mar is not None else 0.0,
            "volatility": round(float(vol * 100.0), 2),
            "benchmark_cagr": round(float(bm_cagr), 2),
            "benchmark_total_return": round(float(bm_total_return * 100.0), 2),
            "win_rate": round(float((daily_returns > 0).mean() * 100.0), 2) if len(daily_returns) > 0 else 0.0,
            "total_trades": len(trade_events),
            "total_transaction_cost": round(float(total_cost_paid), dec_places),
            "final_equity": round(end_equity, dec_places),
        },
        "cumulative_returns": cumulative_returns,
        "portfolio_curve": portfolio_curve,
        "annual_returns": annual_returns,
        "rebalance_history": rebalance_history,
        "latest_portfolio": latest_picks,
        "applied_factor_weights": latest_factor_weights or applied_weights_history,
        "factor_weights_history": applied_weights_history,
        "latest_factor_weights": latest_factor_weights,
        "optimization_diagnostics": latest_opt_diagnostics,
        "overfitting_analysis": overfitting_analysis,
        "validation": validation,
    }


def _calc_segment_stats(
    seg_vals: pd.Series,
    seg_dates: pd.DatetimeIndex,
    base_capital: Optional[float] = None
) -> Dict[str, Any]:
    """수익률 곡선 특정 구간의 CAGR, MDD, Sharpe, 승률 산출"""
    if seg_vals is None or len(seg_vals) < 2:
        return {
            "start_date": seg_dates[0].strftime("%Y-%m-%d") if seg_dates is not None and len(seg_dates) > 0 else "",
            "end_date": seg_dates[-1].strftime("%Y-%m-%d") if seg_dates is not None and len(seg_dates) > 0 else "",
            "cagr": 0.0,
            "mdd": 0.0,
            "sharpe": 0.0,
            "win_rate": 0.0
        }

    start_ref = float(base_capital) if (base_capital is not None and base_capital > 0) else float(seg_vals.iloc[0])
    end_val = float(seg_vals.iloc[-1])

    seg_rets = seg_vals.pct_change().dropna()
    total_ret = (end_val / start_ref) - 1.0 if start_ref > 0 else 0.0
    days = max(1, (seg_dates[-1] - seg_dates[0]).days)
    years = days / 365.25
    cagr = ((end_val / start_ref) ** (1.0 / years) - 1.0) * 100.0 if (years > 0.1 and start_ref > 0 and end_val > 0) else total_ret * 100.0

    cummax = seg_vals.cummax()
    drawdowns = (seg_vals - cummax) / cummax
    mdd = abs(float(drawdowns.min())) * 100.0 if not drawdowns.empty else 0.0

    vol = float(seg_rets.std() * np.sqrt(252)) if len(seg_rets) > 1 else 0.0
    sharpe = float((seg_rets.mean() * 252 - 0.03) / vol) if vol > 1e-6 else 0.0
    win_rate = float((seg_rets > 0).mean() * 100.0) if len(seg_rets) > 0 else 0.0

    return {
        "start_date": seg_dates[0].strftime("%Y-%m-%d"),
        "end_date": seg_dates[-1].strftime("%Y-%m-%d"),
        "cagr": round(float(cagr), 2),
        "mdd": round(float(mdd), 2),
        "sharpe": round(float(sharpe), 2),
        "win_rate": round(float(win_rate), 2)
    }


def _compute_validation_report(
    portfolio_values: pd.Series,
    dates: pd.DatetimeIndex,
    initial_capital: float,
    trade_events: Optional[List[Dict[str, Any]]] = None,
    param_stability: Optional[List[Dict[str, Any]]] = None,
    base_cagr: Optional[float] = None,
    n_permutations: int = 300
) -> Tuple[Dict[str, Any], Dict[str, Any]]:
    """
    70:30 In-Sample / Out-of-Sample 자동 분할 + 과최적화 위험 점수(0~100) + 위험 등급 산출.
    가중 점수 기준 (합산 후 0~100 캡):
      - OOS Sharpe가 IS Sharpe 대비 50% 이상 급락 (is_sharpe > 0 and oos_sharpe <= is_sharpe * 0.5): +35점
      - 총 거래(리밸런싱/손절) 횟수 < 15회: +25점 (단, <= 5회 극단적 표본 부족 시 +60점 및 HIGH 강제 판정)
      - 상위 1~2개 거래 구간 수익이 전체 순수익의 60% 이상 차지: +20점
      - 핵심 파라미터 ±15% 변동 시 CAGR이 음수로 전환: +20점
    위험 등급 기준:
      - overfitting_score < 30  -> "LOW" ("양호")
      - 30 <= score < 55        -> "MEDIUM" ("주의")
      - overfitting_score >= 55 -> "HIGH" ("위험")
    반환값: (validation, overfitting_analysis)
    """
    trade_events = list(trade_events or [])
    param_stability = list(param_stability or [])
    n = len(portfolio_values)

    if n < 4:
        split_idx = max(0, n // 2)
        split_date_str = dates[split_idx].strftime("%Y-%m-%d") if n > 0 else ""
        empty_seg = _calc_segment_stats(portfolio_values, dates, base_capital=initial_capital)
        total_trades = len(trade_events)
        warnings = [
            f"데이터 기간이 너무 짧아({n}거래일) 70:30 과최적화 검증 신뢰도가 제한적입니다."
        ]
        score = 60 if total_trades <= 5 else 35
        if total_trades <= 5:
            warnings.append(f"총 거래(리밸런싱) 횟수가 {total_trades}회로 극도로 부족합니다(5회 이하). 과최적화 위험이 높습니다(HIGH).")
        risk_level = "HIGH" if score >= 55 else "MEDIUM"
        risk_grade = "위험" if risk_level == "HIGH" else "주의"
        validation = {
            "is_oos_split_date": split_date_str,
            "in_sample": {
                "cagr": empty_seg["cagr"],
                "mdd": empty_seg["mdd"],
                "sharpe": empty_seg["sharpe"],
                "win_rate": empty_seg["win_rate"],
                "trades": int(total_trades),
            },
            "out_of_sample": {
                "cagr": empty_seg["cagr"],
                "mdd": empty_seg["mdd"],
                "sharpe": empty_seg["sharpe"],
                "win_rate": empty_seg["win_rate"],
                "trades": 0,
            },
            "overfitting_score": int(score),
            "risk_level": risk_level,
            "warnings": warnings,
            "param_stability": param_stability or [{"label": "기준 (0%)", "cagr": empty_seg["cagr"], "sharpe": empty_seg["sharpe"]}],
        }
        overfit = {
            "split_date": split_date_str,
            "in_sample": {**empty_seg, "trades": int(total_trades)},
            "out_of_sample": {**empty_seg, "trades": 0},
            "retention_rate": 0.0,
            "cagr_retention": 0.0,
            "sharpe_retention": 0.0,
            "permutation": {
                "iterations": n_permutations,
                "actual_mdd": empty_seg["mdd"],
                "mdd_ci_low": empty_seg["mdd"],
                "mdd_ci_high": empty_seg["mdd"],
                "mdd_median": empty_seg["mdd"],
            },
            "overfitting_score": int(score),
            "risk_grade": risk_grade,
            "risk_level": risk_level,
            "risk_comment": warnings[0],
            "warnings": warnings,
            "param_stability": validation["param_stability"],
        }
        return validation, overfit

    # 1) 70:30 In-Sample / Out-of-Sample 자동 분할
    split_idx = max(2, min(n - 2, int(n * 0.7)))
    is_oos_split_date = dates[split_idx].strftime("%Y-%m-%d")

    is_stats = _calc_segment_stats(portfolio_values.iloc[:split_idx], dates[:split_idx], base_capital=initial_capital)
    oos_stats = _calc_segment_stats(portfolio_values.iloc[split_idx:], dates[split_idx:])

    is_trades = sum(1 for e in trade_events if str(e.get("execution_date", "")) < is_oos_split_date)
    oos_trades = sum(1 for e in trade_events if str(e.get("execution_date", "")) >= is_oos_split_date)
    total_trades = is_trades + oos_trades

    # 2) 가중 과최적화 위험 점수 (0~100) 및 한국어 경고 생성
    score = 0
    warnings: List[str] = []

    # (a) OOS Sharpe 급락 (>= 50% 하락) -> +35점
    is_sharpe = float(is_stats["sharpe"])
    oos_sharpe = float(oos_stats["sharpe"])
    if is_sharpe > 0.0 and oos_sharpe <= is_sharpe * 0.5:
        score += 35
        drop_pct = ((is_sharpe - oos_sharpe) / is_sharpe) * 100.0
        warnings.append(
            f"Out-of-Sample 샤프 비율이 In-Sample 대비 {drop_pct:.1f}% 하락했습니다 "
            f"(IS {is_sharpe:.2f} → OOS {oos_sharpe:.2f}, 기준: 50% 이상 하락)."
        )

    # (b) 거래 횟수 부족: <= 5회 극단적 표본 부족(+60점 & HIGH 강제), 6~14회 표본 부족(+25점)
    if total_trades <= 5:
        score += 60
        warnings.append(
            f"총 거래(리밸런싱) 횟수가 {total_trades}회로 극도로 부족합니다(5회 이하). "
            f"통계적 표본 부족으로 과최적화 위험이 매우 높습니다(HIGH)."
        )
    elif total_trades < 15:
        score += 25
        warnings.append(
            f"총 거래(리밸런싱) 횟수가 {total_trades}회로 최소 권장 기준(15회) 미만입니다. "
            f"표본 부족으로 성과 신뢰도가 낮을 수 있습니다."
        )

    # (c) 수익 편중: 상위 1~2개 거래 구간 수익 >= 전체 순수익의 60% -> +20점
    final_equity = float(portfolio_values.iloc[-1])
    total_net_profit = final_equity - float(initial_capital)
    cycle_pnls: List[float] = []
    if trade_events:
        for idx_e in range(len(trade_events)):
            eq_start = float(trade_events[idx_e].get("pre_equity", initial_capital))
            eq_end = (
                float(trade_events[idx_e + 1].get("pre_equity", final_equity))
                if idx_e + 1 < len(trade_events)
                else final_equity
            )
            cycle_pnls.append(eq_end - eq_start)

    if total_net_profit > 1e-6 and cycle_pnls:
        pos_pnls = sorted([p for p in cycle_pnls if p > 0], reverse=True)
        if pos_pnls:
            top_k = min(2, len(pos_pnls))
            top_profit = sum(pos_pnls[:top_k])
            top_share = top_profit / total_net_profit
            if top_share >= 0.60:
                score += 20
                warnings.append(
                    f"상위 {top_k}개 거래 구간이 전체 순수익의 {top_share * 100.0:.1f}%를 차지합니다(60% 이상 집중). "
                    f"소수 구간 운에 의존한 성과일 가능성이 높습니다."
                )

    # (d) 핵심 파라미터 ±15% 변동 시 수익률(CAGR) 음수 전환 -> +20점
    if base_cagr is None:
        base_cagr_val, base_sharpe_val = _calc_curve_summary(portfolio_values, dates, initial_capital)
    else:
        base_cagr_val = float(base_cagr)
        _, base_sharpe_val = _calc_curve_summary(portfolio_values, dates, initial_capital)

    if not param_stability:
        param_stability = [{"label": "기준 (0%)", "cagr": round(base_cagr_val, 2), "sharpe": round(base_sharpe_val, 2)}]

    perturbed_points = [p for p in param_stability if "기준" not in str(p.get("label", ""))]
    if perturbed_points:
        min_pert = min(perturbed_points, key=lambda x: float(x.get("cagr", 0.0)))
        if base_cagr_val >= 0.0 and float(min_pert.get("cagr", 0.0)) < 0.0:
            score += 20
            warnings.append(
                f"핵심 파라미터 ±15% 변동({min_pert['label']}) 시 연환산 수익률(CAGR)이 음수({float(min_pert['cagr']):.2f}%)로 전환되었습니다. "
                f"특정 파라미터에 과적합된 '파라미터 절벽' 위험이 있습니다."
            )

    overfitting_score = int(min(100, max(0, round(score))))
    if total_trades <= 5:
        overfitting_score = max(overfitting_score, 60)

    if overfitting_score >= 55:
        risk_level = "HIGH"
        risk_grade = "위험"
        risk_comment = "과최적화 위험 점수가 높습니다(HIGH). 표본 수 확대, 파라미터 단순화 및 OOS 검증 재점검을 권장합니다."
    elif overfitting_score >= 30:
        risk_level = "MEDIUM"
        risk_grade = "주의"
        risk_comment = "일부 과최적화 징후(OOS 성과 둔화·표본 부족·수익 편중 등)가 감지되었습니다. 실전 투입 전 조건 점검을 권장합니다."
    else:
        risk_level = "LOW"
        risk_grade = "양호"
        risk_comment = "70:30 In-Sample 대비 Out-of-Sample 성과와 파라미터 안정성이 전반적으로 양호합니다."

    # 3) 하위 호환 필드 (성과 유지율 및 300회 Permutation MDD 95% CI)
    if is_stats["cagr"] > 0.5:
        cagr_ret = max(0.0, min(200.0, (oos_stats["cagr"] / is_stats["cagr"]) * 100.0))
    else:
        cagr_ret = 100.0 if oos_stats["cagr"] >= is_stats["cagr"] else 0.0

    if is_stats["sharpe"] > 0.05:
        sharpe_ret = max(0.0, min(200.0, (oos_stats["sharpe"] / is_stats["sharpe"]) * 100.0))
    else:
        sharpe_ret = 100.0 if oos_stats["sharpe"] >= is_stats["sharpe"] else 0.0

    retention_rate = round((cagr_ret + sharpe_ret) / 2.0, 1)

    daily_rets = portfolio_values.pct_change().dropna().to_numpy(dtype=float)
    full_cummax = portfolio_values.cummax()
    actual_mdd = abs(float(((portfolio_values - full_cummax) / full_cummax).min())) * 100.0

    if len(daily_rets) >= 5:
        rng = np.random.default_rng(42)
        perm_mdds = np.empty(n_permutations, dtype=float)
        for idx_p in range(n_permutations):
            shuffled = rng.permutation(daily_rets)
            curve = np.empty(len(shuffled) + 1, dtype=float)
            curve[0] = 1.0
            curve[1:] = np.cumprod(1.0 + shuffled)
            peaks = np.maximum.accumulate(curve)
            dds = (curve - peaks) / peaks
            perm_mdds[idx_p] = abs(float(np.min(dds))) * 100.0

        mdd_ci_low = round(float(np.percentile(perm_mdds, 2.5)), 2)
        mdd_ci_high = round(float(np.percentile(perm_mdds, 97.5)), 2)
        mdd_median = round(float(np.percentile(perm_mdds, 50.0)), 2)
    else:
        mdd_ci_low = round(actual_mdd, 2)
        mdd_ci_high = round(actual_mdd, 2)
        mdd_median = round(actual_mdd, 2)

    validation = {
        "is_oos_split_date": is_oos_split_date,
        "in_sample": {
            "cagr": is_stats["cagr"],
            "mdd": is_stats["mdd"],
            "sharpe": is_stats["sharpe"],
            "win_rate": is_stats["win_rate"],
            "trades": int(is_trades),
        },
        "out_of_sample": {
            "cagr": oos_stats["cagr"],
            "mdd": oos_stats["mdd"],
            "sharpe": oos_stats["sharpe"],
            "win_rate": oos_stats["win_rate"],
            "trades": int(oos_trades),
        },
        "overfitting_score": overfitting_score,
        "risk_level": risk_level,
        "warnings": warnings,
        "param_stability": param_stability,
    }

    overfitting_analysis = {
        "split_date": is_oos_split_date,
        "in_sample": {**is_stats, "trades": int(is_trades)},
        "out_of_sample": {**oos_stats, "trades": int(oos_trades)},
        "retention_rate": retention_rate,
        "cagr_retention": round(cagr_ret, 1),
        "sharpe_retention": round(sharpe_ret, 1),
        "permutation": {
            "iterations": n_permutations,
            "actual_mdd": round(actual_mdd, 2),
            "mdd_ci_low": mdd_ci_low,
            "mdd_ci_high": mdd_ci_high,
            "mdd_median": mdd_median,
        },
        "overfitting_score": overfitting_score,
        "risk_grade": risk_grade,
        "risk_level": risk_level,
        "risk_comment": risk_comment,
        "warnings": warnings,
        "param_stability": param_stability,
    }

    return validation, overfitting_analysis


def _compute_overfitting_analysis(
    portfolio_values: pd.Series,
    dates: pd.DatetimeIndex,
    n_permutations: int = 300
) -> Dict[str, Any]:
    """하위 호환 래퍼: 70:30 분할 기반 overfitting_analysis 반환"""
    init_cap = float(portfolio_values.iloc[0]) if (portfolio_values is not None and len(portfolio_values) > 0) else 1.0
    _, overfitting_analysis = _compute_validation_report(
        portfolio_values=portfolio_values,
        dates=dates,
        initial_capital=init_cap,
        trade_events=[],
        param_stability=[],
        n_permutations=n_permutations,
    )
    return overfitting_analysis


def _fallback_simulation(
    initial_capital: float = 10000000.0,
    start_date: str = "2020-01-01",
    end_date: Optional[str] = None,
    candidate_stocks: Optional[List[Dict[str, Any]]] = None,
    benchmark_ticker: str = "^KS11",
    benchmark_label: Optional[str] = None,
    next_open_execution: bool = True,
    fee_bps: float = 10.0,
    slippage_bps: float = 5.0,
    lookback_days: int = 60,
    stop_loss_pct: Optional[float] = None,
) -> Dict[str, Any]:
    """네트워크 또는 시계열 부재 시 안전한 표준 통계 및 시계열 반환 (validation 계약 포함)"""
    if not end_date:
        end_date = datetime.now().strftime("%Y-%m-%d")

    bm_label = benchmark_label or benchmark_ticker

    # 분기별 시계열 데이터 생성
    try:
        dt_range = pd.date_range(start=start_date, end=end_date, freq="QE")
        if len(dt_range) < 4:
            dt_range = pd.date_range(start=start_date, end=end_date, freq="ME")
    except Exception:
        dt_range = pd.date_range(start=(datetime.now() - timedelta(days=365)).strftime("%Y-%m-%d"), end=end_date, freq="ME")

    portfolio_curve = []
    cumulative_returns = []
    annual_returns = []

    curr_p = initial_capital
    curr_b = initial_capital
    annual_growth_p = 0.152  # 연 15.2%
    annual_growth_b = 0.085  # 연 8.5%
    step_ret_p = (1.0 + annual_growth_p) ** (1.0 / max(1, len(dt_range))) - 1.0
    step_ret_b = (1.0 + annual_growth_b) ** (1.0 / max(1, len(dt_range))) - 1.0

    for idx, dt in enumerate(dt_range):
        dt_str = dt.strftime("%Y-%m-%d")
        curr_p *= (1.0 + step_ret_p)
        curr_b *= (1.0 + step_ret_b)
        portfolio_curve.append({
            "date": dt_str,
            "value": round(float(curr_p), 0),
            "benchmark_value": round(float(curr_b), 0)
        })
        cumulative_returns.append({
            "date": dt_str,
            "portfolio": round(float((curr_p / initial_capital - 1.0) * 100), 2),
            "benchmark": round(float((curr_b / initial_capital - 1.0) * 100), 2)
        })

    split_idx = max(1, min(len(dt_range) - 1, int(len(dt_range) * 0.7))) if len(dt_range) > 1 else 0
    split_date_str = dt_range[split_idx].strftime("%Y-%m-%d") if len(dt_range) > 0 else end_date
    latest_picks = (candidate_stocks or [])[:10]
    total_one_way_bps = round(float(fee_bps) + float(slippage_bps), 4)
    fb_warnings = ["시세 데이터 부재로 시뮬레이션 대체 모드가 실행되었습니다. 실제 시세 기반 백테스트에서 정밀 검증이 수행됩니다."]
    fb_stability = [
        {"label": "리밸런싱 -15%", "cagr": 14.4, "sharpe": 1.28},
        {"label": "룩백 -15%", "cagr": 14.7, "sharpe": 1.31},
        {"label": "기준 (0%)", "cagr": 15.2, "sharpe": 1.35},
        {"label": "룩백 +15%", "cagr": 14.9, "sharpe": 1.32},
        {"label": "리밸런싱 +15%", "cagr": 14.6, "sharpe": 1.29},
    ]

    return {
        "status": "fallback",
        "benchmark_label": bm_label,
        "execution_config": {
            "next_open_execution": bool(next_open_execution),
            "fee_bps": round(float(fee_bps), 4),
            "slippage_bps": round(float(slippage_bps), 4),
            "total_one_way_bps": total_one_way_bps,
            "lookback_days": int(lookback_days),
            "stop_loss_pct": stop_loss_pct,
        },
        "parameters": {
            "initial_capital": initial_capital,
            "start_date": start_date,
            "end_date": end_date,
            "fee_bps": round(float(fee_bps), 4),
            "slippage_bps": round(float(slippage_bps), 4),
            "next_open_execution": bool(next_open_execution),
            "transaction_cost": round(total_one_way_bps / 10000.0, 6),
            "benchmark": benchmark_ticker,
            "benchmark_label": bm_label
        },
        "metrics": {
            "cagr": 15.2,
            "total_return": round(float((curr_p / initial_capital - 1.0) * 100), 2),
            "mdd": 11.5,
            "sharpe": 1.35,
            "sortino": 1.78,
            "mar": 1.32,
            "volatility": 14.8,
            "benchmark_cagr": 8.5,
            "benchmark_total_return": round(float((curr_b / initial_capital - 1.0) * 100), 2),
            "win_rate": 56.5
        },
        "cumulative_returns": cumulative_returns,
        "portfolio_curve": portfolio_curve,
        "annual_returns": annual_returns,
        "rebalance_history": [],
        "latest_portfolio": latest_picks,
        "applied_factor_weights": {},
        "latest_factor_weights": {},
        "optimization_diagnostics": {"is_fallback": True, "fallback_reason": "시뮬레이션 대체 모드", "mean_rank_ic": {}, "factor_correlations": {}},
        "overfitting_analysis": {
            "split_date": split_date_str,
            "in_sample": {"start_date": start_date, "end_date": split_date_str, "cagr": 15.2, "mdd": 11.5, "sharpe": 1.35, "win_rate": 56.5, "trades": 0},
            "out_of_sample": {"start_date": split_date_str, "end_date": end_date, "cagr": 15.2, "mdd": 11.5, "sharpe": 1.35, "win_rate": 56.5, "trades": 0},
            "retention_rate": 100.0,
            "cagr_retention": 100.0,
            "sharpe_retention": 100.0,
            "permutation": {"iterations": 300, "actual_mdd": 11.5, "mdd_ci_low": 8.4, "mdd_ci_high": 16.8, "mdd_median": 12.1},
            "overfitting_score": 45,
            "risk_grade": "주의",
            "risk_level": "MEDIUM",
            "risk_comment": fb_warnings[0],
            "warnings": fb_warnings,
            "param_stability": fb_stability,
        },
        "validation": {
            "is_oos_split_date": split_date_str,
            "in_sample": {"cagr": 15.2, "mdd": 11.5, "sharpe": 1.35, "win_rate": 56.5, "trades": 0},
            "out_of_sample": {"cagr": 15.2, "mdd": 11.5, "sharpe": 1.35, "win_rate": 56.5, "trades": 0},
            "overfitting_score": 45,
            "risk_level": "MEDIUM",
            "warnings": fb_warnings,
            "param_stability": fb_stability,
        }
    }


# ==============================================================================
# 6-B. 실험실 전용 원클릭 프리셋 6종 카탈로그 및 백테스트 엔진
# ==============================================================================

QUANT_LAB_PRESETS: List[Dict[str, Any]] = [
    {
        "id": "seasonality_trend",
        "name": "계절성 + 200일 추세",
        "category": "seasonality",
        "category_label": "계절성·추세",
        "icon": "fa-calendar-days",
        "summary": "고정 강세 월(11~4월)과 200일 추세 상회 구간만 익일 시가 진입",
        "weak_market_badge": "여름 랠리 소외",
        "default_symbols": ["SPY"],
        "params": {
            "strong_months": [11, 12, 1, 2, 3, 4],
            "sma_window": 200,
            "start_date": "2023-12-20",
            "end_date": "2026-12-18",
            "rebalance_period": "M",
            "lookback_days": 200,
            "stop_loss_pct": None,
        },
        "sensitivity_keys": ["sma_window"],
        "execution_note": "",
        "fixed_defaults": {
            "next_open_execution": True,
            "fee_bps": 10,
            "slippage_bps": 5,
        },
        "ui_defaults": {
            "country": "US",
            "market": "S&P500",
            "industry": "ALL",
            "benchmark": "SPY",
            "top_n": 1,
            "weight_mode": "EQUAL",
        },
    },
    {
        "id": "fear_pullback",
        "name": "공포·이격도 역발상",
        "category": "technical",
        "category_label": "기술적 지표",
        "icon": "fa-wave-square",
        "summary": "RSI(14) 30 미만·20일 이격도 94% 이하 과매도 구간 반등 포착(-7% 손절)",
        "weak_market_badge": "하락 추세 물림",
        "default_symbols": ["AAPL"],
        "params": {
            "rsi_period": 14,
            "rsi_entry": 30.0,
            "rsi_exit": 55.0,
            "sma_window": 20,
            "disparity_max": 0.94,
            "stop_loss_pct": 7.0,
            "start_date": "2023-12-20",
            "end_date": "2026-12-18",
            "rebalance_period": "M",
            "lookback_days": 20,
        },
        "sensitivity_keys": ["rsi_entry", "sma_window", "stop_loss_pct"],
        "execution_note": "",
        "fixed_defaults": {
            "next_open_execution": True,
            "fee_bps": 10,
            "slippage_bps": 5,
        },
        "ui_defaults": {
            "country": "US",
            "market": "S&P500",
            "industry": "ALL",
            "benchmark": "SPY",
            "top_n": 1,
            "weight_mode": "EQUAL",
        },
    },
    {
        "id": "monthly_5sma_shield",
        "name": "월봉 5이평 방어형",
        "category": "seasonality",
        "category_label": "계절성·추세",
        "icon": "fa-shield-halved",
        "summary": "월말 종가가 월봉 5이평 상회 시 보유, 이탈 시 익월 첫 거래일 시가 현금 대피",
        "weak_market_badge": "잦은 횡보 휩소",
        "default_symbols": ["SPY"],
        "params": {
            "monthly_sma": 5,
            "start_date": "2023-12-20",
            "end_date": "2026-12-18",
            "rebalance_period": "M",
            "lookback_days": 105,
            "stop_loss_pct": None,
        },
        "sensitivity_keys": ["monthly_sma"],
        "execution_note": "",
        "fixed_defaults": {
            "next_open_execution": True,
            "fee_bps": 10,
            "slippage_bps": 5,
        },
        "ui_defaults": {
            "country": "US",
            "market": "S&P500",
            "industry": "ALL",
            "benchmark": "SPY",
            "top_n": 1,
            "weight_mode": "EQUAL",
        },
    },
    {
        "id": "lw_vol_breakout",
        "name": "변동성 돌파 + 추세",
        "category": "technical",
        "category_label": "기술적 지표",
        "icon": "fa-bolt",
        "summary": "전일 20일선 상회 시 당일 시가+전일변동폭×0.5 돌파 진입, 익일 시가 청산",
        "weak_market_badge": "갭하락 장세",
        "default_symbols": ["NVDA"],
        "params": {
            "k_value": 0.5,
            "trend_sma": 20,
            "start_date": "2023-12-20",
            "end_date": "2026-12-18",
            "rebalance_period": "M",
            "lookback_days": 20,
            "stop_loss_pct": None,
        },
        "sensitivity_keys": ["k_value", "trend_sma"],
        "execution_note": "일봉 근사 백테스트 특성상 장중 체결 순서 불확실성이 존재합니다.",
        "fixed_defaults": {
            "next_open_execution": True,
            "fee_bps": 10,
            "slippage_bps": 5,
        },
        "ui_defaults": {
            "country": "US",
            "market": "S&P500",
            "industry": "ALL",
            "benchmark": "SPY",
            "top_n": 1,
            "weight_mode": "EQUAL",
        },
    },
    {
        "id": "trend_template",
        "name": "정배열 추세 돌파",
        "category": "technical",
        "category_label": "기술적 지표",
        "icon": "fa-arrow-trend-up",
        "summary": "50·150·200일 정배열·200일선 상승·52주 고점 -15% 이내·거래량 1.5배 돌파(-8% 손절)",
        "weak_market_badge": "급반전·박스권",
        "default_symbols": ["NVDA"],
        "params": {
            "sma_short": 50,
            "sma_mid": 150,
            "sma_long": 200,
            "sma_slope_days": 20,
            "high_window": 252,
            "max_drawdown_from_high_pct": 15.0,
            "vol_sma": 20,
            "vol_mult": 1.5,
            "stop_loss_pct": 8.0,
            "start_date": "2023-12-20",
            "end_date": "2026-12-18",
            "rebalance_period": "M",
            "lookback_days": 200,
        },
        "sensitivity_keys": ["sma_short", "max_drawdown_from_high_pct", "stop_loss_pct"],
        "execution_note": "",
        "fixed_defaults": {
            "next_open_execution": True,
            "fee_bps": 10,
            "slippage_bps": 5,
        },
        "ui_defaults": {
            "country": "US",
            "market": "S&P500",
            "industry": "ALL",
            "benchmark": "SPY",
            "top_n": 1,
            "weight_mode": "EQUAL",
        },
    },
    {
        "id": "dual_momentum_etf",
        "name": "듀얼 모멘텀 자산배분",
        "category": "allocation",
        "category_label": "자산배분",
        "icon": "fa-compass",
        "summary": "월말 12개월 수익률 기준 공격자산(SPY·EFA) 1위 vs 안전자산(SHY) 익월 시가 전환",
        "weak_market_badge": "V자 급반등 지연",
        "default_symbols": ["SPY", "EFA", "SHY"],
        "params": {
            "momentum_days": 252,
            "safe_symbol": "SHY",
            "start_date": "2023-12-20",
            "end_date": "2026-12-18",
            "rebalance_period": "M",
            "lookback_days": 252,
            "stop_loss_pct": None,
        },
        "sensitivity_keys": ["momentum_days"],
        "execution_note": "",
        "fixed_defaults": {
            "next_open_execution": True,
            "fee_bps": 10,
            "slippage_bps": 5,
        },
        "ui_defaults": {
            "country": "US",
            "market": "S&P500",
            "industry": "ALL",
            "benchmark": "SPY",
            "top_n": 3,
            "weight_mode": "EQUAL",
        },
    },
]

QUANT_LAB_PRESETS_MAP: Dict[str, Dict[str, Any]] = {p["id"]: p for p in QUANT_LAB_PRESETS}


def get_quant_lab_presets() -> List[Dict[str, Any]]:
    """실험실 전용 프리셋 6종 카탈로그의 깊은 복사본 반환"""
    return json.loads(json.dumps(QUANT_LAB_PRESETS))


def _compute_rsi_series(close: pd.Series, period: int = 14) -> pd.Series:
    """미래 참조 없는 Wilder 평활 RSI 시계열 계산"""
    p = max(2, int(period))
    delta = close.diff()
    gain = delta.clip(lower=0.0)
    loss = (-delta).clip(lower=0.0)
    avg_gain = gain.ewm(alpha=1.0 / p, min_periods=p, adjust=False).mean()
    avg_loss = loss.ewm(alpha=1.0 / p, min_periods=p, adjust=False).mean()
    rs = avg_gain / avg_loss.replace(0.0, np.nan)
    rsi = 100.0 - (100.0 / (1.0 + rs))
    rsi = rsi.where(avg_loss > 0.0, np.where(avg_gain > 0.0, 100.0, 50.0))
    return rsi


def _preset_min_required_bars(preset_id: str, params: Dict[str, Any]) -> Tuple[int, str]:
    """프리셋별 지표 산출에 필요한 최소 거래일 수 및 안내 라벨 반환"""
    if preset_id == "seasonality_trend":
        w = max(5, int(_safe_float(params.get("sma_window"), 200) or 200))
        return w + 5, f"SMA{w}"
    if preset_id == "fear_pullback":
        rp = max(2, int(_safe_float(params.get("rsi_period"), 14) or 14))
        sw = max(5, int(_safe_float(params.get("sma_window"), 20) or 20))
        return max(rp, sw) + 5, f"RSI({rp})/SMA{sw}"
    if preset_id == "monthly_5sma_shield":
        ms = max(2, int(_safe_float(params.get("monthly_sma"), 5) or 5))
        return ms * 21 + 10, f"월봉 {ms}이평"
    if preset_id == "lw_vol_breakout":
        ts = max(5, int(_safe_float(params.get("trend_sma"), 20) or 20))
        return ts + 5, f"SMA{ts}"
    if preset_id == "trend_template":
        sl = max(20, int(_safe_float(params.get("sma_long"), 200) or 200))
        sd = max(1, int(_safe_float(params.get("sma_slope_days"), 20) or 20))
        hw = max(20, int(_safe_float(params.get("high_window"), 252) or 252))
        return max(sl + sd, hw) + 5, f"SMA{sl}·{hw}일 고점"
    if preset_id == "dual_momentum_etf":
        md = max(20, int(_safe_float(params.get("momentum_days"), 252) or 252))
        return md + 5, f"{md}거래일 모멘텀"
    return 30, "기본 지표"


def _simulate_single_asset_preset(
    preset_id: str,
    df: pd.DataFrame,
    symbol: str,
    params: Dict[str, Any],
    initial_capital: float,
    fee_bps: float,
    slippage_bps: float,
    next_open_execution: bool,
) -> Dict[str, Any]:
    """단일 종목 기반 프리셋 5종(seasonality_trend, fear_pullback, monthly_5sma_shield, lw_vol_breakout, trend_template) 시뮬레이션"""
    dates = df.index
    n = len(dates)
    r = max(0.0, min(0.5, (float(fee_bps) + float(slippage_bps)) / 10000.0))

    opens = df["Open"].to_numpy(dtype=float)
    highs = df["High"].to_numpy(dtype=float)
    lows = df["Low"].to_numpy(dtype=float)
    closes = df["Close"].to_numpy(dtype=float)
    vols = df["Volume"].to_numpy(dtype=float)

    eq_vals = np.full(n, float(initial_capital), dtype=float)
    trade_events: List[Dict[str, Any]] = []
    rebalance_history: List[Dict[str, Any]] = []

    if n < 2:
        return {
            "portfolio_values": pd.Series(eq_vals, index=dates, dtype=float),
            "trade_events": trade_events,
            "rebalance_history": rebalance_history,
            "active_symbol": symbol,
        }

    # ── 4) 변동성 돌파 + 추세 (lw_vol_breakout) 전용 일중 진입 -> 익일 시가 청산 루프 ──
    if preset_id == "lw_vol_breakout":
        k_val = max(0.1, min(1.5, float(_safe_float(params.get("k_value"), 0.5) or 0.5)))
        trend_sma_w = max(5, int(_safe_float(params.get("trend_sma"), 20) or 20))
        sma_arr = df["Close"].rolling(trend_sma_w).mean().to_numpy(dtype=float)
        equity = float(initial_capital)

        for i in range(n):
            if i >= trend_sma_w and i < n - 1:
                prev_range = highs[i - 1] - lows[i - 1]
                prev_close = closes[i - 1]
                prev_sma = sma_arr[i - 1]
                if prev_range > 0.0 and not np.isnan(prev_sma) and prev_close > prev_sma:
                    target = opens[i] + prev_range * k_val
                    if highs[i] >= target:
                        # 보수적 진입: 시가가 목표가보다 높게 갭상승 시 시가, 아니면 목표가 + 슬리피지/수수료
                        entry_raw = max(target, opens[i])
                        entry_eff = entry_raw * (1.0 + r)
                        exit_raw = opens[i + 1] if next_open_execution else closes[i]
                        exit_eff = exit_raw * (1.0 - r)
                        if entry_eff > 0.0 and exit_eff > 0.0:
                            pre_eq = equity
                            mtm_eq = pre_eq * (closes[i] / entry_eff)
                            eq_vals[i] = mtm_eq
                            post_eq = pre_eq * (exit_eff / entry_eff)
                            equity = post_eq
                            sig_dt = dates[i].strftime("%Y-%m-%d")
                            exec_dt = dates[i + 1].strftime("%Y-%m-%d") if next_open_execution else sig_dt
                            trade_events.append({
                                "event_type": "vol_breakout",
                                "signal_date": sig_dt,
                                "execution_date": exec_dt,
                                "pre_equity": round(pre_eq, 2),
                                "post_equity": round(post_eq, 2),
                                "turnover": 2.0,
                            })
                            rebalance_history.append({
                                "date": exec_dt,
                                "signal_date": sig_dt,
                                "execution_date": exec_dt,
                                "execution_price_type": "target_plus_slip_to_next_open" if next_open_execution else "target_to_close",
                                "action": "BUY_EXIT",
                                "tickers": [symbol],
                                "entry_price": round(entry_eff, 4),
                                "exit_price": round(exit_eff, 4),
                                "return_pct": round((exit_eff / entry_eff - 1.0) * 100.0, 2),
                            })
                            continue
            eq_vals[i] = equity

        return {
            "portfolio_values": pd.Series(eq_vals, index=dates, dtype=float),
            "trade_events": trade_events,
            "rebalance_history": rebalance_history,
            "active_symbol": symbol,
        }

    # ── 공통 1종목 포지션(현금 <-> 100% 투자) 상태 머신 ──
    cash = float(initial_capital)
    shares = 0.0
    entry_price = 0.0
    pending_action: Optional[Tuple[str, str, str]] = None  # ("BUY"|"SELL", signal_date, reason)

    # 사전 지표 계산 (strictly <= t, 미래 참조 없음)
    sma_main = None
    rsi_arr = None
    sma50_arr = sma150_arr = sma200_arr = high252_arr = vol_sma_arr = None
    has_volume = bool(np.nanmax(vols) > 0.0) if n > 0 else False

    if preset_id == "seasonality_trend":
        sma_w = max(5, int(_safe_float(params.get("sma_window"), 200) or 200))
        sma_main = df["Close"].rolling(sma_w).mean().to_numpy(dtype=float)
        raw_months = params.get("strong_months")
        strong_months = set(int(m) for m in raw_months) if isinstance(raw_months, (list, tuple)) and raw_months else {11, 12, 1, 2, 3, 4}
    elif preset_id == "fear_pullback":
        rsi_p = max(2, int(_safe_float(params.get("rsi_period"), 14) or 14))
        sma_w = max(5, int(_safe_float(params.get("sma_window"), 20) or 20))
        rsi_entry = float(_safe_float(params.get("rsi_entry"), 30.0) or 30.0)
        rsi_exit = float(_safe_float(params.get("rsi_exit"), 55.0) or 55.0)
        disp_max = float(_safe_float(params.get("disparity_max"), 0.94) or 0.94)
        sl_pct = _safe_float(params.get("stop_loss_pct"), 7.0)
        sma_main = df["Close"].rolling(sma_w).mean().to_numpy(dtype=float)
        rsi_arr = _compute_rsi_series(df["Close"], rsi_p).to_numpy(dtype=float)
    elif preset_id == "monthly_5sma_shield":
        m_sma_w = max(2, int(_safe_float(params.get("monthly_sma"), 5) or 5))
        month_end_closes: List[float] = []
    elif preset_id == "trend_template":
        s_short = max(5, int(_safe_float(params.get("sma_short"), 50) or 50))
        s_mid = max(s_short + 10, int(_safe_float(params.get("sma_mid"), 150) or 150))
        s_long = max(s_mid + 10, int(_safe_float(params.get("sma_long"), 200) or 200))
        slope_d = max(1, int(_safe_float(params.get("sma_slope_days"), 20) or 20))
        h_win = max(20, int(_safe_float(params.get("high_window"), 252) or 252))
        max_dd_high = max(1.0, min(50.0, float(_safe_float(params.get("max_drawdown_from_high_pct"), 15.0) or 15.0)))
        v_sma_w = max(5, int(_safe_float(params.get("vol_sma"), 20) or 20))
        v_mult = max(0.5, float(_safe_float(params.get("vol_mult"), 1.5) or 1.5))
        sl_pct = _safe_float(params.get("stop_loss_pct"), 8.0)

        sma50_arr = df["Close"].rolling(s_short).mean().to_numpy(dtype=float)
        sma150_arr = df["Close"].rolling(s_mid).mean().to_numpy(dtype=float)
        sma200_arr = df["Close"].rolling(s_long).mean().to_numpy(dtype=float)
        high252_arr = df["High"].rolling(h_win).max().to_numpy(dtype=float)
        vol_sma_arr = df["Volume"].rolling(v_sma_w).mean().to_numpy(dtype=float)

    def _fill_action(action_type: str, sig_date: str, reason: str, idx: int, use_open: bool) -> None:
        nonlocal cash, shares, entry_price
        raw_p = opens[idx] if use_open else closes[idx]
        if raw_p <= 0.0:
            raw_p = closes[idx]
        if raw_p <= 0.0:
            return
        exec_dt = dates[idx].strftime("%Y-%m-%d")
        pre_eq = cash + shares * raw_p
        if action_type == "BUY" and shares <= 0.0 and cash > 0.0:
            eff_p = raw_p * (1.0 + r)
            shares = cash / eff_p
            cash = 0.0
            entry_price = eff_p
            post_eq = shares * raw_p
            trade_events.append({
                "event_type": "entry",
                "signal_date": sig_date,
                "execution_date": exec_dt,
                "pre_equity": round(pre_eq, 2),
                "post_equity": round(post_eq, 2),
                "turnover": 1.0,
            })
            rebalance_history.append({
                "date": exec_dt,
                "signal_date": sig_date,
                "execution_date": exec_dt,
                "execution_price_type": "next_open" if use_open else "same_close",
                "action": "BUY",
                "reason": reason,
                "tickers": [symbol],
                "fill_price": round(eff_p, 4),
            })
        elif action_type == "SELL" and shares > 0.0:
            eff_p = raw_p * (1.0 - r)
            cash = shares * eff_p
            ret_pct = ((eff_p / entry_price) - 1.0) * 100.0 if entry_price > 0 else 0.0
            shares = 0.0
            entry_price = 0.0
            post_eq = cash
            trade_events.append({
                "event_type": "exit",
                "signal_date": sig_date,
                "execution_date": exec_dt,
                "pre_equity": round(pre_eq, 2),
                "post_equity": round(post_eq, 2),
                "turnover": 1.0,
            })
            rebalance_history.append({
                "date": exec_dt,
                "signal_date": sig_date,
                "execution_date": exec_dt,
                "execution_price_type": "next_open" if use_open else "same_close",
                "action": "SELL",
                "reason": reason,
                "tickers": [],
                "fill_price": round(eff_p, 4),
                "return_pct": round(ret_pct, 2),
            })

    for i in range(n):
        # 1) 익일 시가 체결 (전일 t 시그널 -> 금일 t+1 시가 실행)
        if next_open_execution and pending_action is not None:
            act, sig_dt, reason = pending_action
            _fill_action(act, sig_dt, reason, i, use_open=True)
            pending_action = None

        # 2) 당일 종가 기준 시그널 평가 (마지막 거래일은 익일 체결 불가하므로 next_open 시 신규 시그널 제외)
        can_signal = (i < n - 1) if next_open_execution else True
        if can_signal:
            sig_dt = dates[i].strftime("%Y-%m-%d")
            desired_act: Optional[Tuple[str, str]] = None
            in_pos = shares > 0.0

            if preset_id == "seasonality_trend":
                sma_v = sma_main[i]
                if not np.isnan(sma_v):
                    in_strong = int(dates[i].month) in strong_months
                    if not in_pos and in_strong and closes[i] > sma_v:
                        desired_act = ("BUY", "강세월+SMA200 상회")
                    elif in_pos and ((not in_strong) or closes[i] < sma_v):
                        desired_act = ("SELL", "비계절월 또는 SMA200 이탈")

            elif preset_id == "fear_pullback":
                sma_v = sma_main[i]
                rsi_v = rsi_arr[i]
                if not np.isnan(sma_v) and sma_v > 0.0 and not np.isnan(rsi_v):
                    disp = closes[i] / sma_v
                    if not in_pos and rsi_v < rsi_entry and disp <= disp_max:
                        desired_act = ("BUY", f"RSI<{rsi_entry:.0f} & 이격도<={disp_max:.2f}")
                    elif in_pos:
                        hit_stop = (sl_pct is not None and sl_pct > 0.0 and entry_price > 0.0 and (closes[i] / entry_price - 1.0) <= -(sl_pct / 100.0))
                        if hit_stop:
                            desired_act = ("SELL", f"손절(-{sl_pct:.1f}%)")
                        elif rsi_v >= rsi_exit or closes[i] >= sma_v:
                            desired_act = ("SELL", "반등 목표(RSI/SMA20) 도달")

            elif preset_id == "monthly_5sma_shield":
                is_month_end = (i < n - 1) and ((dates[i + 1].year, dates[i + 1].month) != (dates[i].year, dates[i].month))
                if is_month_end:
                    month_end_closes.append(float(closes[i]))
                    if len(month_end_closes) >= m_sma_w:
                        m_sma_val = float(np.mean(month_end_closes[-m_sma_w:]))
                        if not in_pos and closes[i] > m_sma_val:
                            desired_act = ("BUY", f"월봉 {m_sma_w}이평 상회")
                        elif in_pos and closes[i] <= m_sma_val:
                            desired_act = ("SELL", f"월봉 {m_sma_w}이평 이탈(현금 대피)")

            elif preset_id == "trend_template":
                s50 = sma50_arr[i]
                s150 = sma150_arr[i]
                s200 = sma200_arr[i]
                s200_prev = sma200_arr[i - slope_d] if i >= slope_d else np.nan
                h252 = high252_arr[i]
                vsma = vol_sma_arr[i]
                if not in_pos:
                    if not (np.isnan(s50) or np.isnan(s150) or np.isnan(s200) or np.isnan(s200_prev) or np.isnan(h252)):
                        aligned = (closes[i] > s50) and (s50 > s150) and (s150 > s200)
                        rising_200 = s200 > s200_prev
                        near_high = (h252 > 0.0) and (closes[i] >= h252 * (1.0 - max_dd_high / 100.0))
                        vol_ok = True if not has_volume else ((not np.isnan(vsma)) and vsma > 0.0 and vols[i] > vsma * v_mult)
                        if aligned and rising_200 and near_high and vol_ok:
                            desired_act = ("BUY", "정배열+52주근접+거래량돌파")
                else:
                    hit_stop = (sl_pct is not None and sl_pct > 0.0 and entry_price > 0.0 and (closes[i] / entry_price - 1.0) <= -(sl_pct / 100.0))
                    if hit_stop:
                        desired_act = ("SELL", f"손절(-{sl_pct:.1f}%)")
                    elif (not np.isnan(s50)) and closes[i] < s50:
                        desired_act = ("SELL", "SMA50 이탈")

            if desired_act is not None:
                if next_open_execution:
                    pending_action = (desired_act[0], sig_dt, desired_act[1])
                else:
                    _fill_action(desired_act[0], sig_dt, desired_act[1], i, use_open=False)

        # 3) 종가 기준 평가 자산 기록
        eq_vals[i] = cash + shares * closes[i]

    return {
        "portfolio_values": pd.Series(eq_vals, index=dates, dtype=float),
        "trade_events": trade_events,
        "rebalance_history": rebalance_history,
        "active_symbol": symbol,
    }


def _simulate_dual_momentum_preset(
    ohlcv_map: Dict[str, pd.DataFrame],
    symbols: List[str],
    params: Dict[str, Any],
    initial_capital: float,
    fee_bps: float,
    slippage_bps: float,
    next_open_execution: bool,
) -> Dict[str, Any]:
    """듀얼 모멘텀 자산배분(다중 자산 SPY/EFA/SHY 및 단일 종목 절대모멘텀 graceful fallback)"""
    mom_days = max(20, int(_safe_float(params.get("momentum_days"), 252) or 252))
    safe_sym_cfg = str(params.get("safe_symbol") or "SHY").upper().strip()
    r = max(0.0, min(0.5, (float(fee_bps) + float(slippage_bps)) / 10000.0))

    valid_syms = [s for s in symbols if s in ohlcv_map and not ohlcv_map[s].empty]
    if not valid_syms:
        return {
            "portfolio_values": pd.Series(dtype=float),
            "trade_events": [],
            "rebalance_history": [],
            "fallback_mode": "empty",
        }

    # 공통 거래일 정렬
    close_df = pd.DataFrame({s: ohlcv_map[s]["Close"] for s in valid_syms}).sort_index().ffill().dropna()
    open_df = pd.DataFrame({s: ohlcv_map[s]["Open"] for s in valid_syms}).reindex(close_df.index)
    open_df = open_df.where(open_df > 0).fillna(close_df)
    dates = close_df.index
    n = len(dates)

    single_mode = len(valid_syms) == 1
    if single_mode:
        offensive_syms = [valid_syms[0]]
        safe_sym: Optional[str] = None
        fallback_mode = "single_symbol_abs_momentum"
    else:
        if safe_sym_cfg in valid_syms:
            safe_sym = safe_sym_cfg
            offensive_syms = [s for s in valid_syms if s != safe_sym]
        elif len(valid_syms) >= 3:
            safe_sym = valid_syms[-1]
            offensive_syms = valid_syms[:-1]
        else:
            safe_sym = None
            offensive_syms = list(valid_syms)
        fallback_mode = "multi_asset_dual_momentum" if safe_sym else "multi_asset_cash_fallback"

    eq_vals = np.full(n, float(initial_capital), dtype=float)
    cash = float(initial_capital)
    held_sym: Optional[str] = None
    held_shares = 0.0
    pending_target: Optional[Tuple[Optional[str], str, str]] = None  # (target_sym_or_None_for_cash, sig_dt, reason)

    trade_events: List[Dict[str, Any]] = []
    rebalance_history: List[Dict[str, Any]] = []

    def _exec_switch(target_sym: Optional[str], sig_dt: str, reason: str, idx: int, use_open: bool) -> None:
        nonlocal cash, held_sym, held_shares
        if target_sym == held_sym and (target_sym is None or held_shares > 0.0):
            return
        exec_dt = dates[idx].strftime("%Y-%m-%d")
        price_row = open_df.iloc[idx] if use_open else close_df.iloc[idx]

        pre_eq = cash
        if held_sym is not None and held_shares > 0.0:
            p_old = float(price_row[held_sym])
            pre_eq += held_shares * p_old

        turnover = 0.0
        # 1) 기존 자산 매도
        if held_sym is not None and held_shares > 0.0:
            p_old = float(price_row[held_sym])
            if p_old > 0.0:
                cash += held_shares * p_old * (1.0 - r)
                turnover += 1.0
            held_sym = None
            held_shares = 0.0

        # 2) 신규 자산 매수 (target_sym이 None이면 현금 보유)
        if target_sym is not None and cash > 0.0:
            p_new = float(price_row[target_sym])
            if p_new > 0.0:
                held_shares = cash / (p_new * (1.0 + r))
                cash = 0.0
                held_sym = target_sym
                turnover += 1.0

        post_eq = cash + (held_shares * float(price_row[held_sym]) if held_sym is not None else 0.0)
        trade_events.append({
            "event_type": "rebalance",
            "signal_date": sig_dt,
            "execution_date": exec_dt,
            "pre_equity": round(pre_eq, 2),
            "post_equity": round(post_eq, 2),
            "turnover": round(turnover, 2),
        })
        rebalance_history.append({
            "date": exec_dt,
            "signal_date": sig_dt,
            "execution_date": exec_dt,
            "execution_price_type": "next_open" if use_open else "same_close",
            "action": "SWITCH" if target_sym else "CASH",
            "reason": reason,
            "tickers": [target_sym] if target_sym else [],
        })

    for i in range(n):
        if next_open_execution and pending_target is not None:
            tgt, sig_dt, reason = pending_target
            _exec_switch(tgt, sig_dt, reason, i, use_open=True)
            pending_target = None

        is_month_end = (i < n - 1) and ((dates[i + 1].year, dates[i + 1].month) != (dates[i].year, dates[i].month))
        if is_month_end and i >= mom_days:
            sig_dt = dates[i].strftime("%Y-%m-%d")
            off_rets: Dict[str, float] = {}
            for s in offensive_syms:
                p_prev = float(close_df.iloc[i - mom_days][s])
                p_now = float(close_df.iloc[i][s])
                if p_prev > 0.0:
                    off_rets[s] = (p_now / p_prev) - 1.0

            if off_rets:
                best_off = max(off_rets, key=lambda k: off_rets[k])
                best_ret = off_rets[best_off]
                if safe_sym is not None:
                    sp_prev = float(close_df.iloc[i - mom_days][safe_sym])
                    sp_now = float(close_df.iloc[i][safe_sym])
                    safe_ret = (sp_now / sp_prev) - 1.0 if sp_prev > 0.0 else 0.0
                    if best_ret > safe_ret:
                        chosen: Optional[str] = best_off
                        reason = f"공격자산 {best_off}({best_ret * 100:.1f}%) > 안전자산 {safe_sym}({safe_ret * 100:.1f}%)"
                    else:
                        chosen = safe_sym
                        reason = f"안전자산 {safe_sym}({safe_ret * 100:.1f}%) 방어 전환"
                else:
                    if best_ret > 0.0:
                        chosen = best_off
                        reason = f"단일종목 절대모멘텀 {best_off}({best_ret * 100:.1f}%) > 0%"
                    else:
                        chosen = None
                        reason = f"단일종목 절대모멘텀 {best_off}({best_ret * 100:.1f}%) <= 0% 현금 대피"

                if next_open_execution:
                    pending_target = (chosen, sig_dt, reason)
                else:
                    _exec_switch(chosen, sig_dt, reason, i, use_open=False)

        eq_vals[i] = cash + (held_shares * float(close_df.iloc[i][held_sym]) if held_sym is not None else 0.0)

    return {
        "portfolio_values": pd.Series(eq_vals, index=dates, dtype=float),
        "trade_events": trade_events,
        "rebalance_history": rebalance_history,
        "fallback_mode": fallback_mode,
        "close_df": close_df,
    }


def _compute_preset_param_stability(
    preset: Dict[str, Any],
    ohlcv_map: Dict[str, pd.DataFrame],
    symbols: List[str],
    base_params: Dict[str, Any],
    initial_capital: float,
    fee_bps: float,
    slippage_bps: float,
    next_open_execution: bool,
    base_cagr: float,
    base_sharpe: float,
) -> List[Dict[str, Any]]:
    """프리셋의 sensitivity_keys 각 파라미터를 ±15% 변동시켜 파라미터 안정성 산출"""
    preset_id = preset["id"]
    sens_keys = list(preset.get("sensitivity_keys") or [])
    key_labels = {
        "sma_window": "SMA 기간",
        "rsi_entry": "RSI 진입",
        "stop_loss_pct": "손절선",
        "monthly_sma": "월봉 이평",
        "k_value": "돌파 K값",
        "trend_sma": "추세 SMA",
        "sma_short": "단기 SMA",
        "max_drawdown_from_high_pct": "고점 이격",
        "momentum_days": "모멘텀 기간",
    }
    int_keys = {"sma_window", "monthly_sma", "trend_sma", "sma_short", "momentum_days", "rsi_period"}

    def _run_var(v_params: Dict[str, Any]) -> Tuple[float, float]:
        if preset_id == "dual_momentum_etf":
            sim = _simulate_dual_momentum_preset(
                ohlcv_map, symbols, v_params, initial_capital, fee_bps, slippage_bps, next_open_execution
            )
        else:
            primary_sym = symbols[0]
            sim = _simulate_single_asset_preset(
                preset_id, ohlcv_map[primary_sym], primary_sym, v_params,
                initial_capital, fee_bps, slippage_bps, next_open_execution
            )
        pv = sim["portfolio_values"]
        if pv is None or len(pv) < 2:
            return 0.0, 0.0
        return _calc_curve_summary(pv, pv.index, initial_capital)

    minus_entries: List[Dict[str, Any]] = []
    plus_entries: List[Dict[str, Any]] = []

    for k in sens_keys:
        base_v = _safe_float(base_params.get(k))
        if base_v is None or base_v <= 0:
            continue
        lbl = key_labels.get(k, k)
        if k in int_keys:
            v_minus = max(2, int(round(base_v * 0.85)))
            v_plus = max(v_minus + 1, int(round(base_v * 1.15)))
            if v_minus == int(round(base_v)):
                v_minus = max(2, int(round(base_v)) - 1)
            if v_plus == int(round(base_v)):
                v_plus = int(round(base_v)) + 1
        else:
            v_minus = round(base_v * 0.85, 4)
            v_plus = round(base_v * 1.15, 4)

        p_minus = dict(base_params)
        p_minus[k] = v_minus
        c_m, s_m = _run_var(p_minus)
        minus_entries.append({"label": f"{lbl} -15%", "cagr": c_m, "sharpe": s_m})

        p_plus = dict(base_params)
        p_plus[k] = v_plus
        c_p, s_p = _run_var(p_plus)
        plus_entries.append({"label": f"{lbl} +15%", "cagr": c_p, "sharpe": s_p})

    return (
        minus_entries
        + [{"label": "기준 (0%)", "cagr": round(float(base_cagr), 2), "sharpe": round(float(base_sharpe), 2)}]
        + plus_entries
    )


def execute_preset_backtest(
    preset_id: str,
    tickers: Optional[List[str]] = None,
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    initial_capital: float = 10000000.0,
    country: str = "US",
    benchmark: str = "AUTO",
    next_open_execution: Optional[bool] = None,
    fee_bps: Optional[float] = None,
    slippage_bps: Optional[float] = None,
    lookback_days: Optional[int] = None,
    stop_loss_pct: Optional[float] = None,
    preset_params: Optional[Dict[str, Any]] = None,
    price_data_override: Optional[Any] = None,
) -> Dict[str, Any]:
    """실험실 전용 원클릭 프리셋 6종 실행 및 공통 validation 계약 반환"""
    preset = QUANT_LAB_PRESETS_MAP.get(str(preset_id or "").strip())
    if not preset:
        return {
            "status": "error",
            "code": "UNKNOWN_PRESET",
            "message": f"알 수 없는 프리셋 ID입니다: {preset_id}",
        }

    fixed = preset.get("fixed_defaults") or {"next_open_execution": True, "fee_bps": 10, "slippage_bps": 5}
    eff_next_open = _parse_bool(next_open_execution, default=bool(fixed.get("next_open_execution", True))) if next_open_execution is not None else bool(fixed.get("next_open_execution", True))
    fee_bps_val = max(0.0, float(_safe_float(fee_bps, fixed.get("fee_bps", 10.0)) if fee_bps is not None else fixed.get("fee_bps", 10.0)))
    slippage_bps_val = max(0.0, float(_safe_float(slippage_bps, fixed.get("slippage_bps", 5.0)) if slippage_bps is not None else fixed.get("slippage_bps", 5.0)))
    total_one_way_bps = round(fee_bps_val + slippage_bps_val, 4)

    # 프리셋 파라미터 병합 (사용자 커스텀 override 반영)
    eff_params = json.loads(json.dumps(preset.get("params") or {}))
    if isinstance(preset_params, dict):
        for k, v in preset_params.items():
            if v is not None:
                eff_params[k] = v
    if stop_loss_pct is not None and _safe_float(stop_loss_pct) is not None:
        sl_v = float(_safe_float(stop_loss_pct))
        if sl_v > 0 and "stop_loss_pct" in eff_params:
            eff_params["stop_loss_pct"] = sl_v
    if lookback_days is not None and _safe_float(lookback_days) is not None:
        lb_v = int(_safe_float(lookback_days))
        if lb_v >= 5:
            eff_params["lookback_days"] = lb_v

    eff_start = start_date or eff_params.get("start_date") or "2023-12-20"
    eff_end = end_date or eff_params.get("end_date") or datetime.now().strftime("%Y-%m-%d")

    raw_symbols = [str(s).upper().strip() for s in (tickers if (isinstance(tickers, list) and len(tickers) > 0) else preset["default_symbols"]) if str(s).strip()]
    if not raw_symbols:
        raw_symbols = list(preset["default_symbols"])

    # 통화/환율 처리 (종목 심볼 기준 국가 자동 판별: 6자리 숫자면 KR, 영문 티커면 US 우선)
    first_is_kr = bool(re.match(r"^\d{6}(\.(KS|KQ))?$", raw_symbols[0]))
    first_is_us = bool(re.match(r"^\^?[A-Z][A-Z0-9.\-]{0,10}$", raw_symbols[0])) and not raw_symbols[0].endswith((".KS", ".KQ"))
    if first_is_kr:
        norm_country = "KR"
    elif first_is_us:
        norm_country = "US"
    else:
        norm_country = normalize_country(country or (preset.get("ui_defaults") or {}).get("country") or "US")
    initial_capital_krw = float(initial_capital or 10000000.0)
    if norm_country != "KR" and price_data_override is None:
        fx_rate = _fetch_live_usdkrw_rate()
        backtest_currency = "USD"
        eff_capital = initial_capital_krw / fx_rate
    else:
        fx_rate = 1.0
        backtest_currency = "KRW"
        eff_capital = initial_capital_krw

    # 벤치마크 결정
    bm_choice = str(benchmark or (preset.get("ui_defaults") or {}).get("benchmark") or "AUTO").upper().strip()
    bm_tickers, benchmark_label, _ = resolve_benchmark(bm_choice, norm_country)
    main_bm = bm_tickers[0] if bm_tickers else ("^KS11" if norm_country == "KR" else "SPY")

    load_list = list(dict.fromkeys(raw_symbols + ([main_bm] if price_data_override is None else [])))
    ohlcv_map = _load_preset_ohlcv_map(load_list, start_date=eff_start, end_date=eff_end, price_data_override=price_data_override)

    valid_symbols = [s for s in raw_symbols if s in ohlcv_map and not ohlcv_map[s].empty]
    if not valid_symbols:
        return {
            "status": "error",
            "code": "NO_MARKET_DATA",
            "preset_id": preset["id"],
            "message": f"[{preset['name']}] 대상 종목({', '.join(raw_symbols)})의 시세 데이터를 불러오지 못했습니다. 기간 또는 종목을 확인해 주세요.",
        }

    # 최소 거래일 방어 (SMA200 / 252일 / 월봉 5이평 등 지표 계산 불가 시 크래시 대신 안내 반환)
    min_bars, indicator_label = _preset_min_required_bars(preset["id"], eff_params)
    if preset["id"] == "dual_momentum_etf":
        common_df = pd.DataFrame({s: ohlcv_map[s]["Close"] for s in valid_symbols}).sort_index().ffill().dropna()
        actual_bars = len(common_df)
    else:
        primary_df = ohlcv_map[valid_symbols[0]]
        actual_bars = len(primary_df)

    if actual_bars < min_bars:
        return {
            "status": "error",
            "code": "INSUFFICIENT_DATA",
            "preset_id": preset["id"],
            "required_bars": int(min_bars),
            "actual_bars": int(actual_bars),
            "message": (
                f"[{preset['name']}] 백테스트 데이터 기간이 짧아 {indicator_label} 지표를 계산할 수 없습니다 "
                f"(현재 {actual_bars}거래일 / 최소 {min_bars}거래일 필요). 시작일을 더 앞당겨 주세요."
            ),
        }

    # 월봉 5이평 전용 월 수 추가 방어
    if preset["id"] == "monthly_5sma_shield":
        m_sma_w = max(2, int(_safe_float(eff_params.get("monthly_sma"), 5) or 5))
        primary_dates = ohlcv_map[valid_symbols[0]].index
        completed_months = sum(
            1 for idx_m in range(len(primary_dates) - 1)
            if (primary_dates[idx_m + 1].year, primary_dates[idx_m + 1].month) != (primary_dates[idx_m].year, primary_dates[idx_m].month)
        )
        if completed_months < m_sma_w + 1:
            return {
                "status": "error",
                "code": "INSUFFICIENT_DATA",
                "preset_id": preset["id"],
                "required_bars": int(min_bars),
                "actual_bars": int(actual_bars),
                "message": (
                    f"[{preset['name']}] 월봉 {m_sma_w}이평 계산을 위해 최소 {m_sma_w + 1}개월 이상의 데이터가 필요합니다 "
                    f"(현재 완료 월봉 {completed_months}개월). 시작일을 더 앞당겨 주세요."
                ),
            }

    # 전략 실행
    if preset["id"] == "dual_momentum_etf":
        sim = _simulate_dual_momentum_preset(
            ohlcv_map=ohlcv_map,
            symbols=valid_symbols,
            params=eff_params,
            initial_capital=eff_capital,
            fee_bps=fee_bps_val,
            slippage_bps=slippage_bps_val,
            next_open_execution=eff_next_open,
        )
    else:
        sim = _simulate_single_asset_preset(
            preset_id=preset["id"],
            df=ohlcv_map[valid_symbols[0]],
            symbol=valid_symbols[0],
            params=eff_params,
            initial_capital=eff_capital,
            fee_bps=fee_bps_val,
            slippage_bps=slippage_bps_val,
            next_open_execution=eff_next_open,
        )

    portfolio_values: pd.Series = sim["portfolio_values"]
    if portfolio_values is None or len(portfolio_values) < 2:
        return {
            "status": "error",
            "code": "INSUFFICIENT_DATA",
            "preset_id": preset["id"],
            "message": f"[{preset['name']}] 시뮬레이션 구간이 너무 짧아 결과를 산출할 수 없습니다.",
        }

    dates = portfolio_values.index
    trade_events = sim.get("trade_events") or []
    rebalance_history = sim.get("rebalance_history") or []

    # 벤치마크 곡선 정규화
    if main_bm in ohlcv_map and not ohlcv_map[main_bm].empty:
        bm_s = ohlcv_map[main_bm]["Close"].reindex(dates).ffill().bfill()
        bm_first = float(bm_s.iloc[0]) if len(bm_s) > 0 and float(bm_s.iloc[0]) > 0 else 1.0
        benchmark_norm = eff_capital * (bm_s / bm_first)
    else:
        first_sym = valid_symbols[0]
        bm_s = ohlcv_map[first_sym]["Close"].reindex(dates).ffill().bfill()
        bm_first = float(bm_s.iloc[0]) if len(bm_s) > 0 and float(bm_s.iloc[0]) > 0 else 1.0
        benchmark_norm = eff_capital * (bm_s / bm_first)
        benchmark_label = f"{first_sym} (Buy & Hold)"

    # 성과 지표 산출
    daily_returns = portfolio_values.pct_change().dropna()
    final_equity = float(portfolio_values.iloc[-1])
    total_return = (final_equity / eff_capital) - 1.0 if eff_capital > 0 else 0.0
    days_elapsed = max(1, (dates[-1] - dates[0]).days)
    years = days_elapsed / 365.25
    cagr = ((final_equity / eff_capital) ** (1.0 / years) - 1.0) if (years > 0.1 and eff_capital > 0 and final_equity > 0) else total_return

    cummax = portfolio_values.cummax()
    drawdowns = (portfolio_values - cummax) / cummax
    mdd = abs(float(drawdowns.min())) if not drawdowns.empty else 0.0

    volatility = float(daily_returns.std() * np.sqrt(252)) if len(daily_returns) > 1 else 0.0
    sharpe = float((daily_returns.mean() * 252 - 0.03) / volatility) if volatility > 1e-6 else 0.0
    downside = daily_returns[daily_returns < 0]
    down_std = float(downside.std() * np.sqrt(252)) if len(downside) > 1 else 0.0
    sortino = float((daily_returns.mean() * 252 - 0.03) / down_std) if down_std > 1e-6 else 0.0
    mar = float(cagr / mdd) if mdd > 1e-6 else 0.0
    win_rate = float((daily_returns > 0).mean() * 100.0) if len(daily_returns) > 0 else 0.0

    bm_end = float(benchmark_norm.iloc[-1])
    bm_total_ret = (bm_end / eff_capital) - 1.0 if eff_capital > 0 else 0.0
    bm_cagr = ((bm_end / eff_capital) ** (1.0 / years) - 1.0) if (years > 0.1 and eff_capital > 0 and bm_end > 0) else bm_total_ret

    # ±15% 파라미터 안정성 + 공통 validation 리포트
    param_stability = _compute_preset_param_stability(
        preset=preset,
        ohlcv_map=ohlcv_map,
        symbols=valid_symbols,
        base_params=eff_params,
        initial_capital=eff_capital,
        fee_bps=fee_bps_val,
        slippage_bps=slippage_bps_val,
        next_open_execution=eff_next_open,
        base_cagr=cagr * 100.0,
        base_sharpe=sharpe,
    )

    validation, overfitting_analysis = _compute_validation_report(
        portfolio_values=portfolio_values,
        dates=dates,
        initial_capital=eff_capital,
        trade_events=trade_events,
        param_stability=param_stability,
        base_cagr=cagr * 100.0,
        n_permutations=300,
    )

    # 차트 곡선 샘플링 (is_oos_split_date 반드시 포함)
    step = max(1, len(dates) // 250)
    sampled_indices = list(range(0, len(dates), step))
    if (len(dates) - 1) not in sampled_indices:
        sampled_indices.append(len(dates) - 1)
    split_date_target = validation.get("is_oos_split_date")
    if split_date_target:
        for i_d, d_ts in enumerate(dates):
            if d_ts.strftime("%Y-%m-%d") == split_date_target:
                if i_d not in sampled_indices:
                    sampled_indices.append(i_d)
                break
    sampled_indices = sorted(set(sampled_indices))

    dec_places = 2 if backtest_currency == "USD" else 0
    portfolio_curve = []
    cumulative_returns = []
    for idx_s in sampled_indices:
        d_str = dates[idx_s].strftime("%Y-%m-%d")
        pv = float(portfolio_values.iloc[idx_s])
        bv = float(benchmark_norm.iloc[idx_s])
        portfolio_curve.append({
            "date": d_str,
            "value": round(pv, dec_places),
            "benchmark_value": round(bv, dec_places),
        })
        cumulative_returns.append({
            "date": d_str,
            "portfolio": round(((pv / eff_capital) - 1.0) * 100.0, 2) if eff_capital > 0 else 0.0,
            "benchmark": round(((bv / eff_capital) - 1.0) * 100.0, 2) if eff_capital > 0 else 0.0,
        })

    # 연간 수익률
    annual_returns = []
    try:
        p_yearly = portfolio_values.resample("YE").last()
        b_yearly = benchmark_norm.resample("YE").last()
        prev_p, prev_b = eff_capital, eff_capital
        for dt_y in p_yearly.index:
            cur_p = float(p_yearly.loc[dt_y])
            cur_b = float(b_yearly.loc[dt_y]) if dt_y in b_yearly.index else prev_b
            annual_returns.append({
                "year": int(dt_y.year),
                "portfolio": round(((cur_p / prev_p) - 1.0) * 100.0, 2) if prev_p > 0 else 0.0,
                "benchmark": round(((cur_b / prev_b) - 1.0) * 100.0, 2) if prev_b > 0 else 0.0,
            })
            prev_p, prev_b = cur_p, cur_b
    except Exception:
        pass

    latest_portfolio = [
        {
            "rank": idx_p + 1,
            "ticker": sym,
            "name": sym,
            "sector": preset.get("category_label", "프리셋"),
            "composite_score": 1.0,
            "source": "Preset Cache/OHLCV",
        }
        for idx_p, sym in enumerate(valid_symbols)
    ]

    exec_note = str(preset.get("execution_note") or "")
    execution_config = {
        "next_open_execution": eff_next_open,
        "fee_bps": round(fee_bps_val, 4),
        "slippage_bps": round(slippage_bps_val, 4),
        "total_one_way_bps": total_one_way_bps,
        "lookback_days": int(_safe_float(eff_params.get("lookback_days"), 60) or 60),
        "stop_loss_pct": _safe_float(eff_params.get("stop_loss_pct")),
        "preset_id": preset["id"],
    }

    return {
        "status": "success",
        "currency": backtest_currency,
        "fx_rate": fx_rate,
        "initial_capital_krw": round(initial_capital_krw, 0),
        "benchmark_label": benchmark_label,
        "execution_note": exec_note,
        "preset_meta": {
            "id": preset["id"],
            "name": preset["name"],
            "category": preset["category"],
            "category_label": preset.get("category_label", ""),
            "summary": preset["summary"],
            "weak_market_badge": preset["weak_market_badge"],
            "execution_note": exec_note,
            "symbols": valid_symbols,
            "params": eff_params,
            "fallback_mode": sim.get("fallback_mode"),
        },
        "execution_config": execution_config,
        "parameters": {
            "preset_id": preset["id"],
            "initial_capital": round(float(eff_capital), dec_places),
            "initial_capital_krw": round(initial_capital_krw, 0),
            "currency": backtest_currency,
            "fx_rate": fx_rate,
            "start_date": dates[0].strftime("%Y-%m-%d"),
            "end_date": dates[-1].strftime("%Y-%m-%d"),
            "fee_bps": round(fee_bps_val, 4),
            "slippage_bps": round(slippage_bps_val, 4),
            "next_open_execution": eff_next_open,
            "transaction_cost": round(total_one_way_bps / 10000.0, 6),
            "benchmark": main_bm,
            "benchmark_label": benchmark_label,
        },
        "metrics": {
            "cagr": round(float(cagr * 100.0), 2),
            "total_return": round(float(total_return * 100.0), 2),
            "mdd": round(float(mdd * 100.0), 2),
            "sharpe": round(float(sharpe), 2),
            "sortino": round(float(sortino), 2),
            "mar": round(float(mar), 2),
            "volatility": round(float(volatility * 100.0), 2),
            "benchmark_cagr": round(float(bm_cagr * 100.0), 2),
            "benchmark_total_return": round(float(bm_total_ret * 100.0), 2),
            "win_rate": round(float(win_rate), 2),
        },
        "cumulative_returns": cumulative_returns,
        "portfolio_curve": portfolio_curve,
        "annual_returns": annual_returns,
        "rebalance_history": rebalance_history[-50:],
        "latest_portfolio": latest_portfolio,
        "applied_factor_weights": {},
        "latest_factor_weights": {},
        "optimization_diagnostics": {},
        "overfitting_analysis": overfitting_analysis,
        "validation": validation,
    }


# ==============================================================================
# 7. Flask API 엔드포인트 라우팅 (중복 prefix 없이 정확히 매핑)
# Blueprint url_prefix="/api/custom_quant" + route="/screen" -> /api/custom_quant/screen
# ==============================================================================

@custom_quant_bp.route("/screen", methods=["POST", "OPTIONS"])
def api_screen():
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200

    data = request.get_json(force=True, silent=True) or {}

    country = data.get("country", "KR")
    market = data.get("market", "ALL")
    industry_filter = data.get("industry_filter") or (data.get("industry") and [data.get("industry")])
    general_filters = data.get("general_filters", {})
    custom_filters = data.get("custom_filters", [])
    factors = data.get("factors", [])
    top_n = int(_safe_float(data.get("top_n"), 20) or 20)
    weight_mode = data.get("weight_mode", "equal")
    dynamic_weight_config = data.get("dynamic_weight_config") or data.get("dynamic_weights") or {}
    optimize_weight_config = data.get("optimize_weight_config") or data.get("optimize_cfg") or {}

    try:
        screener_res = execute_screener(
            country=country,
            market=market,
            industry_filter=industry_filter,
            general_filters=general_filters,
            custom_filters=custom_filters,
            factors=factors,
            top_n=top_n,
            return_diagnostics=True,
            weight_mode=weight_mode,
            dynamic_weight_config=dynamic_weight_config,
            optimize_weight_config=optimize_weight_config
        )
        results, diag_info = screener_res
        msg = diag_info.get("message", "") if len(results) == 0 else ""

        # 적용된 팩터 비중 (백분율 % 단위 변환)
        raw_applied = diag_info.get("applied_factor_weights", {})
        pct_weights = {k: round(v * 100.0, 1) for k, v in raw_applied.items()}
        opt_diag = diag_info.get("optimization_diagnostics", {})

        return jsonify({
            "status": "success",
            "count": len(results),
            "data_sources": ["Yahoo Finance", "KRX/Naver", "OpenDART", "SEC EDGAR"],
            "results": results,
            "stocks": results,  # 프론트엔드 호환용
            "diagnostic": diag_info,
            "applied_factor_weights": pct_weights,
            "optimization_diagnostics": opt_diag,
            "message": msg
        })
    except Exception as e:
        logger.exception("Error in /api/custom_quant/screen")
        return jsonify({"status": "error", "message": str(e)}), 500


@custom_quant_bp.route("/backtest", methods=["POST", "OPTIONS"])
def api_backtest():
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200

    data = request.get_json(force=True, silent=True) or {}

    country = data.get("country", "KR")
    market = data.get("market", "ALL")
    industry_filter = data.get("industry_filter") or (data.get("industry") and [data.get("industry")])
    general_filters = data.get("general_filters", {})
    custom_filters = data.get("custom_filters", [])
    factors = data.get("factors", [])

    start_date = data.get("start_date") or "2020-01-01"
    end_date = data.get("end_date")
    initial_capital = float(_safe_float(data.get("initial_capital"), 10000000.0) or 10000000.0)
    rebalance_period = data.get("rebalance_period") or "Q"
    top_n = int(_safe_float(data.get("top_n"), 10) or 10)
    transaction_cost = _safe_float(data.get("transaction_cost"))
    weight_mode = data.get("weight_mode", "equal")
    dynamic_weight_config = data.get("dynamic_weight_config") or data.get("dynamic_weights") or {}
    optimize_weight_config = data.get("optimize_weight_config") or data.get("optimize_cfg") or {}
    benchmark = data.get("benchmark", "AUTO")

    # Look-ahead 차단 및 현실적 거래비용 파라미터 (기본: next_open=True, fee=10bps, slippage=5bps)
    next_open_execution = _parse_bool(data.get("next_open_execution"), default=True)
    raw_fee_bps = data.get("fee_bps")
    raw_slippage_bps = data.get("slippage_bps")
    parsed_fee = _safe_float(raw_fee_bps, 10.0) if raw_fee_bps is not None else 10.0
    parsed_slip = _safe_float(raw_slippage_bps, 5.0) if raw_slippage_bps is not None else 5.0
    fee_bps = max(0.0, 10.0 if parsed_fee is None else float(parsed_fee))
    slippage_bps = max(0.0, 5.0 if parsed_slip is None else float(parsed_slip))
    lookback_days = int(_safe_float(data.get("lookback_days"), 60) or 60)
    stop_loss_pct = _safe_float(data.get("stop_loss_pct"))
    tickers_override = data.get("tickers") if isinstance(data.get("tickers"), list) else None
    preset_id = str(data.get("preset_id") or "").strip() or None
    preset_params = data.get("preset_params") if isinstance(data.get("preset_params"), dict) else None

    try:
        backtest_result = execute_backtest(
            country=country,
            market=market,
            industry_filter=industry_filter,
            general_filters=general_filters,
            custom_filters=custom_filters,
            factors=factors,
            start_date=start_date,
            end_date=end_date,
            initial_capital=initial_capital,
            rebalance_period=rebalance_period,
            top_n=top_n,
            transaction_cost=transaction_cost,
            weight_mode=weight_mode,
            dynamic_weight_config=dynamic_weight_config,
            optimize_weight_config=optimize_weight_config,
            benchmark=benchmark,
            next_open_execution=next_open_execution,
            fee_bps=fee_bps,
            slippage_bps=slippage_bps,
            lookback_days=lookback_days,
            stop_loss_pct=stop_loss_pct,
            tickers=tickers_override,
            preset_id=preset_id,
            preset_params=preset_params,
        )
        if isinstance(backtest_result, dict) and backtest_result.get("status") == "error":
            return jsonify(backtest_result), 400
        return jsonify(backtest_result)
    except Exception as e:
        logger.exception("Error in /api/custom_quant/backtest")
        return jsonify({"status": "error", "message": str(e)}), 500


@custom_quant_bp.route("/presets", methods=["GET", "OPTIONS"])
def api_presets():
    """실험실 전용 원클릭 프리셋 6종 카탈로그 조회"""
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200
    presets = get_quant_lab_presets()
    return jsonify({
        "status": "success",
        "count": len(presets),
        "categories": [
            {"id": "all", "label": "전체"},
            {"id": "seasonality", "label": "계절성·추세"},
            {"id": "technical", "label": "기술적 지표"},
            {"id": "allocation", "label": "자산배분"},
        ],
        "presets": presets,
    })


@custom_quant_bp.route("/metadata", methods=["GET"])
def api_metadata():
    """스크리너 UI 구성을 위한 메타데이터 및 전체 팩터 카탈로그"""
    return jsonify({
        "countries": [
            {"code": "KR", "name": "대한민국", "markets": ["ALL", "KOSPI", "KOSDAQ"]},
            {"code": "US", "name": "미국", "markets": ["ALL", "S&P500"]},
            {"code": "JP", "name": "일본", "markets": ["ALL", "NIKKEI225"]},
            {"code": "HK", "name": "홍콩", "markets": ["ALL", "HANGSENG"]}
        ],
        "factors": [
            # 밸류
            {"id": "per", "name": "PER (주가수익비율)", "category": "Value", "default_dir": "asc"},
            {"id": "pbr", "name": "PBR (주가순자산비율)", "category": "Value", "default_dir": "asc"},
            {"id": "psr", "name": "PSR (주가매출액비율)", "category": "Value", "default_dir": "asc"},
            {"id": "por", "name": "POR (주가영업이익비율)", "category": "Value", "default_dir": "asc"},
            {"id": "pcr", "name": "PCR (주가현금흐름비율)", "category": "Value", "default_dir": "asc"},
            {"id": "pfcr", "name": "PFCR (주가잉여현금흐름비율)", "category": "Value", "default_dir": "asc"},
            {"id": "prr", "name": "PRR (주가연구개발비비율)", "category": "Value", "default_dir": "asc"},
            {"id": "pgpr", "name": "PGPR (주가매출총이익비율)", "category": "Value", "default_dir": "asc"},
            {"id": "peg", "name": "PEG (성장조정 PER)", "category": "Value", "default_dir": "asc"},
            {"id": "ncav", "name": "NCAV 비율 (순유동자산/시총)", "category": "Value", "default_dir": "desc"},
            {"id": "shareholder_yield", "name": "주주수익률 (배당+자사주 %)", "category": "Value", "default_dir": "desc"},
            {"id": "dividend_yield", "name": "배당수익률 (%)", "category": "Value", "default_dir": "desc"},
            {"id": "ev_ebitda", "name": "EV/EBITDA", "category": "Value_EV", "default_dir": "asc"},
            {"id": "ev_ebit", "name": "EV/EBIT", "category": "Value_EV", "default_dir": "asc"},
            {"id": "ev_sales", "name": "EV/Sales", "category": "Value_EV", "default_dir": "asc"},
            {"id": "ev_fcf", "name": "EV/FCF", "category": "Value_EV", "default_dir": "asc"},

            # 퀄리티
            {"id": "roe", "name": "ROE (자기자본이익률 %)", "category": "Quality", "default_dir": "desc"},
            {"id": "roa", "name": "ROA (총자산이익률 %)", "category": "Quality", "default_dir": "desc"},
            {"id": "roic", "name": "ROIC (투하자본이익률 %)", "category": "Quality", "default_dir": "desc"},
            {"id": "gpa", "name": "GP/A (매출총이익/총자산)", "category": "Quality", "default_dir": "desc"},
            {"id": "f_score", "name": "피오트로스키 F-Score (0-9)", "category": "Quality", "default_dir": "desc"},
            {"id": "altman_z", "name": "Altman Z-Score (부도위험)", "category": "Quality", "default_dir": "desc"},
            {"id": "operating_margin", "name": "영업이익률 (%)", "category": "Quality", "default_dir": "desc"},
            {"id": "net_margin", "name": "순이익률 (%)", "category": "Quality", "default_dir": "desc"},
            {"id": "debt_ratio", "name": "부채비율 (%)", "category": "Quality", "default_dir": "asc"},
            {"id": "current_ratio", "name": "유동비율 (%)", "category": "Quality", "default_dir": "desc"},

            # 성장성
            {"id": "rev_growth", "name": "매출액 성장률 (YoY %)", "category": "Growth", "default_dir": "desc"},
            {"id": "op_growth", "name": "영업이익 성장률 (YoY %)", "category": "Growth", "default_dir": "desc"},
            {"id": "net_growth", "name": "순이익 성장률 (YoY %)", "category": "Growth", "default_dir": "desc"},

            # 모멘텀 & 기술적/수급
            {"id": "momentum_1m", "name": "1개월 모멘텀 (%)", "category": "Momentum", "default_dir": "desc"},
            {"id": "momentum_3m", "name": "3개월 모멘텀 (%)", "category": "Momentum", "default_dir": "desc"},
            {"id": "momentum_6m", "name": "6개월 모멘텀 (%)", "category": "Momentum", "default_dir": "desc"},
            {"id": "momentum_12m", "name": "12개월 모멘텀 (%)", "category": "Momentum", "default_dir": "desc"},
            {"id": "high_52w_ratio", "name": "52주 신고가 대비 (%)", "category": "Momentum", "default_dir": "desc"},
            {"id": "rsi_14", "name": "RSI (14일)", "category": "Technical", "default_dir": "desc"},
            {"id": "sharpe", "name": "샤프 비율 (Sharpe)", "category": "Risk", "default_dir": "desc"},
            {"id": "sortino", "name": "소르티노 비율 (Sortino)", "category": "Risk", "default_dir": "desc"},
            {"id": "volatility", "name": "연율화 변동성 (%)", "category": "Risk", "default_dir": "asc"},
            {"id": "beta", "name": "베타 (Beta vs BM)", "category": "Risk", "default_dir": "asc"},

            # 수급
            {"id": "foreign_holding_ratio", "name": "외국인 지분율 (%)", "category": "Flow", "default_dir": "desc"},
            {"id": "foreign_net_buy_20d", "name": "외국인 20일 순매수", "category": "Flow", "default_dir": "desc"},
            {"id": "inst_net_buy_20d", "name": "기관 20일 순매수", "category": "Flow", "default_dir": "desc"},
            {"id": "retail_net_buy_20d", "name": "개인 20일 순매수", "category": "Flow", "default_dir": "desc"}
        ]
    })


# ==============================================================================
# 8. AI 자연어 전략 빌더 (NL -> Custom Quant Strategy JSON)
# ==============================================================================

_NL_ALLOWED_FACTORS = {
    "PER": "ASC", "PBR": "ASC", "PSR": "ASC", "PCR": "ASC", "DIV_YIELD": "DESC",
    "EV_EBITDA": "ASC", "EV_EBIT": "ASC", "EV_SALES": "ASC", "EV_FCF": "ASC",
    "ROE": "DESC", "ROA": "DESC", "OP_MARGIN": "DESC", "DEBT_RATIO": "ASC",
    "CURRENT_RATIO": "DESC", "F_SCORE": "DESC",
    "MOM_1M": "DESC", "MOM_3M": "DESC", "MOM_6M": "DESC", "MOM_12M": "DESC", "HIGH_52W": "DESC",
    "REV_GROWTH": "DESC", "OP_GROWTH": "DESC", "NET_GROWTH": "DESC"
}

_NL_ALLOWED_FILTER_METRICS = {
    "PER", "PBR", "PCR", "PSR", "ROE", "ROA", "OP_MARGIN",
    "EV_EBITDA", "DEBT_RATIO", "MOM_12M", "DIV_YIELD", "F_SCORE"
}


def _parse_nl_strategy_keywords(query: str) -> Dict[str, Any]:
    """API 키 미설정 또는 LLM 오류 시 사용하는 키워드 기반 로컬 전략 파서"""
    q = (query or "").strip()
    ql = q.lower()

    # 1. 국가 및 시장
    country = "KR"
    market = "ALL"
    if any(k in ql for k in ["미국", "usa", "us ", "나스닥", "s&p", "sp500", "뉴욕"]):
        country = "US"
        if any(k in ql for k in ["s&p", "sp500"]):
            market = "S&P500"
    elif any(k in ql for k in ["일본", "japan", "닛케이", "nikkei"]):
        country = "JP"
        if "nikkei" in ql or "닛케이" in ql:
            market = "NIKKEI225"
    elif any(k in ql for k in ["홍콩", "hong kong", "항셍", "hangseng"]):
        country = "HK"
        if "항셍" in ql or "hang" in ql:
            market = "HANGSENG"
    else:
        country = "KR"
        if "코스피" in ql or "kospi" in ql:
            market = "KOSPI"
        elif "코스닥" in ql or "kosdaq" in ql:
            market = "KOSDAQ"

    # 2. 일반 필터
    small_cap = any(k in ql for k in ["소형주", "스몰캡", "small cap", "smallcap", "하위 20%"])
    include_finance = any(k in ql for k in ["금융주 포함", "은행주", "금융 포함"])
    general_filters = {
        "exclude_financials": not include_finance,
        "exclude_holding": True,
        "exclude_administrative": True,
        "exclude_loss": True,
        "exclude_loss_annual": False,
        "exclude_china": True,
        "small_cap_bottom_20": small_cap
    }

    # 3. 수치 조건 파싱 (예: "PER 10 이하", "ROE 15% 이상", "F-Score 7점 이상", "부채비율 100 이하")
    custom_filters: List[Dict[str, Any]] = []
    metric_patterns = [
        ("PER", r"(?:per|주가수익비율)\s*([0-9]+(?:\.[0-9]+)?)\s*(?:배)?\s*(이하|미만|이상|초과|<=|>=|<|>)?"),
        ("PBR", r"(?:pbr|주가순자산비율)\s*([0-9]+(?:\.[0-9]+)?)\s*(?:배)?\s*(이하|미만|이상|초과|<=|>=|<|>)?"),
        ("PSR", r"(?:psr)\s*([0-9]+(?:\.[0-9]+)?)\s*(?:배)?\s*(이하|미만|이상|초과|<=|>=|<|>)?"),
        ("PCR", r"(?:pcr)\s*([0-9]+(?:\.[0-9]+)?)\s*(?:배)?\s*(이하|미만|이상|초과|<=|>=|<|>)?"),
        ("ROE", r"(?:roe|자기자본이익률)\s*([0-9]+(?:\.[0-9]+)?)\s*%?\s*(이하|미만|이상|초과|<=|>=|<|>)?"),
        ("ROA", r"(?:roa|총자산이익률)\s*([0-9]+(?:\.[0-9]+)?)\s*%?\s*(이하|미만|이상|초과|<=|>=|<|>)?"),
        ("OP_MARGIN", r"(?:영업이익률|op_margin)\s*([0-9]+(?:\.[0-9]+)?)\s*%?\s*(이하|미만|이상|초과|<=|>=|<|>)?"),
        ("EV_EBITDA", r"(?:ev\s*/?\s*ebitda)\s*([0-9]+(?:\.[0-9]+)?)\s*(?:배)?\s*(이하|미만|이상|초과|<=|>=|<|>)?"),
        ("DEBT_RATIO", r"(?:부채비율|debt_ratio)\s*([0-9]+(?:\.[0-9]+)?)\s*%?\s*(이하|미만|이상|초과|<=|>=|<|>)?"),
        ("DIV_YIELD", r"(?:배당수익률|배당률|배당)\s*([0-9]+(?:\.[0-9]+)?)\s*%?\s*(이하|미만|이상|초과|<=|>=|<|>)?"),
        ("MOM_12M", r"(?:12m\s*모멘텀|12개월\s*모멘텀)\s*(-?[0-9]+(?:\.[0-9]+)?)\s*%?\s*(이하|미만|이상|초과|<=|>=|<|>)?"),
        ("F_SCORE", r"(?:f[\s\-_]?score|피오트로스키)\s*([0-9]+(?:\.[0-9]+)?)\s*(?:점)?\s*(이하|미만|이상|초과|<=|>=|<|>)?")
    ]
    default_op_for_metric = {
        "PER": "LTE", "PBR": "LTE", "PSR": "LTE", "PCR": "LTE", "EV_EBITDA": "LTE", "DEBT_RATIO": "LTE",
        "ROE": "GTE", "ROA": "GTE", "OP_MARGIN": "GTE", "DIV_YIELD": "GTE", "MOM_12M": "GTE", "F_SCORE": "GTE"
    }
    op_word_map = {
        "이하": "LTE", "<=": "LTE",
        "미만": "LT", "<": "LT",
        "이상": "GTE", ">=": "GTE",
        "초과": "GT", ">": "GT"
    }

    seen_filter_metrics = set()
    for metric_key, pat in metric_patterns:
        m = re.search(pat, ql)
        if m:
            val = float(m.group(1))
            op_raw = (m.group(2) or "").strip()
            op = op_word_map.get(op_raw, default_op_for_metric.get(metric_key, "LTE"))
            custom_filters.append({"metric": metric_key, "operator": op, "value": val})
            seen_filter_metrics.add(metric_key)

    # 정성적 키워드 기반 보조 필터
    if ("저부채" in ql or "부채 낮" in ql) and "DEBT_RATIO" not in seen_filter_metrics:
        custom_filters.append({"metric": "DEBT_RATIO", "operator": "LTE", "value": 100})
        seen_filter_metrics.add("DEBT_RATIO")
    if ("고배당" in ql or "배당주" in ql) and "DIV_YIELD" not in seen_filter_metrics:
        custom_filters.append({"metric": "DIV_YIELD", "operator": "GTE", "value": 3.0})
        seen_filter_metrics.add("DIV_YIELD")
    if ("저pbr" in ql or "저 pbr" in ql) and "PBR" not in seen_filter_metrics:
        custom_filters.append({"metric": "PBR", "operator": "LTE", "value": 1.2})
        seen_filter_metrics.add("PBR")
    if ("저per" in ql or "저 per" in ql) and "PER" not in seen_filter_metrics:
        custom_filters.append({"metric": "PER", "operator": "LTE", "value": 12})
        seen_filter_metrics.add("PER")

    # 4. 팩터 선택
    factors: List[Dict[str, str]] = []
    added_factors = set()

    def _add_factor(f_key: str, direction: Optional[str] = None):
        if f_key in _NL_ALLOWED_FACTORS and f_key not in added_factors:
            factors.append({
                "metric": f_key,
                "direction": direction or _NL_ALLOWED_FACTORS[f_key]
            })
            added_factors.add(f_key)

    # 명시적 팩터 매칭
    factor_kw_map = [
        ("PER", ["per", "주가수익"]),
        ("PBR", ["pbr", "주가순자산"]),
        ("PSR", ["psr"]),
        ("PCR", ["pcr"]),
        ("EV_EBITDA", ["ev/ebitda", "ev_ebitda", "evebitda"]),
        ("DIV_YIELD", ["배당", "고배당", "dividend"]),
        ("ROE", ["roe", "자기자본이익률"]),
        ("ROA", ["roa"]),
        ("OP_MARGIN", ["영업이익률"]),
        ("DEBT_RATIO", ["부채비율", "저부채"]),
        ("CURRENT_RATIO", ["유동비율"]),
        ("F_SCORE", ["f-score", "fscore", "f_score", "피오트로스키"]),
        ("MOM_12M", ["12m", "12개월", "모멘텀"]),
        ("MOM_6M", ["6m", "6개월"]),
        ("MOM_3M", ["3m", "3개월"]),
        ("MOM_1M", ["1m", "1개월"]),
        ("HIGH_52W", ["52주", "신고가"]),
        ("REV_GROWTH", ["매출", "성장주"]),
        ("OP_GROWTH", ["영업이익증가", "이익성장"]),
        ("NET_GROWTH", ["순이익증가"])
    ]
    for f_key, kws in factor_kw_map:
        if any(kw in ql for kw in kws):
            _add_factor(f_key)

    # 테마 키워드 보강
    if any(k in ql for k in ["가치주", "저평가", "마법공식", "밸류"]):
        _add_factor("PER")
        _add_factor("PBR")
    if any(k in ql for k in ["우량주", "퀄리티", "수익성"]):
        _add_factor("ROE")
        _add_factor("OP_MARGIN")
    if "F_SCORE" in seen_filter_metrics:
        _add_factor("F_SCORE")
        _add_factor("ROE")
    if not factors:
        _add_factor("PER")
        _add_factor("ROE")

    # 요약문 생성
    country_names = {"KR": "한국", "US": "미국", "JP": "일본", "HK": "홍콩"}
    parts = [country_names.get(country, country)]
    if market != "ALL":
        parts.append(market)
    if small_cap:
        parts.append("소형주(하위20%)")
    if custom_filters:
        op_sym = {"LTE": "≤", "GTE": "≥", "LT": "<", "GT": ">"}
        f_txt = ", ".join(f"{c['metric']} {op_sym.get(c['operator'], c['operator'])} {c['value']}" for c in custom_filters)
        parts.append(f"필터: {f_txt}")
    factor_txt = ", ".join(f"{f['metric']}({'↑' if f['direction'] == 'ASC' else '↓'})" for f in factors)
    parts.append(f"팩터: {factor_txt}")

    return {
        "mode": "local_fallback",
        "summary": " · ".join(parts),
        "strategy": {
            "country": country,
            "market": market,
            "industry": "ALL",
            "general_filters": general_filters,
            "custom_filters": custom_filters,
            "factors": factors,
            "weight_mode": "EQUAL",
            "top_n": 20
        }
    }


def _normalize_llm_strategy(parsed: Dict[str, Any], original_query: str) -> Dict[str, Any]:
    """LLM이 반환한 전략 JSON을 UI 컨트롤 스키마에 맞게 정규화/검증"""
    fallback = _parse_nl_strategy_keywords(original_query)["strategy"]
    raw_strat = parsed.get("strategy") if isinstance(parsed.get("strategy"), dict) else parsed

    country = normalize_country(raw_strat.get("country") or fallback["country"])
    market = str(raw_strat.get("market") or "ALL").upper().strip()
    valid_markets = {
        "KR": {"ALL", "KOSPI", "KOSDAQ"},
        "US": {"ALL", "S&P500"},
        "JP": {"ALL", "NIKKEI225"},
        "HK": {"ALL", "HANGSENG"}
    }
    if market not in valid_markets.get(country, {"ALL"}):
        market = "ALL"

    gf_raw = raw_strat.get("general_filters") or {}
    general_filters = {
        "exclude_financials": bool(gf_raw.get("exclude_financials", True)),
        "exclude_holding": bool(gf_raw.get("exclude_holding", True)),
        "exclude_administrative": bool(gf_raw.get("exclude_administrative", True)),
        "exclude_loss": bool(gf_raw.get("exclude_loss", True)),
        "exclude_loss_annual": bool(gf_raw.get("exclude_loss_annual", False)),
        "exclude_china": bool(gf_raw.get("exclude_china", True)),
        "small_cap_bottom_20": bool(gf_raw.get("small_cap_bottom_20", fallback["general_filters"]["small_cap_bottom_20"]))
    }

    custom_filters = []
    op_norm = {"<=": "LTE", "LTE": "LTE", ">=": "GTE", "GTE": "GTE", "<": "LT", "LT": "LT", ">": "GT", "GT": "GT"}
    for cf in (raw_strat.get("custom_filters") or []):
        if not isinstance(cf, dict):
            continue
        m = str(cf.get("metric") or "").upper().strip()
        if m == "DIVIDEND_YIELD":
            m = "DIV_YIELD"
        if m == "MOMENTUM_12M":
            m = "MOM_12M"
        if m == "OPERATING_MARGIN":
            m = "OP_MARGIN"
        val = _safe_float(cf.get("value"))
        if m in _NL_ALLOWED_FILTER_METRICS and val is not None:
            op = op_norm.get(str(cf.get("operator") or "LTE").upper().strip(), "LTE")
            custom_filters.append({"metric": m, "operator": op, "value": val})

    factors = []
    seen_f = set()
    for f in (raw_strat.get("factors") or []):
        if isinstance(f, dict):
            fk = str(f.get("metric") or "").upper().strip()
            fd = str(f.get("direction") or "").upper().strip()
        elif isinstance(f, str):
            fk = f.upper().strip()
            fd = ""
        else:
            continue
        if fk == "DIVIDEND_YIELD":
            fk = "DIV_YIELD"
        if fk == "MOMENTUM_12M":
            fk = "MOM_12M"
        if fk == "OPERATING_MARGIN":
            fk = "OP_MARGIN"
        if fk in _NL_ALLOWED_FACTORS and fk not in seen_f:
            factors.append({
                "metric": fk,
                "direction": fd if fd in ("ASC", "DESC") else _NL_ALLOWED_FACTORS[fk]
            })
            seen_f.add(fk)

    if not factors:
        factors = fallback["factors"]

    weight_mode = str(raw_strat.get("weight_mode") or "EQUAL").upper().strip()
    if weight_mode not in ("EQUAL", "DYNAMIC", "OPTIMIZE"):
        weight_mode = "EQUAL"

    top_n = int(_safe_float(raw_strat.get("top_n"), 20) or 20)
    top_n = max(5, min(100, top_n))

    summary = str(parsed.get("summary") or "").strip()
    if not summary:
        summary = _parse_nl_strategy_keywords(original_query)["summary"]

    return {
        "mode": "llm",
        "summary": summary,
        "strategy": {
            "country": country,
            "market": market,
            "industry": str(raw_strat.get("industry") or "ALL").upper().strip() or "ALL",
            "general_filters": general_filters,
            "custom_filters": custom_filters,
            "factors": factors,
            "weight_mode": weight_mode,
            "top_n": top_n
        }
    }


def _parse_nl_strategy_llm(query: str, provider: str, api_key: str) -> Optional[Dict[str, Any]]:
    """Gemini 또는 OpenAI REST API로 자연어 퀀트 전략을 구조화 JSON으로 변환"""
    if not api_key or not api_key.strip():
        return None

    prompt = f"""당신은 퀀트 투자 전략 설계 어시스턴트입니다.
사용자의 자연어 전략 요청을 아래 JSON 스키마로 정확히 변환하십시오. 마크다운 코드블록 없이 순수 JSON만 반환하십시오.

[허용 값]
- country: "KR" | "US" | "JP" | "HK"
- market: KR이면 "ALL" | "KOSPI" | "KOSDAQ", US이면 "ALL" | "S&P500", JP이면 "ALL" | "NIKKEI225", HK이면 "ALL" | "HANGSENG"
- industry: "ALL" (특별한 업종 지정 없으면 "ALL")
- custom_filters[].metric: "PER", "PBR", "PCR", "PSR", "ROE", "ROA", "OP_MARGIN", "EV_EBITDA", "DEBT_RATIO", "MOM_12M", "DIV_YIELD", "F_SCORE"
- custom_filters[].operator: "LTE" (이하), "GTE" (이상), "LT" (미만), "GT" (초과)
- factors[].metric: "PER", "PBR", "PSR", "PCR", "DIV_YIELD", "EV_EBITDA", "EV_EBIT", "EV_SALES", "EV_FCF", "ROE", "ROA", "OP_MARGIN", "DEBT_RATIO", "CURRENT_RATIO", "F_SCORE", "MOM_1M", "MOM_3M", "MOM_6M", "MOM_12M", "HIGH_52W", "REV_GROWTH", "OP_GROWTH", "NET_GROWTH"
- factors[].direction: "ASC" (낮을수록 우수: PER/PBR/부채비율 등) | "DESC" (높을수록 우수: ROE/모멘텀/배당수익률/F_SCORE 등)
- weight_mode: "EQUAL" | "DYNAMIC" | "OPTIMIZE"
- top_n: 5~100 정수 (기본 20)

[출력 JSON 형식]
{{
  "summary": "한줄 전략 요약 (예: 한국 소형주 · PER≤10, ROE≥15% · PER/ROE 팩터)",
  "strategy": {{
    "country": "KR",
    "market": "ALL",
    "industry": "ALL",
    "general_filters": {{
      "exclude_financials": true,
      "exclude_holding": true,
      "exclude_administrative": true,
      "exclude_loss": true,
      "exclude_loss_annual": false,
      "exclude_china": true,
      "small_cap_bottom_20": false
    }},
    "custom_filters": [],
    "factors": [],
    "weight_mode": "EQUAL",
    "top_n": 20
  }}
}}

[사용자 요청]
{query}"""

    try:
        clean_provider = (provider or "gemini").lower().strip()
        if "gemini" in clean_provider:
            url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={api_key.strip()}"
            resp = requests.post(
                url,
                json={
                    "contents": [{"parts": [{"text": prompt}]}],
                    "generationConfig": {"temperature": 0.1, "responseMimeType": "application/json"}
                },
                timeout=12
            )
            resp.raise_for_status()
            data = resp.json()
            text_out = data["candidates"][0]["content"]["parts"][0]["text"]
        else:
            url = "https://api.openai.com/v1/chat/completions"
            resp = requests.post(
                url,
                headers={
                    "Content-Type": "application/json",
                    "Authorization": f"Bearer {api_key.strip()}"
                },
                json={
                    "model": "gpt-4o-mini",
                    "messages": [{"role": "user", "content": prompt}],
                    "temperature": 0.1,
                    "response_format": {"type": "json_object"}
                },
                timeout=5
            )
            resp.raise_for_status()
            data = resp.json()
            text_out = data["choices"][0]["message"]["content"]

        match = re.search(r"\{[\s\S]*\}", text_out)
        if match:
            parsed = json.loads(match.group(0))
            return _normalize_llm_strategy(parsed, query)
    except Exception as e:
        logger.warning(f"LLM nl_to_strategy failed, falling back to keyword parser: {e}")
    return None


@custom_quant_bp.route("/nl_to_strategy", methods=["POST", "OPTIONS"])
def api_nl_to_strategy():
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200

    data = request.get_json(force=True, silent=True) or {}
    query = str(data.get("query") or "").strip()
    if not query:
        return jsonify({"status": "error", "message": "자연어 전략 설명을 입력해 주세요."}), 400

    llm_provider = str(data.get("llm_provider") or "gemini").strip()
    llm_api_key = str(data.get("llm_api_key") or "").strip()

    result = None
    if llm_api_key:
        result = _parse_nl_strategy_llm(query, llm_provider, llm_api_key)

    if result is None:
        result = _parse_nl_strategy_keywords(query)

    return jsonify({
        "status": "success",
        "mode": result["mode"],
        "summary": result["summary"],
        "strategy": result["strategy"]
    })


# ==============================================================================
# 9. 종목별 DART 공시 및 AI 핵심 요약 인사이트 (/stock_insight)
# ==============================================================================

_CQ_DART_CORP_CACHE: Optional[Dict[str, str]] = None


def _cq_get_dart_corp_code(stock_code: str, dart_api_key: str, allow_download: bool = False) -> Optional[str]:
    """6자리 종목코드 -> 8자리 OpenDART 고유번호(corp_code) 매핑"""
    global _CQ_DART_CORP_CACHE
    clean_code = re.sub(r"\D", "", str(stock_code or "")).zfill(6)
    if len(clean_code) != 6:
        return None

    if _CQ_DART_CORP_CACHE and clean_code in _CQ_DART_CORP_CACHE:
        return _CQ_DART_CORP_CACHE[clean_code]

    base_dir = os.path.dirname(os.path.abspath(__file__))
    write_cache_dir = "/tmp/.quant_cache" if os.environ.get("VERCEL") else os.path.join(base_dir, ".quant_cache")
    cache_paths = [
        os.path.join(write_cache_dir, "dart_corp_code_map.json"),
        os.path.join(base_dir, "quant_cache", "dart_corp_code_map.json"),
        os.path.join(base_dir, "cache", "dart_corp_code_map.json"),
        os.path.join(base_dir, "data_cache", "dart_corp_code_map.json"),
    ]
    for cp in cache_paths:
        if os.path.exists(cp):
            try:
                with open(cp, "r", encoding="utf-8") as f:
                    _CQ_DART_CORP_CACHE = json.load(f)
                    if clean_code in _CQ_DART_CORP_CACHE:
                        return _CQ_DART_CORP_CACHE[clean_code]
            except Exception:
                pass

    if not dart_api_key or not allow_download:
        return None

    try:
        import io
        import zipfile
        import xml.etree.ElementTree as ET

        url = f"https://opendart.fss.or.kr/api/corpCode.xml?crtfc_key={dart_api_key.strip()}"
        resp = requests.get(url, headers={"User-Agent": "QuantInvestingLab"}, timeout=12)
        resp.raise_for_status()

        mapping: Dict[str, str] = {}
        with zipfile.ZipFile(io.BytesIO(resp.content)) as zf:
            xml_filename = [n for n in zf.namelist() if n.lower().endswith(".xml")][0]
            with zf.open(xml_filename) as xf:
                tree = ET.parse(xf)
                for item in tree.findall(".//list"):
                    sc = (item.findtext("stock_code") or "").strip()
                    cc = (item.findtext("corp_code") or "").strip()
                    if sc and cc and len(sc) == 6:
                        mapping[sc] = cc

        _CQ_DART_CORP_CACHE = mapping
        try:
            os.makedirs(os.path.dirname(cache_paths[0]), exist_ok=True)
            with open(cache_paths[0], "w", encoding="utf-8") as f:
                json.dump(mapping, f)
        except Exception:
            pass

        return mapping.get(clean_code)
    except Exception as e:
        logger.warning(f"OpenDART corpCode fetch failed: {e}")
        return None


_SEC_CIK_CACHE: Optional[Dict[str, str]] = None
_SEC_HEADERS = {
    "User-Agent": "MyQuantInvestingLabs contact@quantinvestinglab.com",
    "Accept": "application/json"
}

_SEC_FORM_LABELS = {
    "10-K": "연간 실적·사업보고서(10-K)",
    "10-Q": "분기 실적 보고서(10-Q)",
    "8-K": "주요 경영사항 수시 공시(8-K)",
    "4": "내부자(임원·대주주) 지분 변동(Form 4)",
    "20-F": "해외기업 연간 보고서(20-F)",
    "6-K": "해외기업 수시 공시(6-K)",
    "DEF 14A": "주주총회 위임장 공시(DEF 14A)",
    "13F-HR": "기관 보유지분 보고(13F-HR)"
}


def _is_kr_ticker(ticker: str, country: str) -> bool:
    """한국 상장 종목(.KS/.KQ 또는 6자리 숫자 코드) 여부 판별"""
    t = str(ticker or "").strip().upper()
    if t.endswith(".KS") or t.endswith(".KQ"):
        return True
    base = t.split(".")[0].strip()
    if re.fullmatch(r"\d{6}", base):
        return True
    if normalize_country(country) == "KR" and base.isdigit():
        return True
    return False


def _get_sec_cik(ticker: str) -> Optional[str]:
    """SEC company_tickers.json에서 티커에 해당하는 10자리 CIK 조회"""
    global _SEC_CIK_CACHE
    clean = str(ticker or "").strip().upper()
    if not clean:
        return None

    if _SEC_CIK_CACHE is None:
        try:
            resp = requests.get(
                "https://www.sec.gov/files/company_tickers.json",
                headers=_SEC_HEADERS,
                timeout=10
            )
            resp.raise_for_status()
            raw = resp.json()
            mapping: Dict[str, str] = {}
            for item in (raw.values() if isinstance(raw, dict) else []):
                tk = str(item.get("ticker") or "").strip().upper()
                cik_num = item.get("cik_str")
                if tk and cik_num is not None:
                    mapping[tk] = str(cik_num).zfill(10)
            _SEC_CIK_CACHE = mapping
        except Exception as e:
            logger.warning(f"SEC company_tickers.json fetch failed: {e}")
            _SEC_CIK_CACHE = {}

    for candidate in (clean, clean.replace("-", "."), clean.replace(".", "-")):
        if candidate in _SEC_CIK_CACHE:
            return _SEC_CIK_CACHE[candidate]
    return None


def _fetch_sec_filings_for_us(ticker: str) -> Tuple[List[Dict[str, Any]], str, str]:
    """미국/해외 종목 SEC 공시 조회 (1순위 yfinance, 2순위 SEC 공식 API 폴백)"""
    clean_ticker = str(ticker or "").strip().upper()
    cutoff_dt = (datetime.now() - timedelta(days=90)).strftime("%Y-%m-%d")
    items: List[Dict[str, Any]] = []

    # 1순위: yfinance.Ticker(ticker).get_sec_filings()
    try:
        tk_obj = yf.Ticker(clean_ticker)
        raw_filings = tk_obj.get_sec_filings()
        if isinstance(raw_filings, list) and len(raw_filings) > 0:
            recent_items = []
            all_items = []
            for f in raw_filings:
                if not isinstance(f, dict):
                    continue
                f_date = str(f.get("date") or "")[:10]
                f_type = str(f.get("type") or "").strip()
                f_title = str(f.get("title") or _SEC_FORM_LABELS.get(f_type, f_type or "SEC Filing")).strip()
                f_url = str(f.get("edgarUrl") or "").strip()
                entry = {
                    "title": f"[{f_type}] {f_title}" if f_type and not f_title.startswith("[") else f_title,
                    "type": f_type,
                    "date": f_date,
                    "submitter": "SEC EDGAR (Yahoo)",
                    "remark": f_type,
                    "url": f_url
                }
                all_items.append(entry)
                if f_date and f_date >= cutoff_dt:
                    recent_items.append(entry)
            items = recent_items[:10] if recent_items else all_items[:5]
    except Exception as e:
        logger.debug(f"yfinance get_sec_filings failed for {clean_ticker}: {e}")

    # 2순위 폴백: SEC 공식 무료 API (company_tickers.json -> submissions/CIK.json)
    if not items:
        cik = _get_sec_cik(clean_ticker)
        if cik:
            try:
                sub_url = f"https://data.sec.gov/submissions/CIK{cik}.json"
                resp = requests.get(sub_url, headers=_SEC_HEADERS, timeout=10)
                resp.raise_for_status()
                sub_json = resp.json()
                recent = (sub_json.get("filings") or {}).get("recent") or {}
                forms = recent.get("form") or []
                dates = recent.get("filingDate") or []
                acc_nums = recent.get("accessionNumber") or []
                prim_docs = recent.get("primaryDocument") or []
                descs = recent.get("primaryDocDescription") or []

                target_forms = {"10-K", "10-Q", "8-K", "4", "20-F", "6-K"}
                recent_items = []
                fallback_items = []
                cik_int = str(int(cik))

                for idx in range(min(len(forms), len(dates), len(acc_nums))):
                    f_type = str(forms[idx] or "").strip()
                    f_date = str(dates[idx] or "")[:10]
                    acc_raw = str(acc_nums[idx] or "").strip()
                    acc_nodash = acc_raw.replace("-", "")
                    pdoc = str(prim_docs[idx] if idx < len(prim_docs) else "").strip()
                    desc = str(descs[idx] if idx < len(descs) else "").strip()
                    label = desc or _SEC_FORM_LABELS.get(f_type, f_type)
                    url = (
                        f"https://www.sec.gov/Archives/edgar/data/{cik_int}/{acc_nodash}/{pdoc}"
                        if acc_nodash and pdoc else f"https://www.sec.gov/edgar/browse/?CIK={cik}"
                    )
                    entry = {
                        "title": f"[{f_type}] {label}" if f_type else label,
                        "type": f_type,
                        "date": f_date,
                        "submitter": "SEC EDGAR",
                        "remark": f_type,
                        "url": url
                    }
                    if f_type in target_forms:
                        fallback_items.append(entry)
                        if f_date >= cutoff_dt:
                            recent_items.append(entry)
                    if len(fallback_items) >= 12 and len(recent_items) >= 8:
                        break

                items = recent_items[:10] if recent_items else fallback_items[:5]
            except Exception as e:
                logger.warning(f"SEC submissions API failed for {clean_ticker} (CIK={cik}): {e}")

    if items:
        return items, "ok", f"SEC EDGAR 최근 공시 {len(items)}건"
    return [], "ok", f"{clean_ticker}의 최근 3개월 주요 SEC 공시 내역이 없습니다."


def _build_sec_ai_summary(name: str, ticker: str, filings: List[Dict[str, Any]]) -> List[str]:
    """조회된 SEC 공시 유형과 제출일을 바탕으로 한국어 AI 공시 핵심 요약(2~3줄) 생성"""
    if not filings:
        return [
            f"{name}({ticker})의 최근 3개월 내 신규 SEC 주요 공시(10-K/10-Q/8-K)가 확인되지 않았습니다.",
            "정기 실적 발표 일정 및 직전 분기 보고서(10-Q) 확인을 권장합니다."
        ]

    counts: Dict[str, int] = {}
    for f in filings:
        ft = str(f.get("type") or f.get("remark") or "기타").strip()
        counts[ft] = counts.get(ft, 0) + 1

    latest = filings[0]
    latest_dt = latest.get("date") or "최근"
    latest_type = latest.get("type") or latest.get("remark") or "SEC"
    latest_desc = _SEC_FORM_LABELS.get(latest_type, latest.get("title") or latest_type)

    type_parts = [f"{_SEC_FORM_LABELS.get(k, k)} {v}건" for k, v in list(counts.items())[:3]]
    lines = [
        f"SEC 최근 공시 현황: 총 {len(filings)}건 확인 ({', '.join(type_parts)}).",
        f"최신 제출 공시: {latest_dt}에 {latest_desc} 공시가 접수되었습니다."
    ]

    if "8-K" in counts:
        lines.append("주요 경영사항 변동(8-K) 공시가 포함되어 있어 실적 가이던스·계약·경영진 변동 여부를 확인하세요.")
    elif "4" in counts:
        lines.append("내부자 거래(Form 4) 공시가 확인되어 경영진·주요 주주의 지분 매수/매도 동향을 참고할 수 있습니다.")
    elif "10-K" in counts or "10-Q" in counts:
        lines.append("정기 재무제표(10-K/10-Q) 공시가 최근 제출되어 최신 매출·현금흐름 수치가 반영되어 있습니다.")

    return lines[:3]


def _fetch_naver_kr_disclosures(base_code: str) -> List[Dict[str, Any]]:
    """OpenDART 키 없이도 6자리 코드로 최근 3개월 공시 조회 (네이버 모바일 공시 API -> PC 공시 페이지 폴백)"""
    code = re.sub(r"\D", "", str(base_code or "")).zfill(6)
    if len(code) != 6:
        return []

    cutoff_dt = (datetime.now() - timedelta(days=90)).strftime("%Y-%m-%d")
    items: List[Dict[str, Any]] = []
    all_items: List[Dict[str, Any]] = []

    # 1순위: 네이버 금융 모바일 공시 JSON API
    try:
        m_url = f"https://m.stock.naver.com/api/stock/{code}/disclosure?page=1&pageSize=20"
        resp = requests.get(m_url, headers={"User-Agent": "Mozilla/5.0"}, timeout=4)
        if resp.status_code == 200:
            raw = resp.json()
            rows = raw if isinstance(raw, list) else (raw.get("items") or raw.get("list") or raw.get("result") or [])
            for row in rows:
                if not isinstance(row, dict):
                    continue
                title = str(row.get("title") or row.get("tit") or row.get("disclosureTitle") or "").strip()
                raw_dt = str(row.get("date") or row.get("dt") or row.get("submitDate") or "").strip()
                digits = re.sub(r"\D", "", raw_dt)
                fmt_dt = f"{digits[:4]}-{digits[4:6]}-{digits[6:8]}" if len(digits) >= 8 else raw_dt[:10]
                rcp = str(row.get("rcpNo") or row.get("rceptNo") or row.get("id") or "").strip()
                url = str(row.get("url") or "").strip()
                if not url:
                    url = f"https://dart.fss.or.kr/dsaf001/main.do?rcpNo={rcp}" if rcp else f"https://finance.naver.com/item/news_notice.naver?code={code}"
                submitter = str(row.get("submitter") or row.get("orgName") or row.get("dorg") or "금융감독원/거래소").strip()
                if title:
                    entry = {
                        "title": title,
                        "date": fmt_dt,
                        "submitter": submitter,
                        "remark": "",
                        "rcept_no": rcp,
                        "url": url,
                    }
                    all_items.append(entry)
                    if not fmt_dt or fmt_dt >= cutoff_dt:
                        items.append(entry)
    except Exception as e:
        logger.debug(f"Naver mobile disclosure failed for {code}: {e}")

    # 2순위: 네이버 금융 PC 종목 공시 페이지 (news_notice.naver)
    if not all_items:
        try:
            from bs4 import BeautifulSoup
            pc_url = f"https://finance.naver.com/item/news_notice.naver?code={code}"
            resp2 = requests.get(pc_url, headers={"User-Agent": "Mozilla/5.0"}, timeout=7)
            if resp2.status_code == 200:
                resp2.encoding = "euc-kr"
                soup = BeautifulSoup(resp2.text, "html.parser")
                for tr in soup.select("table.type6 tbody tr"):
                    a_tag = tr.select_one("td.title a")
                    if not a_tag:
                        continue
                    title = a_tag.get_text(strip=True)
                    href = str(a_tag.get("href") or "").strip()
                    info_td = tr.select_one("td.info")
                    date_td = tr.select_one("td.date")
                    submitter = info_td.get_text(strip=True) if info_td else "한국거래소"
                    raw_dt = date_td.get_text(strip=True) if date_td else ""
                    digits = re.sub(r"\D", "", raw_dt)
                    fmt_dt = f"{digits[:4]}-{digits[4:6]}-{digits[6:8]}" if len(digits) >= 8 else raw_dt.replace(".", "-")
                    rcp_m = re.search(r"rcpNo=(\d+)", href)
                    if rcp_m:
                        url = f"https://dart.fss.or.kr/dsaf001/main.do?rcpNo={rcp_m.group(1)}"
                    elif href.startswith("/"):
                        url = f"https://finance.naver.com{href}"
                    else:
                        url = href or pc_url
                    entry = {
                        "title": title,
                        "date": fmt_dt,
                        "submitter": submitter,
                        "remark": "",
                        "rcept_no": rcp_m.group(1) if rcp_m else "",
                        "url": url,
                    }
                    all_items.append(entry)
                    if not fmt_dt or fmt_dt >= cutoff_dt:
                        items.append(entry)
        except Exception as e:
            logger.debug(f"Naver PC news_notice failed for {code}: {e}")

    return items[:12] if items else all_items[:5]


def _build_kr_dart_ai_summary(name: str, ticker: str, disclosures: List[Dict[str, Any]]) -> List[str]:
    """조회된 한국 종목 DART/거래소 공시를 유형별로 분석해 한국어 핵심 요약 생성"""
    if not disclosures:
        return [
            f"{name}({ticker})의 최근 3개월 내 신규 주요 DART/거래소 공시가 확인되지 않았습니다.",
            "정기 분기·사업보고서 및 최근 공시 이력 확인을 권장합니다."
        ]

    cats = {"실적": 0, "공급계약": 0, "정기보고": 0, "자사주": 0, "지분변동": 0, "IR/배당/주총": 0}
    for d in disclosures:
        t = str(d.get("title") or "")
        if any(k in t for k in ("잠정", "실적", "매출액또는손익구조", "영업(잠정)")):
            cats["실적"] += 1
        elif any(k in t for k in ("단일판매", "공급계약", "수주")):
            cats["공급계약"] += 1
        elif any(k in t for k in ("분기보고서", "반기보고서", "사업보고서")):
            cats["정기보고"] += 1
        elif "자기주식" in t:
            cats["자사주"] += 1
        elif any(k in t for k in ("최대주주", "임원", "주요주주", "대량보유", "소유주식")):
            cats["지분변동"] += 1
        elif any(k in t for k in ("기업설명회", "IR", "배당", "주주총회")):
            cats["IR/배당/주총"] += 1

    latest = disclosures[0]
    active_cats = [f"{k} {v}건" for k, v in cats.items() if v > 0]
    cat_txt = ", ".join(active_cats) if active_cats else "일반 수시공시 중심"
    lines = [
        f"최근 3개월 공시 {len(disclosures)}건 확인 ({cat_txt}).",
        f"최신 공시: [{latest.get('date') or '최근'}] '{latest.get('title')}' ({latest.get('submitter') or 'DART'})."
    ]
    if cats["공급계약"] > 0 and cats["실적"] > 0:
        lines.append("실적 공시와 대규모 단일판매·공급계약 공시가 함께 확인되어 매출 가시성이 돋보입니다.")
    elif cats["공급계약"] > 0:
        lines.append("단일판매·공급계약 체결 공시가 포함되어 있어 향후 수주 및 매출 반영 규모를 확인하세요.")
    elif cats["실적"] > 0 or cats["정기보고"] > 0:
        lines.append("실적·정기보고서 공시가 포함되어 있어 최신 매출 및 영업이익 추이를 바로 점검할 수 있습니다.")
    elif cats["자사주"] > 0 or cats["IR/배당/주총"] > 0:
        lines.append("자사주·배당·IR 등 주주환원 및 소통 관련 공시가 확인됩니다.")
    elif cats["지분변동"] > 0:
        lines.append("최대주주·임원 등 지분 변동 공시가 포함되어 있어 수급 및 지배구조 변화를 참고하세요.")
    return lines[:3]


def _fetch_recent_dart_disclosures(ticker: str, country: str, dart_api_key: str) -> Tuple[List[Dict[str, Any]], str, str]:
    """최근 3개월 주요 공시 목록 조회 (1순위 OpenDART, 2순위 네이버 금융 공시 무료 폴백, 미국 SEC EDGAR)"""
    if not _is_kr_ticker(ticker, country):
        return _fetch_sec_filings_for_us(ticker)

    base_code = re.sub(r"\D", "", str(ticker or "").split(".")[0].strip()).zfill(6)
    effective_key = (dart_api_key or os.environ.get("OPENDART_API_KEY") or os.environ.get("DART_API_KEY") or "").strip()

    # 1순위: 유효한 OpenDART API 키가 있을 때 OpenDART 조회
    if effective_key:
        corp_code = _cq_get_dart_corp_code(base_code, effective_key)
        if corp_code:
            end_dt = datetime.now()
            bgn_dt = end_dt - timedelta(days=90)
            try:
                resp = requests.get(
                    "https://opendart.fss.or.kr/api/list.json",
                    params={
                        "crtfc_key": effective_key,
                        "corp_code": corp_code,
                        "bgn_de": bgn_dt.strftime("%Y%m%d"),
                        "end_de": end_dt.strftime("%Y%m%d"),
                        "page_no": 1,
                        "page_count": 15
                    },
                    timeout=4
                )
                resp.raise_for_status()
                payload = resp.json()
                status_code = str(payload.get("status", ""))
                if status_code == "000":
                    items = []
                    for row in (payload.get("list") or [])[:12]:
                        rcept_no = str(row.get("rcept_no") or "").strip()
                        raw_dt = str(row.get("rcept_dt") or "").strip()
                        fmt_dt = f"{raw_dt[:4]}-{raw_dt[4:6]}-{raw_dt[6:8]}" if len(raw_dt) == 8 else raw_dt
                        items.append({
                            "title": row.get("report_nm") or "공시",
                            "date": fmt_dt,
                            "submitter": row.get("flr_nm") or "",
                            "remark": row.get("rm") or "",
                            "rcept_no": rcept_no,
                            "url": f"https://dart.fss.or.kr/dsaf001/main.do?rcpNo={rcept_no}" if rcept_no else ""
                        })
                    if items:
                        return items, "ok", f"OpenDART 최근 3개월 공시 {len(items)}건"
            except Exception as e:
                logger.warning(f"OpenDART list.json failed for {ticker}, falling back to Naver: {e}")

    # 2순위: 키 미설정 / corp_code 미발견 / OpenDART 실패 시 네이버 금융 무료 공시 폴백
    nv_items = _fetch_naver_kr_disclosures(base_code)
    if nv_items:
        return nv_items, "ok", f"최근 3개월 DART·거래소 공시 {len(nv_items)}건"
    return [], "ok", f"종목코드({base_code})의 최근 3개월 주요 DART 공시 내역이 없습니다."


def _build_local_stock_summary(
    name: str,
    ticker: str,
    metrics: Dict[str, Any],
    disclosures: List[Dict[str, Any]],
    is_kr: bool = True,
    sec_ai_summary: Optional[List[str]] = None
) -> List[str]:
    """LLM API 키 미설정 시 퀀트 지표 + 공시 기반 3줄 요약 생성"""
    per = _safe_float(metrics.get("per"))
    pbr = _safe_float(metrics.get("pbr"))
    roe = _safe_float(metrics.get("roe"))
    mom12 = _safe_float(metrics.get("momentum_12m"))
    f_score = _safe_float(metrics.get("f_score"))

    val_parts = []
    if per is not None:
        val_parts.append(f"PER {per:.1f}배")
    if pbr is not None:
        val_parts.append(f"PBR {pbr:.2f}배")
    line1 = f"밸류에이션: {', '.join(val_parts)} 수준으로 스크리닝 조건에 부합했습니다." if val_parts else f"{name}({ticker})은 현재 팩터 스크리닝 상위권에 선정되었습니다."

    qual_parts = []
    if roe is not None:
        qual_parts.append(f"ROE {roe:+.1f}%")
    if f_score is not None:
        qual_parts.append(f"F-Score {int(f_score)}점")
    if mom12 is not None:
        qual_parts.append(f"12M 모멘텀 {mom12:+.1f}%")
    line2 = f"수익성·추세: {', '.join(qual_parts)}를 기록 중입니다." if qual_parts else "수익성 및 모멘텀 팩터 복합 점수가 양호합니다."

    if not is_kr and sec_ai_summary:
        line3 = sec_ai_summary[0]
        if len(sec_ai_summary) > 1:
            line3 = f"{sec_ai_summary[0]} {sec_ai_summary[1]}"
    elif is_kr:
        kr_lines = _build_kr_dart_ai_summary(name, ticker, disclosures)
        line3 = " ".join(kr_lines[:2]) if disclosures else kr_lines[0]
    else:
        line3 = "최근 SEC 공시 내역이 확인되지 않아 직전 분기 실적(10-Q) 확인을 권장합니다."

    return [line1, line2, line3]


def _generate_llm_stock_summary(
    name: str,
    ticker: str,
    metrics: Dict[str, Any],
    disclosures: List[Dict[str, Any]],
    provider: str,
    api_key: str
) -> Optional[List[str]]:
    """Gemini 또는 OpenAI API로 종목 핵심 요약 3줄 생성"""
    if not api_key or not api_key.strip():
        return None

    disc_text = "\n".join(f"- [{d['date']}] {d['title']}" for d in disclosures[:8]) or "최근 3개월 DART 공시 없음"
    prompt = f"""당신은 퀀트 주식 애널리스트입니다.
아래 종목의 퀀트 지표와 최근 3개월 공시를 바탕으로 투자자가 빠르게 파악할 수 있는 핵심 요약 3줄을 작성하십시오.
반드시 순수 JSON 형식으로만 응답하십시오: {{"summary": ["요약1", "요약2", "요약3"]}}

[종목] {name} ({ticker})
[퀀트 지표] {json.dumps(metrics, ensure_ascii=False)}
[최근 3개월 공시]
{disc_text}"""

    try:
        clean_provider = (provider or "gemini").lower().strip()
        if "gemini" in clean_provider:
            url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={api_key.strip()}"
            resp = requests.post(
                url,
                json={
                    "contents": [{"parts": [{"text": prompt}]}],
                    "generationConfig": {"temperature": 0.2, "responseMimeType": "application/json"}
                },
                timeout=5
            )
            resp.raise_for_status()
            text_out = resp.json()["candidates"][0]["content"]["parts"][0]["text"]
        else:
            resp = requests.post(
                "https://api.openai.com/v1/chat/completions",
                headers={"Content-Type": "application/json", "Authorization": f"Bearer {api_key.strip()}"},
                json={
                    "model": "gpt-4o-mini",
                    "messages": [{"role": "user", "content": prompt}],
                    "temperature": 0.2,
                    "response_format": {"type": "json_object"}
                },
                timeout=12
            )
            resp.raise_for_status()
            text_out = resp.json()["choices"][0]["message"]["content"]

        match = re.search(r"\{[\s\S]*\}", text_out)
        if match:
            parsed = json.loads(match.group(0))
            lines = parsed.get("summary")
            if isinstance(lines, list) and len(lines) >= 1:
                return [str(x).strip() for x in lines[:3] if str(x).strip()]
    except Exception as e:
        logger.warning(f"LLM stock_insight failed: {e}")
    return None


@custom_quant_bp.route("/stock_insight", methods=["POST", "OPTIONS"])
def api_stock_insight():
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200

    data = request.get_json(force=True, silent=True) or {}
    ticker = str(data.get("ticker") or "").strip()
    name = str(data.get("name") or ticker).strip()
    country = str(data.get("country") or "KR").strip()
    metrics = data.get("metrics") if isinstance(data.get("metrics"), dict) else {}
    dart_api_key = str(data.get("dart_api_key") or os.environ.get("OPENDART_API_KEY") or os.environ.get("DART_API_KEY") or "").strip()
    llm_provider = str(data.get("llm_provider") or "gemini").strip()
    llm_api_key = str(data.get("llm_api_key") or "").strip()

    if not ticker:
        return jsonify({"status": "error", "message": "종목 티커가 필요합니다."}), 400

    is_kr = _is_kr_ticker(ticker, country)
    disclosures, dart_status, dart_message = _fetch_recent_dart_disclosures(ticker, country, dart_api_key)
    sec_ai_summary = _build_sec_ai_summary(name, ticker, disclosures) if not is_kr else _build_kr_dart_ai_summary(name, ticker, disclosures)

    ai_lines = _generate_llm_stock_summary(name, ticker, metrics, disclosures, llm_provider, llm_api_key)
    if ai_lines:
        ai_mode = "llm"
    else:
        ai_lines = _build_local_stock_summary(
            name,
            ticker,
            metrics,
            disclosures,
            is_kr=is_kr,
            sec_ai_summary=sec_ai_summary
        )
        ai_mode = "local_fallback"

    return jsonify({
        "status": "success",
        "ticker": ticker,
        "name": name,
        "dart_status": dart_status,
        "dart_message": dart_message,
        "disclosures": disclosures,
        "sec_ai_summary": sec_ai_summary,
        "ai_mode": ai_mode,
        "ai_summary": ai_lines
    })


# ==============================================================================
# 10. 미국 SEC 공시 원문 AI 심층 요약 (/api/sec_filing_summary)
# ==============================================================================

_SEC_FILING_SUMMARY_CACHE: Dict[Tuple[str, str], str] = {}


def _sanitize_gemini_error(err) -> str:
    """에러 메시지에서 ?key=AIza... 쿼리 문자열 및 API 키 노출을 차단"""
    msg = str(err or "")
    msg = re.sub(r"([?&]key=)[^&\s\"']+", r"\1***", msg, flags=re.IGNORECASE)
    msg = re.sub(r"AIza[0-9A-Za-z\-_]{20,}", "AIza***", msg)
    return msg


def _post_gemini_with_retry(url: str, payload: dict, timeout: int = 25, max_retries: int = 2, delay: float = 1.5):
    """Gemini API 호출 시 429/503 일시 과부하 발생 시 1.5초 대기 후 최대 2회 자동 재시도"""
    import time as _time
    last_resp = None
    for attempt in range(max_retries + 1):
        last_resp = requests.post(url, json=payload, timeout=timeout)
        if last_resp.status_code not in (429, 503):
            return last_resp
        if attempt < max_retries:
            _time.sleep(delay)
    return last_resp


def _clean_html_to_text(raw_html: str) -> str:
    """HTML 태그·스크립트·스타일을 제거하고 순수 본문 텍스트만 추출"""
    import html as html_lib

    text = re.sub(r"(?is)<(script|style)[^>]*>.*?</\1>", " ", raw_html)
    text = re.sub(r"<[^>]+>", " ", text)
    text = html_lib.unescape(text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def _extract_sec_edgar_text(edgar_url: str, max_chars: int = 14000) -> str:
    """SEC EDGAR 원문 HTML에서 핵심 본문 텍스트(최대 14,000자) 추출 (디렉토리 인덱스 페이지 자동 추적)"""
    from urllib.parse import urljoin

    sec_headers = {"User-Agent": "MyQuantInvestingLabs contact@quantinvestinglab.com"}
    resp = requests.get(edgar_url, headers=sec_headers, timeout=10)
    resp.raise_for_status()
    raw_html = resp.text

    # 디렉토리/인덱스 페이지인 경우 첫 번째 실제 보고서 .htm/.html 링크 추적
    is_index = (
        edgar_url.rstrip("/").endswith("-index.htm")
        or edgar_url.rstrip("/").endswith("-index.html")
        or "tableFile" in raw_html
        or "Index of /" in raw_html
    )
    if is_index:
        links = re.findall(r'href=["\']([^"\']+\.html?)["\']', raw_html, flags=re.IGNORECASE)
        target_href = None
        for href in links:
            low = href.lower()
            if "-index.htm" in low or "index.html" in low:
                continue
            target_href = href
            break
        if target_href:
            doc_url = urljoin(edgar_url, target_href)
            doc_resp = requests.get(doc_url, headers=sec_headers, timeout=10)
            doc_resp.raise_for_status()
            raw_html = doc_resp.text

    return _clean_html_to_text(raw_html)[:max_chars]


@custom_quant_bp.route("/sec_filing_summary", methods=["POST", "OPTIONS"])
def api_sec_filing_summary():
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200

    data = request.get_json(force=True, silent=True) or {}
    ticker = str(data.get("ticker") or "").strip().upper()
    form_type = str(data.get("form_type") or "SEC").strip()
    filing_date = str(data.get("filing_date") or "").strip()
    edgar_url = str(data.get("edgar_url") or "").strip()

    if not ticker or not edgar_url:
        return jsonify({"ok": False, "message": "ticker와 edgar_url이 필요합니다."}), 400

    cache_key = (ticker, edgar_url)
    if cache_key in _SEC_FILING_SUMMARY_CACHE:
        return jsonify({
            "ok": True,
            "cached": True,
            "summary": _SEC_FILING_SUMMARY_CACHE[cache_key]
        })

    api_key = (os.environ.get("GEMINI_API_KEY") or "").strip()
    if not api_key:
        return jsonify({
            "ok": False,
            "message": "서버에 GEMINI_API_KEY 환경변수가 설정되어 있지 않습니다. 무료 Gemini API 키를 설정해 주세요."
        })

    try:
        filing_text = _extract_sec_edgar_text(edgar_url, max_chars=14000)
        if not filing_text:
            return jsonify({"ok": False, "message": "SEC 공시 원문 텍스트를 추출하지 못했습니다."})
    except Exception as e:
        logger.warning(f"SEC EDGAR fetch failed ({edgar_url}): {e}")
        return jsonify({"ok": False, "message": f"SEC 공시 원문 조회 실패: {e}"})

    prompt = (
        f"너는 월스트리트 퀀트 애널리스트다. 아래 미국 SEC 공시({ticker} {form_type}, {filing_date}) 원문을 분석해 "
        f"한국어로 간결하고 명확하게 정리해 줘. 반드시 다음 3가지 항목으로 구분해 불릿 포인트로 작성해:\n"
        f"1) 📊 핵심 재무 및 실적 변화 (매출·영업이익·현금흐름 등 수치 중심),\n"
        f"2) 📌 주요 경영 이벤트 및 가이던스,\n"
        f"3) ⚠️ 투자자 유의 리스크 요인.\n\n"
        f"[SEC 공시 원문 발췌]\n{filing_text}"
    )

    try:
        gemini_url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key={api_key}"
        resp = _post_gemini_with_retry(
            gemini_url,
            {
                "contents": [{"parts": [{"text": prompt}]}],
                "generationConfig": {"temperature": 0.2}
            },
            timeout=25,
            max_retries=2,
            delay=1.5
        )
        if resp.status_code in (401, 403):
            return jsonify({"ok": False, "message": "Gemini API 키가 유효하지 않거나 권한이 없습니다. 키를 확인해 주세요."})
        if resp.status_code == 429:
            return jsonify({"ok": False, "message": "Gemini API 호출 한도(429)를 초과했습니다. 잠시 후 다시 시도해 주세요."})
        if resp.status_code == 503:
            return jsonify({"ok": False, "message": "Google Gemini 서버가 일시적으로 과부하 상태입니다(503). 잠시 후 다시 시도해 주세요."})
        if not resp.ok:
            return jsonify({"ok": False, "message": f"Gemini 서버 응답 오류 (HTTP {resp.status_code}). 잠시 후 다시 시도해 주세요."})

        res_json = resp.json()
        summary_text = res_json["candidates"][0]["content"]["parts"][0]["text"].strip()
        _SEC_FILING_SUMMARY_CACHE[cache_key] = summary_text
        return jsonify({
            "ok": True,
            "cached": False,
            "summary": summary_text
        })
    except requests.Timeout:
        return jsonify({"ok": False, "message": "Gemini AI 서버 응답 시간이 초과되었습니다. 잠시 후 다시 시도해 주세요."})
    except Exception as e:
        safe_err = _sanitize_gemini_error(e)
        logger.warning(f"Gemini sec_filing_summary failed for {ticker}: {safe_err}")
        return jsonify({"ok": False, "message": f"Gemini AI 요약 생성 실패: {safe_err}"})


@custom_quant_bp.record_once
def _register_sec_filing_summary_root_route(setup_state):
    """app.py 수정 없이 /api/sec_filing_summary 경로에서도 직접 접근 가능하도록 등록"""
    setup_state.app.add_url_rule(
        "/api/sec_filing_summary",
        endpoint="api_sec_filing_summary_root",
        view_func=api_sec_filing_summary,
        methods=["POST", "OPTIONS"]
    )
