# Unit 1: Database — 비즈니스 규칙

---

## 1. 데이터 검증 규칙

### 1.1 매장 (stores)
- store_code: 필수, 1~50자, 시스템 전체에서 유일
- name: 필수, 1~100자

### 1.2 관리자 (admins)
- username: 필수, 1~50자, 동일 매장 내 유일
- password_hash: 필수, bcrypt 해시 (원본 비밀번호 최소 4자)
- login_attempts: 0 이상 정수

### 1.3 카테고리 (categories)
- name: 필수, 1~50자
- sort_order: 0 이상 정수

### 1.4 메뉴 (menus)
- name: 필수, 1~100자
- price: 필수, 0 이상 정수 (원 단위)
- category_id: 필수, 동일 매장의 카테고리만 참조 가능
- image_url: 선택, 최대 500자
- sort_order: 0 이상 정수

### 1.5 테이블 (tables)
- table_number: 필수, 양의 정수, 동일 매장 내 유일
- password_hash: 필수, bcrypt 해시

### 1.6 주문 (orders)
- session_id: 필수, 유효한 UUID
- order_number: 필수, 매장 내 유일한 주문 번호
- total_amount: 필수, 0 이상 정수
- status: 필수, 허용값만 가능 ('pending', 'preparing', 'completed')

### 1.7 주문 항목 (order_items)
- menu_name: 필수, 주문 시점 메뉴명 스냅샷
- quantity: 필수, 1 이상 정수
- unit_price: 필수, 0 이상 정수, 주문 시점 가격 스냅샷

### 1.8 결제 (payments)
- payment_method: 필수, 허용값 ('card')
- amount: 필수, 0 이상 정수, 주문 total_amount와 일치해야 함
- status: 필수, 허용값 ('pending', 'success', 'failed')

---

## 2. 참조 무결성 규칙

| 부모 테이블 | 자식 테이블 | 삭제 시 동작 | 근거 |
|------------|------------|-------------|------|
| stores | admins | RESTRICT | 매장 삭제 시 관리자 먼저 삭제 필요 |
| stores | categories | RESTRICT | 매장 삭제 시 카테고리 먼저 삭제 필요 |
| stores | tables | RESTRICT | 매장 삭제 시 테이블 먼저 삭제 필요 |
| stores | orders | RESTRICT | 매장 삭제 시 주문 먼저 처리 필요 |
| categories | menus | RESTRICT | 카테고리 삭제 시 메뉴 먼저 이동/삭제 필요 |
| tables | orders | RESTRICT | 테이블 삭제 시 주문 먼저 처리 필요 |
| orders | order_items | CASCADE | 주문 삭제 시 항목도 함께 삭제 |
| orders | payments | RESTRICT | 결제 있는 주문은 직접 삭제 불가 |
| menus | order_items | RESTRICT | 주문에 사용된 메뉴는 삭제 불가 |

---

## 3. 상태 전이 규칙

### 3.1 주문 상태 (orders.status)
```
pending (대기중) --> preparing (준비중) --> completed (완료)
```
- `pending` → `preparing`: 허용
- `preparing` → `completed`: 허용
- `completed` → 다른 상태: 불허 (완료된 주문은 상태 변경 불가)
- `preparing` → `pending`: 불허 (역방향 전이 불가)
- 삭제: 모든 상태에서 관리자 직권 삭제 가능

### 3.2 결제 상태 (payments.status)
```
pending (처리중) --> success (성공)
pending (처리중) --> failed (실패)
```
- `pending` → `success`: 허용
- `pending` → `failed`: 허용
- `success` → 다른 상태: 불허 (성공한 결제는 변경 불가)
- `failed` → 다른 상태: 불허 (실패한 결제는 변경 불가, 재시도 시 새 결제 레코드 생성)

### 3.3 테이블 세션 상태
```
빈 테이블 (session_id = NULL) --> 사용중 (session_id = UUID) --> 이용 완료 (session_id = NULL)
```
- 빈 테이블 → 사용중: 첫 주문 생성 시 자동 전이 (UUID 생성)
- 사용중 → 이용 완료: 관리자 "이용 완료" 처리 시 전이
- 이용 완료 → 사용중: 다음 고객의 첫 주문 시 자동 전이

---

## 4. 세션 관리 규칙

### 4.1 세션 시작
- 테이블의 `current_session_id`가 NULL인 상태에서 첫 주문이 생성되면:
  1. 새 UUID 생성
  2. tables.current_session_id = 새 UUID
  3. tables.session_started_at = NOW()
  4. orders.session_id = 새 UUID

### 4.2 세션 중 추가 주문
- 테이블의 `current_session_id`가 존재하면:
  1. 기존 session_id를 orders.session_id에 사용

### 4.3 세션 종료 (이용 완료)
- 관리자가 "이용 완료" 처리 시:
  1. 해당 세션의 모든 주문에 `is_archived = TRUE`, `archived_at = NOW()` 설정
  2. tables.current_session_id = NULL
  3. tables.session_started_at = NULL

---

## 5. 주문 번호 생성 규칙
- 형식: `{매장코드}-{YYYYMMDD}-{순번}`
- 예: `STORE01-20260427-001`
- 순번은 매장별, 일별로 1부터 시작
- 동일 매장, 동일 날짜 내에서 유일

---

## 6. 매출 집계 규칙
- **집계 대상**: payments.status = 'success'인 결제만 포함
- **일별 매출**: payments.created_at 기준 날짜별 SUM(amount), COUNT(*)
- **월별 매출**: payments.created_at 기준 월별 SUM(amount), COUNT(*)
- **매장 격리**: 반드시 orders.store_id 기준으로 필터링
- **아카이브 주문 포함**: is_archived 여부와 관계없이 성공 결제 전체 집계

---

## 7. 인덱스 전략 요약

| 테이블 | 인덱스 | 용도 |
|--------|--------|------|
| stores | idx_stores_store_code (UNIQUE) | 매장 코드 조회 |
| admins | idx_admins_store_username (UNIQUE) | 관리자 로그인 |
| categories | idx_categories_store_sort | 카테고리 정렬 조회 |
| menus | idx_menus_store_category | 카테고리별 메뉴 조회 |
| menus | idx_menus_store_available | 판매 가능 메뉴 필터 |
| tables | idx_tables_store_number (UNIQUE) | 테이블 번호 조회 |
| tables | idx_tables_session | 세션 ID 조회 |
| orders | idx_orders_store_table_session (PARTIAL) | 현재 세션 주문 조회 |
| orders | idx_orders_store_active | 활성 주문 조회 |
| orders | idx_orders_store_archived | 과거 이력 조회 |
| order_items | idx_order_items_order | 주문별 항목 조회 |
| payments | idx_payments_order (UNIQUE) | 주문당 결제 조회 |
| payments | idx_payments_status_created | 매출 집계 |
