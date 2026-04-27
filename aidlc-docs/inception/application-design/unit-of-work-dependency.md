# 유닛 의존관계 (Unit of Work Dependencies)

---

## 의존관계 매트릭스

| 유닛 | 의존 대상 | 의존 유형 | 설명 |
|------|-----------|-----------|------|
| Unit 1: Database | 없음 | — | 독립적, 최우선 개발 |
| Unit 2: Backend | Unit 1: Database | 빌드 타임 | DB 테이블 정의, 연결 설정 필요 |
| Unit 3: Frontend | Unit 2: Backend | 런타임 | REST API 엔드포인트, SSE 스트림 필요 |

---

## 의존관계 다이어그램

```
+-------------------+
| Unit 1: Database  |
| (PostgreSQL)      |
| - 테이블 정의      |
| - 마이그레이션     |
| - 시드 데이터      |
+-------------------+
         |
         | 빌드 타임 의존
         v
+-------------------+
| Unit 2: Backend   |
| (FastAPI)         |
| - REST API        |
| - 비즈니스 로직    |
| - SSE, S3, JWT    |
+-------------------+
         |
         | 런타임 의존
         v
+-------------------+
| Unit 3: Frontend  |
| (Next.js)         |
| - 고객용 UI       |
| - 관리자용 UI     |
| - Redux, Chart.js |
+-------------------+
```

---

## 개발 순서 및 근거

### 순서 1: Unit 1 — Database
- **근거**: 모든 레이어의 기반. 테이블 스키마가 확정되어야 Repository와 API를 구현할 수 있음
- **선행 조건**: 없음
- **산출물**: 9개 테이블 스키마, Alembic 마이그레이션, DB 연결 설정

### 순서 2: Unit 2 — Backend
- **근거**: 프론트엔드가 호출할 API가 먼저 존재해야 함. Swagger UI로 API 검증 가능
- **선행 조건**: Unit 1 완료 (테이블 정의, DB 연결)
- **산출물**: 24개 API 엔드포인트, Swagger 문서, SSE 스트림

### 순서 3: Unit 3 — Frontend
- **근거**: 백엔드 API가 완성되어야 프론트엔드에서 실제 데이터로 개발 가능
- **선행 조건**: Unit 2 완료 (REST API, SSE 엔드포인트)
- **산출물**: 10개 페이지, UI 컴포넌트, 상태 관리

---

## 유닛 간 인터페이스

### Unit 1 → Unit 2 인터페이스
- SQLAlchemy Core 테이블 객체 (`models/tables.py`)
- DB 엔진/커넥션 풀 (`database.py`)
- Alembic 마이그레이션 설정

### Unit 2 → Unit 3 인터페이스
- REST API 엔드포인트 (24개, Swagger 문서 참조)
- SSE 스트림 (`/api/admin/stores/{id}/orders/stream`)
- Pydantic 스키마 (요청/응답 JSON 구조)
- JWT 토큰 (Authorization 헤더)

---

## 리스크 및 완화 전략

| 리스크 | 영향 | 완화 전략 |
|--------|------|-----------|
| DB 스키마 변경 시 백엔드 수정 필요 | Medium | Functional Design에서 스키마를 충분히 검토 후 확정 |
| API 스펙 변경 시 프론트엔드 수정 필요 | Medium | Swagger 문서로 API 스펙 사전 합의 |
| SSE 연결 안정성 | Low | 재연결 로직 프론트엔드에 구현 |
