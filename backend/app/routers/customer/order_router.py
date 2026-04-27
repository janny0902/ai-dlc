from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.schemas.order_schema import CreateOrderRequest, OrderResponse
from app.services import order_service

router = APIRouter(prefix="/api/stores/{store_id}", tags=["Customer - Order"])


@router.post("/orders", response_model=dict)
async def create_order(
    store_id: int,
    request: CreateOrderRequest,
    db: AsyncSession = Depends(get_db),
):
    """Create a new order with items."""
    items = [{"menu_id": i.menu_id, "quantity": i.quantity} for i in request.items]
    return await order_service.create_order(
        db, store_id, request.table_id, request.session_id, items
    )


@router.get("/tables/{table_id}/orders", response_model=list[dict])
async def get_session_orders(
    store_id: int,
    table_id: int,
    session_id: str,
    db: AsyncSession = Depends(get_db),
):
    """Get all orders for the current table session."""
    return await order_service.get_orders_by_session(db, store_id, table_id, session_id)
