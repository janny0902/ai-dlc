from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.core.exceptions import global_exception_handler
from app.routers.admin import auth_router as admin_auth_router
from app.routers.admin import menu_mgmt_router
from app.routers.admin import order_monitor_router
from app.routers.admin import sales_router
from app.routers.admin import table_mgmt_router
from app.routers.customer import menu_router
from app.routers.customer import order_router
from app.routers.customer import payment_router
from app.routers.customer import table_auth_router

app = FastAPI(
    title=settings.app_name,
    description="테이블오더 서비스 REST API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global exception handler
app.add_exception_handler(Exception, global_exception_handler)

# Customer routers
app.include_router(table_auth_router.router)
app.include_router(menu_router.router)
app.include_router(order_router.router)
app.include_router(payment_router.router)

# Admin routers
app.include_router(admin_auth_router.router)
app.include_router(order_monitor_router.router)
app.include_router(table_mgmt_router.router)
app.include_router(menu_mgmt_router.router)
app.include_router(sales_router.router)


@app.get("/health", tags=["Health"])
async def health_check():
    """Health check endpoint."""
    return {"status": "ok"}
