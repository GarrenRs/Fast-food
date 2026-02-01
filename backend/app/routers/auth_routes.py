from __future__ import annotations

from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session as DbSession

from ..auth import clear_session_cookie, get_current_user, login_user
from ..db import get_db
from ..schemas import LoginRequest, MeResponse

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login", response_model=MeResponse)
def login(payload: LoginRequest, response: Response, db: DbSession = Depends(get_db)):
    user = login_user(response=response, db=db, username=payload.username, password=payload.password)
    return MeResponse(id=user.id, username=user.username)


@router.post("/logout")
def logout(response: Response):
    clear_session_cookie(response)
    return {"ok": True}


@router.get("/me", response_model=MeResponse)
def me(user=Depends(get_current_user)):
    return MeResponse(id=user.id, username=user.username)
