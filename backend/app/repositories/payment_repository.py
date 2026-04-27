from sqlalchemy import insert, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.tables import payments


async def get_payment_by_order(db: AsyncSession, order_id: int):
    result = await db.execute(
        select(payments).where(payments.c.order_id == order_id)
    )
    return result.mappings().first()


async def get_successful_payment_by_order(db: AsyncSession, order_id: int):
    result = await db.execute(
        select(payments).where(
            payments.c.order_id == order_id, payments.c.status == "success"
        )
    )
    return result.mappings().first()


async def create_payment(db: AsyncSession, data: dict) -> int:
    result = await db.execute(insert(payments).values(**data).returning(payments.c.id))
    return result.scalar_one()


async def update_payment_status(db: AsyncSession, payment_id: int, status: str, transaction_id: str | None = None):
    values = {"status": status}
    if transaction_id:
        values["transaction_id"] = transaction_id
    await db.execute(update(payments).where(payments.c.id == payment_id).values(**values))
