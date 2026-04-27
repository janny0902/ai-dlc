# Unit 3: Frontend — Code Summary

## 생성된 파일 (~55 파일)

### 프로젝트 설정 (7개)
- package.json, next.config.ts, tailwind.config.ts, postcss.config.js
- tsconfig.json, src/app/layout.tsx, src/app/globals.css

### Redux + API + 유틸리티 (16개)
- store/index.ts, store/provider.tsx
- store/slices/: cartSlice, authSlice, orderSlice, menuSlice
- lib/api/: client, authApi, menuApi, orderApi, paymentApi, tableApi, salesApi
- lib/sse.ts, lib/storage.ts, types/index.ts

### 공통 컴포넌트 (5개)
- Button, Modal, Loading, ErrorMessage, Toast

### 고객용 (14개)
- 페이지: customer/page, cart/page, order/page, orders/page, setup/page
- 레이아웃: customer/layout
- 컴포넌트: CategoryNav, MenuCard, MenuDetail, CartItem, CartSummary,
  OrderConfirm, PaymentForm, OrderHistoryItem

### 관리자용 (13개)
- 페이지: admin/login/page, dashboard/page, tables/page, menus/page, sales/page
- 레이아웃: admin/layout
- 컴포넌트: TableCard, OrderDetailModal, OrderStatusBadge,
  TableHistoryModal, MenuForm, SalesChart, SalesSummary

## 실행 방법

```bash
cd frontend
npm install
npm run dev
# http://localhost:3000
```

## 주요 경로
- /customer — 고객 메뉴 화면
- /customer/setup — 테이블 초기 설정
- /admin/login — 관리자 로그인
- /admin/dashboard — 주문 모니터링
