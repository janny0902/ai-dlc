"""Payment service with simulated payment gateway."""

import random
import uuid

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import BadRequestException, ConflictException, NotFoundException
from app.repositories import order_repository, payment_repository


async def process_payment(db: AsyncSession, order_id: int, payment_method: str) -> dict:
    """Process payment for an order (simulated gateway)."""
    # Validate order
    order = await order_repository.get_order_by_id(db, order_id)
    if not order:
        raise NotFoundException("Order not found")
    if order["is_archived"]:
        raise BadRequestException("Cannot pay for archived order")

    # Check duplicate
    existing = await payment_repository.get_successful_payment_by_order(db, order_id)
    if existing:
        raise ConflictException("Payment already completed for this order")

    amount = int(order["total_amount"])

    # Create payment record (pending)
    payment_id = await payment_repository.create_payment(db, {
        "order_id": order_id,
        "payment_method": payment_method,
        "amount": amount,
        "status": "pending",
    })

    # Simulate payment gateway (90% success)
    success = random.random() < 0.9
    transaction_id = str(uuid.uuid4()) if success else None
    status = "success" if success else "failed"

    await payment_repository.update_payment_status(db, payment_id, status, transaction_id)

    return {
        "id": payment_id,
        "order_id": order_id,
        "payment_method": payment_method,
        "amount": amount,
        "status": status,
        "transaction_id": transaction_id,
    }
