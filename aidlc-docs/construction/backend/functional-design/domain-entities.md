# Unit 2: Backend — 도메인 엔티티 (Pydantic Schemas)

> DB 테이블은 Unit 1에서 정의 완료. 여기서는 API 요청/응답 Pydantic 스키마를 정의합니다.

---

## 1. Auth Schemas

```python
# 관리자 로그인
class AdminLoginRequest:
    store_code: str
    username: str
    password: str

class TokenResponse:
    access_token: str
    token_type: str = "bearer"
    expires_in: int  # seconds

# 테이블 인증
class TableAuthRequest:
    store_code: str
    table_number: int
    password: str

class TableAuthResponse:
    store_id: int
    table_id: int
    table_number: int
    session_id: str | None
```

## 2. Menu Schemas

```python
class CategoryResponse:
    id: int
    name: str
    sort_order: int

class MenuResponse:
    id: int
    name: str
    price: int
    description: str | None
    image_url: str | None
    category_id: int
    sort_order: int

class MenuDetailResponse(MenuResponse):
    category_name: str
    is_available: bool

class MenuCreateRequest:
    name: str
    price: int
    description: str | None = None
    category_id: int
    image_url: str | None = None

class MenuUpdateRequest:
    name: str | None = None
    price: int | None = None
    description: str | None = None
    category_id: int | None = None
    image_url: str | None = None
    is_available: bool | None = None

class MenuOrderUpdateRequest:
    menu_id: int
    sort_order: int
```

## 3. Order Schemas

```python
class OrderItemRequest:
    menu_id: int
    quantity: int

class CreateOrderRequest:
    table_id: int
    session_id: str | None  # None이면 새 세션 시작
    items: list[OrderItemRequest]

class OrderItemResponse:
    id: int
    menu_id: int
    menu_name: str
    quantity: int
    unit_price: int

class OrderResponse:
    id: int
    order_number: str
    status: str
    total_amount: int
    items: list[OrderItemResponse]
    payment_status: str | None
    created_at: datetime

class TableOrderSummary:
    table_id: int
    table_number: int
    current_session_id: str | None
    total_amount: int
    order_count: int
    recent_orders: list[OrderResponse]

class OrderStatusUpdateRequest:
    status: str  # 'preparing' or 'completed'
```

## 4. Payment Schemas

```python
class PaymentRequest:
    order_id: int
    payment_method: str = "card"

class PaymentResponse:
    id: int
    order_id: int
    payment_method: str
    amount: int
    status: str
    transaction_id: str | None
    created_at: datetime
```

## 5. Table Schemas

```python
class TableSetupRequest:
    store_id: int
    table_number: int
    password: str

class TableSetupResponse:
    table_id: int
    table_number: int
    message: str

class TableResponse:
    id: int
    table_number: int
    current_session_id: str | None
    session_started_at: datetime | None

class OrderHistoryResponse:
    orders: list[OrderResponse]
    archived_at: datetime
```

## 6. Sales Schemas

```python
class DailySalesResponse:
    date: str  # YYYY-MM-DD
    total_sales: int
    order_count: int

class MonthlySalesResponse:
    month: int
    total_sales: int
    order_count: int
```
