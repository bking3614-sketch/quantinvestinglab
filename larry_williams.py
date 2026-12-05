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


def _load_ohlcv_df(ticker_query: str, count: int = 950, force_refresh: bool = False) -> Tuple[pd.DataFrame, Dict[str, Any]]:
    """
    기존 naver_stock.py / cache.py를 재사용해 일봉 OHLCV DataFrame(['open','high','low','close','volume']) 반환
    """
    preset_map = {
        "069500": {"ticker": "069500.KS", "name": "KODEX 200", "market": "KR"},
        "122630": {"ticker": "122630.KS", "name": "KODEX 레버리지", "market": "KR"},
        "252670": {"ticker": "252670.KS", "name": "KODEX 200선물인버스2X", "market": "KR"},
        "233740": {"ticker": "233740.KS", "name": "KODEX 코스닥150레버리지", "market": "KR"},
        "005930": {"ticker": "005930.KS", "name": "삼성전자", "market": "KR"},
        "000660": {"ticker": "000660.KS", "name": "SK하이닉스", "market": "KR"},
    }
    raw_q = str(ticker_query or "069500").strip()
    digits = re.sub(r"\D", "", raw_q.split(".")[0])
    if digits and len(digits) == 6 and digits in preset_map:
        resolved = dict(preset_map[digits])
    else:
        try:
            resolved = resolve_universal_ticker(raw_q, preset_map=preset_map)
        except Exception:
            resolved = {"ticker": raw_q.upper(), "name": raw_q.upper(), "market": "KR" if digits else "US"}

    full_ticker = str(resolved.get("ticker") or raw_q).upper()
    market = str(resolved.get("market") or ("KR" if full_ticker.endswith((".KS", ".KQ")) else "US"))
    stock_name = str(resolved.get("name") or full_ticker)

    code6 = re.sub(r"\D", "", full_ticker.split(".")[0])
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
                    "open": float(r["open"]),
                    "high": float(r["high"]),
                    "low": float(r["low"]),
                    "close": float(r["close"]),
                    "volume": float(r["volume"]),
                })
            return {"records": records}

        cached = load_or_fetch_stock(cache_key, _fetcher, force_refresh=force_refresh)
        recs = cached.get("records") if isinstance(cached, dict) else None
        if recs:
            df = pd.DataFrame(recs)
            df["date"] = pd.to_datetime(df["date"])
            df = df.set_index("date").sort_index()
            return df[["open", "high", "low", "close", "volume"]], {
                "ticker": full_ticker,
                "code": code6,
                "name": stock_name,
                "market": market,
            }

    # 해외 종목 또는 네이버 실패 시 yfinance 폴백
    if yf is not None:
        try:
            hist = yf.Ticker(full_ticker).history(period="5y", interval="1d", auto_adjust=True)
            if hist is not None and not hist.empty:
                df = pd.DataFrame({
                    "open": hist["Open"].astype(float),
                    "high": hist["High"].astype(float),
                    "low": hist["Low"].astype(float),
                    "close": hist["Close"].astype(float),
                    "volume": hist["Volume"].astype(float),
                }).dropna()
                df.index = pd.to_datetime(df.index).tz_localize(None)
                df = df.sort_index()
                return df, {
                    "ticker": full_ticker,
                    "code": code6 if len(code6) == 6 else full_ticker,
                    "name": stock_name,
                    "market": market,
                }
        except Exception:
            pass

    return pd.DataFrame(), {
        "ticker": full_ticker,
        "code": code6 if len(code6) == 6 else full_ticker,
        "name": stock_name,
        "market": market,
    }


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
    fee_pct: float = 0.12,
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
    fee_rate = max(0.0, min(2.0, float(_safe_float(fee_pct, 0.12) or 0.12))) / 100.0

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
