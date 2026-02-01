from __future__ import annotations

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


class LoginRequest(BaseModel):
    username: str
    password: str


class MeResponse(BaseModel):
    id: int
    username: str


class MenuItemBase(BaseModel):
    name: str
    description: str = ""
    category: str
    price: float
    image_url: str = ""
    is_available: bool = True
    is_active: bool = True


class MenuItemCreate(MenuItemBase):
    pass


class MenuItemUpdate(BaseModel):
    name: str | None = None
    description: str | None = None
    category: str | None = None
    price: float | None = None
    image_url: str | None = None
    is_available: bool | None = None
    is_active: bool | None = None


class MenuItemOut(MenuItemBase):
    id: int
    created_at: datetime
    updated_at: datetime


class OrderItemIn(BaseModel):
    menu_item_id: int | None = None
    name: str
    unit_price: float
    quantity: int = Field(ge=1)


class CustomerIn(BaseModel):
    name: str = ""
    phone: str = ""
    address: str = ""
    table_number: str = ""
    notes: str = ""


OrderMode = Literal["dine-in", "takeaway", "delivery"]
OrderStatus = Literal["NEW", "ACCEPTED", "COOKING", "READY", "COMPLETED", "CANCELED"]


class CreateOrderRequest(BaseModel):
    mode: OrderMode
    customer: CustomerIn = CustomerIn()
    items: list[OrderItemIn]


class OrderItemOut(BaseModel):
    id: int
    menu_item_id: int | None
    name: str
    unit_price: float
    quantity: int
    line_total: float


class OrderOut(BaseModel):
    id: int
    order_number: int
    mode: str
    status: str

    customer_name: str
    customer_phone: str
    address: str
    table_number: str
    notes: str

    total_price: float
    created_at: datetime
    accepted_at: datetime | None
    completed_at: datetime | None

    items: list[OrderItemOut]


class UpdateOrderStatusRequest(BaseModel):
    status: OrderStatus
