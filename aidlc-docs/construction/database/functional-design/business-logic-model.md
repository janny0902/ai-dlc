# Unit 1: Database — 비즈니스 로직 모델

---

## 1. 주문 생성 로직

### 입력
- store_id, table_id, items: [{menu_id, quantity}]

### 처리 순서
1. **테이블 검증**: table_id가 store_id에 속하는지 확인
2. **메뉴 검증**: 각 menu_id가 store_id에 속하고 is_available = TRUE인지 확인
3. **가격 조회**: 각 메뉴의 현재 가격 조회
4. **세션 확인/생성**:
   - tables.current_session_id가 NULL이면 → 새 UUID 생성, 세션 시작
   - tables.current_session_id가 존재하면 → 기존 session_id 사용
5. **주문 번호 생성**: `{store_code}-{YYYYMMDD}-{순번}` 형식
6. **총 금액 계산**: SUM(unit_price * quantity)
7. **주문 레코드 생성**: orders 테이블에 INSERT
8. **주문 항목 생성**: order_items 테이블에 각 항목 INSERT (menu_name, unit_price 스냅샷)

### 트랜잭션
- 4~8 단계는 단일 트랜잭션으로 처리
- 실패 시 전체 롤백

---

## 2. 결제 처리 로직

### 입력
- order_id, payment_method ('card')

### 처리 순서
1. **주문 검증**: order_id 존재 확인, is_archived = FALSE 확인
2. **중복 결제 확인**: 해당 order_id에 이미 성공 결제가 있는지 확인
3. **결제 금액 확인**: orders.total_amount 조회
4. **결제 레코드 생성**: payments 테이블에 INSERT (status = 'pending')
5. **Payment Gateway 호출**: 시뮬레이션 (성공/실패 반환)
6. **결제 결과 업데이트**:
   - 성공: payments.status = 'success'
   - 실패: payments.status = 'failed'
7. **주문 상태 업데이트**: 결제 성공 시 orders.status = 'pending' 유지 (주방 확인 대기)

### 트랜잭션
- 4~7 단계는 단일 트랜잭션으로 처리

### 주문-결제 순서
- 주문이 먼저 생성된 후 결제가 진행됨
- 결제 실패 시 주문은 유지되고 재결제 가능 (기존 실패 결제 레코드는 유지, 새 결제 레코드 생성)

---

## 3. 테이블 이용 완료 로직

### 입력
- store_id, table_id

### 처리 순서
1. **테이블 검증**: table_id가 store_id에 속하는지 확인
2. **현재 세션 확인**: tables.current_session_id 조회
   - NULL이면 → 이미 빈 테이블, 에러 반환
3. **주문 아카이브**: 해당 session_id의 모든 주문에 대해:
   - orders.is_archived = TRUE
   - orders.archived_at = NOW()
4. **세션 리셋**:
   - tables.current_session_id = NULL
   - tables.session_started_at = NULL

### 트랜잭션
- 3~4 단계는 단일 트랜잭션으로 처리

### 결과
- 해당 테이블의 현재 주문 목록이 비워짐 (is_archived = TRUE로 필터링)
- 새 고객이 이전 주문 없이 시작 가능
- 아카이브된 주문은 과거 이력 조회 및 매출 집계에 계속 사용 가능

---

## 4. 매출 집계 로직

### 4.1 일별 매출 조회
```sql
SELECT
    DATE(p.created_at) AS sale_date,
    SUM(p.amount) AS total_sales,
    COUNT(*) AS order_count
FROM payments p
JOIN orders o ON p.order_id = o.id
WHERE o.store_id = :store_id
  AND p.status = 'success'
  AND DATE(p.created_at) BETWEEN :date_from AND :date_to
GROUP BY DATE(p.created_at)
ORDER BY sale_date
```

### 4.2 월별 매출 조회
```sql
SELECT
    EXTRACT(MONTH FROM p.created_at) AS sale_month,
    SUM(p.amount) AS total_sales,
    COUNT(*) AS order_count
FROM payments p
JOIN orders o ON p.order_id = o.id
WHERE o.store_id = :store_id
  AND p.status = 'success'
  AND EXTRACT(YEAR FROM p.created_at) = :year
GROUP BY EXTRACT(MONTH FROM p.created_at)
ORDER BY sale_month
```

---

## 5. 주문 삭제 로직 (관리자 직권)

### 입력
- store_id, order_id

### 처리 순서
1. **주문 검증**: order_id가 store_id에 속하는지 확인
2. **결제 확인**: 해당 주문에 결제 레코드가 있는지 확인
   - 결제 레코드 존재 시 → 결제 레코드 먼저 삭제
3. **주문 삭제**: orders 삭제 (order_items는 CASCADE로 자동 삭제)

### 트랜잭션
- 2~3 단계는 단일 트랜잭션으로 처리

---

## 6. 주문 상태 변경 로직

### 입력
- order_id, new_status

### 처리 순서
1. **주문 조회**: 현재 status 확인
2. **상태 전이 검증**:
   - pending → preparing: 허용
   - preparing → completed: 허용
   - 그 외: 거부 (에러 반환)
3. **상태 업데이트**: orders.status = new_status, orders.updated_at = NOW()

---

## 7. 과거 주문 이력 조회 로직

### 입력
- store_id, table_id, date_from (선택), date_to (선택)

### 처리
```sql
SELECT o.*, array_agg(oi.*) AS items
FROM orders o
LEFT JOIN order_items oi ON o.id = oi.order_id
WHERE o.store_id = :store_id
  AND o.table_id = :table_id
  AND o.is_archived = TRUE
  AND (:date_from IS NULL OR o.archived_at >= :date_from)
  AND (:date_to IS NULL OR o.archived_at <= :date_to)
GROUP BY o.id
ORDER BY o.archived_at DESC
```

- is_archived = TRUE인 주문만 조회
- 날짜 필터는 archived_at 기준
- 시간 역순 정렬
