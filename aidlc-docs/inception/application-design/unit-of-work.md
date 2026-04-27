# 유닛 정의 (Unit of Work)

## 분해 전략
- **방식**: 레이어 기반 분해
- **유닛 수**: 3개
- **개발 순서**: 의존성 순서 (Unit 1 → Unit 2 → Unit 3)

---

## Unit 1: Database (데이터베이스)

| 항목 | 내용 |
|------|------|
| **유닛명** | database |
| **기술** | PostgreSQL + SQLAlchemy Core + Alembic |
| **책임** | 데이터 모델 정의, 테이블 생성, 마이그레이션 관리 |
| **개발 순서** | 1번째 (최우선) |

### 포함 컴포넌트
- `models/tables.py` — SQLAlchemy Core 테이블 정의 (9개 테이블)
- `database.py` — DB 연결 설정, 엔진/커넥션 풀 관리
- `alembic/` — 마이그레이션 스크립트
- 초기 데이터 시드 스크립트 (테스트용 매장/메뉴 데이터)

### 산출물
- PostgreSQL 스키마 (9개 테이블: stores, admins, categories, menus, tables, orders, order_items, payments, order_history)
- Alembic 마이그레이션 파일
- DB 연결 설정 (async 지원)
- 초기 시드 데이터

---

## Unit 2: Backend (백엔드 API)

| 항목 | 내용 |
|------|------|
| **유닛명** | backend |
| **기술** | Python + FastAPI |
| **책임** | REST API, 비즈니스 로직, 인증, SSE, S3 연동 |
| **개발 순서** | 2번째 (Unit 1 완료 후) |

### 포함 컴포넌트

**Router 레이어 (10개)**:
- 고객용: menu_router, cart_router, order_router, payment_router, table_auth_router
- 관리자용: auth_router, order_monitor_router, table_mgmt_router, menu_mgmt_router, sales_router

**Service 레이어 (8개)**:
- MenuService, OrderService, PaymentService, TableService, AuthService, SalesService, SSEService, S3Service

**Repository 레이어 (8개)**:
- StoreRepository, MenuRepository, TableRepository, OrderRepository, PaymentRepository, OrderHistoryRepository, SalesRepository, AdminRepository

**공통 모듈**:
- core/auth.py (JWT 인증)
- core/dependencies.py (의존성 주입)
- core/exceptions.py (에러 처리)
- core/sse.py (SSE 매니저)
- core/s3.py (S3 클라이언트)

**Pydantic 스키마 (6개)**:
- menu_schema, order_schema, payment_schema, table_schema, auth_schema, sales_schema

**API 문서**:
- Swagger UI (/docs), ReDoc (/redoc) — FastAPI 자동 생성
- OpenAPI 3.0 스펙, API 태그별 분류

### 산출물
- FastAPI 애플리케이션 (main.py)
- 24개 REST API 엔드포인트 (고객용 7 + 관리자용 17)
- SSE 스트리밍 엔드포인트
- JWT 인증 시스템
- S3 이미지 업로드
- 결제 시뮬레이션 (Payment Gateway 인터페이스)
- Swagger UI / ReDoc API 문서

---

## Unit 3: Frontend (프론트엔드)

| 항목 | 내용 |
|------|------|
| **유닛명** | frontend |
| **기술** | Next.js + React + Tailwind CSS + Redux Toolkit |
| **책임** | 고객용/관리자용 UI, 상태 관리, API 연동 |
| **개발 순서** | 3번째 (Unit 2 완료 후) |

### 포함 컴포넌트

**페이지 (10개)**:
- 고객용: 메뉴(/customer), 장바구니(/customer/cart), 주문+결제(/customer/order), 주문내역(/customer/orders), 테이블설정(/customer/setup)
- 관리자용: 로그인(/admin/login), 대시보드(/admin/dashboard), 테이블관리(/admin/tables), 메뉴관리(/admin/menus), 매출관리(/admin/sales)

**UI 컴포넌트**:
- 고객용: MenuCard, MenuDetail, CategoryNav, CartItem, CartSummary, OrderConfirm, PaymentForm, OrderHistoryItem
- 관리자용: TableCard, OrderDetailModal, OrderStatusBadge, MenuForm, SalesChart, SalesSummary, TableHistoryModal
- 공통: Button, Modal, Loading, ErrorMessage, Toast

**상태 관리 (Redux Toolkit)**:
- cartSlice, authSlice, orderSlice, menuSlice

**API 클라이언트**:
- client.ts, menuApi, orderApi, paymentApi, authApi, tableApi, salesApi

**유틸리티**:
- sse.ts (SSE 클라이언트), storage.ts (localStorage)

**타입 정의**:
- menu.ts, order.ts, payment.ts, table.ts, auth.ts, sales.ts

### 산출물
- Next.js 앱 (App Router)
- 10개 페이지 (고객용 5 + 관리자용 5)
- Tailwind CSS + Headless UI 스타일링
- Chart.js 매출 차트
- SSE 실시간 주문 업데이트
- Redux Toolkit 상태 관리
- 반응형/터치 친화적 UI

---

## 코드 조직 구조 (Greenfield)

```
table-order/
+-- backend/                     # Unit 2: Backend
|   +-- app/
|   |   +-- main.py
|   |   +-- config.py
|   |   +-- database.py          # Unit 1: Database (연결 설정)
|   |   +-- models/
|   |   |   +-- tables.py        # Unit 1: Database (테이블 정의)
|   |   +-- routers/
|   |   +-- services/
|   |   +-- repositories/
|   |   +-- schemas/
|   |   +-- core/
|   +-- alembic/                 # Unit 1: Database (마이그레이션)
|   +-- alembic.ini
|   +-- requirements.txt
|   +-- seed_data.py             # Unit 1: Database (시드 데이터)
+-- frontend/                    # Unit 3: Frontend
|   +-- src/
|   |   +-- app/
|   |   +-- components/
|   |   +-- store/
|   |   +-- lib/
|   |   +-- types/
|   +-- package.json
|   +-- tailwind.config.ts
|   +-- next.config.ts
+-- aidlc-docs/                  # 문서 (코드 아님)
+-- requirements/                # 요구사항 원본
```

**Note**: Unit 1(Database)의 파일들은 물리적으로 `backend/` 디렉토리 내에 위치하지만, 논리적으로 별도 유닛으로 관리됩니다. Unit 1 완료 후 Unit 2에서 해당 파일들을 활용합니다.
