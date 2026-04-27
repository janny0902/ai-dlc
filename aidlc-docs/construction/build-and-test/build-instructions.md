# Build Instructions

## Prerequisites
- Docker & Docker Compose
- Python 3.11+
- Node.js 20+
- npm 10+

## Build Steps

### 1. 데이터베이스 시작
```bash
cd table-order
docker-compose up -d
# PostgreSQL 16이 localhost:5432에서 실행됩니다
```

### 2. 백엔드 설정 및 실행
```bash
cd table-order/backend

# 가상환경 생성 및 활성화
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 의존성 설치
pip install -r requirements.txt

# 환경변수 설정
cp .env.example .env

# DB 마이그레이션
alembic upgrade head

# 시드 데이터 삽입
python seed_data.py

# FastAPI 서버 시작
uvicorn app.main:app --reload --port 8000
```

### 3. 프론트엔드 설정 및 실행
```bash
cd table-order/frontend

# 의존성 설치
npm install

# 개발 서버 시작
npm run dev
# http://localhost:3000에서 실행됩니다
```

### 4. 빌드 검증
- 백엔드 Swagger UI: http://localhost:8000/docs
- 백엔드 Health Check: http://localhost:8000/health
- 프론트엔드: http://localhost:3000
- 고객 화면: http://localhost:3000/customer/setup
- 관리자 로그인: http://localhost:3000/admin/login

### 5. 시드 데이터 계정 정보
- 관리자: 매장코드 `STORE01`, 사용자명 `admin`, 비밀번호 `admin1234`
- 테이블: 1~5번, 비밀번호 `1234`
