# 테이블오더 서비스 애플리케이션 설계 (통합 문서)

---

## 1. 기술 스택 요약

| 영역 | 기술 | 비고 |
|------|------|------|
| 백엔드 | Python + FastAPI | 레이어드 아키텍처 (Router → Service → Repository) |
| DB 접근 | SQLAlchemy Core | 쿼리 빌더 방식, Alembic 마이그레이션 |
| 프론트엔드 | Next.js (React) | App Router, 단일 앱 라우팅 분리 |
| 상태 관리 | Redux Toolkit | cartSlice, authSlice, orderSlice, menuSlice |
| UI 스타일링 | Tailwind CSS + Headless UI | 유틸리티 기반, 터치 친화적 |
| 차트 | Chart.js + react-chartjs-2 | 매출 시각화 |
| 데이터베이스 | PostgreSQL | 관계형, 9개 테이블 |
| 이미지 저장 | AWS S3 | 메뉴 이미지 |
| 실시간 통신 | SSE (Server-Sent Events) | 주문 모니터링 |
| API 문서 | Swagger UI + ReDoc | FastAPI 내장, OpenAPI 3.0 |
| 인증 | JWT (관리자), 로컬 저장 (테이블) | bcrypt 해싱 |

---

## 2. 시스템 아키텍처

```
+-------------------+         +-------------------+         +------------------+
|                   |  REST   |                   |         |                  |
|   Next.js SPA     | ------> |   FastAPI Server  | ------> |   PostgreSQL     |
|   (Frontend)      | <------ |   (Backend API)   | <------ |   (Database)     |
|                   |   SSE   |                   |         |                  |
+-------------------+         +-------------------+         +------------------+
  Tailwind CSS                  Router Layer                   9 Tables
  Redux Toolkit                 Service Layer                  SQLAlchemy Core
  Chart.js                      Repository Layer
                                Swagger UI (/docs)
                                      |
                                      v
                              +------------------+
                              |    AWS S3        |
                              |  (Image Store)   |
                              +------------------+
```

---

## 3. 백엔드 레이어드 아키텍처

### 3.1 레이어 구조
```
Router Layer (API 엔드포인트)
    |
    v
Service Layer (비즈니스 로직)
    |
    v
Repository Layer (DB 접근 - SQLAlchemy Core)
    |
    v
PostgreSQL Database
```

### 3.2 Router 컴포넌트 (10개)

**고객용 (5개)**: menu_router, cart_router, order_router, payment_router, table_auth_router
**관리자용 (5개)**: auth_router, order_monitor_router, table_mgmt_router, menu_mgmt_router, sales_router

### 3.3 Service 컴포넌트 (8개)

MenuService, OrderService, PaymentService, TableService, AuthService, SalesService, SSEService, S3Service

### 3.4 Repository 컴포넌트 (8개)

StoreRepository, MenuRepository, TableRepository, OrderRepository, PaymentRepository, OrderHistoryRepository, SalesRepository, AdminRepository

---

## 4. 프론트엔드 구조

### 4.1 페이지 라우팅

**고객용 (`/customer/*`)**:
- `/customer` — 메뉴 화면 (기본)
- `/customer/cart` — 장바구니
- `/customer/order` — 주문 확인 + 결제
- `/customer/orders` — 주문 내역
- `/customer/setup` — 테이블 초기 설정

**관리자용 (`/admin/*`)**:
- `/admin/login` — 로그인
- `/admin/dashboard` — 주문 모니터링 대시보드
- `/admin/tables` — 테이블 관리
- `/admin/menus` — 메뉴 관리
- `/admin/sales` — 매출 관리

### 4.2 Redux Toolkit Store

| Slice | 상태 | 영속성 |
|-------|------|--------|
| cartSlice | 장바구니 아이템, 수량, 총액 | localStorage 동기화 |
| authSlice | JWT 토큰, 매장/테이블 정보 | localStorage |
| orderSlice | 주문 목록, 주문 상태 | SSE 실시간 업데이트 |
| menuSlice | 메뉴 목록, 카테고리 | API 캐시 |

---

## 5. 데이터베이스 설계

### 5.1 엔티티 관계도

```
stores (1) ----< admins (N)
stores (1) ----< categories (N)
stores (1) ----< tables (N)
stores (1) ----< orders (N)
categories (1) ----< menus (N)
stores (1) ----< menus (N)
tables (1) ----< orders (N)
orders (1) ----< order_items (N)
orders (1) ----< payments (1)
stores (1) ----< order_history (N)
```

