from sqlalchemy import extract, func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.tables import orders, payments


async def get_daily_sales(db: AsyncSession, store_id: int, date_from: str, date_to: str):
    result = await db.execute(
        select(
            func.date(payments.c.created_at).label("date"),
            func.sum(payments.c.amount).label("total_sales"),
            func.count().label("order_count"),
        )
        .join(orders, payments.c.order_id == orders.c.id)
        .where(
            orders.c.store_id == store_id,
            payments.c.status == "success",
            func.date(payments.c.created_at) >= date_from,
            func.date(payments.c.created_at) <= date_to,
        )
        .group_by(func.date(payments.c.created_at))
        .order_by(func.date(payments.c.created_at))
    )
    return result.mappings().all()


async def get_monthly_sales(db: AsyncSession, store_id: int, year: int):
    result = await db.execute(
        select(
            extract("month", payments.c.created_at).label("month"),
            func.sum(payments.c.amount).label("total_sales"),
            func.count().label("order_count"),
        )
        .join(orders, payments.c.order_id == orders.c.id)
        .where(
            orders.c.store_id == store_id,
            payments.c.status == "success",
            extract("year", payments.c.created_at) == year,
        )
        .group_by(extract("month", payments.c.created_at))
        .order_by(extract("month", payments.c.created_at))
    )
    return result.mappings().all()
