"use strict";

const iconPaths = {
  home: '<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-6h6v6"/>',
  book: '<path d="M12 5v15M3 5c4-1 6-1 9 1 3-2 5-2 9-1v14c-4-1-6-1-9 1-3-2-5-2-9-1z"/>',
  review: '<path d="M3 7h6V1M3 7a9 9 0 1 1 0 10"/>',
  mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-3 0h6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H5m6-6-6 6 6 6"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  external: '<path d="M13 4h7v7m0-7-9 9m6 1v6H4V7h6"/>',
  check: '<path d="m5 12 4 4L19 6"/>'
};
const icon = (name, extra = "") => `<svg class="icon ${extra}" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name]}</svg>`;
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const byId = new Map(keywords.map((item) => [item.id, item]));
const fieldById = new Map(fields.map((field) => [field.id, field]));
const scenarioByField = new Map(scenarios.map((scenario) => [scenario.field, scenario]));
const priorities = { 3: ["core", "매우 높음"], 2: ["high", "높음"], 1: ["normal", "보통"] };
const pages = [["home", "홈", "home"], ["keywords", "키워드", "book"], ["review", "복습", "review"], ["practice", "PT 연습", "mic"]];
const aliases = {
  rag: "검색 증강 생성 검색증강생성 retrieval augmented generation 파인튜닝",
  llm: "대규모 언어 모델 large language model",
  slm: "소형 언어 모델 small language model",
  mcp: "model context protocol 모델 컨텍스트 프로토콜",
  "zero-trust": "zero trust 제로트러스트",
  autonomous: "od d odd 운행설계영역 self driving",
  "on-device": "로컬 추론 npu 온디바이스",
  etl: "elt extract transform load",
  "lake-warehouse": "data lake data warehouse 레이크하우스",
  cbdc: "중앙은행 디지털화폐 중앙은행 디지털 화폐",
  slam: "동시적 위치 추정 및 지도 작성 라이다",
  "agv-amr": "자율이동로봇 무인운반차 autonomous mobile robot",
  twin: "디지털트윈 digital twin",
  ar: "증강현실", vr: "가상현실", mr: "혼합현실", xr: "확장현실"
};
const main = document.querySelector("#main");
const navigation = document.querySelector("#navigation");
const notice = document.querySelector("#notice");
const storageKey = "ssafy-pt-study:v1";
let storageAvailable = true;
let noticeTimeout;
let state = loadState();
let timerInterval;
const timers = new Map();

function loadState() {
  const empty = { progress: {}, practice: {}, last: "", lastScenario: "" };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return {
      progress: saved?.progress ?? empty.progress,
      practice: saved?.practice ?? empty.practice,
      last: byId.has(saved?.last) ? saved.last : "",
      lastScenario: scenarioByField.has(saved?.lastScenario) ? saved.lastScenario : ""
    };
  } catch {
    return empty;
  }
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  return storageAvailable;
}

function announce(message) {
  clearTimeout(noticeTimeout);
  notice.textContent = message;
  noticeTimeout = setTimeout(() => { notice.textContent = ""; }, 2900);
}

function statusOf(id) {
  return state.progress[id] ?? "";
}

function priorityPill(item) {
  const [style, label] = priorities[item.priority];
  return `<span class="pill ${style}">${label}</span>`;
}

function statusPill(item) {
  if (statusOf(item.id) === "review") return '<span class="pill review">복습 필요</span>';
  if (statusOf(item.id) === "done") return '<span class="pill done">설명 완료</span>';
  return priorityPill(item);
}

function keywordRow(item) {
  return `<li><a class="row" href="#keyword/${item.id}">
    <span><strong>${escape(item.title)}</strong><span class="caption">${escape(fieldById.get(item.field).title)}</span></span>
    <span class="row-end">${statusPill(item)}${icon("chevron")}</span>
  </a></li>`;
}

function keywordList(items) {
  return `<ul class="list">${items.map(keywordRow).join("")}</ul>`;
}

function topicLinks(ids) {
  return `<div class="actions">${ids.map((id) => `<a class="button secondary" href="#keyword/${id}">${escape(byId.get(id).title)}</a>`).join("")}</div>`;
}

function panel(title, body, className = "") {
  return `<section class="panel ${className}"><h2>${title}</h2>${body}</section>`;
}

