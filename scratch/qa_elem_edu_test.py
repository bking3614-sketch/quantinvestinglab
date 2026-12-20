"""Playwright E2E QA tests for [퀀트교육연구소] > [초등] > [초등 퀀트 학습] (Student & Teacher Views) + Middle School regression."""

import os
import sys
import threading
import time
import urllib.request
from playwright.sync_api import sync_playwright

PORT = int(os.environ.get("QA_PORT", "5055"))
BASE_URL = f"http://127.0.0.1:{PORT}"
ARTIFACT_DIR = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))
REPO_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def assert_true(cond, msg):
    if not cond:
        raise AssertionError(msg)


def check_no_overflow(page, label):
    metrics = page.evaluate("""() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth
    })""")
    assert_true(
        metrics["scrollWidth"] <= metrics["innerWidth"],
        f"[{label}] Horizontal overflow: scrollWidth={metrics['scrollWidth']} > innerWidth={metrics['innerWidth']}"
    )
    print(f"[PASS] {label} no horizontal overflow ({metrics['scrollWidth']} <= {metrics['innerWidth']})")


def start_server():
    os.chdir(REPO_DIR)
    if REPO_DIR not in sys.path:
        sys.path.insert(0, REPO_DIR)
    import app as app_mod

    t = threading.Thread(
        target=lambda: app_mod.app.run(host="127.0.0.1", port=PORT, debug=False, use_reloader=False, threaded=True),
        daemon=True,
    )
    t.start()

    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    deadline = time.time() + 20.0
    last_err = None
    while time.time() < deadline:
        try:
            with opener.open(f"{BASE_URL}/", timeout=2.0) as resp:
                if resp.status == 200:
                    print(f"[INFO] Flask test server ready on {BASE_URL}")
                    return t
        except Exception as e:
            last_err = e
            time.sleep(0.25)
    raise RuntimeError(f"Timed out waiting for Flask test server on {BASE_URL}: {last_err}")


def attach_listeners(page, console_errors, page_errors, bad_responses):
    def on_console(msg):
        if msg.type == "error":
            txt = msg.text or ""
            if txt.startswith("Failed to load resource:"):
                return
            console_errors.append(txt)

    def on_pageerror(err):
        page_errors.append(str(err))

    def on_response(resp):
        url = resp.url or ""
        if not url.startswith(BASE_URL):
            return
        if resp.status == 401 and "/api/auth/me" in url:
            return
        if resp.status >= 400:
            if "/api/stock_analysis/" in url or "/api/status" in url or "/api/dynamic_live_signal" in url or "/api/date_range" in url:
                return
            bad_responses.append(f"{resp.status} {url}")

    page.on("console", on_console)
    page.on("pageerror", on_pageerror)
    page.on("response", on_response)


def bypass_intro_gate(page):
    gate = page.locator("#appIntroGate")
    if gate.count() > 0 and gate.is_visible():
        page.click("#introSkipGuestBtn")
        page.wait_for_selector(".app-container", state="visible", timeout=8000)


def parse_xp(text):
    import re
    m = re.search(r"(\d+)\s*XP", text or "")
    return int(m.group(1)) if m else -1


