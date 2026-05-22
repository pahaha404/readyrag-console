# ReadyRAG Console PRD

## 1. 제품 개요

`ReadyRAG Console`은 매장과 기업의 운영 문서, FAQ, 가격표, 예약 정책을 기반으로 AI가 고객 문의에 답변하고, 관리자가 답변 품질을 검수할 수 있는 RAG 기반 AI 상담 운영 콘솔입니다.

이 프로젝트는 테크레디가 운영하는 AI 상담/예약 자동화 서비스와 RAG 기반 AI 응답 시스템, 관리자 콘솔 고도화 업무를 가정하고 설계했습니다.

## 2. 한 줄 정의

고객사별 지식 문서를 검색 가능한 형태로 인덱싱하고, 고객 질문에 대해 근거 문서와 함께 답변하는 RAG 운영 콘솔입니다.

## 3. 왜 이 제품이 필요한가

AI 상담 서비스에서 가장 위험한 문제는 AI가 그럴듯하지만 틀린 답변을 하는 것입니다.

예를 들어 매장 고객이 다음과 같이 질문한다고 가정합니다.

- "오늘 예약 가능해요?"
- "토요일 영업하나요?"
- "염색 가격이 얼마예요?"
- "예약 취소는 언제까지 무료인가요?"
- "첫 방문 할인 있나요?"

일반 LLM은 세상에 대한 일반 지식은 잘 알고 있지만, 특정 매장의 최신 영업시간, 가격표, 예약 취소 규정은 알 수 없습니다. 그래서 별도 지식 문서를 연결하지 않으면 틀린 답변을 생성할 수 있습니다.

RAG는 이 문제를 해결하기 위한 구조입니다. 답변을 만들기 전에 먼저 고객사 문서에서 관련 근거를 검색하고, 그 근거를 LLM에게 함께 전달해서 답변하게 만듭니다.

ReadyRAG Console은 이 흐름을 단순 챗봇이 아니라 운영 가능한 관리자 콘솔 형태로 보여줍니다.

## 4. 목표

### 4.1 사용자 목표

관리자는 고객사별 운영 문서를 등록하고, AI가 어떤 근거를 보고 답변했는지 확인할 수 있어야 합니다.

상담 운영자는 AI 답변을 검수하고, 부정확하거나 근거가 부족한 답변을 개선 후보로 관리할 수 있어야 합니다.

### 4.2 제품 목표

- 문서 기반 AI 상담 흐름을 명확하게 보여준다.
- RAG의 핵심 단계인 chunking, retrieval, grounded answer, source display를 구현한다.
- AI 답변 품질을 운영자가 검수하는 human-in-the-loop 구조를 제공한다.
- 실서비스에서는 OpenAI embeddings, pgvector, LLM API로 확장할 수 있는 구조를 제시한다.

### 4.3 포트폴리오 목표

이 프로젝트는 단순히 "챗봇을 만들었다"가 아니라 다음 역량을 보여주기 위해 설계했습니다.

- RAG가 필요한 문제 상황을 이해한다.
- 문서를 검색 가능한 단위로 쪼개는 chunking 개념을 이해한다.
- 질문과 문서 조각을 vector로 비교하는 retrieval 개념을 이해한다.
- LLM 답변에 출처와 근거를 붙여야 하는 이유를 이해한다.
- AI SaaS에서는 운영자 검수와 QA 루프가 중요하다는 점을 이해한다.

## 5. 대상 사용자

## 5.0 데모 테넌트

포트폴리오 데모는 단일 매장이 아니라 3개 고객사의 knowledge base를 분리해서 보여줍니다.

| 테넌트 | 도메인 | 주요 지식 |
| --- | --- | --- |
| 레디헤어 성수점 | 뷰티 예약 | 영업시간, 가격표, 예약 취소, 고객 FAQ |
| 메디핏 클리닉 | 의료 접수 | 진료 시간, 건강검진, 예방접종, 초진 FAQ |
| 코워커스 라운지 | 공간 예약 | 이용 시간, 멤버십, 회의실, 라운지 FAQ |

