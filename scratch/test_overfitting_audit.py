# -*- coding: utf-8 -*-
"""
scratch/test_overfitting_audit.py - Custom Quant Overfitting & Bias Audit Suite

Verifies all Look-ahead Bias, Transaction Cost, IS/OOS 70:30 Validation,
Overfitting Risk Score (0~100), Parameter Stability (±15%), Flask API Contract,
and Frontend Integration Cross-Checks using REAL cached market data from
`quant_cache/` deterministically offline.
"""

import glob
import json
import math
import os
import re
import sys
import traceback
from typing import Dict, List, Tuple

import numpy as np
import pandas as pd

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

QUANT_CACHE_DIR = os.path.join(BASE_DIR, "quant_cache")

import custom_quant as cq  # noqa: E402
import app as flask_app_mod  # noqa: E402


# ==============================================================================
# Helpers: Ground-Truth Real Cache Loader & Assertions
# ==============================================================================

def assert_true(cond: bool, msg: str) -> None:
    if not cond:
        raise AssertionError(msg)


def load_real_us_cached_ohlcv(
    tickers: List[str],
    start_date: str = "2024-01-02",
    end_date: str = "2026-12-18",
) -> Tuple[pd.DataFrame, pd.DataFrame]:
    """Independently load ground-truth Open/Close DataFrames from quant_cache/lw_unified_*.json."""
    open_cols: Dict[str, pd.Series] = {}
    close_cols: Dict[str, pd.Series] = {}
    for sym in tickers:
        matches = sorted(glob.glob(os.path.join(QUANT_CACHE_DIR, f"lw_unified_{sym}_*.json")))
        assert_true(len(matches) > 0, f"Missing real US cache file for {sym} in {QUANT_CACHE_DIR}")
        with open(matches[-1], "r", encoding="utf-8") as f:
            payload = json.load(f)
        recs = payload.get("records", [])
        assert_true(len(recs) > 200, f"Too few cached records for {sym}: {len(recs)}")
        idx = pd.to_datetime([r["date"] for r in recs])
        o_s = pd.Series([float(r["Open"]) for r in recs], index=idx, dtype=float)
        c_s = pd.Series([float(r["Close"]) for r in recs], index=idx, dtype=float)
        o_s = o_s[~o_s.index.duplicated(keep="last")].sort_index()
        c_s = c_s[~c_s.index.duplicated(keep="last")].sort_index()
        o_s = o_s.loc[(o_s.index >= pd.to_datetime(start_date)) & (o_s.index <= pd.to_datetime(end_date))]
        c_s = c_s.loc[(c_s.index >= pd.to_datetime(start_date)) & (c_s.index <= pd.to_datetime(end_date))]
        open_cols[sym] = o_s
        close_cols[sym] = c_s

    close_df = pd.DataFrame(close_cols).sort_index().ffill().dropna(how="all")
    open_df = pd.DataFrame(open_cols).reindex(close_df.index).where(lambda df: df > 0).fillna(close_df)
    return open_df, close_df


def load_real_kr_cached_ohlcv(
    codes: List[str],
    start_date: str = "2024-01-02",
    end_date: str = "2026-11-27",
) -> Tuple[pd.DataFrame, pd.DataFrame]:
    """Independently load ground-truth KR Open/Close DataFrames from quant_cache/<code_YYYY-MM-DD>.json."""
    open_cols: Dict[str, pd.Series] = {}
    close_cols: Dict[str, pd.Series] = {}
    for code_raw in codes:
        code6 = re.sub(r"\.(KS|KQ)$", "", code_raw)
        matches = sorted(glob.glob(os.path.join(QUANT_CACHE_DIR, f"{code6}_*.json")))
        assert_true(len(matches) > 0, f"Missing real KR cache file for {code_raw} in {QUANT_CACHE_DIR}")
        with open(matches[-1], "r", encoding="utf-8") as f:
            payload = json.load(f)
        recs = payload.get("daily_chart", [])
        assert_true(len(recs) > 200, f"Too few cached KR records for {code_raw}: {len(recs)}")
        idx = pd.to_datetime([str(r["날짜"]) for r in recs], format="%Y%m%d")
        o_s = pd.Series([float(r["시가"]) for r in recs], index=idx, dtype=float)
        c_s = pd.Series([float(r["종가"]) for r in recs], index=idx, dtype=float)
        o_s = o_s[~o_s.index.duplicated(keep="last")].sort_index()
        c_s = c_s[~c_s.index.duplicated(keep="last")].sort_index()
        o_s = o_s.loc[(o_s.index >= pd.to_datetime(start_date)) & (o_s.index <= pd.to_datetime(end_date))]
        c_s = c_s.loc[(c_s.index >= pd.to_datetime(start_date)) & (c_s.index <= pd.to_datetime(end_date))]
        open_cols[code_raw] = o_s
        close_cols[code_raw] = c_s

    close_df = pd.DataFrame(close_cols).sort_index().ffill().dropna(how="all")
    open_df = pd.DataFrame(open_cols).reindex(close_df.index).where(lambda df: df > 0).fillna(close_df)
    return open_df, close_df