function disclosure(title, content, className = "") {
  return `<details class="accordion ${className}"><summary>${title}${icon("down", "disclosure")}</summary><div>${content}</div></details>`;
}

function compareDisclosure(comparison, currentId = "") {
  const sides = comparison.sides.map(([title, text]) => `<div><h3>${escape(title)}</h3><p>${escape(text)}</p></div>`).join("");
  return disclosure(escape(comparison.title), `<p class="caption">비교 기준 · ${escape(comparison.criterion)}</p>
    <div class="compare-grid">${sides}</div>${topicLinks(comparison.ids.filter((id) => id !== currentId))}`);
}

function pageHead(label, title, description) {
  return `<header class="page-head"><p class="eyebrow">${label}</p><h1>${title}</h1><p class="muted">${description}</p></header>`;
}

function suggestedKeywords() {
  const first = ["rag", "agv-amr", "etl"].map((id) => byId.get(id));
  const unseen = first.concat(keywords).filter((item) => !statusOf(item.id));
  unseen.sort((a, b) => b.priority - a.priority);
  const review = keywords.filter((item) => statusOf(item.id) === "review");
  const suggestions = [...new Set([...review, ...unseen])];
  return suggestions.slice(0, 3);
}

function renderHome() {
  const done = keywords.filter((item) => statusOf(item.id) === "done").length;
  const queued = keywords.filter((item) => statusOf(item.id) === "review").length;
  const recommended = suggestedKeywords();
  const scenario = scenarioByField.get(state.lastScenario || recommended[0]?.field) ?? scenarios[0];
  const last = byId.get(state.last);
  const continueLink = last ? `#keyword/${last.id}` : "#keyword/rag";
  const continueText = last ? `${escape(last.title)} 이어서 보기` : "RAG부터 공부하기";

  main.innerHTML = `
    <section class="hero" aria-labelledby="home-title">
      <div><p class="eyebrow">SSAFY 17기 · PT 면접 준비</p>
      <h1 id="home-title">IT 키워드에서<span>PT 발표까지</span></h1>
      <p class="hero-copy">${fields.length}개 분야 · ${keywords.length}개 키워드 · ${scenarios.length}개 발표 문제</p>
      <a class="button white" href="${continueLink}">${continueText}${icon("arrow")}</a></div>
      <div class="hero-flow">
        <div>${icon("book")}<strong>개념 읽기</strong><span>원리와 적용 사례</span></div>
        <div>${icon("review")}<strong>말해 보기</strong><span>30초 개념 설명</span></div>
        <div>${icon("mic")}<strong>발표하기</strong><span>상황형 문제와 꼬리질문</span></div>
      </div>
    </section>
    <section class="section" aria-labelledby="today-title">
      <div class="section-head"><h2 id="today-title">오늘의 연습</h2><a class="text-link" href="#keywords">전체 키워드 ${icon("arrow")}</a></div>
      <div class="dashboard-grid">
        ${panel("추천 키워드", recommended.length ? keywordList(recommended) : '<p class="muted">모든 키워드를 설명 완료로 표시했습니다.</p>')}
        <div class="stack">
          ${panel("나의 학습 기록", `<div class="progress-line"><span>설명 완료</span><strong>${done} / ${keywords.length}</strong></div>
            <progress max="${keywords.length}" value="${done}" aria-label="설명 완료한 키워드"></progress>
            <a class="text-link" href="#review">복습 필요 ${queued}개 ${icon("arrow")}</a>`)}
          ${panel("오늘의 PT 문제", `<p>${escape(scenario.title)}</p><a class="text-link" href="#practice/${scenario.field}">문제 풀기 ${icon("arrow")}</a>`, "practice-callout")}
        </div>
      </div>
    </section>
    <section class="section" aria-labelledby="fields-title">
      <div class="section-head"><h2 id="fields-title">분야별 학습</h2></div>
      <div class="field-grid">${fields.map((field) => {
        const total = keywords.filter((item) => item.field === field.id).length;
        return `<a class="panel field-tile" href="#keywords/${field.id}"><span class="icon-wrap">${icon("grid")}</span>
          <span><strong>${escape(field.title)}</strong><span class="caption"> · ${total}개</span></span></a>`;
      }).join("")}</div>
    </section>`;
}

function normalize(value) {
  return value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
}

