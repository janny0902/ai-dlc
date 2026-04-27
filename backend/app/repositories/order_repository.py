from datetime import datetime, timezone

from sqlalchemy import delete, func, insert, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.tables import order_items, orders, payments


async def create_order(db: AsyncSession, data: dict) -> int:
    result = await db.execute(insert(orders).values(**data).returning(orders.c.id))
    return result.scalar_one()


async def create_order_items(db: AsyncSession, items: list[dict]):
    await db.execute(insert(order_items).values(items))


async def get_order_by_id(db: AsyncSession, order_id: int):
    result = await db.execute(select(orders).where(orders.c.id == order_id))
    return result.mappings().first()


async def get_order_items_by_order(db: AsyncSession, order_id: int):
    result = await db.execute(
        select(order_items).where(order_items.c.order_id == order_id)
    )
    return result.mappings().all()


async def get_orders_by_session(db: AsyncSession, store_id: int, table_id: int, session_id: str):
    result = await db.execute(
        select(orders)
        .where(
            orders.c.store_id == store_id,
            orders.c.table_id == table_id,
            orders.c.session_id == session_id,
            orders.c.is_archived == False,
        )
        .order_by(orders.c.created_at)
    )
    return result.mappings().all()


async def get_active_orders_by_store(db: AsyncSession, store_id: int):
    result = await db.execute(
        select(orders)
        .where(orders.c.store_id == store_id, orders.c.is_archived == False)
        .order_by(orders.c.created_at.desc())
    )
    return result.mappings().all()


async def update_order_status(db: AsyncSession, order_id: int, status: str):
    await db.execute(
        update(orders)
        .where(orders.c.id == order_id)
        .values(status=status, updated_at=datetime.now(timezone.utc))
    )


async def delete_order(db: AsyncSession, order_id: int):
    # Delete payment first (if exists)
    await db.execute(delete(payments).where(payments.c.order_id == order_id))
    # order_items cascade-deleted automatically
    await db.execute(delete(orders).where(orders.c.id == order_id))


async def archive_orders_by_session(db: AsyncSession, store_id: int, session_id: str):
    now = datetime.now(timezone.utc)
    await db.execute(
        update(orders)
        .where(orders.c.store_id == store_id, orders.c.session_id == session_id, orders.c.is_archived == False)
        .values(is_archived=True, archived_at=now)
    )


async def get_archived_orders(db: AsyncSession, store_id: int, table_id: int, date_from=None, date_to=None):
    query = (
        select(orders)
        .where(orders.c.store_id == store_id, orders.c.table_id == table_id, orders.c.is_archived == True)
    )
    if date_from:
        query = query.where(orders.c.archived_at >= date_from)
    if date_to:
        query = query.where(orders.c.archived_at <= date_to)
    query = query.order_by(orders.c.archived_at.desc())
    result = await db.execute(query)
    return result.mappings().all()


async def get_next_order_number(db: AsyncSession, store_id: int, store_code: str) -> str:
    today = datetime.now(timezone.utc).strftime("%Y%m%d")
    prefix = f"{store_code}-{today}-"
    result = await db.execute(
        select(func.count()).where(
            orders.c.store_id == store_id,
            orders.c.order_number.like(f"{prefix}%"),
        )
    )
    count = result.scalar_one()
    return f"{prefix}{count + 1:03d}"