def assert_validation_contract(res: dict, label: str = "backtest") -> None:
    """Strictly validate the agreed API response contract (`validation`, `execution_config`, legacy fields)."""
    assert_true(isinstance(res, dict), f"[{label}] response must be a dict")
    assert_true(res.get("status") == "success", f"[{label}] expected status='success', got {res.get('status')}: {res.get('message')}")

    # Backward-compatible top-level keys
    for key in ("metrics", "portfolio_curve", "cumulative_returns", "overfitting_analysis", "execution_config", "validation"):
        assert_true(key in res, f"[{label}] missing required top-level key '{key}'")

    # execution_config schema
    ec = res["execution_config"]
    for k in ("next_open_execution", "fee_bps", "slippage_bps", "total_one_way_bps", "lookback_days", "stop_loss_pct"):
        assert_true(k in ec, f"[{label}] execution_config missing '{k}'")
    assert_true(isinstance(ec["next_open_execution"], bool), f"[{label}] next_open_execution must be bool")
    assert_true(
        math.isclose(ec["total_one_way_bps"], ec["fee_bps"] + ec["slippage_bps"], rel_tol=1e-6, abs_tol=1e-4),
        f"[{label}] total_one_way_bps mismatch: {ec}",
    )

    # validation schema
    val = res["validation"]
    expected_val_keys = {
        "is_oos_split_date",
        "in_sample",
        "out_of_sample",
        "overfitting_score",
        "risk_level",
        "warnings",
        "param_stability",
    }
    assert_true(
        expected_val_keys.issubset(set(val.keys())),
        f"[{label}] validation missing keys: {expected_val_keys - set(val.keys())}",
    )

    split_date = val["is_oos_split_date"]
    assert_true(
        isinstance(split_date, str) and bool(re.match(r"^\d{4}-\d{2}-\d{2}$", split_date)),
        f"[{label}] invalid is_oos_split_date: {split_date!r}",
    )
    # Synced with legacy overfitting_analysis.split_date
    assert_true(
        res["overfitting_analysis"].get("split_date") == split_date,
        f"[{label}] overfitting_analysis.split_date ({res['overfitting_analysis'].get('split_date')}) != validation.is_oos_split_date ({split_date})",
    )
    # Split date must appear in portfolio_curve so chart split line aligns cleanly
    curve_dates = {pt["date"] for pt in res["portfolio_curve"]}
    assert_true(
        split_date in curve_dates,
        f"[{label}] is_oos_split_date ({split_date}) missing from portfolio_curve dates",
    )

    # Segment stats (in_sample & out_of_sample)
    seg_fields = ("cagr", "mdd", "sharpe", "win_rate", "trades")
    for seg_name in ("in_sample", "out_of_sample"):
        seg = val[seg_name]
        assert_true(isinstance(seg, dict), f"[{label}] validation.{seg_name} must be dict")
        assert_true(set(seg.keys()) == set(seg_fields), f"[{label}] validation.{seg_name} exact keys mismatch: {set(seg.keys())}")
        for f_key in ("cagr", "mdd", "sharpe", "win_rate"):
            v = seg[f_key]
            assert_true(isinstance(v, (int, float)) and math.isfinite(v), f"[{label}] {seg_name}.{f_key} invalid: {v!r}")
        assert_true(seg["mdd"] >= 0.0, f"[{label}] {seg_name}.mdd should be >= 0 (magnitude %), got {seg['mdd']}")
        assert_true(0.0 <= seg["win_rate"] <= 100.0, f"[{label}] {seg_name}.win_rate out of [0,100]: {seg['win_rate']}")
        assert_true(
            isinstance(seg["trades"], int) and not isinstance(seg["trades"], bool) and seg["trades"] >= 0,
            f"[{label}] {seg_name}.trades must be non-negative int, got {seg['trades']!r}",
        )

    # Total trades consistency
    if "total_trades" in res["metrics"]:
        assert_true(
            val["in_sample"]["trades"] + val["out_of_sample"]["trades"] == res["metrics"]["total_trades"],
            f"[{label}] IS+OOS trades ({val['in_sample']['trades']}+{val['out_of_sample']['trades']}) != metrics.total_trades ({res['metrics']['total_trades']})",
        )

    # overfitting_score & risk_level consistency
    score = val["overfitting_score"]
    assert_true(isinstance(score, (int, float)) and not isinstance(score, bool), f"[{label}] overfitting_score type invalid: {score!r}")
    assert_true(0 <= score <= 100, f"[{label}] overfitting_score out of [0,100]: {score}")

    rl = val["risk_level"]
    assert_true(rl in ("LOW", "MEDIUM", "HIGH"), f"[{label}] invalid risk_level: {rl!r}")
    expected_rl = "HIGH" if score >= 55 else ("MEDIUM" if score >= 30 else "LOW")
    assert_true(rl == expected_rl, f"[{label}] risk_level={rl} inconsistent with overfitting_score={score} (expected {expected_rl})")

    # warnings
    warnings = val["warnings"]
    assert_true(isinstance(warnings, list), f"[{label}] warnings must be list")
    for w in warnings:
        assert_true(isinstance(w, str) and len(w.strip()) > 0, f"[{label}] invalid warning item: {w!r}")

    # param_stability
    ps = val["param_stability"]
    assert_true(isinstance(ps, list) and len(ps) >= 1, f"[{label}] param_stability must be non-empty list")
    for item in ps:
        assert_true(isinstance(item, dict), f"[{label}] param_stability item must be dict: {item!r}")
        assert_true(set(item.keys()) == {"label", "cagr", "sharpe"}, f"[{label}] param_stability item exact keys mismatch: {set(item.keys())}")
        assert_true(isinstance(item["label"], str) and len(item["label"]) > 0, f"[{label}] invalid param_stability.label: {item!r}")
        assert_true(isinstance(item["cagr"], (int, float)) and math.isfinite(item["cagr"]), f"[{label}] invalid param_stability.cagr: {item!r}")
        assert_true(isinstance(item["sharpe"], (int, float)) and math.isfinite(item["sharpe"]), f"[{label}] invalid param_stability.sharpe: {item!r}")


# ==============================================================================
# Test 0: Contract Validation (Direct execute_backtest + Flask test_client POST)
# ==============================================================================

