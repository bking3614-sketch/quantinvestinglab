"""Playwright E2E browser QA tests for /signup and / on desktop and mobile."""

import os
import sys
import uuid
from playwright.sync_api import sync_playwright

BASE_URL = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:5000"
ARTIFACT_DIR = sys.argv[2] if len(sys.argv) > 2 else os.path.dirname(__file__)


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
        f"[{label}] Horizontal overflow detected: scrollWidth={metrics['scrollWidth']} > innerWidth={metrics['innerWidth']}"
    )
    print(f"[PASS] {label} no horizontal overflow ({metrics['scrollWidth']} <= {metrics['innerWidth']})")


def run_browser_tests():
    unique = uuid.uuid4().hex[:8]
    email = f"pw_{unique}@example.com"
    password = "PwTestPassword123!"
    nickname = f"pw_{unique[:5]}"

    console_errors = []
    page_errors = []
    server_500s = []

    def attach_listeners(page):
        def on_console(msg):
            if msg.type == "error":
                txt = msg.text
                if txt.startswith("Failed to load resource:"):
                    return
                console_errors.append(txt)

        def on_pageerror(err):
            page_errors.append(str(err))

        def on_response(resp):
            if resp.status >= 500 and resp.url.startswith(BASE_URL):
                if "/api/stock_analysis/" in resp.url:
                    return
                server_500s.append(f"{resp.status} {resp.url}")

        page.on("console", on_console)
        page.on("pageerror", on_pageerror)
        page.on("response", on_response)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        # 1. Desktop (1280x800) full signup -> dashboard -> already-logged-in -> logout -> login flow
        ctx = browser.new_context(viewport={"width": 1280, "height": 800})
        page = ctx.new_page()
        attach_listeners(page)

        page.goto(f"{BASE_URL}/signup", wait_until="networkidle")
        check_no_overflow(page, "Desktop /signup")
        page.screenshot(path=os.path.join(ARTIFACT_DIR, "qa_signup_desktop.png"))

        # Tab switching
        page.click("#tabBtnLogin")
        assert_true(page.is_visible("#loginPanel"), "Login panel should be visible after clicking tabBtnLogin")
        page.click("#tabBtnSignup")
        assert_true(page.is_visible("#signupPanel"), "Signup panel should be visible after clicking tabBtnSignup")
        print("[PASS] Desktop /signup tab switching")

        # Show/hide password toggle
        pw_toggle = page.locator('.toggle-pw-btn[data-target="signupPassword"]')
        assert_true(page.get_attribute("#signupPassword", "type") == "password", "Initial type should be password")
        pw_toggle.click()
        assert_true(page.get_attribute("#signupPassword", "type") == "text", "Type should toggle to text")
        pw_toggle.click()
        assert_true(page.get_attribute("#signupPassword", "type") == "password", "Type should toggle back to password")
        print("[PASS] Desktop /signup show/hide password toggle")

        # Email availability check
        page.fill("#signupEmail", email)
        page.click("#btnCheckEmail")
        page.wait_for_function(
            "() => (document.getElementById('emailCheckMsg')?.textContent || '').trim().length > 0",
            timeout=5000
        )
        print("[PASS] Desktop /signup check-email button works")

        # Fill signup form & submit
        page.fill("#signupNickname", nickname)
        page.fill("#signupPassword", password)
        page.fill("#signupPasswordConfirm", password)
        page.check("#signupAgreeTerms")
        page.click("#btnSignupSubmit")

        # Should redirect to / (or show success then redirect)
        page.wait_for_url(lambda u: u.split("?")[0].rstrip("/") == BASE_URL.rstrip("/"), timeout=10000)
        page.wait_for_load_state("networkidle")
        check_no_overflow(page, "Desktop / (authenticated)")
        page.screenshot(path=os.path.join(ARTIFACT_DIR, "qa_dashboard_desktop.png"))
        print("[PASS] Desktop signup redirected to /")

        # Return to /signup while logged in -> alreadyLoggedInBox visible -> logout
        page.goto(f"{BASE_URL}/signup", wait_until="networkidle")
        page.wait_for_selector("#alreadyLoggedInBox", state="visible", timeout=5000)
        assert_true(email in page.inner_text("#sessionUserEmail"), "Session user email not shown in alreadyLoggedInBox")
        page.click("#btnSessionLogout")
        page.wait_for_selector("#authFormsContainer", state="visible", timeout=5000)
        print("[PASS] Desktop /signup alreadyLoggedInBox + logout")

        # Login flow
        page.click("#tabBtnLogin")
        login_pw_toggle = page.locator('.toggle-pw-btn[data-target="loginPassword"]')
        login_pw_toggle.click()
        assert_true(page.get_attribute("#loginPassword", "type") == "text", "Login pw toggle to text failed")
        login_pw_toggle.click()
        page.fill("#loginEmail", email)
        page.fill("#loginPassword", password)
        page.click("#btnLoginSubmit")
        page.wait_for_url(lambda u: u.split("?")[0].rstrip("/") == BASE_URL.rstrip("/"), timeout=10000)
        page.wait_for_load_state("networkidle")
        print("[PASS] Desktop login redirected to /")

        # Guest/dashboard navigation button on /signup?mode=login
        page.goto(f"{BASE_URL}/signup", wait_until="networkidle")
        page.click("#btnSessionLogout")
        page.wait_for_selector("#guestExploreBtn", state="visible", timeout=5000)
        page.click("#guestExploreBtn")
        page.wait_for_url(lambda u: u.split("?")[0].rstrip("/") == BASE_URL.rstrip("/"), timeout=10000)
        print("[PASS] Desktop guestExploreBtn navigated to /")
        ctx.close()

        # 2. Mobile (375x812) /signup and / (intro gate + guest skip)
        mctx = browser.new_context(viewport={"width": 375, "height": 812})
        mpage = mctx.new_page()
        attach_listeners(mpage)

        mpage.goto(f"{BASE_URL}/signup", wait_until="networkidle")
        check_no_overflow(mpage, "Mobile /signup")
        mpage.screenshot(path=os.path.join(ARTIFACT_DIR, "qa_signup_mobile.png"))

        # Verify mobile buttons are clickable and within viewport
        for sel in ["#tabBtnSignup", "#tabBtnLogin", "#btnCheckEmail", "#btnSignupSubmit", "#topbarGuestBtn"]:
            box = mpage.locator(sel).bounding_box()
            assert_true(box is not None, f"Mobile selector {sel} missing bounding box")
            assert_true(box["x"] + box["width"] <= 376, f"Mobile selector {sel} clipped on right: {box}")
        print("[PASS] Mobile /signup buttons within 375px viewport")

        mpage.goto(f"{BASE_URL}/", wait_until="networkidle")
        check_no_overflow(mpage, "Mobile / (intro gate)")
        mpage.screenshot(path=os.path.join(ARTIFACT_DIR, "qa_intro_mobile.png"))

        if mpage.is_visible("#introSkipGuestBtn"):
            mpage.click("#introSkipGuestBtn")
            mpage.wait_for_timeout(500)
        check_no_overflow(mpage, "Mobile / (after guest skip)")
        mpage.screenshot(path=os.path.join(ARTIFACT_DIR, "qa_dashboard_mobile.png"))
        mctx.close()

        browser.close()

    assert_true(len(server_500s) == 0, f"Server 500s detected: {server_500s}")
    assert_true(len(page_errors) == 0, f"Page errors detected: {page_errors}")
    assert_true(len(console_errors) == 0, f"Console errors detected: {console_errors}")
    print("\nALL QA BROWSER TESTS PASSED (0 console errors, 0 page errors, 0 500s, 0 overflow)!")


if __name__ == "__main__":
    run_browser_tests()