function renderKeywords(selectedField, view) {
  const current = fieldById.get(selectedField);
  main.innerHTML = `<div class="narrow">
    ${pageHead("키워드", current ? escape(current.title) : "키워드 탐색",
      current ? escape(current.description) : "분야를 펼치거나 용어를 검색해 학습 카드를 열어 보세요.")}
    <div class="tabs">
      <a class="button ${view !== "compare" ? "active" : "secondary"}" href="#keywords${current ? "/" + current.id : ""}" ${view !== "compare" ? 'aria-current="page"' : ""}>분야별 키워드</a>
      <a class="button ${view === "compare" ? "active" : "secondary"}" href="#compare" ${view === "compare" ? 'aria-current="page"' : ""}>기술 비교</a>
    </div>
    ${view === "compare" ? `<div class="stack">${comparisons.map((comparison) => compareDisclosure(comparison)).join("")}</div>` : `
    <div class="controls">
      <label class="control" for="search">키워드 검색<input type="search" id="search" placeholder="예: RAG, 증강현실"></label>
      <label class="control" for="priority">우선순위<select id="priority"><option value="">모든 우선순위</option><option value="3">매우 높음</option><option value="2">높음</option><option value="1">보통</option></select></label>
    </div>
    <p class="caption result-count" id="results-count" role="status"></p>
    <div class="stack" id="keyword-results"></div>`}
  </div>`;

  if (view === "compare") return;
  const input = main.querySelector("#search");
  const priority = main.querySelector("#priority");
  const result = main.querySelector("#keyword-results");
  const count = main.querySelector("#results-count");

  function updateList() {
    const query = input.value.trim();
    const tokens = query.split(/\s+/).map(normalize).filter(Boolean);
    const active = tokens.length > 0 || Boolean(priority.value);
    const matched = keywords.filter((item) => {
      const haystack = normalize(`${item.title} ${fieldById.get(item.field).title} ${aliases[item.id] ?? ""}`);
      return tokens.every((token) => haystack.includes(token)) && (!priority.value || item.priority === Number(priority.value));
    });
    count.textContent = `${matched.length}개 키워드`;
    result.innerHTML = fields.map((field) => {
      const items = matched.filter((item) => item.field === field.id);
      if (!items.length) return "";
      const open = field.id === selectedField || active;
      return `<details class="category" ${open ? "open" : ""}>
        <summary><span>${escape(field.title)} <span class="caption">· ${items.length}개</span></span>${icon("down", "disclosure")}</summary>
        <p class="caption" style="margin:0 16px 5px">${escape(field.description)}</p>${keywordList(items)}
      </details>`;
    }).join("") || '<p class="panel muted">조건에 맞는 키워드가 없습니다.</p>';
  }

  input.addEventListener("input", updateList);
  priority.addEventListener("change", updateList);
  updateList();
}

