from datetime import date

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.auth import get_current_admin
from app.database import get_db
from app.schemas.table_schema import TableResponse, TableSetupRequest, TableSetupResponse
from app.services import table_service

router = APIRouter(prefix="/api/admin", tags=["Admin - Table"])


@router.get("/stores/{store_id}/tables", response_model=list[TableResponse])
async def get_tables(
    store_id: int,
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Get all tables for a store."""
    return await table_service.get_tables_by_store(db, store_id)


@router.post("/tables/setup", response_model=TableSetupResponse)
async def setup_table(
    request: TableSetupRequest,
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Setup or update a table (number + password)."""
    return await table_service.setup_table(db, request.store_id, request.table_number, request.password)


@router.post("/tables/{table_id}/complete")
async def complete_table_session(
    table_id: int,
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Complete table session: archive orders and reset."""
    await table_service.complete_table_session(db, admin["store_id"], table_id)
    return {"message": "Table session completed"}


@router.get("/tables/{table_id}/history")
async def get_table_history(
    table_id: int,
    date_from: date | None = Query(None),
    date_to: date | None = Query(None),
    db: AsyncSession = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Get archived order history for a table."""
    return await table_service.get_table_history(db, admin["store_id"], table_id, date_from, date_to)
