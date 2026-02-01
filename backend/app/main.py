from __future__ import annotations

import os
from pathlib import Path

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from sqlalchemy.orm import Session as DbSession

from .config import settings
from .db import Base, SessionLocal, engine
from .models import AdminUser
from .routers.auth_routes import router as auth_router
from .routers.menu_routes import router as menu_router
from .routers.orders_routes import router as orders_router
from .realtime import hub
from .security import hash_password

app = FastAPI(title="Saree API")


def _parse_origins() -> list[str]:
    raw = settings.ALLOWED_ORIGINS.strip()
    if not raw:
        return []
    return [o.strip() for o in raw.split(",") if o.strip()]


origins = _parse_origins()
if origins:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )


@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)

    db: DbSession = SessionLocal()
    try:
        existing = db.query(AdminUser).filter(AdminUser.username == settings.ADMIN_USERNAME).first()
        if not existing:
            db.add(
                AdminUser(
                    username=settings.ADMIN_USERNAME,
                    password_hash=hash_password(settings.ADMIN_PASSWORD),
                )
            )
            db.commit()
        else:
            existing.password_hash = hash_password(settings.ADMIN_PASSWORD)
            db.commit()
    finally:
        db.close()


app.include_router(auth_router)
app.include_router(menu_router)
app.include_router(orders_router)


@app.websocket("/ws/kitchen")
async def ws_kitchen(ws: WebSocket):
    await hub.connect(ws)
    try:
        while True:
            await ws.receive_text()
    except WebSocketDisconnect:
        await hub.disconnect(ws)


STATIC_DIR = Path(__file__).resolve().parents[2] / "dist"
if STATIC_DIR.exists():
    from fastapi.responses import FileResponse

    app.mount("/assets", StaticFiles(directory=STATIC_DIR / "assets"), name="assets")

    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        file_path = STATIC_DIR / full_path
        if file_path.is_file():
            return FileResponse(file_path)
        if full_path.startswith("admin"):
            return FileResponse(STATIC_DIR / "admin.html")
        return FileResponse(STATIC_DIR / "index.html")
