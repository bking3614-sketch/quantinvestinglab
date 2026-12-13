"""
auth_security.py - Local authentication cryptography, token signing, validation, and rate-limiting helpers.

Uses Python standard library only (`hashlib.scrypt`, `pbkdf2_hmac`, `hmac`, `secrets`).
"""

from __future__ import annotations

import base64
import hashlib
import hmac
import json
import os
import re
import secrets
import threading
import time
from typing import Any, Dict, Optional, Tuple

SESSION_COOKIE_NAME = "mq_session"
SESSION_TTL_SECONDS = 7 * 24 * 3600  # 7 days

_SCRYPT_N = 16384
_SCRYPT_R = 8
_SCRYPT_P = 1
_SCRYPT_DKLEN = 32
_PBKDF2_ITERS = 260_000

_EMAIL_RE = re.compile(r"^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$")
_HAS_LETTER_RE = re.compile(r"[A-Za-z]")
_HAS_DIGIT_OR_SYMBOL_RE = re.compile(r"[0-9!@#$%^&*()_+\-=\[\]{};':\"\\|,.<>/?`~]")

_SECRET_LOCK = threading.Lock()
_CACHED_SECRET: Optional[bytes] = None
_SECRET_FILE_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".auth_secret")

_RATE_LOCK = threading.Lock()
_RATE_BUCKETS: Dict[str, list[float]] = {}
_RATE_LAST_PRUNE = 0.0


def _b64url_encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def _b64url_decode(text: str) -> bytes:
    padding = "=" * (-len(text) % 4)
    return base64.urlsafe_b64decode((text + padding).encode("ascii"))


def _get_signing_secret() -> bytes:
    """Return the HMAC signing key from env, local key file, or process-random fallback."""
    global _CACHED_SECRET
    env_secret = os.environ.get("AUTH_SECRET_KEY") or os.environ.get("FLASK_SECRET_KEY")
    if env_secret:
        return env_secret.encode("utf-8")

    with _SECRET_LOCK:
        if _CACHED_SECRET is not None:
            return _CACHED_SECRET

        # Try reading or creating a persistent local key file so dev restarts keep sessions valid.
        try:
            if os.path.exists(_SECRET_FILE_PATH):
                with open(_SECRET_FILE_PATH, "r", encoding="utf-8") as f:
                    raw = f.read().strip()
                if len(raw) >= 32:
                    _CACHED_SECRET = raw.encode("utf-8")
                    return _CACHED_SECRET

            generated = secrets.token_urlsafe(48)
            with open(_SECRET_FILE_PATH, "w", encoding="utf-8") as f:
                f.write(generated)
            try:
                os.chmod(_SECRET_FILE_PATH, 0o600)
            except OSError:
                pass
            _CACHED_SECRET = generated.encode("utf-8")
            return _CACHED_SECRET
        except OSError:
            # Read-only filesystem (e.g. serverless): fall back to ephemeral process secret.
            _CACHED_SECRET = secrets.token_bytes(32)
            return _CACHED_SECRET


def hash_password(password: str) -> str:
    """Hash a plaintext password using scrypt (with PBKDF2 fallback) and a random 16-byte salt."""
    if not isinstance(password, str) or not password:
        raise ValueError("Password must be a non-empty string.")

    salt = secrets.token_bytes(16)
    pwd_bytes = password.encode("utf-8")

    if hasattr(hashlib, "scrypt"):
        dk = hashlib.scrypt(
            pwd_bytes,
            salt=salt,
            n=_SCRYPT_N,
            r=_SCRYPT_R,
            p=_SCRYPT_P,
            dklen=_SCRYPT_DKLEN,
        )
        return (
            f"scrypt${_SCRYPT_N}${_SCRYPT_R}${_SCRYPT_P}"
            f"${_b64url_encode(salt)}${_b64url_encode(dk)}"
        )

    dk = hashlib.pbkdf2_hmac("sha256", pwd_bytes, salt, _PBKDF2_ITERS, dklen=32)
    return f"pbkdf2_sha256${_PBKDF2_ITERS}${_b64url_encode(salt)}${_b64url_encode(dk)}"


