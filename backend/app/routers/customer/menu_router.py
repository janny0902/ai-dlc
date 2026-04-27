from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.schemas.menu_schema import CategoryResponse, MenuDetailResponse, MenuResponse
from app.services import menu_service

router = APIRouter(prefix="/api/stores/{store_id}", tags=["Customer - Menu"])


@router.get("/categories", response_model=list[CategoryResponse])
async def get_categories(
    store_id: int,
    db: AsyncSession = Depends(get_db),
):
    """Get all menu categories for a store."""
    return await menu_service.get_categories(db, store_id)


@router.get("/menus", response_model=list[MenuResponse])
async def get_menus(
    store_id: int,
    category_id: int | None = Query(None),
    db: AsyncSession = Depends(get_db),
):
    """Get available menus for a store, optionally filtered by category."""
    return await menu_service.get_menus_by_store(db, store_id, category_id)


@router.get("/menus/{menu_id}", response_model=MenuDetailResponse)
async def get_menu_detail(
    store_id: int,
    menu_id: int,
    db: AsyncSession = Depends(get_db),
):
    """Get detailed menu information."""
    return await menu_service.get_menu_detail(db, store_id, menu_id)