### 5.2 테이블 목록 (9개)

| 테이블 | 설명 | 주요 관계 |
|--------|------|-----------|
| stores | 매장 정보 | 최상위 엔티티 (다중 매장) |
| admins | 관리자 계정 | stores → admins (1:N) |
| categories | 메뉴 카테고리 | stores → categories (1:N) |
| menus | 메뉴 항목 | categories → menus (1:N) |
| tables | 테이블 정보 | stores → tables (1:N) |
| orders | 주문 | tables → orders (1:N) |
| order_items | 주문 항목 | orders → order_items (1:N) |
| payments | 결제 | orders → payments (1:1) |
| order_history | 과거 주문 이력 | stores → order_history (1:N) |

---

## 6. API 엔드포인트 개요

### 6.1 고객용 API

| 메서드 | 엔드포인트 | 설명 | Swagger 태그 |
|--------|-----------|------|-------------|
| POST | /api/table/auth | 테이블 태블릿 인증 | Customer - Auth |
| GET | /api/stores/{id}/menus | 메뉴 목록 조회 | Customer - Menu |
| GET | /api/stores/{id}/menus/{menu_id} | 메뉴 상세 조회 | Customer - Menu |
| GET | /api/stores/{id}/categories | 카테고리 목록 | Customer - Menu |
| POST | /api/stores/{id}/orders | 주문 생성 | Customer - Order |
| GET | /api/stores/{id}/tables/{table_id}/orders | 세션 주문 조회 | Customer - Order |
| POST | /api/payments | 결제 처리 | Customer - Payment |

### 6.2 관리자용 API

| 메서드 | 엔드포인트 | 설명 | Swagger 태그 |
|--------|-----------|------|-------------|
| POST | /api/admin/login | 관리자 로그인 | Admin - Auth |
| GET | /api/admin/stores/{id}/orders | 매장 주문 조회 | Admin - Order |
| GET | /api/admin/stores/{id}/orders/stream | SSE 주문 스트림 | Admin - Order |
| PATCH | /api/admin/orders/{id}/status | 주문 상태 변경 | Admin - Order |
| DELETE | /api/admin/orders/{id} | 주문 삭제 | Admin - Order |
| GET | /api/admin/stores/{id}/tables | 테이블 목록 | Admin - Table |
| POST | /api/admin/tables/setup | 테이블 초기 설정 | Admin - Table |
| POST | /api/admin/tables/{id}/complete | 이용 완료 | Admin - Table |
| GET | /api/admin/tables/{id}/history | 과거 이력 | Admin - Table |
| GET | /api/admin/stores/{id}/menus | 메뉴 목록 (관리) | Admin - Menu |
| POST | /api/admin/stores/{id}/menus | 메뉴 등록 | Admin - Menu |
| PUT | /api/admin/menus/{id} | 메뉴 수정 | Admin - Menu |
| DELETE | /api/admin/menus/{id} | 메뉴 삭제 | Admin - Menu |
| PUT | /api/admin/stores/{id}/menus/order | 메뉴 순서 변경 | Admin - Menu |
| POST | /api/admin/upload/image | 이미지 업로드 | Admin - Menu |
| GET | /api/admin/stores/{id}/sales/daily | 일별 매출 | Admin - Sales |
| GET | /api/admin/stores/{id}/sales/monthly | 월별 매출 | Admin - Sales |

---

## 7. 핵심 데이터 흐름

### 7.1 고객 주문+결제 플로우
1. 메뉴 조회 → 장바구니 추가 (localStorage)
2. 주문 확인 → 결제 요청 (POST /payments)
3. 결제 성공 → 주문 생성 (POST /orders) → SSE 이벤트 발행
4. 장바구니 비우기 → 메뉴 화면 리다이렉트

### 7.2 관리자 실시간 모니터링 플로우
1. SSE 연결 (GET /orders/stream)
2. 신규 주문 수신 → 대시보드 자동 업데이트
3. 주문 상태 변경 (PATCH /orders/{id}/status) → SSE 이벤트 발행

### 7.3 테이블 이용 완료 플로우
1. 이용 완료 요청 (POST /tables/{id}/complete)
2. 현재 세션 주문 → 주문 이력(order_history)으로 이동
3. 테이블 세션 리셋 (session_id 갱신, 주문 목록 초기화)

---

## 상세 설계 문서 참조
- 컴포넌트 정의: `components.md`
- 컴포넌트 메서드: `component-methods.md`
- 서비스 정의: `services.md`
- 의존관계: `component-dependency.md`