def test_0_contract_validation() -> None:
    print("\n=== Test 0: Contract Validation (Direct + Flask POST /api/custom_quant/backtest) ===")
    us_tickers = ["AAPL", "MSFT", "NVDA", "AMZN", "GOOGL", "META", "AMD", "AVGO", "COST", "JPM"]
    kr_tickers = ["005930.KS", "000660.KS"]

    # Pre-warm offline guard so cached local OHLCV runs deterministically and quickly in sandbox
    cq._mark_yf_offline(300.0)

    # 1) Direct execute_backtest on real cached US data
    res_us_direct = cq.execute_backtest(
        country="US",
        tickers=us_tickers,
        benchmark="SPY",
        start_date="2024-01-02",
        end_date="2026-12-18",
        initial_capital=10_000_000,
        rebalance_period="1M",
        top_n=5,
    )
    assert_validation_contract(res_us_direct, "Direct US cached")
    # Default parameters check
    assert_true(res_us_direct["execution_config"]["next_open_execution"] is True, "Default next_open_execution must be True")
    assert_true(res_us_direct["execution_config"]["fee_bps"] == 10.0, "Default fee_bps must be 10.0")
    assert_true(res_us_direct["execution_config"]["slippage_bps"] == 5.0, "Default slippage_bps must be 5.0")

    # Verify 70:30 split date math against real US cached dates
    _, us_close = load_real_us_cached_ohlcv(us_tickers + ["SPY"], "2024-01-02", "2026-12-18")
    expected_split_idx = int(len(us_close.index) * 0.7)
    expected_split_date = us_close.index[expected_split_idx].strftime("%Y-%m-%d")
    assert_true(
        res_us_direct["validation"]["is_oos_split_date"] == expected_split_date,
        f"Expected 70:30 split date {expected_split_date}, got {res_us_direct['validation']['is_oos_split_date']}",
    )
    print(
        f"  [PASS] Direct US cached: split={expected_split_date}, "
        f"IS(cagr={res_us_direct['validation']['in_sample']['cagr']}%, trades={res_us_direct['validation']['in_sample']['trades']}), "
        f"OOS(cagr={res_us_direct['validation']['out_of_sample']['cagr']}%, trades={res_us_direct['validation']['out_of_sample']['trades']}), "
        f"score={res_us_direct['validation']['overfitting_score']} ({res_us_direct['validation']['risk_level']})"
    )

    # 2) Direct execute_backtest on real cached KR data (005930.KS, 000660.KS)
    res_kr_direct = cq.execute_backtest(
        country="KR",
        tickers=kr_tickers,
        benchmark="AUTO",
        start_date="2024-01-02",
        end_date="2026-11-27",
        initial_capital=10_000_000,
        rebalance_period="1M",
        top_n=1,
    )
    assert_validation_contract(res_kr_direct, "Direct KR cached")
    print(
        f"  [PASS] Direct KR cached (005930/000660): split={res_kr_direct['validation']['is_oos_split_date']}, "
        f"trades={res_kr_direct['metrics']['total_trades']}, "
        f"score={res_kr_direct['validation']['overfitting_score']} ({res_kr_direct['validation']['risk_level']})"
    )

    # 3) Flask app.test_client() POST /api/custom_quant/backtest (default options + explicit options)
    client = flask_app_mod.app.test_client()

    r_default = client.post(
        "/api/custom_quant/backtest",
        json={
            "country": "US",
            "tickers": us_tickers,
            "benchmark": "SPY",
            "start_date": "2024-01-02",
            "end_date": "2026-12-18",
            "initial_capital": 10_000_000,
            "rebalance_period": "1M",
            "top_n": 5,
        },
    )
    assert_true(r_default.status_code == 200, f"Flask POST US default failed: {r_default.status_code} {r_default.get_data(as_text=True)}")
    d_default = r_default.get_json()
    assert_validation_contract(d_default, "Flask POST US default")
    assert_true(d_default["execution_config"]["next_open_execution"] is True, "Flask default next_open_execution must be True")
    assert_true(d_default["execution_config"]["fee_bps"] == 10.0, "Flask default fee_bps must be 10.0")
    assert_true(d_default["execution_config"]["slippage_bps"] == 5.0, "Flask default slippage_bps must be 5.0")

    # Explicit zero-cost & next_open_execution=False via Flask POST (ensures 0 is not treated as falsy default!)
    r_zero = client.post(
        "/api/custom_quant/backtest",
        json={
            "country": "KR",
            "tickers": kr_tickers,
            "start_date": "2024-01-02",
            "end_date": "2026-11-27",
            "initial_capital": 10_000_000,
            "rebalance_period": "1M",
            "top_n": 1,
            "fee_bps": 0,
            "slippage_bps": 0,
            "next_open_execution": False,
        },
    )
    assert_true(r_zero.status_code == 200, f"Flask POST KR zero-cost failed: {r_zero.status_code}")
    d_zero = r_zero.get_json()
    assert_validation_contract(d_zero, "Flask POST KR zero-cost")
    assert_true(d_zero["execution_config"]["fee_bps"] == 0.0, f"fee_bps=0 was coerced to {d_zero['execution_config']['fee_bps']}")
    assert_true(d_zero["execution_config"]["slippage_bps"] == 0.0, f"slippage_bps=0 was coerced to {d_zero['execution_config']['slippage_bps']}")
    assert_true(d_zero["execution_config"]["next_open_execution"] is False, "next_open_execution=False was not respected")
    print("  [PASS] Flask test_client() POST US (defaults) & KR (explicit 0 bps + next_open=False) verified")


# ==============================================================================
# Test 1: Look-ahead Bias Check (Open[t+1] vs Close[t], Gap Inflation, Future Invariance, Stop-Loss Delay)
# ==============================================================================

