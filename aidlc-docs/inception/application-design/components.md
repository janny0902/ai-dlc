# 컴포넌트 정의 (Components)

---

## 1. 백엔드 컴포넌트 (FastAPI)

### 프로젝트 구조: 레이어드 아키텍처
```
backend/
+-- app/
    +-- main.py                  # FastAPI 앱 진입점, Swagger 설정
    +-- config.py                # 환경 설정
    +-- database.py              # DB 연결 및 세션 관리
    +-- routers/                 # API Router 레이어
    |   +-- customer/
    |   |   +-- menu_router.py
    |   |   +-- cart_router.py
    |   |   +-- order_router.py
    |   |   +-- payment_router.py
    |   |   +-- table_auth_router.py
    |   +-- admin/
    |       +-- auth_router.py
    |       +-- order_monitor_router.py
    |       +-- table_mgmt_router.py
    |       +-- menu_mgmt_router.py
    |       +-- sales_router.py
    +-- services/                # Service 레이어 (비즈니스 로직)
    |   +-- menu_service.py
    |   +-- order_service.py
    |   +-- payment_service.py
    |   +-- table_service.py
    |   +-- auth_service.py
    |   +-- sales_service.py
    |   +-- sse_service.py
    |   +-- s3_service.py
    +-- repositories/            # Repository 레이어 (DB 접근)
    |   +-- store_repository.py
    |   +-- menu_repository.py
    |   +-- table_repository.py
    |   +-- order_repository.py
    |   +-- payment_repository.py
    |   +-- order_history_repository.py
    |   +-- sales_repository.py
    |   +-- admin_repository.py
    +-- models/                  # SQLAlchemy Core 테이블 정의
    |   +-- tables.py
    +-- schemas/                 # Pydantic 스키마 (요청/응답)
    |   +-- menu_schema.py
    |   +-- order_schema.py
    |   +-- payment_schema.py
    |   +-- table_schema.py
    |   +-- auth_schema.py
    |   +-- sales_schema.py
    +-- core/                    # 공통 모듈
        +-- auth.py              # JWT 인증 미들웨어
        +-- dependencies.py      # 의존성 주입
        +-- exceptions.py        # 커스텀 예외
        +-- sse.py               # SSE 이벤트 매니저
        +-- s3.py                # S3 클라이언트
```

### 1.1 Router 레이어 (API 엔드포인트)

| 컴포넌트 | 책임 | Swagger 태그 |
|----------|------|-------------|
| `menu_router` | 고객용 메뉴 조회 API | Customer - Menu |
| `cart_router` | 장바구니 관련 API (서버 사이드 검증) | Customer - Cart |
| `order_router` | 고객용 주문 생성/조회 API | Customer - Order |
| `payment_router` | 고객용 결제 처리 API | Customer - Payment |
| `table_auth_router` | 테이블 태블릿 인증 API | Customer - Auth |
| `auth_router` | 관리자 로그인/로그아웃 API | Admin - Auth |
| `order_monitor_router` | 실시간 주문 모니터링 API (SSE 포함) | Admin - Order Monitor |
| `table_mgmt_router` | 테이블 관리 API (설정, 세션, 이력) | Admin - Table |
| `menu_mgmt_router` | 메뉴 CRUD API (이미지 업로드 포함) | Admin - Menu |
| `sales_router` | 매출 조회 API | Admin - Sales |

### 1.2 Service 레이어 (비즈니스 로직)

| 컴포넌트 | 책임 |
|----------|------|
| `menu_service` | 메뉴 조회, 카테고리 필터링, 메뉴 CRUD, 순서 조정 |
| `order_service` | 주문 생성, 주문 조회, 주문 상태 변경, 주문 삭제 |
| `payment_service` | 결제 처리 (시뮬레이션), 결제 상태 관리, Payment Gateway 인터페이스 |
| `table_service` | 테이블 세션 관리, 이용 완료 처리, 과거 이력 이동 |
| `auth_service` | 관리자 인증, JWT 토큰 발급/검증, 테이블 태블릿 인증 |
| `sales_service` | 매출 집계 (일별/월별), 기간별 조회 |
| `sse_service` | SSE 이벤트 발행/구독 관리, 연결 관리 |
| `s3_service` | S3 이미지 업로드, URL 생성 |

### 1.3 Repository 레이어 (DB 접근)

| 컴포넌트 | 책임 |
|----------|------|
| `store_repository` | 매장 데이터 CRUD |
| `menu_repository` | 메뉴 데이터 CRUD, 카테고리별 조회 |
| `table_repository` | 테이블 데이터 CRUD, 세션 관리 |
| `order_repository` | 주문 데이터 CRUD, 세션별 조회 |
| `payment_repository` | 결제 데이터 CRUD |
| `order_history_repository` | 주문 이력 데이터 CRUD, 날짜 필터링 |
| `sales_repository` | 매출 집계 쿼리 (일별/월별 합산) |
| `admin_repository` | 관리자 계정 데이터 CRUD |

### 1.4 공통 컴포넌트

| 컴포넌트 | 책임 |
|----------|------|
| `core/auth` | JWT 토큰 생성/검증, 인증 미들웨어, 테이블 인증 |
| `core/dependencies` | FastAPI 의존성 주입 (DB 세션, 현재 사용자 등) |
| `core/exceptions` | 커스텀 예외 클래스, 글로벌 에러 핸들러 |
| `core/sse` | SSE 이벤트 매니저 (발행/구독 패턴) |
| `core/s3` | AWS S3 클라이언트 래퍼 |

---

## 2. 프론트엔드 컴포넌트 (Next.js)

