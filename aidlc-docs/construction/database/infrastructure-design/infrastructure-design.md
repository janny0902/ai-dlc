# Unit 1: Database — Infrastructure Design

---

## 논리 컴포넌트 → 인프라 매핑

| 논리 컴포넌트 | AWS 서비스 | 설정 |
|--------------|-----------|------|
| PostgreSQL Database | Amazon RDS for PostgreSQL 16 | db.t3.micro (MVP), Multi-AZ 비활성화 |
| Connection Pool | 애플리케이션 레벨 (SQLAlchemy) | pool_size=5, max_overflow=15 |
| DB Backup | RDS 자동 백업 | 보존 기간 7일 |
| DB Monitoring | Amazon CloudWatch | RDS 기본 메트릭 |

---

## 개발 환경 vs 프로덕션 환경

### 개발 환경 (Local Docker)
```
+-------------------+
| Docker Compose    |
| +---------------+ |
| | PostgreSQL 16 | |
| | Port: 5432    | |
| +---------------+ |
+-------------------+
```
- Docker Compose로 로컬 PostgreSQL 실행
- 볼륨 마운트로 데이터 영속성
- Alembic으로 스키마 마이그레이션
- seed_data.py로 초기 데이터 삽입

### 프로덕션 환경 (AWS RDS)
```
+---------------------------+
| Amazon RDS                |
| +---------------------+  |
| | PostgreSQL 16       |  |
| | db.t3.micro         |  |
| | Storage: 20GB gp3   |  |
| | Backup: 7일 보존    |  |
| +---------------------+  |
+---------------------------+
```
- Amazon RDS for PostgreSQL
- 인스턴스: db.t3.micro (MVP, 필요 시 스케일업)
- 스토리지: 20GB gp3 (자동 확장 활성화)
- 자동 백업: 7일 보존
- 암호화: 저장 시 암호화 (AES-256)

---

## 환경변수 설정

```bash
# 개발 환경 (Docker)
DATABASE_URL=postgresql+asyncpg://tableorder:password@localhost:5432/tableorder_dev
DB_POOL_MIN=5
DB_POOL_MAX=20
DB_ECHO=true

# 프로덕션 환경 (RDS)
DATABASE_URL=postgresql+asyncpg://{user}:{password}@{rds-endpoint}:5432/tableorder_prod
DB_POOL_MIN=5
DB_POOL_MAX=20
DB_ECHO=false
```

---

## Docker Compose (개발 환경)

```yaml
# docker-compose.yml (database 부분)
services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: tableorder_dev
      POSTGRES_USER: tableorder
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

---

## 보안 설정

| 항목 | 개발 환경 (Docker) | 프로덕션 환경 (RDS) |
|------|-------------------|-------------------|
| DB 비밀번호 | 하드코딩 (docker-compose) | AWS Secrets Manager |
| 네트워크 | localhost 접근 | VPC Private Subnet, SG 제한 |
| 암호화 (전송) | 비활성화 | SSL/TLS 필수 |
| 암호화 (저장) | 비활성화 | RDS 암호화 활성화 |
| 접근 제어 | 전체 허용 | 애플리케이션 서버 SG만 허용 |
