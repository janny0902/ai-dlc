# Unit 2: Backend — Infrastructure Design

## 개발 환경
- 로컬 uvicorn 실행: `uvicorn app.main:app --reload --port 8000`
- Docker Compose의 PostgreSQL에 연결
- .env 파일로 환경변수 관리

## 프로덕션 환경
- AWS EC2 또는 ECS에 배포
- RDS PostgreSQL에 연결
- S3 버킷: 메뉴 이미지 저장
- Security Group: 프론트엔드 → 백엔드 (8000), 백엔드 → RDS (5432)

## 환경변수
- DATABASE_URL, JWT_SECRET_KEY, AWS 자격증명 등
- 프로덕션: AWS Secrets Manager 또는 환경변수
