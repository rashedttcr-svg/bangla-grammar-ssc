// হোম পেজ: ডাইনামিক অধ্যায় কার্ড, বিভাগ ফিল্টার, লাইভ সার্চ ও অগ্রগতি ড্যাশবোর্ড
document.addEventListener("DOMContentLoaded", () => {
  const unitsContainer = document.getElementById("units-container");
  if (!unitsContainer) return;

  const stats = APP.getOverallStats();
  const elTotalQ = document.getElementById("stat-total-q");
  const elTotalCh = document.getElementById("stat-total-ch");
  const elBookQ = document.getElementById("stat-book-q");
  const elBoardQ = document.getElementById("stat-board-q");
  if (elTotalQ) elTotalQ.textContent = APP.toBn(stats.total) + "+";
  if (elTotalCh) elTotalCh.textContent = APP.toBn(stats.totalChapters);
  if (elBookQ) elBookQ.textContent = APP.toBn(stats.bookCount);
  if (elBoardQ) elBoardQ.textContent = APP.toBn(stats.boardCount);

  // Overall progress strip
  const pct = stats.total ? Math.round((stats.answered / stats.total) * 100) : 0;
  const pFill = document.getElementById("overall-progress-fill");
  const pLabel = document.getElementById("overall-progress-label");
  const pAnswered = document.getElementById("overall-answered");
  const pCorrect = document.getElementById("overall-correct");
  const pChapters = document.getElementById("overall-chapters");
  if (pFill) pFill.style.width = `${pct}%`;
  if (pLabel) pLabel.textContent = `${APP.toBn(pct)}%`;
  if (pAnswered) pAnswered.textContent = APP.toBn(stats.answered);
  if (pCorrect) pCorrect.textContent = APP.toBn(stats.correct);
  if (pChapters) pChapters.textContent = `${APP.toBn(stats.chaptersTouched)}/${APP.toBn(stats.totalChapters)}`;

  // Unit tabs
  const tabsWrap = document.getElementById("unit-tabs");
  let activeUnit = "all";

  function renderUnits() {
    unitsContainer.innerHTML = "";
    const units = activeUnit === "all"
      ? window.GRAMMAR_UNITS
      : window.GRAMMAR_UNITS.filter(u => String(u.id) === String(activeUnit));

    units.forEach(u => {
      const sec = document.createElement("section");
      sec.className = "section-block";
      sec.innerHTML = `
        <div class="section-header">
          <h2><span class="unit-num-pill">${u.bnNum}</span> ${APP.escapeHtml(u.title)}</h2>
          <p>${APP.escapeHtml(u.desc)}</p>
        </div>
        <div class="chapters-grid"></div>
      `;
      const grid = sec.querySelector(".chapters-grid");

      u.chapters.forEach(cid => {
        const ch = window.GRAMMAR_CHAPTERS.find(c => c.id === cid);
        if (!ch) return;
        const st = APP.getChapterStats(ch.id);
        const chPct = st.total ? Math.round((st.answered / st.total) * 100) : 0;
        const hasVisual = Boolean(ch.image || ch.svgKey);

        const a = document.createElement("a");
        a.className = "chapter-card";
        a.href = `chapters/chapter-${String(ch.id).padStart(2, "0")}.html`;
        a.innerHTML = `
          <div>
            <div class="chapter-card-top">
              <span class="ch-num-badge">পরিচ্ছেদ ${ch.bnNum}</span>
              <span class="ch-page-tag">পৃষ্ঠা ${APP.toBn(ch.bookPage)}</span>
            </div>
            <h3>${APP.escapeHtml(ch.title)}</h3>
            <p class="chapter-card-desc">${APP.escapeHtml(ch.summary)}</p>
          </div>
          <div>
            <div class="chapter-card-meta">
              <span>${APP.toBn(st.total)}টি প্রশ্ন • ${APP.toBn(st.answered)}টি সমাধান</span>
              ${hasVisual ? `<span class="chapter-has-diagram">চিত্রসহ</span>` : `<span>→ পড়ুন</span>`}
            </div>
            <div class="ch-mini-progress"><span style="width:${chPct}%"></span></div>
          </div>
        `;
        grid.appendChild(a);
      });

      unitsContainer.appendChild(sec);
    });
  }

  if (tabsWrap) {
    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "unit-tab active";
    allBtn.textContent = "সকল বিভাগ (৪৩টি)";
    allBtn.addEventListener("click", () => {
      activeUnit = "all";
      tabsWrap.querySelectorAll(".unit-tab").forEach(b => b.classList.remove("active"));
      allBtn.classList.add("active");
      renderUnits();
    });
    tabsWrap.appendChild(allBtn);

    window.GRAMMAR_UNITS.forEach(u => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "unit-tab";
      btn.textContent = `${u.bnNum}. ${u.title}`;
      btn.addEventListener("click", () => {
        activeUnit = u.id;
        tabsWrap.querySelectorAll(".unit-tab").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderUnits();
      });
      tabsWrap.appendChild(btn);
    });
  }

  renderUnits();

  // Global Instant Search
  const searchInput = document.getElementById("global-search");
  const sourceFilter = document.getElementById("global-source-filter");
  const resultsBox = document.getElementById("search-results-box");

  function runSearch() {
    const q = (searchInput.value || "").trim().toLowerCase();
    const src = sourceFilter.value;
    if (!q && src === "all") {
      resultsBox.classList.remove("show");
      resultsBox.innerHTML = "";
      return;
    }

    const matchedCh = q ? window.GRAMMAR_CHAPTERS.filter(c =>
      c.title.toLowerCase().includes(q) || c.summary.toLowerCase().includes(q)
    ) : [];

    const matchedQ = (window.QUESTIONS_DB || []).filter(item => {
      const srcOk = src === "all" || item.source === src;
      if (!srcOk) return false;
      if (!q) return true;
      return item.q.toLowerCase().includes(q)
        || item.exp.toLowerCase().includes(q)
        || (item.tag || "").toLowerCase().includes(q)
        || item.opts.some(o => o.toLowerCase().includes(q));
    });

    resultsBox.classList.add("show");
    let html = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:0.88rem;color:var(--text-muted);">
      <span>অনুসন্ধানের ফলাফল: ${APP.toBn(matchedCh.length)}টি অধ্যায়, ${APP.toBn(matchedQ.length)}টি প্রশ্ন</span>
      <button type="button" class="btn btn-outline btn-sm" id="clear-search-btn">পরিষ্কার করুন</button>
    </div>`;

    if (matchedCh.length) {
      html += `<div style="margin-bottom:12px;display:flex;flex-wrap:wrap;gap:8px;">`;
      matchedCh.slice(0, 8).forEach(c => {
        html += `<a class="pill pill-primary" href="chapters/chapter-${String(c.id).padStart(2, "0")}.html">পরিচ্ছেদ ${c.bnNum}: ${APP.escapeHtml(c.title)} →</a>`;
      });
      html += `</div>`;
    }

    if (matchedQ.length) {
      matchedQ.slice(0, 12).forEach(item => {
        const ch = window.GRAMMAR_CHAPTERS.find(c => c.id === item.chapter);
        html += `<div class="search-result-item">
          <div>
            <div style="margin-bottom:4px;display:flex;gap:6px;flex-wrap:wrap;">
              <span class="pill ${APP.pillClass(item.source)}">${APP.escapeHtml(item.tag || "")}</span>
              ${ch ? `<span class="pill pill-primary">পরিচ্ছেদ ${ch.bnNum}: ${APP.escapeHtml(ch.title)}</span>` : ""}
            </div>
            <div style="font-weight:600;margin-bottom:3px;">${APP.escapeHtml(item.q)}</div>
            <div style="font-size:0.85rem;color:var(--correct-text);">উত্তর: ${APP.OPT_LETTERS[item.ans]}. ${APP.escapeHtml(item.opts[item.ans])}</div>
          </div>
          ${ch ? `<a class="btn btn-outline btn-sm" style="flex-shrink:0;" href="chapters/chapter-${String(ch.id).padStart(2, "0")}.html">খুলুন</a>` : ""}
        </div>`;
      });
      if (matchedQ.length > 12) {
        html += `<p style="font-size:0.84rem;color:var(--text-soft);margin:6px 0 0;">আরও ${APP.toBn(matchedQ.length - 12)}টি প্রশ্ন রয়েছে। নির্দিষ্ট শব্দ লিখে সার্চটি ছোট করুন।</p>`;
      }
    } else if (!matchedCh.length) {
      html += `<div class="empty-state" style="padding:20px;">কোনো মিল পাওয়া যায়নি। অন্য কোনো শব্দ দিয়ে চেষ্টা করুন।</div>`;
    }

    resultsBox.innerHTML = html;
    const clearBtn = document.getElementById("clear-search-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        sourceFilter.value = "all";
        runSearch();
      });
    }
  }

  if (searchInput) searchInput.addEventListener("input", runSearch);
  if (sourceFilter) sourceFilter.addEventListener("change", runSearch);
});
