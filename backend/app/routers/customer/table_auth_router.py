from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.schemas.auth_schema import TableAuthRequest, TableAuthResponse
from app.services import auth_service

router = APIRouter(prefix="/api/table", tags=["Customer - Auth"])


@router.post("/auth", response_model=TableAuthResponse)
async def authenticate_table(
    request: TableAuthRequest,
    db: AsyncSession = Depends(get_db),
):
    """Authenticate a table tablet for ordering."""
    return await auth_service.authenticate_table(
        db, request.store_code, request.table_number, request.password
    )
