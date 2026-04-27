# 컴포넌트 의존관계 (Component Dependencies)

---

## 1. 시스템 레벨 의존관계

```
+-------------------+         +-------------------+         +------------------+
|                   |  REST   |                   |         |                  |
|   Next.js SPA     | ------> |   FastAPI Server  | ------> |   PostgreSQL     |
|   (Frontend)      | <------ |   (Backend API)   | <------ |   (Database)     |
|                   |   SSE   |                   |         |                  |
+-------------------+         +-------------------+         +------------------+
                                      |
                                      v
                              +------------------+
                              |    AWS S3        |
                              |  (Image Store)   |
                              +------------------+
```

### 통신 프로토콜
| 연결 | 프로토콜 | 방향 | 용도 |
|------|----------|------|------|
| Frontend → Backend | HTTP REST | 요청-응답 | API 호출 (CRUD, 인증, 결제) |
| Backend → Frontend | SSE | 서버→클라이언트 | 실시간 주문 업데이트 |
| Backend → PostgreSQL | TCP (asyncpg) | 양방향 | 데이터 읽기/쓰기 |
| Backend → S3 | HTTPS (boto3) | 요청-응답 | 이미지 업로드/삭제 |

---

## 2. 백엔드 내부 의존관계 매트릭스

### Router → Service 의존관계

| Router | 의존하는 Service |
|--------|-----------------|
| menu_router | MenuService |
| cart_router | MenuService (가격 검증) |
| order_router | OrderService |
| payment_router | PaymentService |
| table_auth_router | TableService, AuthService |
| auth_router | AuthService |
| order_monitor_router | OrderService, SSEService |
| table_mgmt_router | TableService |
| menu_mgmt_router | MenuService |
| sales_router | SalesService |

### Service → Repository 의존관계

| Service | 의존하는 Repository | 의존하는 Service |
|---------|-------------------|-----------------|
| MenuService | MenuRepository, CategoryRepository | S3Service |
| OrderService | OrderRepository, MenuRepository | SSEService |
| PaymentService | PaymentRepository, OrderRepository | — |
| TableService | TableRepository, OrderRepository, OrderHistoryRepository | — |
| AuthService | AdminRepository | — |
| SalesService | SalesRepository | — |
| SSEService | — | — |
| S3Service | — | — |

### 의존관계 다이어그램

```
Router Layer          Service Layer           Repository Layer        External
+-----------+         +---------------+       +------------------+
| menu      | ------> | MenuService   | ----> | MenuRepository   |
| (customer)|         |               | ----> | CategoryRepo     |
+-----------+         |               | ----> | S3Service -------+--> AWS S3
                      +---------------+       +------------------+

+-----------+         +---------------+       +------------------+
| order     | ------> | OrderService  | ----> | OrderRepository  |
| (customer)|         |               | ----> | MenuRepository   |
+-----------+         |               | ----> | SSEService       |
                      +---------------+       +------------------+

+-----------+         +---------------+       +------------------+
| payment   | ------> | PaymentService| ----> | PaymentRepository|
| (customer)|         |               | ----> | OrderRepository  |
+-----------+         +---------------+       +------------------+

+-----------+         +---------------+       +------------------+
| order_mon | ------> | OrderService  |       |                  |
| (admin)   | ------> | SSEService    |       |                  |
+-----------+         +---------------+       +------------------+

+-----------+         +---------------+       +------------------+
| table_mgmt| ------> | TableService  | ----> | TableRepository  |
| (admin)   |         |               | ----> | OrderRepository  |
+-----------+         |               | ----> | OrderHistoryRepo |
                      +---------------+       +------------------+

+-----------+         +---------------+       +------------------+
| sales     | ------> | SalesService  | ----> | SalesRepository  |
| (admin)   |         +---------------+       +------------------+
+-----------+

+-----------+         +---------------+       +------------------+
| auth      | ------> | AuthService   | ----> | AdminRepository  |
| (admin)   |         +---------------+       +------------------+
+-----------+
```

---

## 3. 프론트엔드 내부 의존관계

### 페이지 → Store Slice 의존관계

| 페이지 | 의존하는 Slice | 의존하는 API |
|--------|---------------|-------------|
| 메뉴 화면 (customer) | menuSlice, cartSlice | menuApi |
| 장바구니 (customer) | cartSlice | — (로컬 상태) |
| 주문/결제 (customer) | cartSlice, orderSlice | orderApi, paymentApi |
| 주문 내역 (customer) | orderSlice | orderApi |
| 테이블 설정 (customer) | authSlice | authApi |
| 관리자 로그인 (admin) | authSlice | authApi |
| 대시보드 (admin) | orderSlice | orderApi, SSE |
| 테이블 관리 (admin) | — | tableApi |
| 메뉴 관리 (admin) | menuSlice | menuApi |
| 매출 관리 (admin) | — | salesApi |

### API 클라이언트 → 백엔드 엔드포인트 매핑

| API 클라이언트 | 백엔드 Router | 주요 엔드포인트 |
|---------------|-------------|----------------|
| menuApi | menu_router, menu_mgmt_router | GET /menus, POST /admin/menus |
| orderApi | order_router, order_monitor_router | POST /orders, GET /admin/orders |
| paymentApi | payment_router | POST /payments |
| authApi | auth_router, table_auth_router | POST /admin/login, POST /table/auth |
| tableApi | table_mgmt_router | POST /admin/tables/complete |
| salesApi | sales_router | GET /admin/sales/daily |

---

## 4. 데이터 흐름

### 고객 주문 플로우
```
1. 메뉴 조회:  Frontend --GET /menus--> menu_router --> MenuService --> MenuRepo --> DB
2. 주문 생성:  Frontend --POST /orders--> order_router --> OrderService --> OrderRepo --> DB
                                                              +--> SSEService --> Admin Dashboard
3. 결제 처리:  Frontend --POST /payments--> payment_router --> PaymentService --> PaymentRepo --> DB
```

### 관리자 실시간 모니터링 플로우
```
1. SSE 연결:   Admin Dashboard --GET /admin/orders/stream--> order_monitor_router --> SSEService
2. 주문 수신:  SSEService --push--> Admin Dashboard (자동 업데이트)
3. 상태 변경:  Admin Dashboard --PATCH /admin/orders/{id}/status--> order_monitor_router --> OrderService
                                                                        +--> SSEService --> Customer (상태 업데이트)
```

### 테이블 이용 완료 플로우
```
1. 이용 완료:  Admin --POST /admin/tables/{id}/complete--> table_mgmt_router --> TableService
                                                                +--> OrderRepo (현재 주문 조회)
                                                                +--> OrderHistoryRepo (이력 저장)
                                                                +--> TableRepo (세션 리셋)
```
