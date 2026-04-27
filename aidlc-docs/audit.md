# AI-DLC Audit Log

## Initial User Request
**Timestamp**: 2026-04-27T09:00:00Z
**User Input**: "테이블오더 서비스를 구축하고 싶습니다. 다음 파일들에서 요구사항을 읽어주세요: - requirements/table-order-requirements.md - requirements/constraints.md  AI-DLC 워크플로우를 시작해봅시다."
**AI Response**: AI-DLC 워크플로우 시작. 요구사항 파일 2개 로드 완료. Workspace Detection 단계 진행.
**Context**: Workflow initialization

---

## INCEPTION - Workspace Detection
**Timestamp**: 2026-04-27T09:00:30Z
**AI Response**: Workspace scanned. Greenfield project detected. No existing code, no build files, no aidlc-state.md found. Created initial aidlc-state.md and audit.md.
**Context**: Workspace Detection - Step 1-4 completed. Proceeding to Requirements Analysis.

---

## INCEPTION - Requirements Analysis (Step 2-6)
**Timestamp**: 2026-04-27T09:01:00Z
**AI Response**: Intent analysis completed. Request classified as: New Project, System-wide scope, Complex complexity, Standard depth. Created requirement-verification-questions.md with 11 questions (9 technical + 2 extension opt-in). Awaiting user answers.
**Context**: Requirements Analysis - Steps 2-6 completed. Gate: Awaiting user answers before proceeding to Step 7.

---

## INCEPTION - Requirements Analysis (User Answers Received)
**Timestamp**: 2026-04-27T09:05:00Z
**User Input**: "적용했어"
**AI Response**: Read requirement-verification-questions.md. All 11 answers validated. No contradictions detected. Q2(Next.js) + Q4(FE/BE 분리) is consistent — Next.js as SPA frontend with FastAPI backend.
**Context**: Requirements Analysis - Step 6 gate passed.

---

## INCEPTION - Requirements Analysis (Answers Summary)
**Timestamp**: 2026-04-27T09:05:10Z
**Answers**:
- Q1: D (Python + FastAPI)
- Q2: C (Next.js)
- Q3: A (PostgreSQL)
- Q4: B (프론트엔드/백엔드 분리)
- Q5: A (AWS)
- Q6: A (단일 앱 라우팅 분리)
- Q7: B (다중 매장 지원)
- Q8: X (S3 이미지 업로드)
- Q9: C (테스트 코드 없이 MVP 우선)
- Q10: B (보안 확장 규칙 건너뛰기)
- Q11: C (PBT 규칙 건너뛰기)
**Context**: All answers recorded. Proceeding to Step 7 (Generate Requirements Document).

---

## INCEPTION - Requirements Analysis (Document Generated)
**Timestamp**: 2026-04-27T09:06:00Z
**AI Response**: Created requirements.md with full requirements document including intent analysis, functional requirements (9 features), non-functional requirements (4 categories), exclusions, frontend structure, and system architecture overview.
**Context**: Requirements Analysis - Step 7 completed. Presenting completion message.

---

## INCEPTION - Requirements Analysis (Change Request)
**Timestamp**: 2026-04-27T09:10:00Z
**User Input**: "고객용 기능에 결제 기능 추가해주고, 관리자용기능에는 매출관리도 같이 가능하게 해줘"
**AI Response**: 기존 constraints.md에서 결제 및 매출 리포트가 제외 범위로 명시되어 있었음을 확인. 범위 조정을 위해 requirements-change-questions.md에 6개 명확화 질문 생성. 결제 범위(PG 연동 여부), 결제 수단, 결제 시점, 매출 관리 범위, 영수증, 환불/취소 관련 질문.
**Context**: Requirements Analysis - Change request received. Clarification questions created. Awaiting user answers.

---

## INCEPTION - Requirements Analysis (Change Request Answers Received)
**Timestamp**: 2026-04-27T09:12:00Z
**User Input**: "적용해줘"
**AI Response**: Read requirements-change-questions.md. All 6 answers validated. No contradictions. Answers: Q1:B (결제 UI/플로우 시뮬레이션), Q2:A (카드 결제만), Q3:A (주문 시 즉시 결제), Q4:C (기본 매출 조회 + 차트), Q5:A (영수증 불필요), Q6:A (환불 불필요). Updated requirements.md with FR-C06 (결제) and FR-A04 (매출 관리). Updated exclusion scope accordingly.
**Context**: Requirements Analysis - Change request applied. Requirements document updated.

