# 요구사항 변경 명확화 질문

기존 제약사항 문서(`constraints.md`)에서 결제 관련 기능(PG사 연동, 영수증, 환불, 포인트/쿠폰)과 매출 리포트가 제외 범위로 명시되어 있었습니다.
이번 변경 요청에 따라 범위를 조정하기 위해 아래 질문에 답변해 주세요.

---

## Question 1
결제 기능의 구현 범위는 어떻게 하시겠습니까?

A) 실제 PG사 연동 결제 (토스페이먼츠, 카카오페이 등 실제 결제 처리)
B) 결제 UI 및 플로우만 구현 (실제 PG 연동 없이 결제 완료 시뮬레이션, 추후 PG 연동 가능한 구조)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 2
결제 수단은 어떤 것을 지원하시겠습니까?

A) 카드 결제만
B) 카드 결제 + 카카오페이/네이버페이 등 간편결제
C) 결제 수단은 추후 결정 (결제 인터페이스만 먼저 설계)
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 3
결제 시점은 언제인가요?

A) 주문 시 즉시 결제 (주문 확정 = 결제 완료)
B) 식사 완료 후 일괄 결제 (테이블 세션 종료 시 전체 금액 결제)
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 4
매출 관리 기능의 범위는 어떻게 하시겠습니까?

A) 기본 매출 조회 (일별/월별 매출 합계, 주문 건수)
B) 상세 매출 분석 (일별/월별/기간별 매출, 메뉴별 판매량, 시간대별 매출 추이)
C) 기본 매출 조회 + 간단한 차트 시각화
X) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 5
영수증 발행 기능이 필요합니까?

A) 필요 없음 (결제 완료 화면만 표시)
B) 화면에 영수증 형태로 표시 (인쇄 기능 없음)
C) 영수증 인쇄 기능 포함
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 6
환불/취소 처리가 필요합니까?

A) 필요 없음 (관리자가 주문 삭제로 대체)
B) 결제 취소/환불 기능 포함 (결제 완료 후 취소 가능)
X) Other (please describe after [Answer]: tag below)

[Answer]: A
