from datetime import datetime, timedelta, timezone

import bcrypt
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import settings
from app.core.auth import create_access_token
from app.core.exceptions import AccountLockedException, NotFoundException, UnauthorizedException
from app.repositories import admin_repository, store_repository, table_repository

MAX_LOGIN_ATTEMPTS = 5
LOCK_DURATION_MINUTES = 15


async def admin_login(db: AsyncSession, store_code: str, username: str, password: str) -> dict:
    """Authenticate admin and return JWT token."""
    store = await store_repository.get_store_by_code(db, store_code)
    if not store:
        raise NotFoundException("Store not found")

    admin = await admin_repository.get_admin_by_store_and_username(db, store["id"], username)
    if not admin:
        raise UnauthorizedException("Invalid credentials")

    # Check account lock
    if admin["locked_until"] and admin["locked_until"] > datetime.now(timezone.utc):
        raise AccountLockedException(f"Account locked until {admin['locked_until'].isoformat()}")

    # Verify password
    if not bcrypt.checkpw(password.encode(), admin["password_hash"].encode()):
        attempts = admin["login_attempts"] + 1
        await admin_repository.increment_login_attempts(db, admin["id"])
        if attempts >= MAX_LOGIN_ATTEMPTS:
            lock_until = datetime.now(timezone.utc) + timedelta(minutes=LOCK_DURATION_MINUTES)
            await admin_repository.lock_account(db, admin["id"], lock_until)
            raise AccountLockedException(f"Account locked for {LOCK_DURATION_MINUTES} minutes")
        raise UnauthorizedException("Invalid credentials")

    # Success: reset attempts and generate token
    await admin_repository.reset_login_attempts(db, admin["id"])
    token = create_access_token({
        "admin_id": admin["id"],
        "store_id": store["id"],
        "username": admin["username"],
    })
    return {"access_token": token, "token_type": "bearer", "expires_in": settings.jwt_expire_hours * 3600}


async def authenticate_table(db: AsyncSession, store_code: str, table_number: int, password: str) -> dict:
    """Authenticate a table tablet and return table info."""
    store = await store_repository.get_store_by_code(db, store_code)
    if not store:
        raise NotFoundException("Store not found")

    table = await table_repository.get_table_by_store_and_number(db, store["id"], table_number)
    if not table:
        raise NotFoundException("Table not found")

    if not bcrypt.checkpw(password.encode(), table["password_hash"].encode()):
        raise UnauthorizedException("Invalid table password")

    return {
        "store_id": store["id"],
        "table_id": table["id"],
        "table_number": table["table_number"],
        "session_id": str(table["current_session_id"]) if table["current_session_id"] else None,
    }
