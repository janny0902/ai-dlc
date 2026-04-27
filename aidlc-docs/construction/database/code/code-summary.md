# Unit 1: Database — Code Summary

## 생성된 파일 목록

| 파일 | 설명 |
|------|------|
| `backend/app/__init__.py` | 앱 패키지 초기화 |
| `backend/app/config.py` | Pydantic Settings 환경변수 설정 |
| `backend/app/database.py` | async engine, 커넥션 풀, session factory |
| `backend/app/models/__init__.py` | 모델 패키지 초기화 |
| `backend/app/models/tables.py` | SQLAlchemy Core 8개 테이블 + 13개 인덱스 |
| `backend/alembic.ini` | Alembic 설정 |
| `backend/alembic/env.py` | Alembic async 환경 설정 |
| `backend/alembic/script.py.mako` | 마이그레이션 템플릿 |
| `backend/alembic/versions/001_initial_schema.py` | 초기 스키마 마이그레이션 |
| `backend/seed_data.py` | 개발용 시드 데이터 |
| `backend/requirements.txt` | Python 의존성 |
| `backend/.env.example` | 환경변수 템플릿 |
| `docker-compose.yml` | PostgreSQL Docker 설정 |

## 실행 방법

```bash
# 1. Docker Compose로 PostgreSQL 시작
docker-compose up -d

# 2. Python 가상환경 설정
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 3. 의존성 설치
pip install -r requirements.txt

# 4. 환경변수 설정
cp .env.example .env

# 5. DB 마이그레이션 실행
alembic upgrade head

# 6. 시드 데이터 삽입
python seed_data.py
```
