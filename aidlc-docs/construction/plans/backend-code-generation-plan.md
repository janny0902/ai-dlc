# Unit 2: Backend — Code Generation Plan

## 유닛 컨텍스트
- **유닛**: Backend (FastAPI)
- **코드 위치**: `table-order/backend/app/`
- **관련 스토리**: 19개 (Primary role)
- **의존**: Unit 1 (Database) — models/tables.py, database.py

---

## Code Generation Steps

### Step 1: Pydantic 스키마 생성
- [ ] `app/schemas/auth_schema.py`
- [ ] `app/schemas/menu_schema.py`
- [ ] `app/schemas/order_schema.py`
- [ ] `app/schemas/payment_schema.py`
- [ ] `app/schemas/table_schema.py`
- [ ] `app/schemas/sales_schema.py`

### Step 2: 공통 모듈 생성
- [ ] `app/core/__init__.py`
- [ ] `app/core/auth.py` (JWT 생성/검증, 의존성)
- [ ] `app/core/dependencies.py` (get_current_admin, get_db)
- [ ] `app/core/exceptions.py` (커스텀 예외, 글로벌 핸들러)
- [ ] `app/core/sse.py` (SSEManager)
- [ ] `app/core/s3.py` (S3 클라이언트)

### Step 3: Repository 레이어 생성
- [ ] `app/repositories/__init__.py`
- [ ] `app/repositories/store_repository.py`
- [ ] `app/repositories/admin_repository.py`
- [ ] `app/repositories/menu_repository.py`
- [ ] `app/repositories/table_repository.py`
- [ ] `app/repositories/order_repository.py`
- [ ] `app/repositories/payment_repository.py`
- [ ] `app/repositories/sales_repository.py`

### Step 4: Service 레이어 생성
- [ ] `app/services/__init__.py`
- [ ] `app/services/auth_service.py`
- [ ] `app/services/menu_service.py`
- [ ] `app/services/order_service.py`
- [ ] `app/services/payment_service.py`
- [ ] `app/services/table_service.py`
- [ ] `app/services/sales_service.py`
- [ ] `app/services/sse_service.py`
- [ ] `app/services/s3_service.py`

### Step 5: Router 레이어 생성 (고객용)
- [ ] `app/routers/__init__.py`
- [ ] `app/routers/customer/__init__.py`
- [ ] `app/routers/customer/table_auth_router.py`
- [ ] `app/routers/customer/menu_router.py`
- [ ] `app/routers/customer/order_router.py`
- [ ] `app/routers/customer/payment_router.py`

### Step 6: Router 레이어 생성 (관리자용)
- [ ] `app/routers/admin/__init__.py`
- [ ] `app/routers/admin/auth_router.py`
- [ ] `app/routers/admin/order_monitor_router.py`
- [ ] `app/routers/admin/table_mgmt_router.py`
- [ ] `app/routers/admin/menu_mgmt_router.py`
- [ ] `app/routers/admin/sales_router.py`

### Step 7: FastAPI 메인 앱 생성
- [ ] `app/main.py` (앱 생성, 라우터 등록, CORS, Swagger 설정)

### Step 8: 코드 요약 문서
- [ ] `aidlc-docs/construction/backend/code/code-summary.md`
