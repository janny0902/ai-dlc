# Unit 2: Backend — 비즈니스 규칙

> DB 레벨 규칙은 Unit 1에서 정의 완료. 여기서는 Service 레이어 비즈니스 규칙을 정의합니다.

---

## 1. 인증 규칙

### 관리자 로그인
- 로그인 시도 제한: 5회 연속 실패 시 15분 잠금
- 잠금 해제: locked_until 시각 경과 후 자동 해제, login_attempts 리셋
- JWT 토큰: 16시간 만료, HS256 알고리즘
- 토큰 페이로드: {admin_id, store_id, username, exp}

### 테이블 태블릿 인증
- store_code + table_number + password로 인증
- 인증 성공 시 store_id, table_id, current_session_id 반환
- 별도 토큰 발급 없음 (클라이언트가 store_id/table_id를 로컬 저장)

## 2. 메뉴 규칙

### 메뉴 조회 (고객용)
- is_available = TRUE인 메뉴만 반환
- sort_order 기준 정렬
- 매장 store_id 필터 필수

### 메뉴 관리 (관리자용)
- 모든 메뉴 반환 (is_available 무관)
- 메뉴 삭제 시: 해당 메뉴가 주문에 사용된 경우 삭제 불가 (RESTRICT)
- 이미지 업로드: S3에 업로드 후 URL 반환, 메뉴 수정 시 기존 이미지 S3에서 삭제

## 3. 주문 규칙

### 주문 생성
- 메뉴 가격 검증: 주문 시점의 menus.price를 order_items.unit_price에 스냅샷
- 메뉴 가용성 검증: is_available = FALSE인 메뉴는 주문 불가
- 세션 자동 생성: table의 current_session_id가 NULL이면 새 UUID 생성
- 주문 번호: {store_code}-{YYYYMMDD}-{순번} 형식
- 총 금액: SUM(unit_price * quantity) 서버에서 계산 (클라이언트 값 무시)

### 주문 상태 변경
- pending → preparing → completed (순방향만 허용)
- 상태 변경 시 SSE 이벤트 발행

### 주문 삭제 (관리자)
- 결제 레코드 존재 시 결제 먼저 삭제
- 삭제 후 SSE 이벤트 발행

## 4. 결제 규칙

### 결제 처리
- 주문 생성 후 결제 진행 (주문 → 결제 순서)
- 결제 금액 = orders.total_amount (서버에서 검증)
- 중복 결제 방지: 이미 success 결제가 있으면 거부
- 시뮬레이션: 90% 확률 성공, 10% 확률 실패 (개발용)
- 결제 성공 시 주문 상태는 pending 유지 (주방 확인 대기)

### Payment Gateway 인터페이스
- 추상 인터페이스로 설계 (추후 PG 연동 가능)
- 시뮬레이션 구현체가 기본값

## 5. 테이블 세션 규칙

### 이용 완료
- 해당 세션의 모든 주문: is_archived = TRUE, archived_at = NOW()
- 테이블: current_session_id = NULL, session_started_at = NULL
- 단일 트랜잭션으로 처리

### 과거 이력 조회
- is_archived = TRUE인 주문만 조회
- archived_at 기준 날짜 필터링
- 시간 역순 정렬

## 6. SSE 규칙

### 이벤트 유형
- `order_created`: 신규 주문 생성
- `order_updated`: 주문 상태 변경
- `order_deleted`: 주문 삭제
- `table_completed`: 테이블 이용 완료

### 채널 관리
- 매장별 채널 (store_id 기반)
- 인메모리 asyncio.Queue 사용
- 연결 끊김 시 자동 정리

## 7. 매출 집계 규칙

- payments.status = 'success'인 결제만 집계
- payments.created_at 기준 날짜/월 그룹화
- orders.store_id 기준 매장 격리
- is_archived 여부 무관 (모든 성공 결제 포함)
