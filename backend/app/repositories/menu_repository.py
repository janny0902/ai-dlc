from sqlalchemy import delete, insert, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.tables import categories, menus


async def get_categories_by_store(db: AsyncSession, store_id: int):
    result = await db.execute(
        select(categories)
        .where(categories.c.store_id == store_id)
        .order_by(categories.c.sort_order)
    )
    return result.mappings().all()


async def get_menus_by_store(db: AsyncSession, store_id: int, category_id: int | None = None, available_only: bool = True):
    query = select(menus).where(menus.c.store_id == store_id)
    if category_id:
        query = query.where(menus.c.category_id == category_id)
    if available_only:
        query = query.where(menus.c.is_available == True)
    query = query.order_by(menus.c.sort_order)
    result = await db.execute(query)
    return result.mappings().all()


async def get_menu_by_id(db: AsyncSession, menu_id: int):
    result = await db.execute(select(menus).where(menus.c.id == menu_id))
    return result.mappings().first()


async def get_menu_detail(db: AsyncSession, store_id: int, menu_id: int):
    result = await db.execute(
        select(menus, categories.c.name.label("category_name"))
        .join(categories, menus.c.category_id == categories.c.id)
        .where(menus.c.id == menu_id, menus.c.store_id == store_id)
    )
    return result.mappings().first()


async def create_menu(db: AsyncSession, data: dict):
    result = await db.execute(insert(menus).values(**data).returning(menus))
    return result.mappings().first()


async def update_menu(db: AsyncSession, menu_id: int, data: dict):
    result = await db.execute(
        update(menus).where(menus.c.id == menu_id).values(**data).returning(menus)
    )
    return result.mappings().first()


async def delete_menu(db: AsyncSession, menu_id: int):
    await db.execute(delete(menus).where(menus.c.id == menu_id))


async def update_menu_orders(db: AsyncSession, items: list[dict]):
    for item in items:
        await db.execute(
            update(menus).where(menus.c.id == item["menu_id"]).values(sort_order=item["sort_order"])
        )
