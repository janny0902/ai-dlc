from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.schemas.payment_schema import PaymentRequest, PaymentResponse
from app.services import payment_service

router = APIRouter(prefix="/api/payments", tags=["Customer - Payment"])


@router.post("", response_model=dict)
async def process_payment(
    request: PaymentRequest,
    db: AsyncSession = Depends(get_db),
):
    """Process payment for an order (simulated)."""
    return await payment_service.process_payment(db, request.order_id, request.payment_method)
