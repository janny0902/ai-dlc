# Unit 1: Database — 도메인 엔티티 상세 설계

---

## 1. stores (매장)

| 컬럼 | 타입 | 제약조건 | 설명 |
|------|------|----------|------|
| id | SERIAL | PK | 매장 고유 ID |
| store_code | VARCHAR(50) | UNIQUE, NOT NULL | 매장 식별 코드 (로그인용) |
| name | VARCHAR(100) | NOT NULL | 매장명 |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 생성 시각 |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 수정 시각 |

**인덱스**: `idx_stores_store_code` ON (store_code) — 로그인 시 매장 코드 조회

---

## 2. admins (관리자)

| 컬럼 | 타입 | 제약조건 | 설명 |
|------|------|----------|------|
| id | SERIAL | PK | 관리자 고유 ID |
| store_id | INTEGER | FK → stores(id), NOT NULL | 소속 매장 |
| username | VARCHAR(50) | NOT NULL | 사용자명 |
| password_hash | VARCHAR(255) | NOT NULL | bcrypt 해시 비밀번호 |
| login_attempts | INTEGER | NOT NULL, DEFAULT 0 | 연속 로그인 실패 횟수 |
| locked_until | TIMESTAMP | NULL | 계정 잠금 해제 시각 |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 생성 시각 |

**인덱스**: `idx_admins_store_username` ON (store_id, username) UNIQUE — 매장 내 사용자명 유일
**제약**: 동일 매장 내 username 중복 불가

---

## 3. categories (메뉴 카테고리)

| 컬럼 | 타입 | 제약조건 | 설명 |
|------|------|----------|------|
| id | SERIAL | PK | 카테고리 고유 ID |
| store_id | INTEGER | FK → stores(id), NOT NULL | 소속 매장 |
| name | VARCHAR(50) | NOT NULL | 카테고리명 |
| sort_order | INTEGER | NOT NULL, DEFAULT 0 | 노출 순서 |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 생성 시각 |

**인덱스**: `idx_categories_store_sort` ON (store_id, sort_order) — 매장별 정렬 조회

---

## 4. menus (메뉴)

| 컬럼 | 타입 | 제약조건 | 설명 |
|------|------|----------|------|
| id | SERIAL | PK | 메뉴 고유 ID |
| store_id | INTEGER | FK → stores(id), NOT NULL | 소속 매장 |
| category_id | INTEGER | FK → categories(id), NOT NULL | 소속 카테고리 |
| name | VARCHAR(100) | NOT NULL | 메뉴명 |
| price | DECIMAL(10,0) | NOT NULL, CHECK(price >= 0) | 가격 (원) |
| description | TEXT | NULL | 메뉴 설명 |
| image_url | VARCHAR(500) | NULL | S3 이미지 URL |
| sort_order | INTEGER | NOT NULL, DEFAULT 0 | 노출 순서 |
| is_available | BOOLEAN | NOT NULL, DEFAULT TRUE | 판매 가능 여부 |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 생성 시각 |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 수정 시각 |

**인덱스**:
- `idx_menus_store_category` ON (store_id, category_id, sort_order) — 카테고리별 메뉴 조회
- `idx_menus_store_available` ON (store_id, is_available) — 판매 가능 메뉴 필터

---

## 5. tables (테이블)

| 컬럼 | 타입 | 제약조건 | 설명 |
|------|------|----------|------|
| id | SERIAL | PK | 테이블 고유 ID |
| store_id | INTEGER | FK → stores(id), NOT NULL | 소속 매장 |
| table_number | INTEGER | NOT NULL | 테이블 번호 |
| password_hash | VARCHAR(255) | NOT NULL | bcrypt 해시 비밀번호 |
| current_session_id | UUID | NULL | 현재 세션 ID (NULL = 빈 테이블) |
| session_started_at | TIMESTAMP | NULL | 현재 세션 시작 시각 |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 생성 시각 |

**인덱스**:
- `idx_tables_store_number` ON (store_id, table_number) UNIQUE — 매장 내 테이블 번호 유일
- `idx_tables_session` ON (current_session_id) — 세션 ID 조회

**세션 관리**: `current_session_id`가 NULL이면 빈 테이블. 첫 주문 시 UUID 생성하여 세션 시작. 이용 완료 시 NULL로 리셋.

