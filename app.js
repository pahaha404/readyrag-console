const sampleTenants = [
  {
    id: "ready-hair",
    name: "레디헤어 성수점",
    type: "뷰티 예약",
    description: "상담 · 예약 · 운영정책",
    questions: [
      "토요일 오후에 염색 예약 가능해요?",
      "첫 방문인데 할인 받을 수 있나요?",
      "펌 가격이 얼마부터 시작하나요?",
      "예약 취소는 언제까지 무료인가요?",
      "주차 가능한가요?",
      "반려동물 데리고 가도 되나요?",
      "일요일에도 영업하나요?",
      "두피가 민감한데 염색해도 괜찮을까요?"
    ],
    docs: [
      {
        id: "hair-hours",
        title: "store_hours.md",
        active: true,
        body: `레디헤어 성수점 운영 안내
평일 영업시간은 오전 10시부터 오후 8시까지입니다.
토요일 영업시간은 오전 10시부터 오후 6시까지입니다.
일요일과 공휴일은 휴무입니다.
마지막 예약은 마감 1시간 30분 전까지 가능합니다.
주차는 건물 뒤편 제휴 주차장을 이용할 수 있고, 시술 고객은 2시간 무료입니다.
상담 중 긴급한 일정 변경은 매장 전화로 연결해야 합니다.`
      },
      {
        id: "hair-price",
        title: "price_policy.md",
        active: true,
        body: `레디헤어 성수점 시술 가격표
여성 커트는 28,000원, 남성 커트는 22,000원입니다.
일반 펌은 90,000원부터 시작하며 모발 길이에 따라 추가 비용이 발생합니다.
염색은 80,000원부터 시작하고 탈색은 120,000원부터 시작합니다.
클리닉은 기본 70,000원, 프리미엄 클리닉은 130,000원입니다.
정확한 금액은 모발 길이, 손상도, 디자이너 상담 결과에 따라 달라질 수 있습니다.`
      },
      {
        id: "hair-reservation",
        title: "reservation_rules.md",
        active: true,
        body: `예약 및 변경 규정
예약은 희망 날짜, 시간, 시술 종류, 고객명을 확인한 뒤 확정합니다.
당일 예약은 가능한 시간대가 있을 때만 접수합니다.
예약 변경은 예약 시간 3시간 전까지 가능합니다.
예약 취소는 예약 시간 3시간 전까지 무료로 가능합니다.
노쇼가 2회 누적되면 온라인 예약이 제한될 수 있습니다.
염색, 펌, 클리닉은 최소 90분 이상의 시술 시간이 필요합니다.`
      },
      {
        id: "hair-faq",
        title: "customer_faq.md",
        active: true,
        body: `고객 FAQ
두피가 민감한 고객은 염색 전 패치 테스트를 권장합니다.
첫 방문 고객은 평일 커트 10% 할인을 받을 수 있습니다.
학생 할인은 커트 시술에만 적용되며 학생증 확인이 필요합니다.
반려동물 동반 입장은 어렵습니다.
예약 없이 방문할 수 있지만 대기 시간이 길어질 수 있어 예약을 권장합니다.
외국어 상담은 영어로만 간단히 가능합니다.`
      }
    ]
  },
  {
    id: "medi-fit",
    name: "메디핏 클리닉",
    type: "의료 상담",
    description: "접수 · 검사 · 주의사항",
    questions: [
      "건강검진 전날 금식해야 하나요?",
      "독감 예방접종 예약 가능한가요?",
      "초진 접수할 때 필요한 서류가 있나요?",
      "검사 결과는 언제 확인할 수 있나요?",
      "주차 지원이 되나요?",
      "토요일 진료 시간이 어떻게 되나요?",
      "수액 치료는 예약이 필요한가요?",
      "미성년자는 보호자 동의가 필요한가요?"
    ],
    docs: [
      {
        id: "clinic-hours",
        title: "clinic_hours.md",
        active: true,
        body: `메디핏 클리닉 운영 안내
평일 진료 시간은 오전 9시부터 오후 7시까지입니다.
점심시간은 오후 1시부터 오후 2시까지입니다.
토요일 진료 시간은 오전 9시부터 오후 2시까지이며 점심시간은 없습니다.
일요일과 공휴일은 휴진입니다.
주차는 지하 2층 제휴 주차장을 이용할 수 있고 진료 고객은 1시간 무료입니다.`
      },
      {
        id: "clinic-checkup",
        title: "checkup_policy.md",
        active: true,
        body: `건강검진 안내
일반 건강검진은 전날 밤 9시 이후 금식을 권장합니다.
검진 당일에는 물, 커피, 껌, 사탕 섭취를 피해야 합니다.
복용 중인 약이 있으면 사전에 병원에 알려야 합니다.
검사 결과는 보통 3영업일 이내에 문자 링크로 안내됩니다.
결과 상담은 전화 또는 방문 상담으로 예약할 수 있습니다.`
      },
      {
        id: "clinic-vaccine",
        title: "vaccine_rules.md",
        active: true,
        body: `예방접종 및 수액 치료 안내
독감 예방접종은 재고가 있을 때 당일 접수도 가능합니다.
예방접종 예약은 이름, 생년월일, 희망 시간 확인 후 확정합니다.
수액 치료는 의료진 상담 후 진행하며 사전 예약을 권장합니다.
발열 또는 급성 증상이 있으면 접종 전 의료진 확인이 필요합니다.
미성년자는 보호자 동의가 필요할 수 있습니다.`
      },
      {
        id: "clinic-intake",
        title: "first_visit_faq.md",
        active: true,
        body: `초진 및 접수 FAQ
초진 고객은 신분증과 건강보험증 또는 모바일 건강보험증을 준비해야 합니다.
진료 접수 마감은 진료 종료 30분 전입니다.
실비 보험 청구용 서류는 진료 후 데스크에서 요청할 수 있습니다.
대리 접수는 개인정보 확인이 필요하므로 제한될 수 있습니다.
응급 증상이 있는 경우 가까운 응급실 방문을 안내해야 합니다.`
      }
    ]
  },
  {
    id: "co-workers",
    name: "코워커스 라운지",
    type: "공간 예약",
    description: "좌석 · 회의실 · 멤버십",
    questions: [
      "회의실은 몇 명까지 이용할 수 있나요?",
      "1일 이용권 가격이 얼마인가요?",
      "월 멤버십에 프린트가 포함되나요?",
      "주말에도 이용 가능한가요?",
      "외부 음식 반입 가능한가요?",
      "예약 취소 수수료가 있나요?",
      "빔프로젝터 대여 가능한가요?",
      "사업자 주소지를 등록할 수 있나요?"
    ],
    docs: [
      {
        id: "cowork-hours",
        title: "space_hours.md",
        active: true,
        body: `코워커스 라운지 운영 안내
평일 운영 시간은 오전 8시부터 오후 11시까지입니다.
주말 운영 시간은 오전 10시부터 오후 8시까지입니다.
공휴일 운영 여부는 매월 공지사항에 따라 달라집니다.
무인 체크인은 모바일 QR로 가능합니다.
외부 음식은 냄새가 강하지 않은 간단한 음식만 반입할 수 있습니다.`
      },
      {
        id: "cowork-price",
        title: "membership_price.md",
        active: true,
        body: `이용권 및 멤버십 가격
1일 이용권은 18,000원입니다.
오픈데스크 월 멤버십은 180,000원입니다.
고정석 월 멤버십은 320,000원입니다.
월 멤버십에는 흑백 프린트 100매와 회의실 4시간 이용권이 포함됩니다.
사업자 주소지 등록은 고정석 멤버십 고객에게만 제공됩니다.`
      },
      {
        id: "cowork-meeting",
        title: "meeting_room_rules.md",
        active: true,
        body: `회의실 예약 규정
4인 회의실, 8인 회의실, 12인 세미나룸을 운영합니다.
빔프로젝터는 8인 회의실과 12인 세미나룸에서 무료로 사용할 수 있습니다.
회의실 예약 취소는 이용 6시간 전까지 무료입니다.
이용 6시간 이내 취소 시 예약 금액의 50%가 수수료로 부과됩니다.
예약 시간보다 15분 이상 늦으면 자동 취소될 수 있습니다.`
      },
      {
        id: "cowork-faq",
        title: "lounge_faq.md",
        active: true,
        body: `라운지 FAQ
방문 전 좌석 예약을 권장하지만 잔여석이 있으면 현장 결제도 가능합니다.
전화 부스는 1회 30분까지 사용할 수 있습니다.
택배 수령 서비스는 고정석 멤버십 고객에게만 제공됩니다.
반려동물 동반은 불가합니다.
야간 이용 중 문제 발생 시 모바일 앱의 긴급 문의 버튼을 사용해야 합니다.`
      }
    ]
  }
];

