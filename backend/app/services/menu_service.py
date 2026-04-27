from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import BadRequestException, NotFoundException
from app.core.s3 import s3_client
from app.repositories import menu_repository


async def get_categories(db: AsyncSession, store_id: int):
    return await menu_repository.get_categories_by_store(db, store_id)


async def get_menus_by_store(db: AsyncSession, store_id: int, category_id: int | None = None, include_unavailable: bool = False):
    return await menu_repository.get_menus_by_store(db, store_id, category_id, available_only=not include_unavailable)


async def get_menu_detail(db: AsyncSession, store_id: int, menu_id: int):
    menu = await menu_repository.get_menu_detail(db, store_id, menu_id)
    if not menu:
        raise NotFoundException("Menu not found")
    return menu


async def create_menu(db: AsyncSession, store_id: int, data: dict):
    data["store_id"] = store_id
    return await menu_repository.create_menu(db, data)


async def update_menu(db: AsyncSession, store_id: int, menu_id: int, data: dict):
    menu = await menu_repository.get_menu_by_id(db, menu_id)
    if not menu or menu["store_id"] != store_id:
        raise NotFoundException("Menu not found")
    # Filter out None values
    update_data = {k: v for k, v in data.items() if v is not None}
    if not update_data:
        raise BadRequestException("No fields to update")
    return await menu_repository.update_menu(db, menu_id, update_data)


async def delete_menu(db: AsyncSession, store_id: int, menu_id: int):
    menu = await menu_repository.get_menu_by_id(db, menu_id)
    if not menu or menu["store_id"] != store_id:
        raise NotFoundException("Menu not found")
    # Delete S3 image if exists
    if menu.get("image_url"):
        await s3_client.delete_image(menu["image_url"])
    await menu_repository.delete_menu(db, menu_id)


async def update_menu_order(db: AsyncSession, store_id: int, items: list[dict]):
    await menu_repository.update_menu_orders(db, items)
