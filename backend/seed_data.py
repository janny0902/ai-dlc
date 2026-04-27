"""Seed data script for development/testing.

Usage: python seed_data.py
Requires: PostgreSQL running via docker-compose, migrations applied.
"""

import asyncio

import bcrypt
from sqlalchemy import insert
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine
from sqlalchemy.orm import sessionmaker

from app.config import settings
from app.models.tables import admins, categories, menus, stores, tables_table

DATABASE_URL = settings.database_url


async def seed() -> None:
    engine = create_async_engine(DATABASE_URL)
    async_session = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

    async with async_session() as session:
        async with session.begin():
            # 1. Store
            result = await session.execute(
                insert(stores).values(store_code="STORE01", name="맛있는 식당").returning(stores.c.id)
            )
            store_id = result.scalar_one()

            # 2. Admin (password: admin1234)
            pw_hash = bcrypt.hashpw("admin1234".encode(), bcrypt.gensalt()).decode()
            await session.execute(
                insert(admins).values(store_id=store_id, username="admin", password_hash=pw_hash)
            )

            # 3. Categories
            cat_data = [
                {"store_id": store_id, "name": "메인", "sort_order": 1},
                {"store_id": store_id, "name": "사이드", "sort_order": 2},
                {"store_id": store_id, "name": "음료", "sort_order": 3},
            ]
            result = await session.execute(
                insert(categories).values(cat_data).returning(categories.c.id, categories.c.name)
            )
            cat_map = {row.name: row.id for row in result.fetchall()}

            # 4. Menus
            menu_data = [
                {"store_id": store_id, "category_id": cat_map["메인"], "name": "불고기", "price": 15000, "description": "달콤한 양념 불고기", "sort_order": 1},
                {"store_id": store_id, "category_id": cat_map["메인"], "name": "김치찌개", "price": 9000, "description": "돼지고기 김치찌개", "sort_order": 2},
                {"store_id": store_id, "category_id": cat_map["사이드"], "name": "계란말이", "price": 7000, "description": "부드러운 계란말이", "sort_order": 1},
                {"store_id": store_id, "category_id": cat_map["사이드"], "name": "감자튀김", "price": 5000, "description": "바삭한 감자튀김", "sort_order": 2},
                {"store_id": store_id, "category_id": cat_map["음료"], "name": "콜라", "price": 2000, "description": "시원한 콜라", "sort_order": 1},
                {"store_id": store_id, "category_id": cat_map["음료"], "name": "사이다", "price": 2000, "description": "청량한 사이다", "sort_order": 2},
            ]
            await session.execute(insert(menus).values(menu_data))

            # 5. Tables (password: 1234 for all)
            table_pw = bcrypt.hashpw("1234".encode(), bcrypt.gensalt()).decode()
            table_data = [
                {"store_id": store_id, "table_number": i, "password_hash": table_pw}
                for i in range(1, 6)
            ]
            await session.execute(insert(tables_table).values(table_data))

    await engine.dispose()
    print("Seed data inserted successfully!")
    print(f"  Store: STORE01 (맛있는 식당)")
    print(f"  Admin: admin / admin1234")
    print(f"  Categories: 메인, 사이드, 음료")
    print(f"  Menus: 6 items")
    print(f"  Tables: 1-5 (password: 1234)")


if __name__ == "__main__":
    asyncio.run(seed())