function renderKeyword(item) {
  state.last = item.id;
  saveState();
  const field = fieldById.get(item.field);
  const next = keywords[keywords.indexOf(item) + 1];
  const previous = keywords[keywords.indexOf(item) - 1];
  const linkedComparisons = comparisons.filter((comparison) => comparison.ids.includes(item.id));
  const scenario = scenarios.find((entry) => entry.topicIds.includes(item.id) && entry.field === item.field)
    ?? scenarioByField.get(item.field);
  const related = [...new Set([
    ...linkedComparisons.flatMap((comparison) => comparison.ids),
    ...scenario.topicIds,
    ...keywords.filter((entry) => entry.field === item.field && entry.priority === 3).map((entry) => entry.id)
  ])].filter((id) => id !== item.id).slice(0, 4);
  const steps = item.mechanism.map((step, index) => `<li><span>${index + 1}단계</span>${escape(step)}</li>`).join("");
  const sourceItems = item.links.map((id) => {
    const source = resources[id];
    return `<li><a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">${escape(source.title)}${icon("external")}</a>
      <p class="caption">${escape(source.use)}</p></li>`;
  }).join("");

  main.innerHTML = `<article class="narrow stack">
    <header class="card-head">
      <div class="crumb"><a class="text-link" href="#keywords/${field.id}">${icon("back")}${escape(field.title)}</a></div>
      <h1>${escape(item.title)}</h1>${priorityPill(item)}
    </header>
    <details class="accordion" id="explanation" open>
      <summary>개념과 동작 원리${icon("down", "disclosure")}</summary>
      <div class="stack"><p class="lede">${escape(item.definition)}</p><p>${escape(item.benefit)}</p>
        <div><h3>동작 흐름</h3><ol class="flow">${steps}</ol></div>
      </div>
    </details>
    <div class="card-grid">
      ${panel("활용 사례", `<p>${escape(item.example)}</p>`)}
      ${panel("한계와 대응", `<p>${escape(item.limitation)}</p><p style="margin-top:7px"><strong>대응</strong> · ${escape(item.response)}</p>`)}
    </div>
    ${panel("30초 설명 연습", `
      <p class="muted">자료를 가리고 내 말로 답한 뒤 핵심 답변과 비교하세요.</p>
      <div class="actions" id="recall-start"><button class="button primary" id="hide-explanation">설명 가리고 연습하기</button></div>
      <div id="recall-area" hidden>
        <p style="margin-top:11px" id="recall-question" tabindex="-1"><strong>${escape(item.question)}</strong></p>
        <div class="actions">
          <button class="button secondary" id="recall-timer">30초 시작</button>
          <span class="caption" id="recall-time" aria-label="설명 연습 남은 시간"></span>
        </div>
        <div style="margin-top:10px" id="answer-disclosure">${disclosure("핵심 답변 보기", `<p>${escape(item.answer)}</p>`)}</div>
      </div>`, "recall")}
    ${panel("학습 상태", `<div class="actions">
      <button type="button" class="button secondary" data-status="review">복습 필요</button>
      <button type="button" class="button secondary" data-status="done">설명 완료</button>
      <button type="button" class="button secondary" data-status="">상태 초기화</button>
    </div>`)}
    ${linkedComparisons.map((comparison) => compareDisclosure(comparison, item.id)).join("")}
    ${disclosure("학습 자료 2개", `<ul class="source-list">${sourceItems}</ul>`)}
    ${related.length ? panel("연결해서 공부하기", topicLinks(related)) : ""}
    ${panel("상황형 발표에 적용", `<p>${escape(scenario.title)}</p><a class="text-link" href="#practice/${scenario.field}">PT 연습 열기 ${icon("arrow")}</a>`, "practice-callout")}
    <div class="section-head">
      ${previous ? `<a class="text-link" href="#keyword/${previous.id}">${icon("back")}이전 키워드</a>` : "<span></span>"}
      ${next ? `<a class="text-link" href="#keyword/${next.id}">다음 키워드${icon("arrow")}</a>` : ""}
    </div>
  </article>`;

  const startRecall = main.querySelector("#hide-explanation");
  const recallArea = main.querySelector("#recall-area");
  const recallButton = main.querySelector("#recall-timer");
  const recallTime = main.querySelector("#recall-time");
  let recallEnd = 0;
  startRecall.addEventListener("click", () => {
    main.querySelector("#explanation").open = false;
    main.querySelector(".card-grid").hidden = true;
    startRecall.parentElement.hidden = true;
    recallArea.hidden = false;
    const question = main.querySelector("#recall-question");
    question.focus({ preventScroll: true });
    question.scrollIntoView({ block: "nearest" });
  });

  recallButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    recallEnd = Date.now() + 30000;
    recallButton.textContent = "다시 시작";
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((recallEnd - Date.now()) / 1000));
      recallTime.textContent = seconds ? `남은 시간 ${seconds}초` : "30초가 지났습니다.";
      if (!seconds) {
        clearInterval(timerInterval);
        announce("핵심 답변을 열어 비교해 보세요.");
      }
    };
    tick();
    timerInterval = setInterval(tick, 200);
  });

  const buttons = [...main.querySelectorAll("[data-status]")];
  function updateStatus() {
    for (const button of buttons) {
      const selected = Boolean(button.dataset.status) && button.dataset.status === statusOf(item.id);
      button.setAttribute("aria-pressed", String(selected));
      button.classList.toggle("selected", selected);
      if (!button.dataset.status) button.hidden = !statusOf(item.id);
    }
  }
  for (const button of buttons) {
    button.addEventListener("click", () => {
      if (button.dataset.status) state.progress[item.id] = button.dataset.status;
      else delete state.progress[item.id];
      const saved = saveState();
      updateStatus();
      if (button.hidden) buttons[0].focus();
      announce(saved ? "학습 상태를 저장했습니다." : "이 브라우저에서 학습 상태를 저장할 수 없습니다.");
    });
  }
  updateStatus();
}

