from pydantic import BaseModel


class DailySalesResponse(BaseModel):
    date: str
    total_sales: int
    order_count: int


class MonthlySalesResponse(BaseModel):
    month: int
    total_sales: int
    order_count: int