const qaLabels = ["정확", "부정확", "근거 부족", "상담원 연결"];

const state = {
  tenantId: sampleTenants[0].id,
  tenants: structuredClone(sampleTenants),
  docs: [],
  chunks: [],
  vocabulary: [],
  idf: new Map(),
  chatLog: [],
  qaLog: []
};

const els = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  bindEvents();
  syncActiveDocs();
  document.getElementById("doc-body").value =
    "예약 보증금 정책\n특수 시술 예약은 예약금 20,000원을 받을 수 있습니다.\n예약금은 방문 결제 금액에서 차감됩니다.";
  buildIndex();
  seedInitialQa();
  renderAll();
});

function cacheElements() {
  [
    "view-title",
    "metric-chunks",
    "metric-tests",
    "metric-answer-rate",
    "metric-review",
    "top-questions",
    "tenant-overview",
    "document-list",
    "chunk-grid",
    "doc-health-grid",
    "chunk-count-label",
    "doc-title",
    "doc-body",
    "add-doc",
    "reset-docs",
    "file-input",
    "sample-question",
    "chat-window",
    "question-input",
    "ask-button",
    "evidence-list",
    "retrieval-debug",
    "qa-table",
    "improvement-list",
    "run-regression"
  ].forEach((id) => {
    els[id] = document.getElementById(id);
  });
  els["active-tenant-name"] = document.getElementById("active-tenant-name");
  els["active-tenant-desc"] = document.getElementById("active-tenant-desc");
  els["tenant-list"] = document.getElementById("tenant-list");
}