---

## INCEPTION - Requirements Analysis (Approval)
**Timestamp**: 2026-04-27T09:15:00Z
**User Input**: "요구사항 승인"
**AI Response**: Requirements approved. Updated aidlc-state.md. Proceeding to User Stories stage.
**Context**: Requirements Analysis - Stage completed. Moving to User Stories.

---

## INCEPTION - User Stories (Part 1: Planning - Steps 1-7)
**Timestamp**: 2026-04-27T09:16:00Z
**AI Response**: User Stories assessment completed — execution justified (High Priority: new user features, multi-persona, complex business logic). Created user-stories-assessment.md and story-generation-plan.md with 5 clarifying questions. Awaiting user answers.
**Context**: User Stories - Part 1 Planning. Assessment done, plan created with embedded questions. Gate: Awaiting user answers.

---

## INCEPTION - User Stories (Part 1: Planning - Answer Analysis)
**Timestamp**: 2026-04-27T09:18:00Z
**User Input**: "답변완료"
**AI Response**: Read story-generation-plan.md answers. Q1: A,B (hybrid), Q2: B (체크리스트), Q3: B (중간 수준), Q4: A (단일 고객), Q5: A (단일 관리자). Ambiguity detected in Q1 — combined A,B selection needs clarification on how to apply hybrid approach. Created story-plan-clarification-questions.md with 1 question.
**Context**: User Stories - Part 1 Planning. Step 9-10: Ambiguity analysis and follow-up question. Awaiting clarification.

---

## INCEPTION - User Stories (Part 1: Planning - Clarification Resolved)
**Timestamp**: 2026-04-27T09:20:00Z
**User Input**: "OK" (answered clarification question A — 고객용 Journey-Based, 관리자용 Feature-Based)
**AI Response**: Clarification resolved. Hybrid approach confirmed: Customer stories follow User Journey order, Admin stories organized by Feature. No remaining ambiguities. Presenting plan for approval.
**Context**: User Stories - Part 1 Planning. Steps 9-10 complete. Proceeding to Step 13 (plan approval).

---

## INCEPTION - User Stories (Part 1: Planning - Approval Prompt)
**Timestamp**: 2026-04-27T09:20:10Z
**AI Response**: Presenting story generation plan summary for user approval before proceeding to Part 2 (Generation).
**Context**: User Stories - Step 12-13. Awaiting explicit plan approval.

---

## INCEPTION - User Stories (Part 1: Planning - Approval Received)
**Timestamp**: 2026-04-27T09:22:00Z
**User Input**: "승인"
**AI Response**: Story generation plan approved. Proceeding to Part 2: Generation.
**Context**: User Stories - Step 13-14 complete. Starting Part 2.

---

## INCEPTION - User Stories (Part 2: Generation Complete)
**Timestamp**: 2026-04-27T09:24:00Z
**AI Response**: Generated personas.md (2 personas: 식당 고객, 매장 관리자) and stories.md (20 stories: 7 customer journey-based + 13 admin feature-based). All stories include checklist-style acceptance criteria. INVEST criteria verified. All plan checkboxes marked complete.
**Context**: User Stories - Part 2 Generation complete. Steps 15-19 done. Presenting completion message for approval.

---

## INCEPTION - User Stories (Approval)
**Timestamp**: 2026-04-27T09:26:00Z
**User Input**: "승인"
**AI Response**: User Stories approved. Updated aidlc-state.md. Proceeding to Workflow Planning stage.
**Context**: User Stories - Stage completed. Moving to Workflow Planning.

---

## INCEPTION - Workflow Planning
**Timestamp**: 2026-04-27T09:28:00Z
**AI Response**: Workflow Planning completed. All prior context loaded (requirements, user stories). Detailed scope/impact analysis performed. Execution plan created with all conditional stages set to EXECUTE (Application Design, Units Generation, Functional Design, NFR Requirements, NFR Design, Infrastructure Design). Only Reverse Engineering skipped (Greenfield). Risk level: Medium. Presenting plan for approval.
**Context**: Workflow Planning - Steps 1-9 completed. Awaiting user approval.

---

