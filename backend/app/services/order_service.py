from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import BadRequestException, NotFoundException
from app.core.sse import sse_manager
from app.repositories import menu_repository, order_repository, store_repository, table_repository


async def create_order(db: AsyncSession, store_id: int, table_id: int, session_id: str | None, items: list[dict]) -> dict:
    """Create a new order with price snapshot and session management."""
    # Validate table belongs to store
    table = await table_repository.get_table_by_id(db, table_id)
    if not table or table["store_id"] != store_id:
        raise NotFoundException("Table not found")

    # Handle session
    if not session_id:
        if table["current_session_id"]:
            session_id = str(table["current_session_id"])
        else:
            session_id = await table_repository.start_session(db, table_id)
    
    # Validate menus and snapshot prices
    order_items_data = []
    total_amount = 0
    for item in items:
        menu = await menu_repository.get_menu_by_id(db, item["menu_id"])
        if not menu or menu["store_id"] != store_id:
            raise NotFoundException(f"Menu {item['menu_id']} not found")
        if not menu["is_available"]:
            raise BadRequestException(f"Menu '{menu['name']}' is not available")
        line_total = int(menu["price"]) * item["quantity"]
        total_amount += line_total
        order_items_data.append({
            "menu_id": menu["id"],
            "menu_name": menu["name"],
            "quantity": item["quantity"],
            "unit_price": int(menu["price"]),
        })

    # Generate order number
    store = await store_repository.get_store_by_id(db, store_id)
    order_number = await order_repository.get_next_order_number(db, store_id, store["store_code"])

    # Create order
    order_id = await order_repository.create_order(db, {
        "store_id": store_id,
        "table_id": table_id,
        "session_id": session_id,
        "order_number": order_number,
        "total_amount": total_amount,
    })

    # Create order items
    for oi in order_items_data:
        oi["order_id"] = order_id
    await order_repository.create_order_items(db, order_items_data)

    # Publish SSE event
    await sse_manager.publish(store_id, "order_created", {
        "order_id": order_id,
        "order_number": order_number,
        "table_id": table_id,
        "table_number": table["table_number"],
        "total_amount": total_amount,
    })

    return {
        "id": order_id,
        "order_number": order_number,
        "session_id": session_id,
        "total_amount": total_amount,
    }


async def get_orders_by_session(db: AsyncSession, store_id: int, table_id: int, session_id: str):
    """Get all active orders for a table session."""
    raw_orders = await order_repository.get_orders_by_session(db, store_id, table_id, session_id)
    result = []
    for order in raw_orders:
        items = await order_repository.get_order_items_by_order(db, order["id"])
        from app.repositories.payment_repository import get_payment_by_order
        payment = await get_payment_by_order(db, order["id"])
        result.append({
            **dict(order),
            "items": [dict(i) for i in items],
            "payment_status": payment["status"] if payment else None,
        })
    return result


async def get_table_order_summary(db: AsyncSession, store_id: int):
    """Get order summary grouped by table for admin dashboard."""
    tables = await table_repository.get_tables_by_store(db, store_id)
    active_orders = await order_repository.get_active_orders_by_store(db, store_id)

    # Group orders by table
    table_orders: dict[int, list] = {}
    for order in active_orders:
        tid = order["table_id"]
        if tid not in table_orders:
            table_orders[tid] = []
        items = await order_repository.get_order_items_by_order(db, order["id"])
        table_orders[tid].append({**dict(order), "items": [dict(i) for i in items]})

    result = []
    for table in tables:
        t_orders = table_orders.get(table["id"], [])
        total = sum(o["total_amount"] for o in t_orders)
        result.append({
            "table_id": table["id"],
            "table_number": table["table_number"],
            "current_session_id": str(table["current_session_id"]) if table["current_session_id"] else None,
            "total_amount": int(total),
            "order_count": len(t_orders),
            "recent_orders": t_orders[:5],
        })
    return result


VALID_TRANSITIONS = {
    "pending": ["preparing"],
    "preparing": ["completed"],
    "completed": [],
}


async def update_order_status(db: AsyncSession, store_id: int, order_id: int, new_status: str):
    """Update order status with transition validation."""
    order = await order_repository.get_order_by_id(db, order_id)
    if not order or order["store_id"] != store_id:
        raise NotFoundException("Order not found")

    current = order["status"]
    if new_status not in VALID_TRANSITIONS.get(current, []):
        raise BadRequestException(f"Cannot change status from '{current}' to '{new_status}'")

    await order_repository.update_order_status(db, order_id, new_status)
    await sse_manager.publish(store_id, "order_updated", {
        "order_id": order_id,
        "status": new_status,
        "table_id": order["table_id"],
    })


async def delete_order(db: AsyncSession, store_id: int, order_id: int):
    """Delete an order (admin action)."""
    order = await order_repository.get_order_by_id(db, order_id)
    if not order or order["store_id"] != store_id:
        raise NotFoundException("Order not found")

    table_id = order["table_id"]
    await order_repository.delete_order(db, order_id)
    await sse_manager.publish(store_id, "order_deleted", {
        "order_id": order_id,
        "table_id": table_id,
    })
