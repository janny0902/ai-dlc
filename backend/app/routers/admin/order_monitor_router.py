from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.auth import get_current_admin
from app.core.sse import sse_manager
from app.database import get_db
from app.schemas.order_schema import OrderStatusUpdateRequest, TableOrderSummary
from app.services import order_service

router = APIRouter(prefix="/api/admin", tags=["Admin - Order Monitor"])


@router.get("/stores/{store_id}/orders", response_model=list[TableOrderSummary])
async def get_order_dashboard(
    store_id: int,
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Get order summary grouped by table for dashboard."""
    return await order_service.get_table_order_summary(db, store_id)


@router.get("/stores/{store_id}/orders/stream")
async def order_stream(
    store_id: int,
    admin: dict = Depends(get_current_admin),
):
    """SSE stream for real-time order updates."""
    return StreamingResponse(
        sse_manager.subscribe(store_id),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "Connection": "keep-alive"},
    )


@router.patch("/orders/{order_id}/status")
async def update_order_status(
    order_id: int,
    request: OrderStatusUpdateRequest,
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Update order status (pending -> preparing -> completed)."""
    await order_service.update_order_status(db, admin["store_id"], order_id, request.status)
    return {"message": "Status updated"}


@router.delete("/orders/{order_id}")
async def delete_order(
    order_id: int,
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Delete an order (admin override)."""
    await order_service.delete_order(db, admin["store_id"], order_id)
    return {"message": "Order deleted"}
