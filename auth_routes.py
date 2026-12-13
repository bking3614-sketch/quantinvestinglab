"""Flask Blueprint for local email/password authentication endpoints."""

from __future__ import annotations

import os
from flask import Blueprint, jsonify, make_response, request, send_from_directory

from auth_db import (
    DuplicateEmailError,
    create_user,
    get_user_by_email,
    get_user_by_id,
    init_db,
    is_token_revoked,
    revoke_token,
    update_last_login,
)
from auth_security import (
    SESSION_COOKIE_NAME,
    build_public_user,
    check_rate_limit,
    create_session_token,
    get_client_ip,
    get_cookie_options,
    hash_password,
    normalize_email,
    reset_rate_limit,
    validate_email,
    validate_nickname,
    validate_password,
    verify_password,
    verify_session_token,
)

auth_bp = Blueprint("auth_bp", __name__)

_STATIC_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "static")


def _is_https_request() -> bool:
    proto = request.headers.get("X-Forwarded-Proto", "").split(",")[0].strip().lower()
    return bool(request.is_secure or proto == "https")


def _error_response(message: str, code: str, status: int, extra_headers: dict | None = None):
    resp = make_response(jsonify({"ok": False, "error": message, "code": code}), status)
    if extra_headers:
        for k, v in extra_headers.items():
            resp.headers[k] = str(v)
    return resp


def _extract_session_token() -> str:
    cookie_token = request.cookies.get(SESSION_COOKIE_NAME, "").strip()
    if cookie_token:
        return cookie_token
    auth_header = request.headers.get("Authorization", "").strip()
    if auth_header.lower().startswith("bearer "):
        return auth_header[7:].strip()
    return ""


@auth_bp.record_once
def _on_register(state) -> None:
    """Ensure SQLite auth tables exist when the blueprint is registered."""
    init_db()


@auth_bp.route("/signup", methods=["GET"])
def signup_page():
    """Serve the standalone Signup & Login page."""
    return send_from_directory(_STATIC_DIR, "signup.html")


@auth_bp.route("/api/auth/check-email", methods=["GET"])
def api_check_email():
    """Check email format validity and availability."""
    ip = get_client_ip(request)
    allowed, retry_after = check_rate_limit(f"check_email:{ip}", max_attempts=30, window_seconds=60)
    if not allowed:
        return _error_response(
            "요청이 너무 많습니다. 잠시 후 다시 시도해주세요.",
            "RATE_LIMITED",
            429,
            {"Retry-After": retry_after},
        )

    raw_email = request.args.get("email", "")
    email = normalize_email(raw_email)
    valid, msg = validate_email(email)
    if not valid:
        return jsonify({"ok": True, "available": False, "valid": False, "message": msg}), 200

    existing = get_user_by_email(email)
    if existing is not None:
        return jsonify({
            "ok": True,
            "available": False,
            "valid": True,
            "message": "이미 가입된 이메일입니다.",
        }), 200

    return jsonify({
        "ok": True,
        "available": True,
        "valid": True,
        "message": "사용 가능한 이메일입니다.",
    }), 200


@auth_bp.route("/api/auth/register", methods=["POST"])
def api_register():
    """Register a new local account and set an HttpOnly session cookie."""
    ip = get_client_ip(request)
    allowed, retry_after = check_rate_limit(f"register:{ip}", max_attempts=10, window_seconds=60)
    if not allowed:
        return _error_response(
            "회원가입 시도가 너무 많습니다. 잠시 후 다시 시도해주세요.",
            "RATE_LIMITED",
            429,
            {"Retry-After": retry_after},
        )

    payload = request.get_json(silent=True) or {}
    email = normalize_email(str(payload.get("email") or ""))
    password = str(payload.get("password") or "")
    nickname = str(payload.get("nickname") or "").strip()

    ok_email, err_email = validate_email(email)
    if not ok_email:
        return _error_response(err_email, "INVALID_EMAIL", 400)

    ok_nick, err_nick = validate_nickname(nickname)
    if not ok_nick:
        return _error_response(err_nick, "INVALID_NICKNAME", 400)

    ok_pw, err_pw = validate_password(password)
    if not ok_pw:
        return _error_response(err_pw, "INVALID_PASSWORD", 400)

    if get_user_by_email(email) is not None:
        return _error_response("이미 가입된 이메일입니다.", "EMAIL_EXISTS", 409)

    pw_hash = hash_password(password)
    try:
        user = create_user(email=email, password_hash=pw_hash, nickname=nickname)
    except DuplicateEmailError:
        return _error_response("이미 가입된 이메일입니다.", "EMAIL_EXISTS", 409)

    token = create_session_token(user["id"], user["email"])
    public_user = build_public_user(user)
    resp = make_response(jsonify({"ok": True, "user": public_user}), 201)
    resp.set_cookie(
        SESSION_COOKIE_NAME,
        token,
        **get_cookie_options(is_secure=_is_https_request()),
    )
    return resp


