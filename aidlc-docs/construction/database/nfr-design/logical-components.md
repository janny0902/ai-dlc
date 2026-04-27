# Unit 1: Database — Logical Components

---

## 논리적 컴포넌트 구성

```
+--------------------------------------------------+
|              Database Unit Components             |
+--------------------------------------------------+
|                                                    |
|  +------------------+    +---------------------+  |
|  | Async Engine     |    | Connection Pool     |  |
|  | (create_async_   |    | (min=5, max=20,     |  |
|  |  engine)         |--->| recycle=3600)       |  |
|  +------------------+    +---------------------+  |
|           |                        |               |
|           v                        v               |
|  +------------------+    +---------------------+  |
|  | Session Factory  |    | Transaction Manager |  |
|  | (async_session   |    | (auto commit/       |  |
|  |  maker)          |--->|  rollback)          |  |
|  +------------------+    +---------------------+  |
|           |                                        |
|           v                                        |
|  +------------------+                              |
|  | Table Definitions|                              |
|  | (SQLAlchemy Core |                              |
|  |  metadata)       |                              |
|  +------------------+                              |
|           |                                        |
|           v                                        |
|  +------------------+    +---------------------+  |
|  | Alembic          |    | Seed Data           |  |
|  | Migrations       |    | (초기 데이터)        |  |
|  +------------------+    +---------------------+  |
|                                                    |
+--------------------------------------------------+
                    |
                    v
          +------------------+
          |   PostgreSQL     |
          |   (AWS RDS)      |
          +------------------+
```

## 컴포넌트 상세

### 1. Async Engine
- **파일**: `app/database.py`
- **책임**: asyncpg 기반 비동기 DB 엔진 생성
- **설정**: DATABASE_URL 환경변수에서 연결 정보 로드

### 2. Connection Pool
- **위치**: Async Engine 내장
- **설정**: pool_size, max_overflow, pool_recycle
- **모니터링**: pool_pre_ping=True (커넥션 유효성 검사)

### 3. Session Factory
- **파일**: `app/database.py`
- **책임**: 요청별 비동기 DB 세션 생성
- **패턴**: FastAPI Depends()로 의존성 주입

### 4. Transaction Manager
- **위치**: Session 컨텍스트 매니저 내장
- **패턴**: async with session.begin() — 자동 commit/rollback

### 5. Table Definitions
- **파일**: `app/models/tables.py`
- **책임**: SQLAlchemy Core MetaData + Table 객체 정의
- **테이블 수**: 8개

### 6. Alembic Migrations
- **디렉토리**: `alembic/`
- **책임**: 스키마 버전 관리, upgrade/downgrade
- **초기 마이그레이션**: 8개 테이블 + 13개 인덱스 생성

### 7. Seed Data
- **파일**: `seed_data.py`
- **책임**: 개발/테스트용 초기 데이터 삽입
- **내용**: 샘플 매장, 관리자, 카테고리, 메뉴, 테이블
