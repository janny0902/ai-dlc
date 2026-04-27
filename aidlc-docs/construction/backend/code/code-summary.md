# Unit 2: Backend — Code Summary

## 생성된 파일 (40+ 파일)

### Pydantic 스키마 (6개)
- `app/schemas/auth_schema.py`
- `app/schemas/menu_schema.py`
- `app/schemas/order_schema.py`
- `app/schemas/payment_schema.py`
- `app/schemas/table_schema.py`
- `app/schemas/sales_schema.py`

### 공통 모듈 (5개)
- `app/core/auth.py` — JWT 생성/검증, get_current_admin
- `app/core/dependencies.py` — 의존성 주입
- `app/core/exceptions.py` — 커스텀 예외, 글로벌 핸들러
- `app/core/sse.py` — SSEManager (매장별 채널)
- `app/core/s3.py` — S3 이미지 업로드/삭제

### Repository 레이어 (7개)
- `app/repositories/store_repository.py`
- `app/repositories/admin_repository.py`
- `app/repositories/menu_repository.py`
- `app/repositories/table_repository.py`
- `app/repositories/order_repository.py`
- `app/repositories/payment_repository.py`
- `app/repositories/sales_repository.py`

### Service 레이어 (7개)
- `app/services/auth_service.py` — 관리자 로그인 + 테이블 인증
- `app/services/menu_service.py` — 메뉴 CRUD
- `app/services/order_service.py` — 주문 생성/조회/상태변경/삭제
- `app/services/payment_service.py` — 결제 시뮬레이션
- `app/services/table_service.py` — 테이블 세션 관리
- `app/services/sales_service.py` — 매출 집계

### Router 레이어 (9개)
**고객용 (4개)**:
- `app/routers/customer/table_auth_router.py`
- `app/routers/customer/menu_router.py`
- `app/routers/customer/order_router.py`
- `app/routers/customer/payment_router.py`

**관리자용 (5개)**:
- `app/routers/admin/auth_router.py`
- `app/routers/admin/order_monitor_router.py`
- `app/routers/admin/table_mgmt_router.py`
- `app/routers/admin/menu_mgmt_router.py`
- `app/routers/admin/sales_router.py`

### 메인 앱
- `app/main.py` — FastAPI 앱, CORS, 라우터 등록, Swagger

## 실행 방법

```bash
# 1. Docker Compose로 PostgreSQL 시작 (Unit 1에서 이미 실행 중)
docker-compose up -d

# 2. 가상환경 활성화 + 의존성 설치 (Unit 1에서 이미 완료)
cd backend
source venv/bin/activate
pip install -r requirements.txt

# 3. DB 마이그레이션 (Unit 1에서 이미 완료)
alembic upgrade head

# 4. 시드 데이터 (Unit 1에서 이미 완료)
python seed_data.py

# 5. FastAPI 서버 시작
uvicorn app.main:app --reload --port 8000

# 6. Swagger UI 접속
# http://localhost:8000/docs
```

## API 엔드포인트 (24개)

| 메서드 | 엔드포인트 | 태그 |
|--------|-----------|------|
| POST | /api/table/auth | Customer - Auth |
| GET | /api/stores/{id}/categories | Customer - Menu |
| GET | /api/stores/{id}/menus | Customer - Menu |
| GET | /api/stores/{id}/menus/{mid} | Customer - Menu |
| POST | /api/stores/{id}/orders | Customer - Order |
| GET | /api/stores/{id}/tables/{tid}/orders | Customer - Order |
| POST | /api/payments | Customer - Payment |
| POST | /api/admin/login | Admin - Auth |
| GET | /api/admin/stores/{id}/orders | Admin - Order |
| GET | /api/admin/stores/{id}/orders/stream | Admin - Order (SSE) |
| PATCH | /api/admin/orders/{id}/status | Admin - Order |
| DELETE | /api/admin/orders/{id} | Admin - Order |
| GET | /api/admin/stores/{id}/tables | Admin - Table |
| POST | /api/admin/tables/setup | Admin - Table |
| POST | /api/admin/tables/{id}/complete | Admin - Table |
| GET | /api/admin/tables/{id}/history | Admin - Table |
| GET | /api/admin/stores/{id}/menus | Admin - Menu |
| POST | /api/admin/stores/{id}/menus | Admin - Menu |
| PUT | /api/admin/menus/{id} | Admin - Menu |
| DELETE | /api/admin/menus/{id} | Admin - Menu |
| PUT | /api/admin/stores/{id}/menus/order | Admin - Menu |
| POST | /api/admin/upload/image | Admin - Menu |
| GET | /api/admin/stores/{id}/sales/daily | Admin - Sales |
| GET | /api/admin/stores/{id}/sales/monthly | Admin - Sales |
