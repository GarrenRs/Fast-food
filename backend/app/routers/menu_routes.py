from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session as DbSession

from ..auth import get_current_user
from ..db import get_db
from ..models import MenuItem
from ..schemas import MenuItemCreate, MenuItemOut, MenuItemUpdate

router = APIRouter(tags=["menu"])


@router.get("/menu", response_model=list[MenuItemOut])
def public_menu(db: DbSession = Depends(get_db)):
    items = (
        db.query(MenuItem)
        .filter(MenuItem.is_active.is_(True), MenuItem.is_available.is_(True))
        .order_by(MenuItem.id.desc())
        .all()
    )
    return items


@router.get("/admin/menu", response_model=list[MenuItemOut])
def admin_menu(db: DbSession = Depends(get_db), _user=Depends(get_current_user)):
    items = db.query(MenuItem).order_by(MenuItem.id.desc()).all()
    return items


@router.post("/admin/menu", response_model=MenuItemOut)
def create_menu_item(payload: MenuItemCreate, db: DbSession = Depends(get_db), _user=Depends(get_current_user)):
    item = MenuItem(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.patch("/admin/menu/{item_id}", response_model=MenuItemOut)
def update_menu_item(item_id: int, payload: MenuItemUpdate, db: DbSession = Depends(get_db), _user=Depends(get_current_user)):
    item = db.query(MenuItem).filter(MenuItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Menu item not found")

    data = payload.model_dump(exclude_unset=True)
    for k, v in data.items():
        setattr(item, k, v)

    db.commit()
    db.refresh(item)
    return item


@router.delete("/admin/menu/{item_id}")
def delete_menu_item(item_id: int, db: DbSession = Depends(get_db), _user=Depends(get_current_user)):
    item = db.query(MenuItem).filter(MenuItem.id == item_id).first()
    if not item:
        return {"ok": True}
    db.delete(item)
    db.commit()
    return {"ok": True}
