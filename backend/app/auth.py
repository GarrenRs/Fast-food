from __future__ import annotations

from datetime import datetime

from fastapi import Depends, HTTPException, Request, Response, status
from sqlalchemy.orm import Session as DbSession

from .config import settings
from .db import get_db
from .models import AdminUser, Session
from .security import expires_in, new_session_token, verify_password


def _session_cookie_params() -> dict:
    params: dict = {
        "httponly": True,
        "secure": bool(settings.COOKIE_SECURE),
        "samesite": settings.COOKIE_SAMESITE,
        "path": "/",
    }
    if settings.COOKIE_DOMAIN:
        params["domain"] = settings.COOKIE_DOMAIN
    return params


def set_session_cookie(response: Response, token: str, expires_at: datetime) -> None:
    response.set_cookie(
        key=settings.SESSION_COOKIE_NAME,
        value=token,
        expires=int(expires_at.timestamp()),
        **_session_cookie_params(),
    )


def clear_session_cookie(response: Response) -> None:
    response.delete_cookie(
        key=settings.SESSION_COOKIE_NAME,
        path="/",
        domain=settings.COOKIE_DOMAIN or None,
    )


def get_current_user(
    request: Request,
    db: DbSession = Depends(get_db),
) -> AdminUser:
    token = request.cookies.get(settings.SESSION_COOKIE_NAME)
    if not token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")

    session = db.query(Session).filter(Session.token == token).first()
    if not session:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid session")

    if session.expires_at <= datetime.utcnow():
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Session expired")

    user = db.query(AdminUser).filter(AdminUser.id == session.user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid session")
    return user


def login_user(
    *,
    response: Response,
    db: DbSession,
    username: str,
    password: str,
) -> AdminUser:
    user = db.query(AdminUser).filter(AdminUser.username == username).first()
    if not user or not verify_password(password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

    token = new_session_token()
    exp = expires_in()

    db.add(Session(token=token, user_id=user.id, expires_at=exp.replace(tzinfo=None)))
    user.last_login = datetime.utcnow()
    db.commit()

    set_session_cookie(response, token, exp)
    return user
