"""Generate 43 genuine separate HTML chapter pages (chapters/chapter-01.html .. chapter-43.html)
directly from assets/data/chapters-meta.js so metadata lives in one single source of truth."""
import html
import json
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
META_PATH = os.path.join(ROOT, "assets", "data", "chapters-meta.js")
OUT_DIR = os.path.join(ROOT, "chapters")
os.makedirs(OUT_DIR, exist_ok=True)

BN_DIGITS = str.maketrans("0123456789", "০১২৩৪৫৬৭৮৯")
def to_bn(n):
    return str(n).translate(BN_DIGITS)

def extract_js_array(text, var_name):
    m = re.search(rf"window\.{var_name}\s*=\s*(\[.*?\]);", text, flags=re.S)
    if not m:
        raise ValueError(f"Could not find {var_name}")
    raw = m.group(1)
    # Convert JS object literal keys (unquoted) to valid JSON safely
    raw = re.sub(r'([{\[,]\s*)([a-zA-Z_][a-zA-Z0-9_]*)\s*:', r'\1"\2":', raw)
    # Remove any trailing commas before ] or }
    raw = re.sub(r",\s*([}\]])", r"\1", raw)
    return json.loads(raw)

with open(META_PATH, "r", encoding="utf-8") as f:
    meta_text = f.read()

units = extract_js_array(meta_text, "GRAMMAR_UNITS")
chapters = extract_js_array(meta_text, "GRAMMAR_CHAPTERS")
unit_by_id = {u["id"]: u for u in units}
ch_by_id = {c["id"]: c for c in chapters}

def build_sidebar(active_id):
    parts = ['<aside class="chapter-sidebar" aria-label="পরিচ্ছেদ তালিকা">', '<div class="sidebar-title">সূচিপত্র (৪৩টি পরিচ্ছেদ)</div>']
    for u in units:
        parts.append(f'<div class="sidebar-unit-label">{u["bnNum"]}. {html.escape(u["title"])}</div>')
        for cid in u["chapters"]:
            c = ch_by_id[cid]
            active_cls = " active" if cid == active_id else ""
            parts.append(
                f'<a class="sidebar-ch-link{active_cls}" href="chapter-{cid:02d}.html">'
                f'<span class="sidebar-ch-num">{c["bnNum"]}.</span>'
                f'<span>{html.escape(c["title"])}</span></a>'
            )
    parts.append("</aside>")
    return "\n".join(parts)

