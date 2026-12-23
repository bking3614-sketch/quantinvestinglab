# -*- coding: utf-8 -*-
"""
실험실 전용 원클릭 프리셋 6종 통합 검증 테스트 (scratch/test_presets_audit.py)
- 1) GET /api/custom_quant/presets 카탈로그 및 공통 스키마 검증
- 2) quant_cache/ 실제 캐시 데이터로 6종 프리셋 실행 & validation 스키마 검증
- 3) dual_momentum_etf 단일 종목 graceful fallback 검증
- 4) 100거래일 짧은 데이터 방어(크래시 대신 사용자 안내 메시지 반환) 검증
- 5) 거래비용 단조 감소 & 계절성 고정 강세월(데이터 누수 없음) 검증
- 6) Playwright 데스크톱(1280x800) · 모바일(375x812) UI·상태 초기화·커스텀 가드레일·execution_note 배너 검증
"""
from __future__ import annotations

import os
import sys
import threading
import time
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

import app as flask_app_mod
import custom_quant as cq


EXPECTED_PRESETS = {
    "seasonality_trend": ("seasonality", "여름 랠리 소외"),
    "fear_pullback": ("technical", "하락 추세 물림"),
    "monthly_5sma_shield": ("seasonality", "잦은 횡보 휩소"),
    "lw_vol_breakout": ("technical", "갭하락 장세"),
    "trend_template": ("technical", "급반전·박스권"),
    "dual_momentum_etf": ("allocation", "V자 급반등 지연"),
}

REQUIRED_PRESET_FIELDS = {
    "id", "name", "category", "summary", "weak_market_badge",
    "default_symbols", "params", "sensitivity_keys", "execution_note", "fixed_defaults",
}


def _assert_validation_contract(res: dict, label: str) -> None:
    assert res.get("status") == "success", f"[{label}] status != success: {res}"
    v = res.get("validation")
    assert isinstance(v, dict), f"[{label}] validation missing"
    assert isinstance(v.get("is_oos_split_date"), str) and len(v["is_oos_split_date"]) == 10, f"[{label}] invalid split date"
    for seg_key in ("in_sample", "out_of_sample"):
        seg = v.get(seg_key)
        assert isinstance(seg, dict), f"[{label}] {seg_key} missing"
        for f in ("cagr", "mdd", "sharpe", "win_rate", "trades"):
            assert f in seg and seg[f] is not None, f"[{label}] {seg_key}.{f} missing"
    score = v.get("overfitting_score")
    assert isinstance(score, (int, float)) and 0 <= score <= 100, f"[{label}] invalid score: {score}"
    assert v.get("risk_level") in ("LOW", "MEDIUM", "HIGH"), f"[{label}] invalid risk_level: {v.get('risk_level')}"
    assert isinstance(v.get("warnings"), list), f"[{label}] warnings must be list"
    stab = v.get("param_stability")
    assert isinstance(stab, list) and len(stab) >= 3, f"[{label}] param_stability must have >=3 entries"
    for row in stab:
        for k in ("label", "cagr", "sharpe"):
            assert k in row, f"[{label}] param_stability row missing {k}"


def test_1_presets_catalog_api() -> None:
    client = flask_app_mod.app.test_client()
    resp = client.get("/api/custom_quant/presets")
    assert resp.status_code == 200, f"GET /api/custom_quant/presets failed: {resp.status_code}"
    data = resp.get_json()
    assert data.get("status") == "success"
    presets = data.get("presets") or []
    assert len(presets) == 6, f"Expected 6 presets, got {len(presets)}"

    by_id = {p["id"]: p for p in presets}
    assert set(by_id.keys()) == set(EXPECTED_PRESETS.keys())

    for pid, (exp_cat, exp_weak) in EXPECTED_PRESETS.items():
        p = by_id[pid]
        missing = REQUIRED_PRESET_FIELDS - set(p.keys())
        assert not missing, f"[{pid}] missing required fields: {missing}"
        assert p["category"] == exp_cat, f"[{pid}] category mismatch: {p['category']} != {exp_cat}"
        assert p["weak_market_badge"] == exp_weak, f"[{pid}] weak_market_badge mismatch"
        assert isinstance(p["default_symbols"], list) and len(p["default_symbols"]) >= 1
        assert isinstance(p["sensitivity_keys"], list) and len(p["sensitivity_keys"]) >= 1
        fd = p["fixed_defaults"]
        assert fd.get("next_open_execution") is True
        assert fd.get("fee_bps") == 10
        assert fd.get("slippage_bps") == 5

    lw_note = by_id["lw_vol_breakout"]["execution_note"]
    assert "일봉 근사 백테스트 특성상 장중 체결 순서 불확실성이 존재합니다." in lw_note
    print("[PASS] Test 1: GET /api/custom_quant/presets 6종 카탈로그 & 공통 스키마 검증 완료")


