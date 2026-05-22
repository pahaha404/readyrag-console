# ReadyRAG Console

ReadyRAG Console은 테크레디의 레디톡, RAG 기반 AI 응답 시스템, 관리자 콘솔 업무를 기준으로 설계한 포트폴리오용 RAG 운영 콘솔입니다.

## 문제 이해

매장 및 기업 고객의 반복 문의 자동화에서 핵심은 단순히 답변을 생성하는 것이 아니라, 고객사별 문서에 근거한 답변을 만들고 운영자가 품질을 검수할 수 있게 만드는 것입니다.

일반 LLM만 사용하면 매장별 가격, 예약 정책, 영업시간, 환불 규정처럼 자주 변경되는 지식을 정확하게 반영하기 어렵습니다. ReadyRAG Console은 문서를 검색 가능한 chunk로 만들고, 질문과 관련된 근거를 검색한 뒤, 답변과 출처를 함께 보여주는 흐름을 구현합니다.

## 핵심 플로우

1. 관리자가 매장 운영 문서, 가격표, 예약 규정, FAQ를 등록합니다.
2. 시스템이 문서를 chunk 단위로 분리합니다.
3. 각 chunk를 vector 형태로 변환해 검색 인덱스를 만듭니다.
4. 고객 질문이 들어오면 질문도 vector로 변환합니다.
5. cosine similarity로 관련 chunk Top-K를 검색합니다.
6. 검색된 근거만 사용해 답변을 생성합니다.
7. 답변과 함께 참조 문서, chunk 번호, 유사도 점수를 노출합니다.
8. 운영자는 답변을 정확, 부정확, 근거 부족, 상담원 연결로 라벨링합니다.

## 화면 구성

- `Dashboard`: 문의 자동화 지표, RAG 운영 관점, 자주 묻는 질문
- `Knowledge Base`: 문서 등록, 활성/비활성 관리, chunk 미리보기
- `RAG Chat Test`: 질문 테스트, 답변 생성, 검색 근거와 retrieval debug 확인
- `QA Review`: AI 답변 품질 라벨링, 회귀 테스트, FAQ 개선 후보 관리
- `Architecture`: 데모 구조와 실서비스 확장 방향

## 데모 테넌트

- `레디헤어 성수점`: 뷰티 상담, 예약, 가격, 운영정책
- `메디핏 클리닉`: 의료 접수, 건강검진, 예방접종, 초진 FAQ
- `코워커스 라운지`: 공간 예약, 회의실, 멤버십, 이용 규정

각 테넌트는 독립된 문서와 샘플 질문을 가지며, 테넌트 전환 시 RAG 인덱스와 QA 로그가 새로 구성됩니다.

## 포트폴리오 문서

- [ReadyRAG Console PRD](./docs/READYRAG_PRD.md)
- [RAG 개념 설명서](./docs/RAG_CONCEPT_GUIDE.md)
- [시연 및 면접 설명 스크립트](./docs/DEMO_SCRIPT.md)

## 기술 구조

```mermaid
flowchart LR
    A["Admin Uploads Documents"] --> B["Text Extraction"]
    B --> C["Chunking"]
    C --> D["Embedding"]
    D --> E["Vector Index"]
    U["Customer Question"] --> F["Query Embedding"]
    F --> E
    E --> G["Retrieve Top-K Chunks"]
    G --> H["Grounded Answer"]
    H --> I["Answer with Sources"]
    I --> J["QA Review"]
    J --> K["FAQ Improvement"]
```

## 현재 구현

이 포트폴리오 데모는 외부 API 키 없이 실행되도록 브라우저 내부에서 RAG 파이프라인을 구현했습니다.

- 문서 chunking
- 한국어/영어 tokenization
- TF-IDF 기반 vectorization
- cosine similarity retrieval
- Top-K evidence display
- query token and route debug display
- confidence score
- grounded answer generation
- human-in-the-loop QA labeling
- improvement candidate loop

## 실서비스 확장 방향

실서비스에서는 현재 브라우저 내부 vectorizer를 다음 구조로 대체할 수 있습니다.

- Embedding: OpenAI `text-embedding-3-small` 또는 사내 embedding model
- Vector DB: PostgreSQL + pgvector
- LLM orchestration: server-side prompt template, tool calling, guardrail
- Document ingestion: PDF, DOCX, Notion, Google Drive, 웹페이지 크롤링
- QA loop: 운영자 라벨을 평가 데이터셋으로 저장하고 프롬프트/검색 파라미터 회귀 테스트
- Admin: 고객사별 knowledge base, 권한 관리, 답변 승인 workflow

## 실행 방법

의존성 설치 없이 실행할 수 있습니다.

```powershell
python -m http.server 5173
```

브라우저에서 다음 주소를 엽니다.

```text
http://localhost:5173
```

또는 `index.html`을 직접 열어도 동작합니다.

## Codex Cloud 작업 메모

이 저장소는 외부 패키지 설치 없이 동작하는 정적 웹앱입니다. Codex Cloud에서 작업할 때는 `pahaha404/readyrag-console` 저장소와 `main` 브랜치를 선택하면 됩니다.

## 추천 시연 순서

1. `Dashboard`에서 문제 정의와 운영 지표를 보여줍니다.
2. `Knowledge Base`에서 가격표, 예약 규정, FAQ가 chunk로 나뉘는 모습을 보여줍니다.
3. `RAG Chat Test`에서 `예약 취소는 언제까지 무료인가요?`를 입력합니다.
4. 답변과 함께 `reservation_rules.md` 근거, query tokens, Top-K, route decision이 표시되는 것을 설명합니다.
5. 테넌트를 `코워커스 라운지`로 바꾸고 `회의실은 몇 명까지 이용할 수 있나요?`를 입력해 고객사별 지식 분리를 보여줍니다.
6. `QA Review`에서 답변을 라벨링하고, 이 데이터가 품질 개선 루프로 이어진다고 설명합니다.
