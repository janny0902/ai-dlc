# Unit 2: Backend — NFR Requirements

## 성능
- API 응답 시간: 일반 CRUD < 200ms, 집계 쿼리 < 500ms
- SSE 이벤트 전달: 2초 이내
- 동시 SSE 연결: 매장당 최대 10개

## 보안
- JWT 토큰: HS256, 16시간 만료
- bcrypt: cost factor 12
- 로그인 시도 제한: 5회/15분 잠금
- CORS: 프론트엔드 도메인만 허용
- 입력 검증: Pydantic 모델 기반

## 확장성
- store_id 기반 데이터 격리 (모든 쿼리)
- 비동기 I/O (asyncpg + FastAPI async)
- 커넥션 풀 설정 가능

## API 문서
- Swagger UI: /docs
- ReDoc: /redoc
- OpenAPI 3.0 자동 생성
- API 태그별 분류 (8개 태그)
