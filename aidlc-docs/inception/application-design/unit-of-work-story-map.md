# 유닛-스토리 매핑 (Unit of Work Story Map)

---

## 매핑 원칙
- 각 스토리는 **모든 관련 유닛**에 매핑됩니다 (레이어 기반 분해이므로 하나의 스토리가 여러 유닛에 걸침)
- **Primary**: 해당 유닛에서 핵심 구현이 이루어지는 경우
- **Supporting**: 해당 유닛에서 지원 역할을 하는 경우

---

## Unit 1: Database — 스토리 매핑

| 스토리 ID | 스토리 제목 | 역할 | DB 관련 작업 |
|-----------|-------------|------|-------------|
| US-C01 | 테이블 태블릿 자동 로그인 | Supporting | tables 테이블 (session_id, password_hash) |
| US-C02 | 카테고리별 메뉴 조회 | Supporting | menus, categories 테이블 |
| US-C03 | 메뉴 상세 정보 확인 | Supporting | menus 테이블 |
| US-C04 | 메뉴를 장바구니에 추가 | — | DB 불필요 (클라이언트 로컬) |
| US-C05 | 장바구니 내역 확인 및 수정 | — | DB 불필요 (클라이언트 로컬) |
| US-C06 | 주문 확정 및 결제 | Supporting | orders, order_items, payments 테이블 |
| US-C07 | 현재 세션 주문 내역 조회 | Supporting | orders, order_items 테이블 |
| US-A01 | 관리자 로그인 | Supporting | admins, stores 테이블 |
| US-A02 | 테이블별 주문 현황 대시보드 | Supporting | orders, tables 테이블 |
| US-A03 | 실시간 신규 주문 알림 | — | DB 불필요 (SSE 인메모리) |
| US-A04 | 주문 상세 확인 및 상태 변경 | Supporting | orders 테이블 (status 컬럼) |
| US-A05 | 테이블 태블릿 초기 설정 | Supporting | tables 테이블 |
| US-A06 | 주문 삭제 | Supporting | orders, order_items 테이블 |
| US-A07 | 테이블 이용 완료 처리 | Supporting | orders, order_history, tables 테이블 |
| US-A08 | 과거 주문 내역 조회 | Supporting | order_history 테이블 |
| US-A09 | 일별/월별 매출 조회 | Supporting | payments 테이블 (집계 쿼리) |
| US-A10 | 매출 차트 시각화 | — | DB 불필요 (프론트엔드 차트) |
| US-A11 | 메뉴 등록 | Supporting | menus, categories 테이블 |
| US-A12 | 메뉴 조회 및 수정 | Supporting | menus 테이블 |
| US-A13 | 메뉴 삭제 및 순서 조정 | Supporting | menus 테이블 (sort_order) |

**Unit 1 관련 스토리**: 17/20 (장바구니 2개 + 차트 1개 제외)

---

## Unit 2: Backend — 스토리 매핑

| 스토리 ID | 스토리 제목 | 역할 | 백엔드 관련 작업 |
|-----------|-------------|------|-----------------|
| US-C01 | 테이블 태블릿 자동 로그인 | Primary | table_auth_router, AuthService, TableService |
| US-C02 | 카테고리별 메뉴 조회 | Primary | menu_router, MenuService |
| US-C03 | 메뉴 상세 정보 확인 | Primary | menu_router, MenuService |
| US-C04 | 메뉴를 장바구니에 추가 | Supporting | cart_router (가격 검증) |
| US-C05 | 장바구니 내역 확인 및 수정 | — | 백엔드 불필요 (클라이언트 로컬) |
| US-C06 | 주문 확정 및 결제 | Primary | order_router, payment_router, OrderService, PaymentService, SSEService |
| US-C07 | 현재 세션 주문 내역 조회 | Primary | order_router, OrderService |
| US-A01 | 관리자 로그인 | Primary | auth_router, AuthService |
| US-A02 | 테이블별 주문 현황 대시보드 | Primary | order_monitor_router, OrderService |
| US-A03 | 실시간 신규 주문 알림 | Primary | order_monitor_router, SSEService |
| US-A04 | 주문 상세 확인 및 상태 변경 | Primary | order_monitor_router, OrderService, SSEService |
| US-A05 | 테이블 태블릿 초기 설정 | Primary | table_mgmt_router, TableService |
| US-A06 | 주문 삭제 | Primary | order_monitor_router, OrderService, SSEService |
| US-A07 | 테이블 이용 완료 처리 | Primary | table_mgmt_router, TableService |
| US-A08 | 과거 주문 내역 조회 | Primary | table_mgmt_router, TableService |
| US-A09 | 일별/월별 매출 조회 | Primary | sales_router, SalesService |
| US-A10 | 매출 차트 시각화 | Supporting | sales_router (데이터 제공) |
| US-A11 | 메뉴 등록 | Primary | menu_mgmt_router, MenuService, S3Service |
| US-A12 | 메뉴 조회 및 수정 | Primary | menu_mgmt_router, MenuService |
| US-A13 | 메뉴 삭제 및 순서 조정 | Primary | menu_mgmt_router, MenuService, S3Service |

