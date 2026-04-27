# Unit 3: Frontend — Code Generation Plan

## 유닛 컨텍스트
- **유닛**: Frontend (Next.js + Tailwind CSS + Redux Toolkit)
- **코드 위치**: `table-order/frontend/`
- **관련 스토리**: 20개 (Primary role)
- **의존**: Unit 2 (Backend) — REST API 24개 엔드포인트, SSE 스트림

---

## Code Generation Steps

### Step 1: Next.js 프로젝트 초기화 및 설정
- [ ] `frontend/package.json` 생성
- [ ] `frontend/next.config.ts` 생성
- [ ] `frontend/tailwind.config.ts` 생성
- [ ] `frontend/postcss.config.js` 생성
- [ ] `frontend/tsconfig.json` 생성
- [ ] `frontend/src/app/layout.tsx` (루트 레이아웃, Tailwind, Redux Provider)
- [ ] `frontend/src/app/globals.css` (Tailwind 기본 스타일)

### Step 2: Redux Toolkit 스토어 + API 클라이언트
- [ ] `frontend/src/store/index.ts` (스토어 설정)
- [ ] `frontend/src/store/provider.tsx` (Redux Provider)
- [ ] `frontend/src/store/slices/cartSlice.ts`
- [ ] `frontend/src/store/slices/authSlice.ts`
- [ ] `frontend/src/store/slices/orderSlice.ts`
- [ ] `frontend/src/store/slices/menuSlice.ts`
- [ ] `frontend/src/lib/api/client.ts` (Axios 기본 설정)
- [ ] `frontend/src/lib/api/menuApi.ts`
- [ ] `frontend/src/lib/api/orderApi.ts`
- [ ] `frontend/src/lib/api/paymentApi.ts`
- [ ] `frontend/src/lib/api/authApi.ts`
- [ ] `frontend/src/lib/api/tableApi.ts`
- [ ] `frontend/src/lib/api/salesApi.ts`
- [ ] `frontend/src/lib/sse.ts` (SSE 클라이언트)
- [ ] `frontend/src/lib/storage.ts` (localStorage 유틸리티)
- [ ] `frontend/src/types/` (TypeScript 타입 정의)

### Step 3: 공통 UI 컴포넌트
- [ ] `frontend/src/components/common/Button.tsx`
- [ ] `frontend/src/components/common/Modal.tsx`
- [ ] `frontend/src/components/common/Loading.tsx`
- [ ] `frontend/src/components/common/ErrorMessage.tsx`
- [ ] `frontend/src/components/common/Toast.tsx`

### Step 4: 고객용 페이지 + 컴포넌트
- [ ] `frontend/src/app/customer/page.tsx` (메뉴 화면)
- [ ] `frontend/src/app/customer/layout.tsx` (고객 레이아웃)
- [ ] `frontend/src/components/customer/CategoryNav.tsx`
- [ ] `frontend/src/components/customer/MenuCard.tsx`
- [ ] `frontend/src/components/customer/MenuDetail.tsx`
- [ ] `frontend/src/app/customer/cart/page.tsx` (장바구니)
- [ ] `frontend/src/components/customer/CartItem.tsx`
- [ ] `frontend/src/components/customer/CartSummary.tsx`
- [ ] `frontend/src/app/customer/order/page.tsx` (주문+결제)
- [ ] `frontend/src/components/customer/OrderConfirm.tsx`
- [ ] `frontend/src/components/customer/PaymentForm.tsx`
- [ ] `frontend/src/app/customer/orders/page.tsx` (주문내역)
- [ ] `frontend/src/components/customer/OrderHistoryItem.tsx`
- [ ] `frontend/src/app/customer/setup/page.tsx` (테이블설정)

### Step 5: 관리자용 페이지 + 컴포넌트
- [ ] `frontend/src/app/admin/login/page.tsx` (로그인)
- [ ] `frontend/src/app/admin/layout.tsx` (관리자 레이아웃 + 사이드바)
- [ ] `frontend/src/app/admin/dashboard/page.tsx` (대시보드)
- [ ] `frontend/src/components/admin/TableCard.tsx`
- [ ] `frontend/src/components/admin/OrderDetailModal.tsx`
- [ ] `frontend/src/components/admin/OrderStatusBadge.tsx`
- [ ] `frontend/src/app/admin/tables/page.tsx` (테이블관리)
- [ ] `frontend/src/components/admin/TableHistoryModal.tsx`
- [ ] `frontend/src/app/admin/menus/page.tsx` (메뉴관리)
- [ ] `frontend/src/components/admin/MenuForm.tsx`
- [ ] `frontend/src/app/admin/sales/page.tsx` (매출관리)
- [ ] `frontend/src/components/admin/SalesChart.tsx`
- [ ] `frontend/src/components/admin/SalesSummary.tsx`

### Step 6: 코드 요약 문서
- [ ] `aidlc-docs/construction/frontend/code/code-summary.md`