def test_2_all_6_presets_cached_backtest() -> None:
    client = flask_app_mod.app.test_client()
    for pid in EXPECTED_PRESETS:
        # 1) Direct execute_backtest
        direct_res = cq.execute_backtest(preset_id=pid)
        _assert_validation_contract(direct_res, f"direct:{pid}")

        # 2) Flask POST /api/custom_quant/backtest
        resp = client.post("/api/custom_quant/backtest", json={
            "preset_id": pid,
            "fee_bps": 10,
            "slippage_bps": 5,
            "next_open_execution": True,
        })
        assert resp.status_code == 200, f"[HTTP {pid}] failed: {resp.status_code} {resp.get_data(as_text=True)[:200]}"
        api_res = resp.get_json()
        _assert_validation_contract(api_res, f"api:{pid}")
        if pid == "lw_vol_breakout":
            assert "일봉 근사 백테스트 특성상 장중 체결 순서 불확실성이 존재합니다." in (api_res.get("execution_note") or "")
        v = api_res["validation"]
        m = api_res["metrics"]
        print(
            f"   - {pid:20s}: CAGR={m['cagr']:6.2f}%, MDD={m['mdd']:5.2f}%, "
            f"IS/OOS trades={v['in_sample']['trades']}/{v['out_of_sample']['trades']}, "
            f"risk={v['risk_level']}({v['overfitting_score']}), stab={len(v['param_stability'])}"
        )
    print("[PASS] Test 2: 6종 프리셋 실제 캐시 데이터 백테스트 & validation 계약 검증 완료")


def test_3_dual_momentum_single_symbol_fallback() -> None:
    res = cq.execute_backtest(preset_id="dual_momentum_etf", tickers=["SPY"])
    _assert_validation_contract(res, "dual_momentum_single_fallback")
    assert res["preset_meta"]["fallback_mode"] == "single_symbol_abs_momentum"
    assert res["preset_meta"]["symbols"] == ["SPY"]
    print("[PASS] Test 3: dual_momentum_etf 단일 종목 절대모멘텀 graceful fallback 검증 완료")


def test_4_short_data_100_bars_guard() -> None:
    client = flask_app_mod.app.test_client()
    # quant_cache/ 실제 SPY·AAPL·NVDA 데이터에서 정확히 100거래일만 추출해 주입
    spy_full = cq._load_single_ticker_full_ohlcv("SPY")
    nvda_full = cq._load_single_ticker_full_ohlcv("NVDA")
    assert spy_full is not None and len(spy_full) > 100
    assert nvda_full is not None and len(nvda_full) > 100
    spy_100 = spy_full.tail(100)
    nvda_100 = nvda_full.tail(100)

    long_window_presets = ("seasonality_trend", "monthly_5sma_shield", "trend_template", "dual_momentum_etf")
    short_ok_presets = ("fear_pullback", "lw_vol_breakout")

    for pid in long_window_presets:
        override = {"SPY": spy_100} if pid != "trend_template" else {"NVDA": nvda_100}
        tks = ["SPY"] if pid != "trend_template" else ["NVDA"]
        res = cq.execute_backtest(preset_id=pid, tickers=tks, price_data_override=override)
        assert res.get("status") == "error", f"[{pid}] expected clean INSUFFICIENT_DATA error on 100 bars, got {res.get('status')}"
        assert res.get("code") == "INSUFFICIENT_DATA", f"[{pid}] unexpected error code: {res.get('code')}"
        assert res.get("message") and "거래일" in res["message"] or "개월" in res["message"]

        # HTTP POST 경로에서도 500이 아닌 400 안내 메시지 반환 확인
        resp = client.post("/api/custom_quant/backtest", json={
            "preset_id": pid,
            "start_date": "2026-07-24",
            "end_date": "2026-12-18",
        })
        assert resp.status_code == 400, f"[HTTP short {pid}] expected 400, got {resp.status_code}"
        j = resp.get_json()
        assert j.get("code") == "INSUFFICIENT_DATA" and j.get("message")

    for pid in short_ok_presets:
        override = {"NVDA": nvda_100}
        res = cq.execute_backtest(preset_id=pid, tickers=["NVDA"], price_data_override=override)
        _assert_validation_contract(res, f"short100:{pid}")

    print("[PASS] Test 4: 100거래일 짧은 데이터 방어(크래시 0건, 장기 지표 전략 4종 안내 메시지 반환) 검증 완료")


