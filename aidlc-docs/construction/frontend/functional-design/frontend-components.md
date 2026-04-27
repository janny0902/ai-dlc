# Unit 3: Frontend — 컴포넌트 설계

## 페이지 구조 (10개)

### 고객용 (/customer)
| 페이지 | 경로 | 주요 컴포넌트 | API 호출 |
|--------|------|-------------|---------|
| 메뉴 | /customer | CategoryNav, MenuCard, MenuDetail | GET /menus, /categories |
| 장바구니 | /customer/cart | CartItem, CartSummary | 없음 (localStorage) |
| 주문+결제 | /customer/order | OrderConfirm, PaymentForm | POST /orders, /payments |
| 주문내역 | /customer/orders | OrderHistoryItem | GET /tables/{id}/orders |
| 테이블설정 | /customer/setup | SetupForm | POST /table/auth |

### 관리자용 (/admin)
| 페이지 | 경로 | 주요 컴포넌트 | API 호출 |
|--------|------|-------------|---------|
| 로그인 | /admin/login | LoginForm | POST /admin/login |
| 대시보드 | /admin/dashboard | TableCard, OrderDetailModal | GET /orders, SSE /orders/stream |
| 테이블관리 | /admin/tables | TableList, TableHistoryModal | GET /tables, POST /complete |
| 메뉴관리 | /admin/menus | MenuForm, MenuList | CRUD /menus, POST /upload |
| 매출관리 | /admin/sales | SalesChart, SalesSummary | GET /sales/daily, /monthly |

## Redux Toolkit Slices

| Slice | 상태 | 영속성 |
|-------|------|--------|
| cartSlice | items[], totalAmount | localStorage 동기화 |
| authSlice | token, storeId, tableId, tableNumber, sessionId, isAdmin | localStorage |
| orderSlice | orders[], loading | API 캐시 |
| menuSlice | menus[], categories[], loading | API 캐시 |