function bindEvents() {
  document.querySelectorAll(".nav-button").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.view, button.textContent));
  });

  els["add-doc"].addEventListener("click", addDocumentFromForm);
  els["reset-docs"].addEventListener("click", resetDocuments);
  els["file-input"].addEventListener("change", importFile);
  els["ask-button"].addEventListener("click", askCurrentQuestion);
  els["question-input"].addEventListener("keydown", (event) => {
    if (event.key === "Enter") askCurrentQuestion();
  });
  els["sample-question"].addEventListener("change", (event) => {
    if (event.target.value) {
      els["question-input"].value = event.target.value;
      askCurrentQuestion();
      event.target.value = "";
    }
  });
  els["run-regression"].addEventListener("click", runRegressionSuite);
}

function switchView(viewId, label) {
  document.querySelectorAll(".nav-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === viewId);
  });
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("active", view.id === viewId);
  });
  els["view-title"].textContent = label;
}

function resetDocuments() {
  const original = sampleTenants.find((tenant) => tenant.id === state.tenantId);
  activeTenant().docs = structuredClone(original.docs);
  syncActiveDocs();
  buildIndex();
  seedInitialQa();
  renderAll();
}

function addDocumentFromForm() {
  const title = els["doc-title"].value.trim() || `custom_${Date.now()}.md`;
  const body = els["doc-body"].value.trim();
  if (!body) return;

  state.docs.unshift({
    id: `doc-${Date.now()}`,
    title,
    body,
    active: true
  });
  els["doc-title"].value = "custom_policy.md";
  els["doc-body"].value = "";
  buildIndex();
  renderAll();
}

function importFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    els["doc-title"].value = file.name;
    els["doc-body"].value = String(reader.result || "");
  };
  reader.readAsText(file);
  event.target.value = "";
}

function activeTenant() {
  return state.tenants.find((tenant) => tenant.id === state.tenantId);
}

function activeTenantQuestions() {
  return activeTenant().questions;
}

function syncActiveDocs() {
  state.docs = activeTenant().docs;
}

function switchTenant(tenantId) {
  state.tenantId = tenantId;
  syncActiveDocs();
  buildIndex();
  seedInitialQa();
  renderAll();
}

function buildIndex() {
  state.chunks = state.docs
    .filter((doc) => doc.active)
    .flatMap((doc) => chunkDocument(doc));

  const documentsTokens = state.chunks.map((chunk) => unique(tokenize(chunk.text)));
  const df = new Map();
  documentsTokens.forEach((tokens) => {
    tokens.forEach((token) => df.set(token, (df.get(token) || 0) + 1));
  });

  state.vocabulary = [...df.keys()].sort();
  state.idf = new Map(
    state.vocabulary.map((token) => [
      token,
      Math.log((state.chunks.length + 1) / ((df.get(token) || 0) + 1)) + 1
    ])
  );

  state.chunks = state.chunks.map((chunk) => ({
    ...chunk,
    vector: vectorize(chunk.text)
  }));
}

