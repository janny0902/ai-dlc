from datetime import datetime

from pydantic import BaseModel, Field


class PaymentRequest(BaseModel):
    order_id: int
    payment_method: str = Field(default="card", pattern="^card$")


class PaymentResponse(BaseModel):
    id: int
    order_id: int
    payment_method: str
    amount: int
    status: str
    transaction_id: str | None = None
    created_at: datetime
