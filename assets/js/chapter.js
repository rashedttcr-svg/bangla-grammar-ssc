// আলাদা অধ্যায় পেজের ডাইনামিক ইন্টারঅ্যাক্টিভিটি
document.addEventListener("DOMContentLoaded", () => {
  const chapterId = Number(document.body.dataset.chapterId);
  if (!chapterId) return;

  const chMeta = (window.GRAMMAR_CHAPTERS || []).find(c => c.id === chapterId);
  const allQs = (window.QUESTIONS_DB || []).filter(q => q.chapter === chapterId);
  const listEl = document.getElementById("questions-container");
  const filterSelect = document.getElementById("source-filter");
  const modePractice = document.getElementById("mode-practice");
  const modeStudy = document.getElementById("mode-study");
  const resetBtn = document.getElementById("reset-chapter-btn");
  const conceptToggle = document.getElementById("concept-toggle");
  const conceptBody = document.getElementById("concept-body");

  let studyMode = false;

  // Render inline SVG diagram if defined for this chapter
  if (chMeta && chMeta.svgKey && window.GRAMMAR_DIAGRAMS && window.GRAMMAR_DIAGRAMS[chMeta.svgKey]) {
    const svgTarget = document.getElementById("chapter-svg-slot");
    if (svgTarget) {
      svgTarget.innerHTML = `<div class="svg-diagram-box">${window.GRAMMAR_DIAGRAMS[chMeta.svgKey]}</div>`;
    }
  }

  function updateProgressUI() {
    const st = APP.getChapterStats(chapterId);
    const pct = st.total ? Math.round((st.answered / st.total) * 100) : 0;
    const fill = document.getElementById("ch-progress-fill");
    const label = document.getElementById("ch-progress-text");
    const accLabel = document.getElementById("ch-accuracy-text");
    if (fill) fill.style.width = `${pct}%`;
    if (label) label.textContent = `${APP.toBn(st.answered)} / ${APP.toBn(st.total)}টি সম্পন্ন (${APP.toBn(pct)}%)`;
    if (accLabel) accLabel.textContent = st.answered ? `সঠিক: ${APP.toBn(st.correct)}টি` : "এখনো শুরু হয়নি";
  }

  function render() {
    const src = filterSelect ? filterSelect.value : "all";
    const filtered = src === "all" ? allQs : allQs.filter(q => q.source === src);
    listEl.innerHTML = "";

    const countEl = document.getElementById("visible-q-count");
    if (countEl) countEl.textContent = `${APP.toBn(filtered.length)}টি প্রশ্ন`;

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state"><p>এই ফিল্টারে কোনো প্রশ্ন পাওয়া যায়নি। অনুগ্রহ করে <strong>‘সকল প্রশ্ন’</strong> নির্বাচন করুন।</p></div>`;
      return;
    }

    filtered.forEach((q, idx) => {
      const card = APP.renderQuestionCard(q, idx + 1, {
        studyMode,
        onAnswer: () => updateProgressUI()
      });
      listEl.appendChild(card);
    });
  }

  if (conceptToggle && conceptBody) {
    conceptToggle.addEventListener("click", () => {
      const collapsed = conceptBody.classList.toggle("collapsed");
      const indicator = document.getElementById("concept-indicator");
      if (indicator) indicator.textContent = collapsed ? "দেখুন ▼" : "লুকান ▲";
    });
  }

  if (filterSelect) filterSelect.addEventListener("change", render);

  if (modePractice && modeStudy) {
    modePractice.addEventListener("click", () => {
      studyMode = false;
      modePractice.classList.add("active");
      modeStudy.classList.remove("active");
      render();
    });
    modeStudy.addEventListener("click", () => {
      studyMode = true;
      modeStudy.classList.add("active");
      modePractice.classList.remove("active");
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      APP.resetChapterAnswers(chapterId);
      updateProgressUI();
      render();
      APP.showToast("এই অধ্যায়ের অনুশীলন রিসেট করা হয়েছে।");
    });
  }

  updateProgressUI();
  render();
});