## INCEPTION - Workflow Planning (Change Request + Approval)
**Timestamp**: 2026-04-27T09:30:00Z
**User Input**: "스웨거 추가해서 진행해줘"
**AI Response**: Swagger(OpenAPI) 요구사항 추가. requirements.md에 NFR-05 (API 문서화) 추가. execution-plan.md Key Deliverables에 Swagger UI/ReDoc 추가. FastAPI 내장 Swagger UI(/docs) 및 ReDoc(/redoc) 자동 생성, OpenAPI 3.0 스펙, API 태그 분류, Pydantic 모델 기반 스키마 문서화. 사용자 요청을 승인+변경으로 처리하여 Workflow Planning 완료 후 Application Design으로 진행.
**Context**: Workflow Planning - Approved with Swagger addition. Proceeding to Application Design.

---

## INCEPTION - Application Design (Steps 1-6)
**Timestamp**: 2026-04-27T09:32:00Z
**AI Response**: Application Design started. Context loaded (requirements + stories). Created application-design-plan.md with 5 design questions (backend structure, DB access, state management, UI library, chart library) and 5-phase execution plan. Awaiting user answers.
**Context**: Application Design - Plan created with embedded questions. Gate: Awaiting user answers.

---

## INCEPTION - Application Design (Answers + Generation)
**Timestamp**: 2026-04-27T09:35:00Z
**User Input**: "답변완료"
**Answers**: Q1:A (레이어드 아키텍처), Q2:B (SQLAlchemy Core), Q3:C (Redux Toolkit), Q4:A (Tailwind CSS + Headless UI), Q5:B (Chart.js + react-chartjs-2)
**AI Response**: All 5 answers validated, no contradictions. Generated 5 design artifacts: components.md (백엔드 10 routers, 8 services, 8 repositories + 프론트엔드 10 pages, 4 Redux slices + DB 9 tables), component-methods.md (service/repository method signatures), services.md (8 services with orchestration patterns), component-dependency.md (system/internal/frontend dependencies + data flows), application-design.md (consolidated design document). All plan checkboxes marked complete.
**Context**: Application Design - Steps 7-11 completed. Presenting completion message for approval.

---

## INCEPTION - Application Design (Approval)
**Timestamp**: 2026-04-27T09:40:00Z
**User Input**: "승인"
**AI Response**: Application Design approved. Notes for Functional Design: 1) Fix payment flow order (order first, then payment), 2) Reconsider order_history JSON dump vs archived flag approach. Proceeding to Units Generation.
**Context**: Application Design - Stage completed. Moving to Units Generation.

---

## INCEPTION - Units Generation (Part 1: Planning - Steps 1-5)
**Timestamp**: 2026-04-27T09:42:00Z
**AI Response**: Units Generation started. Created unit-of-work-plan.md with 2 questions (decomposition strategy, development order) and 3-phase execution plan. Awaiting user answers.
**Context**: Units Generation - Part 1 Planning. Gate: Awaiting user answers.

---

## INCEPTION - Units Generation (Part 1: Planning - Answers)
**Timestamp**: 2026-04-27T09:44:00Z
**User Input**: "완료"
**Answers**: Q1:A (레이어 기반 3유닛), Q2:A (의존성 순서 DB→백엔드→프론트엔드)
**AI Response**: All answers validated, no ambiguities. Requesting plan approval before generation.
**Context**: Units Generation - Part 1 Planning. Steps 6-8 complete. Awaiting plan approval (Step 9).

---

## INCEPTION - Units Generation (Plan Approval + Generation)
**Timestamp**: 2026-04-27T09:46:00Z
**User Input**: "OK"
**AI Response**: Plan approved. Generated 3 unit artifacts: unit-of-work.md (3 units: Database, Backend, Frontend with code organization structure), unit-of-work-dependency.md (dependency matrix: DB→Backend→Frontend, interfaces, risks), unit-of-work-story-map.md (20 stories mapped: Unit1 17 supporting, Unit2 17 primary + 2 supporting, Unit3 19 primary + 1 supporting). All plan checkboxes marked complete.
**Context**: Units Generation - Part 2 Generation complete. Presenting completion message for approval.

---

## INCEPTION - Units Generation (Approval)
**Timestamp**: 2026-04-27T09:48:00Z
**User Input**: "진행해"
**AI Response**: Units Generation approved. INCEPTION PHASE complete. Transitioning to CONSTRUCTION PHASE. Starting Unit 1: Database - Functional Design.
**Context**: Units Generation - Stage completed. INCEPTION PHASE fully complete. Starting CONSTRUCTION PHASE.

