from datetime import datetime

from pydantic import BaseModel, Field

from app.schemas.order_schema import OrderResponse


class TableSetupRequest(BaseModel):
    store_id: int
    table_number: int = Field(..., gt=0)
    password: str = Field(..., min_length=1)


class TableSetupResponse(BaseModel):
    table_id: int
    table_number: int
    message: str


class TableResponse(BaseModel):
    id: int
    table_number: int
    current_session_id: str | None = None
    session_started_at: datetime | None = None


class OrderHistoryResponse(BaseModel):
    orders: list[OrderResponse]
    archived_at: datetime | None = None
