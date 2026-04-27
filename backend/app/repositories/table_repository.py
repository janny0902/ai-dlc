import uuid
from datetime import datetime, timezone

from sqlalchemy import insert, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.tables import tables_table


async def get_tables_by_store(db: AsyncSession, store_id: int):
    result = await db.execute(
        select(tables_table)
        .where(tables_table.c.store_id == store_id)
        .order_by(tables_table.c.table_number)
    )
    return result.mappings().all()


async def get_table_by_id(db: AsyncSession, table_id: int):
    result = await db.execute(select(tables_table).where(tables_table.c.id == table_id))
    return result.mappings().first()


async def get_table_by_store_and_number(db: AsyncSession, store_id: int, table_number: int):
    result = await db.execute(
        select(tables_table).where(
            tables_table.c.store_id == store_id,
            tables_table.c.table_number == table_number,
        )
    )
    return result.mappings().first()


async def create_or_update_table(db: AsyncSession, store_id: int, table_number: int, password_hash: str):
    existing = await get_table_by_store_and_number(db, store_id, table_number)
    if existing:
        await db.execute(
            update(tables_table)
            .where(tables_table.c.id == existing["id"])
            .values(password_hash=password_hash)
        )
        return existing["id"]
    result = await db.execute(
        insert(tables_table)
        .values(store_id=store_id, table_number=table_number, password_hash=password_hash)
        .returning(tables_table.c.id)
    )
    return result.scalar_one()


async def start_session(db: AsyncSession, table_id: int) -> str:
    """Start a new session for a table. Returns the new session_id."""
    new_session_id = uuid.uuid4()
    await db.execute(
        update(tables_table)
        .where(tables_table.c.id == table_id)
        .values(current_session_id=new_session_id, session_started_at=datetime.now(timezone.utc))
    )
    return str(new_session_id)


async def reset_session(db: AsyncSession, table_id: int):
    """Reset table session (clear session_id and started_at)."""
    await db.execute(
        update(tables_table)
        .where(tables_table.c.id == table_id)
        .values(current_session_id=None, session_started_at=None)
    )