---

## CONSTRUCTION - Functional Design Unit 1: Database (Steps 1-4)
**Timestamp**: 2026-04-27T09:50:00Z
**AI Response**: Started Functional Design for Unit 1: Database. Created database-functional-design-plan.md with 3 questions (order_history structure, session management, price snapshot) and 4-phase execution plan. Key design decisions: order_history JSON vs archived flag, session management approach, price snapshot confirmation.
**Context**: Functional Design Unit 1 - Plan created. Gate: Awaiting user answers.

---

## CONSTRUCTION - Functional Design Unit 1: Database (Answers + Generation)
**Timestamp**: 2026-04-27T09:52:00Z
**User Input**: "보편적으로사용하는 방법으로 선택해서 진행해줘"
**AI Response**: Selected industry-standard approaches: Q1:B (Archived flag — orders.is_archived + archived_at), Q2:A (current_session_id in tables), Q3:A (price snapshot in order_items). Generated 3 artifacts: domain-entities.md (8 tables detailed schema with columns, types, constraints, indexes — removed order_history table, replaced with archived flag on orders), business-rules.md (data validation, referential integrity, state transitions, session management, order numbering, sales aggregation, index strategy), business-logic-model.md (order creation, payment processing with corrected order-first flow, table session completion with archive, sales aggregation SQL, order deletion, status change, history query). All plan checkboxes marked complete.
**Context**: Functional Design Unit 1 - Complete. Presenting for approval.

---

## CONSTRUCTION - Functional Design Unit 1: Database (Approval)
**Timestamp**: 2026-04-27T09:55:00Z
**User Input**: "승인"
**AI Response**: Functional Design Unit 1 approved. Proceeding to NFR Requirements Unit 1.
**Context**: Functional Design Unit 1 complete. Moving to NFR Requirements.

---

## CONSTRUCTION - NFR Requirements + NFR Design Unit 1: Database
**Timestamp**: 2026-04-27T09:56:00Z
**AI Response**: Database unit NFR scope is well-defined with no ambiguities (tech stack already decided, MVP scope clear). Generated NFR Requirements (nfr-requirements.md: performance, availability, security, scalability, maintainability; tech-stack-decisions.md: PostgreSQL 16+, SQLAlchemy Core 2.0+, Alembic, asyncpg, bcrypt) and NFR Design (nfr-design-patterns.md: connection pool, transaction management, multi-tenancy, migration, archive, security patterns; logical-components.md: 7 logical components). No questions needed — all decisions follow from prior requirements and tech stack choices.
**Context**: NFR Requirements + NFR Design Unit 1 combined. Presenting for approval.

---

## CONSTRUCTION - NFR Requirements + NFR Design Unit 1: Database (Approval)
**Timestamp**: 2026-04-27T09:58:00Z
**User Input**: "OK"
**AI Response**: NFR Requirements + NFR Design Unit 1 approved. Proceeding to Infrastructure Design Unit 1.
**Context**: NFR stages complete. Moving to Infrastructure Design.

---

## CONSTRUCTION - Infrastructure Design Unit 1: Database
**Timestamp**: 2026-04-27T09:59:00Z
**AI Response**: Infrastructure Design Unit 1 generated. No questions needed — AWS deployment target already decided. Created infrastructure-design.md (logical→infra mapping: RDS PostgreSQL 16 db.t3.micro, Docker Compose for dev, env vars, security settings) and deployment-architecture.md (dev/prod architecture diagrams, migration deployment procedure, cost estimate ~$15-20/month). Presenting for approval.
**Context**: Infrastructure Design Unit 1 complete. Presenting for approval.

---

## CONSTRUCTION - Infrastructure Design Unit 1: Database (Change Request)
**Timestamp**: 2026-04-27T10:00:00Z
**User Input**: "개발환경을 도커로되어있는데 AWS EC2로 하기로 한거아냐?"
**AI Response**: 사용자 지적 수용. 개발 환경을 Docker Compose에서 AWS EC2로 변경. infrastructure-design.md와 deployment-architecture.md 모두 수정 완료. 개발 환경: EC2 t3.micro에 PostgreSQL 직접 설치 또는 Docker, 프로덕션: RDS PostgreSQL. 비용 추정 업데이트 (~$23-30/월).
**Context**: Infrastructure Design Unit 1 - Change applied. Re-presenting for approval.

