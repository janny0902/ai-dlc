# 컴포넌트 메서드 정의 (Component Methods)

> **Note**: 상세 비즈니스 규칙은 Functional Design (CONSTRUCTION) 단계에서 정의됩니다.
> 여기서는 메서드 시그니처와 고수준 목적만 정의합니다.

---

## 1. Service 레이어 메서드

### 1.1 MenuService

| 메서드 | 입력 | 출력 | 목적 |
|--------|------|------|------|
| `get_menus_by_store(store_id, category_id?)` | store_id: int, category_id: int? | List[MenuResponse] | 매장의 메뉴 목록 조회 (카테고리 필터 선택) |
| `get_menu_detail(store_id, menu_id)` | store_id: int, menu_id: int | MenuDetailResponse | 메뉴 상세 정보 조회 |
| `create_menu(store_id, menu_data)` | store_id: int, MenuCreateRequest | MenuResponse | 새 메뉴 등록 |
| `update_menu(store_id, menu_id, menu_data)` | store_id: int, menu_id: int, MenuUpdateRequest | MenuResponse | 메뉴 정보 수정 |
| `delete_menu(store_id, menu_id)` | store_id: int, menu_id: int | None | 메뉴 삭제 |
| `update_menu_order(store_id, menu_orders)` | store_id: int, List[MenuOrderRequest] | None | 메뉴 노출 순서 변경 |
| `get_categories(store_id)` | store_id: int | List[CategoryResponse] | 카테고리 목록 조회 |

### 1.2 OrderService

| 메서드 | 입력 | 출력 | 목적 |
|--------|------|------|------|
| `create_order(store_id, table_id, session_id, items)` | store_id: int, table_id: int, session_id: str, List[OrderItemRequest] | OrderResponse | 주문 생성 |
| `get_orders_by_session(store_id, table_id, session_id)` | store_id: int, table_id: int, session_id: str | List[OrderResponse] | 현재 세션 주문 조회 |
| `get_orders_by_store(store_id)` | store_id: int | List[OrderWithTableResponse] | 매장 전체 주문 조회 (관리자) |
| `update_order_status(store_id, order_id, status)` | store_id: int, order_id: int, OrderStatus | OrderResponse | 주문 상태 변경 |
| `delete_order(store_id, order_id)` | store_id: int, order_id: int | None | 주문 삭제 (관리자) |
| `get_table_order_summary(store_id)` | store_id: int | List[TableOrderSummary] | 테이블별 주문 요약 (대시보드) |

### 1.3 PaymentService

| 메서드 | 입력 | 출력 | 목적 |
|--------|------|------|------|
| `process_payment(order_id, payment_method, amount)` | order_id: int, str, Decimal | PaymentResponse | 결제 처리 (시뮬레이션) |
| `get_payment_by_order(order_id)` | order_id: int | PaymentResponse? | 주문별 결제 정보 조회 |

### 1.4 TableService

| 메서드 | 입력 | 출력 | 목적 |
|--------|------|------|------|
| `setup_table(store_id, table_number, password)` | store_id: int, int, str | TableSetupResponse | 테이블 초기 설정 |
| `authenticate_table(store_id, table_number, password)` | store_id: int, int, str | TableAuthResponse | 테이블 태블릿 인증 |
| `complete_table_session(store_id, table_id)` | store_id: int, table_id: int | None | 테이블 이용 완료 처리 |
| `get_table_history(store_id, table_id, date_from?, date_to?)` | store_id: int, table_id: int, date?, date? | List[OrderHistoryResponse] | 과거 주문 이력 조회 |
| `get_tables_by_store(store_id)` | store_id: int | List[TableResponse] | 매장 테이블 목록 조회 |

### 1.5 AuthService

| 메서드 | 입력 | 출력 | 목적 |
|--------|------|------|------|
| `admin_login(store_code, username, password)` | str, str, str | TokenResponse | 관리자 로그인, JWT 발급 |
| `verify_token(token)` | str | AdminPayload | JWT 토큰 검증 |
| `check_login_attempts(store_code, username)` | str, str | bool | 로그인 시도 횟수 확인 |

### 1.6 SalesService

| 메서드 | 입력 | 출력 | 목적 |
|--------|------|------|------|
| `get_daily_sales(store_id, date_from, date_to)` | store_id: int, date, date | List[DailySalesResponse] | 일별 매출 조회 |
| `get_monthly_sales(store_id, year)` | store_id: int, int | List[MonthlySalesResponse] | 월별 매출 조회 |

### 1.7 SSEService

| 메서드 | 입력 | 출력 | 목적 |
|--------|------|------|------|
| `subscribe(store_id)` | store_id: int | AsyncGenerator[SSEEvent] | SSE 스트림 구독 |
| `publish_order_event(store_id, event_type, order_data)` | store_id: int, str, dict | None | 주문 이벤트 발행 |

### 1.8 S3Service

| 메서드 | 입력 | 출력 | 목적 |
|--------|------|------|------|
| `upload_image(file, store_id)` | UploadFile, int | str (URL) | 이미지 S3 업로드, URL 반환 |
| `delete_image(image_url)` | str | None | S3 이미지 삭제 |

---

## 2. Repository 레이어 메서드

> Repository 메서드는 SQLAlchemy Core 쿼리를 캡슐화합니다.
> 각 Repository는 해당 테이블에 대한 기본 CRUD + 도메인 특화 쿼리를 제공합니다.

### 공통 패턴
모든 Repository는 다음 기본 메서드를 포함:
- `get_by_id(id)` — ID로 단건 조회
- `get_all(filters)` — 필터 조건으로 목록 조회
- `create(data)` — 데이터 생성
- `update(id, data)` — 데이터 수정
- `delete(id)` — 데이터 삭제

### 도메인 특화 메서드

| Repository | 특화 메서드 | 목적 |
|------------|------------|------|
| `order_repository` | `get_by_session(store_id, table_id, session_id)` | 세션별 주문 조회 |
| `order_repository` | `get_by_store_with_table(store_id)` | 테이블 정보 포함 주문 조회 |
| `order_history_repository` | `get_by_table_and_date(store_id, table_id, date_from, date_to)` | 날짜 필터링 이력 조회 |
| `sales_repository` | `get_daily_aggregation(store_id, date_from, date_to)` | 일별 매출 집계 |
| `sales_repository` | `get_monthly_aggregation(store_id, year)` | 월별 매출 집계 |
| `menu_repository` | `get_by_category(store_id, category_id)` | 카테고리별 메뉴 조회 |
| `admin_repository` | `get_by_store_and_username(store_code, username)` | 매장+사용자명으로 관리자 조회 |
