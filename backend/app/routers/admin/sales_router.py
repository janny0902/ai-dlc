from datetime import date

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.auth import get_current_admin
from app.database import get_db
from app.schemas.sales_schema import DailySalesResponse, MonthlySalesResponse
from app.services import sales_service

router = APIRouter(prefix="/api/admin", tags=["Admin - Sales"])


@router.get("/stores/{store_id}/sales/daily", response_model=list[DailySalesResponse])
async def get_daily_sales(
    store_id: int,
    date_from: date = Query(...),
    date_to: date = Query(...),
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Get daily sales summary for a date range."""
    return await sales_service.get_daily_sales(db, store_id, str(date_from), str(date_to))


@router.get("/stores/{store_id}/sales/monthly", response_model=list[MonthlySalesResponse])
async def get_monthly_sales(
    store_id: int,
    year: int = Query(...),
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Get monthly sales summary for a year."""
    return await sales_service.get_monthly_sales(db, store_id, year)
