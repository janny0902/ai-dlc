from sqlalchemy.ext.asyncio import AsyncSession

from app.repositories import sales_repository


async def get_daily_sales(db: AsyncSession, store_id: int, date_from: str, date_to: str):
    rows = await sales_repository.get_daily_sales(db, store_id, date_from, date_to)
    return [
        {"date": str(r["date"]), "total_sales": int(r["total_sales"] or 0), "order_count": r["order_count"]}
        for r in rows
    ]


async def get_monthly_sales(db: AsyncSession, store_id: int, year: int):
    rows = await sales_repository.get_monthly_sales(db, store_id, year)
    return [
        {"month": int(r["month"]), "total_sales": int(r["total_sales"] or 0), "order_count": r["order_count"]}
        for r in rows
    ]