def test_1_lookahead_bias_check() -> None:
    print("\n=== Test 1: Look-ahead Bias Check ===")
    cq._mark_yf_offline(300.0)

    # --- 1A. Real cached US & KR exact Open[t+1] vs Close[t] fill verification ---
    us_tickers = ["AAPL", "MSFT", "NVDA", "AMZN", "GOOGL", "META", "AMD", "AVGO", "COST", "JPM"]
    us_open_gt, us_close_gt = load_real_us_cached_ohlcv(us_tickers, "2024-01-02", "2026-12-18")

    res_next = cq.execute_backtest(
        country="US",
        tickers=us_tickers,
        benchmark="SPY",
        start_date="2024-01-02",
        end_date="2026-12-18",
        initial_capital=10_000_000,
        rebalance_period="1M",
        top_n=4,
        fee_bps=10.0,
        slippage_bps=5.0,
        next_open_execution=True,
    )
    res_same = cq.execute_backtest(
        country="US",
        tickers=us_tickers,
        benchmark="SPY",
        start_date="2024-01-02",
        end_date="2026-12-18",
        initial_capital=10_000_000,
        rebalance_period="1M",
        top_n=4,
        fee_bps=10.0,
        slippage_bps=5.0,
        next_open_execution=False,
    )

    hist_next = res_next["rebalance_history"]
    hist_same = res_same["rebalance_history"]
    assert_true(len(hist_next) >= 20, f"Expected >=20 monthly US rebalances, got {len(hist_next)}")
    assert_true(len(hist_next) == len(hist_same), f"Rebalance count mismatch: next={len(hist_next)} vs same={len(hist_same)}")

    us_dates = us_close_gt.index
    date_to_pos = {dt.strftime("%Y-%m-%d"): idx for idx, dt in enumerate(us_dates)}
    one_way_r = 0.0015  # 10 + 5 bps

    gap_diff_count = 0
    for ev_n, ev_s in zip(hist_next, hist_same):
        sig_d = ev_n["signal_date"]
        exec_d = ev_n["execution_date"]
        assert_true(ev_n["execution_price_type"] == "next_open", f"Expected next_open, got {ev_n['execution_price_type']}")
        assert_true(ev_s["execution_price_type"] == "same_close", f"Expected same_close, got {ev_s['execution_price_type']}")
        assert_true(ev_s["signal_date"] == sig_d and ev_s["execution_date"] == sig_d, "same_close must execute on signal_date")

        sig_pos = date_to_pos[sig_d]
        expected_exec_d = us_dates[sig_pos + 1].strftime("%Y-%m-%d")
        assert_true(
            exec_d == expected_exec_d,
            f"next_open execution_date mismatch: signal={sig_d}, expected={expected_exec_d}, got={exec_d}",
        )

        # Verify every execution_price matches ground-truth Open[t+1] (and same_close matches Close[t])
        for t, px in ev_n["execution_prices"].items():
            gt_open_next = float(us_open_gt.loc[pd.to_datetime(exec_d), t])
            gt_close_sig = float(us_close_gt.loc[pd.to_datetime(sig_d), t])
            assert_true(
                abs(px - gt_open_next) <= 1e-3,
                f"next_open fill mismatch for {t} on {exec_d}: got {px}, expected Open[t+1]={gt_open_next}",
            )
            if abs(gt_open_next - gt_close_sig) > 1e-2:
                gap_diff_count += 1
            # Effective fill price must be raw*(1+r), raw*(1-r), or raw (if zero delta)
            eff_px = ev_n["effective_fill_prices"][t]
            valid_eff = (
                abs(eff_px - round(gt_open_next * (1.0 + one_way_r), 4)) <= 1e-3
                or abs(eff_px - round(gt_open_next * (1.0 - one_way_r), 4)) <= 1e-3
                or abs(eff_px - round(gt_open_next, 4)) <= 1e-3
            )
            assert_true(valid_eff, f"Unexpected effective_fill_price for {t}: eff={eff_px}, raw={gt_open_next}")

        for t, px in ev_s["execution_prices"].items():
            gt_close_sig = float(us_close_gt.loc[pd.to_datetime(sig_d), t])
            assert_true(
                abs(px - gt_close_sig) <= 1e-3,
                f"same_close fill mismatch for {t} on {sig_d}: got {px}, expected Close[t]={gt_close_sig}",
            )

    assert_true(gap_diff_count > 30, f"Expected substantial overnight Open[t+1] vs Close[t] differences, saw {gap_diff_count}")
    assert_true(
        res_next["metrics"]["final_equity"] != res_same["metrics"]["final_equity"],
        "Final equity should differ between next_open_execution=True and False on real cached OHLCV with overnight gaps",
    )
    print(
        f"  [PASS] 1A Real US cached Open[t+1] exact fill verified across {len(hist_next)} rebalances "
        f"({gap_diff_count} gap-distinct fills; next_open ret={res_next['metrics']['total_return']}% vs same_close ret={res_same['metrics']['total_return']}%)"
    )

    # Also verify exact Open[t+1] on real KR cached data (005930.KS, 000660.KS)
    kr_open_gt, kr_close_gt = load_real_kr_cached_ohlcv(["005930.KS", "000660.KS"], "2024-01-02", "2026-11-27")
    res_kr_next = cq.execute_backtest(
        country="KR",
        tickers=["005930.KS", "000660.KS"],
        start_date="2024-01-02",
        end_date="2026-11-27",
        rebalance_period="1M",
        top_n=1,
        next_open_execution=True,
    )
    kr_dates = kr_close_gt.index
    kr_pos = {dt.strftime("%Y-%m-%d"): idx for idx, dt in enumerate(kr_dates)}
    for ev in res_kr_next["rebalance_history"]:
        sig_d, exec_d = ev["signal_date"], ev["execution_date"]
        assert_true(exec_d == kr_dates[kr_pos[sig_d] + 1].strftime("%Y-%m-%d"), f"KR next_open date mismatch: {sig_d}->{exec_d}")
        for t, px in ev["execution_prices"].items():
            gt_o = float(kr_open_gt.loc[pd.to_datetime(exec_d), t])
            assert_true(abs(px - gt_o) <= 1e-2, f"KR {t} fill {px} != Open[t+1]={gt_o}")
    print(f"  [PASS] 1A Real KR cached (005930/000660) Open[t+1] exact fill verified across {len(res_kr_next['rebalance_history'])} rebalances")

    # --- 1B. Gap / Momentum Inflation Elimination Check (anchored on real KR cached prices) ---
    # Starting from real cached 005930.KS / 000660.KS OHLCV, add a realistic +6% overnight gap
    # on post-signal days for the momentum winner (leaving signal-day Close[t] intact, shifting
    # Open[t+1] and subsequent Close[t+1..end] upward). A look-ahead Close[t] strategy unfairly
    # captures those overnight jumps; next_open_execution=True enters at Open[t+1] and blocks inflation.
    gap_open = kr_open_gt.copy()
    gap_close = kr_close_gt.copy()
    rebal_dts = cq._build_rebalance_dates(gap_close.index, "1M")
    gap_events_injected = 0
    for dt in rebal_dts[1:]:  # after initial lookback
        pos = kr_pos[dt.strftime("%Y-%m-%d")]
        if pos < 25 or pos + 1 >= len(kr_dates):
            continue
        # Determine momentum winner at Close[pos] strictly from past prices
        m_a = gap_close["005930.KS"].iloc[pos] / gap_close["005930.KS"].iloc[max(0, pos - 60)] - 1.0
        m_b = gap_close["000660.KS"].iloc[pos] / gap_close["000660.KS"].iloc[max(0, pos - 60)] - 1.0
        winner = "005930.KS" if m_a >= m_b else "000660.KS"
        loser = "000660.KS" if winner == "005930.KS" else "005930.KS"
        # Inject overnight continuation jump at Open[pos+1] (only when winner changes or on momentum surge)
        # Winner gaps up +5% overnight from Close[pos] -> Open[pos+1], loser gaps down -2%
        win_factor = 1.05
        lose_factor = 0.98
        gap_open.iloc[pos + 1 :, gap_open.columns.get_loc(winner)] *= win_factor
        gap_close.iloc[pos + 1 :, gap_close.columns.get_loc(winner)] *= win_factor
        gap_open.iloc[pos + 1 :, gap_open.columns.get_loc(loser)] *= lose_factor
        gap_close.iloc[pos + 1 :, gap_close.columns.get_loc(loser)] *= lose_factor
        gap_events_injected += 1

    res_gap_true = cq.execute_backtest(
        country="KR",
        tickers=["005930.KS", "000660.KS"],
        start_date="2024-01-02",
        end_date="2026-11-27",
        rebalance_period="1M",
        top_n=1,
        fee_bps=10.0,
        slippage_bps=5.0,
        next_open_execution=True,
        price_data_override={"open": gap_open, "close": gap_close},
    )
    res_gap_false = cq.execute_backtest(
        country="KR",
        tickers=["005930.KS", "000660.KS"],
        start_date="2024-01-02",
        end_date="2026-11-27",
        rebalance_period="1M",
        top_n=1,
        fee_bps=10.0,
        slippage_bps=5.0,
        next_open_execution=False,
        price_data_override={"open": gap_open, "close": gap_close},
    )
    ret_true = res_gap_true["metrics"]["total_return"]
    ret_false = res_gap_false["metrics"]["total_return"]
    assert_true(
        ret_false > ret_true + 10.0,
        f"Expected same_close look-ahead gap inflation to disappear with next_open_execution=True "
        f"(got same_close={ret_false}% vs next_open={ret_true}% across {gap_events_injected} gap events)",
    )
    print(
        f"  [PASS] 1B Overnight gap inflation blocked: same_close={ret_false:.2f}% (inflated) "
        f"vs next_open={ret_true:.2f}% (clean Open[t+1] fills)"
    )

    # --- 1C. Strict Future-Perturbation Invariance (Zero Look-ahead Leakage in Signals) ---
    # Corrupt all prices strictly after midpoint signal date; past signals MUST remain 100% identical.
    cut_idx = len(us_dates) // 2
    cut_date_str = us_dates[cut_idx].strftime("%Y-%m-%d")
    corrupt_open = us_open_gt.copy()
    corrupt_close = us_close_gt.copy()
    for col_i, col in enumerate(corrupt_close.columns):
        mult = 5.0 if col_i % 2 == 0 else 0.15
        corrupt_open.iloc[cut_idx + 1 :, col_i] *= mult
        corrupt_close.iloc[cut_idx + 1 :, col_i] *= mult

    res_orig_inv = cq.execute_backtest(
        country="US",
        tickers=us_tickers,
        start_date="2024-01-02",
        end_date="2026-12-18",
        rebalance_period="1M",
        top_n=4,
        next_open_execution=True,
        price_data_override={"open": us_open_gt, "close": us_close_gt},
    )
    res_corr_inv = cq.execute_backtest(
        country="US",
        tickers=us_tickers,
        start_date="2024-01-02",
        end_date="2026-12-18",
        rebalance_period="1M",
        top_n=4,
        next_open_execution=True,
        price_data_override={"open": corrupt_open, "close": corrupt_close},
    )
    pre_orig = [(e["signal_date"], e["tickers"]) for e in res_orig_inv["rebalance_history"] if e["signal_date"] <= cut_date_str]
    pre_corr = [(e["signal_date"], e["tickers"]) for e in res_corr_inv["rebalance_history"] if e["signal_date"] <= cut_date_str]
    assert_true(len(pre_orig) >= 10, f"Expected >=10 pre-cutoff signals, got {len(pre_orig)}")
    assert_true(
        pre_orig == pre_corr,
        f"LOOK-AHEAD LEAKAGE DETECTED! Perturbing prices after {cut_date_str} altered earlier signals: {pre_orig} != {pre_corr}",
    )
    print(f"  [PASS] 1C Future-perturbation invariance verified across {len(pre_orig)} pre-cutoff signals (0 leakage)")

    # --- 1D. Stop-Loss Next-Open Execution Delay Check on Real Cached KR Data ---
    res_sl_next = cq.execute_backtest(
        country="KR",
        tickers=["005930.KS", "000660.KS"],
        start_date="2024-01-02",
        end_date="2026-11-27",
        rebalance_period="3M",
        top_n=2,
        stop_loss_pct=5.0,
        next_open_execution=True,
    )
    res_sl_same = cq.execute_backtest(
        country="KR",
        tickers=["005930.KS", "000660.KS"],
        start_date="2024-01-02",
        end_date="2026-11-27",
        rebalance_period="3M",
        top_n=2,
        stop_loss_pct=5.0,
        next_open_execution=False,
    )
    sl_events_next = [e for e in res_sl_next["rebalance_history"] if e.get("event_type") == "stop_loss"]
    sl_events_same = [e for e in res_sl_same["rebalance_history"] if e.get("event_type") == "stop_loss"]
    assert_true(len(sl_events_next) >= 1, "Expected >=1 stop_loss event on real KR cached data with stop_loss_pct=5.0")
    for ev in sl_events_next:
        sig_d, exec_d = ev["signal_date"], ev["execution_date"]
        assert_true(exec_d == kr_dates[kr_pos[sig_d] + 1].strftime("%Y-%m-%d"), f"Stop-loss did not execute at t+1: {ev}")
        t_exit = ev["exited_ticker"]
        gt_o = float(kr_open_gt.loc[pd.to_datetime(exec_d), t_exit])
        assert_true(abs(ev["execution_prices"][t_exit] - gt_o) <= 1e-2, f"Stop-loss fill price mismatch: {ev}")
    for ev in sl_events_same:
        assert_true(ev["execution_date"] == ev["signal_date"], f"same_close stop-loss should fill on signal_date: {ev}")
    print(f"  [PASS] 1D Stop-loss next-open delay verified ({len(sl_events_next)} stop-loss exits at exact Open[t+1])")


