# -*- coding: utf-8 -*-
"""
래리 윌리엄즈 퀀트 시그널 분석 및 미니 백테스트 엔진 (larry_williams.py)
- ① 조건부 필터 & 변동성 수축 (SMA20/120, NR4/5/7, 동적 K, 과열 갭 필터)
- ② 2-Track 진입 시그널 (변동성 수축 돌파 + 한국형 웁스 Oops! 패턴)
- ③ Williams VIX Fix (WVF) + Williams %R(14) 이중 바닥 포착기
- ④ 자금관리(ATR 기반 수량, Ralph Vince Optimal f) & First Profitable Open 3년 백테스트
"""
from __future__ import annotations

import math
import re
from typing import Any, Dict, List, Optional, Tuple

import numpy as np
import pandas as pd

from cache import load_or_fetch_stock
from naver_stock import fetch_screener_ohlcv, resolve_universal_ticker

try:
    import yfinance as yf
except Exception:
    yf = None


def _safe_float(val: Any, default: Optional[float] = None) -> Optional[float]:
    try:
        if val is None:
            return default
        f = float(val)
        if math.isnan(f) or math.isinf(f):
            return default
        return f
    except Exception:
        return default


def _sanitize_json(obj: Any) -> Any:
    if isinstance(obj, dict):
        return {k: _sanitize_json(v) for k, v in obj.items()}
    if isinstance(obj, list):
        return [_sanitize_json(v) for v in obj]
    if isinstance(obj, (float, np.floating)):
        f = float(obj)
        return None if (math.isnan(f) or math.isinf(f)) else f
    if isinstance(obj, (np.integer,)):
        return int(obj)
    if isinstance(obj, (np.bool_,)):
        return bool(obj)
    return obj


def _flatten_yf_columns(df: pd.DataFrame) -> pd.DataFrame:
    """yfinance MultiIndex 컬럼을 단일 레벨 표준 컬럼명으로 평탄화."""
    if df is None or df.empty:
        return pd.DataFrame()
    out = df.copy()
    if isinstance(out.columns, pd.MultiIndex):
        out.columns = [str(c[0]).strip() if isinstance(c, tuple) else str(c).strip() for c in out.columns]
    col_map = {}
    for c in out.columns:
        cl = str(c).strip().lower()
        if cl in ("open", "high", "low", "close", "volume"):
            col_map[c] = cl.capitalize()
        elif cl == "adj close" and "Close" not in col_map.values():
            col_map[c] = "Close"
    out = out.rename(columns=col_map)
    for req in ("Open", "High", "Low", "Close", "Volume"):
        if req not in out.columns:
            out[req] = 0.0 if req == "Volume" else np.nan
    out = out[["Open", "High", "Low", "Close", "Volume"]].copy()
    for req in ("Open", "High", "Low", "Close", "Volume"):
        out[req] = pd.to_numeric(out[req], errors="coerce")
    out["Volume"] = out["Volume"].fillna(0.0)
    out = out.dropna(subset=["Open", "High", "Low", "Close"])
    if out.index.tz is not None:
        out.index = out.index.tz_localize(None)
    else:
        out.index = pd.to_datetime(out.index)
    return out.sort_index()


_KR_ETF_BRANDS = (
    "KODEX", "TIGER", "KBSTAR", "RISE", "ACE", "SOL", "ARIRANG", "HANARO",
    "KOSEF", "KINDEX", "TIMEFOLIO", "WOORI", "PLUS", "HERO", "UNICORN", "ETF",
)
_KR_ETF_CODES_SET = {
    "069500", "102110", "229200", "122630", "114800", "252670", "233740", "251340",
    "360750", "133690", "379800", "379810", "305720", "091160", "396500", "091170",
    "117700", "117680", "140710", "091180", "102960", "228790", "143860", "152100",
    "148020", "381170", "381180", "364980", "371460", "132030", "261220", "278530",
    "305540", "395160", "449450", "453810", "161510", "329200", "423160", "139260",
}


def get_default_cost_pct(ticker: str, name: str = "", market: str = "KR") -> float:
    """기본 왕복 거래비용(%): 국내 개별주 0.25, 국내 ETF 0.12, 미국 주식/ETF 0.08."""
    tk = str(ticker or "").upper()
    mk = str(market or ("US" if re.search(r"[A-Z]", tk.split(".")[0]) else "KR")).upper()
    if mk == "US":
        return 0.08
    code6 = re.sub(r"\D", "", tk.split(".")[0])
    nm_up = str(name or "").upper()
    if code6 in _KR_ETF_CODES_SET or any(b in nm_up for b in _KR_ETF_BRANDS):
        return 0.12
    return 0.25


def _today_cache_dir() -> Path:
    d = Path(__file__).resolve().parent / "quant_cache"
    d.mkdir(parents=True, exist_ok=True)
    return d


