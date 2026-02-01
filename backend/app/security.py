from __future__ import annotations

import secrets
from datetime import datetime, timedelta, timezone

import bcrypt

from .config import settings


def hash_password(password: str) -> str:
    salt = bcrypt.gensalt(rounds=settings.BCRYPT_ROUNDS)
    return bcrypt.hashpw(password.encode('utf-8'), salt).decode('utf-8')


def verify_password(password: str, password_hash: str) -> bool:
    return bcrypt.checkpw(password.encode('utf-8'), password_hash.encode('utf-8'))


def new_session_token() -> str:
    return secrets.token_urlsafe(48)


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


def expires_in(hours: int = 24 * 14) -> datetime:
    return utcnow() + timedelta(hours=hours)