# ==============================================================================
# Test 2: Monotonic Cost Decay
# ==============================================================================

def test_2_monotonic_cost_decay() -> None:
    print("\n=== Test 2: Monotonic Transaction Cost Decay ===")
    cq._mark_yf_offline(300.0)

    tiers = [(0.0, 0.0), (10.0, 5.0), (30.0, 15.0), (60.0, 30.0)]
    us_tickers = ["AAPL", "MSFT", "NVDA", "AMZN", "GOOGL", "META", "AMD", "AVGO", "COST", "JPM"]
    kr_tickers = ["005930.KS", "000660.KS"]

    # 2A. Real cached US universe (10 stocks, monthly top-5)
    us_results = []
    for fee, slip in tiers:
        r = cq.execute_backtest(
            country="US",
            tickers=us_tickers,
            benchmark="SPY",
            start_date="2024-01-02",
            end_date="2026-12-18",
            initial_capital=10_000_000,
            rebalance_period="1M",
            top_n=5,
            fee_bps=fee,
            slippage_bps=slip,
            next_open_execution=True,
        )
        assert_validation_contract(r, f"US cost ({fee},{slip})")
        us_results.append((fee, slip, r["metrics"]["final_equity"], r["metrics"]["total_return"], r["metrics"]["cagr"], r["metrics"]["total_transaction_cost"]))

    assert_true(us_results[0][5] == 0.0, f"Zero-cost run should have 0 transaction cost, got {us_results[0][5]}")
    for idx in range(len(us_results) - 1):
        a, b = us_results[idx], us_results[idx + 1]
        assert_true(a[2] > b[2], f"US final_equity not strictly decreasing: {a} vs {b}")
        assert_true(a[3] > b[3], f"US total_return not strictly decreasing: {a} vs {b}")
        assert_true(a[4] > b[4], f"US cagr not strictly decreasing: {a} vs {b}")
        assert_true(a[5] < b[5], f"US total_transaction_cost not strictly increasing: {a} vs {b}")
    print("  [PASS] 2A US cached monotonic decay:", " > ".join(f"({int(f)},{int(s)}): {ret:.2f}%" for f, s, _, ret, _, _ in us_results))

    # 2B. Real cached KR universe (005930.KS, 000660.KS, monthly top-1)
    kr_results = []
    for fee, slip in tiers:
        r = cq.execute_backtest(
            country="KR",
            tickers=kr_tickers,
            start_date="2024-01-02",
            end_date="2026-11-27",
            initial_capital=10_000_000,
            rebalance_period="1M",
            top_n=1,
            fee_bps=fee,
            slippage_bps=slip,
            next_open_execution=True,
        )
        assert_validation_contract(r, f"KR cost ({fee},{slip})")
        kr_results.append((fee, slip, r["metrics"]["final_equity"], r["metrics"]["total_return"], r["metrics"]["cagr"], r["metrics"]["total_transaction_cost"]))

    assert_true(kr_results[0][5] == 0.0, f"KR zero-cost run should have 0 transaction cost, got {kr_results[0][5]}")
    for idx in range(len(kr_results) - 1):
        a, b = kr_results[idx], kr_results[idx + 1]
        assert_true(a[2] > b[2], f"KR final_equity not strictly decreasing: {a} vs {b}")
        assert_true(a[3] > b[3], f"KR total_return not strictly decreasing: {a} vs {b}")
        assert_true(a[4] > b[4], f"KR cagr not strictly decreasing: {a} vs {b}")
        assert_true(a[5] < b[5], f"KR total_transaction_cost not strictly increasing: {a} vs {b}")
    print("  [PASS] 2B KR cached monotonic decay:", " > ".join(f"({int(f)},{int(s)}): {ret:.2f}%" for f, s, _, ret, _, _ in kr_results))

    # 2C. Flask API POST monotonic cost decay check
    client = flask_app_mod.app.test_client()
    api_equities = []
    for fee, slip in [(0, 0), (10, 5), (60, 30)]:
        resp = client.post(
            "/api/custom_quant/backtest",
            json={
                "country": "US",
                "tickers": us_tickers,
                "benchmark": "SPY",
                "start_date": "2024-01-02",
                "end_date": "2026-12-18",
                "initial_capital": 10_000_000,
                "rebalance_period": "1M",
                "top_n": 5,
                "fee_bps": fee,
                "slippage_bps": slip,
                "next_open_execution": True,
            },
        )
        assert_true(resp.status_code == 200, f"Flask cost tier ({fee},{slip}) HTTP {resp.status_code}")
        d = resp.get_json()
        api_equities.append(d["metrics"]["final_equity"])
    assert_true(api_equities[0] > api_equities[1] > api_equities[2], f"Flask API monotonic cost failed: {api_equities}")
    print(f"  [PASS] 2C Flask API monotonic decay verified: {api_equities[0]} > {api_equities[1]} > {api_equities[2]}")


