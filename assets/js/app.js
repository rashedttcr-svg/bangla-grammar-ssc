// শেয়ার্ড ইউটিলিটি, থিম, ফন্ট-স্কেল, প্রগ্রেস ও বুকমার্ক ম্যানেজমেন্ট
(function () {
  const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  const OPT_LETTERS = ["ক", "খ", "গ", "ঘ"];
  const KEYS = {
    theme: "bg_ssc_theme",
    fontScale: "bg_ssc_font_scale",
    answers: "bg_ssc_answers",
    bookmarks: "bg_ssc_bookmarks"
  };

  function toBn(num) {
    return String(num).replace(/\d/g, d => BN_DIGITS[d]);
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  function showToast(msg) {
    let el = document.getElementById("app-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "app-toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.textContent = theme === "dark" ? "☀️" : "🌙";
      btn.title = theme === "dark" ? "হালকা মোড" : "ডার্ক মোড";
    }
  }

  function applyFontScale(scale) {
    const clamped = Math.max(0.88, Math.min(1.26, scale));
    document.documentElement.style.setProperty("--font-scale", String(clamped));
    saveJSON(KEYS.fontScale, clamped);
  }

  function getAnswers() {
    return loadJSON(KEYS.answers, {});
  }

  function setAnswer(qid, selectedIdx, isCorrect) {
    const all = getAnswers();
    all[qid] = { selected: selectedIdx, correct: Boolean(isCorrect), ts: Date.now() };
    saveJSON(KEYS.answers, all);
  }

  function resetChapterAnswers(chapterId) {
    const all = getAnswers();
    (window.QUESTIONS_DB || []).forEach(q => {
      if (q.chapter === chapterId) delete all[q.id];
    });
    saveJSON(KEYS.answers, all);
  }

  function getBookmarks() {
    return loadJSON(KEYS.bookmarks, []);
  }

  function toggleBookmark(qid) {
    const list = getBookmarks();
    const idx = list.indexOf(qid);
    let saved;
    if (idx === -1) {
      list.push(qid);
      saved = true;
      showToast("প্রশ্নটি বুকমার্কে সংরক্ষিত হয়েছে।");
    } else {
      list.splice(idx, 1);
      saved = false;
      showToast("বুকমার্ক থেকে সরানো হয়েছে।");
    }
    saveJSON(KEYS.bookmarks, list);
    updateNavBookmarkCount();
    return saved;
  }

  function updateNavBookmarkCount() {
    const count = getBookmarks().length;
    document.querySelectorAll(".js-bookmark-count").forEach(el => {
      el.textContent = toBn(count);
    });
  }

  function getChapterStats(chapterId) {
    const qs = (window.QUESTIONS_DB || []).filter(q => q.chapter === chapterId);
    const ans = getAnswers();
    let answered = 0;
    let correct = 0;
    qs.forEach(q => {
      if (ans[q.id]) {
        answered++;
        if (ans[q.id].correct) correct++;
      }
    });
    return { total: qs.length, answered, correct };
  }

  function getOverallStats() {
    const qs = window.QUESTIONS_DB || [];
    const ans = getAnswers();
    let answered = 0;
    let correct = 0;
    let boardCount = 0;
    let bookCount = 0;
    const chaptersTouched = new Set();
    qs.forEach(q => {
      if (q.source === "board") boardCount++;
      if (q.source === "book") bookCount++;
      if (ans[q.id]) {
        answered++;
        chaptersTouched.add(q.chapter);
        if (ans[q.id].correct) correct++;
      }
    });
    return {
      total: qs.length,
      answered,
      correct,
      boardCount,
      bookCount,
      chaptersTouched: chaptersTouched.size,
      totalChapters: (window.GRAMMAR_CHAPTERS || []).length
    };
  }

  function pillClass(source) {
    if (source === "board") return "pill-board";
    if (source === "book") return "pill-book";
    return "pill-practice";
  }

  function renderQuestionCard(q, idxNum, opts = {}) {
    const isBookmarked = getBookmarks().includes(q.id);
    const savedAns = opts.ignoreSaved ? null : getAnswers()[q.id];
    const showStudy = Boolean(opts.studyMode);
    const card = document.createElement("article");
    card.className = "question-card";
    card.dataset.qid = q.id;
    card.dataset.source = q.source;

    const head = document.createElement("div");
    head.className = "question-head";

    const meta = document.createElement("div");
    meta.className = "question-meta";
    const numSpan = document.createElement("span");
    numSpan.className = "q-num";
    numSpan.textContent = toBn(idxNum);
    meta.appendChild(numSpan);

    const tagSpan = document.createElement("span");
    tagSpan.className = `pill ${pillClass(q.source)}`;
    tagSpan.textContent = q.tag || (q.source === "board" ? "বোর্ড প্রশ্ন" : q.source === "book" ? "পাঠ্যবই ২০২৬" : "অনুশীলন");
    meta.appendChild(tagSpan);

    if (opts.showChapterLink) {
      const ch = (window.GRAMMAR_CHAPTERS || []).find(c => c.id === q.chapter);
      if (ch) {
        const chLink = document.createElement("a");
        chLink.className = "pill pill-primary";
        const prefix = opts.chapterLinkPrefix || "chapters/";
        chLink.href = `${prefix}chapter-${String(ch.id).padStart(2, "0")}.html`;
        chLink.textContent = `পরিচ্ছেদ ${ch.bnNum}: ${ch.title}`;
        meta.appendChild(chLink);
      }
    }

    const bmBtn = document.createElement("button");
    bmBtn.type = "button";
    bmBtn.className = `bookmark-btn${isBookmarked ? " saved" : ""}`;
    bmBtn.title = isBookmarked ? "বুকমার্ক সরান" : "বুকমার্ক করুন";
    bmBtn.setAttribute("aria-label", bmBtn.title);
    bmBtn.textContent = isBookmarked ? "★" : "☆";
    bmBtn.addEventListener("click", () => {
      const nowSaved = toggleBookmark(q.id);
      bmBtn.classList.toggle("saved", nowSaved);
      bmBtn.textContent = nowSaved ? "★" : "☆";
      if (opts.onBookmarkToggle) opts.onBookmarkToggle(q.id, nowSaved, card);
    });

    head.append(meta, bmBtn);
    card.appendChild(head);

    const qText = document.createElement("h3");
    qText.className = "question-text";
    qText.textContent = q.q;
    card.appendChild(qText);

    const grid = document.createElement("div");
    grid.className = "options-grid";

    const expBox = document.createElement("div");
    expBox.className = `explanation-box${(showStudy || savedAns) ? " show" : ""}`;
    expBox.innerHTML = `<strong class="ans-label">✅ সঠিক উত্তর: ${OPT_LETTERS[q.ans]}. ${escapeHtml(q.opts[q.ans])}</strong><p><strong>ব্যাখ্যা:</strong> ${escapeHtml(q.exp)}</p>`;

    const buttons = q.opts.map((optText, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.innerHTML = `<span class="option-letter">${OPT_LETTERS[i]}</span><span>${escapeHtml(optText)}</span>`;
      if (showStudy && i === q.ans) {
        btn.classList.add("correct");
      } else if (savedAns) {
        if (i === q.ans) btn.classList.add("correct");
        else if (i === savedAns.selected && !savedAns.correct) btn.classList.add("wrong");
      }

      btn.addEventListener("click", () => {
        if (opts.studyMode) return;
        buttons.forEach(b => b.classList.remove("correct", "wrong"));
        const ok = i === q.ans;
        if (ok) {
          btn.classList.add("correct");
        } else {
          btn.classList.add("wrong");
          buttons[q.ans].classList.add("correct");
        }
        expBox.classList.add("show");
        if (!opts.ignoreSaved) {
          setAnswer(q.id, i, ok);
        }
        if (opts.onAnswer) opts.onAnswer(q, i, ok);
      });
      return btn;
    });

    buttons.forEach(b => grid.appendChild(b));
    card.appendChild(grid);

    const footer = document.createElement("div");
    footer.className = "question-footer";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "explain-toggle-btn";
    toggleBtn.textContent = expBox.classList.contains("show") ? "ব্যাখ্যা লুকান ▲" : "উত্তর ও ব্যাখ্যা দেখুন ▼";
    toggleBtn.addEventListener("click", () => {
      const shown = expBox.classList.toggle("show");
      toggleBtn.textContent = shown ? "ব্যাখ্যা লুকান ▲" : "উত্তর ও ব্যাখ্যা দেখুন ▼";
      if (shown) buttons[q.ans].classList.add("correct");
    });

    footer.appendChild(toggleBtn);
    card.appendChild(footer);
    card.appendChild(expBox);
    return card;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initGlobalChrome() {
    const savedTheme = localStorage.getItem(KEYS.theme) || "light";
    applyTheme(savedTheme);
    const savedScale = loadJSON(KEYS.fontScale, 1);
    applyFontScale(savedScale);

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        localStorage.setItem(KEYS.theme, next);
        applyTheme(next);
      });
    }

    const decBtn = document.getElementById("font-dec");
    const incBtn = document.getElementById("font-inc");
    if (decBtn) decBtn.addEventListener("click", () => applyFontScale(loadJSON(KEYS.fontScale, 1) - 0.08));
    if (incBtn) incBtn.addEventListener("click", () => applyFontScale(loadJSON(KEYS.fontScale, 1) + 0.08));

    const menuBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    }

    updateNavBookmarkCount();
  }

  document.addEventListener("DOMContentLoaded", initGlobalChrome);

  window.APP = {
    toBn,
    OPT_LETTERS,
    showToast,
    getAnswers,
    setAnswer,
    resetChapterAnswers,
    getBookmarks,
    toggleBookmark,
    updateNavBookmarkCount,
    getChapterStats,
    getOverallStats,
    renderQuestionCard,
    escapeHtml,
    pillClass
  };
})();
