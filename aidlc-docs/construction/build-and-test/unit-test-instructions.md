# Unit Test Instructions

> MVP 단계에서 테스트 코드는 제외하기로 결정했습니다 (요구사항 Q9: C).
> 아래는 향후 테스트 추가 시 참고할 가이드입니다.

## 백엔드 테스트 (향후)

### 테스트 프레임워크
- pytest + pytest-asyncio
- httpx (FastAPI TestClient 대체, async 지원)

### 실행 방법
```bash
cd backend
pip install pytest pytest-asyncio httpx
pytest tests/ -v
```

### 테스트 대상 (우선순위)
1. Service 레이어 비즈니스 로직 (주문 생성, 결제, 세션 관리)
2. Repository 레이어 DB 쿼리
3. Router 레이어 API 엔드포인트

## 프론트엔드 테스트 (향후)

### 테스트 프레임워크
- Jest + React Testing Library

### 실행 방법
```bash
cd frontend
npm test
```

### 테스트 대상 (우선순위)
1. Redux Slice 상태 변경 로직
2. API 클라이언트 호출
3. 컴포넌트 렌더링 및 인터랙션
