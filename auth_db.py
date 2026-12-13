"""SQLite database layer for local user accounts and token revocation."""

from __future__ import annotations

import datetime
import os
import sqlite3
import threading
from contextlib import contextmanager
from typing import Iterator

_BASE_DIR = os.path.dirname(os.path.abspath(__file__))
_DEFAULT_DB_PATH = os.path.join(_BASE_DIR, "data", "users.db")
_DB_LOCK = threading.RLock()
_INITIALIZED_PATHS: set[str] = set()


class DuplicateEmailError(ValueError):
    """Raised when attempting to register an email that already exists."""


def _utc_now_iso() -> str:
    return datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat()


def get_db_path() -> str:
    """Return the configured SQLite database path, ensuring its directory exists."""
    configured = os.environ.get("AUTH_DB_PATH", "").strip()
    target = configured or _DEFAULT_DB_PATH
    parent = os.path.dirname(os.path.abspath(target))
    try:
        os.makedirs(parent, exist_ok=True)
        return target
    except OSError:
        # Fallback for read-only serverless filesystems
        fallback = os.path.join("/tmp", "users.db")
        os.makedirs(os.path.dirname(fallback), exist_ok=True)
        return fallback


def _connect(db_path: str) -> sqlite3.Connection:
    conn = sqlite3.connect(db_path, timeout=10.0, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL;")
    conn.execute("PRAGMA foreign_keys=ON;")
    return conn


def init_db(db_path: str | None = None) -> str:
    """Create auth tables and indexes if they do not exist."""
    path = db_path or get_db_path()
    with _DB_LOCK:
        if path in _INITIALIZED_PATHS and os.path.exists(path):
            return path
        conn = _connect(path)
        try:
            conn.executescript(
                """
                CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    email TEXT NOT NULL UNIQUE,
                    nickname TEXT NOT NULL,
                    password_hash TEXT NOT NULL,
                    role TEXT NOT NULL DEFAULT 'user',
                    created_at TEXT NOT NULL,
                    updated_at TEXT NOT NULL,
                    last_login_at TEXT,
                    is_active INTEGER NOT NULL DEFAULT 1
                );

                CREATE TABLE IF NOT EXISTS revoked_tokens (
                    jti TEXT PRIMARY KEY,
                    user_id INTEGER,
                    expires_at INTEGER NOT NULL DEFAULT 0,
                    revoked_at TEXT NOT NULL
                );

                CREATE INDEX IF NOT EXISTS idx_revoked_tokens_expires_at
                    ON revoked_tokens (expires_at);
                """
            )
            conn.commit()
            _INITIALIZED_PATHS.add(path)
        finally:
            conn.close()
    return path


@contextmanager
def get_connection() -> Iterator[sqlite3.Connection]:
    """Yield an initialized SQLite connection and close it on exit."""
    path = init_db()
    conn = _connect(path)
    try:
        yield conn
    finally:
        conn.close()


def _row_to_dict(row: sqlite3.Row | None) -> dict | None:
    if row is None:
        return None
    return dict(row)


def create_user(
    email: str,
    password_hash: str,
    nickname: str,
    role: str = "user",
) -> dict:
    """Insert a new active user and return the stored row as a dict."""
    norm_email = (email or "").strip().lower()
    clean_nick = (nickname or "").strip()
    now = _utc_now_iso()
    with _DB_LOCK:
        with get_connection() as conn:
            try:
                cur = conn.execute(
                    """
                    INSERT INTO users (
                        email, nickname, password_hash, role,
                        created_at, updated_at, last_login_at, is_active
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, 1)
                    """,
                    (norm_email, clean_nick, password_hash, role, now, now, now),
                )
                conn.commit()
                row = conn.execute(
                    "SELECT * FROM users WHERE id = ?",
                    (cur.lastrowid,),
                ).fetchone()
                return dict(row)
            except sqlite3.IntegrityError as exc:
                raise DuplicateEmailError("이미 가입된 이메일입니다.") from exc


def get_user_by_email(email: str) -> dict | None:
    """Fetch a user row by normalized email, or None if not found."""
    norm_email = (email or "").strip().lower()
    if not norm_email:
        return None
    with get_connection() as conn:
        row = conn.execute(
            "SELECT * FROM users WHERE email = ?",
            (norm_email,),
        ).fetchone()
        return _row_to_dict(row)


def get_user_by_id(user_id: int | str) -> dict | None:
    """Fetch a user row by primary key id, or None if not found."""
    try:
        uid = int(user_id)
    except (TypeError, ValueError):
        return None
    with get_connection() as conn:
        row = conn.execute(
            "SELECT * FROM users WHERE id = ?",
            (uid,),
        ).fetchone()
        return _row_to_dict(row)


def update_last_login(user_id: int | str) -> dict | None:
    """Update last_login_at and updated_at timestamps for a user."""
    try:
        uid = int(user_id)
    except (TypeError, ValueError):
        return None
    now = _utc_now_iso()
    with _DB_LOCK:
        with get_connection() as conn:
            conn.execute(
                """
                UPDATE users
                SET last_login_at = ?, updated_at = ?
                WHERE id = ?
                """,
                (now, now, uid),
            )
            conn.commit()
            row = conn.execute(
                "SELECT * FROM users WHERE id = ?",
                (uid,),
            ).fetchone()
            return _row_to_dict(row)


def revoke_token(
    jti: str,
    user_id: int | str | None = None,
    expires_at: int = 0,
) -> None:
    """Record a JWT/session token jti as revoked and prune expired entries."""
    clean_jti = (jti or "").strip()
    if not clean_jti:
        return
    uid: int | None = None
    if user_id is not None:
        try:
            uid = int(user_id)
        except (TypeError, ValueError):
            uid = None
    now_ts = int(datetime.datetime.now(datetime.timezone.utc).timestamp())
    now_iso = _utc_now_iso()
    with _DB_LOCK:
        with get_connection() as conn:
            conn.execute(
                "DELETE FROM revoked_tokens WHERE expires_at > 0 AND expires_at < ?",
                (now_ts,),
            )
            conn.execute(
                """
                INSERT OR REPLACE INTO revoked_tokens (jti, user_id, expires_at, revoked_at)
                VALUES (?, ?, ?, ?)
                """,
                (clean_jti, uid, int(expires_at or 0), now_iso),
            )
            conn.commit()


def is_token_revoked(jti: str) -> bool:
    """Return True if the given token jti has been revoked."""
    clean_jti = (jti or "").strip()
    if not clean_jti:
        return False
    with get_connection() as conn:
        row = conn.execute(
            "SELECT 1 FROM revoked_tokens WHERE jti = ? LIMIT 1",
            (clean_jti,),
        ).fetchone()
        return row is not None
