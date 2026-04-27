# Unit 1: Database — Functional Design Plan

## 설계 범위
- 9개 테이블의 상세 스키마 정의 (컬럼, 타입, 제약조건)
- 엔티티 간 관계 및 외래키 설계
- 비즈니스 규칙 및 데이터 검증 로직
- 인덱스 전략

---

## Functional Design 질문

## Question 1
Application Design에서 `order_history` 테이블에 `order_data(JSON)`으로 주문 데이터를 저장하는 방식을 제안했습니다. 대안으로 orders 테이블에 `archived` 플래그를 두는 방식도 있습니다. 어떤 방식을 선호하시나요?

A) JSON 덤프 방식 — 이용 완료 시 주문 데이터를 JSON으로 order_history에 저장하고 orders에서 삭제. 장점: orders 테이블이 가벼움. 단점: JSON 파싱 필요, 매출 집계 시 성능 이슈 가능
B) Archived 플래그 방식 — orders 테이블에 `is_archived` + `archived_at` 컬럼 추가. 이용 완료 시 플래그만 변경. 장점: 스키마 일관성, 매출 집계 쉬움. 단점: orders 테이블이 계속 커짐
C) 하이브리드 — 활성 주문은 orders에, 이용 완료 시 archived 플래그 설정. 일정 기간(예: 30일) 후 별도 archive 테이블로 이동
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 2
테이블 세션 관리 방식은 어떻게 하시겠습니까?

A) tables 테이블에 `current_session_id` 컬럼 — 이용 완료 시 새 UUID 생성. orders에서 session_id로 현재/과거 구분
B) 별도 `table_sessions` 테이블 — session_id, table_id, started_at, ended_at 관리. 세션 이력 추적 가능
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 3
메뉴 가격 변경 시 기존 주문의 가격은 어떻게 처리하시겠습니까?

A) 주문 시점 가격 스냅샷 — order_items에 `unit_price`를 저장하여 주문 당시 가격 보존 (이미 설계에 반영됨, 확인 차원)
B) 메뉴 현재 가격 참조 — order_items에서 menu_id로 menus 테이블의 현재 가격을 참조
X) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## 실행 계획

### Phase 1: 도메인 엔티티 상세 설계
- [x] stores 테이블 상세 스키마
- [x] admins 테이블 상세 스키마
- [x] categories 테이블 상세 스키마
- [x] menus 테이블 상세 스키마
- [x] tables 테이블 상세 스키마 (세션 관리 포함)
- [x] orders 테이블 상세 스키마
- [x] order_items 테이블 상세 스키마
- [x] payments 테이블 상세 스키마
- [x] order_history 또는 archived 구조 상세 스키마

### Phase 2: 비즈니스 규칙 정의
- [x] 데이터 검증 규칙 (필수 필드, 범위, 형식)
- [x] 참조 무결성 규칙 (외래키, 캐스케이드)
- [x] 상태 전이 규칙 (주문 상태, 결제 상태)
- [x] 세션 관리 규칙

### Phase 3: 비즈니스 로직 모델
- [x] 주문 생성 로직 (가격 검증, 세션 확인)
- [x] 결제 처리 로직 (주문→결제 순서)
- [x] 테이블 이용 완료 로직 (주문 아카이브)
- [x] 매출 집계 로직

### Phase 4: 산출물 생성
- [x] domain-entities.md 생성
- [x] business-rules.md 생성
- [x] business-logic-model.md 생성
