/* Section-wise mixes — real XAT (2018–2023) and SNAP (2020–2023) questions, one section at a time, shuffled across
   papers, with the key and the solution after each question. XAT 2024–2026 and SNAP 2024–2025 are kept back as full
   papers (XAT & SNAP screen). The questions are image crops of the papers, so they load from the owner's private repo
   (same token as Real CAT), one pack per section. */
(() => {
  "use strict";
  const A = window.VARCApp;
  const { esc, fmt, fmtShort, pct } = A;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const KEY = "varc.xmix.v1", INDEX = "xmix/index.json", ICACHE = "xmix:index:v1", PVER = "v1";
  const EXAM = {
    XAT: { years: "2018–2023", held: "XAT 2024, 2025 and 2026", mark: "XAT marking: +1, −0.25 for a wrong answer", wrong: -0.25,
      per: { va: 2, dm: 2.5, qa: 2 } },
    SNAP: { years: "2020–2023", held: "SNAP 2024 and 2025", mark: "SNAP marking: +1, −0.25 for a wrong answer", wrong: -0.25,
      per: { ge: 1, qa: 1, lr: 1 } },
  };

  // ---------- state ----------
  const blank = () => ({ attempts: [], active: null, seen: {}, flag: {}, tab: "XAT" });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch { S = blank(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage unavailable */ } };
  let IX = null, SEC = {}, Q = {}, UNIT = {}, loaded = {}, tick = null, last = 0, paused = false;
  const view = () => $("#view-xmix");

  async function loadIndex() {
    if (IX) return IX;
    IX = await window.RealCAT.cachedJSON(INDEX, ICACHE);
    if (IX) SEC = Object.fromEntries(IX.sections.map(s => [s.id, s]));
    return IX;
  }
  async function loadPack(id) {
    if (loaded[id]) return true;
    const s = SEC[id], d = await window.RealCAT.cachedJSON(s.file, `xmix:${id}:${PVER}:${IX.built}`);
    if (!d) return false;
    d.units.forEach((u, i) => u.qs.forEach(q => { q.sec = id; q.exam = s.exam; q.set = u.set; Q[q.id] = q; UNIT[q.id] = `${id}#${i}`; }));
    loaded[id] = d; return true;
  }

  // ---------- helpers ----------
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const imgs = (list, alt = "Question") => (list || []).map(u => `<img src="${u}" alt="${alt}" loading="lazy">`).join("");
  const grade = (ans, g) => !g ? "skip" : g === ans ? "correct" : "wrong";
  const secName = id => SEC[id] ? SEC[id].name : id;

  // answers from full-paper attempts in the XAT & SNAP screen count as "seen" (same papers, same numbers)
  function mockResults() {
    let xs; try { xs = JSON.parse(localStorage.getItem("varc.xsp.v1")) || {}; } catch { xs = {}; }
    const by = {};
    for (const a of xs.attempts || []) if (a && a.given) (by[a.id] = by[a.id] || []).push(a);
    const out = {};
    for (const s of IX.sections) for (const [id, [xp, n, ans]] of Object.entries(s.xp)) {
      for (const a of by[xp] || []) out[id] = { r: grade(ans, a.given[n]), at: a.at || 0, mock: true };
    }
    return out;
  }
  const results = () => Object.assign({}, mockResults(), S.seen);
  function secStats(s, R) {
    const ids = Object.keys(s.xp), done = ids.filter(id => R[id] && R[id].r !== "skip");
    const c = done.filter(id => R[id].r === "correct").length;
    return { n: ids.length, att: done.length, c, w: done.length - c, acc: done.length ? Math.round(c / done.length * 100) : null,
      miss: ids.filter(id => R[id]?.r === "wrong" && !S.flag[id]) };
  }

  // ---------- routing ----------
  function leave() { stopClock(); }
  async function route(h) {
    stopClock(); A.show("xmix");
    const parts = h.split("/");
    if (parts[1] === "XAT" || parts[1] === "SNAP") { S.tab = parts[1]; save(); }
    view().innerHTML = `<h1>Section-wise mixes</h1><p class="muted">Loading…</p>`;
    let ok;
    try { ok = await loadIndex(); } catch (e) { return renderConnect(e.message); }
    if (!ok) return renderConnect();
    if (parts[1] === "report") return renderReport(parts[2]);
    if (parts[1] === "go" && S.active) {
      view().innerHTML = `<h1>${esc(S.active.title)}</h1><p class="muted">Loading the questions…</p>`;
      try { if (!await loadPack(S.active.sec)) return renderConnect(); } catch (e) { return renderConnect(e.message); }
      return openSession();
    }
    renderHome();
  }

  function renderConnect(err) {
    view().innerHTML = `<h1>Section-wise mixes · XAT &amp; SNAP</h1>
      <div class="card"><p>These are real XAT and SNAP questions, so they stay private and load from your private repo — the <b>same connection as Real CAT</b>. Add your access token once on each device (iPad included).</p>
      ${err ? `<p class="bad-t">${esc(err)}</p>` : ""}
      <div class="row gap"><a class="btn primary" href="#cat/setup">Connect GitHub (once per browser)</a><a class="btn ghost" href="#xsp">XAT &amp; SNAP papers</a></div></div>`;
  }

  // ---------- home ----------
  function renderHome() {
    const tab = S.tab, E = EXAM[tab], R = results(), a = S.active;
    const secs = IX.sections.filter(s => s.exam === tab);
    const bar = s => s.acc === null ? `<span class="muted small">not started</span>` :
      `<span class="qw-bar"><i style="width:${s.acc}%" class="${s.acc < 40 ? "bad" : s.acc < 70 ? "mid" : "ok"}"></i></span><span class="small">${s.c}/${s.att} right (${s.acc}%)</span>`;
    const papers = s => [...new Set(s.papers.map(p => p.replace(/^xat-(\d{4}).*/, "$1").replace(/^snap-(\d{4})-(\d)$/, "$1·$2")))].join(", ");
    view().innerHTML = `
      <div class="report-head"><div><h1>Section-wise mixes · XAT &amp; SNAP</h1>
        <p class="muted">Real questions from the older papers, one section at a time and shuffled across years. Untimed practice shows the answer and the solution after every question; the timed run is scored like the exam.</p></div></div>
      ${a ? `<div class="resume"><div><b>Unfinished: ${esc(a.title)}</b><div class="muted small">${a.mode === "timed" ? "Timed · " + fmt(a.remaining) + " left" : "Practice · " + Object.keys(a.checked).length + " of " + a.qids.length + " checked"}</div></div>
        <div class="row gap"><button class="btn" id="xmDiscard">Discard</button><button class="btn primary" id="xmResume">Resume ▶</button></div></div>` : ""}
      <div class="mode-tabs"><button class="mode-tab ${tab === "XAT" ? "active" : ""}" data-tab="XAT">XAT ${EXAM.XAT.years}</button><button class="mode-tab ${tab === "SNAP" ? "active" : ""}" data-tab="SNAP">SNAP ${EXAM.SNAP.years}</button></div>
      <div class="card"><p class="small"><b>${E.held}</b> are kept out of these mixes so you can sit them as <b>full papers</b>: <a class="link" href="#xsp">XAT &amp; SNAP papers →</a></p>
        ${tab === "SNAP" ? `<p class="small muted">SNAP papers are memory-based copies (Prepp), so a few questions or keys can be off. If an answer looks wrong, tap <b>⚑ Flag</b> under it — flagged questions are left out of your future mixes. 2021, 2022 sets 1 &amp; 3 and 2023 set 3 aren't included (scanned or unreadable numbering).</p>` :
          `<p class="small muted">XAT 2019–2023 keys and solutions are Cracku's (unofficial); 2018 and 2021 are Quant-only copies. GK is left out (old current affairs).</p>`}</div>
      <div class="xm-grid">${secs.map(s => { const st = secStats(s, R), per = E.per[s.id.split("-")[1]], nT = 20;
        return `<div class="card xm-sec">
          <h2>${esc(s.name)}</h2><p class="muted small">${esc(s.blurb)}</p>
          <p class="small">${s.n} questions · ${papers(s)}${s.units.some(u => u.length > 1) ? ` · sets stay together` : ""}</p>
          <div class="qw-acc">${bar(st)}</div>
          <div class="xm-act">
            <button class="btn primary" data-go="${s.id}" data-mode="practice" data-n="15">Practise 15 · untimed</button>
            <button class="btn" data-go="${s.id}" data-mode="timed" data-n="${nT}">Timed ${nT} · ${Math.round(nT * per)} min</button>
            <button class="btn ghost" data-miss="${s.id}" ${st.miss.length ? "" : "disabled"}>Redo misses (${st.miss.length})</button>
          </div>
          <p class="muted small">First open downloads ≈ ${s.mb} MB once, then it's stored on this device.</p></div>`; }).join("")}</div>
      ${S.attempts.filter(x => SEC[x.sec]?.exam === tab).length ? `<div class="card"><h2>Your ${tab} mixes</h2>${S.attempts.filter(x => SEC[x.sec]?.exam === tab).slice(0, 25).map(at => `<a class="hist-item" href="#xmix/report/${at.id}"><div><div class="t">${esc(at.title)}</div><div class="muted small">${new Date(at.finishedAt).toLocaleString()} · ${at.mode === "practice" ? "Practice" : "Timed"} · ${fmtShort(at.used)}</div></div><span class="score-pill">${at.c}/${at.n}</span></a>`).join("")}</div>` : ""}`;
    $$("[data-tab]").forEach(b => b.onclick = () => { S.tab = b.dataset.tab; save(); renderHome(); });
    $$("[data-go]").forEach(b => b.onclick = () => start(b.dataset.go, b.dataset.mode, +b.dataset.n, b));
    $$("[data-miss]").forEach(b => b.onclick = () => start(b.dataset.miss, "practice", 0, b, secStats(SEC[b.dataset.miss], results()).miss));
    if (a) {
      $("#xmResume").onclick = () => { location.hash = "xmix/go"; };
      $("#xmDiscard").onclick = () => A.confirm("Discard the unfinished mix?", "Answers in it will be lost.", "Discard", () => { S.active = null; save(); renderHome(); });
    }
  }

  // ---------- building a mix ----------
  // an unfinished mix with nothing answered is simply replaced; otherwise ask first
  const guard = fn => {
    const a = S.active;
    if (!a || (!Object.keys(a.answers).length && !Object.keys(a.checked).length)) { S.active = null; return fn(); }
    A.confirm("Replace your unfinished mix?", `“${a.title}” has answers in it. Starting a new mix discards it.`, "Start new", () => { S.active = null; save(); fn(); });
  };
  async function start(secId, mode, n, btn, only) {
    guard(async () => {
      const s = SEC[secId], label = btn ? btn.textContent : "";
      if (btn) { btn.disabled = true; btn.textContent = loaded[secId] ? "Starting…" : `Loading ${s.mb} MB…`; }
      try { if (!await loadPack(secId)) { renderConnect(); return; } }
      catch (e) { if (btn) { btn.disabled = false; btn.textContent = label; } return A.alert("Couldn't load the questions: " + e.message); }
      const R = results();
      let qids;
      if (only) qids = shuffle(only.filter(id => Q[id]));
      else {
        // unseen units first, then units with a wrong answer, then the rest; sets stay together
        const rank = id => !R[id] ? 0 : R[id].r === "wrong" ? 1 : R[id].r === "skip" ? 2 : 3;
        const units = shuffle(s.units.map(u => u.filter(id => !S.flag[id] && Q[id])).filter(u => u.length))
          .map(u => [u, Math.min(...u.map(rank))]).sort((x, y) => x[1] - y[1]).map(x => x[0]);
        qids = [];
        for (const u of units) { if (qids.length >= n) break; if (qids.length && qids.length + u.length > n + 2) continue; qids.push(...u); }
      }
      if (!qids.length) { if (btn) { btn.disabled = false; btn.textContent = label; } return A.alert("No questions to show here yet."); }
      const per = EXAM[s.exam].per[secId.split("-")[1]], mins = Math.round(qids.length * per);
      S.active = { id: "x" + Date.now().toString(36), sec: secId, mode, qids, idx: 0, answers: {}, marked: {}, visited: {}, checked: {}, time: {}, used: 0, pauses: 0, created: Date.now(),
        title: `${s.exam} ${s.name} · ${only ? "redo misses" : mode === "timed" ? "timed mix" : "mixed practice"} · ${qids.length} Qs${mode === "timed" ? ` · ${mins} min` : ""}`,
        ...(mode === "timed" ? { remaining: mins * 60e3, limit: mins } : {}) };
      save(); location.hash = "xmix/go";
    });
  }

  // ---------- session ----------
  function openSession() {
    const a = S.active; paused = false;
    view().innerHTML = `
      <div class="quizbar cat-bar">
        <div class="qmeta"><span id="xmQc"></span><span class="badge topic-b">${esc(a.title.split(" · ")[0])}</span></div>
        <div class="qctl">
          <span class="timer" id="xmTimer" title="${a.mode === "timed" ? "Time left" : "Time spent"}">00:00</span>
          <button class="btn ghost" id="xmPause">❚❚ Pause</button>
          <button class="btn ghost" id="xmExit">Save &amp; exit</button>
          <button class="btn danger" id="xmSubmit">${a.mode === "timed" ? "Submit" : "Finish"}</button>
          <button class="btn ghost palette-toggle" id="xmPalT" aria-label="Question palette">☰</button>
        </div>
      </div>
      <div class="quiz-layout"><div class="quiz-main" id="xmMain"></div>
        <aside class="palette" id="xmPal"><h3>${a.mode === "timed" ? `Timed · ${a.limit} min` : "Practice"}</h3><div class="pal-grid" id="xmPalGrid"></div>
          <div class="legend"><span><i class="dot ans"></i>${a.mode === "timed" ? "Answered" : "Correct"}</span><span><i class="dot mark"></i>Marked</span><span><i class="dot vis"></i>${a.mode === "timed" ? "Not answered" : "Wrong/skipped"}</span><span><i class="dot"></i>Not visited</span></div>
          <p class="muted small" id="xmQClock"></p>
          ${a.mode === "timed" ? `<p class="muted small">${EXAM[SEC[a.sec].exam].mark}.</p>` : ""}
        </aside></div>
      <div class="pause-overlay hidden" id="xmPauseO"><div class="pause-card"><h2>Paused</h2><p class="muted">Timer stopped and questions hidden.</p>
        <button class="btn primary big" id="xmResumeB">▶ Resume</button><button class="btn ghost" id="xmPauseExit">Save &amp; exit</button></div></div>`;
    $("#xmPause").onclick = () => setPaused(true);
    $("#xmResumeB").onclick = () => setPaused(false);
    $("#xmExit").onclick = $("#xmPauseExit").onclick = () => { stopClock(); save(); location.hash = "xmix"; };
    $("#xmSubmit").onclick = submitPrompt;
    $("#xmPalT").onclick = () => $("#xmPal").classList.toggle("open");
    renderQ(); startClock();
  }
  function startClock() {
    stopClock(); last = Date.now();
    tick = setInterval(() => {
      const a = S.active; if (!a || paused) return;
      const now = Date.now(), d = Math.min(now - last, 5000); last = now;
      const id = a.qids[a.idx]; a.time[id] = (a.time[id] || 0) + d; a.used += d;
      if (a.mode === "timed") { a.remaining -= d; if (a.remaining <= 0) { a.remaining = 0; stopClock(); return A.alert("Time's up — submitted.", finish); } }
      updTimer();
      if (Math.round(a.used / 1000) % 5 === 0) save();
    }, 1000);
  }
  function stopClock() { if (tick) clearInterval(tick); tick = null; }
  function updTimer() {
    const a = S.active, el = $("#xmTimer"); if (!el) return;
    if (a.mode === "timed") { el.textContent = fmt(a.remaining); el.classList.toggle("low", a.remaining < 3 * 60e3); }
    else el.textContent = fmt(a.used);
    const qc = $("#xmQClock"), t = a.time[a.qids[a.idx]] || 0;
    if (qc) { qc.textContent = `This question: ${fmt(t)}`; qc.classList.toggle("bad-t", t > 3 * 60e3); }
  }
  function setPaused(v) { paused = v; last = Date.now(); if (v) S.active.pauses++; $("#xmPauseO").classList.toggle("hidden", !v); save(); }
  document.addEventListener("visibilitychange", () => { if (document.hidden && S.active && tick && !paused) setPaused(true); });

  function solution(q) {
    if (!q.sol?.length) return `<p class="muted small">No worked solution for this one in the source — the key is above.</p>`;
    const by = q.solBy === "Cracku" ? "Solution (Cracku)" : q.solBy === "Prepp" ? "Solution (publisher's explanation)" : "Solution";
    return `<div class="expl dp-expl"><p class="dp-expl-h">${by}</p>${q.sol.map(p => `<p>${esc(p)}</p>`).join("")}</div>`;
  }
  const flagBtn = q => `<button class="btn ghost xm-flag ${S.flag[q.id] ? "on" : ""}" data-flag="${q.id}">${S.flag[q.id] ? "⚑ Flagged — tap to unflag" : "⚑ Flag (key or question looks wrong)"}</button>`;
  function optionsHTML(q, given, checked, interactive) {
    const tag = interactive ? "button" : "div";
    return `<div class="options opt-row ${q.opts.length === 5 ? "five" : ""}">${q.opts.split("").map((k, i) => {
      let cls = given === k ? "sel" : ""; if (checked) cls = k === q.ans ? "correct" : given === k ? "wrong" : "";
      return `<${tag} class="opt ${cls}" data-k="${k}" ${interactive && checked ? "disabled" : ""}><span class="k">${k}</span>${q.exam === "SNAP" ? `<span class="small muted">(${"abcd"[i]})</span>` : ""}</${tag}>`; }).join("")}</div>`;
  }
  const setBox = (q, a) => {
    if (!q.set) return "";
    const n = a ? a.qids.filter(id => Q[id]?.set === q.set).length : 0;
    return `<details class="xm-set" open><summary><b>Directions / passage for ${esc(q.set.label)}</b>${n > 1 ? `<span class="muted small"> · ${n} questions of this set are in your mix, one after another</span>` : ""}</summary><div class="qimg qp-stem">${imgs(q.set.img, "Passage")}</div></details>`;
  };
  function renderQ() {
    const a = S.active, id = a.qids[a.idx], q = Q[id];
    if (!q) { a.qids = a.qids.filter(x => Q[x]); a.idx = Math.min(a.idx, a.qids.length - 1); save(); if (!a.qids.length) { S.active = null; save(); location.hash = "xmix"; return; } return renderQ(); }
    a.visited[id] = true;
    const checked = a.mode === "practice" && a.checked[id], given = a.answers[id], res = checked ? grade(q.ans, given) : null;
    $("#xmQc").textContent = `Question ${a.idx + 1} of ${a.qids.length}`;
    updTimer();
    let body = `<p class="muted small qw-src">${esc(q.src)}</p>${setBox(q, a)}<div class="qimg qp-stem">${imgs(q.img)}</div>
      <p class="muted small qp-hint">The options are in the question above${q.exam === "SNAP" ? " ((a)–(d) → A–D)" : ""} — pick the letter:</p>`;
    body += optionsHTML(q, given, checked, true);
    if (checked) {
      body += `<div class="feedback ${res === "correct" ? "fb-ok" : "fb-no"}" id="xmFeedback">
        <div class="row between">${res === "correct" ? `<span class="verdict c">✓ Correct</span>` : res === "wrong" ? `<span class="verdict w">✗ Wrong</span>` : `<span class="verdict s">Not answered</span>`}
        <span>Answer: <b>${esc(q.ans)}</b>${res === "wrong" ? ` · yours: <b>${esc(given)}</b>` : ""}</span></div>
        ${solution(q)}<p>${flagBtn(q)}</p></div>`;
    }
    const lastQ = a.idx === a.qids.length - 1;
    body += `<div class="qnav"><div class="grp"><button class="btn" id="xmPrev" ${a.idx === 0 ? "disabled" : ""}>← Previous</button>${checked ? "" : `<button class="btn ghost" id="xmClear">Clear</button>`}</div>
      <div class="grp">${a.mode === "practice"
        ? (checked ? "" : `<button class="btn primary" id="xmCheck">Check answer</button>`) + `<button class="btn ${checked ? "primary" : ""}" id="xmNext">${lastQ ? "Finish" : "Next →"}</button>`
        : `<button class="btn ghost" id="xmMark">${a.marked[id] ? "★ Unmark" : "☆ Mark for review"}</button><button class="btn primary" id="xmNext">${lastQ ? "Save" : "Save & next →"}</button>`}</div></div>`;
    $("#xmMain").innerHTML = `<div class="qcard qp-card">${body}</div>`;
    $$("#xmMain .opt").forEach(b => b.onclick = () => { if (checked) return; a.answers[id] = a.answers[id] === b.dataset.k ? undefined : b.dataset.k; if (!a.answers[id]) delete a.answers[id]; save(); renderQ(); });
    $("#xmPrev").onclick = () => go(a.idx - 1);
    $("#xmNext").onclick = () => lastQ ? submitPrompt() : go(a.idx + 1);
    if ($("#xmClear")) $("#xmClear").onclick = () => { delete a.answers[id]; save(); renderQ(); };
    if ($("#xmMark")) $("#xmMark").onclick = () => { a.marked[id] = !a.marked[id]; save(); a.marked[id] && !lastQ ? go(a.idx + 1) : renderQ(); };
    if ($("#xmCheck")) $("#xmCheck").onclick = () => {
      const doCheck = () => { a.checked[id] = true; S.seen[id] = { r: grade(q.ans, a.answers[id]), at: Date.now() }; save(); renderQ(); const fb = $("#xmFeedback"); if (fb) fb.scrollIntoView({ behavior: "smooth", block: "nearest" }); };
      if (!a.answers[id]) return A.confirm("Reveal without answering?", "This question will count as skipped.", "Show answer", doCheck);
      doCheck();
    };
    renderPal();
  }
  // re-rendering after an option tap keeps the scroll position; moving to another question goes back to its top
  function go(i) {
    const a = S.active; if (i < 0 || i >= a.qids.length) return; a.idx = i; save(); renderQ(); $("#xmPal").classList.remove("open");
    const m = $("#xmMain"); if (m && m.getBoundingClientRect().top < (($("#view-xmix .quizbar") || m).getBoundingClientRect().bottom)) window.scrollTo({ top: window.scrollY + m.getBoundingClientRect().top - (($("#view-xmix .quizbar") || m).getBoundingClientRect().bottom + 8) });
  }
  function renderPal() {
    const a = S.active;
    $("#xmPalGrid").innerHTML = a.qids.map((id, i) => {
      let cls = a.marked[id] ? "mark" : a.answers[id] ? "ans" : a.visited[id] ? "vis" : "";
      if (a.mode === "practice" && a.checked[id]) cls = grade(Q[id].ans, a.answers[id]) === "correct" ? "ans" : "vis";
      return `<button class="${cls} ${i === a.idx ? "cur" : ""}" data-i="${i}">${i + 1}</button>`;
    }).join("");
    $$("#xmPalGrid button").forEach(b => b.onclick = () => go(+b.dataset.i));
  }
  function submitPrompt() {
    const a = S.active, n = a.qids.filter(id => a.answers[id]).length;
    if (a.mode === "timed") A.confirm("Submit?", `${n} of ${a.qids.length} answered · ${fmt(a.remaining)} left.`, "Submit", finish);
    else A.confirm("Finish this mix?", `${Object.keys(a.checked).length} of ${a.qids.length} checked. Unchecked answers are graded too; untouched ones don't count.`, "Finish", finish);
  }
  function finish() {
    const a = S.active; stopClock();
    const wrong = EXAM[SEC[a.sec].exam].wrong;
    const ids = a.mode === "practice" ? a.qids.filter(id => a.checked[id] || a.answers[id]) : a.qids;
    const rs = ids.map(id => { const q = Q[id], given = a.answers[id] || null, r = grade(q.ans, given); return { id, given, ans: q.ans, result: r, marks: r === "correct" ? 1 : r === "wrong" ? wrong : 0, time: a.time[id] || 0 }; });
    for (const r of rs) S.seen[r.id] = { r: r.result, at: Date.now() };
    const c = rs.filter(r => r.result === "correct").length;
    const rec = { id: a.id, sec: a.sec, mode: a.mode, title: a.title, limit: a.limit, finishedAt: Date.now(), used: a.used, results: rs, c, n: rs.length,
      score: Math.round(rs.reduce((x, r) => x + r.marks, 0) * 100) / 100 };
    S.attempts.unshift(rec); S.attempts = S.attempts.slice(0, 80); S.active = null; save();
    history.replaceState(null, "", "#xmix/report/" + rec.id);
    renderReport(rec.id);
  }

  // ---------- report ----------
  async function renderReport(id) {
    stopClock(); A.show("xmix");
    const rec = S.attempts.find(x => x.id === id);
    if (!rec) { view().innerHTML = `<div class="card empty">Report not found. <a href="#xmix">Back</a></div>`; return; }
    try { await loadPack(rec.sec); } catch { /* the report still shows the keys */ }
    const R = rec.results, cnt = f => R.filter(r => r.result === f).length, att = cnt("correct") + cnt("wrong");
    const exam = SEC[rec.sec]?.exam || "XAT";
    view().innerHTML = `
      <div class="report-head"><div><h1>${esc(rec.title)}</h1><p class="muted">${rec.mode === "timed" ? `Timed · ${rec.limit} min · ${exam} marking` : "Practice"} · ${new Date(rec.finishedAt).toLocaleString()}</p></div>
        <div class="report-actions"><a class="btn" href="#xmix/${exam}">Mixes home</a></div></div>
      <div class="kpis">
        ${rec.mode === "timed" ? `<div class="kpi"><div class="v">${rec.score}<span class="muted" style="font-size:1rem"> / ${R.length}</span></div><div class="l">Score (+1 / −0.25)</div></div>` : ""}
        <div class="kpi ${att && cnt("correct") / att >= .75 ? "good" : att && cnt("correct") / att < .5 ? "bad" : ""}"><div class="v">${att ? pct(cnt("correct"), att) + "%" : "–"}</div><div class="l">Accuracy</div></div>
        <div class="kpi good"><div class="v">${cnt("correct")}</div><div class="l">Correct</div></div>
        <div class="kpi bad"><div class="v">${cnt("wrong")}</div><div class="l">Wrong</div></div>
        <div class="kpi"><div class="v">${cnt("skip")}</div><div class="l">Skipped</div></div>
        <div class="kpi"><div class="v">${fmt(rec.used)}</div><div class="l">Time · ${R.length ? fmtShort(rec.used / R.length) : "–"} per Q</div></div>
      </div>
      <div class="card"><h2>Answers</h2><p class="muted small">Tap a question to see it again with the key and the solution.</p>
        <div class="filters"><button class="active" data-f="all">All (${R.length})</button><button data-f="wrong">Wrong (${cnt("wrong")})</button><button data-f="skip">Skipped (${cnt("skip")})</button><button data-f="correct">Correct (${cnt("correct")})</button></div>
        <div id="xmReview">${R.map((r, i) => { const q = Q[r.id]; return `<details class="review r-${r.result}" data-res="${r.result}" data-id="${r.id}">
          <summary class="review-head"><div class="tags"><b>Q${i + 1}</b><span class="badge">${esc(q ? q.src : r.id)}</span></div>
          <div class="tags">${r.result === "correct" ? '<span class="verdict c">✓</span>' : r.result === "wrong" ? '<span class="verdict w">✗</span>' : '<span class="verdict s">—</span>'}<span class="muted">Yours: <b>${r.given ? esc(r.given) : "—"}</b> · Key: <b>${esc(r.ans)}</b> · ⏱ ${fmtShort(r.time)}</span></div></summary>
          <div class="rv-body"></div></details>`; }).join("") || `<p class="muted">No answered questions in this mix.</p>`}</div></div>`;
    $$(".filters button").forEach(b => b.onclick = () => {
      $$(".filters button").forEach(x => x.classList.toggle("active", x === b));
      $$("#xmReview .review").forEach(d => d.classList.toggle("hidden", b.dataset.f !== "all" && d.dataset.res !== b.dataset.f));
    });
    $$("#xmReview details").forEach(d => d.addEventListener("toggle", () => {
      const body = $(".rv-body", d), q = Q[d.dataset.id]; if (!d.open || body.dataset.done || !q) return;
      const r = R.find(x => x.id === q.id);
      body.innerHTML = `${q.set ? `<details class="xm-set"><summary><b>Directions / passage for ${esc(q.set.label)}</b></summary><div class="qimg qp-stem">${imgs(q.set.img, "Passage")}</div></details>` : ""}<div class="qimg qp-stem">${imgs(q.img)}</div>${optionsHTML(q, r.given, true, false)}${solution(q)}<p>${flagBtn(q)}</p>`;
      body.dataset.done = 1;
    }));
  }

  // flag / unflag a question (left out of future mixes)
  document.addEventListener("click", e => {
    const b = e.target.closest("#view-xmix [data-flag]"); if (!b) return;
    const id = b.dataset.flag; if (S.flag[id]) delete S.flag[id]; else S.flag[id] = Date.now(); save();
    b.classList.toggle("on", !!S.flag[id]); b.textContent = S.flag[id] ? "⚑ Flagged — tap to unflag" : "⚑ Flag (key or question looks wrong)";
  });
  // the SNAP crops are cut at 2× page scale: show them at a steady size (narrow crops must not be blown up)
  document.addEventListener("load", e => {
    const img = e.target; if (img.tagName !== "IMG" || !img.closest("#view-xmix .qimg")) return;
    img.style.width = Math.round(img.naturalWidth * 0.75) + "px"; img.style.maxWidth = "100%"; img.style.margin = "0";
  }, true);
  // tap an image to view it full size
  document.addEventListener("click", e => {
    const img = e.target.closest("#view-xmix .qimg img"); if (!img) return;
    const o = document.createElement("div"); o.className = "zoom";
    o.innerHTML = `<button class="btn" aria-label="Close">✕ Close</button><div class="zoom-inner"><img src="${img.src}" alt=""></div>`;
    o.onclick = ev => { if (ev.target === o || ev.target.tagName === "BUTTON") o.remove(); };
    document.body.appendChild(o);
  });
  document.addEventListener("keydown", e => {
    if (!tick || !S.active || e.target.tagName === "INPUT" || !$("#modal").classList.contains("hidden") || $("#view-xmix").classList.contains("hidden")) return;
    if (e.key.toLowerCase() === "p") return setPaused(!paused);
    if (paused) return;
    const k = e.key.toUpperCase();
    if (k.length === 1 && "ABCDE".includes(k)) { const b = $(`#xmMain .opt[data-k="${k}"]`); if (b) b.click(); }
    else if (e.key === "ArrowRight") go(S.active.idx + 1);
    else if (e.key === "ArrowLeft") go(S.active.idx - 1);
  });
  window.addEventListener("beforeunload", save);
  window.XMIX = { route, leave };
})();
