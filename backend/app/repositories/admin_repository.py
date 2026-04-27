from datetime import datetime, timezone

from sqlalchemy import select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.tables import admins


async def get_admin_by_store_and_username(db: AsyncSession, store_id: int, username: str):
    result = await db.execute(
        select(admins).where(admins.c.store_id == store_id, admins.c.username == username)
    )
    return result.mappings().first()


async def increment_login_attempts(db: AsyncSession, admin_id: int):
    await db.execute(
        update(admins).where(admins.c.id == admin_id).values(
            login_attempts=admins.c.login_attempts + 1
        )
    )


async def reset_login_attempts(db: AsyncSession, admin_id: int):
    await db.execute(
        update(admins).where(admins.c.id == admin_id).values(login_attempts=0, locked_until=None)
    )


async def lock_account(db: AsyncSession, admin_id: int, locked_until: datetime):
    await db.execute(
        update(admins).where(admins.c.id == admin_id).values(locked_until=locked_until)
    )