각 테넌트는 별도의 문서와 테스트 질문을 가지며, 테넌트 전환 시 인덱스와 QA 로그가 새로 구성됩니다.

### 5.1 관리자

고객사별 지식 문서를 등록하고 관리하는 사람입니다.

주요 행동:

- FAQ 등록
- 가격표 등록
- 예약 정책 등록
- 문서 활성/비활성 전환
- chunk 미리보기 확인

### 5.2 상담 운영자

AI가 생성한 답변을 확인하고 품질을 라벨링하는 사람입니다.

주요 행동:

- AI 답변 확인
- 참조 문서 확인
- 정확/부정확/근거 부족/상담원 연결 라벨링
- 실패 질문을 개선 후보로 관리

### 5.3 고객

실제 서비스에서는 챗봇을 통해 문의하는 최종 사용자입니다. 이 포트폴리오에서는 고객 화면 대신 관리자용 테스트 채팅 화면으로 고객 질문을 시뮬레이션합니다.

## 6. 핵심 기능

## 6.1 Dashboard

### 목적

현재 지식 베이스와 AI 응답 품질 상태를 한눈에 확인합니다.

### 주요 정보

- Knowledge Chunks: 검색 가능한 문서 조각 수
- Test Questions: 샘플 상담 시나리오 수
- Auto Answer Rate: 충분한 근거로 답변한 비율
- Needs Review: 운영자 확인이 필요한 답변 수
- Tenant Operations: 고객사별 활성 문서, chunk 수, 테스트 시나리오 현황
- 자주 묻는 질문 목록
- RAG 운영 관점 요약

### 왜 필요한가

AI 상담 서비스는 만든 뒤 끝나는 것이 아니라 계속 운영해야 합니다. 어떤 문의가 많고, 어떤 답변이 실패하는지 보는 화면이 필요합니다.

## 6.2 Knowledge Base

### 목적

AI가 참고할 고객사 문서를 등록하고 검색 가능한 chunk로 관리합니다.

### 주요 기능

- 문서 제목 입력
- 문서 내용 입력
- `.txt`, `.md`, `.csv` 파일 불러오기
- 샘플 문서 복원
- 문서 활성/비활성 전환
- 문서별 health card
- chunk 미리보기

### 현재 샘플 문서

- `store_hours.md`: 영업시간, 휴무일, 주차 안내
- `price_policy.md`: 커트, 펌, 염색, 클리닉 가격
- `reservation_rules.md`: 예약, 변경, 취소, 노쇼 규정
- `customer_faq.md`: 할인, 반려동물, 민감 두피, 방문 관련 FAQ

## 6.3 RAG Chat Test

### 목적

관리자가 고객 질문을 입력했을 때, AI가 어떤 문서를 검색하고 어떤 근거로 답변하는지 확인합니다.

### 처리 흐름

1. 질문 입력
2. 질문을 vector로 변환
3. 문서 chunk와 유사도 비교
4. Top-K chunk 검색
5. 근거 문장 선택
6. 답변 생성
7. 답변 confidence 표시
8. 오른쪽 패널에 검색 근거 표시
9. query tokens, best similarity, route decision 표시

### 예시

질문:

```text
예약 취소는 언제까지 무료인가요?
```

검색 근거:

```text
reservation_rules.md #3
예약 취소는 예약 시간 3시간 전까지 무료로 가능합니다.
```

답변:

```text
예약 관련 문의로 확인됩니다. 예약 취소는 예약 시간 3시간 전까지 무료로 가능합니다 [reservation_rules.md #3]
```

## 6.4 QA Review

### 목적

AI 답변 품질을 사람이 검수하고 개선 데이터로 남깁니다.

### 라벨

- 정확
- 부정확
- 근거 부족
- 상담원 연결

### 개선 후보

정확하지 않은 답변은 FAQ 개선 후보로 표시됩니다.

추천 액션은 다음과 같습니다.