def fetch_ohlcv_unified(
    ticker: str,
    count: int = 950,
    period: str = "3y",
    force_refresh: bool = False,
) -> Tuple[pd.DataFrame, Dict[str, Any]]:
    """
    국내/해외 통합 OHLCV 로더.
    - 숫자 6자리 (예: 005930, 069500, 247540) → naver_stock.py + cache.py (실패 시 yfinance .KS/.KQ)
    - 영문 티커 (예: SPY, QQQ, TQQQ, AAPL, NVDA, ^IXIC, ^GSPC) → yfinance + quant_cache 당일 캐시
    반환 컬럼: ['Open', 'High', 'Low', 'Close', 'Volume']
    """
    import datetime as _dt
    import json as _json

    preset_map = {
        "069500": {"ticker": "069500.KS", "name": "KODEX 200", "market": "KR"},
        "122630": {"ticker": "122630.KS", "name": "KODEX 레버리지", "market": "KR"},
        "252670": {"ticker": "252670.KS", "name": "KODEX 200선물인버스2X", "market": "KR"},
        "233740": {"ticker": "233740.KS", "name": "KODEX 코스닥150레버리지", "market": "KR"},
        "005930": {"ticker": "005930.KS", "name": "삼성전자", "market": "KR"},
        "000660": {"ticker": "000660.KS", "name": "SK하이닉스", "market": "KR"},
        "247540": {"ticker": "247540.KQ", "name": "에코프로비엠", "market": "KR"},
        "086520": {"ticker": "086520.KQ", "name": "에코프로", "market": "KR"},
        "SPY": {"ticker": "SPY", "name": "SPDR S&P 500 ETF", "market": "US"},
        "QQQ": {"ticker": "QQQ", "name": "Invesco QQQ Trust", "market": "US"},
        "TQQQ": {"ticker": "TQQQ", "name": "ProShares UltraPro QQQ", "market": "US"},
        "NVDA": {"ticker": "NVDA", "name": "NVIDIA", "market": "US"},
        "AAPL": {"ticker": "AAPL", "name": "Apple", "market": "US"},
        "MSFT": {"ticker": "MSFT", "name": "Microsoft", "market": "US"},
        "TSLA": {"ticker": "TSLA", "name": "Tesla", "market": "US"},
        "SOXL": {"ticker": "SOXL", "name": "Direxion Daily Semiconductor Bull 3X", "market": "US"},
    }

    raw_q = str(ticker or "069500").strip()
    base_upper = raw_q.upper().split(".")[0]
    is_pure_6digit = bool(re.fullmatch(r"\d{6}", base_upper))
    is_us_alpha = bool(re.fullmatch(r"\^?[A-Z][A-Z0-9.\-]{0,10}", raw_q.upper())) and not raw_q.upper().endswith((".KS", ".KQ"))

    if is_pure_6digit and base_upper in preset_map:
        resolved = dict(preset_map[base_upper])
    elif is_us_alpha and base_upper in preset_map:
        resolved = dict(preset_map[base_upper])
    elif is_us_alpha:
        resolved = {"ticker": raw_q.upper(), "name": raw_q.upper(), "market": "US"}
    else:
        try:
            resolved = resolve_universal_ticker(raw_q, preset_map=preset_map)
        except Exception:
            resolved = {"ticker": raw_q.upper(), "name": raw_q.upper(), "market": "KR" if is_pure_6digit else "US"}

    full_ticker = str(resolved.get("ticker") or raw_q).upper()
    market = str(resolved.get("market") or ("KR" if full_ticker.endswith((".KS", ".KQ")) else "US"))
    stock_name = str(resolved.get("name") or full_ticker)
    code6 = re.sub(r"\D", "", full_ticker.split(".")[0]) if market == "KR" else ""

    # 1) 국내 6자리 종목: naver_stock.py + cache.py
    if market == "KR" and len(code6) == 6:
        cache_key = f"LW_{code6}_{count}"

        def _fetcher(_tk: str) -> Dict[str, Any]:
            df_nv = fetch_screener_ohlcv(code6, count=count)
            if df_nv is None or df_nv.empty:
                return {}
            records = []
            for idx_dt, r in df_nv.iterrows():
                records.append({
                    "date": idx_dt.strftime("%Y-%m-%d"),
                    "Open": float(r["open"]),
                    "High": float(r["high"]),
                    "Low": float(r["low"]),
                    "Close": float(r["close"]),
                    "Volume": float(r["volume"]),
                })
            return {"records": records}

        cached = load_or_fetch_stock(cache_key, _fetcher, force_refresh=force_refresh)
        recs = cached.get("records") if isinstance(cached, dict) else None
        if recs:
            df = pd.DataFrame(recs)
            df["date"] = pd.to_datetime(df["date"])
            df = df.set_index("date").sort_index()
            # Backward compat if old cache had lowercase keys
            rename_lower = {k: k.capitalize() for k in ("open", "high", "low", "close", "volume") if k in df.columns and k.capitalize() not in df.columns}
            if rename_lower:
                df = df.rename(columns=rename_lower)
            meta = {
                "ticker": full_ticker,
                "code": code6,
                "name": stock_name,
                "market": "KR",
                "currency": "KRW",
                "cost_pct": get_default_cost_pct(full_ticker, stock_name, "KR"),
            }
            return df[["Open", "High", "Low", "Close", "Volume"]], meta

    # 2) 해외 종목 또는 국내 네이버 실패 시: 당일 quant_cache + yfinance
    today_str = _dt.date.today().isoformat()
    safe_tk = re.sub(r"[^A-Za-z0-9_\-]", "_", full_ticker)
    us_cache_path = _today_cache_dir() / f"lw_unified_{safe_tk}_{period}_{today_str}.json"
    if not force_refresh and us_cache_path.exists():
        try:
            with us_cache_path.open("r", encoding="utf-8") as f:
                payload = _json.load(f)
            recs = payload.get("records") or []
            if recs:
                df = pd.DataFrame(recs)
                df["date"] = pd.to_datetime(df["date"])
                df = df.set_index("date").sort_index()
                meta = payload.get("meta") or {
                    "ticker": full_ticker, "code": code6 or full_ticker, "name": stock_name,
                    "market": market, "currency": "USD" if market == "US" else "KRW",
                    "cost_pct": get_default_cost_pct(full_ticker, stock_name, market),
                }
                return df[["Open", "High", "Low", "Close", "Volume"]], meta
        except Exception:
            pass

    if yf is not None:
        candidates = [full_ticker]
        if market == "KR" and len(code6) == 6:
            candidates = [f"{code6}.KS", f"{code6}.KQ"]
        for cand in candidates:
            try:
                hist = yf.Ticker(cand).history(period=period, interval="1d", auto_adjust=True)
                df = _flatten_yf_columns(hist)
                if df is not None and not df.empty:
                    meta = {
                        "ticker": cand if market == "KR" else full_ticker,
                        "code": code6 if len(code6) == 6 else full_ticker,
                        "name": stock_name,
                        "market": market,
                        "currency": "USD" if market == "US" else "KRW",
                        "cost_pct": get_default_cost_pct(cand, stock_name, market),
                    }
                    try:
                        records = [
                            {
                                "date": idx_dt.strftime("%Y-%m-%d"),
                                "Open": float(r["Open"]),
                                "High": float(r["High"]),
                                "Low": float(r["Low"]),
                                "Close": float(r["Close"]),
                                "Volume": float(r["Volume"]),
                            }
                            for idx_dt, r in df.iterrows()
                        ]
                        with us_cache_path.open("w", encoding="utf-8") as f:
                            _json.dump({"meta": meta, "records": records}, f, ensure_ascii=False)
                    except Exception:
                        pass
                    return df, meta
            except Exception:
                continue

    return pd.DataFrame(), {
        "ticker": full_ticker,
        "code": code6 if len(code6) == 6 else full_ticker,
        "name": stock_name,
        "market": market,
        "currency": "USD" if market == "US" else "KRW",
        "cost_pct": get_default_cost_pct(full_ticker, stock_name, market),
    }


def _load_ohlcv_df(ticker_query: str, count: int = 950, force_refresh: bool = False) -> Tuple[pd.DataFrame, Dict[str, Any]]:
    """fetch_ohlcv_unified 결과를 analyze_larry_williams용 소문자 OHLCV DataFrame으로 변환."""
    df_u, meta = fetch_ohlcv_unified(ticker_query, count=count, period="3y", force_refresh=force_refresh)
    if df_u is None or df_u.empty:
        return pd.DataFrame(), meta
    df_l = df_u.rename(columns={
        "Open": "open", "High": "high", "Low": "low", "Close": "close", "Volume": "volume",
    })
    return df_l[["open", "high", "low", "close", "volume"]], meta


def _compute_optimal_f(trade_returns: List[float]) -> float:
    """
    랄프 빈스(Ralph Vince) Optimal f 산출:
    TWR(f) = prod(1 + f * (-r / worst_loss)) 최대화
    """
    if len(trade_returns) < 3:
        return 0.0
    losses = [r for r in trade_returns if r < 0]
    if not losses:
        return 0.5
    worst_loss = abs(min(losses))
    if worst_loss <= 1e-9:
        return 0.5

    best_f = 0.01
    best_twr = -1.0
    for step in range(1, 100):
        f = step / 100.0
        twr = 1.0
        valid = True
        for r in trade_returns:
            hpr = 1.0 + f * (r / worst_loss)
            if hpr <= 0:
                valid = False
                break
            twr *= hpr
            if twr > 1e12:
                twr = 1e12
        if valid and twr > best_twr:
            best_twr = twr
            best_f = f
    return round(best_f, 2)