def run_desktop_tests(browser, console_errors, page_errors, bad_responses):
    print("\n=== DESKTOP (1280x800) E2E ===")
    ctx = browser.new_context(
        viewport={"width": 1280, "height": 800},
        permissions=["clipboard-read", "clipboard-write"],
    )
    page = ctx.new_page()
    attach_listeners(page, console_errors, page_errors, bad_responses)

    page.goto(f"{BASE_URL}/", wait_until="domcontentloaded")
    page.wait_for_function("() => typeof window.initQuantEduElemIfNeeded === 'function' && typeof window.ElemStudentView === 'object'", timeout=15000)
    page.wait_for_timeout(300)
    bypass_intro_gate(page)

    # Navigate: [퀀트교육연구소] -> [초등] -> [초등 퀀트 학습]
    page.click("#tabBtnEduGroup")
    page.wait_for_selector("#eduSubNavBar", state="visible", timeout=5000)
    page.click("#tabBtnEduElementary")
    page.wait_for_selector("#paneQuantEduElem", state="visible", timeout=5000)
    page.wait_for_selector("#qeStudentRoot", state="visible", timeout=5000)
    assert_true(page.locator("#elemSubBtnStudy.active").count() == 1, "초등 퀀트 학습 subtab should be active")
    check_no_overflow(page, "Desktop Student Stage 1")

    # Verify initial HUD XP == 0
    xp0 = parse_xp(page.inner_text("#qesHudXpText"))
    assert_true(xp0 == 0, f"Initial XP should be 0, got {xp0}")

    # Stage 1: Toggle first mission complete & check XP increase
    first_mission_btn = page.locator(".qes-complete-btn[data-mission-step]").first
    first_mission_btn.click()
    page.wait_for_timeout(200)
    xp1 = parse_xp(page.inner_text("#qesHudXpText"))
    assert_true(xp1 > xp0, f"XP should increase after completing mission: {xp0} -> {xp1}")
    assert_true(page.locator(".qes-mission-card.is-done").count() >= 1, "Mission card should have .is-done")
    print(f"[PASS] Desktop Student Stage 1 mission complete (XP {xp0} -> {xp1})")

    page.screenshot(path=os.path.join(ARTIFACT_DIR, "qa_elem_student_desktop.png"))

    # Game shortcut test -> switch to ZooStock and back to Study
    page.click('.qes-game-chip[data-game-sub="zoostock"]')
    page.wait_for_selector("#paneZooStock", state="visible", timeout=5000)
    page.click("#elemSubBtnStudy")
    page.wait_for_selector("#quantEduElemRoot", state="visible", timeout=5000)
    assert_true(parse_xp(page.inner_text("#qesHudXpText")) == xp1, "XP should persist after switching subtabs")
    print("[PASS] Desktop Student game shortcut & subtab round-trip")

    # Stage 2: Snowman Compound Simulator
    page.click('.qes-stage-btn[data-stage="snowman"]')
    page.wait_for_selector("#qeSnowmanChart", state="visible", timeout=5000)
    check_no_overflow(page, "Desktop Student Stage 2 Snowman")

    # Click preset (월 5만원 · 20년 · 10%)
    page.click('.qes-preset-chip[data-snow-monthly="50000"]')
    page.wait_for_timeout(300)
    assert_true(page.input_value("#qeMonthlyInput") == "50000", "Monthly input should update to 50000")
    assert_true(page.input_value("#qeYearsInput") == "20", "Years input should update to 20")
    snow_val_preset = page.inner_text("#qeSumSnowman")
    assert_true(snow_val_preset not in ("", "-"), f"Snowman summary should populate, got '{snow_val_preset}'")

    # Verify Chart.js canvas rendered with non-zero size (and Chart instance when CDN available)
    chart_ok = page.evaluate("""() => {
        const c = document.getElementById('qeSnowmanChart');
        if (!c) return { ok: false, reason: 'no canvas' };
        const rect = c.getBoundingClientRect();
        const hasChartLib = typeof window.Chart === 'function';
        const inst = hasChartLib && typeof window.Chart.getChart === 'function' ? window.Chart.getChart(c) : null;
        return {
            ok: rect.width > 50 && rect.height > 50 && (!hasChartLib || !!inst),
            w: rect.width,
            h: rect.height,
            hasChartLib,
            hasInst: !!inst
        };
    }""")
    assert_true(chart_ok["ok"], f"Snowman Chart.js check failed: {chart_ok}")
    if not chart_ok["hasChartLib"]:
        print("[INFO] Chart.js CDN blocked in offline sandbox; verified canvas dimensions & compound numbers.")

    # Adjust monthly input manually & verify recalculated value changes
    page.fill("#qeMonthlyInput", "30000")
    page.dispatch_event("#qeMonthlyInput", "input")
    page.wait_for_timeout(450)
    snow_val_changed = page.inner_text("#qeSumSnowman")
    assert_true(snow_val_changed != snow_val_preset, f"Snowman total should recalculate: {snow_val_preset} vs {snow_val_changed}")
    page.screenshot(path=os.path.join(ARTIFACT_DIR, "qa_elem_snowman_desktop.png"))

    # Quick discovery reflect chip in Stage 2
    page.locator(".qes-prompt-chip[data-quick-reflect]").first.click()
    page.wait_for_timeout(200)
    xp2 = parse_xp(page.inner_text("#qesHudXpText"))
    assert_true(xp2 > xp1, f"XP should increase after Snowman experiment/quick-reflect: {xp1} -> {xp2}")
    print(f"[PASS] Desktop Student Stage 2 Snowman & Chart.js (XP {xp1} -> {xp2})")

    # Stage 3: Flip Cards + Quizzes
    page.click('.qes-stage-btn[data-stage="cards_quiz"]')
    page.wait_for_selector(".qe-flip-card", state="visible", timeout=5000)
    check_no_overflow(page, "Desktop Student Stage 3 Cards & Quiz")

    # Flip card & toggle mastery
    first_card = page.locator(".qe-flip-card").first
    first_card.click()
    assert_true("flipped" in (first_card.get_attribute("class") or ""), "Flip card should toggle .flipped class")
    first_master_btn = page.locator(".qes-master-btn").first
    first_master_btn.click()
    page.wait_for_timeout(150)
    assert_true("is-mastered" in (page.locator(".qes-master-btn").first.get_attribute("class") or ""), "Mastery button should show .is-mastered")

    # Hint button + Quiz answer (try wrong -> retry -> correct on q1)
    page.click('.qes-hint-btn[data-hint-id="q1"]')
    assert_true(page.locator('.qe-quiz-card[data-qid="q1"] .qes-hint-box').is_visible(), "Hint box should open for q1")

    # Find which option is wrong vs right by reading Shared answerIndex via evaluate
    q1_ans = page.evaluate("() => window.QuantEduShared.ELEM_QUIZ.find(q => q.id === 'q1').answer")
    wrong_idx = 0 if q1_ans != 0 else 1
    page.click(f'.qe-quiz-opt[data-qtype="basic"][data-qid="q1"][data-idx="{wrong_idx}"]')
    page.wait_for_timeout(150)
    assert_true(
        "is-wrong" in (page.locator(f'.qe-quiz-opt[data-qtype="basic"][data-qid="q1"][data-idx="{wrong_idx}"]').get_attribute("class") or ""),
        "Wrong option should get .is-wrong class"
    )
    page.click('.qes-retry-q-btn[data-retry-qtype="basic"][data-retry-qid="q1"]')
    page.wait_for_timeout(100)
    page.click(f'.qe-quiz-opt[data-qtype="basic"][data-qid="q1"][data-idx="{q1_ans}"]')
    page.wait_for_timeout(200)
    assert_true(
        "is-correct" in (page.locator(f'.qe-quiz-opt[data-qtype="basic"][data-qid="q1"][data-idx="{q1_ans}"]').get_attribute("class") or ""),
        "Correct option should get .is-correct class"
    )

    # Thinking Quiz tab
    page.click('.qes-quiz-tab[data-quiz-set="thinking"]')
    page.wait_for_selector('.qe-tq-card[data-qid="tq1"]', state="visible", timeout=5000)
    tq1_ans = page.evaluate("() => window.QuantEduShared.ELEM_THINKING_QUIZ.find(q => q.id === 'tq1').answer")
    page.click(f'.qe-tq-opt[data-qtype="thinking"][data-qid="tq1"][data-idx="{tq1_ans}"]')
    page.wait_for_timeout(200)
    xp3 = parse_xp(page.inner_text("#qesHudXpText"))
    assert_true(xp3 > xp2, f"XP should increase after mastery + quizzes: {xp2} -> {xp3}")
    print(f"[PASS] Desktop Student Stage 3 cards + basic/thinking quizzes (XP {xp2} -> {xp3})")

    # Stage 4: Bias Habits & Student Reflection + AI Tutor drawer
    page.click('.qes-stage-btn[data-stage="habits_reflect"]')
    page.wait_for_selector(".qes-habit-btn", state="visible", timeout=5000)
    check_no_overflow(page, "Desktop Student Stage 4 Habits & Reflect")

    page.locator(".qes-habit-btn").first.click()
    page.wait_for_timeout(150)
    assert_true("is-done" in (page.locator(".qes-habit-btn").first.get_attribute("class") or ""), "Bias habit button should become .is-done")

    reflection_text = "복리 눈사람 실험에서 20년 장기투자의 힘을 배웠어요!"
    page.click('.qes-tag-pill[data-reflect-tag="복리 눈사람"]')
    page.fill("#qesReflectInput", reflection_text)
    page.click("#qesReflectSubmitBtn")
    page.wait_for_timeout(200)
    assert_true(reflection_text in page.inner_text(".qes-reflect-list"), "Saved reflection should appear in student list")

    # AI Tutor drawer toggle
    page.click("#qesTutorToggleBtn")
    page.wait_for_selector("#qesTutorBody", state="visible", timeout=3000)
    page.click("#qesTutorToggleBtn")
    xp4 = parse_xp(page.inner_text("#qesHudXpText"))
    assert_true(xp4 > xp3, f"XP should increase after bias + reflection: {xp3} -> {xp4}")
    print(f"[PASS] Desktop Student Stage 4 bias + reflection + tutor toggle (XP {xp3} -> {xp4})")

    # Switch to Teacher Mode
    page.click("#qeRoleBtnTeacher")
    page.wait_for_selector("#qeTeacherRoot", state="visible", timeout=5000)
    assert_true(not page.is_visible("#qeStudentRoot"), "Student root should hide when Teacher mode is active")
    assert_true("#elem-teacher" in page.url, f"Expected #elem-teacher hash in URL, got {page.url}")
    check_no_overflow(page, "Desktop Teacher Mode")

    # Verify Teacher Mode sees student XP, stats, and reflection
    tch_xp = page.inner_text("#qeTchStatXp")
    assert_true(f"{xp4} XP" in tch_xp, f"Teacher Mode should show student XP {xp4}, got '{tch_xp}'")
    tch_reflections = page.inner_text("#qeTchReflectionList")
    assert_true(reflection_text in tch_reflections, "Teacher Mode should display student's saved reflection")
    print("[PASS] Desktop Teacher Mode synced student XP & reflection")

    # Curriculum filter & search
    page.click('.qe-t-filter-pill[data-qe-subject="수학"]')
    page.wait_for_timeout(150)
    math_badge = page.inner_text("#qeTchC12CountBadge")
    assert_true("12개" not in math_badge, f"Math filter should show fewer than 12 lessons, got '{math_badge}'")
    page.click('.qe-t-filter-pill[data-qe-subject="all"]')
    page.fill("#qeTchCurriculumSearch", "눈사람")
    page.dispatch_event("#qeTchCurriculumSearch", "input")
    page.wait_for_timeout(150)
    search_badge = page.inner_text("#qeTchC12CountBadge")
    assert_true("12개" not in search_badge, f"Search '눈사람' should narrow curriculum, got '{search_badge}'")
    page.fill("#qeTchCurriculumSearch", "")
    page.dispatch_event("#qeTchCurriculumSearch", "input")
    page.wait_for_timeout(150)
    assert_true("12개" in page.inner_text("#qeTchC12CountBadge"), "Clearing search should restore 12 lessons")

    # Expand/collapse & copy & print modal
    page.click("#qeTchExpandAllBtn")
    assert_true(page.locator(".qe-c12-item.is-open").count() == 12, "Expand all should open 12 lesson items")
    page.click("#qeTchCollapseAllBtn")
    assert_true(page.locator(".qe-c12-item.is-open").count() == 0, "Collapse all should close all items")
    page.locator(".qe-c12-head").first.click()
    assert_true(page.locator(".qe-c12-item.is-open").count() == 1, "Clicking first lesson head should open it")
    page.locator("[data-qe-copy-prompt]").first.click()
    page.wait_for_timeout(100)
    page.click("#qeTchPrintFilteredBtn")
    page.wait_for_selector("#qeTchPrintModalBackdrop", state="visible", timeout=3000)
    assert_true(len(page.inner_text("#qeTchPrintSheetBody").strip()) > 50, "Print preview body should have content")
    page.click("#qeTchPrintModalCloseBtn")
    page.wait_for_timeout(100)
    print("[PASS] Desktop Teacher curriculum filter/search/expand/copy/print")

    # Classroom Timer test
    page.fill("#qeTchTimerCustomMin", "2")
    page.click("#qeTchTimerSetCustomBtn")
    assert_true(page.inner_text("#qeTchTimerDisplay").strip() == "02:00", "Timer display should show 02:00")
    page.click("#qeTchTimerStartBtn")
    page.wait_for_timeout(1250)
    t_running = page.inner_text("#qeTchTimerDisplay").strip()
    assert_true(t_running != "02:00", f"Timer should tick down from 02:00, got {t_running}")
    page.click("#qeTchTimerStartBtn")  # pause
    page.click("#qeTchTimerResetBtn")
    assert_true(page.inner_text("#qeTchTimerDisplay").strip() == "02:00", "Timer reset should restore 02:00")
    print(f"[PASS] Desktop Teacher timer start/tick ({t_running})/pause/reset")

    page.screenshot(path=os.path.join(ARTIFACT_DIR, "qa_elem_teacher_desktop.png"))

    # Teacher Mode Reset Student Progress
    page.click("#qeTchResetProgressBtn")
    page.wait_for_selector("#qeTchResetConfirmBtn", state="visible", timeout=3000)
    page.click("#qeTchResetConfirmBtn")
    page.wait_for_timeout(200)
    assert_true("0 XP" in page.inner_text("#qeTchStatXp"), "Teacher progress reset should clear XP to 0")
    page.click("#qeRoleBtnStudent")
    page.wait_for_selector("#qeStudentRoot", state="visible", timeout=5000)
    assert_true(parse_xp(page.inner_text("#qesHudXpText")) == 0, "Student view should show 0 XP after Teacher reset")
    print("[PASS] Desktop Teacher reset progress synced back to Student view")

    # Middle School Regression check
    page.click("#tabBtnEduMiddle")
    page.wait_for_selector("#paneQuantEduMiddle", state="visible", timeout=5000)
    assert_true(page.locator("#quantEduMiddleRoot .qe-middle-hero").count() == 1, "Middle School hero should render")
    assert_true(page.locator("#quantEduMiddleRoot .qe-lesson-card").count() >= 4, "Middle School lesson cards should render")
    check_no_overflow(page, "Desktop Middle School")
    print("[PASS] Desktop Middle School regression check")

    ctx.close()