# ==============================================================================
# Test 3: Extreme Low-Trade Overfitting (<= 5 trades -> risk_level == "HIGH")
# ==============================================================================

def test_3_extreme_low_trade_overfitting() -> None:
    print("\n=== Test 3: Extreme Low-Trade Overfitting (<= 5 trades -> HIGH) ===")
    cq._mark_yf_offline(300.0)

    # 3A. Real cached KR annual rebalance (2024-01-02 ~ 2026-11-27 -> 3 trades <= 5)
    res_kr_low = cq.execute_backtest(
        country="KR",
        tickers=["005930.KS", "000660.KS"],
        start_date="2024-01-02",
        end_date="2026-11-27",
        initial_capital=10_000_000,
        rebalance_period="1Y",
        top_n=1,
    )
    assert_validation_contract(res_kr_low, "KR 1Y low-trade")
    val_kr = res_kr_low["validation"]
    kr_trades = val_kr["in_sample"]["trades"] + val_kr["out_of_sample"]["trades"]
    assert_true(1 <= kr_trades <= 5, f"Expected <=5 trades for KR 1Y, got {kr_trades}")
    assert_true(val_kr["risk_level"] == "HIGH", f"Expected HIGH for {kr_trades} trades, got {val_kr['risk_level']} (score={val_kr['overfitting_score']})")
    assert_true(val_kr["overfitting_score"] >= 60, f"Expected score >= 60 for <=5 trades, got {val_kr['overfitting_score']}")
    assert_true(
        any(("5회" in w or "표본" in w or "부족" in w) and ("과최적화" in w or "거래" in w) for w in val_kr["warnings"]),
        f"Expected sample-size/overfitting warning in {val_kr['warnings']}",
    )
    print(f"  [PASS] 3A KR 1Y real cached: trades={kr_trades}, score={val_kr['overfitting_score']}, risk_level={val_kr['risk_level']}")

    # 3B. Real cached US annual rebalance via Flask POST (<= 5 trades -> HIGH)
    client = flask_app_mod.app.test_client()
    resp = client.post(
        "/api/custom_quant/backtest",
        json={
            "country": "US",
            "tickers": ["AAPL", "MSFT", "NVDA", "AMZN"],
            "benchmark": "SPY",
            "start_date": "2024-01-02",
            "end_date": "2026-12-18",
            "initial_capital": 10_000_000,
            "rebalance_period": "1Y",
            "top_n": 2,
        },
    )
    assert_true(resp.status_code == 200, f"Flask low-trade HTTP {resp.status_code}")
    d_us = resp.get_json()
    assert_validation_contract(d_us, "Flask US 1Y low-trade")
    val_us = d_us["validation"]
    us_trades = val_us["in_sample"]["trades"] + val_us["out_of_sample"]["trades"]
    assert_true(1 <= us_trades <= 5, f"Expected <=5 trades for US 1Y, got {us_trades}")
    assert_true(val_us["risk_level"] == "HIGH", f"Expected HIGH for US 1Y ({us_trades} trades), got {val_us['risk_level']}")
    assert_true(
        any(("표본" in w or "5회" in w or "부족" in w) for w in val_us["warnings"]),
        f"Expected sample-size warning in US 1Y warnings: {val_us['warnings']}",
    )
    print(f"  [PASS] 3B Flask US 1Y real cached: trades={us_trades}, score={val_us['overfitting_score']}, risk_level={val_us['risk_level']}")


# ==============================================================================
# Test 4: Scoring Weights & Parameter Stability (±15%)
# ==============================================================================