@auth_bp.route("/api/auth/login", methods=["POST"])
def api_login():
    """Authenticate with email and password and issue a session cookie."""
    ip = get_client_ip(request)
    allowed, retry_after = check_rate_limit(f"login:{ip}", max_attempts=15, window_seconds=60)
    if not allowed:
        return _error_response(
            "로그인 시도가 너무 많습니다. 잠시 후 다시 시도해주세요.",
            "RATE_LIMITED",
            429,
            {"Retry-After": retry_after},
        )

    payload = request.get_json(silent=True) or {}
    email = normalize_email(str(payload.get("email") or ""))
    password = str(payload.get("password") or "")

    if not email or not password:
        return _error_response("이메일과 비밀번호를 모두 입력해주세요.", "MISSING_CREDENTIALS", 400)

    user = get_user_by_email(email)
    if user is None or not verify_password(password, user.get("password_hash", "")):
        return _error_response("이메일 또는 비밀번호가 올바르지 않습니다.", "INVALID_CREDENTIALS", 401)

    if not user.get("is_active", 1):
        return _error_response("비활성화된 계정입니다.", "ACCOUNT_DISABLED", 403)

    reset_rate_limit(f"login:{ip}")
    updated_user = update_last_login(user["id"]) or user
    token = create_session_token(updated_user["id"], updated_user["email"])
    public_user = build_public_user(updated_user)

    resp = make_response(jsonify({"ok": True, "user": public_user}), 200)
    resp.set_cookie(
        SESSION_COOKIE_NAME,
        token,
        **get_cookie_options(is_secure=_is_https_request()),
    )
    return resp


@auth_bp.route("/api/auth/logout", methods=["POST"])
def api_logout():
    """Revoke current session token (if valid) and clear the session cookie."""
    token = _extract_session_token()
    if token:
        payload = verify_session_token(token)
        if payload and payload.get("jti"):
            revoke_token(
                jti=str(payload["jti"]),
                user_id=payload.get("sub"),
                expires_at=int(payload.get("exp") or 0),
            )

    resp = make_response(jsonify({"ok": True, "user": None}), 200)
    cookie_opts = get_cookie_options(is_secure=_is_https_request(), max_age=0)
    resp.set_cookie(SESSION_COOKIE_NAME, "", expires=0, **cookie_opts)
    return resp


@auth_bp.route("/api/auth/me", methods=["GET"])
def api_me():
    """Return the currently authenticated user or 401."""
    token = _extract_session_token()
    if not token:
        return make_response(
            jsonify({"ok": False, "user": None, "error": "로그인이 필요합니다.", "code": "UNAUTHORIZED"}),
            401,
        )

    payload = verify_session_token(token)
    if not payload:
        return make_response(
            jsonify({"ok": False, "user": None, "error": "세션이 만료되었거나 유효하지 않습니다.", "code": "INVALID_SESSION"}),
            401,
        )

    jti = str(payload.get("jti") or "")
    if jti and is_token_revoked(jti):
        return make_response(
            jsonify({"ok": False, "user": None, "error": "로그아웃된 세션입니다.", "code": "SESSION_REVOKED"}),
            401,
        )

    user = get_user_by_id(payload.get("sub"))
    if user is None or not user.get("is_active", 1):
        return make_response(
            jsonify({"ok": False, "user": None, "error": "사용자를 찾을 수 없습니다.", "code": "USER_NOT_FOUND"}),
            401,
        )

    return jsonify({"ok": True, "user": build_public_user(user)}), 200