def run_mobile_tests(browser, console_errors, page_errors, bad_responses):
    print("\n=== MOBILE (375x812) E2E ===")
    ctx = browser.new_context(viewport={"width": 375, "height": 812})
    page = ctx.new_page()
    attach_listeners(page, console_errors, page_errors, bad_responses)

    page.goto(f"{BASE_URL}/", wait_until="domcontentloaded")
    page.wait_for_function("() => typeof window.initQuantEduElemIfNeeded === 'function' && typeof window.ElemStudentView === 'object'", timeout=15000)
    page.wait_for_timeout(300)
    bypass_intro_gate(page)

    # Mobile Drawer Navigation: Menu -> 퀀트교육연구소 -> 초등
    page.click("#mobileMenuBtn")
    page.wait_for_selector("#mobileEduAccordionBtn", state="visible", timeout=5000)
    page.click("#mobileEduAccordionBtn")
    page.click('.mobile-submenu-item[data-target-tab="tabBtnEduElementary"]')
    page.wait_for_selector("#paneQuantEduElem", state="visible", timeout=5000)
    page.wait_for_selector("#qeStudentRoot", state="visible", timeout=5000)

    # Check all 4 student stages for overflow on 375px mobile
    for stage in ["missions", "snowman", "cards_quiz", "habits_reflect"]:
        page.click(f'.qes-stage-btn[data-stage="{stage}"]')
        page.wait_for_timeout(250)
        check_no_overflow(page, f"Mobile Student Stage '{stage}'")

    # Quick interaction on Mobile Student Stage 4
    page.fill("#qesReflectInput", "모바일에서도 퀀트 공부가 정말 재미있어요!")
    page.click("#qesReflectSubmitBtn")
    page.wait_for_timeout(200)
    assert_true("모바일에서도 퀀트 공부가 정말 재미있어요!" in page.inner_text(".qes-reflect-list"), "Mobile saved reflection should appear in student list")
    page.screenshot(path=os.path.join(ARTIFACT_DIR, "qa_elem_student_mobile.png"))

    # Switch to Teacher Mode on Mobile
    page.click("#qeRoleBtnTeacher")
    page.wait_for_selector("#qeTeacherRoot", state="visible", timeout=5000)
    page.wait_for_timeout(200)
    check_no_overflow(page, "Mobile Teacher Mode")
    assert_true("모바일에서도 퀀트 공부가 정말 재미있어요!" in page.inner_text("#qeTchReflectionList"), "Mobile Teacher Mode should display student's saved reflection")
    page.screenshot(path=os.path.join(ARTIFACT_DIR, "qa_elem_teacher_mobile.png"))

    # Mobile Middle School Regression
    page.click("#mobileMenuBtn")
    page.wait_for_selector("#mobileEduAccordionBtn", state="visible", timeout=5000)
    # Accordion might already be open or closed; ensure submenu item is clickable
    if not page.is_visible('.mobile-submenu-item[data-target-tab="tabBtnEduMiddle"]'):
        page.click("#mobileEduAccordionBtn")
    page.click('.mobile-submenu-item[data-target-tab="tabBtnEduMiddle"]')
    page.wait_for_selector("#paneQuantEduMiddle", state="visible", timeout=5000)
    assert_true(page.locator("#quantEduMiddleRoot .qe-middle-hero").count() == 1, "Mobile Middle School hero should render")
    check_no_overflow(page, "Mobile Middle School")
    print("[PASS] Mobile Student, Teacher & Middle School flows")

    ctx.close()


def main():
    os.makedirs(ARTIFACT_DIR, exist_ok=True)
    start_server()
    console_errors = []
    page_errors = []
    bad_responses = []
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        try:
            run_desktop_tests(browser, console_errors, page_errors, bad_responses)
            run_mobile_tests(browser, console_errors, page_errors, bad_responses)
        finally:
            browser.close()

    assert_true(len(page_errors) == 0, f"Uncaught page errors: {page_errors}")
    assert_true(len(console_errors) == 0, f"Console errors: {console_errors}")
    assert_true(len(bad_responses) == 0, f"Local HTTP >=400 errors: {bad_responses}")
    print("\n[ALL PASS] Desktop & Mobile E2E tests passed with 0 JS/console/HTTP errors!")


if __name__ == "__main__":
    main()