### 프로젝트 구조
```
frontend/
+-- src/
    +-- app/                     # Next.js App Router
    |   +-- customer/            # 고객용 페이지
    |   |   +-- page.tsx         # 메뉴 화면 (기본)
    |   |   +-- cart/
    |   |   |   +-- page.tsx     # 장바구니
    |   |   +-- order/
    |   |   |   +-- page.tsx     # 주문 확인 + 결제
    |   |   +-- orders/
    |   |   |   +-- page.tsx     # 주문 내역
    |   |   +-- setup/
    |   |       +-- page.tsx     # 테이블 초기 설정
    |   +-- admin/               # 관리자용 페이지
    |       +-- login/
    |       |   +-- page.tsx     # 로그인
    |       +-- dashboard/
    |       |   +-- page.tsx     # 주문 모니터링 대시보드
    |       +-- tables/
    |       |   +-- page.tsx     # 테이블 관리
    |       +-- menus/
    |       |   +-- page.tsx     # 메뉴 관리
    |       +-- sales/
    |           +-- page.tsx     # 매출 관리
    +-- components/              # 공유 UI 컴포넌트
    |   +-- customer/            # 고객용 컴포넌트
    |   |   +-- MenuCard.tsx
    |   |   +-- MenuDetail.tsx
    |   |   +-- CategoryNav.tsx
    |   |   +-- CartItem.tsx
    |   |   +-- CartSummary.tsx
    |   |   +-- OrderConfirm.tsx
    |   |   +-- PaymentForm.tsx
    |   |   +-- OrderHistoryItem.tsx
    |   +-- admin/               # 관리자용 컴포넌트
    |   |   +-- TableCard.tsx
    |   |   +-- OrderDetailModal.tsx
    |   |   +-- OrderStatusBadge.tsx
    |   |   +-- MenuForm.tsx
    |   |   +-- SalesChart.tsx
    |   |   +-- SalesSummary.tsx
    |   |   +-- TableHistoryModal.tsx
    |   +-- common/              # 공통 컴포넌트
    |       +-- Button.tsx
    |       +-- Modal.tsx
    |       +-- Loading.tsx
    |       +-- ErrorMessage.tsx
    |       +-- Toast.tsx
    +-- store/                   # Redux Toolkit 스토어
    |   +-- index.ts             # 스토어 설정
    |   +-- slices/
    |       +-- cartSlice.ts     # 장바구니 상태
    |       +-- authSlice.ts     # 인증 상태
    |       +-- orderSlice.ts    # 주문 상태
    |       +-- menuSlice.ts     # 메뉴 상태
    +-- lib/                     # 유틸리티 및 API 클라이언트
    |   +-- api/
    |   |   +-- client.ts        # Axios/Fetch 기본 설정
    |   |   +-- menuApi.ts       # 메뉴 API 호출
    |   |   +-- orderApi.ts      # 주문 API 호출
    |   |   +-- paymentApi.ts    # 결제 API 호출
    |   |   +-- authApi.ts       # 인증 API 호출
    |   |   +-- tableApi.ts      # 테이블 API 호출
    |   |   +-- salesApi.ts      # 매출 API 호출
    |   +-- sse.ts               # SSE 클라이언트
    |   +-- storage.ts           # localStorage 유틸리티
    +-- types/                   # TypeScript 타입 정의
        +-- menu.ts
        +-- order.ts
        +-- payment.ts
        +-- table.ts
        +-- auth.ts
        +-- sales.ts
```

### 2.1 페이지 컴포넌트

| 페이지 | 경로 | 책임 |
|--------|------|------|
| 메뉴 화면 | `/customer` | 카테고리별 메뉴 조회, 장바구니 추가 |
| 장바구니 | `/customer/cart` | 장바구니 관리, 수량 조절 |
| 주문/결제 | `/customer/order` | 주문 확인, 결제 처리 |
| 주문 내역 | `/customer/orders` | 현재 세션 주문 조회 |
| 테이블 설정 | `/customer/setup` | 태블릿 초기 설정 |
| 관리자 로그인 | `/admin/login` | 매장 인증 |
| 대시보드 | `/admin/dashboard` | 실시간 주문 모니터링 |
| 테이블 관리 | `/admin/tables` | 테이블 세션 관리 |
| 메뉴 관리 | `/admin/menus` | 메뉴 CRUD |
| 매출 관리 | `/admin/sales` | 매출 조회, 차트 |

### 2.2 상태 관리 (Redux Toolkit)

| Slice | 책임 |
|-------|------|
| `cartSlice` | 장바구니 아이템, 수량, 총액 (localStorage 동기화) |
| `authSlice` | 인증 토큰, 매장/테이블 정보, 로그인 상태 |
| `orderSlice` | 주문 목록, 주문 상태 (SSE 업데이트) |
| `menuSlice` | 메뉴 목록, 카테고리, 로딩 상태 |

---

## 3. 데이터베이스 엔티티 (PostgreSQL)

| 엔티티 | 설명 | 주요 필드 |
|--------|------|-----------|
| `stores` | 매장 정보 | id, name, store_code |
| `admins` | 관리자 계정 | id, store_id, username, password_hash |
| `categories` | 메뉴 카테고리 | id, store_id, name, sort_order |
| `menus` | 메뉴 항목 | id, store_id, category_id, name, price, description, image_url, sort_order |
| `tables` | 테이블 정보 | id, store_id, table_number, password_hash, session_id, session_started_at |
| `orders` | 주문 | id, store_id, table_id, session_id, status, total_amount, created_at |
| `order_items` | 주문 항목 | id, order_id, menu_id, menu_name, quantity, unit_price |
| `payments` | 결제 | id, order_id, payment_method, amount, status, created_at |
| `order_history` | 과거 주문 이력 | id, store_id, table_id, session_id, order_data(JSON), completed_at |