---

## 6. orders (주문)

| 컬럼 | 타입 | 제약조건 | 설명 |
|------|------|----------|------|
| id | SERIAL | PK | 주문 고유 ID |
| store_id | INTEGER | FK → stores(id), NOT NULL | 소속 매장 |
| table_id | INTEGER | FK → tables(id), NOT NULL | 주문 테이블 |
| session_id | UUID | NOT NULL | 테이블 세션 ID |
| order_number | VARCHAR(20) | NOT NULL | 주문 번호 (표시용) |
| status | VARCHAR(20) | NOT NULL, DEFAULT 'pending' | 주문 상태 |
| total_amount | DECIMAL(10,0) | NOT NULL, CHECK(total_amount >= 0) | 총 주문 금액 |
| is_archived | BOOLEAN | NOT NULL, DEFAULT FALSE | 아카이브 여부 |
| archived_at | TIMESTAMP | NULL | 아카이브 시각 |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 주문 시각 |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 수정 시각 |

**status 허용값**: `'pending'` (대기중), `'preparing'` (준비중), `'completed'` (완료)

**인덱스**:
- `idx_orders_store_table_session` ON (store_id, table_id, session_id) WHERE is_archived = FALSE — 현재 세션 주문 조회
- `idx_orders_store_active` ON (store_id, is_archived) — 매장 활성 주문 조회
- `idx_orders_store_archived` ON (store_id, is_archived, archived_at) — 아카이브 주문 조회 (과거 이력)

---

## 7. order_items (주문 항목)

| 컬럼 | 타입 | 제약조건 | 설명 |
|------|------|----------|------|
| id | SERIAL | PK | 주문 항목 고유 ID |
| order_id | INTEGER | FK → orders(id) ON DELETE CASCADE, NOT NULL | 소속 주문 |
| menu_id | INTEGER | FK → menus(id), NOT NULL | 메뉴 참조 |
| menu_name | VARCHAR(100) | NOT NULL | 주문 시점 메뉴명 (스냅샷) |
| quantity | INTEGER | NOT NULL, CHECK(quantity > 0) | 수량 |
| unit_price | DECIMAL(10,0) | NOT NULL, CHECK(unit_price >= 0) | 주문 시점 단가 (스냅샷) |

**인덱스**: `idx_order_items_order` ON (order_id) — 주문별 항목 조회

**가격 스냅샷**: `unit_price`와 `menu_name`은 주문 시점의 값을 저장. 메뉴 가격/이름이 변경되어도 기존 주문에 영향 없음.

---

## 8. payments (결제)

| 컬럼 | 타입 | 제약조건 | 설명 |
|------|------|----------|------|
| id | SERIAL | PK | 결제 고유 ID |
| order_id | INTEGER | FK → orders(id), NOT NULL, UNIQUE | 주문 참조 (1:1) |
| payment_method | VARCHAR(20) | NOT NULL | 결제 수단 ('card') |
| amount | DECIMAL(10,0) | NOT NULL, CHECK(amount >= 0) | 결제 금액 |
| status | VARCHAR(20) | NOT NULL | 결제 상태 |
| transaction_id | VARCHAR(100) | NULL | 외부 거래 ID (PG 연동 시 사용) |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 결제 시각 |

**status 허용값**: `'success'` (성공), `'failed'` (실패), `'pending'` (처리중)

**인덱스**:
- `idx_payments_order` ON (order_id) UNIQUE — 주문당 1건 결제
- `idx_payments_status_created` ON (status, created_at) — 매출 집계용 (성공 결제 기간 조회)

---

## 엔티티 관계도 (ER Diagram)

```
stores (1) ----< admins (N)
  |
  +----< categories (1) ----< menus (N)
  |
  +----< tables (1) ----< orders (N) ----< order_items (N)
                                |
                                +---- payments (1)
```

**관계 요약**:
- stores → admins: 1:N (매장당 여러 관리자)
- stores → categories: 1:N (매장당 여러 카테고리)
- categories → menus: 1:N (카테고리당 여러 메뉴)
- stores → tables: 1:N (매장당 여러 테이블)
- tables → orders: 1:N (테이블당 여러 주문)
- orders → order_items: 1:N (주문당 여러 항목, CASCADE DELETE)
- orders → payments: 1:1 (주문당 1건 결제)