- FAQ 보강
- 캘린더/재고 API 연동
- 상담원 연결 정책 추가
- 문서 chunk 재구성

### 왜 필요한가

RAG 시스템은 검색 품질, 문서 품질, 프롬프트 품질에 영향을 받습니다. 그래서 운영 중 실패 케이스를 수집하고 개선해야 합니다.

예를 들어 "오늘 3시에 예약 가능해요?"라는 질문은 단순 문서 검색만으로 답하면 안 됩니다. 실제 예약 캘린더 조회가 필요합니다. 이런 질문은 상담원 연결 또는 예약 API 연동 대상으로 분류해야 합니다.

## 6.5 Architecture

### 목적

현재 포트폴리오 MVP와 실서비스 확장 방향을 구분해서 보여줍니다.

### 현재 데모

- 브라우저 내부에서 실행
- 외부 API 키 불필요
- TF-IDF 기반 vectorization
- cosine similarity 검색
- 규칙 기반 grounded answer 생성

### 실서비스 확장

- OpenAI embeddings
- PostgreSQL + pgvector
- LLM API 기반 답변 생성
- 서버 사이드 문서 파싱
- 고객사별 knowledge base 분리
- 운영자 피드백 데이터 저장
- 답변 회귀 테스트 자동화

## 7. RAG 파이프라인 요구사항

## 7.1 Document Ingestion

관리자가 등록한 문서를 시스템이 읽어야 합니다.

현재 MVP:

- textarea 입력
- `.txt`, `.md`, `.csv` 파일 로드

실서비스:

- PDF 파싱
- DOCX 파싱
- Notion, Google Drive, 웹페이지 연동
- 문서 버전 관리

## 7.2 Chunking

긴 문서를 검색 가능한 작은 단위로 나눕니다.

요구사항:

- 문장 또는 문단 단위로 chunk 생성
- 너무 짧거나 긴 chunk 방지
- 각 chunk에 원본 문서명과 번호 부여

현재 구현:

- 줄 단위로 문서를 읽음
- token budget 기준으로 chunk 생성
- `문서명 #번호` 형태로 출처 표시

## 7.3 Embedding 또는 Vectorization

각 chunk를 수치 벡터로 변환합니다.

현재 MVP:

- TF-IDF vectorizer 사용
- 한국어 대응을 위해 단어 token과 한글 bigram token을 함께 사용

실서비스:

- OpenAI embedding model 사용
- embedding vector를 DB에 저장

## 7.4 Retrieval

질문과 가장 관련 있는 chunk를 검색합니다.

현재 구현:

- 질문 vector 생성
- chunk vector와 cosine similarity 계산
- Top-K chunk 반환

실서비스:

- vector DB에서 ANN 검색
- metadata filter 적용
- tenant, 문서 타입, 활성 상태 기준 필터링

## 7.5 Grounded Answer

검색된 근거를 바탕으로 답변합니다.

현재 MVP:

- 검색된 chunk 안에서 관련 문장을 선택
- 문서 출처를 붙여 답변 생성
- confidence score 계산

실서비스:

- LLM prompt에 retrieved context 삽입
- "근거에 없는 내용은 답하지 말 것" 지시
- 답변에 citation 포함
- 낮은 confidence에서는 상담원 연결

## 7.6 QA Feedback

운영자가 답변 품질을 라벨링합니다.

요구사항:

- 답변마다 상태 라벨 저장
- 근거 부족 질문을 개선 후보로 관리
- 회귀 테스트 질문셋으로 활용

현재 MVP:

- QA Review 화면에서 라벨 변경
- 회귀 테스트 실행 버튼 제공

## 8. 데이터 모델 초안

실서비스로 확장할 경우 다음 테이블 구조를 사용할 수 있습니다.

### tenants

| 필드 | 설명 |
| --- | --- |
| id | 고객사 ID |
| name | 고객사명 |
| plan | 요금제 |
| created_at | 생성일 |

### documents

| 필드 | 설명 |
| --- | --- |
| id | 문서 ID |
| tenant_id | 고객사 ID |
| title | 문서명 |
| body | 원문 |
| active | 검색 사용 여부 |
| version | 문서 버전 |
| created_at | 생성일 |

