# 요구사항 명확화 질문

아래 질문에 답변해 주세요. 각 질문의 `[Answer]:` 태그 뒤에 선택한 옵션의 알파벳을 입력해 주세요.
제공된 옵션 중 맞는 것이 없으면 마지막 옵션(Other)을 선택하고 설명을 추가해 주세요.

---

## Question 1
백엔드 프레임워크로 어떤 기술 스택을 사용하시겠습니까?

A) Node.js + Express (JavaScript/TypeScript)
B) Node.js + NestJS (TypeScript)
C) Spring Boot (Java/Kotlin)
D) Python + FastAPI
X) Other (please describe after [Answer]: tag below)

[Answer]: D

## Question 2
프론트엔드 프레임워크로 어떤 기술 스택을 사용하시겠습니까? (고객용 + 관리자용 모두 해당)

A) React (JavaScript/TypeScript)
B) Vue.js (JavaScript/TypeScript)
C) Next.js (React 기반 풀스택)
D) Nuxt.js (Vue 기반 풀스택)
X) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 3
데이터베이스로 어떤 기술을 사용하시겠습니까?

A) PostgreSQL (관계형 데이터베이스)
B) MySQL (관계형 데이터베이스)
C) MongoDB (NoSQL 문서형 데이터베이스)
D) SQLite (경량 관계형 데이터베이스, 개발/소규모 운영용)
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 4
프로젝트 아키텍처 패턴은 어떤 것을 선호하시나요?

A) 모놀리식 (하나의 서버 애플리케이션에 모든 기능 포함)
B) 프론트엔드/백엔드 분리 (SPA + REST API 서버)
C) 풀스택 프레임워크 (Next.js/Nuxt.js 등으로 프론트+백엔드 통합)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 5
배포 환경은 어디를 대상으로 하시나요?

A) AWS (EC2, ECS, Lambda 등)
B) 로컬/온프레미스 서버
C) Docker 컨테이너 (배포 환경 미정, 컨테이너화만 우선)
D) 배포는 나중에 결정 (개발 환경에서 먼저 동작하는 것이 목표)
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 6
고객용 인터페이스와 관리자용 인터페이스를 어떻게 구성하시겠습니까?

A) 하나의 프론트엔드 앱에서 라우팅으로 분리 (예: /customer, /admin)
B) 별도의 프론트엔드 앱 2개로 분리 (고객용 앱, 관리자용 앱)
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 7
매장(Store) 데이터는 어떻게 관리되나요? (멀티테넌시 관점)

A) 단일 매장만 지원 (MVP 단계에서는 하나의 매장만 운영)
B) 다중 매장 지원 (하나의 시스템에서 여러 매장 관리)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 8
메뉴 이미지는 어떻게 관리하시겠습니까?

A) 외부 이미지 URL 직접 입력 (이미지 호스팅은 별도 관리)
B) 서버에 이미지 파일 업로드 기능 포함
X) Other (please describe after [Answer]: tag below)

[Answer]: X :S3

## Question 9
테스트 코드 작성 범위는 어떻게 하시겠습니까?

A) 단위 테스트 + 통합 테스트 모두 포함
B) 단위 테스트만 포함
C) 테스트 코드 없이 MVP 우선 개발
X) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 10: Security Extensions
이 프로젝트에 보안 확장 규칙을 적용하시겠습니까?

A) Yes — 모든 보안 규칙을 블로킹 제약으로 적용 (프로덕션 수준 애플리케이션에 권장)
B) No — 모든 보안 규칙 건너뛰기 (PoC, 프로토타입, 실험적 프로젝트에 적합)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 11: Property-Based Testing Extension
이 프로젝트에 속성 기반 테스트(PBT) 규칙을 적용하시겠습니까?

A) Yes — 모든 PBT 규칙을 블로킹 제약으로 적용 (비즈니스 로직, 데이터 변환, 직렬화, 상태 관리 컴포넌트가 있는 프로젝트에 권장)
B) Partial — 순수 함수와 직렬화 라운드트립에만 PBT 규칙 적용 (알고리즘 복잡도가 제한적인 프로젝트에 적합)
C) No — 모든 PBT 규칙 건너뛰기 (단순 CRUD 애플리케이션, UI 전용 프로젝트에 적합)
X) Other (please describe after [Answer]: tag below)

[Answer]: C
