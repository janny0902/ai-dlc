"""SQLAlchemy Core table definitions for the Table Order service."""

import uuid
from datetime import datetime

from sqlalchemy import (
    Boolean,
    CheckConstraint,
    Column,
    DateTime,
    ForeignKey,
    Index,
    Integer,
    MetaData,
    Numeric,
    String,
    Table,
    Text,
    UniqueConstraint,
)
from sqlalchemy.dialects.postgresql import UUID

metadata = MetaData()

# ──────────────────────────────────────────────
# 1. stores (매장)
# ──────────────────────────────────────────────
stores = Table(
    "stores",
    metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("store_code", String(50), unique=True, nullable=False),
    Column("name", String(100), nullable=False),
    Column("created_at", DateTime, nullable=False, default=datetime.utcnow),
    Column("updated_at", DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow),
)

# ──────────────────────────────────────────────
# 2. admins (관리자)
# ──────────────────────────────────────────────
admins = Table(
    "admins",
    metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("store_id", Integer, ForeignKey("stores.id", ondelete="RESTRICT"), nullable=False),
    Column("username", String(50), nullable=False),
    Column("password_hash", String(255), nullable=False),
    Column("login_attempts", Integer, nullable=False, default=0),
    Column("locked_until", DateTime, nullable=True),
    Column("created_at", DateTime, nullable=False, default=datetime.utcnow),
    UniqueConstraint("store_id", "username", name="uq_admins_store_username"),
)

Index("idx_admins_store_username", admins.c.store_id, admins.c.username, unique=True)

# ──────────────────────────────────────────────
# 3. categories (메뉴 카테고리)
# ──────────────────────────────────────────────
categories = Table(
    "categories",
    metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("store_id", Integer, ForeignKey("stores.id", ondelete="RESTRICT"), nullable=False),
    Column("name", String(50), nullable=False),
    Column("sort_order", Integer, nullable=False, default=0),
    Column("created_at", DateTime, nullable=False, default=datetime.utcnow),
)

Index("idx_categories_store_sort", categories.c.store_id, categories.c.sort_order)

# ──────────────────────────────────────────────
# 4. menus (메뉴)
# ──────────────────────────────────────────────
menus = Table(
    "menus",
    metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("store_id", Integer, ForeignKey("stores.id", ondelete="RESTRICT"), nullable=False),
    Column("category_id", Integer, ForeignKey("categories.id", ondelete="RESTRICT"), nullable=False),
    Column("name", String(100), nullable=False),
    Column("price", Numeric(10, 0), nullable=False),
    Column("description", Text, nullable=True),
    Column("image_url", String(500), nullable=True),
    Column("sort_order", Integer, nullable=False, default=0),
    Column("is_available", Boolean, nullable=False, default=True),
    Column("created_at", DateTime, nullable=False, default=datetime.utcnow),
    Column("updated_at", DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow),
    CheckConstraint("price >= 0", name="ck_menus_price_positive"),
)

Index("idx_menus_store_category", menus.c.store_id, menus.c.category_id, menus.c.sort_order)
Index("idx_menus_store_available", menus.c.store_id, menus.c.is_available)

# ──────────────────────────────────────────────
# 5. tables (테이블)
# ──────────────────────────────────────────────
tables_table = Table(
    "tables",
    metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("store_id", Integer, ForeignKey("stores.id", ondelete="RESTRICT"), nullable=False),
    Column("table_number", Integer, nullable=False),
    Column("password_hash", String(255), nullable=False),
    Column("current_session_id", UUID(as_uuid=True), nullable=True),
    Column("session_started_at", DateTime, nullable=True),
    Column("created_at", DateTime, nullable=False, default=datetime.utcnow),
    UniqueConstraint("store_id", "table_number", name="uq_tables_store_number"),
)

Index("idx_tables_store_number", tables_table.c.store_id, tables_table.c.table_number, unique=True)
Index("idx_tables_session", tables_table.c.current_session_id)

# ──────────────────────────────────────────────
# 6. orders (주문)
# ──────────────────────────────────────────────
orders = Table(
    "orders",
    metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("store_id", Integer, ForeignKey("stores.id", ondelete="RESTRICT"), nullable=False),
    Column("table_id", Integer, ForeignKey("tables.id", ondelete="RESTRICT"), nullable=False),
    Column("session_id", UUID(as_uuid=True), nullable=False),
    Column("order_number", String(20), nullable=False),
    Column("status", String(20), nullable=False, default="pending"),
    Column("total_amount", Numeric(10, 0), nullable=False),
    Column("is_archived", Boolean, nullable=False, default=False),
    Column("archived_at", DateTime, nullable=True),
    Column("created_at", DateTime, nullable=False, default=datetime.utcnow),
    Column("updated_at", DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow),
    CheckConstraint("total_amount >= 0", name="ck_orders_total_positive"),
    CheckConstraint("status IN ('pending', 'preparing', 'completed')", name="ck_orders_status_valid"),
)

Index(
    "idx_orders_store_table_session",
    orders.c.store_id, orders.c.table_id, orders.c.session_id,
    postgresql_where=(orders.c.is_archived == False),
)
Index("idx_orders_store_active", orders.c.store_id, orders.c.is_archived)
Index("idx_orders_store_archived", orders.c.store_id, orders.c.is_archived, orders.c.archived_at)

# ──────────────────────────────────────────────
# 7. order_items (주문 항목)
# ──────────────────────────────────────────────
order_items = Table(
    "order_items",
    metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("order_id", Integer, ForeignKey("orders.id", ondelete="CASCADE"), nullable=False),
    Column("menu_id", Integer, ForeignKey("menus.id", ondelete="RESTRICT"), nullable=False),
    Column("menu_name", String(100), nullable=False),
    Column("quantity", Integer, nullable=False),
    Column("unit_price", Numeric(10, 0), nullable=False),
    CheckConstraint("quantity > 0", name="ck_order_items_quantity_positive"),
    CheckConstraint("unit_price >= 0", name="ck_order_items_price_positive"),
)

Index("idx_order_items_order", order_items.c.order_id)

# ──────────────────────────────────────────────
# 8. payments (결제)
# ──────────────────────────────────────────────
payments = Table(
    "payments",
    metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("order_id", Integer, ForeignKey("orders.id", ondelete="RESTRICT"), nullable=False, unique=True),
    Column("payment_method", String(20), nullable=False),
    Column("amount", Numeric(10, 0), nullable=False),
    Column("status", String(20), nullable=False, default="pending"),
    Column("transaction_id", String(100), nullable=True),
    Column("created_at", DateTime, nullable=False, default=datetime.utcnow),
    CheckConstraint("amount >= 0", name="ck_payments_amount_positive"),
    CheckConstraint("status IN ('pending', 'success', 'failed')", name="ck_payments_status_valid"),
)

Index("idx_payments_order", payments.c.order_id, unique=True)
Index("idx_payments_status_created", payments.c.status, payments.c.created_at)
