# Unit 1: Database — Tech Stack Decisions

---

## 확정 기술 스택

| 기술 | 버전 | 용도 | 선택 근거 |
|------|------|------|-----------|
| PostgreSQL | 16+ | 관계형 데이터베이스 | 요구사항 확정, ACID 트랜잭션, JSON 지원, 성숙한 생태계 |
| SQLAlchemy Core | 2.0+ | 쿼리 빌더 | 사용자 선택 (Q2:B), 명시적 쿼리 제어, async 지원 |
| Alembic | 1.13+ | DB 마이그레이션 | SQLAlchemy 공식 마이그레이션 도구, 버전 관리 |
| asyncpg | 0.29+ | PostgreSQL 비동기 드라이버 | FastAPI async 호환, 고성능 |
| bcrypt | 4.1+ | 비밀번호 해싱 | 업계 표준, 요구사항 명시 |

## 라이브러리 의존성

```
# requirements.txt (Database 관련)
sqlalchemy[asyncio]==2.0.*
asyncpg==0.29.*
alembic==1.13.*
bcrypt==4.1.*
```

## 환경 설정

```
# 환경변수
DATABASE_URL=postgresql+asyncpg://{user}:{password}@{host}:{port}/{dbname}
DB_POOL_MIN=5
DB_POOL_MAX=20
DB_ECHO=false  # SQL 로깅 (개발 시 true)
```