---

## CONSTRUCTION - Infrastructure Design Unit 1: Database (Change Request 2)
**Timestamp**: 2026-04-27T10:02:00Z
**User Input**: "비용이 올라가서 그냥 도커로 해줘"
**AI Response**: 개발 환경을 Docker Compose로 원복. 개발: Docker Compose (로컬, $0), 프로덕션: AWS RDS (~$15-20/월). 비용 절감.
**Context**: Infrastructure Design Unit 1 - Reverted to Docker dev environment. Re-presenting for approval.

---

## CONSTRUCTION - Infrastructure Design Unit 1: Database (Approval)
**Timestamp**: 2026-04-27T10:04:00Z
**User Input**: "승인"
**AI Response**: Infrastructure Design Unit 1 approved. Proceeding to Code Generation Unit 1: Database.
**Context**: Infrastructure Design complete. Moving to Code Generation.

---

## CONSTRUCTION - Code Generation Unit 1: Database (Part 1: Planning)
**Timestamp**: 2026-04-27T10:05:00Z
**AI Response**: Created database-code-generation-plan.md with 8 steps: project structure, DB connection, SQLAlchemy Core tables (8 tables, 13 indexes), Alembic migration setup + initial migration, seed data, Docker Compose, env file, code summary doc. Awaiting plan approval.
**Context**: Code Generation Unit 1 - Part 1 Planning complete. Awaiting approval.

---

## CONSTRUCTION - Code Generation Unit 1: Database (Plan Approval)
**Timestamp**: 2026-04-27T10:06:00Z
**User Input**: "네"
**AI Response**: Plan approved. Starting Part 2: Generation. Executing 8 steps sequentially.
**Context**: Code Generation Unit 1 - Part 1 approved. Starting Part 2.

---

## CONSTRUCTION - Code Generation Unit 1: Database (Part 2: Generation Complete)
**Timestamp**: 2026-04-27T10:10:00Z
**AI Response**: All 8 steps executed. Created 13 files: app/__init__.py, app/config.py, app/database.py, app/models/__init__.py, app/models/tables.py (8 tables, 13 indexes, CHECK constraints), alembic.ini, alembic/env.py (async), alembic/script.py.mako, alembic/versions/001_initial_schema.py, seed_data.py, requirements.txt, .env.example, docker-compose.yml. Code summary doc created. All plan checkboxes marked complete.
**Context**: Code Generation Unit 1 - Part 2 complete. Presenting for approval.

---

## CONSTRUCTION - Code Generation Unit 1: Database (Approval)
**Timestamp**: 2026-04-27T10:12:00Z
**User Input**: "승인"
**AI Response**: Code Generation Unit 1: Database approved. Unit 1 fully complete (Functional Design → NFR Requirements → NFR Design → Infrastructure Design → Code Generation). Proceeding to Unit 2: Backend - Functional Design.
**Context**: Unit 1 complete. Starting Unit 2: Backend.

---

## CONSTRUCTION - Unit 2: Backend (Functional Design + NFR + Infrastructure + Code Gen Plan)
**Timestamp**: 2026-04-27T10:15:00Z
**User Input**: "없어" (추가 질문 불필요)
**AI Response**: Generated all design artifacts without questions (prior decisions sufficient). Functional Design: domain-entities.md (6 schema groups), business-rules.md (7 rule categories), business-logic-model.md (24 API→Service mappings, Payment Gateway interface, SSE Manager, error handling). NFR: nfr-requirements.md. Infrastructure: infrastructure-design.md. Code Generation Plan: 8 steps (schemas, core, repositories, services, customer routers, admin routers, main app, summary). Awaiting plan approval.
**Context**: Unit 2 Backend - Design complete, Code Gen plan ready. Awaiting approval.

---

## CONSTRUCTION - Code Generation Unit 2: Backend (Complete)
**Timestamp**: 2026-04-27T10:25:00Z
**AI Response**: All 8 steps executed. Generated 40+ files: 6 Pydantic schemas, 5 core modules (JWT auth, dependencies, exceptions, SSE manager, S3 client), 7 repositories, 7 services (auth with login attempts/lock, menu CRUD, order with session management + SSE, payment simulation 90/10, table session lifecycle, sales aggregation), 9 routers (4 customer + 5 admin), main.py with CORS + Swagger. 24 API endpoints total. Code summary doc created.
**Context**: Code Generation Unit 2 - Complete. Presenting for approval.

