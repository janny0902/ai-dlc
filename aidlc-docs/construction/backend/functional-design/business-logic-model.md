# Unit 2: Backend — 비즈니스 로직 모델

> Unit 1의 DB 로직 모델을 Service 레이어 관점에서 확장합니다.

---

## API 엔드포인트 → Service 매핑

### 고객용 API (7개)

| 엔드포인트 | Service 메서드 | 비즈니스 로직 |
|-----------|---------------|-------------|
| POST /api/table/auth | AuthService.authenticate_table() | store_code→store_id 조회, 테이블 비밀번호 검증 |
| GET /api/stores/{id}/categories | MenuService.get_categories() | store_id 필터, sort_order 정렬 |
| GET /api/stores/{id}/menus | MenuService.get_menus_by_store() | is_available 필터, category 필터(선택) |
| GET /api/stores/{id}/menus/{menu_id} | MenuService.get_menu_detail() | store_id 검증, 상세 정보 반환 |
| POST /api/stores/{id}/orders | OrderService.create_order() | 메뉴 검증→가격 스냅샷→세션 확인→주문 생성→SSE 발행 |
| GET /api/stores/{id}/tables/{tid}/orders | OrderService.get_orders_by_session() | session_id 필터, is_archived=FALSE |
| POST /api/payments | PaymentService.process_payment() | 주문 검증→중복 확인→Gateway 호출→결과 저장 |

### 관리자용 API (17개)

| 엔드포인트 | Service 메서드 | 비즈니스 로직 |
|-----------|---------------|-------------|
| POST /api/admin/login | AuthService.admin_login() | 시도 횟수 확인→비밀번호 검증→JWT 발급 |
| GET /api/admin/stores/{id}/orders | OrderService.get_table_order_summary() | 테이블별 그룹화, 활성 주문만 |
| GET /api/admin/stores/{id}/orders/stream | SSEService.subscribe() | 매장 채널 구독, AsyncGenerator |
| PATCH /api/admin/orders/{id}/status | OrderService.update_order_status() | 상태 전이 검증→업데이트→SSE 발행 |
| DELETE /api/admin/orders/{id} | OrderService.delete_order() | 결제 확인→삭제→SSE 발행 |
| GET /api/admin/stores/{id}/tables | TableService.get_tables_by_store() | 전체 테이블 목록 |
| POST /api/admin/tables/setup | TableService.setup_table() | 비밀번호 해싱→테이블 생성/업데이트 |
| POST /api/admin/tables/{id}/complete | TableService.complete_table_session() | 주문 아카이브→세션 리셋→SSE 발행 |
| GET /api/admin/tables/{id}/history | TableService.get_table_history() | 아카이브 주문 조회, 날짜 필터 |
| GET /api/admin/stores/{id}/menus | MenuService.get_menus_by_store(include_unavailable=True) | 전체 메뉴 (관리자용) |
| POST /api/admin/stores/{id}/menus | MenuService.create_menu() | 검증→생성 |
| PUT /api/admin/menus/{id} | MenuService.update_menu() | 검증→수정 |
| DELETE /api/admin/menus/{id} | MenuService.delete_menu() | 주문 참조 확인→삭제→S3 이미지 삭제 |
| PUT /api/admin/stores/{id}/menus/order | MenuService.update_menu_order() | 순서 일괄 업데이트 |
| POST /api/admin/upload/image | S3Service.upload_image() | 파일 검증→S3 업로드→URL 반환 |
| GET /api/admin/stores/{id}/sales/daily | SalesService.get_daily_sales() | 기간별 일별 집계 |
| GET /api/admin/stores/{id}/sales/monthly | SalesService.get_monthly_sales() | 연도별 월별 집계 |

---

## Payment Gateway 인터페이스

```python
class PaymentGateway(ABC):
    @abstractmethod
    async def charge(self, amount: int, method: str) -> PaymentResult:
        """결제 처리. PaymentResult(success, transaction_id, message) 반환."""

class SimulatedPaymentGateway(PaymentGateway):
    """개발용 시뮬레이션. 90% 성공, 10% 실패."""
    async def charge(self, amount, method) -> PaymentResult:
        success = random.random() < 0.9
        return PaymentResult(
            success=success,
            transaction_id=str(uuid4()) if success else None,
            message="Payment successful" if success else "Payment declined",
        )
```

---

## SSE 이벤트 매니저

```python
class SSEManager:
    """매장별 SSE 채널 관리."""
    channels: dict[int, list[asyncio.Queue]]  # store_id → [queue, ...]

    async def subscribe(self, store_id) -> AsyncGenerator[dict]:
        """매장 채널 구독. 이벤트 수신 시 yield."""

    async def publish(self, store_id, event_type, data):
        """매장 채널에 이벤트 발행. 모든 구독자에게 전달."""

    def disconnect(self, store_id, queue):
        """구독 해제. 큐 제거."""
```

---

## 에러 처리 패턴

| 에러 유형 | HTTP 상태 | 메시지 예시 |
|----------|----------|-----------|
| 리소스 미발견 | 404 | "Menu not found" |
| 인증 실패 | 401 | "Invalid credentials" |
| 권한 없음 | 403 | "Access denied" |
| 검증 실패 | 422 | "Price must be >= 0" |
| 상태 전이 불가 | 400 | "Cannot change from completed" |
| 중복 결제 | 409 | "Payment already exists" |
| 계정 잠금 | 423 | "Account locked until ..." |
| 서버 에러 | 500 | "Internal server error" |
