# 애플리케이션 설계 계획 (Application Design Plan)

## 설계 범위
- 백엔드(FastAPI) 컴포넌트 구조 및 레이어 설계
- 프론트엔드(Next.js) 페이지/컴포넌트 구조 설계
- 데이터베이스(PostgreSQL) 엔티티 관계 설계
- 컴포넌트 간 의존관계 및 통신 패턴

---

## 설계 질문

아래 질문에 답변해 주세요. 각 질문의 `[Answer]:` 태그 뒤에 선택한 옵션의 알파벳을 입력해 주세요.

## Question 1
백엔드(FastAPI) 프로젝트 구조는 어떤 패턴을 선호하시나요?

A) 레이어드 아키텍처 — Router(API) → Service(비즈니스 로직) → Repository(DB 접근) 3계층 분리
B) 도메인 기반 구조 — 도메인별 디렉토리 (orders/, menus/, tables/ 등) 내에 router, service, model 포함
C) 심플 구조 — Router(API) → DB 직접 접근 (서비스 레이어 없이 간결하게)
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 2
데이터베이스 접근 방식은 어떤 것을 선호하시나요?

A) ORM 사용 — SQLAlchemy ORM (모델 클래스 기반, 마이그레이션 Alembic 사용)
B) 쿼리 빌더 — SQLAlchemy Core (SQL 표현식 기반, ORM 없이)
C) Raw SQL — 직접 SQL 쿼리 작성 (asyncpg 등 드라이버 직접 사용)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 3
프론트엔드 상태 관리 방식은 어떤 것을 선호하시나요?

A) Zustand (경량 상태 관리, 간단한 API)
B) React Context + useReducer (React 내장, 외부 라이브러리 없음)
C) Redux Toolkit (강력한 상태 관리, 미들웨어 지원)
X) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 4
프론트엔드 UI 컴포넌트 라이브러리는 어떤 것을 사용하시겠습니까?

A) Tailwind CSS + Headless UI (유틸리티 기반 스타일링, 커스터마이징 자유도 높음)
B) Material UI (MUI) (Google Material Design 기반, 풍부한 컴포넌트)
C) Ant Design (엔터프라이즈급 UI, 관리자 화면에 적합)
D) shadcn/ui + Tailwind CSS (재사용 가능한 컴포넌트, 커스터마이징 용이)
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 5
매출 차트 시각화 라이브러리는 어떤 것을 사용하시겠습니까?

A) Recharts (React 친화적, 간단한 API, 가벼움)
B) Chart.js + react-chartjs-2 (범용적, 다양한 차트 유형)
C) Nivo (D3 기반, 아름다운 디자인, React 네이티브)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## 설계 실행 계획

### Phase 1: 백엔드 컴포넌트 설계
- [x] FastAPI 프로젝트 구조 및 레이어 정의
- [x] API Router 컴포넌트 식별 (고객용, 관리자용, 인증)
- [x] Service 레이어 컴포넌트 정의
- [x] Repository/DB 접근 레이어 정의
- [x] 공통 컴포넌트 정의 (인증, 에러 처리, SSE 등)

### Phase 2: 프론트엔드 컴포넌트 설계
- [x] Next.js 페이지 구조 정의 (고객용, 관리자용 라우팅)
- [x] 공유 UI 컴포넌트 식별
- [x] 상태 관리 구조 정의
- [x] API 클라이언트 레이어 정의

### Phase 3: 데이터 모델 설계
- [x] 엔티티 식별 및 관계 정의
- [x] 주요 테이블 스키마 개요

### Phase 4: 컴포넌트 의존관계 및 통신 패턴
- [x] 프론트엔드 ↔ 백엔드 통신 패턴 (REST, SSE)
- [x] 백엔드 내부 레이어 간 의존관계
- [x] 외부 서비스 연동 (S3, PostgreSQL)

### Phase 5: 통합 설계 문서 생성
- [x] components.md 생성
- [x] component-methods.md 생성
- [x] services.md 생성
- [x] component-dependency.md 생성
- [x] application-design.md (통합 문서) 생성