def verify_password(password: str, stored_hash: str) -> bool:
    """Verify a plaintext password against a stored scrypt or pbkdf2_sha256 hash."""
    if not isinstance(password, str) or not isinstance(stored_hash, str) or not password or not stored_hash:
        return False

    try:
        parts = stored_hash.split("$")
        algo = parts[0]
        pwd_bytes = password.encode("utf-8")

        if algo == "scrypt" and len(parts) == 6:
            n = int(parts[1])
            r = int(parts[2])
            p = int(parts[3])
            salt = _b64url_decode(parts[4])
            expected = _b64url_decode(parts[5])
            derived = hashlib.scrypt(pwd_bytes, salt=salt, n=n, r=r, p=p, dklen=len(expected))
            return hmac.compare_digest(derived, expected)

        if algo == "pbkdf2_sha256" and len(parts) == 4:
            iters = int(parts[1])
            salt = _b64url_decode(parts[2])
            expected = _b64url_decode(parts[3])
            derived = hashlib.pbkdf2_hmac("sha256", pwd_bytes, salt, iters, dklen=len(expected))
            return hmac.compare_digest(derived, expected)
    except (ValueError, TypeError, hashlib.UnsupportedDigestmodError):
        return False

    return False


def create_session_token(
    user_id: int | str,
    email: str = "",
    ttl_seconds: int = SESSION_TTL_SECONDS,
    extra: Optional[Dict[str, Any]] = None,
) -> str:
    """Create an HMAC-SHA256 signed session token with expiration and unique jti."""
    now = int(time.time())
    payload: Dict[str, Any] = {
        "sub": str(user_id),
        "email": normalize_email(email) if email else "",
        "jti": secrets.token_hex(16),
        "iat": now,
        "exp": now + max(1, int(ttl_seconds)),
    }
    if extra:
        for k, v in extra.items():
            if k not in ("sub", "iat", "exp", "jti"):
                payload[k] = v

    header_b64 = _b64url_encode(b'{"alg":"HS256","typ":"MQS"}')
    payload_bytes = json.dumps(payload, separators=(",", ":"), sort_keys=True).encode("utf-8")
    payload_b64 = _b64url_encode(payload_bytes)
    signing_input = f"{header_b64}.{payload_b64}".encode("ascii")
    sig = hmac.new(_get_signing_secret(), signing_input, hashlib.sha256).digest()
    return f"{header_b64}.{payload_b64}.{_b64url_encode(sig)}"


def verify_session_token(token: str) -> Optional[Dict[str, Any]]:
    """Verify token signature and expiration; return decoded payload dict or None."""
    if not isinstance(token, str) or not token:
        return None

    parts = token.strip().split(".")
    if len(parts) != 3:
        return None

    header_b64, payload_b64, sig_b64 = parts
    try:
        signing_input = f"{header_b64}.{payload_b64}".encode("ascii")
        expected_sig = hmac.new(_get_signing_secret(), signing_input, hashlib.sha256).digest()
        provided_sig = _b64url_decode(sig_b64)
        if not hmac.compare_digest(expected_sig, provided_sig):
            return None

        payload = json.loads(_b64url_decode(payload_b64).decode("utf-8"))
        if not isinstance(payload, dict):
            return None

        exp = int(payload.get("exp", 0))
        if exp <= int(time.time()):
            return None

        if not payload.get("sub"):
            return None
        return payload
    except (ValueError, TypeError, json.JSONDecodeError, UnicodeDecodeError):
        return None


def normalize_email(email: str) -> str:
    """Normalize an email address by stripping whitespace and lowercasing."""
    return str(email or "").strip().lower()


def validate_email(email: str) -> Tuple[bool, str]:
    """Validate email format and length. Returns (is_valid, error_message)."""
    norm = normalize_email(email)
    if not norm:
        return False, "이메일을 입력해주세요."
    if len(norm) > 254:
        return False, "이메일 길이가 너무 깁니다 (최대 254자)."
    if ".." in norm or not _EMAIL_RE.fullmatch(norm):
        return False, "올바른 이메일 형식이 아닙니다."
    return True, ""


