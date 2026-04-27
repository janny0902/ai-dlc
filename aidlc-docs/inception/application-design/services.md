# 서비스 정의 (Services)

---

## 서비스 오케스트레이션 패턴

### 아키텍처 개요
```
+------------------+     +------------------+     +------------------+
|   Router Layer   | --> |  Service Layer   | --> | Repository Layer |
|   (API 엔드포인트) |     |  (비즈니스 로직)  |     |  (DB 접근)       |
+------------------+     +------------------+     +------------------+
                               |
                               v
                    +---------------------+
                    |   External Services |
                    |   (S3, SSE)         |
                    +---------------------+
```

- **Router**: HTTP 요청 수신, 입력 검증 (Pydantic), 응답 반환
- **Service**: 비즈니스 로직 실행, 트랜잭션 관리, 서비스 간 조율
- **Repository**: SQLAlchemy Core 쿼리 실행, 데이터 매핑

---

## 서비스 정의

### 1. MenuService
- **책임**: 메뉴 및 카테고리 관련 비즈니스 로직
- **의존**: MenuRepository, CategoryRepository, S3Service
- **호출자**: menu_router (고객), menu_mgmt_router (관리자)
- **오케스트레이션**:
  - 메뉴 등록 시 S3Service를 통해 이미지 업로드 후 URL 저장
  - 메뉴 삭제 시 S3Service를 통해 이미지도 함께 삭제
  - 카테고리별 메뉴 조회 시 정렬 순서 적용

### 2. OrderService
- **책임**: 주문 생성, 조회, 상태 관리, 삭제
- **의존**: OrderRepository, OrderItemRepository, MenuRepository, SSEService, PaymentRepository
- **호출자**: order_router (고객), order_monitor_router (관리자)
- **오케스트레이션**:
  - 주문 생성 시 메뉴 가격 검증 → 주문 저장 → SSE 이벤트 발행
  - 주문 상태 변경 시 상태 업데이트 → SSE 이벤트 발행
  - 주문 삭제 시 관련 결제 정보 확인 → 주문 삭제 → SSE 이벤트 발행

### 3. PaymentService
- **책임**: 결제 처리 (시뮬레이션), 결제 상태 관리
- **의존**: PaymentRepository, OrderRepository
- **호출자**: payment_router (고객)
- **오케스트레이션**:
  - 결제 요청 시 주문 금액 검증 → Payment Gateway 호출 (시뮬레이션) → 결제 결과 저장
  - 결제 성공 시 주문 상태를 "대기중"으로 설정
  - Payment Gateway 인터페이스를 추상화하여 추후 실제 PG 연동 가능

### 4. TableService
- **책임**: 테이블 세션 라이프사이클 관리
- **의존**: TableRepository, OrderRepository, OrderHistoryRepository
- **호출자**: table_auth_router (고객), table_mgmt_router (관리자)
- **오케스트레이션**:
  - 테이블 이용 완료 시: 현재 세션 주문 조회 → 주문 이력으로 이동 → 테이블 세션 리셋
  - 테이블 인증 시: 비밀번호 검증 → 세션 정보 반환

### 5. AuthService
- **책임**: 관리자 인증, JWT 토큰 관리
- **의존**: AdminRepository
- **호출자**: auth_router (관리자)
- **오케스트레이션**:
  - 로그인 시: 시도 횟수 확인 → 비밀번호 검증 → JWT 발급
  - 토큰 검증: JWT 디코딩 → 만료 확인 → 사용자 정보 반환

### 6. SalesService
- **책임**: 매출 데이터 집계 및 조회
- **의존**: SalesRepository
- **호출자**: sales_router (관리자)
- **오케스트레이션**:
  - 일별 매출: 결제 완료 주문 기준 일별 합산
  - 월별 매출: 결제 완료 주문 기준 월별 합산

### 7. SSEService
- **책임**: Server-Sent Events 이벤트 발행/구독 관리
- **의존**: 없음 (인메모리 이벤트 큐)
- **호출자**: order_monitor_router (구독), OrderService (발행)
- **오케스트레이션**:
  - 매장별 이벤트 채널 관리
  - 주문 생성/변경/삭제 시 해당 매장 채널에 이벤트 발행
  - 관리자 대시보드 SSE 연결 시 해당 매장 채널 구독

### 8. S3Service
- **책임**: AWS S3 이미지 업로드/삭제
- **의존**: boto3 (AWS SDK)
- **호출자**: MenuService
- **오케스트레이션**:
  - 이미지 업로드: 파일 검증 → S3 업로드 → URL 반환
  - 이미지 삭제: URL에서 키 추출 → S3 삭제

---

## 서비스 간 상호작용 다이어그램

```
+-------------+     +---------------+     +-------------+
| OrderService| --> | PaymentService| --> | PaymentRepo |
+-------------+     +---------------+     +-------------+
      |
      +--> SSEService (이벤트 발행)
      |
      +--> OrderRepository
      |
      +--> MenuRepository (가격 검증)

+-------------+     +---------------+     +------------------+
| TableService| --> | OrderRepository|    | OrderHistoryRepo |
+-------------+     +---------------+     +------------------+
      |                                          ^
      +------------------------------------------+
      (이용 완료 시 주문 이력 이동)

+------------+     +------------+
| MenuService| --> | S3Service  |
+------------+     +------------+
      |
      +--> MenuRepository
      +--> CategoryRepository
```