**Unit 2 관련 스토리**: 19/20 (장바구니 수정 1개 제외)

---

## Unit 3: Frontend — 스토리 매핑

| 스토리 ID | 스토리 제목 | 역할 | 프론트엔드 관련 작업 |
|-----------|-------------|------|---------------------|
| US-C01 | 테이블 태블릿 자동 로그인 | Primary | setup 페이지, authSlice, localStorage |
| US-C02 | 카테고리별 메뉴 조회 | Primary | customer 페이지, MenuCard, CategoryNav |
| US-C03 | 메뉴 상세 정보 확인 | Primary | MenuDetail 컴포넌트 |
| US-C04 | 메뉴를 장바구니에 추가 | Primary | cartSlice, MenuCard 추가 버튼 |
| US-C05 | 장바구니 내역 확인 및 수정 | Primary | cart 페이지, CartItem, CartSummary, cartSlice |
| US-C06 | 주문 확정 및 결제 | Primary | order 페이지, OrderConfirm, PaymentForm |
| US-C07 | 현재 세션 주문 내역 조회 | Primary | orders 페이지, OrderHistoryItem |
| US-A01 | 관리자 로그인 | Primary | login 페이지, authSlice |
| US-A02 | 테이블별 주문 현황 대시보드 | Primary | dashboard 페이지, TableCard |
| US-A03 | 실시간 신규 주문 알림 | Primary | SSE 클라이언트, 대시보드 자동 업데이트 |
| US-A04 | 주문 상세 확인 및 상태 변경 | Primary | OrderDetailModal, OrderStatusBadge |
| US-A05 | 테이블 태블릿 초기 설정 | Supporting | setup 페이지 (관리자 설정 UI) |
| US-A06 | 주문 삭제 | Primary | 대시보드 삭제 버튼, 확인 Modal |
| US-A07 | 테이블 이용 완료 처리 | Primary | tables 페이지, 이용완료 버튼 |
| US-A08 | 과거 주문 내역 조회 | Primary | TableHistoryModal |
| US-A09 | 일별/월별 매출 조회 | Primary | sales 페이지, SalesSummary |
| US-A10 | 매출 차트 시각화 | Primary | SalesChart (Chart.js) |
| US-A11 | 메뉴 등록 | Primary | menus 페이지, MenuForm |
| US-A12 | 메뉴 조회 및 수정 | Primary | menus 페이지, MenuForm |
| US-A13 | 메뉴 삭제 및 순서 조정 | Primary | menus 페이지, 삭제/순서 UI |

**Unit 3 관련 스토리**: 20/20 (전체)

---

## 매핑 완전성 검증

| 검증 항목 | 결과 |
|-----------|------|
| 모든 스토리가 최소 1개 유닛에 매핑됨 | ✅ (20/20) |
| 모든 스토리에 Primary 유닛이 있음 | ✅ (20/20) |
| 유닛 간 중복 없이 책임 분리됨 | ✅ |
| 장바구니 스토리(US-C04, US-C05)는 프론트엔드 Primary | ✅ (클라이언트 로컬 상태) |

## 유닛별 스토리 수 요약

| 유닛 | Primary | Supporting | 미관련 | 합계 |
|------|---------|-----------|--------|------|
| Unit 1: Database | 0 | 17 | 3 | 17 |
| Unit 2: Backend | 17 | 2 | 1 | 19 |
| Unit 3: Frontend | 19 | 1 | 0 | 20 |