def validate_password(password: str) -> Tuple[bool, str]:
    """Validate password strength (8-128 chars, letter + digit/special char)."""
    if not isinstance(password, str) or not password:
        return False, "비밀번호를 입력해주세요."
    if "\x00" in password:
        return False, "비밀번호에 허용되지 않는 문자가 포함되어 있습니다."
    if len(password) < 8:
        return False, "비밀번호는 8자 이상이어야 합니다."
    if len(password) > 128:
        return False, "비밀번호는 128자 이하여야 합니다."
    if not _HAS_LETTER_RE.search(password) or not _HAS_DIGIT_OR_SYMBOL_RE.search(password):
        return False, "비밀번호는 영문자와 숫자 또는 특수문자를 각각 1개 이상 포함해야 합니다."
    return True, ""


def validate_nickname(nickname: str) -> Tuple[bool, str]:
    """Validate display nickname (2-24 chars, no HTML angle brackets or control chars)."""
    clean = str(nickname or "").strip()
    if not clean:
        return False, "닉네임을 입력해주세요."
    if len(clean) < 2 or len(clean) > 24:
        return False, "닉네임은 2자 이상 24자 이하로 입력해주세요."
    if any(ch in clean for ch in ("<", ">", "\x00", "\r", "\n")):
        return False, "닉네임에 사용할 수 없는 문자가 포함되어 있습니다."
    return True, ""


def check_rate_limit(
    key: str,
    max_attempts: int = 10,
    window_seconds: int = 60,
) -> Tuple[bool, int]:
    """
    Sliding-window in-memory rate limiter.

    Returns (allowed, retry_after_seconds).
    """
    global _RATE_LAST_PRUNE
    now = time.monotonic()
    cutoff = now - max(1, int(window_seconds))

    with _RATE_LOCK:
        if now - _RATE_LAST_PRUNE > 300:
            stale_keys = [k for k, ts_list in _RATE_BUCKETS.items() if not ts_list or ts_list[-1] < cutoff]
            for k in stale_keys:
                _RATE_BUCKETS.pop(k, None)
            _RATE_LAST_PRUNE = now

        bucket = _RATE_BUCKETS.get(key)
        if bucket is None:
            bucket = []
            _RATE_BUCKETS[key] = bucket

        # Drop expired timestamps
        while bucket and bucket[0] <= cutoff:
            bucket.pop(0)

        if len(bucket) >= max_attempts:
            retry_after = max(1, int(bucket[0] + window_seconds - now) + 1)
            return False, retry_after

        bucket.append(now)
        return True, 0


def reset_rate_limit(key: str) -> None:
    """Clear recorded attempts for a rate-limit key (e.g. after successful login)."""
    with _RATE_LOCK:
        _RATE_BUCKETS.pop(key, None)


def get_client_ip(req: Any) -> str:
    """Extract client IP address from Flask request safely."""
    if req is None:
        return "unknown"
    forwarded = ""
    try:
        forwarded = str(req.headers.get("X-Forwarded-For", "") or "").strip()
    except Exception:
        forwarded = ""
    if forwarded:
        return forwarded.split(",")[0].strip() or "unknown"
    return str(getattr(req, "remote_addr", None) or "unknown")


def get_cookie_options(
    is_secure: bool = False,
    max_age: int = SESSION_TTL_SECONDS,
) -> Dict[str, Any]:
    """Return secure cookie attributes for Flask response.set_cookie."""
    return {
        "httponly": True,
        "samesite": "Lax",
        "secure": bool(is_secure),
        "path": "/",
        "max_age": max(0, int(max_age)),
    }


def build_public_user(row: Optional[Dict[str, Any]]) -> Optional[Dict[str, Any]]:
    """Strip sensitive fields (password_hash) and shape user dict for frontend compatibility."""
    if not row:
        return None
    nickname = str(row.get("nickname") or "").strip()
    email = str(row.get("email") or "").strip()
    fallback_name = nickname or (email.split("@")[0] if "@" in email else "트레이더")
    return {
        "id": str(row.get("id", "")),
        "email": email,
        "nickname": fallback_name,
        "role": row.get("role") or "user",
        "provider": "local",
        "user_metadata": {
            "full_name": fallback_name,
            "name": fallback_name,
        },
        "created_at": row.get("created_at"),
        "last_login_at": row.get("last_login_at"),
    }