### document_chunks

| 필드 | 설명 |
| --- | --- |
| id | chunk ID |
| document_id | 원본 문서 ID |
| chunk_index | 문서 내 번호 |
| content | chunk 텍스트 |
| embedding | vector |
| metadata | 문서 타입, 태그 |

### conversations

| 필드 | 설명 |
| --- | --- |
| id | 대화 ID |
| tenant_id | 고객사 ID |
| channel | 카카오톡, 웹챗 등 |
| customer_id | 고객 ID |
| created_at | 생성일 |

### ai_answers

| 필드 | 설명 |
| --- | --- |
| id | 답변 ID |
| conversation_id | 대화 ID |
| question | 고객 질문 |
| answer | AI 답변 |
| confidence | 신뢰도 |
| cited_chunks | 참조 chunk 목록 |
| status | QA 상태 |

### qa_feedback

| 필드 | 설명 |
| --- | --- |
| id | 피드백 ID |
| answer_id | 답변 ID |
| label | 정확, 부정확, 근거 부족, 상담원 연결 |
| note | 운영자 메모 |
| reviewer_id | 검수자 |
| created_at | 생성일 |

## 9. 비기능 요구사항

## 9.1 정확성

AI는 검색된 문서 근거에 없는 정보를 임의로 답변하지 않아야 합니다.

## 9.2 추적 가능성

모든 답변은 참조 문서와 chunk 번호를 남겨야 합니다.

## 9.3 운영 가능성

관리자가 문서를 수정하고 답변 품질을 확인할 수 있어야 합니다.

## 9.4 확장성

고객사별 knowledge base를 분리하고, 문서 수가 늘어나도 검색 성능을 유지해야 합니다.

## 9.5 보안

실서비스에서는 고객사 문서가 섞이면 안 됩니다. tenant 단위 접근 제어와 검색 필터가 필요합니다.

## 10. 성공 지표

### 제품 지표

- 자동 응답률
- 상담원 연결 비율
- 근거 부족 답변 비율
- 답변 정확 라벨 비율
- 자주 실패하는 질문 수

### RAG 품질 지표

- retrieval hit rate
- citation precision
- answer groundedness
- hallucination rate
- regression pass rate

### 운영 지표

- 문서 업데이트 후 반영 시간
- QA 검수 처리 시간
- 고객사별 문의 감소율

## 11. MVP 범위

현재 구현된 MVP 범위입니다.

- 3개 고객사 샘플 지식 베이스
- 테넌트 전환
- 문서 등록
- 문서 health card
- chunk 생성
- TF-IDF vector 검색
- 질문 테스트
- 근거 표시
- query token debug
- route decision
- confidence 표시
- QA 라벨링
- 회귀 테스트
- FAQ 개선 후보
- 기술 구조 화면

## 12. 향후 개선

### Phase 1

- PDF 업로드
- 답변 복사 버튼
- QA 메모 저장
- 실패 질문 FAQ 후보 등록

### Phase 2

- OpenAI embedding API 연동
- pgvector 저장
- 서버 API 분리
- LLM 답변 생성
- 문서 버전 관리

### Phase 3

- 예약 캘린더 API 연동
- 상담원 handoff
- 고객사별 관리자 계정
- 채널별 대화 로그
- 프롬프트 버전별 회귀 테스트

## 13. 면접에서 강조할 문장

이 프로젝트는 RAG를 단순 검색 챗봇으로 보지 않고, 실제 AI SaaS 운영에 필요한 지식 관리, 근거 추적, 답변 검수, 실패 케이스 개선 루프까지 포함해서 설계했습니다.

테크레디의 레디톡 같은 상담 자동화 서비스에서는 고객사별 정책이 계속 바뀌기 때문에, LLM이 자체 지식으로 답하는 방식보다 문서 기반으로 근거를 검색하고 답변하는 RAG 구조가 더 적합하다고 판단했습니다.
