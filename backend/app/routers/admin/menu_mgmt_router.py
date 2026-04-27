from fastapi import APIRouter, Depends, UploadFile
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.auth import get_current_admin
from app.core.s3 import s3_client
from app.database import get_db
from app.schemas.menu_schema import (
    MenuCreateRequest,
    MenuDetailResponse,
    MenuOrderUpdateRequest,
    MenuResponse,
    MenuUpdateRequest,
)
from app.services import menu_service

router = APIRouter(prefix="/api/admin", tags=["Admin - Menu"])


@router.get("/stores/{store_id}/menus", response_model=list[MenuResponse])
async def get_menus(
    store_id: int,
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Get all menus for a store (including unavailable)."""
    return await menu_service.get_menus_by_store(db, store_id, include_unavailable=True)


@router.post("/stores/{store_id}/menus", response_model=dict)
async def create_menu(
    store_id: int,
    request: MenuCreateRequest,
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Create a new menu item."""
    data = request.model_dump(exclude_none=True)
    result = await menu_service.create_menu(db, store_id, data)
    return dict(result)


@router.put("/menus/{menu_id}", response_model=dict)
async def update_menu(
    menu_id: int,
    request: MenuUpdateRequest,
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Update a menu item."""
    data = request.model_dump()
    result = await menu_service.update_menu(db, admin["store_id"], menu_id, data)
    return dict(result)


@router.delete("/menus/{menu_id}")
async def delete_menu(
    menu_id: int,
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Delete a menu item."""
    await menu_service.delete_menu(db, admin["store_id"], menu_id)
    return {"message": "Menu deleted"}


@router.put("/stores/{store_id}/menus/order")
async def update_menu_order(
    store_id: int,
    request: MenuOrderUpdateRequest,
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Update menu display order."""
    items = [{"menu_id": i.menu_id, "sort_order": i.sort_order} for i in request.items]
    await menu_service.update_menu_order(db, store_id, items)
    return {"message": "Menu order updated"}


@router.post("/upload/image")
async def upload_image(
    file: UploadFile,
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Upload a menu image to S3."""
    url = await s3_client.upload_image(file, admin["store_id"])
    return {"image_url": url}
