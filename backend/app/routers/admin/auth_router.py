from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.schemas.auth_schema import AdminLoginRequest, TokenResponse
from app.services import auth_service

router = APIRouter(prefix="/api/admin", tags=["Admin - Auth"])


@router.post("/login", response_model=TokenResponse)
async def admin_login(
    request: AdminLoginRequest,
    db: AsyncSession = Depends(get_db),
):
    """Authenticate admin and return JWT token (16-hour expiry)."""
    return await auth_service.admin_login(db, request.store_code, request.username, request.password)
