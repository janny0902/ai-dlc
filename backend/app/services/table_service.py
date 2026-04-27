import bcrypt
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import BadRequestException, NotFoundException
from app.core.sse import sse_manager
from app.repositories import order_repository, table_repository


async def setup_table(db: AsyncSession, store_id: int, table_number: int, password: str) -> dict:
    """Create or update a table with hashed password."""
    password_hash = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()
    table_id = await table_repository.create_or_update_table(db, store_id, table_number, password_hash)
    return {"table_id": table_id, "table_number": table_number, "message": "Table setup complete"}


async def get_tables_by_store(db: AsyncSession, store_id: int):
    return await table_repository.get_tables_by_store(db, store_id)


async def complete_table_session(db: AsyncSession, store_id: int, table_id: int):
    """Complete a table session: archive orders and reset session."""
    table = await table_repository.get_table_by_id(db, table_id)
    if not table or table["store_id"] != store_id:
        raise NotFoundException("Table not found")
    if not table["current_session_id"]:
        raise BadRequestException("Table has no active session")

    session_id = str(table["current_session_id"])

    # Archive all orders in this session
    await order_repository.archive_orders_by_session(db, store_id, session_id)

    # Reset table session
    await table_repository.reset_session(db, table_id)

    # Publish SSE event
    await sse_manager.publish(store_id, "table_completed", {
        "table_id": table_id,
        "table_number": table["table_number"],
    })


async def get_table_history(db: AsyncSession, store_id: int, table_id: int, date_from=None, date_to=None):
    """Get archived orders for a table with optional date filter."""
    table = await table_repository.get_table_by_id(db, table_id)
    if not table or table["store_id"] != store_id:
        raise NotFoundException("Table not found")

    raw_orders = await order_repository.get_archived_orders(db, store_id, table_id, date_from, date_to)
    result = []
    for order in raw_orders:
        items = await order_repository.get_order_items_by_order(db, order["id"])
        result.append({**dict(order), "items": [dict(i) for i in items]})
    return result
