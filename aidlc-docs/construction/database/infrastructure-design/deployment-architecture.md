# Unit 1: Database — Deployment Architecture

---

## 배포 아키텍처

### 개발 환경
```
Developer Machine
+----------------------------------------------+
| Docker Compose                               |
| +------------------------------------------+ |
| | PostgreSQL 16 (Container)                | |
| | - Port: 5432                             | |
| | - Volume: postgres_data                  | |
| +------------------------------------------+ |
+----------------------------------------------+
```

### 프로덕션 환경
```
AWS Cloud
+----------------------------------------------+
| VPC                                          |
| +------------------------------------------+ |
| | Private Subnet                           | |
| | +--------------------------------------+ | |
| | | Amazon RDS PostgreSQL 16             | | |
| | | - Instance: db.t3.micro              | | |
| | | - Storage: 20GB gp3 (auto-expand)    | | |
| | | - Backup: 7-day retention            | | |
| | | - Encryption: AES-256                | | |
| | +--------------------------------------+ | |
| +------------------------------------------+ |
|                                              |
| +------------------------------------------+ |
| | Security Group: sg-database              | |
| | - Inbound: 5432 from sg-backend only    | |
| | - Outbound: None                        | |
| +------------------------------------------+ |
+----------------------------------------------+
```

---

## 마이그레이션 배포 절차

### 초기 배포
1. Docker Compose 실행 (개발) 또는 RDS 인스턴스 생성 (프로덕션)
2. `alembic upgrade head` — 전체 스키마 생성
3. `python seed_data.py` — 초기 데이터 삽입 (개발 환경만)

### 스키마 변경 배포
1. 로컬에서 `alembic revision --autogenerate -m "description"` — 마이그레이션 생성
2. 로컬에서 `alembic upgrade head` — 테스트
3. 프로덕션에서 `alembic upgrade head` — 적용
4. 문제 발생 시 `alembic downgrade -1` — 롤백

---

## 비용 추정 (AWS, MVP)

| 서비스 | 사양 | 월 예상 비용 |
|--------|------|-------------|
| Docker (개발) | 로컬 실행 | $0 (무료) |
| RDS PostgreSQL (프로덕션) | db.t3.micro, 20GB gp3 | ~$15-20 |
| RDS 백업 | 7일 보존, 20GB | 포함 |
| **합계** | | **~$15-20/월** |

*Note: 프리 티어 적용 시 RDS db.t2.micro 12개월간 무료*
