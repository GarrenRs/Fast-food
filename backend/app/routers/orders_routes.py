from __future__ import annotations

from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session as DbSession

from ..auth import get_current_user
from ..db import get_db
from ..models import MenuItem, Order, OrderItem, OrderMode, OrderStatus
from ..schemas import CreateOrderRequest, OrderOut, UpdateOrderStatusRequest
from ..realtime import hub

router = APIRouter(tags=["orders"])


def _order_to_out(order: Order) -> OrderOut:
    return OrderOut(
        id=order.id,
        order_number=order.order_number,
        mode=order.mode.value,
        status=order.status.value,
        customer_name=order.customer_name,
        customer_phone=order.customer_phone,
        address=order.address,
        table_number=order.table_number,
        notes=order.notes,
        total_price=float(order.total_price),
        created_at=order.created_at,
        accepted_at=order.accepted_at,
        completed_at=order.completed_at,
        items=[
            {
                "id": i.id,
                "menu_item_id": i.menu_item_id,
                "name": i.name,
                "unit_price": float(i.unit_price),
                "quantity": i.quantity,
                "line_total": float(i.line_total),
            }
            for i in order.items
        ],
    )


@router.post("/orders", response_model=OrderOut)
async def create_order(
    payload: CreateOrderRequest,
    db: DbSession = Depends(get_db),
):
    if not payload.items:
        raise HTTPException(status_code=400, detail="Order must contain items")

    max_no = db.query(func.max(Order.order_number)).scalar() or 1000
    order_number = int(max_no) + 1

    order = Order(
        order_number=order_number,
        mode=OrderMode(payload.mode),
        status=OrderStatus.new,
        customer_name=payload.customer.name,
        customer_phone=payload.customer.phone,
        address=payload.customer.address,
        table_number=payload.customer.table_number,
        notes=payload.customer.notes,
    )

    total = 0.0
    items: list[OrderItem] = []
    for it in payload.items:
        unit_price = float(it.unit_price)
        qty = int(it.quantity)
        line_total = unit_price * qty
        total += line_total

        menu_item_id = it.menu_item_id
        if menu_item_id is not None:
            mi = db.query(MenuItem).filter(MenuItem.id == menu_item_id).first()
            if mi is None:
                menu_item_id = None

        items.append(
            OrderItem(
                menu_item_id=menu_item_id,
                name=it.name,
                unit_price=unit_price,
                quantity=qty,
                line_total=line_total,
            )
        )

    order.total_price = total
    order.items = items

    db.add(order)
    db.commit()
    db.refresh(order)

    out = _order_to_out(order)
    try:
        await hub.broadcast({"type": "order_created", "order": out.model_dump()})
    except Exception:
        pass

    return out


@router.get("/admin/orders", response_model=list[OrderOut])
def list_orders(
    status_filter: str | None = None,
    db: DbSession = Depends(get_db),
    _user=Depends(get_current_user),
):
    q = db.query(Order).order_by(Order.created_at.desc())
    if status_filter:
        q = q.filter(Order.status == OrderStatus(status_filter))
    orders = q.all()
    return [_order_to_out(o) for o in orders]


@router.patch("/admin/orders/{order_id}/status", response_model=OrderOut)
async def update_order_status(
    order_id: int,
    payload: UpdateOrderStatusRequest,
    db: DbSession = Depends(get_db),
    _user=Depends(get_current_user),
):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    new_status = OrderStatus(payload.status)
    order.status = new_status

    if new_status == OrderStatus.accepted and order.accepted_at is None:
        order.accepted_at = datetime.utcnow()
    if new_status == OrderStatus.completed and order.completed_at is None:
        order.completed_at = datetime.utcnow()

    db.commit()
    db.refresh(order)

    out = _order_to_out(order)
    try:
        await hub.broadcast({"type": "order_updated", "order": out.model_dump()})
    except Exception:
        pass

    return out