function chunkDocument(doc) {
  const lines = doc.body
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
  const chunks = [];
  let buffer = [];
  let tokenBudget = 0;

  lines.forEach((line) => {
    const count = tokenize(line).length;
    if (buffer.length && tokenBudget + count > 54) {
      chunks.push(createChunk(doc, chunks.length, buffer.join("\n")));
      buffer = [];
      tokenBudget = 0;
    }
    buffer.push(line);
    tokenBudget += count;
  });

  if (buffer.length) {
    chunks.push(createChunk(doc, chunks.length, buffer.join("\n")));
  }

  return chunks;
}

function createChunk(doc, index, text) {
  return {
    id: `${doc.id}-${index + 1}`,
    docId: doc.id,
    docTitle: doc.title,
    index: index + 1,
    text
  };
}

function tokenize(text) {
  const normalized = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!normalized) return [];

  const words = normalized.split(" ").filter((token) => token.length > 1);
  const koreanBigrams = [...normalized.replace(/\s/g, "")]
    .map((_, index, chars) => chars.slice(index, index + 2).join(""))
    .filter((token) => token.length === 2 && /[가-힣]/.test(token));

  return [...words, ...koreanBigrams];
}

function unique(items) {
  return [...new Set(items)];
}

function vectorize(text) {
  const tokens = tokenize(text);
  const tf = new Map();
  tokens.forEach((token) => tf.set(token, (tf.get(token) || 0) + 1));

  const vector = new Map();
  tf.forEach((count, token) => {
    const termFrequency = count / Math.max(tokens.length, 1);
    vector.set(token, termFrequency * (state.idf.get(token) || 1));
  });
  return vector;
}

