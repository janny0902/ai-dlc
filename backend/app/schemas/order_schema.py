from datetime import datetime

from pydantic import BaseModel, Field


class OrderItemRequest(BaseModel):
    menu_id: int
    quantity: int = Field(..., gt=0)


class CreateOrderRequest(BaseModel):
    table_id: int
    session_id: str | None = None
    items: list[OrderItemRequest] = Field(..., min_length=1)


class OrderItemResponse(BaseModel):
    id: int
    menu_id: int
    menu_name: str
    quantity: int
    unit_price: int


class OrderResponse(BaseModel):
    id: int
    order_number: str
    status: str
    total_amount: int
    items: list[OrderItemResponse] = []
    payment_status: str | None = None
    created_at: datetime


class TableOrderSummary(BaseModel):
    table_id: int
    table_number: int
    current_session_id: str | None = None
    total_amount: int = 0
    order_count: int = 0
    recent_orders: list[OrderResponse] = []


class OrderStatusUpdateRequest(BaseModel):
    status: str = Field(..., pattern="^(preparing|completed)$")