def test_4_scoring_weights_and_param_stability() -> None:
    print("\n=== Test 4: Scoring Weights & Parameter Stability (±15%) ===")
    cq._mark_yf_offline(300.0)

    # --- 4A. Real cached US data param_stability points (default 5 points + stop-loss 7 points) ---
    us_tickers = ["AAPL", "MSFT", "NVDA", "AMZN", "GOOGL", "META", "AMD", "AVGO", "COST", "JPM"]
    res_base = cq.execute_backtest(
        country="US",
        tickers=us_tickers,
        benchmark="SPY",
        start_date="2024-01-02",
        end_date="2026-12-18",
        rebalance_period="1M",
        top_n=5,
    )
    ps_base = res_base["validation"]["param_stability"]
    labels_base = [p["label"] for p in ps_base]
    expected_5 = ["리밸런싱 -15%", "룩백 -15%", "기준 (0%)", "룩백 +15%", "리밸런싱 +15%"]
    assert_true(labels_base == expected_5, f"Unexpected param_stability labels: {labels_base} != {expected_5}")
    base_pt = [p for p in ps_base if p["label"] == "기준 (0%)"][0]
    assert_true(
        abs(base_pt["cagr"] - res_base["metrics"]["cagr"]) <= 0.02
        and abs(base_pt["sharpe"] - res_base["metrics"]["sharpe"]) <= 0.02,
        f"Baseline param_stability point {base_pt} disagrees with metrics ({res_base['metrics']['cagr']}, {res_base['metrics']['sharpe']})",
    )

    res_sl = cq.execute_backtest(
        country="US",
        tickers=us_tickers,
        benchmark="SPY",
        start_date="2024-01-02",
        end_date="2026-12-18",
        rebalance_period="1M",
        top_n=5,
        stop_loss_pct=8.0,
    )
    labels_sl = [p["label"] for p in res_sl["validation"]["param_stability"]]
    assert_true(
        "손절 -15%" in labels_sl and "손절 +15%" in labels_sl and len(labels_sl) == 7,
        f"Expected 7 param_stability points with stop_loss_pct=8.0, got {labels_sl}",
    )
    print(f"  [PASS] 4A param_stability verified: 5 default points & 7 stop-loss points ({labels_sl})")

    # --- 4B. Exact Weighted Scoring Rules & Thresholds on _compute_validation_report ---
    n_days = 500
    dates = pd.bdate_range("2024-01-02", periods=n_days)
    init_cap = 10_000_000.0

    def _build_even_trades(pv: pd.Series, count: int) -> List[Dict[str, object]]:
        if count <= 0:
            return []
        idxs = np.linspace(0, len(pv) - 20, count, dtype=int)
        events = []
        for idx in idxs:
            dt_s = pv.index[idx].strftime("%Y-%m-%d")
            events.append({
                "signal_date": dt_s,
                "execution_date": dt_s,
                "event_type": "rebalance",
                "pre_equity": float(pv.iloc[idx]),
                "post_equity": float(pv.iloc[idx]),
                "cost_amount": 0.0,
            })
        return events

    stable_ps = [
        {"label": "리밸런싱 -15%", "cagr": 14.0, "sharpe": 1.3},
        {"label": "룩백 -15%", "cagr": 14.5, "sharpe": 1.35},
        {"label": "기준 (0%)", "cagr": 15.0, "sharpe": 1.4},
        {"label": "룩백 +15%", "cagr": 14.2, "sharpe": 1.32},
        {"label": "리밸런싱 +15%", "cagr": 13.8, "sharpe": 1.28},
    ]
    cliff_ps = [
        {"label": "리밸런싱 -15%", "cagr": -3.5, "sharpe": -0.25},
        {"label": "룩백 -15%", "cagr": 10.0, "sharpe": 0.9},
        {"label": "기준 (0%)", "cagr": 15.0, "sharpe": 1.4},
        {"label": "룩백 +15%", "cagr": 12.0, "sharpe": 1.1},
        {"label": "리밸런싱 +15%", "cagr": 11.0, "sharpe": 1.0},
    ]

    # Case 1: Healthy steady growth (identical deterministic IS & OOS return pattern) -> 0 pts -> LOW
    pattern = np.array([0.0020, -0.0005, 0.0018, -0.0004, 0.0016], dtype=float)
    healthy_rets = np.tile(pattern, n_days // len(pattern) + 1)[:n_days]
    healthy_pv = pd.Series(init_cap * np.cumprod(1.0 + healthy_rets), index=dates)
    val_low, _ = cq._compute_validation_report(
        portfolio_values=healthy_pv,
        dates=dates,
        initial_capital=init_cap,
        trade_events=_build_even_trades(healthy_pv, 24),
        param_stability=stable_ps,
        base_cagr=15.0,
    )
    assert_true(val_low["overfitting_score"] == 0, f"Healthy baseline expected 0, got {val_low}")
    assert_true(val_low["risk_level"] == "LOW", f"Healthy baseline expected LOW, got {val_low['risk_level']}")
    assert_true(len(val_low["warnings"]) == 0, f"Healthy baseline expected 0 warnings, got {val_low['warnings']}")

    # Case 2: OOS Sharpe drop >= 50% only (even profits across 24 cycles, no concentration) -> +35 pts -> MEDIUM
    split_i = int(n_days * 0.7)
    is_pat = np.array([0.0020, -0.0005, 0.0018, -0.0004, 0.0016], dtype=float)
    oos_pat = np.array([0.0040, -0.0038, 0.0039, -0.0037, 0.0006], dtype=float)
    is_rets = np.tile(is_pat, split_i // len(is_pat) + 1)[:split_i]
    oos_rets = np.tile(oos_pat, (n_days - split_i) // len(oos_pat) + 1)[: (n_days - split_i)]
    drop_pv = pd.Series(init_cap * np.cumprod(1.0 + np.concatenate([is_rets, oos_rets])), index=dates)
    val_drop, _ = cq._compute_validation_report(
        portfolio_values=drop_pv,
        dates=dates,
        initial_capital=init_cap,
        trade_events=_build_even_trades(drop_pv, 24),
        param_stability=stable_ps,
        base_cagr=8.0,
    )
    assert_true(
        val_drop["in_sample"]["sharpe"] > 1.0 and val_drop["out_of_sample"]["sharpe"] <= val_drop["in_sample"]["sharpe"] * 0.5,
        f"Unexpected IS/OOS Sharpe: {val_drop}",
    )
    assert_true(val_drop["overfitting_score"] == 35, f"OOS Sharpe drop only expected score=35, got {val_drop['overfitting_score']} ({val_drop['warnings']})")
    assert_true(val_drop["risk_level"] == "MEDIUM", f"Score 35 expected MEDIUM, got {val_drop['risk_level']}")
    assert_true(any("샤프" in w or "Out-of-Sample" in w for w in val_drop["warnings"]), f"Missing OOS Sharpe warning: {val_drop['warnings']}")

    # Case 3: Moderate low trades (10 trades < 15, > 5) -> +25 pts -> LOW
    val_t10, _ = cq._compute_validation_report(
        portfolio_values=healthy_pv,
        dates=dates,
        initial_capital=init_cap,
        trade_events=_build_even_trades(healthy_pv, 10),
        param_stability=stable_ps,
        base_cagr=15.0,
    )
    assert_true(val_t10["overfitting_score"] == 25, f"10 trades expected score=25, got {val_t10['overfitting_score']} ({val_t10['warnings']})")
    assert_true(val_t10["risk_level"] == "LOW", f"Score 25 expected LOW, got {val_t10['risk_level']}")

    # Case 4: Profit concentration >= 60% in top 1~2 trades -> +20 pts
    # Build 20 trades where 18 cycles are flat (~0 PnL) and 2 cycles (one in IS, one in OOS) produce >85% of total profit
    conc_rets = np.full(n_days, 0.00005)
    conc_rets[100:110] = 0.020  # Cycle jump 1 (IS)
    conc_rets[380:390] = 0.020  # Cycle jump 2 (OOS -> keeps OOS Sharpe >= IS Sharpe)
    conc_pv = pd.Series(init_cap * np.cumprod(1.0 + conc_rets), index=dates)
    val_conc, _ = cq._compute_validation_report(
        portfolio_values=conc_pv,
        dates=dates,
        initial_capital=init_cap,
        trade_events=_build_even_trades(conc_pv, 20),
        param_stability=stable_ps,
        base_cagr=15.0,
    )
    assert_true(
        any("60%" in w or "집중" in w or "순수익" in w for w in val_conc["warnings"]),
        f"Expected profit concentration warning, got {val_conc['warnings']}",
    )
    assert_true(val_conc["overfitting_score"] == 20, f"Profit concentration only expected score=20, got {val_conc['overfitting_score']} ({val_conc['warnings']})")

    # Case 5: Parameter ±15% cliff flips CAGR negative -> +20 pts
    val_cliff, _ = cq._compute_validation_report(
        portfolio_values=healthy_pv,
        dates=dates,
        initial_capital=init_cap,
        trade_events=_build_even_trades(healthy_pv, 24),
        param_stability=cliff_ps,
        base_cagr=15.0,
    )
    assert_true(val_cliff["overfitting_score"] == 20, f"Param cliff only expected score=20, got {val_cliff['overfitting_score']} ({val_cliff['warnings']})")
    assert_true(any("±15%" in w or "파라미터 절벽" in w or "음수" in w for w in val_cliff["warnings"]), f"Missing param cliff warning: {val_cliff['warnings']}")

    # Case 6: All 4 rules combined (35 + 60 + 20 + 20 = 135 -> capped at 100, HIGH)
    val_all, _ = cq._compute_validation_report(
        portfolio_values=drop_pv,
        dates=dates,
        initial_capital=init_cap,
        trade_events=_build_even_trades(drop_pv, 4),
        param_stability=cliff_ps,
        base_cagr=8.0,
    )
    assert_true(val_all["overfitting_score"] == 100, f"Combined cap expected 100, got {val_all['overfitting_score']} ({val_all['warnings']})")
    assert_true(val_all["risk_level"] == "HIGH", f"Expected HIGH, got {val_all['risk_level']}")
    assert_true(len(val_all["warnings"]) >= 3, f"Expected >=3 warnings, got {val_all['warnings']}")
    print(
        f"  [PASS] 4B Exact scoring weights verified: healthy=0(LOW), oos_drop=35(MEDIUM), "
        f"trades10=25(LOW), conc=20(LOW), cliff=20(LOW), all_combined=100(HIGH, {len(val_all['warnings'])} warnings)"
    )

    # --- 4C. End-to-End execute_backtest OOS Sharpe Collapse Verification on Real-Anchored Data ---
    # Take real cached AAPL/MSFT/NVDA data, keep IS segment intact, invert OOS daily returns so
    # OOS Sharpe collapses cleanly -> confirm execute_backtest catches OOS Sharpe drop end-to-end.
    base_o, base_c = load_real_us_cached_ohlcv(["AAPL", "MSFT", "NVDA"], "2024-01-02", "2026-12-18")
    mod_o, mod_c = base_o.copy(), base_c.copy()
    sp = int(len(mod_c) * 0.7)
    for col in mod_c.columns:
        oos_len = len(mod_c) - sp
        # Apply steady OOS decline anchored at split close
        decay = np.cumprod(np.full(oos_len, 0.9975))
        anchor = float(mod_c[col].iloc[sp - 1])
        mod_c.iloc[sp:, mod_c.columns.get_loc(col)] = anchor * decay
        mod_o.iloc[sp:, mod_o.columns.get_loc(col)] = anchor * decay * 1.001

    res_e2e_drop = cq.execute_backtest(
        country="US",
        tickers=["AAPL", "MSFT", "NVDA"],
        start_date="2024-01-02",
        end_date="2026-12-18",
        rebalance_period="1M",
        top_n=2,
        price_data_override={"open": mod_o, "close": mod_c},
    )
    assert_validation_contract(res_e2e_drop, "E2E OOS collapse")
    v_e2e = res_e2e_drop["validation"]
    assert_true(v_e2e["in_sample"]["sharpe"] > 0 and v_e2e["out_of_sample"]["sharpe"] < 0, f"Expected IS>0, OOS<0 Sharpe: {v_e2e}")
    assert_true(v_e2e["overfitting_score"] >= 35, f"Expected E2E OOS collapse score >= 35, got {v_e2e['overfitting_score']}")
    assert_true(any("샤프" in w for w in v_e2e["warnings"]), f"Missing E2E OOS Sharpe warning: {v_e2e['warnings']}")
    print(
        f"  [PASS] 4C E2E execute_backtest OOS collapse verified: IS Sharpe={v_e2e['in_sample']['sharpe']} "
        f"-> OOS Sharpe={v_e2e['out_of_sample']['sharpe']}, score={v_e2e['overfitting_score']} ({v_e2e['risk_level']})"
    )


# ==============================================================================
# Test 5: Frontend & Backend Contract Cross-Check (static/index.html & static/custom_quant.js)
# ==============================================================================

def test_5_frontend_contract_crosscheck() -> None:
    print("\n=== Test 5: Frontend & Backend Contract Cross-Check ===")
    html_path = os.path.join(BASE_DIR, "static", "index.html")
    js_path = os.path.join(BASE_DIR, "static", "custom_quant.js")
    css_path = os.path.join(BASE_DIR, "static", "custom_quant.css")

    with open(html_path, "r", encoding="utf-8") as f:
        html = f.read()
    with open(js_path, "r", encoding="utf-8") as f:
        js = f.read()
    with open(css_path, "r", encoding="utf-8") as f:
        css = f.read()

    # Check HTML required controls & cache-busting query
    for token in [
        'id="cqFeeBps"',
        'name="fee_bps"',
        'id="cqSlippageBps"',
        'name="slippage_bps"',
        'id="cqNextOpenExecution"',
        'name="next_open_execution"',
        'id="cqOverfitCard"',
        'id="cqOverfitRiskBadge"',
        'id="cqOverfitScoreVal"',
        'id="cqOverfitTableBody"',
        'id="cqOverfitWarnings"',
        'id="cqOverfitStabilityBars"',
        'id="cqOverfitStabilityTableBody"',
        'id="cqChartSplitBadge"',
        'custom_quant.css?v=20261223_lab_presets',
        'custom_quant.js?v=20261223_lab_presets',
        '/sw.js?v=20261223_lab_presets',
    ]:
        assert_true(token in html, f"static/index.html missing expected token: {token}")

    # Check JS request payload & response binding
    for token in [
        "fee_bps:",
        "slippage_bps:",
        "next_open_execution:",
        "cqIsOosSplitOverlay",
        "is_oos_split_date",
        "overfitting_score",
        "risk_level",
        "param_stability",
        "IS | OOS 검증 시작",
        "Out-of-Sample (검증 구간)",
        "escapeHtml(",
    ]:
        assert_true(token in js, f"static/custom_quant.js missing expected token: {token}")

    # Check CSS styling classes exist
    for token in [".cq-overfit-card", ".cq-traffic-lights", ".cq-score-meter-fill", ".cq-stab-bar", ".cq-warning-item"]:
        assert_true(token in css, f"static/custom_quant.css missing expected style class: {token}")

    print("  [PASS] static/index.html, static/custom_quant.js, static/custom_quant.css 100% aligned with backend contract")


# ==============================================================================
# Runner
# ==============================================================================

def main() -> int:
    tests = [
        ("Test 0: Contract Validation", test_0_contract_validation),
        ("Test 1: Look-ahead Bias Check", test_1_lookahead_bias_check),
        ("Test 2: Monotonic Cost Decay", test_2_monotonic_cost_decay),
        ("Test 3: Extreme Low-Trade Overfitting -> HIGH", test_3_extreme_low_trade_overfitting),
        ("Test 4: Scoring Weights & Parameter Stability", test_4_scoring_weights_and_param_stability),
        ("Test 5: Frontend Contract Cross-Check", test_5_frontend_contract_crosscheck),
    ]
    passed = 0
    for name, fn in tests:
        try:
            fn()
            passed += 1
        except Exception:
            print(f"\n[FAIL] {name}")
            traceback.print_exc()
            return 1

    print(f"\n============================================================")
    print(f"ALL {passed}/{len(tests)} OVERFITTING & BIAS AUDIT TESTS PASSED!")
    print(f"============================================================")
    return 0


if __name__ == "__main__":
    sys.exit(main())