function cosineSimilarity(a, b) {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  a.forEach((value, key) => {
    normA += value * value;
    dot += value * (b.get(key) || 0);
  });
  b.forEach((value) => {
    normB += value * value;
  });

  if (!normA || !normB) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

function retrieve(question, topK = 4) {
  const queryVector = vectorize(question);
  const queryTokens = unique(tokenize(question)).slice(0, 12);
  return state.chunks
    .map((chunk) => ({
      ...chunk,
      score: cosineSimilarity(queryVector, chunk.vector),
      matchedTokens: queryTokens.filter((token) => chunk.vector.has(token)).slice(0, 8)
    }))
    .filter((chunk) => chunk.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

function generateAnswer(question, evidence) {
  const strongEvidence = evidence.filter((item) => item.score >= 0.16);
  if (!strongEvidence.length) {
    return {
      answer:
        "등록된 지식 문서에서 충분한 근거를 찾지 못했습니다. 이 문의는 상담원 확인 대상으로 분류하는 것이 안전합니다.",
      confidence: 0.18,
      needsReview: true
    };
  }

  const sentences = strongEvidence
    .flatMap((item) =>
      item.text
        .split(/(?<=[.!?。]|입니다|합니다|습니다)\s*/g)
        .map((sentence) => sentence.trim())
        .filter((sentence) => sentence.length > 8)
        .map((sentence) => ({ sentence, item }))
    )
    .sort((a, b) => sentenceScore(question, b.sentence) - sentenceScore(question, a.sentence));

  const selected = uniqueBy(
    sentences
      .slice(0, 4)
      .map(({ sentence, item }) => `${sentence} [${item.docTitle} #${item.index}]`),
    (line) => line
  );

  const intro = classifyIntent(question);
  const answer = `${intro} ${selected.join(" ")}`;
  const confidence = Math.min(0.94, 0.35 + strongEvidence[0].score * 1.65);

  return {
    answer,
    confidence,
    needsReview: confidence < 0.55
  };
}

function classifyIntent(question) {
  if (/예약|변경|취소|시간|가능/.test(question)) return "예약 관련 문의로 확인됩니다.";
  if (/가격|얼마|비용|요금|할인/.test(question)) return "가격 및 할인 문의로 확인됩니다.";
  if (/주차|위치|영업|휴무|일요일|토요일/.test(question)) return "매장 운영 문의로 확인됩니다.";
  if (/염색|두피|펌|클리닉|시술/.test(question)) return "시술 상담 문의로 확인됩니다.";
  return "문의 내용과 관련된 근거를 확인했습니다.";
}

function sentenceScore(question, sentence) {
  const q = new Set(tokenize(question));
  return tokenize(sentence).reduce((score, token) => score + (q.has(token) ? 1 : 0), 0);
}

function uniqueBy(items, keyFn) {
  const seen = new Set();
  return items.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function askCurrentQuestion() {
  const question = els["question-input"].value.trim();
  if (!question) return;

  const evidence = retrieve(question);
  const result = generateAnswer(question, evidence);
  const route = classifyRoute(question, evidence, result.confidence);
  const record = {
    id: `qa-${Date.now()}`,
    question,
    answer: result.answer,
    confidence: result.confidence,
    status: route.status,
    route: route.label,
    evidence
  };

  state.chatLog.push({ role: "user", content: question });
  state.chatLog.push({
    role: "assistant",
    content: result.answer,
    confidence: result.confidence
  });
  state.qaLog.unshift(record);

  els["question-input"].value = "";
  renderChat();
  renderEvidence(evidence);
  renderRetrievalDebug(question, evidence, result);
  renderQa();
  renderDashboard();
}

function runRegressionSuite() {
  state.qaLog = activeTenantQuestions().map((question, index) => {
    const evidence = retrieve(question);
    const result = generateAnswer(question, evidence);
    const route = classifyRoute(question, evidence, result.confidence);
    return {
      id: `regression-${index}`,
      question,
      answer: result.answer,
      confidence: result.confidence,
      status: route.status,
      route: route.label,
      evidence
    };
  });
  renderQa();
  renderImprovements();
  renderDashboard();
}

function seedInitialQa() {
  state.qaLog = activeTenantQuestions().slice(0, 4).map((question, index) => {
    const evidence = retrieve(question);
    const result = generateAnswer(question, evidence);
    const route = classifyRoute(question, evidence, result.confidence);
    return {
      id: `seed-${index}`,
      question,
      answer: result.answer,
      confidence: result.confidence,
      status: route.status,
      route: route.label,
      evidence
    };
  });

  state.chatLog = [
    {
      role: "assistant",
      content:
        `${activeTenant().name} 지식 문서가 인덱싱되었습니다. 고객 질문을 입력하면 관련 chunk를 검색하고 근거와 함께 답변합니다.`,
      confidence: 0.91
    }
  ];
}

function renderAll() {
  renderDashboard();
  renderKnowledge();
  renderChat();
  renderEvidence([]);
  renderRetrievalDebug("", [], null);
  renderQa();
  renderImprovements();
  renderSampleQuestions();
  renderTenants();
}

function renderDashboard() {
  els["metric-chunks"].textContent = String(state.chunks.length);
  els["metric-tests"].textContent = String(activeTenantQuestions().length);
  const answered = state.qaLog.filter((item) => item.confidence >= 0.55).length;
  const rate = state.qaLog.length ? Math.round((answered / state.qaLog.length) * 100) : 0;
  els["metric-answer-rate"].textContent = `${rate}%`;
  els["metric-review"].textContent = String(
    state.qaLog.filter((item) => item.status !== "정확").length
  );

  els["top-questions"].innerHTML = activeTenantQuestions()
    .slice(0, 5)
    .map(
      (question, index) => `
        <div class="rank-item">
          <b>${index + 1}</b>
          <span>${escapeHtml(question)}</span>
          <button class="tag-button" data-ask="${escapeHtml(question)}">테스트</button>
        </div>
      `
    )
    .join("");

  els["top-questions"].querySelectorAll("[data-ask]").forEach((button) => {
    button.addEventListener("click", () => {
      switchView("chat", "RAG Chat Test");
      els["question-input"].value = button.dataset.ask;
      askCurrentQuestion();
    });
  });

  renderTenantOverview();
}

function classifyRoute(question, evidence, confidence) {
  if (/내일|오늘|실제|가능한 디자이너|예약 가능한|남은 자리|잔여|재고/.test(question)) {
    return { label: "Tool/API 필요", status: "상담원 연결" };
  }
  if (!evidence.length || confidence < 0.55) {
    return { label: "Low confidence", status: "근거 부족" };
  }
  return { label: "Auto answer", status: "정확" };
}

function renderTenantOverview() {
  els["tenant-overview"].innerHTML = state.tenants
    .map((tenant) => {
      const activeDocs = tenant.docs.filter((doc) => doc.active).length;
      const chunks = tenant.docs.filter((doc) => doc.active).flatMap((doc) => chunkDocument(doc)).length;
      const selected = tenant.id === state.tenantId;
      return `
        <button class="tenant-overview-card ${selected ? "active" : ""}" data-tenant-overview="${tenant.id}">
          <span>${escapeHtml(tenant.type)}</span>
          <strong>${escapeHtml(tenant.name)}</strong>
          <small>${activeDocs}/${tenant.docs.length} docs active · ${chunks} chunks · ${tenant.questions.length} tests</small>
        </button>
      `;
    })
    .join("");

  els["tenant-overview"].querySelectorAll("[data-tenant-overview]").forEach((button) => {
    button.addEventListener("click", () => switchTenant(button.dataset.tenantOverview));
  });
}

function renderKnowledge() {
  els["document-list"].innerHTML = state.docs
    .map((doc) => {
      const count = chunkDocument(doc).length;
      return `
        <article class="document-item">
          <div class="toggle-row">
            <strong>${escapeHtml(doc.title)}</strong>
            <button data-toggle-doc="${doc.id}">${doc.active ? "비활성화" : "활성화"}</button>
          </div>
          <span>${escapeHtml(doc.body.slice(0, 120))}${doc.body.length > 120 ? "..." : ""}</span>
          <div class="document-meta">
            <span>${doc.body.length.toLocaleString()} chars</span>
            <span>${count} chunks</span>
            <span>${doc.active ? "indexed" : "inactive"}</span>
          </div>
        </article>
      `;
    })
    .join("");

  els["document-list"].querySelectorAll("[data-toggle-doc]").forEach((button) => {
    button.addEventListener("click", () => {
      const doc = state.docs.find((item) => item.id === button.dataset.toggleDoc);
      doc.active = !doc.active;
      buildIndex();
      renderAll();
    });
  });

  els["chunk-count-label"].textContent = `${state.chunks.length} chunks indexed`;
  els["doc-health-grid"].innerHTML = state.docs
    .map((doc) => {
      const chunks = chunkDocument(doc);
      const tokenCount = tokenize(doc.body).length;
      const health = doc.active && chunks.length && tokenCount > 20 ? "Ready" : "Needs review";
      return `
        <article class="doc-health-card">
          <span>${escapeHtml(doc.title)}</span>
          <strong>${health}</strong>
          <small>${chunks.length} chunks · ${tokenCount} tokens · ${doc.active ? "indexed" : "inactive"}</small>
        </article>
      `;
    })
    .join("");
  els["chunk-grid"].innerHTML = state.chunks
    .map(
      (chunk) => `
        <article class="chunk-card">
          <strong>${escapeHtml(chunk.docTitle)} #${chunk.index}</strong>
          <p>${escapeHtml(chunk.text)}</p>
        </article>
      `
    )
    .join("");
}

function renderSampleQuestions() {
  els["sample-question"].innerHTML =
    '<option value="">샘플 질문</option>' +
    activeTenantQuestions()
      .map((question) => `<option value="${escapeHtml(question)}">${escapeHtml(question)}</option>`)
      .join("");
}

function renderTenants() {
  const tenant = activeTenant();
  els["active-tenant-name"].textContent = tenant.name;
  els["active-tenant-desc"].textContent = tenant.description;
  els["tenant-list"].innerHTML = state.tenants
    .map(
      (item) => `
        <button class="tenant-button ${item.id === state.tenantId ? "active" : ""}" data-tenant-id="${item.id}">
          <span>${escapeHtml(item.type)}</span>
          <strong>${escapeHtml(item.name)}</strong>
          <small>${item.docs.length} docs · ${item.questions.length} scenarios</small>
        </button>
      `
    )
    .join("");

  els["tenant-list"].querySelectorAll("[data-tenant-id]").forEach((button) => {
    button.addEventListener("click", () => switchTenant(button.dataset.tenantId));
  });
}

function renderChat() {
  els["chat-window"].innerHTML = state.chatLog
    .map(
      (message) => `
        <div class="message ${message.role}">
          <p>${escapeHtml(message.content)}</p>
          ${
            message.role === "assistant"
              ? `<span class="message-meta">confidence ${Math.round((message.confidence || 0) * 100)}%</span>`
              : ""
          }
        </div>
      `
    )
    .join("");
  els["chat-window"].scrollTop = els["chat-window"].scrollHeight;
}

function renderEvidence(evidence) {
  if (!evidence.length) {
    els["evidence-list"].innerHTML = `
      <article class="evidence-card">
        <strong>No query selected</strong>
        <p>질문 실행 후 Top-K 검색 결과가 표시됩니다.</p>
      </article>
    `;
    return;
  }

  els["evidence-list"].innerHTML = evidence
    .map(
      (item) => `
        <article class="evidence-card">
          <strong>${escapeHtml(item.docTitle)} #${item.index}</strong>
          <div class="score-bar"><span style="width: ${Math.round(item.score * 100)}%"></span></div>
          <small>similarity ${item.score.toFixed(3)}</small>
          <p>${escapeHtml(item.text)}</p>
        </article>
      `
    )
    .join("");
}

function renderRetrievalDebug(question, evidence, result) {
  if (!question) {
    els["retrieval-debug"].innerHTML = `
      <div class="debug-card">
        <span>Query vector</span>
        <strong>대기 중</strong>
        <small>질문을 입력하면 query tokens, Top-K, routing decision이 표시됩니다.</small>
      </div>
    `;
    return;
  }

  const queryTokens = unique(tokenize(question)).slice(0, 10);
  const topScore = evidence[0]?.score || 0;
  const route = classifyRoute(question, evidence, result?.confidence || 0);
  els["retrieval-debug"].innerHTML = `
    <div class="debug-grid">
      <div class="debug-card">
        <span>Query tokens</span>
        <strong>${queryTokens.length}</strong>
        <small>${queryTokens.map(escapeHtml).join(", ") || "none"}</small>
      </div>
      <div class="debug-card">
        <span>Top-K</span>
        <strong>${evidence.length}</strong>
        <small>best similarity ${topScore.toFixed(3)}</small>
      </div>
      <div class="debug-card">
        <span>Route</span>
        <strong>${escapeHtml(route.label)}</strong>
        <small>${escapeHtml(route.status)}</small>
      </div>
    </div>
  `;
}

function renderQa() {
  els["qa-table"].innerHTML = state.qaLog
    .map(
      (item) => `
        <article class="qa-row">
          <div>
            <span class="confidence ${item.confidence < 0.55 ? "low" : ""}">
              ${Math.round(item.confidence * 100)}%
            </span>
            <p><strong>Q.</strong> ${escapeHtml(item.question)}</p>
          </div>
          <div>
            <strong>AI Answer</strong>
            <p>${escapeHtml(item.answer)}</p>
          </div>
          <div class="tag-group" data-qa-id="${item.id}">
            ${qaLabels
              .map(
                (label) => `
                  <button class="tag-button ${item.status === label ? "active" : ""}" data-label="${label}">
                    ${label}
                  </button>
                `
              )
              .join("")}
          </div>
        </article>
      `
    )
    .join("");

  els["qa-table"].querySelectorAll("[data-qa-id]").forEach((group) => {
    group.querySelectorAll("[data-label]").forEach((button) => {
      button.addEventListener("click", () => {
        const record = state.qaLog.find((item) => item.id === group.dataset.qaId);
        record.status = button.dataset.label;
        record.route = button.dataset.label === "정확" ? "Auto answer" : "Review required";
        renderQa();
        renderImprovements();
        renderDashboard();
      });
    });
  });
}

function renderImprovements() {
  const candidates = state.qaLog.filter((item) => item.status !== "정확").slice(0, 5);
  if (!candidates.length) {
    els["improvement-list"].innerHTML = `
      <article class="improvement-card">
        <strong>현재 개선 후보 없음</strong>
        <span>회귀 테스트나 직접 질문으로 근거 부족 케이스를 만들면 이곳에 표시됩니다.</span>
      </article>
    `;
    return;
  }

  els["improvement-list"].innerHTML = candidates
    .map(
      (item) => `
        <article class="improvement-card">
          <strong>${escapeHtml(item.question)}</strong>
          <span>${escapeHtml(item.status)} · ${escapeHtml(item.route || "Review required")}</span>
          <small>추천 액션: FAQ 보강, 캘린더/재고 API 연동, 또는 상담원 연결 정책 추가</small>
        </article>
      `
    )
    .join("");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