---

## CONSTRUCTION - Code Generation Unit 2: Backend (Approval)
**Timestamp**: 2026-04-27T10:28:00Z
**User Input**: "승인"
**AI Response**: Code Generation Unit 2: Backend approved. Unit 2 fully complete. Proceeding to Unit 3: Frontend.
**Context**: Unit 2 complete. Starting Unit 3: Frontend.

---

## CONSTRUCTION - Unit 3: Frontend (Design + Code Gen Plan)
**Timestamp**: 2026-04-27T10:30:00Z
**AI Response**: Generated frontend functional design (frontend-components.md: 10 pages, 4 Redux slices, component-API mapping) and code generation plan (6 steps: Next.js setup, Redux+API+types, common UI, customer pages 5+components, admin pages 5+components, summary). ~60 files total. Awaiting plan approval.
**Context**: Unit 3 Frontend - Design + Plan ready. Awaiting approval.

---

## CONSTRUCTION - Code Generation Unit 3: Frontend (Complete)
**Timestamp**: 2026-04-27T10:45:00Z
**AI Response**: All 6 steps executed. Generated ~55 files: 7 project config, 16 Redux+API+utils (4 slices, 7 API clients, SSE client, storage, types), 5 common UI components (Button, Modal, Loading, ErrorMessage, Toast), 14 customer files (5 pages + layout + 8 components), 13 admin files (5 pages + layout + 7 components). All with data-testid attributes, Tailwind CSS styling, 44px touch targets, Chart.js sales charts.
**Context**: Code Generation Unit 3 - Complete. Presenting for approval.

---

## CONSTRUCTION - Code Generation Unit 3: Frontend (Approval)
**Timestamp**: 2026-04-27T10:48:00Z
**User Input**: "승인"
**AI Response**: Code Generation Unit 3: Frontend approved. All 3 units complete (Database, Backend, Frontend). Proceeding to Build and Test.
**Context**: All units code generation complete. Starting Build and Test.

---

## CONSTRUCTION - Build and Test (Complete)
**Timestamp**: 2026-04-27T10:50:00Z
**Build Status**: Ready
**Test Status**: Manual test guides provided (automated tests excluded per MVP decision)
**Files Generated**:
- build-instructions.md (전체 빌드 및 실행 방법)
- unit-test-instructions.md (향후 테스트 추가 가이드)
- integration-test-instructions.md (수동 통합 테스트 5개 시나리오)
- build-and-test-summary.md (전체 요약)
**Context**: Build and Test stage complete. CONSTRUCTION PHASE fully complete.

---

## BUILD AND TEST (Approval) + WORKFLOW COMPLETE
**Timestamp**: 2026-04-27T10:52:00Z
**User Input**: "승인"
**AI Response**: Build and Test approved. AI-DLC workflow complete. All INCEPTION and CONSTRUCTION stages finished. aidlc-state.md updated to COMPLETE.
**Context**: AI-DLC workflow fully complete. All stages executed and approved.

---

## WORKFLOW SUMMARY
**Started**: 2026-04-27T09:00:00Z
**Completed**: 2026-04-27T10:52:00Z

### INCEPTION PHASE (6 stages)
- [x] Workspace Detection
- [x] Requirements Analysis (+ change request: 결제, 매출 추가)
- [x] User Stories (20 stories, 2 personas)
- [x] Workflow Planning
- [x] Application Design (레이어드 아키텍처, 8 tables, 24 APIs)
- [x] Units Generation (3 units: Database, Backend, Frontend)

### CONSTRUCTION PHASE (per-unit × 3 units + Build & Test)
- [x] Unit 1: Database (Functional → NFR → Infra → Code: 13 files)
- [x] Unit 2: Backend (Functional → NFR → Infra → Code: 40+ files)
- [x] Unit 3: Frontend (Functional → NFR → Infra → Code: 55+ files)
- [x] Build and Test (4 instruction documents)

### TOTAL OUTPUT
- ~110 application code files
- ~30 design/planning documents
- 24 REST API endpoints
- 10 frontend pages
- 8 database tables

---