function renderReview() {
  main.innerHTML = `<div class="narrow">
    ${pageHead("학습 기록", "복습", "복습이 필요한 키워드를 열고, 설명을 가린 채 다시 답해 보세요.")}
    <div class="stack">${[
      ["review", "복습 필요", "키워드 카드에서 복습 필요를 누르면 여기에 모입니다."],
      ["done", "설명 완료", "키워드를 말로 설명해 본 뒤 설명 완료를 눌러 기록하세요."]
    ].map(([type, title, empty]) => {
      const items = keywords.filter((item) => statusOf(item.id) === type);
      return panel(`${title} <span class="caption">${items.length}개</span>`, items.length ? keywordList(items) : `<p class="muted">${empty}</p>`);
    }).join("")}</div>
    <a class="text-link" href="#keywords">키워드 탐색 ${icon("arrow")}</a>
  </div>`;
}

const checklist = [
  ["problem", "문제와 영향을 받는 사람을 설명했다."],
  ["approach", "기술을 선택한 이유와 동작 흐름을 설명했다."],
  ["metric", "기대 효과를 측정할 지표를 제시했다."],
  ["limits", "한계나 부작용과 대응책을 설명했다."]
];

function renderPractice(fieldId) {
  const scenario = scenarioByField.get(fieldId || state.lastScenario) ?? scenarios[0];
  const field = fieldById.get(scenario.field);
  const record = state.practice[scenario.field] ?? { notes: {}, checks: {} };
  const notes = [
    ["problem", "문제 정의", "누가 어떤 어려움을 겪고 있나요?"],
    ["approach", "해결책", "어떤 기술을 어떤 과정으로 적용하나요?"],
    ["metric", "기대 효과", "효과를 무슨 지표로 확인하나요?"],
    ["limits", "한계와 대응", "무엇이 실패할 수 있고 어떻게 대응하나요?"]
  ];
  const options = scenarios.map((entry) => `<option value="${entry.field}" ${entry.field === scenario.field ? "selected" : ""}>${escape(fieldById.get(entry.field).title)} · ${escape(entry.title)}</option>`).join("");
  main.innerHTML = `<div class="narrow stack">
    ${pageHead("상황형 문제", "PT 연습", "문제를 읽고 발표 구조를 메모한 뒤, 타이머를 켜고 말해 보세요.")}
    <label class="control" for="scenario-select">연습 문제 선택<select id="scenario-select">${options}</select></label>
    ${panel(escape(scenario.title), `<p>${escape(scenario.brief)}</p>`, "scenario")}
    ${panel("발표 메모", `<p class="caption" id="notes-info">입력한 내용은 이 브라우저에 저장됩니다.</p>
      <div class="card-grid" style="margin-top:10px">${notes.map(([id, label, placeholder]) => `
        <label class="control">${label}<textarea aria-describedby="notes-info" data-note="${id}" maxlength="3000" placeholder="${escape(placeholder)}">${escape(record.notes[id] ?? "")}</textarea></label>
      `).join("")}</div>`)}
    ${panel("연습 타이머", `
      <p class="caption">준비 3분과 발표 2분을 기본값으로 설정했습니다.</p>
      <div class="actions" aria-label="타이머 시간">
        <button class="button secondary" data-duration="180">준비 3분</button>
        <button class="button secondary" data-duration="120">발표 2분</button>
        <button class="button secondary" data-duration="60">발표 1분</button>
      </div>
      <p class="timer-label" id="timer-stage"></p><output class="timer-output" id="timer-display" aria-label="타이머 남은 시간" aria-live="off"></output>
      <div class="actions">
        <button class="button primary" id="timer-toggle">시작</button>
        <button class="button secondary" id="timer-reset">초기화</button>
      </div>`, "timer-panel")}
    ${panel("발표 후 점검", `<p>${escape(scenario.check)}</p>
      <div class="checks">${checklist.map(([id, label]) => `<label><input type="checkbox" data-check="${id}" ${record.checks[id] ? "checked" : ""}>${label}</label>`).join("")}</div>`)}
    ${disclosure("발표 예시 보기", `<p>${escape(scenario.example)}</p>`)}
    <div class="stack"><h2>꼬리질문</h2>${scenario.followups.map((followup) =>
      disclosure(escape(followup.question), `<p>${escape(followup.answer)}</p>`)
    ).join("")}</div>
    ${panel("이 문제의 학습 카드", topicLinks(scenario.topicIds))}
    <a href="#practice/${scenarios[(scenarios.indexOf(scenario) + 1) % scenarios.length].field}" class="text-link">다음 문제 ${icon("arrow")}</a>
  </div>`;

  state.lastScenario = field.id;
  saveState();
  main.querySelector("#scenario-select").addEventListener("change", (event) => {
    location.hash = `practice/${event.target.value}`;
  });
  for (const input of main.querySelectorAll("[data-note], [data-check]")) {
    input.addEventListener(input.type === "checkbox" ? "change" : "input", () => {
      state.practice[field.id] = record;
      if (input.dataset.note) record.notes[input.dataset.note] = input.value;
      else record.checks[input.dataset.check] = input.checked;
      const saved = saveState();
      main.querySelector("#notes-info").textContent = saved
        ? "입력한 내용은 이 브라우저에 저장됩니다."
        : "이 브라우저에 기록을 저장할 수 없습니다.";
    });
  }
  if (!storageAvailable) main.querySelector("#notes-info").textContent = "이 브라우저에 기록을 저장할 수 없습니다.";
  connectTimer(field.id);
}