def test_5_cost_monotonicity_and_fixed_months() -> None:
    # lw_vol_breakout은 거래 빈도가 높으므로 비용 증가에 따른 순수익률 엄격 단조 감소 검증
    rets = []
    for fee, slip in [(0, 0), (10, 5), (30, 15), (60, 30)]:
        r = cq.execute_backtest(preset_id="lw_vol_breakout", fee_bps=fee, slippage_bps=slip)
        _assert_validation_contract(r, f"cost:{fee}+{slip}")
        rets.append(float(r["metrics"]["total_return"]))
    assert rets[0] > rets[1] > rets[2] > rets[3], f"Expected strict monotonic cost decay, got {rets}"

    # seasonality_trend 강세 월 고정([11,12,1,2,3,4]) 확인
    st_preset = next(p for p in cq.get_quant_lab_presets() if p["id"] == "seasonality_trend")
    assert st_preset["params"]["strong_months"] == [11, 12, 1, 2, 3, 4]
    print(f"[PASS] Test 5: 거래비용 단조 감소 ({rets[0]:.2f}% > {rets[1]:.2f}% > {rets[2]:.2f}% > {rets[3]:.2f}%) & 고정 계절성 확인")


def test_6_playwright_ui_guardrails() -> None:
    from playwright.sync_api import sync_playwright

    port = 5077
    server_thread = threading.Thread(
        target=lambda: flask_app_mod.app.run(host="127.0.0.1", port=port, debug=False, use_reloader=False),
        daemon=True,
    )
    server_thread.start()
    time.sleep(1.2)

    base_url = f"http://127.0.0.1:{port}"
    console_errors = []
    page_errors = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        # Desktop 1280x800
        ctx = browser.new_context(viewport={"width": 1280, "height": 800})
        page = ctx.new_page()
        page.on("pageerror", lambda e: page_errors.append(str(e)))
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" and "cdn" not in m.text.lower() and "401" not in m.text and "supabase" not in m.text.lower() and "net::ERR" not in m.text else None)

        page.goto(base_url, wait_until="domcontentloaded", timeout=20000)
        page.wait_for_timeout(400)
        # 게스트 모드 진입
        guest_btn = page.locator("#introSkipGuestBtn")
        if guest_btn.is_visible():
            guest_btn.click()
            page.wait_for_timeout(300)

        # [실험실] 탭 열기
        page.evaluate("() => { const b = document.getElementById('tabBtnCustomQuant'); if (b) b.click(); }")
        page.wait_for_selector("#cqPresetCardsGrid .cq-lab-preset-card", timeout=8000)

        # 1) 6종 카드 및 카테고리 필터 확인
        assert page.locator("#cqPresetCardsGrid .cq-lab-preset-card").count() == 6
        page.click('#cqPresetCategoryTabs [data-preset-cat="seasonality"]')
        assert page.locator("#cqPresetCardsGrid .cq-lab-preset-card").count() == 2
        page.click('#cqPresetCategoryTabs [data-preset-cat="technical"]')
        assert page.locator("#cqPresetCardsGrid .cq-lab-preset-card").count() == 3
        page.click('#cqPresetCategoryTabs [data-preset-cat="allocation"]')
        assert page.locator("#cqPresetCardsGrid .cq-lab-preset-card").count() == 1
        page.click('#cqPresetCategoryTabs [data-preset-cat="all"]')
        assert page.locator("#cqPresetCardsGrid .cq-lab-preset-card").count() == 6

        # 2) 상태 초기화 보장 검증: fear_pullback(-7% 손절) 불러오기 -> seasonality_trend(손절 없음) 전환 시 손절선 초기화
        page.click('[data-preset-action="load"][data-preset-id="fear_pullback"]')
        page.wait_for_timeout(150)
        assert page.locator("#cqStopLossPct").input_value() == "7", "fear_pullback should set stop_loss_pct=7"
        assert not page.locator("#cqPresetCustomBadge").is_visible(), "Custom badge must stay hidden right after load"

        page.click('[data-preset-action="load"][data-preset-id="seasonality_trend"]')
        page.wait_for_timeout(150)
        assert page.locator("#cqStopLossPct").input_value() == "", "Switching to seasonality_trend must clear prior stop_loss_pct"

        # 3) 커스텀 수정 감지 & 기본값 초기화 검증
        page.click("#cqAdvancedVerifySummary")
        page.wait_for_timeout(120)
        page.fill("#cqFeeBps", "25")
        page.dispatch_event("#cqFeeBps", "input")
        page.wait_for_timeout(150)
        assert page.locator("#cqPresetCustomBadge").is_visible(), "Custom badge should appear after modifying fee_bps"
        assert "프리셋 수정됨 (Custom)" in page.locator("#cqPresetCustomBadge").inner_text()
        assert page.locator("#cqPresetResetBtn").is_visible(), "Reset button should appear"

        page.click("#cqPresetResetBtn")
        page.wait_for_timeout(150)
        assert page.locator("#cqFeeBps").input_value() == "10", "Reset should restore fee_bps=10"
        assert not page.locator("#cqPresetCustomBadge").is_visible(), "Custom badge should hide after reset"

        # 4) lw_vol_breakout 바로 실행 -> 닫기 불가 execution_note 배너 노출 & validation 카드 렌더링 확인
        page.click('[data-preset-action="run"][data-preset-id="lw_vol_breakout"]')
        page.wait_for_selector("#cqOverfitCard", state="visible", timeout=15000)
        page.wait_for_selector("#cqExecutionNoteBanner", state="visible", timeout=5000)
        note_txt = page.locator("#cqExecutionNoteText").inner_text()
        assert "일봉 근사 백테스트 특성상 장중 체결 순서 불확실성이 존재합니다." in note_txt
        assert page.locator("#cqExecutionNoteBanner button").count() == 0, "Execution note banner must be non-dismissible"
        assert page.locator("#cqOverfitCard").is_visible()

        # 다른 프리셋(execution_note 없음) 실행 시 배너 자동 숨김 확인
        page.wait_for_timeout(400)
        page.click('[data-preset-action="run"][data-preset-id="dual_momentum_etf"]')
        page.wait_for_selector("#cqExecutionNoteBanner", state="hidden", timeout=15000)
        assert not page.locator("#cqExecutionNoteBanner").is_visible(), "Banner should hide for presets without execution_note"

        sw_d = page.evaluate("() => document.documentElement.scrollWidth")
        iw_d = page.evaluate("() => window.innerWidth")
        assert sw_d <= iw_d, f"Desktop horizontal overflow: {sw_d} > {iw_d}"
        ctx.close()

        # Mobile 375x812
        mctx = browser.new_context(viewport={"width": 375, "height": 812})
        mpage = mctx.new_page()
        mpage.on("pageerror", lambda e: page_errors.append(str(e)))
        mpage.goto(base_url, wait_until="domcontentloaded", timeout=20000)
        mpage.wait_for_timeout(400)
        m_guest = mpage.locator("#introSkipGuestBtn")
        if m_guest.is_visible():
            m_guest.click()
            mpage.wait_for_timeout(300)
        mpage.evaluate("() => { const b = document.getElementById('tabBtnCustomQuant'); if (b) b.click(); }")
        mpage.wait_for_selector("#cqPresetCardsGrid .cq-lab-preset-card", timeout=8000)
        assert mpage.locator("#cqPresetCardsGrid .cq-lab-preset-card").count() == 6
        sw_m = mpage.evaluate("() => document.documentElement.scrollWidth")
        iw_m = mpage.evaluate("() => window.innerWidth")
        assert sw_m <= iw_m, f"Mobile horizontal overflow: {sw_m} > {iw_m}"
        mctx.close()
        browser.close()

    assert not page_errors, f"Uncaught page errors: {page_errors}"
    print("[PASS] Test 6: Playwright Desktop(1280x800) & Mobile(375x812) 프리셋 6종·필터·초기화·Custom 가드레일·execution_note 배너 검증 완료")


if __name__ == "__main__":
    test_1_presets_catalog_api()
    test_2_all_6_presets_cached_backtest()
    test_3_dual_momentum_single_symbol_fallback()
    test_4_short_data_100_bars_guard()
    test_5_cost_monotonicity_and_fixed_months()
    test_6_playwright_ui_guardrails()
    print("\n[ALL PASS] 실험실 전용 원클릭 프리셋 6종 전체 검증(6/6) 통과!")
