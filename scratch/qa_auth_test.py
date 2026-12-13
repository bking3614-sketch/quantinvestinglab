"""API verification script for local authentication endpoints."""

import sys
import uuid
import requests

BASE_URL = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:5000"


def assert_true(cond, msg):
    if not cond:
        raise AssertionError(msg)


def run_tests():
    s = requests.Session()
    s.trust_env = False
    unique = uuid.uuid4().hex[:10]
    email = f"qa_{unique}@example.com"
    password = "QaPassword123!"
    nickname = f"qa_{unique[:6]}"

    print(f"[QA] Testing against {BASE_URL} with {email}")

    # 1. GET /signup
    r = s.get(f"{BASE_URL}/signup", timeout=10)
    assert_true(r.status_code == 200, f"GET /signup expected 200, got {r.status_code}")
    assert_true("text/html" in r.headers.get("Content-Type", ""), "GET /signup not HTML")
    print("[PASS] GET /signup -> 200 HTML")

    # 2. GET /api/auth/me unauthenticated
    r = s.get(f"{BASE_URL}/api/auth/me", timeout=10)
    assert_true(r.status_code == 401, f"Unauth /me expected 401, got {r.status_code}")
    data = r.json()
    assert_true(data.get("ok") is False and data.get("user") is None, f"Unexpected /me unauth payload: {data}")
    print("[PASS] GET /api/auth/me (unauth) -> 401")

    # 3. GET /api/auth/check-email (invalid & available)
    r = s.get(f"{BASE_URL}/api/auth/check-email", params={"email": "not-an-email"}, timeout=10)
    assert_true(r.status_code in (200, 400), f"check-email invalid expected 200/400, got {r.status_code}")
    data = r.json()
    assert_true(data.get("valid") is False, f"Expected valid=False for bad email: {data}")

    r = s.get(f"{BASE_URL}/api/auth/check-email", params={"email": email}, timeout=10)
    assert_true(r.status_code == 200, f"check-email expected 200, got {r.status_code}")
    data = r.json()
    assert_true(data.get("ok") is True and data.get("valid") is True and data.get("available") is True,
                f"Expected available=True for new email: {data}")
    print("[PASS] GET /api/auth/check-email (invalid & available)")

    # 4. POST /api/auth/register validation errors
    r = s.post(f"{BASE_URL}/api/auth/register", json={"email": email, "password": "123", "nickname": nickname}, timeout=10)
    assert_true(r.status_code == 400, f"Weak password expected 400, got {r.status_code}")
    assert_true(r.json().get("ok") is False, "Weak password should return ok=False")
    print("[PASS] POST /api/auth/register rejects weak password -> 400")

    # 5. POST /api/auth/register success
    r = s.post(f"{BASE_URL}/api/auth/register", json={"email": email, "password": password, "nickname": nickname}, timeout=10)
    assert_true(r.status_code in (200, 201), f"Register expected 200/201, got {r.status_code}: {r.text}")
    data = r.json()
    assert_true(data.get("ok") is True, f"Register ok!=True: {data}")
    user = data.get("user") or {}
    assert_true(user.get("email") == email, f"User email mismatch: {user}")
    assert_true(user.get("nickname") == nickname, f"User nickname mismatch: {user}")
    assert_true("password_hash" not in user, "password_hash leaked in user response!")
    cookie_val = s.cookies.get("mq_session")
    assert_true(bool(cookie_val), "mq_session cookie not set on register")
    print("[PASS] POST /api/auth/register -> user created & mq_session cookie set")

    # 6. GET /api/auth/check-email for existing email
    r = s.get(f"{BASE_URL}/api/auth/check-email", params={"email": email}, timeout=10)
    assert_true(r.status_code == 200, f"check-email existing expected 200, got {r.status_code}")
    data = r.json()
    assert_true(data.get("valid") is True and data.get("available") is False, f"Expected available=False: {data}")
    print("[PASS] GET /api/auth/check-email (taken) -> available=False")

    # 7. POST /api/auth/register duplicate email
    s2 = requests.Session()
    s2.trust_env = False
    r = s2.post(f"{BASE_URL}/api/auth/register", json={"email": email, "password": password, "nickname": "other"}, timeout=10)
    assert_true(r.status_code == 409, f"Duplicate email expected 409, got {r.status_code}: {r.text}")
    assert_true(r.json().get("ok") is False, "Duplicate email should return ok=False")
    print("[PASS] POST /api/auth/register duplicate email -> 409")

    # 8. GET /api/auth/me authenticated (session persistence)
    r = s.get(f"{BASE_URL}/api/auth/me", timeout=10)
    assert_true(r.status_code == 200, f"Auth /me expected 200, got {r.status_code}: {r.text}")
    data = r.json()
    assert_true(data.get("ok") is True and (data.get("user") or {}).get("email") == email, f"Auth /me mismatch: {data}")
    print("[PASS] GET /api/auth/me (authenticated) -> 200")

    # 9. POST /api/auth/logout & revocation check
    saved_cookie = cookie_val
    r = s.post(f"{BASE_URL}/api/auth/logout", timeout=10)
    assert_true(r.status_code == 200, f"Logout expected 200, got {r.status_code}")
    data = r.json()
    assert_true(data.get("ok") is True and data.get("user") is None, f"Logout payload mismatch: {data}")

    r = s.get(f"{BASE_URL}/api/auth/me", timeout=10)
    assert_true(r.status_code == 401, f"Post-logout /me expected 401, got {r.status_code}")

    # Replay old token to verify server-side revocation
    s_replay = requests.Session()
    s_replay.trust_env = False
    r = s_replay.get(f"{BASE_URL}/api/auth/me", cookies={"mq_session": saved_cookie}, timeout=10)
    assert_true(r.status_code == 401, f"Revoked token replay expected 401, got {r.status_code}")
    print("[PASS] POST /api/auth/logout clears cookie & revokes token")

    # 10. POST /api/auth/login invalid password
    r = s.post(f"{BASE_URL}/api/auth/login", json={"email": email, "password": "WrongPassword99!"}, timeout=10)
    assert_true(r.status_code == 401, f"Invalid password expected 401, got {r.status_code}")
    assert_true(r.json().get("ok") is False, "Invalid password should return ok=False")
    print("[PASS] POST /api/auth/login invalid password -> 401")

    # 11. POST /api/auth/login valid credentials
    r = s.post(f"{BASE_URL}/api/auth/login", json={"email": email, "password": password}, timeout=10)
    assert_true(r.status_code == 200, f"Valid login expected 200, got {r.status_code}: {r.text}")
    data = r.json()
    assert_true(data.get("ok") is True and (data.get("user") or {}).get("email") == email, f"Login payload mismatch: {data}")
    assert_true(bool(s.cookies.get("mq_session")), "mq_session cookie not set on login")
    print("[PASS] POST /api/auth/login valid -> 200 & cookie set")

    # 12. GET /api/auth/me after login
    r = s.get(f"{BASE_URL}/api/auth/me", timeout=10)
    assert_true(r.status_code == 200 and r.json().get("ok") is True, f"Post-login /me failed: {r.text}")
    print("[PASS] GET /api/auth/me after login -> 200")

    # Cleanup logout
    s.post(f"{BASE_URL}/api/auth/logout", timeout=10)
    print("\nALL QA AUTH API TESTS PASSED!")


if __name__ == "__main__":
    run_tests()
