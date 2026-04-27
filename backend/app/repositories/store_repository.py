from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.tables import stores


async def get_store_by_code(db: AsyncSession, store_code: str):
    result = await db.execute(select(stores).where(stores.c.store_code == store_code))
    return result.mappings().first()


async def get_store_by_id(db: AsyncSession, store_id: int):
    result = await db.execute(select(stores).where(stores.c.id == store_id))
    return result.mappings().first()