def analyze_larry_williams(
    ticker: str = "069500",
    k_mode: str = "dynamic",
    manual_k: float = 0.5,
    nr_period: int = 7,
    max_gap_pct: float = 2.5,
    account_balance: float = 10_000_000.0,
    risk_pct: float = 1.0,
    fee_pct: Optional[float] = None,
    force_refresh: bool = False,
    ohlcv_override: Optional[pd.DataFrame] = None,
) -> Dict[str, Any]:
    """
    래리 윌리엄즈 퀀트 시그널 분석 + 자금관리 + 3년 First Profitable Open 백테스트
    """
    nr_period = int(nr_period) if int(nr_period) in (0, 4, 5, 7) else 7
    k_mode = "manual" if str(k_mode).lower().strip() == "manual" else "dynamic"
    manual_k_clamped = max(0.10, min(1.50, float(_safe_float(manual_k, 0.5) or 0.5)))
    max_gap_pct = max(0.1, min(15.0, float(_safe_float(max_gap_pct, 2.5) or 2.5)))
    account_balance = max(100_000.0, float(_safe_float(account_balance, 10_000_000.0) or 10_000_000.0))
    risk_pct = max(0.1, min(10.0, float(_safe_float(risk_pct, 1.0) or 1.0)))
    _explicit_fee = _safe_float(fee_pct, None)

    if ohlcv_override is not None:
        df = ohlcv_override.copy()
        meta = {
            "ticker": str(ticker).upper(),
            "code": re.sub(r"\D", "", str(ticker).split(".")[0]) or str(ticker).upper(),
            "name": str(ticker).upper(),
            "market": "KR" if re.sub(r"\D", "", str(ticker).split(".")[0]) else "US",
        }
    else:
        df, meta = _load_ohlcv_df(ticker, count=950, force_refresh=force_refresh)

    auto_cost = get_default_cost_pct(meta.get("ticker", ticker), meta.get("name", ""), meta.get("market", "KR"))
    effective_fee_pct = auto_cost if _explicit_fee is None else max(0.0, min(2.0, float(_explicit_fee)))
    fee_rate = effective_fee_pct / 100.0
    meta["cost_pct"] = effective_fee_pct
    meta["currency"] = "USD" if meta.get("market") == "US" else "KRW"

    if df is None or df.empty or len(df) < 130:
        return _sanitize_json({
            "status": "error",
            "message": f"종목({ticker})의 충분한 일봉 데이터를 불러오지 못했습니다 (최소 130거래일 필요).",
        })

    df = df.copy().sort_index()
    df.index.name = "date"
    for col in ("open", "high", "low", "close", "volume"):
        df[col] = pd.to_numeric(df[col], errors="coerce")
    df = df.dropna(subset=["open", "high", "low", "close"])

    # ── ① 조건부 필터 & 변동성 수축 (미래 참조 편향 방지: 전일 기준 shift(1)) ──
    df["prev_open"] = df["open"].shift(1)
    df["prev_high"] = df["high"].shift(1)
    df["prev_low"] = df["low"].shift(1)
    df["prev_close"] = df["close"].shift(1)
    df["range"] = (df["high"] - df["low"]).clip(lower=0.0)
    df["prev_range"] = df["range"].shift(1)

    df["sma20"] = df["close"].rolling(20).mean()
    df["sma120"] = df["close"].rolling(120).mean()
    df["prev_sma20"] = df["sma20"].shift(1)
    df["prev_sma120"] = df["sma120"].shift(1)

    # NR(N): 전일 변동폭이 최근 N거래일(t-N .. t-1) 중 최소인지 판별
    if nr_period > 0:
        df["nr_min"] = df["prev_range"].rolling(nr_period).min()
        df["is_nr"] = (df["prev_range"] <= df["nr_min"] + 1e-9) & df["prev_range"].notna()
    else:
        df["nr_min"] = df["prev_range"]
        df["is_nr"] = True

    # 동적 K값: 최근 20일 평균 노이즈 = 1 - |Close - Open| / (High - Low), Zero-Division 방어
    safe_range = df["range"].replace(0.0, np.nan)
    raw_noise = 1.0 - (df["close"] - df["open"]).abs() / safe_range
    raw_noise = raw_noise.fillna(0.5).clip(0.0, 1.0)
    df["dynamic_k"] = raw_noise.rolling(20).mean().shift(1).clip(lower=0.35, upper=0.70).fillna(0.5)
    df["used_k"] = manual_k_clamped if k_mode == "manual" else df["dynamic_k"]

    # 과열 갭 필터
    safe_prev_close = df["prev_close"].replace(0.0, np.nan)
    df["gap_pct"] = ((df["open"] - df["prev_close"]) / safe_prev_close) * 100.0
    df["gap_ok"] = df["gap_pct"] < max_gap_pct

    # ATR(14) (전일 기준 ATR 사용)
    tr1 = df["high"] - df["low"]
    tr2 = (df["high"] - df["prev_close"]).abs()
    tr3 = (df["low"] - df["prev_close"]).abs()
    df["tr"] = pd.concat([tr1, tr2, tr3], axis=1).max(axis=1)
    df["atr14"] = df["tr"].rolling(14).mean()
    df["prev_atr14"] = df["atr14"].shift(1)

    # ── ② 2-Track 진입 시그널 & 목표가 산출 ──
    df["vb_target"] = df["open"] + (df["prev_range"] * df["used_k"])
    df["trend_ok"] = df["prev_close"] > df["prev_sma20"]

    # 트랙 A: 변동성 수축 돌파 (추세 + 갭 통과 + 고가가 목표가 돌파)
    df["track_a_trigger"] = (
        df["trend_ok"]
        & df["gap_ok"]
        & df["vb_target"].notna()
        & (df["high"] >= df["vb_target"])
    )

    # 트랙 B: 한국형 웁스(Oops!) 패턴 (전일 WR(10) <= -75, 당일 시가 < 전일 저가, 당일 고가 > 전일 저가)
    hh10 = df["high"].rolling(10).max()
    ll10 = df["low"].rolling(10).min()
    denom10 = (hh10 - ll10).replace(0.0, np.nan)
    df["wr10"] = ((hh10 - df["close"]) / denom10) * -100.0
    df["prev_wr10"] = df["wr10"].shift(1)
    df["oops_trigger"] = (
        (df["prev_wr10"] <= -75.0)
        & (df["open"] < df["prev_low"])
        & (df["high"] > df["prev_low"])
    )

    # ── ③ Williams VIX Fix (WVF) + Williams %R(14) 이중 바닥 포착기 ──
    highest_c22 = df["close"].rolling(22).max().replace(0.0, np.nan)
    df["wvf"] = ((highest_c22 - df["low"]) / highest_c22) * 100.0
    df["wvf_sma20"] = df["wvf"].rolling(20).mean()
    df["wvf_std20"] = df["wvf"].rolling(20).std(ddof=0).fillna(0.0)
    df["wvf_upper_band"] = df["wvf_sma20"] + 2.0 * df["wvf_std20"]
    df["wvf_range_high"] = df["wvf"].rolling(50).max() * 0.85
    df["fear_spike"] = (df["wvf"] >= df["wvf_upper_band"]) | (df["wvf"] >= df["wvf_range_high"])

    hh14 = df["high"].rolling(14).max()
    ll14 = df["low"].rolling(14).min()
    denom14 = (hh14 - ll14).replace(0.0, np.nan)
    df["wr14"] = ((hh14 - df["close"]) / denom14) * -100.0
    df["prev_wr14"] = df["wr14"].shift(1)
    df["prev_wvf"] = df["wvf"].shift(1)

    recent_fear_5d = df["fear_spike"].astype(int).rolling(5).max() >= 1
    df["double_bottom_signal"] = (
        recent_fear_5d
        & (df["wvf"] < df["prev_wvf"])
        & (df["prev_wr14"] <= -80.0)
        & (df["wr14"] > -80.0)
    )

    # ── ④ 미니 백테스트 엔진 (최근 3년 = 약 756거래일, First Profitable Open 최대 3일 보유) ──
    bt_start_idx = max(125, len(df) - 756)
    bt_df = df.iloc[bt_start_idx:].copy()

    equity = account_balance
    peak_equity = equity
    max_drawdown = 0.0
    equity_curve: List[Dict[str, Any]] = []
    trades: List[Dict[str, Any]] = []
    trade_returns: List[float] = []

    base_bench_close = float(bt_df["close"].iloc[0]) if len(bt_df) > 0 else 1.0
    n_bt = len(bt_df)
    i = 0
    in_position = False
    entry_price = 0.0
    entry_date = ""
    entry_track = ""
    stop_price = 0.0
    hold_days = 0

    rows_list = bt_df.reset_index().to_dict(orient="records")
    for idx_r, row in enumerate(rows_list):
        dt_str = row["date"].strftime("%Y-%m-%d") if hasattr(row["date"], "strftime") else str(row["date"])[:10]
        o_p = float(row["open"])
        h_p = float(row["high"])
        l_p = float(row["low"])
        c_p = float(row["close"])

        # 보유 중인 포지션 청산 판단 (First Profitable Open or 손절 or 최대 3일 보유 종가 청산)
        if in_position:
            hold_days += 1
            exit_price = None
            exit_reason = ""

            # 1) 손절가 체크 (보수적으로 저가 기준)
            if stop_price > 0 and l_p <= stop_price:
                exit_price = min(o_p, stop_price) if o_p < stop_price else stop_price
                exit_reason = "ATR 손절"
            # 2) First Profitable Open: 시가가 진입가(수수료 포함)보다 수익이면 시가 즉시 청산
            elif o_p > entry_price * (1.0 + fee_rate):
                exit_price = o_p
                exit_reason = "First Profitable Open"
            # 3) 최대 3거래일 보유 시 종가 청산
            elif hold_days >= 3:
                exit_price = c_p
                exit_reason = "3일 만기 청산"

            if exit_price is not None and entry_price > 0:
                gross_ret = (exit_price - entry_price) / entry_price
                net_ret = gross_ret - fee_rate
                equity = equity * (1.0 + net_ret)
                trade_returns.append(net_ret)
                trades.append({
                    "entry_date": entry_date,
                    "exit_date": dt_str,
                    "track": entry_track,
                    "entry_price": round(entry_price, 2),
                    "exit_price": round(exit_price, 2),
                    "return_pct": round(net_ret * 100.0, 2),
                    "hold_days": hold_days,
                    "reason": exit_reason,
                })
                in_position = False
                hold_days = 0

        # 미보유 상태이고 마지막 날이 아니면 신규 진입 체크
        if not in_position and idx_r < n_bt - 1:
            atr_val = _safe_float(row.get("prev_atr14"), 0.0) or 0.0
            if bool(row.get("track_a_trigger")) and _safe_float(row.get("vb_target")):
                entry_price = float(row["vb_target"])
                entry_date = dt_str
                entry_track = "Track A (변동성 돌파)"
                stop_price = max(0.0, entry_price - atr_val * 1.5) if atr_val > 0 else 0.0
                in_position = True
                hold_days = 0
            elif bool(row.get("oops_trigger")) and _safe_float(row.get("prev_low")):
                entry_price = float(row["prev_low"])
                entry_date = dt_str
                entry_track = "Track B (Oops!)"
                stop_price = max(0.0, entry_price - atr_val * 1.5) if atr_val > 0 else 0.0
                in_position = True
                hold_days = 0

        # 일일 자산 및 MDD 기록
        mark_equity = equity
        if in_position and entry_price > 0:
            mark_equity = equity * (c_p / entry_price)
        if mark_equity > peak_equity:
            peak_equity = mark_equity
        dd = ((mark_equity - peak_equity) / peak_equity) * 100.0 if peak_equity > 0 else 0.0
        if dd < max_drawdown:
            max_drawdown = dd

        bench_equity = account_balance * (c_p / base_bench_close) if base_bench_close > 0 else account_balance
        equity_curve.append({
            "date": dt_str,
            "strategy": round(mark_equity, 0),
            "benchmark": round(bench_equity, 0),
        })

    # 성과 지표 계산
    cum_ret_pct = ((equity - account_balance) / account_balance) * 100.0
    years_elapsed = max(0.1, len(bt_df) / 252.0)
    cagr_pct = ((equity / account_balance) ** (1.0 / years_elapsed) - 1.0) * 100.0 if equity > 0 else -100.0
    wins = [r for r in trade_returns if r > 0]
    losses = [r for r in trade_returns if r <= 0]
    win_rate_pct = (len(wins) / len(trade_returns) * 100.0) if trade_returns else 0.0
    gross_profit = sum(wins)
    gross_loss = abs(sum(r for r in trade_returns if r < 0))
    profit_factor = (gross_profit / gross_loss) if gross_loss > 1e-9 else (9.99 if gross_profit > 0 else 0.0)
    optimal_f = _compute_optimal_f(trade_returns)

    # ── 최신 거래일 스냅샷 (Setup + Trigger + WVF + 자금관리) ──
    latest = df.iloc[-1]
    latest_dt = df.index[-1].strftime("%Y-%m-%d")
    curr_price = float(latest["close"])
    prev_close = float(latest["prev_close"]) if pd.notna(latest["prev_close"]) else curr_price
    prev_sma20 = _safe_float(latest["prev_sma20"], curr_price) or curr_price
    prev_sma120 = _safe_float(latest["prev_sma120"], curr_price) or curr_price
    prev_range = _safe_float(latest["prev_range"], 0.0) or 0.0
    used_k = float(_safe_float(latest["used_k"], 0.5) or 0.5)
    dynamic_k = float(_safe_float(latest["dynamic_k"], 0.5) or 0.5)
    vb_target = _safe_float(latest["vb_target"], float(latest["open"]) + prev_range * used_k) or curr_price
    atr14_val = _safe_float(latest["prev_atr14"]) or _safe_float(latest["atr14"]) or (curr_price * 0.02)
    stop_dist = max(1.0, atr14_val * 1.5)
    risk_amount = account_balance * (risk_pct / 100.0)
    rec_shares_risk = int(math.floor(risk_amount / stop_dist)) if stop_dist > 0 else 0
    max_shares_cash = int(math.floor(account_balance / max(1.0, vb_target)))
    rec_shares = max(0, min(rec_shares_risk, max_shares_cash))

    # 최근 120거래일 메인 가격 차트 + WVF + %R 시계열
    wvf_tail = df.tail(120)
    price_series = []
    for dt_idx, r in wvf_tail.iterrows():
        price_series.append({
            "date": dt_idx.strftime("%Y-%m-%d"),
            "open": round(float(r["open"]), 2),
            "high": round(float(r["high"]), 2),
            "low": round(float(r["low"]), 2),
            "close": round(float(r["close"]), 2),
            "sma20": round(float(_safe_float(r["sma20"], r["close"]) or r["close"]), 2),
            "sma120": round(float(_safe_float(r["sma120"], r["close"]) or r["close"]), 2),
            "vb_target": round(float(_safe_float(r["vb_target"], r["close"]) or r["close"]), 2),
            "track_a": bool(r["track_a_trigger"]) if pd.notna(r["track_a_trigger"]) else False,
            "oops": bool(r["oops_trigger"]) if pd.notna(r["oops_trigger"]) else False,
            "bottom": bool(r["double_bottom_signal"]) if pd.notna(r["double_bottom_signal"]) else False,
        })
    wvf_series = []
    for dt_idx, r in wvf_tail.iterrows():
        wvf_series.append({
            "date": dt_idx.strftime("%Y-%m-%d"),
            "wvf": round(float(_safe_float(r["wvf"], 0.0) or 0.0), 2),
            "upper_band": round(float(_safe_float(r["wvf_upper_band"], 0.0) or 0.0), 2),
            "range_high": round(float(_safe_float(r["wvf_range_high"], 0.0) or 0.0), 2),
            "wr14": round(float(_safe_float(r["wr14"], -50.0) or -50.0), 2),
            "fear_spike": bool(r["fear_spike"]) if pd.notna(r["fear_spike"]) else False,
            "bottom_signal": bool(r["double_bottom_signal"]) if pd.notna(r["double_bottom_signal"]) else False,
        })

    # equity_curve가 너무 길면 차트용 ~180포인트로 균일 샘플링(마지막 포인트 포함)
    if len(equity_curve) > 180:
        step = max(1, len(equity_curve) // 180)
        sampled = equity_curve[::step]
        if sampled[-1]["date"] != equity_curve[-1]["date"]:
            sampled.append(equity_curve[-1])
        equity_curve_out = sampled
    else:
        equity_curve_out = equity_curve

    return _sanitize_json({
        "status": "success",
        "meta": {
            "ticker": meta["ticker"],
            "code": meta["code"],
            "name": meta["name"],
            "market": meta["market"],
            "currency": meta.get("currency", "USD" if meta["market"] == "US" else "KRW"),
            "cost_pct": meta.get("cost_pct", effective_fee_pct),
            "as_of": latest_dt,
            "current_price": round(curr_price, 2),
            "prev_close": round(prev_close, 2),
            "daily_change_pct": round(((curr_price - prev_close) / prev_close) * 100.0, 2) if prev_close > 0 else 0.0,
        },
        "setup": {
            "prev_close_gt_sma20": bool(prev_close > prev_sma20),
            "prev_close_gt_sma120": bool(prev_close > prev_sma120),
            "sma20": round(prev_sma20, 2),
            "sma120": round(prev_sma120, 2),
            "nr_period": nr_period,
            "is_nr": bool(latest["is_nr"]),
            "prev_range": round(prev_range, 2),
            "k_mode": k_mode,
            "dynamic_k": round(dynamic_k, 3),
            "used_k": round(used_k, 3),
            "gap_pct": round(float(_safe_float(latest["gap_pct"], 0.0) or 0.0), 2),
            "max_gap_pct": max_gap_pct,
            "gap_ok": bool(latest["gap_ok"]),
        },
        "triggers": {
            "vb_target_price": round(vb_target, 2),
            "track_a_triggered": bool(latest["track_a_trigger"]),
            "oops_prev_wr10": round(float(_safe_float(latest["prev_wr10"], -50.0) or -50.0), 2),
            "oops_prev_low": round(float(_safe_float(latest["prev_low"], curr_price) or curr_price), 2),
            "oops_triggered": bool(latest["oops_trigger"]),
        },
        "price_series": price_series,
        "bottom_detector": {
            "wvf": round(float(_safe_float(latest["wvf"], 0.0) or 0.0), 2),
            "wvf_upper_band": round(float(_safe_float(latest["wvf_upper_band"], 0.0) or 0.0), 2),
            "wvf_range_high": round(float(_safe_float(latest["wvf_range_high"], 0.0) or 0.0), 2),
            "wr14": round(float(_safe_float(latest["wr14"], -50.0) or -50.0), 2),
            "fear_spike_now": bool(latest["fear_spike"]),
            "double_bottom_signal": bool(latest["double_bottom_signal"]),
            "series": wvf_series,
        },
        "position_sizing": {
            "account_balance": round(account_balance, 0),
            "risk_pct": risk_pct,
            "risk_amount": round(risk_amount, 0),
            "atr14": round(atr14_val, 2),
            "stop_distance": round(stop_dist, 2),
            "stop_price_est": round(max(0.0, vb_target - stop_dist), 2),
            "recommended_shares": rec_shares,
            "recommended_amount": round(rec_shares * vb_target, 0),
            "optimal_f": optimal_f,
        },
        "backtest": {
            "period_days": len(bt_df),
            "fee_pct": round(fee_rate * 100.0, 2),
            "total_trades": len(trades),
            "cum_return_pct": round(cum_ret_pct, 2),
            "cagr_pct": round(cagr_pct, 2),
            "mdd_pct": round(max_drawdown, 2),
            "win_rate_pct": round(win_rate_pct, 2),
            "profit_factor": round(profit_factor, 2),
            "equity_curve": equity_curve_out,
            "recent_trades": list(reversed(trades[-20:])),
        },
    })


# ==========================================================================
# 조건부 종목 스크리너 (래리 윌리엄즈 '4대 조건 정렬' — 국내/해외 5대 유니버스)
#   ① 방향성(Prev_Close > SMA20 & SMA120 상승 추세)
#   ② 큰손/상대강도(벤치마크 KODEX 200 / SPY 대비 20일 RS 우위 + 거래량)
#   ③ 계절성·사이클(당월 과거 평균 수익률+ 또는 WVF 공포 후 진정)
#   ④ 가격·변동성 트리거(NR4~7 수축, Oops! 반전, %R -80 과매도 탈출)
# ==========================================================================
import datetime as _dt
import json
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

BENCHMARK_KR = "069500"
BENCHMARK_US = "SPY"
SCREENER_HISTORY_COUNT = 1000
MIN_ROWS_FOR_SCREEN = 130

KR_ETF_25: List[Tuple[str, str]] = [
    ("069500", "KODEX 200"), ("102110", "TIGER 200"), ("229200", "KODEX 코스닥150"),
    ("122630", "KODEX 레버리지"), ("233740", "KODEX 코스닥150레버리지"), ("114800", "KODEX 인버스"),
    ("252670", "KODEX 200선물인버스2X"), ("360750", "TIGER 미국S&P500"), ("133690", "TIGER 미국나스닥100"),
    ("379800", "KODEX 미국S&P500TR"), ("379810", "KODEX 미국나스닥100TR"), ("381170", "TIGER 미국테크TOP10 INDXX"),
    ("381180", "TIGER 미국필라델피아반도체나스닥"), ("091160", "KODEX 반도체"), ("396500", "TIGER Fn반도체TOP10"),
    ("305720", "KODEX 2차전지산업"), ("305540", "TIGER 2차전지테마"), ("091170", "KODEX 은행"),
    ("091180", "KODEX 자동차"), ("117700", "KODEX 건설"), ("117680", "KODEX 철강"),
    ("140710", "KODEX 운송"), ("143860", "TIGER 헬스케어"), ("228790", "TIGER 화장품"),
    ("132030", "KODEX 골드선물(H)"),
]

KOSPI_TOP_100: List[Tuple[str, str]] = [
    ("005930", "삼성전자"), ("000660", "SK하이닉스"), ("373220", "LG에너지솔루션"), ("207940", "삼성바이오로직스"),
    ("005380", "현대차"), ("000270", "기아"), ("068270", "셀트리온"), ("105560", "KB금융"),
    ("055550", "신한지주"), ("005490", "POSCO홀딩스"), ("035420", "NAVER"), ("012330", "현대모비스"),
    ("028260", "삼성물산"), ("051910", "LG화학"), ("006400", "삼성SDI"), ("086790", "하나금융지주"),
    ("032830", "삼성생명"), ("035720", "카카오"), ("329180", "HD현대중공업"), ("138040", "메리츠금융지주"),
    ("000810", "삼성화재"), ("012450", "한화에어로스페이스"), ("316140", "우리금융지주"), ("033780", "KT&G"),
    ("066570", "LG전자"), ("015760", "한국전력"), ("010130", "고려아연"), ("009150", "삼성전기"),
    ("003550", "LG"), ("011200", "HMM"), ("017670", "SK텔레콤"), ("030200", "KT"),
    ("096770", "SK이노베이션"), ("034730", "SK"), ("042660", "한화오션"), ("259960", "크래프톤"),
    ("018260", "삼성에스디에스"), ("024110", "기업은행"), ("003490", "대한항공"), ("323410", "카카오뱅크"),
    ("047050", "포스코인터내셔널"), ("009540", "HD한국조선해양"), ("034020", "두산에너빌리티"), ("010950", "S-Oil"),
    ("000100", "유한양행"), ("267260", "HD현대일렉트릭"), ("003670", "포스코퓨처엠"), ("086280", "현대글로비스"),
    ("090430", "아모레퍼시픽"), ("000150", "두산"), ("042700", "한미반도체"), ("010140", "삼성중공업"),
    ("005830", "DB손해보험"), ("032640", "LG유플러스"), ("021240", "코웨이"), ("029780", "삼성카드"),
    ("352820", "하이브"), ("004020", "현대제철"), ("078930", "GS"), ("028050", "삼성E&A"),
    ("006800", "미래에셋증권"), ("009830", "한화솔루션"), ("000720", "현대건설"), ("011070", "LG이노텍"),
    ("008930", "한미사이언스"), ("016360", "삼성증권"), ("001040", "CJ"), ("071050", "한국금융지주"),
    ("128940", "한미약품"), ("180640", "한진칼"), ("011170", "롯데케미칼"), ("036570", "엔씨소프트"),
    ("005940", "NH투자증권"), ("271560", "오리온"), ("004990", "롯데지주"), ("002790", "아모레G"),
    ("039490", "키움증권"), ("006260", "LS"), ("010120", "LS ELECTRIC"), ("298040", "효성중공업"),
    ("079550", "LIG넥스원"), ("064350", "현대로템"), ("000240", "한국앤컴퍼니"), ("005440", "현대지에프홀딩스"),
    ("008770", "호텔신라"), ("007070", "GS리테일"), ("001450", "현대해상"), ("023530", "롯데쇼핑"),
    ("004170", "신세계"), ("009240", "한샘"), ("005300", "롯데칠성"), ("097950", "CJ제일제당"),
    ("035250", "강원랜드"), ("000990", "DB하이텍"), ("014680", "한솔케미칼"), ("001740", "SK네트웍스"),
    ("036460", "한국가스공사"), ("002380", "KCC"), ("000120", "CJ대한통운"), ("052690", "한전기술"),
]

KOSDAQ_TOP_100: List[Tuple[str, str]] = [
    ("196170", "알테오젠"), ("247540", "에코프로비엠"), ("086520", "에코프로"), ("028300", "HLB"),
    ("277810", "레인보우로보틱스"), ("000250", "삼천당제약"), ("214150", "클래시스"), ("145020", "휴젤"),
    ("058470", "리노공업"), ("035900", "JYP Ent."), ("041510", "에스엠"), ("293490", "카카오게임즈"),
    ("263750", "펄어비스"), ("066970", "엘앤에프"), ("003380", "하림지주"), ("039030", "이오테크닉스"),
    ("042510", "라온시큐어"), ("068760", "셀트리온제약"), ("112040", "위메이드"), ("035760", "CJ ENM"),
    ("357780", "솔브레인"), ("240810", "원익IPS"), ("036930", "주성엔지니어링"), ("403870", "HPSP"),
    ("005290", "동진쎄미켐"), ("095340", "ISC"), ("089030", "테크윙"), ("108320", "LX세미콘"),
    ("257720", "실리콘투"), ("237690", "에스티팜"), ("141080", "리가켐바이오"), ("087010", "펩트론"),
    ("298380", "에이비엘바이오"), ("214450", "파마리서치"), ("096530", "씨젠"), ("067310", "하나마이크론"),
    ("078600", "대주전자재료"), ("086900", "메디톡스"), ("034230", "파라다이스"), ("122870", "와이지엔터테인먼트"),
    ("064760", "티씨케이"), ("084370", "유진테크"), ("039200", "오스코텍"), ("036540", "SFA반도체"),
    ("007390", "네이처셀"), ("048410", "현대바이오"), ("222080", "씨아이에스"), ("053800", "안랩"),
    ("030520", "한글과컴퓨터"), ("060280", "큐렉소"), ("056190", "에스에프에이"), ("095660", "네오위즈"),
    ("063160", "종근당바이오"), ("036830", "솔브레인홀딩스"), ("032500", "케이엠더블유"), ("098460", "고영"),
    ("046890", "서울반도체"), ("074600", "원익QnC"), ("218410", "RFHIC"), ("091700", "파트론"),
    ("131970", "두산테스나"), ("033640", "네패스"), ("067160", "SOOP"), ("025980", "아난티"),
    ("051360", "토비스"), ("054780", "키이스트"), ("022100", "포스코DX"), ("048260", "오스템임플란트"),
    ("100090", "SK오션플랜트"), ("121600", "나노신소재"), ("278280", "천보"), ("348370", "엔켐"),
    ("101490", "에스앤에스텍"), ("200130", "콜마비앤에이치"), ("065660", "안트로젠"), ("085660", "차바이오텍"),
    ("095700", "제넥신"), ("036810", "에프에스티"), ("090360", "로보스타"), ("108860", "셀바스AI"),
    ("389260", "대명에너지"), ("394280", "오픈엣지테크놀로지"), ("417200", "LS머트리얼즈"), ("450080", "에코프로머티"),
    ("290650", "엘앤씨바이오"), ("225570", "넥슨게임즈"), ("079940", "가비아"), ("058610", "에스피지"),
    ("053030", "바이넥스"), ("083650", "비에이치아이"), ("088350", "한화생명"), ("033100", "제룡전기"),
    ("006730", "서부T&D"), ("060370", "LS마린솔루션"), ("082270", "젬백스"), ("035600", "KG이니시스"),
    ("041190", "우리기술투자"), ("166090", "하나머티리얼즈"), ("213420", "덕산네오룩스"), ("038500", "삼표시멘트"),
]

US_INDEX_ETF_20: List[Tuple[str, str]] = [
    ("SPY", "SPDR S&P 500 ETF"), ("QQQ", "Invesco QQQ Trust"), ("DIA", "SPDR Dow Jones ETF"),
    ("IWM", "iShares Russell 2000 ETF"), ("TQQQ", "ProShares UltraPro QQQ"), ("SQQQ", "ProShares UltraPro Short QQQ"),
    ("SOXL", "Direxion Semiconductor Bull 3X"), ("SMH", "VanEck Semiconductor ETF"), ("XLK", "Technology Select SPDR"),
    ("XLF", "Financial Select SPDR"), ("XLE", "Energy Select SPDR"), ("XLV", "Health Care Select SPDR"),
    ("XLI", "Industrial Select SPDR"), ("XLY", "Consumer Discretionary SPDR"), ("XLP", "Consumer Staples SPDR"),
    ("XLU", "Utilities Select SPDR"), ("GLD", "SPDR Gold Shares"), ("SLV", "iShares Silver Trust"),
    ("TLT", "iShares 20+ Year Treasury"), ("VTI", "Vanguard Total Stock Market"),
]

US_TECH_SP500_50: List[Tuple[str, str]] = [
    ("AAPL", "Apple"), ("MSFT", "Microsoft"), ("NVDA", "NVIDIA"), ("AMZN", "Amazon"),
    ("META", "Meta Platforms"), ("GOOGL", "Alphabet A"), ("TSLA", "Tesla"), ("AVGO", "Broadcom"),
    ("AMD", "AMD"), ("NFLX", "Netflix"), ("COST", "Costco"), ("PEP", "PepsiCo"),
    ("ADBE", "Adobe"), ("CSCO", "Cisco"), ("TMUS", "T-Mobile"), ("INTC", "Intel"),
    ("QCOM", "Qualcomm"), ("TXN", "Texas Instruments"), ("AMAT", "Applied Materials"), ("INTU", "Intuit"),
    ("BKNG", "Booking Holdings"), ("ISRG", "Intuitive Surgical"), ("MU", "Micron Technology"), ("LRCX", "Lam Research"),
    ("ADI", "Analog Devices"), ("PANW", "Palo Alto Networks"), ("SNPS", "Synopsys"), ("KLAC", "KLA Corp"),
    ("PLTR", "Palantir"), ("CRWD", "CrowdStrike"), ("JPM", "JPMorgan Chase"), ("V", "Visa"),
    ("MA", "Mastercard"), ("UNH", "UnitedHealth"), ("LLY", "Eli Lilly"), ("JNJ", "Johnson & Johnson"),
    ("WMT", "Walmart"), ("PG", "Procter & Gamble"), ("HD", "Home Depot"), ("BAC", "Bank of America"),
    ("XOM", "Exxon Mobil"), ("CVX", "Chevron"), ("ABBV", "AbbVie"), ("MRK", "Merck"),
    ("KO", "Coca-Cola"), ("ORCL", "Oracle"), ("CRM", "Salesforce"), ("ACN", "Accenture"),
    ("CAT", "Caterpillar"), ("GE", "GE Aerospace"),
]

_KRX_LIST_PATH = Path(__file__).resolve().parent / "quant_cache" / "krx_listed_stocks.json"


def _krx_name_map() -> Dict[str, str]:
    try:
        with _KRX_LIST_PATH.open("r", encoding="utf-8") as f:
            return {str(it.get("ticker")).zfill(6): str(it.get("name")) for it in json.load(f) if it.get("ticker")}
    except Exception:
        return {}


def _normalize_universe_key(universe: str) -> str:
    k = str(universe or "KR_ETF").strip().upper()
    aliases = {
        "ETF20": "KR_ETF", "ETF": "KR_ETF", "KR_ETF": "KR_ETF",
        "KOSPI_LARGE": "KOSPI", "LARGE": "KOSPI", "KOSPI": "KOSPI",
        "KOSDAQ": "KOSDAQ",
        "US_ETF": "US_INDEX_ETF", "US_INDEX_ETF": "US_INDEX_ETF",
        "US_TECH": "US_TECH_SP500", "SP500": "US_TECH_SP500", "US_TECH_SP500": "US_TECH_SP500",
        "WATCHLIST": "WATCHLIST",
    }
    return aliases.get(k, "KR_ETF")


def resolve_screener_universe(universe: str = "KR_ETF", tickers: Optional[List[str]] = None) -> List[Tuple[str, str]]:
    """5대 시장 유니버스 / 관심종목 → [(코드/티커, 이름)]."""
    key = _normalize_universe_key(universe)
    names = _krx_name_map()

    def _enrich(items: List[Tuple[str, str]]) -> List[Tuple[str, str]]:
        seen = set()
        out: List[Tuple[str, str]] = []
        for c, n in items:
            if c in seen:
                continue
            seen.add(c)
            out.append((c, names.get(c, n) if re.fullmatch(r"\d{6}", c) else n))
        return out

    if key == "KR_ETF":
        return _enrich(KR_ETF_25)
    if key == "KOSPI":
        return _enrich(KOSPI_TOP_100)
    if key == "KOSDAQ":
        return _enrich(KOSDAQ_TOP_100)
    if key == "US_INDEX_ETF":
        return list(US_INDEX_ETF_20)
    if key == "US_TECH_SP500":
        return list(US_TECH_SP500_50)

    out: List[Tuple[str, str]] = []
    seen = set()
    for raw in tickers or []:
        rs = str(raw).strip()
        if not rs:
            continue
        base = rs.upper().split(".")[0]
        code = base.zfill(6) if re.fullmatch(r"\d{1,6}", base) else rs.upper()
        if code in seen:
            continue
        seen.add(code)
        out.append((code, names.get(code, code)))
    return out


def _load_screener_df(code: str, count: int = SCREENER_HISTORY_COUNT) -> pd.DataFrame:
    df_u, _ = fetch_ohlcv_unified(code, count=count, period="3y", force_refresh=False)
    if df_u is None or df_u.empty:
        return pd.DataFrame()
    return df_u.rename(columns={
        "Open": "open", "High": "high", "Low": "low", "Close": "close", "Volume": "volume",
    })[["open", "high", "low", "close", "volume"]]


def _clean_ohlcv(df: pd.DataFrame) -> pd.DataFrame:
    df = df.copy().sort_index()
    for col in ("open", "high", "low", "close", "volume"):
        if col not in df.columns and col.capitalize() in df.columns:
            df[col] = df[col.capitalize()]
        df[col] = pd.to_numeric(df[col], errors="coerce")
    df["volume"] = df["volume"].fillna(0.0)
    return df.dropna(subset=["open", "high", "low", "close"])


def _screener_indicators(df: pd.DataFrame) -> pd.DataFrame:
    d = df.copy()
    d["prev_close"] = d["close"].shift(1)
    d["prev_low"] = d["low"].shift(1)
    d["range"] = (d["high"] - d["low"]).clip(lower=0.0)
    d["prev_range"] = d["range"].shift(1)
    d["sma20"] = d["close"].rolling(20).mean()
    d["sma60"] = d["close"].rolling(60).mean()
    d["sma120"] = d["close"].rolling(120).mean()
    for n in (4, 5, 7):
        d[f"nr{n}"] = (d["prev_range"] <= d["prev_range"].rolling(n).min() + 1e-9) & d["prev_range"].notna()

    safe_range = d["range"].replace(0.0, np.nan)
    noise = (1.0 - (d["close"] - d["open"]).abs() / safe_range).fillna(0.5).clip(0.0, 1.0)
    d["dynamic_k"] = noise.rolling(20).mean().shift(1).clip(lower=0.35, upper=0.70).fillna(0.5)
    d["vb_target"] = d["open"] + d["prev_range"] * d["dynamic_k"]

    tr = pd.concat([d["high"] - d["low"], (d["high"] - d["prev_close"]).abs(),
                    (d["low"] - d["prev_close"]).abs()], axis=1).max(axis=1)
    d["atr14"] = tr.rolling(14).mean()
    d["prev_atr14"] = d["atr14"].shift(1)

    hh10, ll10 = d["high"].rolling(10).max(), d["low"].rolling(10).min()
    d["wr10"] = (hh10 - d["close"]) / (hh10 - ll10).replace(0.0, np.nan) * -100.0
    d["prev_wr10"] = d["wr10"].shift(1)
    hh14, ll14 = d["high"].rolling(14).max(), d["low"].rolling(14).min()
    d["wr14"] = (hh14 - d["close"]) / (hh14 - ll14).replace(0.0, np.nan) * -100.0

    hc22 = d["close"].rolling(22).max().replace(0.0, np.nan)
    d["wvf"] = (hc22 - d["low"]) / hc22 * 100.0
    upper = d["wvf"].rolling(20).mean() + 2.0 * d["wvf"].rolling(20).std(ddof=0).fillna(0.0)
    d["fear_spike"] = (d["wvf"] >= upper) | (d["wvf"] >= d["wvf"].rolling(50).max() * 0.85)

    direction = np.sign(d["close"].diff().fillna(0.0))
    d["obv"] = (direction * d["volume"]).cumsum()
    d["obv_sma20"] = d["obv"].rolling(20).mean()
    return d


def _seasonality_for_month(close: pd.Series, month: int, min_samples: int = 2) -> Dict[str, Any]:
    try:
        monthly = close.resample("ME").last().dropna()
    except ValueError:
        monthly = close.resample("M").last().dropna()
    rets = monthly.pct_change().dropna() * 100.0
    last_idx = close.index[-1]
    rets = rets[~((rets.index.year == last_idx.year) & (rets.index.month == last_idx.month))]
    same = rets[rets.index.month == month]
    if len(same) < min_samples:
        return {"samples": int(len(same)), "avg_pct": None, "win_rate_pct": None, "ok": False}
    avg = float(same.mean())
    win = float((same > 0).mean() * 100.0)
    return {"samples": int(len(same)), "avg_pct": round(avg, 2), "win_rate_pct": round(win, 1), "ok": bool(avg > 0)}


def evaluate_screener_ticker(
    df: pd.DataFrame,
    bench_df: pd.DataFrame,
    code: str,
    name: str,
    seed_money: float = 10_000_000.0,
    risk_pct: float = 1.5,
    market: Optional[str] = None,
) -> Dict[str, Any]:
    d = _screener_indicators(_clean_ohlcv(df))
    b = _screener_indicators(_clean_ohlcv(bench_df))
    if len(d) < MIN_ROWS_FOR_SCREEN or len(b) < 61:
        raise ValueError(f"데이터 부족 ({len(d)}거래일, 최소 {MIN_ROWS_FOR_SCREEN}일 필요)")

    mk = market or ("KR" if re.fullmatch(r"\d{6}", str(code).split(".")[0]) else "US")
    currency = "USD" if mk == "US" else "KRW"
    px_fmt = (lambda v: f"${v:,.2f}") if mk == "US" else (lambda v: f"{v:,.0f}원")

    last, prev = d.iloc[-1], d.iloc[-2]
    if float(last["volume"]) <= 0 and float(prev["volume"]) <= 0:
        raise ValueError("거래정지 의심 (최근 2거래일 거래량 0)")
    for col in ("sma20", "sma120", "prev_atr14", "prev_range", "vb_target"):
        if pd.isna(last[col]):
            raise ValueError(f"지표 계산 불가 ({col})")

    # ① 방향성: Prev_Close > SMA(20) & SMA(120) 상승 추세 정렬
    prev_close = float(last["prev_close"])
    prev_sma20 = float(prev["sma20"])
    sma120_now = float(last["sma120"])
    sma120_prev5 = float(d["sma120"].iloc[-6]) if len(d) >= 126 and pd.notna(d["sma120"].iloc[-6]) else sma120_now
    sma120_rising = bool(sma120_now >= sma120_prev5 and prev_close > float(prev["sma120"]))
    c1 = bool(prev_close > prev_sma20 and sma120_rising)
    c1_note = f"전일종가 {px_fmt(prev_close)} vs SMA20 {px_fmt(prev_sma20)} / SMA120 {'상승 정렬' if sma120_rising else '하락·이탈'}"

    # ② 큰손/상대강도: 벤치마크(KR: KODEX 200, US: SPY) 대비 20일 RS 우위 + 거래량 수반
    b_last = b.iloc[-1]
    ret20 = float(last["close"] / d["close"].iloc[-21] - 1.0) * 100.0
    bench_ret20 = float(b_last["close"] / b["close"].iloc[-21] - 1.0) * 100.0
    rs_ok = bool(ret20 > bench_ret20)
    vol5, vol20 = float(d["volume"].iloc[-5:].mean()), float(d["volume"].iloc[-20:].mean())
    vol_ratio = vol5 / vol20 if vol20 > 0 else 0.0
    obv_ok = bool(pd.notna(last["obv_sma20"]) and last["obv"] > last["obv_sma20"])
    vol_ok = bool(vol_ratio >= 1.15 or obv_ok)
    c2 = bool(rs_ok and vol_ok)
    bench_lbl = "SPY" if mk == "US" else "KODEX 200"
    c2_note = f"20일 {ret20:+.1f}% vs {bench_lbl} {bench_ret20:+.1f}% (RS {'우위' if rs_ok else '열위'}) / 거래량 {vol_ratio:.2f}배, OBV {'상단' if obv_ok else '하단'}"

    # ③ 계절성·사이클: 해당 월 과거 평균 수익률(+) 또는 WVF 공포 극단 후 진정
    season = _seasonality_for_month(d["close"], int(d.index[-1].month))
    fear_recent = bool(d["fear_spike"].iloc[-8:-1].any())
    wvf_calm = bool(pd.notna(last["wvf"]) and pd.notna(prev["wvf"]) and last["wvf"] < prev["wvf"])
    wvf_calming = bool(fear_recent and wvf_calm)
    c3 = bool(season["ok"] or wvf_calming)
    s_txt = (f"{d.index[-1].month}월 평균 {season['avg_pct']:+.1f}% (표본 {season['samples']}년)"
             if season["avg_pct"] is not None else f"{d.index[-1].month}월 계절성 표본 부족")
    c3_note = f"{s_txt} / WVF {'공포 후 진정' if wvf_calming else '일반'}"

    # ④ 가격·변동성 트리거: NR4~7 수축 돌파, Oops! 반전, %R(-80) 과매도 탈출
    nr_hit = bool(last["nr4"] or last["nr5"] or last["nr7"])
    nr_label = "NR7" if last["nr7"] else ("NR5" if last["nr5"] else ("NR4" if last["nr4"] else ""))
    prev_wr10 = _safe_float(last["prev_wr10"])
    oops_fired = bool(prev_wr10 is not None and prev_wr10 <= -75.0 and last["open"] < last["prev_low"] and last["high"] > last["prev_low"])
    oops_pending = bool(prev_wr10 is not None and prev_wr10 <= -75.0 and not oops_fired)
    wr_now, wr_prev = _safe_float(last["wr14"]), _safe_float(prev["wr14"])
    wr_exit = bool(wr_now is not None and wr_prev is not None and wr_prev <= -80.0 and wr_now > -80.0)
    c4 = bool(nr_hit or oops_fired or oops_pending or wr_exit)
    setups = [s for s, ok in ((nr_label, nr_hit), ("Oops! 발생", oops_fired), ("Oops! 대기", oops_pending), ("%R(-80) 탈출", wr_exit)) if ok]
    c4_note = (f"셋업: {', '.join(setups)}" if setups else "NR4~7·Oops!·%R 탈출 없음") + f" / %R14 {wr_now if wr_now is None else round(wr_now, 1)}"

    conds = {
        "c1_trend": {"ok": c1, "note": c1_note},
        "c2_flow": {"ok": c2, "note": c2_note},
        "c3_season": {"ok": c3, "note": c3_note},
        "c4_trigger": {"ok": c4, "note": c4_note},
    }
    score = sum(1 for v in conds.values() if v["ok"])

    # 반대 근거 (주의 요인)
    counter_reasons: List[str] = []
    if not c1:
        counter_reasons.append("추세 미정렬 (SMA20 하회 또는 SMA120 둔화)")
    if not rs_ok:
        counter_reasons.append(f"{bench_lbl} 대비 20일 상대강도 열위 ({ret20 - bench_ret20:+.1f}%p)")
    if not vol_ok:
        counter_reasons.append(f"거래량 수급 약화 ({vol_ratio:.2f}배)")
    if not c3:
        counter_reasons.append(f"{d.index[-1].month}월 계절성 약세/표본 부족")
    if not c4:
        counter_reasons.append("단기 가격·변동성 트리거 미발생")
    if wr_now is not None and wr_now >= -20.0:
        counter_reasons.append(f"단기 과매수 구간 (%R14: {wr_now:.1f})")

    use_oops = oops_fired or oops_pending
    entry = float(last["prev_low"]) if use_oops else float(last["vb_target"])
    atr = float(last["prev_atr14"])
    stop = max(0.0, entry - atr * 1.5)
    risk_per_share = entry - stop
    qty = 0
    if risk_per_share > 0 and entry > 0:
        qty_risk = math.floor(seed_money * (risk_pct / 100.0) / risk_per_share)
        qty = int(max(0, min(qty_risk, math.floor(seed_money / entry))))

    return {
        "code": code,
        "name": name,
        "market": mk,
        "currency": currency,
        "cost_pct": get_default_cost_pct(code, name, mk),
        "current_price": round(float(last["close"]), 2),
        "daily_change_pct": round((float(last["close"]) / prev_close - 1.0) * 100.0, 2) if prev_close > 0 else 0.0,
        "as_of": d.index[-1].strftime("%Y-%m-%d"),
        "alignment_score": score,
        "verdict": "PASS" if score >= 3 else "WAIT",
        "conditions": conds,
        "counter_reasons": counter_reasons,
        "entry_trigger": round(entry, 2),
        "entry_type": "Oops! 기준가(전일 저가)" if use_oops else f"변동성 돌파(K={float(last['dynamic_k']):.2f})",
        "stop_loss": round(stop, 2),
        "stop_loss_basis": "진입가 − ATR(14)×1.5",
        "recommended_qty": qty,
        "recommended_amount": round(qty * entry, 2 if mk == "US" else 0),
        "max_loss_amount": round(qty * risk_per_share, 2 if mk == "US" else 0),
        "rs_excess_pct": round(ret20 - bench_ret20, 2),
    }


def run_conditional_screener(
    universe: str = "KR_ETF",
    tickers: Optional[List[str]] = None,
    seed_money: float = 10_000_000.0,
    risk_pct: float = 1.5,
    min_score: int = 3,
    force_refresh: bool = False,
    max_workers: int = 8,
    loader=None,
) -> Dict[str, Any]:
    """5대 시장 유니버스 병렬 스크리닝 + 시장별 당일 캐시(재조회 <1초)."""
    uni_key = _normalize_universe_key(universe)
    is_us_uni = uni_key in ("US_INDEX_ETF", "US_TECH_SP500")
    seed_default = 10_000.0 if is_us_uni else 10_000_000.0
    seed_money = max(100.0, float(_safe_float(seed_money, seed_default) or seed_default))
    risk_pct = max(0.1, min(10.0, float(_safe_float(risk_pct, 1.5) or 1.5)))
    ms = _safe_float(min_score, 3.0)
    min_score = max(0, min(4, int(3 if ms is None else ms)))

    # 시장별 당일 캐시 조회 (custom watchlist, custom loader, force_refresh 제외)
    today_str = _dt.date.today().isoformat()
    cache_path = _today_cache_dir() / f"lw_screener_{uni_key}_{today_str}.json"
    all_results: Optional[List[Dict[str, Any]]] = None
    skipped: List[Dict[str, str]] = []
    universe_list = resolve_screener_universe(uni_key, tickers)

    if not universe_list:
        return _sanitize_json({"status": "error", "message": "스캔할 종목이 없습니다. 유니버스 또는 관심 종목을 확인해 주세요."})

    if loader is None and uni_key != "WATCHLIST" and not force_refresh and cache_path.exists():
        try:
            with cache_path.open("r", encoding="utf-8") as f:
                cached_obj = json.load(f)
            if isinstance(cached_obj, dict) and isinstance(cached_obj.get("results"), list):
                all_results = cached_obj["results"]
                skipped = cached_obj.get("skipped") or []
                from_cache = True
            else:
                from_cache = False
        except Exception:
            from_cache = False
    else:
        from_cache = False

    if all_results is None:
        loader = loader or _load_screener_df
        bench_kr_df = pd.DataFrame()
        bench_us_df = pd.DataFrame()
        need_kr = any(re.fullmatch(r"\d{6}", str(c).split(".")[0]) for c, _ in universe_list)
        need_us = any(not re.fullmatch(r"\d{6}", str(c).split(".")[0]) for c, _ in universe_list)
        if need_kr:
            try:
                bench_kr_df = loader(BENCHMARK_KR)
            except Exception:
                bench_kr_df = pd.DataFrame()
        if need_us:
            try:
                bench_us_df = loader(BENCHMARK_US)
            except Exception:
                bench_us_df = pd.DataFrame()

        if need_kr and bench_kr_df.empty and not need_us:
            return _sanitize_json({"status": "error", "message": f"시장 지수({BENCHMARK_KR} KODEX 200) 데이터를 불러오지 못했습니다."})
        if need_us and bench_us_df.empty and not need_kr:
            return _sanitize_json({"status": "error", "message": f"미국 시장 지수({BENCHMARK_US} SPY) 데이터를 불러오지 못했습니다."})

        all_results = []
        skipped = []

        def _one(code: str, name: str) -> Dict[str, Any]:
            is_kr = bool(re.fullmatch(r"\d{6}", str(code).split(".")[0]))
            bdf = bench_kr_df if is_kr else bench_us_df
            if bdf is None or bdf.empty:
                raise ValueError("벤치마크 지수 데이터 없음")
            df = loader(code)
            if df is None or df.empty:
                raise ValueError("일봉 데이터 없음")
            return evaluate_screener_ticker(df, bdf, code, name, seed_money, risk_pct, market="KR" if is_kr else "US")

        with ThreadPoolExecutor(max_workers=max(1, min(max_workers, 8))) as pool:
            futures = {pool.submit(_one, c, n): (c, n) for c, n in universe_list}
            for fut in as_completed(futures):
                code, name = futures[fut]
                try:
                    all_results.append(fut.result())
                except Exception as e:
                    skipped.append({"code": code, "name": name, "reason": str(e)[:120]})

        all_results.sort(key=lambda r: (-r["alignment_score"], -(r.get("rs_excess_pct") or 0.0)))
        if uni_key != "WATCHLIST" and all_results:
            try:
                with cache_path.open("w", encoding="utf-8") as f:
                    json.dump({"results": all_results, "skipped": skipped}, f, ensure_ascii=False)
            except Exception:
                pass

    passed = [r for r in all_results if r["alignment_score"] >= 3]
    shown = [r for r in all_results if r["alignment_score"] >= min_score]
    return _sanitize_json({
        "status": "success",
        "cached": from_cache,
        "params": {
            "universe": uni_key,
            "market": "US" if is_us_uni else "KR",
            "currency": "USD" if is_us_uni else "KRW",
            "seed_money": seed_money,
            "risk_pct": risk_pct,
            "min_score": min_score,
        },
        "summary": {
            "universe_size": len(universe_list),
            "scanned": len(all_results),
            "passed": len(passed),
            "shown": len(shown),
            "skipped": len(skipped),
        },
        "results": shown,
        "skipped": sorted(skipped, key=lambda s: s["code"]),
    })
