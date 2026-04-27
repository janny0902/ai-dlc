# Unit 1: Database — NFR Design Patterns

---

## 1. 커넥션 풀 패턴

### 패턴: Connection Pool with Async Engine
- SQLAlchemy `create_async_engine` + asyncpg 드라이버
- 풀 사이즈: min=5, max=20 (환경변수로 설정 가능)
- 커넥션 재활용: pool_recycle=3600 (1시간)
- 오버플로우: max_overflow=10 (피크 시 임시 커넥션)

### 적용
```python
engine = create_async_engine(
    DATABASE_URL,
    pool_size=DB_POOL_MIN,
    max_overflow=DB_POOL_MAX - DB_POOL_MIN,
    pool_recycle=3600,
    echo=DB_ECHO,
)
```

---

## 2. 트랜잭션 관리 패턴

### 패턴: Unit of Work Transaction
- 각 비즈니스 작업(주문 생성, 이용 완료 등)은 단일 트랜잭션으로 처리
- FastAPI 의존성 주입으로 요청별 DB 세션 관리
- 성공 시 commit, 실패 시 rollback

### 적용
```python
async def get_db_session():
    async with async_session() as session:
        async with session.begin():
            yield session
            # 자동 commit (예외 시 자동 rollback)
```

---

## 3. 멀티테넌시 패턴

### 패턴: Shared Database, Shared Schema with Tenant ID
- 모든 테이블에 store_id 컬럼
- 모든 쿼리에 store_id 필터 필수
- Repository 레이어에서 store_id 필터 강제

### 적용
- Repository 메서드의 첫 번째 파라미터로 store_id 전달
- 인덱스에 store_id를 선두 컬럼으로 배치

---

## 4. 마이그레이션 패턴

### 패턴: Version-Controlled Schema Migration
- Alembic으로 모든 스키마 변경 관리
- 각 마이그레이션에 upgrade/downgrade 함수 포함
- 마이그레이션 파일은 Git으로 버전 관리

### 적용
```
alembic/
+-- versions/
|   +-- 001_initial_schema.py
|   +-- 002_add_indexes.py
+-- env.py
+-- script.py.mako
```

---

## 5. 데이터 아카이브 패턴

### 패턴: Soft Delete with Archive Flag
- orders 테이블에 is_archived + archived_at 컬럼
- 활성 주문 조회: WHERE is_archived = FALSE
- 과거 이력 조회: WHERE is_archived = TRUE
- Partial 인덱스로 활성/아카이브 분리 최적화

### 향후 확장
- 데이터 증가 시 테이블 파티셔닝 (is_archived 기준) 적용 가능
- 오래된 아카이브 데이터는 별도 cold storage로 이동 가능

---

## 6. 보안 패턴

### 패턴: Defense in Depth
- **레이어 1**: SQLAlchemy 파라미터 바인딩 (SQL 인젝션 방지)
- **레이어 2**: bcrypt 해싱 (비밀번호 보호, cost factor 12)
- **레이어 3**: DB 사용자 최소 권한 (SELECT, INSERT, UPDATE, DELETE만 부여)
- **레이어 4**: 환경변수로 DB 자격증명 관리 (코드에 하드코딩 금지)