for ch in chapters:
    cid = ch["id"]
    u = unit_by_id[ch["unit"]]
    notes_html = "\n".join(f"<li>{html.escape(n)}</li>" for n in ch.get("notes", []))

    img_html = ""
    if "image" in ch:
        img = ch["image"]
        img_html = (
            f'<div class="concept-diagram-wrap">'
            f'<img src="../{html.escape(img["src"])}" alt="{html.escape(img["caption"])}">'
            f'<div class="concept-diagram-caption">{html.escape(img["caption"])}</div>'
            f'</div>'
        )

    svg_slot = '<div id="chapter-svg-slot"></div>' if "svgKey" in ch else ""

    prev_html = ""
    if cid > 1:
        p = ch_by_id[cid - 1]
        prev_html = (
            f'<a class="pager-card prev" href="chapter-{p["id"]:02d}.html">'
            f'<span class="pager-label">← আগের পরিচ্ছেদ</span>'
            f'<span class="pager-title">পরিচ্ছেদ {p["bnNum"]}: {html.escape(p["title"])}</span></a>'
        )
    else:
        prev_html = (
            f'<a class="pager-card prev" href="../index.html">'
            f'<span class="pager-label">← ফিরে যান</span>'
            f'<span class="pager-title">মূল সূচিপত্র</span></a>'
        )

    next_html = ""
    if cid < len(chapters):
        n = ch_by_id[cid + 1]
        next_html = (
            f'<a class="pager-card next" href="chapter-{n["id"]:02d}.html">'
            f'<span class="pager-label">পরবর্তী পরিচ্ছেদ →</span>'
            f'<span class="pager-title">পরিচ্ছেদ {n["bnNum"]}: {html.escape(n["title"])}</span></a>'
        )
    else:
        next_html = (
            f'<a class="pager-card next" href="../quiz.html">'
            f'<span class="pager-label">সম্পূর্ণ বই শেষ! →</span>'
            f'<span class="pager-title">পূর্ণাঙ্গ মক টেস্ট দিন</span></a>'
        )

    page = f"""<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>পরিচ্ছেদ {ch["bnNum"]}: {html.escape(ch["title"])} — বাংলা ব্যাকরণ এসএসসি প্রশ্নব্যাংক</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/styles.css">
</head>
<body data-chapter-id="{cid}">
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="../index.html">
        <div class="brand-mark">অ</div>
        <div class="brand-text">
          <strong>বাংলা ব্যাকরণ প্রশ্নব্যাংক</strong>
          <span>এসএসসি প্রস্তুতি • পাঠ্যবই ২০২৬</span>
        </div>
      </a>
      <nav class="nav-links" id="nav-links">
        <a class="nav-link active" href="../index.html">সূচিপত্র (৪৩টি)</a>
        <a class="nav-link" href="../charts.html">চিত্র ও ছক</a>
        <a class="nav-link" href="../quiz.html?chapter={cid}">এই অধ্যায়ের কুইজ</a>
        <a class="nav-link" href="../bookmarks.html">বুকমার্ক <span class="nav-badge js-bookmark-count">০</span></a>
      </nav>
      <div class="header-controls">
        <button type="button" class="icon-btn" id="font-dec" title="ফন্ট ছোট করুন">অ-</button>
        <button type="button" class="icon-btn" id="font-inc" title="ফন্ট বড় করুন">অ+</button>
        <button type="button" class="icon-btn" id="theme-toggle" title="ডার্ক মোড">🌙</button>
        <button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-btn" aria-label="মেনু">☰</button>
      </div>
    </div>
  </header>

  <main class="container">
    <nav class="breadcrumb" aria-label="অবস্থান">
      <a href="../index.html">মূল পাতা</a>
      <span>›</span>
      <span>বিভাগ {u["bnNum"]}: {html.escape(u["title"])}</span>
      <span>›</span>
      <strong>পরিচ্ছেদ {ch["bnNum"]}: {html.escape(ch["title"])}</strong>
    </nav>

    <div class="chapter-layout">
      {build_sidebar(cid)}

      <div>
        <section class="chapter-hero">
          <div class="chapter-hero-top">
            <span class="pill pill-primary">পরিচ্ছেদ {ch["bnNum"]}</span>
            <span class="pill pill-book">পাঠ্যবই ২০২৬ • পৃষ্ঠা {to_bn(ch["bookPage"])}</span>
            <span class="pill pill-practice" id="visible-q-count">প্রশ্ন লোড হচ্ছে...</span>
          </div>
          <h1>{html.escape(ch["title"])}</h1>
          <p>{html.escape(ch["summary"])}</p>
          <div class="chapter-hero-footer">
            <div class="chapter-progress-wrap">
              <div class="chapter-progress-label">
                <span id="ch-progress-text">০ / ০টি সম্পন্ন</span>
                <span id="ch-accuracy-text">এখনো শুরু হয়নি</span>
              </div>
              <div class="progress-bar"><div class="progress-fill" id="ch-progress-fill"></div></div>
            </div>
            <div class="toolbar-group">
              <a class="btn btn-accent btn-sm" href="../quiz.html?chapter={cid}">⏱️ কুইজ দিন</a>
              <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">🖨️ প্রিন্ট</button>
            </div>
          </div>
        </section>

        <!-- Quick Concept Recap -->
        <section class="concept-box">
          <div class="concept-header" id="concept-toggle">
            <span>📖 সংক্ষিপ্ত নিয়মাবলি ও মূল ধারণা (দ্রুত রিভিশন)</span>
            <span id="concept-indicator">লুকান ▲</span>
          </div>
          <div class="concept-body" id="concept-body">
            <ul class="concept-list">
              {notes_html}
            </ul>
            {img_html}
            {svg_slot}
          </div>
        </section>

        <!-- Filter & Mode Toolbar -->
        <div class="toolbar">
          <div class="toolbar-group">
            <div class="mode-switch" role="group" aria-label="পড়ার মোড">
              <button type="button" class="mode-btn active" id="mode-practice">অনুশীলন মোড</button>
              <button type="button" class="mode-btn" id="mode-study">সব উত্তর দেখুন</button>
            </div>
          </div>
          <div class="toolbar-group">
            <select id="source-filter" class="filter-select" aria-label="উৎস ফিল্টার">
              <option value="all">সকল প্রশ্ন</option>
              <option value="board">বোর্ড পরীক্ষা (যাচাইকৃত)</option>
              <option value="book">পাঠ্যবই ২০২৬ অনুশীলনী</option>
              <option value="practice">বোর্ড-মানের অনুশীলন</option>
            </select>
            <button type="button" class="icon-btn" id="reset-chapter-btn" title="এই অধ্যায়ের উত্তর রিসেট করুন">↺ রিসেট</button>
          </div>
        </div>

        <!-- Questions List -->
        <section id="questions-container" aria-label="প্রশ্ন ও উত্তর তালিকা"></section>

        <!-- Prev / Next Pager -->
        <nav class="chapter-pager" aria-label="অধ্যায় নেভিগেশন">
          {prev_html}
          {next_html}
        </nav>
      </div>
    </div>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-bottom" style="border-top:none;padding-top:0;">
        <span>তথ্যসূত্র ও কৃতজ্ঞতা: <a href="https://nctb.gov.bd/" target="_blank" rel="noopener noreferrer" style="color:var(--primary);text-decoration:underline;">জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (এনসিটিবি), বাংলাদেশ</a> — <em>বাংলা ভাষার ব্যাকরণ ও নির্মিতি (২০২৬)</em></span>
        <span>অবাণিজ্যিক শিক্ষামূলক উদ্যোগ • <a href="../index.html#references" style="color:var(--primary);text-decoration:underline;">তথ্যসূত্র বিস্তারিত</a></span>
      </div>
    </div>
  </footer>

  <script src="../assets/data/chapters-meta.js"></script>
  <script src="../assets/data/questions-part1.js"></script>
  <script src="../assets/data/questions-part2.js"></script>
  <script src="../assets/data/questions-part3.js"></script>
  <script src="../assets/js/diagrams.js"></script>
  <script src="../assets/js/app.js"></script>
  <script src="../assets/js/chapter.js"></script>
</body>
</html>
"""
    out_path = os.path.join(OUT_DIR, f"chapter-{cid:02d}.html")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(page)

print(f"Generated {len(chapters)} separate chapter HTML pages in {OUT_DIR}")
