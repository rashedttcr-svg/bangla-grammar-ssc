// ডাইনামিক এসএসসি মক টেস্ট / কুইজ ইঞ্জিন
document.addEventListener("DOMContentLoaded", () => {
  const setupEl = document.getElementById("quiz-setup");
  const playEl = document.getElementById("quiz-play");
  const resultEl = document.getElementById("quiz-result");
  const scopeSelect = document.getElementById("quiz-scope");
  const sourceSelect = document.getElementById("quiz-source");
  const countSelect = document.getElementById("quiz-count");
  const timerSelect = document.getElementById("quiz-timer");
  const startBtn = document.getElementById("quiz-start-btn");

  if (!setupEl) return;

  // Populate scope dropdown with units + all 43 chapters
  (window.GRAMMAR_UNITS || []).forEach(u => {
    const opt = document.createElement("option");
    opt.value = `unit:${u.id}`;
    opt.textContent = `বিভাগ ${u.bnNum}: ${u.title}`;
    scopeSelect.appendChild(opt);
  });
  const sep = document.createElement("option");
  sep.disabled = true;
  sep.textContent = "──────── পরিচ্ছেদ অনুযায়ী ────────";
  scopeSelect.appendChild(sep);
  (window.GRAMMAR_CHAPTERS || []).forEach(c => {
    const opt = document.createElement("option");
    opt.value = `ch:${c.id}`;
    opt.textContent = `পরিচ্ছেদ ${c.bnNum}: ${c.title}`;
    scopeSelect.appendChild(opt);
  });

  // Pre-select chapter if ?chapter=X in URL
  const params = new URLSearchParams(window.location.search);
  const preCh = params.get("chapter");
  if (preCh) scopeSelect.value = `ch:${preCh}`;

  let activeQs = [];
  let userPicks = {};
  let timerId = null;
  let secondsLeft = 0;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${APP.toBn(String(m).padStart(2, "0"))}:${APP.toBn(String(s).padStart(2, "0"))}`;
  }

  function finishQuiz() {
    clearInterval(timerId);
    playEl.style.display = "none";
    resultEl.style.display = "block";

    let correct = 0;
    let answered = 0;
    activeQs.forEach(q => {
      if (userPicks[q.id] !== undefined) {
        answered++;
        if (userPicks[q.id] === q.ans) correct++;
      }
    });
    const pct = activeQs.length ? Math.round((correct / activeQs.length) * 100) : 0;
    let grade = "আরো অনুশীলন করুন";
    if (pct >= 80) grade = "অসাধারণ! এ+ প্রস্তুতি";
    else if (pct >= 60) grade = "ভালো প্রস্তুতি, চালিয়ে যান";
    else if (pct >= 40) grade = "মোটামুটি, ব্যাখ্যাগুলো পড়ুন";

    document.getElementById("res-score").textContent = `${APP.toBn(correct)}/${APP.toBn(activeQs.length)}`;
    document.getElementById("res-grade").textContent = grade;
    document.getElementById("res-detail").textContent =
      `উত্তর দিয়েছেন: ${APP.toBn(answered)}টি • সঠিক: ${APP.toBn(correct)}টি • ভুল: ${APP.toBn(answered - correct)}টি • শতাংশ: ${APP.toBn(pct)}%`;

    const reviewWrap = document.getElementById("res-review");
    reviewWrap.innerHTML = "";
    activeQs.forEach((q, idx) => {
      const card = document.createElement("article");
      card.className = "question-card";
      const pick = userPicks[q.id];
      const statusText = pick === undefined ? "উত্তর দেননি" : pick === q.ans ? "সঠিক হয়েছে ✅" : "ভুল হয়েছে ❌";
      card.innerHTML = `
        <div class="question-head">
          <div class="question-meta">
            <span class="q-num">${APP.toBn(idx + 1)}</span>
            <span class="pill ${APP.pillClass(q.source)}">${APP.escapeHtml(q.tag || "")}</span>
            <span class="pill pill-primary">${statusText}</span>
          </div>
        </div>
        <h3 class="question-text">${APP.escapeHtml(q.q)}</h3>
        <p style="margin:0 0 6px;font-size:0.93rem;">
          ${pick !== undefined ? `<strong>আপনার উত্তর:</strong> ${APP.OPT_LETTERS[pick]}. ${APP.escapeHtml(q.opts[pick])} &nbsp;|&nbsp; ` : ""}
          <strong style="color:var(--correct-text);">সঠিক উত্তর:</strong> ${APP.OPT_LETTERS[q.ans]}. ${APP.escapeHtml(q.opts[q.ans])}
        </p>
        <div class="explanation-box show" style="margin-top:8px;">
          <p><strong>ব্যাখ্যা:</strong> ${APP.escapeHtml(q.exp)}</p>
        </div>
      `;
      reviewWrap.appendChild(card);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  startBtn.addEventListener("click", () => {
    const scope = scopeSelect.value;
    const src = sourceSelect.value;
    const wantedCount = Number(countSelect.value);
    const mins = Number(timerSelect.value);

    let pool = (window.QUESTIONS_DB || []).slice();
    if (scope.startsWith("unit:")) {
      const uId = Number(scope.split(":")[1]);
      const u = window.GRAMMAR_UNITS.find(x => x.id === uId);
      pool = pool.filter(q => u && u.chapters.includes(q.chapter));
    } else if (scope.startsWith("ch:")) {
      const cId = Number(scope.split(":")[1]);
      pool = pool.filter(q => q.chapter === cId);
    }
    if (src !== "all") {
      pool = pool.filter(q => q.source === src);
    }

    if (!pool.length) {
      APP.showToast("এই নির্বাচনের জন্য কোনো প্রশ্ন পাওয়া যায়নি! উৎস পরিবর্তন করুন।");
      return;
    }

    activeQs = shuffle(pool).slice(0, Math.min(wantedCount, pool.length));
    userPicks = {};

    setupEl.style.display = "none";
    resultEl.style.display = "none";
    playEl.style.display = "block";

    const listEl = document.getElementById("quiz-questions");
    listEl.innerHTML = "";
    const statusEl = document.getElementById("quiz-progress-hud");
    const timerEl = document.getElementById("quiz-timer-hud");

    const updateHud = () => {
      const done = Object.keys(userPicks).length;
      statusEl.textContent = `উত্তর দিয়েছেন: ${APP.toBn(done)} / ${APP.toBn(activeQs.length)}টি`;
    };
    updateHud();

    activeQs.forEach((q, idx) => {
      const card = document.createElement("article");
      card.className = "question-card";
      card.innerHTML = `
        <div class="question-head">
          <div class="question-meta">
            <span class="q-num">${APP.toBn(idx + 1)}</span>
            <span class="pill ${APP.pillClass(q.source)}">${APP.escapeHtml(q.tag || "")}</span>
          </div>
        </div>
        <h3 class="question-text">${APP.escapeHtml(q.q)}</h3>
        <div class="options-grid"></div>
      `;
      const grid = card.querySelector(".options-grid");
      const btns = q.opts.map((optText, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "option-btn";
        b.innerHTML = `<span class="option-letter">${APP.OPT_LETTERS[i]}</span><span>${APP.escapeHtml(optText)}</span>`;
        b.addEventListener("click", () => {
          userPicks[q.id] = i;
          btns.forEach(x => x.style.borderColor = "");
          btns.forEach(x => x.style.background = "");
          b.style.borderColor = "var(--primary)";
          b.style.background = "var(--primary-light)";
          updateHud();
        });
        grid.appendChild(b);
        return b;
      });
      listEl.appendChild(card);
    });

    clearInterval(timerId);
    if (mins > 0) {
      secondsLeft = mins * 60;
      timerEl.style.display = "inline-flex";
      timerEl.textContent = `সময়: ${formatTime(secondsLeft)}`;
      timerId = setInterval(() => {
        secondsLeft--;
        timerEl.textContent = `সময়: ${formatTime(Math.max(0, secondsLeft))}`;
        if (secondsLeft <= 0) finishQuiz();
      }, 1000);
    } else {
      timerEl.style.display = "none";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.getElementById("quiz-submit-btn").addEventListener("click", finishQuiz);
  document.getElementById("quiz-restart-btn").addEventListener("click", () => {
    clearInterval(timerId);
    resultEl.style.display = "none";
    setupEl.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
