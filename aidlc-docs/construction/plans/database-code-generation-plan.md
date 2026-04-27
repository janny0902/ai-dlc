# Unit 1: Database — Code Generation Plan

## 유닛 컨텍스트
- **유닛**: Database
- **기술**: PostgreSQL 16, SQLAlchemy Core 2.0+, Alembic, asyncpg, bcrypt
- **코드 위치**: `table-order/backend/`
- **관련 스토리**: 17개 (Supporting role — DB 스키마 제공)

## 의존성
- 선행 유닛: 없음 (첫 번째 유닛)
- 후행 유닛: Unit 2 (Backend)가 이 유닛의 테이블 정의와 DB 연결을 사용

---

## Code Generation Steps

### Step 1: 프로젝트 구조 생성
- [x] `backend/` 디렉토리 구조 생성
- [x] `backend/requirements.txt` 생성 (DB 관련 의존성)
- [x] `backend/app/__init__.py` 생성
- [x] `backend/app/config.py` 생성 (환경변수 설정)

### Step 2: DB 연결 설정
- [x] `backend/app/database.py` 생성

### Step 3: SQLAlchemy Core 테이블 정의
- [x] `backend/app/models/__init__.py` 생성
- [x] `backend/app/models/tables.py` 생성

### Step 4: Alembic 마이그레이션 설정
- [x] `backend/alembic.ini` 생성
- [x] `backend/alembic/env.py` 생성 (async 지원)
- [x] `backend/alembic/script.py.mako` 생성
- [x] `backend/alembic/versions/` 디렉토리 생성
- [x] 초기 마이그레이션 스크립트 생성 (`001_initial_schema.py`)

### Step 5: 시드 데이터 스크립트
- [x] `backend/seed_data.py` 생성

### Step 6: Docker Compose 설정
- [x] `table-order/docker-compose.yml` 생성

### Step 7: 환경변수 파일
- [x] `backend/.env.example` 생성 (환경변수 템플릿)

### Step 8: 코드 요약 문서
- [x] `aidlc-docs/construction/database/code/code-summary.md` 생성