function connectTimer(fieldId) {
  if (!timers.has(fieldId)) timers.set(fieldId, { duration: 180, remaining: 180, end: 0 });
  const timer = timers.get(fieldId);
  const display = main.querySelector("#timer-display");
  const stage = main.querySelector("#timer-stage");
  const toggle = main.querySelector("#timer-toggle");
  const durations = [...main.querySelectorAll("[data-duration]")];

  function paint(clockTick = false) {
    if (timer.end) {
      timer.remaining = Math.max(0, Math.ceil((timer.end - Date.now()) / 1000));
      if (!timer.remaining) {
        timer.end = 0;
        if (clockTick) announce("연습 시간이 끝났습니다.");
      }
    }
    const minutes = Math.floor(timer.remaining / 60);
    const seconds = String(timer.remaining % 60).padStart(2, "0");
    display.textContent = `${String(minutes).padStart(2, "0")}:${seconds}`;
    stage.textContent = `${timer.duration === 180 ? "준비" : "발표"} · ${timer.duration / 60}분${timer.remaining === 0 ? " · 완료" : ""}`;
    toggle.textContent = timer.end ? "일시정지" : timer.remaining === timer.duration ? "시작" : timer.remaining ? "이어서" : "다시 시작";
    for (const button of durations) {
      const active = Number(button.dataset.duration) === timer.duration;
      button.setAttribute("aria-pressed", String(active));
      button.classList.toggle("selected", active);
    }
  }

  toggle.addEventListener("click", () => {
    paint();
    if (timer.end) timer.end = 0;
    else {
      if (!timer.remaining) timer.remaining = timer.duration;
      timer.end = Date.now() + timer.remaining * 1000;
    }
    paint();
  });
  for (const button of durations) {
    button.addEventListener("click", () => {
      timer.duration = Number(button.dataset.duration);
      timer.remaining = timer.duration;
      timer.end = 0;
      paint();
    });
  }
  main.querySelector("#timer-reset").addEventListener("click", () => {
    timer.remaining = timer.duration;
    timer.end = 0;
    paint();
  });
  paint();
  timerInterval = setInterval(() => paint(true), 200);
}

function render(focus = false) {
  clearInterval(timerInterval);
  const [route, id] = location.hash.slice(1).split("/");
  const current = route === "keyword" || route === "compare" ? "keywords" : route || "home";
  navigation.innerHTML = pages.map(([url, label, image]) => `<a href="#${url}" ${current === url ? 'aria-current="page"' : ""}>${icon(image)}${label}</a>`).join("");

  let title = "SSAFY PT 학습 노트";
  if (route === "keyword" && byId.has(id)) {
    const item = byId.get(id);
    renderKeyword(item);
    title = `${item.title} · ${title}`;
  } else if (current === "keywords") {
    renderKeywords(id, route);
    title = `키워드 · ${title}`;
  } else if (current === "practice") {
    renderPractice(id);
    title = `PT 연습 · ${title}`;
  } else if (current === "review") {
    renderReview();
    title = `복습 · ${title}`;
  } else {
    renderHome();
  }
  document.title = title;
  if (focus) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
}

document.querySelector(".skip").addEventListener("click", (event) => {
  event.preventDefault();
  main.focus();
});
window.addEventListener("hashchange", () => render(true));
render();
