/* XAT & SNAP PYQ — previous papers as PDFs with a timed answer sheet and auto-scoring.
   XAT 2018–2026 (2018–2023 from Cracku copies with Cracku keys; 2025–26 are XLRI's official papers, sent for personal use) and SNAP 2018, 2022–2024 (Cracku copies), SIBM's mock and 2025
   (Prepp, memory-based). The PDFs and keys are NOT in this public repo: they load from the owner's private
   repo with the same token as Real CAT (or from imported files) and are cached on this device. */
(() => {
  "use strict";
  const A = window.VARCApp;
  const { esc } = A;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const KEY = "varc.xsp.v1", FILE = "xsp/index.json", CACHE = "xsp:index:v17";
  const exKey = p => "xsx:" + p.examData + (p.examVer ? ":" + p.examVer : "");   // bump examVer when a paper's images or solutions change
  const view = () => $("#view-xsp");

  const blank = () => ({ attempts: [], active: null, tab: "XAT" });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch { S = blank(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage unavailable */ } };

  let D = null, tick = null, urls = [];
  async function load() {
    if (D) return D;
    D = await window.RealCAT.cachedJSON(FILE, CACHE);
    return D;
  }
  const paper = id => D.papers.find(p => p.id === id);
  const mmss = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0"); };
  const r2 = x => Math.round(x * 100) / 100;

  async function pdfURL(path) {
    const b = await window.RealCAT.cachedBlob(path, "pdf:" + path);
    if (!b) return null;
    const u = URL.createObjectURL(b); urls.push(u); return u;
  }
  function freeURLs() { urls.forEach(u => URL.revokeObjectURL(u)); urls = []; }

  // ---------- scoring ----------
  function score(p, given) {
    const secs = p.sections.map(s => {
      let c = 0, w = 0, sk = 0, n = 0;
      for (let q = s.from; q <= s.to; q++) {
        const k = p.ans[q]; if (!k) continue; n++;
        const g = given[q];
        if (!g) sk++; else if (g === k) c++; else w++;
      }
      const raw = c - (s.neg ? 0.25 * w : 0);
      return { name: s.name, n, c, w, sk, raw, gk: !s.neg };
    });
    const part1 = secs.filter(s => !s.gk);
    const skipped1 = part1.reduce((a, s) => a + s.sk, 0);
    const skipPen = p.exam === "XAT" && !p.partial ? 0.10 * Math.max(0, skipped1 - 8) : 0;
    const main = part1.reduce((a, s) => a + s.raw, 0) - skipPen;
    const gk = secs.filter(s => s.gk).reduce((a, s) => a + s.raw, 0);
    return { secs, skipPen: r2(skipPen), main: r2(main), gk: r2(gk) };
  }

  // ---------- routing ----------
  function leave() { stop(); freeURLs(); }
  function stop() { if (tick) clearInterval(tick); tick = null; }
  async function route(h) {
    stop(); freeURLs();
    A.show("xsp");
    const parts = h.split("/");
    view().innerHTML = `<div class="card"><p class="muted">Loading papers…</p></div>`;
    try { await load(); } catch (e) { return renderSetup(e.message); }
    if (!D) return renderSetup();
    if (parts[1] === "report") return renderReport(parts[2]);
    if (parts[1] === "attempt" && S.active) return renderAttempt();
    const want = parts[1] === "paper" && paper(parts[2]);
    if (want) { S.tab = want.exam; save(); }
    renderList();
    if (want) {
      const el = document.getElementById("xp-" + want.id);
      if (el) { el.scrollIntoView({ block: "start" }); el.style.outline = "2px solid var(--accent, #4f46e5)"; }
    }
  }

  // ---------- setup / import ----------
  function renderSetup(err) {
    view().innerHTML = `
      <h1>XAT &amp; SNAP previous papers</h1>
      <div class="card">
        ${err ? `<p class="feedback bad">${esc(err)}</p>` : ""}
        <p>The papers come from your private repo, like the Real CAT papers. Two ways to load them on this device:</p>
        <ol>
          <li><b>Access token</b> (best, works on iPad): add it once in <a class="link" href="#cat/setup">Real CAT → Settings</a>, then come back here.</li>
          <li><b>Import files</b>: pick <code>xsp/index.json</code> and the PDFs from <code>xat/src</code> and <code>snap/src</code> of your private repo folder.</li>
        </ol>
        <input type="file" id="xsImport" multiple accept=".json,.pdf" class="inp">
        <p class="muted small" id="xsImpMsg"></p>
      </div>`;
    $("#xsImport").onchange = async e => {
      const files = [...e.target.files]; const msg = $("#xsImpMsg");
      const ixf = files.find(f => f.name.endsWith(".json"));
      let ix = D;
      if (ixf) { ix = JSON.parse(await ixf.text()); await window.RealCAT.putCache(CACHE, ix); D = ix; }
      if (!ix) { msg.textContent = "Include xsp/index.json in the selection."; return; }
      let n = 0;
      for (const f of files.filter(f => f.name.endsWith(".pdf"))) {
        const hit = ix.papers.flatMap(p => [p.pdf, p.keyPdf]).find(path => path && path.split("/").pop() === f.name);
        if (hit) { await window.RealCAT.putCache("pdf:" + hit, new Blob([f], { type: "application/pdf" })); n++; }
      }
      msg.textContent = `Imported the list${n ? ` and ${n} PDFs` : ""}.`;
      setTimeout(() => route("xsp"), 600);
    };
  }

  // ---------- list ----------
  function best(id) {
    const a = S.attempts.filter(x => x.id === id);
    if (!a.length) return "";
    const b = a.reduce((m, x) => x.main > m.main ? x : m);
    return `<span class="chip">Best <b>${b.main}</b> · ${a.length} attempt${a.length > 1 ? "s" : ""}</span>`;
  }
  function renderList() {
    const tab = S.tab;
    const list = D.papers.filter(p => p.exam === tab).sort((a, b) => b.year - a.year || a.id.localeCompare(b.id));
    const intro = tab === "XAT"
      ? `<p class="small">XAT 2027 is expected on <b>Sunday 3 Jan 2027</b>. Part 1 is 75 questions in 170 minutes (Quant &amp; DI 28, Decision Making 21, Verbal &amp; Logical Ability 26), then 20 GK questions in 10 minutes. Marking: +1, −0.25 for a wrong answer, and −0.10 for every unattempted Part 1 question after the first 8. GK has no negative marking and doesn't count towards the percentile.</p>
         <p class="small muted">2025 and 2026 are XLRI's official papers with official keys. 2020–2024 are copies of the actual papers with unofficial keys, and older years had the sections in a different order (shown on each card).</p>`
      : `<p class="small">Your SNAP is <b>Test 2 on Saturday 19 Dec 2026</b>. 60 questions in 60 minutes, +1 correct, −0.25 wrong. These papers use the old split (English 15, Quant/DI/DS 20, Reasoning 25). <b>SNAP 2026 is different:</b> English 10, Reasoning 20, Quant/DI/DS 20 and a new Ethics, Morality &amp; Values section of 10.</p>
         <p class="small muted">2018 and 2022–2024 are Cracku's copies with Cracku keys and worked solutions; the SIBM mock is SIBM's own. 2025 is a Prepp memory-based reconstruction (close to the real paper, not exact) — the less reliable Prepp copies of 2020–2024 have been removed.</p>`;
    const MIXED_SNAP = ["snap-2018c", "snap-2022c", "snap-2023c"];
    const cards = list.map(p => `
      <div class="card xs-card" id="xp-${p.id}">
        <div class="row between"><h3>${esc(p.title)}</h3>${best(p.id)}</div>
        <p class="small">${p.year >= 2024 ? `<span class="badge new">Full paper</span> <span class="muted">kept out of the section mixes — sit it in one go</span>` : (p.exam === "XAT" || MIXED_SNAP.includes(p.id)) ? `<span class="badge">In the section mixes</span> <span class="muted">its questions also appear in <a class="link" href="#xmix/${p.exam}">${p.exam} section mixes</a></span>` : p.examData ? `<span class="muted">Not in the section mixes</span>` : `<span class="muted">Not in the section mixes (scanned copy, can't be split into questions) — PDF + answer sheet only</span>`}</p>
        <p class="small muted">${esc(p.source)}</p>
        <p class="small">${p.sections.map(s => `${esc(s.name)} <span class="muted">Q${s.from}–${s.to}</span>`).join(" · ")}</p>
        ${p.note ? `<p class="small muted">${esc(p.note)}</p>` : ""}
        ${p.examData ? `<p class="small"><b>Opens in the exam screen</b> (like Real CAT): one question at a time, tap ${p.opts[0]}–${p.opts.slice(-1)}, palette, sections, mark for review${p.exam === "SNAP" ? ", explanations in the review" : ""}.</p>
        <div class="row gap wrap">
          <button class="btn primary" data-start="${p.id}" data-timed="1">▶ Start exam (${p.minutes} min)</button>
          <button class="btn ghost" data-start="${p.id}" data-timed="0">Practice, untimed</button>
        </div>` : `<div class="row gap wrap">
          <button class="btn" data-open="${esc(p.pdf)}">Open paper</button>
          ${p.keyPdf ? `<button class="btn" data-open="${esc(p.keyPdf)}">Open answer key${p.exam === "SNAP" ? " + explanations" : ""}</button>` : ""}
          ${p.keyCount ? `<button class="btn primary" data-start="${p.id}" data-timed="1">Timed attempt (${p.minutes} min)</button>
          <button class="btn ghost" data-start="${p.id}" data-timed="0">Answer sheet, untimed</button>` : ""}
        </div>`}
        <div class="xs-links small"></div>
      </div>`).join("");
    const hist = S.attempts.slice().reverse().slice(0, 8).map(a => {
      const p = paper(a.id); return p ? `<li><a class="link" href="#xsp/report/${a.at}">${esc(p.title)}</a> · ${a.main}${a.gk !== undefined && p.exam === "XAT" ? ` (+ GK ${a.gk})` : ""} · ${new Date(a.at).toLocaleDateString()}</li>` : "";
    }).join("");
    view().innerHTML = `
      <h1>XAT &amp; SNAP previous papers</h1>
      ${S.active ? `<div class="card"><div class="row between"><span>You have an attempt in progress: <b>${esc((paper(S.active.id) || {}).title || "")}</b>${S.active.timed ? ` · ${mmss(Math.max(0, (paper(S.active.id) || { minutes: 0 }).minutes * 60 - S.active.used))} left${S.active.paused ? " (paused)" : ""}` : ""}</span>
        <span class="row"><a class="btn primary" href="#xsp/attempt">Resume</a>${S.active.timed ? `<button class="btn ghost" id="xsResetT">↺ Reset timer</button>` : ""}<button class="btn ghost" id="xsRestart">Start over</button></span></div></div>` : ""}
      <div class="mode-tabs"><button class="mode-tab ${tab === "XAT" ? "active" : ""}" data-tab="XAT">XAT 2018–2026</button><button class="mode-tab ${tab === "SNAP" ? "active" : ""}" data-tab="SNAP">SNAP 2018–2025</button></div>
      <div class="card">${intro}
        <p class="small"><b>Fix-up docs (8–14 Dec):</b> <a class="link" href="snap-quant-fix.html">Quant fix: lines, equations, algebra, logs, series</a> (<a class="link" href="snap-quant-fix.pdf">PDF</a>) · <a class="link" href="snap-english.html">SNAP English: every question type</a> (<a class="link" href="snap-english.pdf">PDF</a>) · <a class="link" href="series.html">Number &amp; letter series</a> (<a class="link" href="series.pdf">PDF</a>) · <a class="link" href="snap-reasoning.html">SNAP Reasoning: every question type (calendars, clocks, codes, syllogisms, puzzles, critical reasoning)</a> (<a class="link" href="snap-reasoning.pdf">PDF</a>) · <a class="link" href="quant-hard.html">Hard Quant: the major XAT &amp; SNAP topics (144 hard questions)</a> (<a class="link" href="quant-hard.pdf">PDF</a>) · <a class="link" href="hard-logic-english.html">Hard syllogisms, series and English</a> (<a class="link" href="hard-logic-english.pdf">PDF</a>) · <a class="link" href="numsys-drill.html">Number System: the 7 question types of Quant Set 1, explained (28 questions)</a> (<a class="link" href="numsys-drill.pdf">PDF</a>)</p>
        <p class="small"><b>Revision notes:</b> <a class="link" href="xat-snap.html">Exam plan &amp; overview</a> · <a class="link" href="xat-quant.html">Quant</a> · <a class="link" href="xat-dm-di.html">DM &amp; DI</a> · <a class="link" href="xat-verbal.html">Verbal</a> (topic by topic, with SNAP notes in each). <b>Practice:</b> <a class="link" href="xat-quant-practice.html">XAT Quant practice: algebra, P&amp;C, probability, geometry</a> (198 Qs; study from the <a class="link" href="xat-quant-revision.pdf">revision PDF</a>) · <a class="link" href="xat-gk-practice.html">XAT GK practice</a> (164 Qs: current affairs 2025–26 and static GK, <a class="link" href="xat-gk-practice.pdf">PDF</a>) · <a class="link" href="xat-fix-practice.html">XAT fix-up set</a> (79 Qs: weak Quant topics + grammar, blanks, para-jumbles, short paragraphs, RC; <a class="link" href="xat-fix-practice.pdf">PDF</a>) · <a class="link" href="xat-rc-practice.html">XAT RC set</a> (10 passages × 8 question types, 80 hard Qs, <a class="link" href="xat-rc-practice.pdf">PDF</a>) · <a class="link" href="xat-va-learn.html">XAT VA lessons</a> (every non-RC type taught, then 10 XAT-level Qs each: 100 Qs, <a class="link" href="xat-va-learn.pdf">PDF</a>) · <a class="link" href="xat-va-practice.html">XAT VA set</a> (grammar, blanks, para-jumbles, odd one out, critical reasoning, poems: 8 types × 10 hard Qs, <a class="link" href="xat-va-practice.pdf">PDF</a>) · <a class="link" href="xat-dm-practice.html">XAT DM set</a> (8 types × 10 hard Qs, <a class="link" href="xat-dm-practice.pdf">PDF</a>) · <a class="link" href="#xmix/${tab}">${tab} section-wise mixes</a> (older papers, answer after each) · <a class="link" href="#qweak">Quant weak spots</a> (real XAT + SNAP Quant by topic) · <a class="link" href="xat-quant-bank.html">Quant bank</a> (1,620 Qs, <a class="link" href="xat-quant-bank.pdf">PDF</a>) · <a class="link" href="xat-dmdi-bank.html">DM &amp; DI bank</a> (492 Qs, <a class="link" href="xat-dmdi-bank.pdf">PDF</a>) · <a class="link" href="xat-verbal-bank.html">Verbal bank</a> (269 Qs, <a class="link" href="xat-verbal-bank.pdf">PDF</a>). Each chapter starts with what to learn first, and every question has a full solution.</p>
        <p class="small"><b>How it works:</b> most papers open in the exam screen, one question at a time. The few scanned copies open as a PDF with an answer sheet beside it. When you submit, it scores with the real marking scheme and shows every wrong and skipped question with the right answer.</p></div>
      ${cards}
      ${hist ? `<div class="card"><h3>Recent attempts</h3><ul class="small">${hist}</ul></div>` : ""}`;
    $$("[data-tab]").forEach(b => b.onclick = () => { S.tab = b.dataset.tab; save(); renderList(); });
    $$("[data-open]").forEach(b => b.onclick = () => openPdf(b));
    $$("[data-start]").forEach(b => b.onclick = () => start(b.dataset.start, b.dataset.timed === "1"));
    if ($("#xsResetT")) $("#xsResetT").onclick = () => A.confirm("Reset the timer?", "The clock goes back to the full time. Your answers stay.", "Reset timer", () => { S.active.used = 0; save(); renderList(); });
    if ($("#xsRestart")) $("#xsRestart").onclick = () => A.confirm("Start this paper over?", "This clears your answers and resets the clock.", "Start over", () => { const { id, timed } = S.active; S.active = { id, timed, given: {}, used: 0, startedAt: Date.now() }; save(); location.hash = "xsp/attempt"; });
  }

  async function openPdf(btn) {
    const path = btn.dataset.open, box = btn.closest(".card").querySelector(".xs-links");
    const label = btn.textContent;
    btn.disabled = true; btn.textContent = "Loading…";
    try {
      const u = await pdfURL(path);
      if (!u) { box.innerHTML = `<span class="muted">Not on this device yet. Add your token in <a class="link" href="#cat/setup">Real CAT → Settings</a> or import the PDF.</span>`; return; }
      box.insertAdjacentHTML("beforeend", `<a class="btn ghost" href="${u}" target="_blank" rel="noopener">${esc(label)} ↗ (tap to view)</a> `);
    } catch (e) { box.innerHTML = `<span class="feedback bad">${esc(e.message)}</span>`; }
    finally { btn.disabled = false; btn.textContent = label; }
  }

  // ---------- attempt ----------
  function start(id, timed) {
    const go = () => { S.active = { id, timed, given: {}, used: 0, startedAt: Date.now() }; save(); location.hash = "xsp/attempt"; };
    if (S.active && S.active.id !== id) return A.confirm("Replace your unfinished paper?", "Starting this one discards the attempt in progress.", "Start paper", go);
    if (S.active && S.active.id === id) { location.hash = "xsp/attempt"; return; }
    go();
  }
  async function renderAttempt() {
    const a = S.active, p = paper(a.id);
    if (!p) { S.active = null; save(); return renderList(); }
    if (p.examData) return renderExam();
    const optKeys = p.opts.split("");
    const rows = p.sections.map(s => {
      const qs = []; for (let q = s.from; q <= s.to; q++) if (p.ans[q]) qs.push(q);
      return `<div class="xs-sec"><h3>${esc(s.name)} <span class="muted small">${s.neg ? "−0.25 wrong" : "no negative"}</span></h3>
        ${qs.map(q => `<div class="xs-q" data-q="${q}"><span class="xs-n">${q}</span>${optKeys.map(k => `<button class="xs-opt ${a.given[q] === k ? "on" : ""}" data-k="${k}">${k}</button>`).join("")}</div>`).join("")}</div>`;
    }).join("");
    view().innerHTML = `
      <div class="xs-bar card">
        <div class="row between"><b>${esc(p.title)}</b><span class="timer ${a.timed ? "" : "off"}" id="xsTimer">–</span></div>
        <div class="row gap wrap" style="margin-top:.5rem">
          <button class="btn" id="xsPdf">Open paper</button>
          <span class="small muted" id="xsCount"></span>
          ${pauseBtn(a)}
          <button class="btn ghost" id="xsExit">Save &amp; exit</button>
          <button class="btn primary" id="xsSubmit">Submit</button>
        </div>
        <div class="small" id="xsPdfLink"></div>
      </div>
      <div class="xs-split">
        <div class="xs-viewer" id="xsViewer"></div>
        <div class="xs-sheet card">${rows}<p class="small muted">Tap a letter to mark it; tap it again to clear. Option letters follow the paper: 1 = A, 2 = B, and so on.</p></div>
      </div>`;
    const count = () => { const n = Object.keys(a.given).length, tot = Object.keys(p.ans).length; $("#xsCount").textContent = `${n} of ${tot} answered`; };
    count();
    $$(".xs-q").forEach(row => row.onclick = e => {
      const b = e.target.closest(".xs-opt"); if (!b) return;
      const q = row.dataset.q, k = b.dataset.k;
      if (a.given[q] === k) delete a.given[q]; else a.given[q] = k;
      $$(".xs-opt", row).forEach(x => x.classList.toggle("on", a.given[q] === x.dataset.k));
      save(); count();
    });
    $("#xsExit").onclick = () => { stop(); save(); location.hash = "xsp"; };
    $("#xsSubmit").onclick = () => A.confirm("Submit this paper?", `You have answered ${Object.keys(a.given).length} questions. You will see your score and the answer grid next.`, "Submit", finish);
    wirePause(p, a);
    $("#xsPdf").onclick = async () => {
      const btn = $("#xsPdf"); btn.disabled = true; btn.textContent = "Loading…";
      try {
        const u = await pdfURL(p.pdf);
        if (!u) { $("#xsPdfLink").innerHTML = `<span class="muted">PDF not on this device. Add your token in Real CAT → Settings, or import it.</span>`; return; }
        $("#xsPdfLink").innerHTML = `<a class="link" href="${u}" target="_blank" rel="noopener">Open the paper in a new tab ↗</a>`;
        if (matchMedia("(min-width: 1100px)").matches) $("#xsViewer").innerHTML = `<iframe src="${u}" title="${esc(p.title)} paper"></iframe>`;
      } catch (e) { $("#xsPdfLink").innerHTML = `<span class="feedback bad">${esc(e.message)}</span>`; }
      finally { btn.disabled = false; btn.textContent = "Open paper"; }
    };
    runTimer(p, a);
  }
  // ---------- pause: stops the clock and covers the paper until Resume ----------
  function pauseBtn(a) { return a.timed ? `<button class="btn ghost" id="xsPause" title="Pause the clock">⏸ Pause</button>` : ""; }
  function wirePause(p, a) {
    const b = $("#xsPause"); if (b) b.onclick = () => { a.paused = true; save(); runTimer(p, a); };
  }
  function showPaused(p, a) {
    stop();
    const t = $("#xsTimer"); if (t) t.textContent = mmss(p.minutes * 60 - a.used);
    let o = $("#xsPaused");
    if (!o) { o = document.createElement("div"); o.id = "xsPaused"; o.className = "xs-pause"; document.body.appendChild(o); }
    o.innerHTML = `<div class="card"><h2>Paused</h2><p>${esc(p.title)} · <b>${mmss(p.minutes * 60 - a.used)}</b> left</p>
      <p class="small muted">The clock is stopped and the questions are hidden. ${Object.keys(a.given).length} answered so far.</p>
      <div class="row"><button class="btn primary" id="xsResume">▶ Resume</button><button class="btn ghost" id="xsPauseExit">Back to papers</button></div></div>`;
    const close = () => { o.remove(); };
    $("#xsResume").onclick = () => { close(); a.paused = false; save(); runTimer(p, a); };
    $("#xsPauseExit").onclick = () => { close(); location.hash = "xsp"; };
    window.addEventListener("hashchange", close, { once: true });
  }
  // ---------- CAT-style exam screen (papers cut into per-question images: p.examData) ----------
  let X = null;   // loaded question images of the active paper
  // a question / set is either cut-out images (img) or, for mocks written as text, ready html
  const qBody = (o, alt, lazy) => o.html ? `<div class="qhtml">${o.html}</div>` : o.img.map(u => `<img src="${u}" alt="${alt}"${lazy ? ' loading="lazy"' : ""}>`).join("");
  function runTimer(p, a) {
    if (!a.timed) return;
    stop();
    if (a.paused) return showPaused(p, a);
    let last = Date.now();
    const draw = () => {
      const left = p.minutes * 60 - a.used, t = $("#xsTimer"); if (!t) return stop();
      t.textContent = mmss(left); t.classList.toggle("low", left < 300);
      if (left <= 0) { stop(); A.alert("Time's up. Your answers have been submitted.", finish); }
    };
    tick = setInterval(() => { const now = Date.now(); a.used += (now - last) / 1000; last = now; if (Math.round(a.used) % 10 === 0) save(); draw(); }, 1000);
    draw();
  }
  async function renderExam() {
    const a = S.active, p = paper(a.id);
    if (!X || X.id !== p.id) {
      view().innerHTML = `<div class="card"><p class="muted">Loading ${esc(p.title)}… The first time takes a little while (about 10 MB); after that it opens instantly on this device.</p></div>`;
      try { X = await window.RealCAT.cachedJSON(p.examData, exKey(p)); }
      catch (e) { view().innerHTML = `<div class="card"><p class="feedback bad">${esc(e.message)}</p><a class="btn" href="#xsp">Back to papers</a></div>`; return; }
      if (!X) { view().innerHTML = `<div class="card"><p>This paper needs your access token. Add it in <a class="link" href="#cat/setup">Real CAT → Settings</a>.</p><a class="btn" href="#xsp">Back to papers</a></div>`; return; }
    }
    a.marked = a.marked || {}; a.visited = a.visited || {};
    const secOf = n => p.sections.find(s => n >= s.from && n <= s.to) || p.sections[0];
    const lastQ = Math.max(...p.sections.map(s => s.to));
    const order = [];   // question numbers in paper order (some papers skip a number, e.g. the essay or a gap in a memory-based copy)
    p.sections.forEach(s => { for (let k = s.from; k <= s.to; k++) if (X.q[k]) order.push(k); });
    if (!a.cur || !X.q[a.cur]) a.cur = order[0];
    const step = (n, d) => order[order.indexOf(n) + d];
    view().innerHTML = `
      <div class="quizbar cat-bar">
        <div class="qmeta"><span id="xQc"></span></div>
        <div class="qctl">
          <span class="timer ${a.timed ? "" : "off"}" id="xsTimer">–</span>
          ${pauseBtn(a)}
          ${a.timed ? `<button class="btn ghost" id="xsResetT" title="Reset the clock to the full time">↺</button>` : ""}
          <button class="btn ghost" id="xsExit">Save &amp; exit</button>
          <button class="btn danger" id="xsSubmit">Submit paper</button>
          <button class="btn ghost palette-toggle" id="xPalT" aria-label="Question palette">☰</button>
        </div>
      </div>
      <div class="xs-tabs" id="xTabs"></div>
      <div class="quiz-layout"><div class="quiz-main" id="xMain"></div>
        <aside class="palette" id="xPal"><h3 id="xSecName"></h3><div id="xPalGrid" class="pal-grid"></div>
          <div class="legend"><span><i class="dot ans"></i>Answered</span><span><i class="dot mark"></i>Marked for review</span><span><i class="dot vis"></i>Not answered</span><span><i class="dot"></i>Not visited</span></div>
          <p class="muted small">${p.exam === "SNAP" ? "You can move freely between sections. The copies print options as 1–4, A–D or (a)–(d): 1 = A, 2 = B, 3 = C, 4 = D. Grey numbers are not on the exam screen (missing from the copy, or numeric-answer questions in SNAP 2018)." : "You can move freely between sections, as in XAT. In the paper, option 1 = A, 2 = B, 3 = C, 4 = D, 5 = E."}</p>
        </aside></div>`;
    const go = n => { a.cur = n; save(); draw(); $("#xPal").classList.remove("open"); window.scrollTo(0, 0); };
    const draw = () => {
      const n = a.cur, q = X.q[n], sec = secOf(n), keys = p.opts.split("");
      a.visited[n] = true;
      $("#xQc").textContent = `${sec.name} · Question ${n} of ${lastQ}`;
      $("#xTabs").innerHTML = p.sections.map(s => {
        let done = 0, tot = 0; for (let k = s.from; k <= s.to; k++) { if (a.given[k]) done++; if (X.q[k]) tot++; }
        return `<button class="btn ${s === sec ? "primary" : "ghost"}" data-sec="${s.from}">${esc(s.name)} <span class="small">${done}/${tot}</span></button>`;
      }).join("") + `<span class="small muted">${Object.keys(a.given).length} answered · ${Object.keys(a.marked).length} marked</span>`;
      $("#xSecName").textContent = sec.name + (sec.neg ? "" : " · no negative marking");
      let grid = "";
      for (let k = sec.from; k <= sec.to; k++) {
        const cls = [a.marked[k] ? "mark" : a.given[k] ? "ans" : a.visited[k] ? "vis" : "", k === n ? "cur" : ""].join(" ");
        grid += X.q[k] ? `<button class="${cls}" data-n="${k}">${k}</button>` : `<button class="miss" disabled title="Not on the exam screen">${k}</button>`;
      }
      $("#xPalGrid").innerHTML = grid;
      const card = `<div class="qcard"><div class="qimg">${qBody(q, `Question ${n}`)}</div>
        <div class="options opt-row ${keys.length === 5 ? "five" : ""}">${keys.map((k, i) => `<button class="opt ${a.given[n] === k ? "sel" : ""}" data-k="${k}"><span class="k">${k}</span><span class="small muted">(${i + 1})</span></button>`).join("")}</div>
        <div class="qnav"><div class="grp"><button class="btn" id="xPrev" ${step(n, -1) ? "" : "disabled"}>← Previous</button><button class="btn ghost" id="xClear" ${a.given[n] ? "" : "disabled"}>Clear response</button></div>
          <div class="grp"><button class="btn ghost" id="xMark">${a.marked[n] ? "★ Unmark" : "☆ Mark for review &amp; next"}</button><button class="btn primary" id="xNext">${step(n, 1) ? "Save &amp; next →" : "Save"}</button></div></div></div>`;
      const set = q.set && X.sets[q.set];
      if (set) {
        const open = (a._open || {})[q.set] !== false;
        $("#xMain").innerHTML = `<details class="card set-card" id="xSetBox" ${open ? "open" : ""}><summary>Questions ${set.from}–${set.to} are based on this <span class="muted small">(tap to hide or show)</span></summary><div class="qimg">${qBody(set, "")}</div></details>${card}`;
        $("#xSetBox").ontoggle = e => { a._open = Object.assign({}, a._open, { [q.set]: e.target.open }); };
        a._ls = q.set;
      } else { $("#xMain").innerHTML = card; a._ls = null; }
      const setAns = k => { const g = Object.assign({}, a.given); if (k) g[n] = k; else Reflect.deleteProperty(g, n); a.given = g; save(); draw(); };
      $$("#xMain .opt").forEach(b => b.onclick = () => setAns(a.given[n] === b.dataset.k ? null : b.dataset.k));
      $("#xClear").onclick = () => setAns(null);
      $("#xPrev").onclick = () => step(n, -1) && go(step(n, -1));
      $("#xNext").onclick = () => step(n, 1) ? go(step(n, 1)) : draw();
      $("#xMark").onclick = () => {
        const m = Object.assign({}, a.marked); if (m[n]) Reflect.deleteProperty(m, n); else m[n] = true; a.marked = m; save();
        if (a.marked[n] && step(n, 1)) go(step(n, 1)); else draw();
      };
      $$("#xPalGrid button").forEach(b => b.onclick = () => go(+b.dataset.n));
      $$("#xTabs [data-sec]").forEach(b => b.onclick = () => go(order.find(k => secOf(k).from === +b.dataset.sec) || +b.dataset.sec));
    };
    $("#xPalT").onclick = () => $("#xPal").classList.toggle("open");
    $("#xsExit").onclick = () => { stop(); save(); location.hash = "xsp"; };
    if ($("#xsResetT")) $("#xsResetT").onclick = () => A.confirm("Reset the timer?", `The clock goes back to ${p.minutes} minutes. Your answers stay.`, "Reset timer", () => { a.used = 0; save(); const t = $("#xsTimer"); if (t) { t.textContent = mmss(p.minutes * 60); t.classList.remove("low"); } });
    wirePause(p, a);
    $("#xsSubmit").onclick = () => {
      let blanks = 0; p.sections.filter(s => s.neg).forEach(s => { for (let k = s.from; k <= s.to; k++) if (!a.given[k]) blanks++; });
      const pen = p.exam === "XAT" && !p.partial && blanks > 8 ? ` ${blanks} Part 1 questions are unanswered: each one after the 8th costs −0.10.` : "";
      A.confirm("Submit this paper?", `You have answered ${Object.keys(a.given).length} of ${order.length} questions.${pen}`, "Submit", finish);
    };
    draw(); runTimer(p, a);
  }

  // ---------- question-by-question review (exam-screen papers) ----------
  async function reviewQs(p, r) {
    const box = document.createElement("div");
    box.className = "card"; box.id = "xsReview";
    view().appendChild(box);
    box.innerHTML = `<p class="muted">Loading the questions for the review…</p>`;
    let data;
    try { data = X && X.id === p.id && X._v === exKey(p) ? X : await window.RealCAT.cachedJSON(p.examData, exKey(p)); }
    catch (e) { box.innerHTML = `<p class="feedback bad">${esc(e.message)}</p>`; return; }
    if (!data) { box.innerHTML = `<p>The question review needs your access token. Add it in <a class="link" href="#cat/setup">Real CAT → Settings</a>.</p>`; return; }
    X = data; X._v = exKey(p);
    const keys = p.opts.split(""), num = k => keys.indexOf(k) + 1;
    const items = [];
    p.sections.forEach(sec => {
      for (let q = sec.from; q <= sec.to; q++) {
        const k = p.ans[q]; if (!k || !data.q[q]) continue;
        const g = r.given[q];
        items.push({ q, sec, g, k, res: !g ? "skip" : g === k ? "right" : "wrong" });
      }
    });
    const count = f => items.filter(i => i.res === f).length;
    const mark = i => i.res === "right" ? "+1" : i.res === "skip" ? "0" : i.sec.neg ? "−0.25" : "0";
    const word = { right: "Right", wrong: "Wrong", skip: "Skipped" };
    let f = count("wrong") ? "wrong" : "all";
    const draw = () => {
      const list = items.filter(i => f === "all" || i.res === f);
      const tab = (id, label) => `<button class="btn ${f === id ? "primary" : "ghost"}" data-f="${id}">${label}</button>`;
      box.innerHTML = `
        <div class="row between wrap"><h2>Review every question</h2><button class="btn ghost" id="xsCopy">Copy my answers</button></div>
        <p class="small muted">Each question with your answer and the correct one. Option 1 in the paper = A, 2 = B, and so on. Key: ${esc(p.source || "")}. Tap a number in the grid above to jump to that question.</p>
        <div class="row gap wrap xs-filter">${tab("wrong", `Wrong (${count("wrong")})`)}${tab("skip", `Skipped (${count("skip")})`)}${tab("right", `Right (${count("right")})`)}${tab("all", `All (${items.length})`)}</div>
        <div class="small" id="xsCopyMsg"></div>
        ${list.map(i => {
          const q = data.q[i.q], set = q.set && data.sets[q.set];
          return `<article class="xs-rev ${i.res}" id="xr-${i.q}">
            <div class="row between wrap xs-rev-head"><b>Q${i.q} · ${esc(i.sec.name)}</b>
              <span class="xs-tag ${i.res}">${word[i.res]} ${mark(i)}</span></div>
            <p class="xs-rev-ans">Your answer: <b>${i.g ? `${i.g} (option ${num(i.g)})` : "not answered"}</b> · Correct: <b>${i.k} (option ${num(i.k)})</b></p>
            ${set ? `<details><summary class="small">Show the passage / set (Q${set.from}–${set.to})</summary><div class="qimg">${qBody(set, "", true)}</div></details>` : ""}
            <div class="qimg">${qBody(q, `Question ${i.q}`, true)}</div>
            ${q.sol ? `<details class="xs-sol"${i.res === "wrong" ? " open" : ""}><summary>Solution</summary><div class="small"><p>${esc(q.sol).replace(/\n{2,}/g, "</p><p>").replace(/\n/g, " ")}</p></div></details>` : ""}
          </article>`;
        }).join("") || `<p class="muted">Nothing here.</p>`}`;
      $$("#xsReview [data-f]").forEach(b => b.onclick = () => { f = b.dataset.f; draw(); });
      $("#xsCopy").onclick = async () => {
        const txt = `${p.title} — my answers (${new Date(r.at).toLocaleDateString()})\n` + p.sections.map(sec => {
          const a = []; for (let q = sec.from; q <= sec.to; q++) if (p.ans[q]) a.push(`${q}${r.given[q] || "-"}`);
          return `${sec.name}: ${a.join(" ")}`;
        }).join("\n");
        try { await navigator.clipboard.writeText(txt); $("#xsCopyMsg").textContent = "Copied. Paste it into your chat with Claude to get explanations."; }
        catch { $("#xsCopyMsg").innerHTML = `<textarea class="xs-copy" rows="6" readonly>${esc(txt)}</textarea>`; }
      };
    };
    draw();
    $$("#view-xsp .xs-cell[data-q]").forEach(c => c.onclick = () => {
      const it = items.find(i => String(i.q) === c.dataset.q); if (!it) return;
      if (f !== "all" && f !== it.res) { f = "all"; draw(); }
      const el = $("#xr-" + c.dataset.q); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function finish() {
    stop();
    const a = S.active, p = paper(a.id);
    const sc = score(p, a.given);
    const rec = { id: a.id, at: Date.now(), given: a.given, used: Math.round(a.used), timed: a.timed, main: sc.main, gk: sc.gk };
    S.attempts.push(rec); S.active = null; save();
    location.hash = "xsp/report/" + rec.at;
  }

  // ---------- report ----------
  async function renderReport(at) {
    const r = S.attempts.find(x => String(x.at) === String(at)); const p = r && paper(r.id);
    if (!p) return renderList();
    const sc = score(p, r.given);
    const secRows = sc.secs.map(s => `<tr><td>${esc(s.name)}</td><td>${s.n}</td><td>${s.c + s.w}</td><td>${s.c}</td><td>${s.w}</td><td>${s.sk}</td><td><b>${r2(s.raw)}</b></td><td>${s.c + s.w ? Math.round(100 * s.c / (s.c + s.w)) + "%" : "–"}</td></tr>`).join("");
    const grid = p.sections.map(s => {
      const cells = []; for (let q = s.from; q <= s.to; q++) {
        const k = p.ans[q]; if (!k) continue; const g = r.given[q];
        const cls = !g ? "sk" : g === k ? "ok" : "bad";
        cells.push(`<span class="xs-cell ${cls}" data-q="${q}" title="Q${q}: yours ${g || "–"}, answer ${k}">${q}<small>${g && g !== k ? g + "→" : ""}${k}</small></span>`);
      }
      return `<h3>${esc(s.name)}</h3><div class="xs-grid">${cells.join("")}</div>`;
    }).join("");
    const xat = p.exam === "XAT";
    view().innerHTML = `
      <h1>${esc(p.title)} · report</h1>
      <div class="kpis">
        <div class="kpi"><div class="v">${sc.main}</div><div class="l">${xat ? `${p.partial ? "Score" : "Part 1 score"} (of ${sc.secs.filter(s => !s.gk).reduce((t, s) => t + s.n, 0)})` : "Score (of 60)"}</div></div>
        ${xat ? `<div class="kpi"><div class="v">${sc.gk}</div><div class="l">GK (not in percentile)</div></div>` : ""}
        ${xat ? `<div class="kpi ${sc.skipPen ? "bad" : ""}"><div class="v">−${sc.skipPen}</div><div class="l">Skip penalty (after 8)</div></div>` : ""}
        <div class="kpi"><div class="v">${mmss(r.used)}</div><div class="l">${r.timed ? "Time used" : "Untimed"}</div></div>
      </div>
      <div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Section</th><th>Qs</th><th>Attempted</th><th>Right</th><th>Wrong</th><th>Skipped</th><th>Score</th><th>Accuracy</th></tr></thead><tbody>${secRows}</tbody></table></div>
        <p class="small muted">${xat ? "XAT percentiles come from the Part 1 total and the sectional scores. As a rough guide from recent years, about 26–30 in Part 1 has been near the 90th percentile and about 36–40 near the 99th; it varies by year, and XLRI also applies sectional cut-offs." : "SNAP is normalised across the three tests. As a rough guide from recent years, about 30–34 of 60 has been near the 90th percentile and about 40–44 near the 99th; it varies by test."}</p></div>
      <div class="card"><div class="row between"><h2>Every question</h2><span class="small"><span class="xs-cell ok">✓</span> right <span class="xs-cell bad">✗</span> wrong (yours→answer) <span class="xs-cell sk">–</span> skipped</span></div>${grid}
        <div class="row gap wrap" style="margin-top:1rem">${p.keyPdf ? `<button class="btn" id="xsKey">Open answer key${p.exam === "SNAP" ? " with explanations" : ""}</button>` : `<button class="btn" id="xsKey">Open paper (answers inside)</button>`}<a class="btn ghost" href="#xsp">Back to papers</a></div>
        <div class="small" id="xsKeyLink"></div></div>`;
    if (p.examData) reviewQs(p, r);
    $("#xsKey").onclick = async () => {
      try { const u = await pdfURL(p.keyPdf || p.pdf); $("#xsKeyLink").innerHTML = u ? `<a class="link" href="${u}" target="_blank" rel="noopener">Open ↗</a>` : `<span class="muted">Not on this device.</span>`; }
      catch (e) { $("#xsKeyLink").innerHTML = `<span class="feedback bad">${esc(e.message)}</span>`; }
    };
  }

  window.XSP = { route, leave };
})();
