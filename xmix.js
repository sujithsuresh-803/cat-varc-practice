/* XAT & SNAP mixes — real questions from every XAT and SNAP paper except 2025 and 2026 (kept back as full papers), shuffled
   across years. Three ways in:
   1. Mocks at the real size: a full mixed paper (XAT Part 1 = 75 Qs / 170 min; SNAP 2026 pattern = 50 Qs / 50 min
      without the Ethics section) or one section at its real size and time. Topic counts follow a real paper.
   2. Section practice: 15 mixed questions, untimed, key + explanation after each.
   3. Topic drills (weak spots) per section: learn-first primer, untimed practice, timed 10.
   The questions are image crops of the papers, so they load from the owner's private repo (same token as Real CAT),
   one pack per section. */
(() => {
  "use strict";
  const A = window.VARCApp;
  const { esc, fmt, fmtShort, pct } = A;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const KEY = "varc.xmix.v1", INDEX = "xmix/index.json", ICACHE = "xmix:index:v5", PVER = "v5";
  const P = () => window.XPRIMERS || {};
  const EXAM = {
    XAT: { order: ["xat-qa", "xat-dm", "xat-va"], real: { "xat-qa": 28, "xat-dm": 21, "xat-va": 26 }, total: 170, wrong: -0.25,
      held: "XAT 2025 and 2026", note: "Part 1 is 75 questions in 170 minutes (Quant & DI 28, Decision Making 21, Verbal & Logical Ability 26). Marking +1, −0.25, and −0.10 for every unattempted question after the first 8.",
      src: "XAT 2018–2024 keys are Cracku's (unofficial). GK is left out." },
    SNAP: { order: ["snap-ge", "snap-qa", "snap-lr"], real: { "snap-ge": 10, "snap-qa": 20, "snap-lr": 20 }, total: 50, wrong: -0.25,
      held: "SNAP 2025", note: "Your SNAP (19 Dec) follows the 2026 pattern: English 10, Quant/DI/DS 20, Reasoning 20 and a new Ethics section of 10 — that one isn't in the old papers, so the mock is 50 questions in 50 minutes. Marking +1, −0.25.",
      src: "SNAP 2018, 2022 and 2023 from Cracku's copies with Cracku keys and worked solutions (2024, SIBM's mock and 2025 are kept for full papers). Tap ⚑ Flag under any question that looks wrong and it leaves your mixes." },
  };
  const minsFor = (exam, sec, n) => { const E = EXAM[exam], tot = Object.values(E.real).reduce((a, b) => a + b, 0); return Math.max(1, Math.round(n * E.total / tot)); };
  const QW = { "q-logs": "logs", "q-arith": "arith", "q-stats": "stats", "q-prog": "prog", "q-ineq": "ineq", "q-geo": "geo", "q-alg": "alg", "q-num": "num", "q-pnc": "pnc" };
  const QNAME = { "q-logs": "Logs & indices", "q-arith": "Arithmetic", "q-stats": "Averages & statistics", "q-prog": "Progressions", "q-ineq": "Inequalities", "q-geo": "Geometry", "q-alg": "Algebra", "q-num": "Number system", "q-pnc": "P&C, probability & sets" };
  const GROUP = { rc: "Reading comprehension", cr: "Critical reasoning", va: "Verbal ability", vocab: "Vocabulary & grammar", dm: "Decision making", di: "Data interpretation", ge: "English", lr: "Reasoning" };

  // ---------- state ----------
  const blank = () => ({ attempts: [], active: null, seen: {}, flag: {}, tab: "XAT" });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch { S = blank(); }
  if (S.active && !S.active.secs) S.active = null;           // pre-v2 session format
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage unavailable */ } };
  let IX = null, SEC = {}, Q = {}, loaded = {}, tick = null, last = 0, paused = false;
  const view = () => $("#view-xmix");

  async function loadIndex() {
    if (IX) return IX;
    IX = await window.RealCAT.cachedJSON(INDEX, ICACHE);
    if (IX) SEC = Object.fromEntries(IX.sections.map(s => [s.id, s]));
    return IX;
  }
  async function loadPack(id, onStep) {
    if (loaded[id]) return true;
    const s = SEC[id]; if (onStep) onStep(s);
    const d = await window.RealCAT.cachedJSON(s.file, `xmix:${id}:${PVER}:${IX.built}`);
    if (!d) return false;
    d.units.forEach(u => u.qs.forEach(q => { q.sec = id; q.exam = s.exam; q.set = u.set; Q[q.id] = q; }));
    loaded[id] = d; return true;
  }
  async function loadAll(ids, btn) {
    const label = btn ? btn.textContent : "";
    try {
      for (const id of ids) if (!await loadPack(id, s => { if (btn) { btn.disabled = true; btn.textContent = `Loading ${s.name} (${s.mb} MB)…`; } })) { renderConnect(); return false; }
      return true;
    } catch (e) { A.alert("Couldn't load the questions: " + e.message); return false; }
    finally { if (btn) { btn.disabled = false; btn.textContent = label; } }
  }

  // ---------- helpers ----------
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const imgs = (list, alt = "Question") => (list || []).map(u => `<img src="${u}" alt="${alt}" loading="lazy">`).join("");
  const grade = (ans, g) => !g ? "skip" : g === ans ? "correct" : "wrong";
  const tagOf = id => { for (const s of IX.sections) if (s.tags[id]) return s.tags[id]; return ["", ""]; };
  const secOfId = id => IX.sections.find(s => s.xp[id]);
  const subKey = label => (P()[label] || {}).key || encodeURIComponent(label);
  const labelOfKey = k => Object.keys(P()).find(l => P()[l].key === k) || decodeURIComponent(k);

  // answers from full-paper attempts in the XAT & SNAP screen count as "seen" (same papers, same numbers)
  function mockResults() {
    let xs; try { xs = JSON.parse(localStorage.getItem("varc.xsp.v1")) || {}; } catch { xs = {}; }
    const by = {};
    for (const a of xs.attempts || []) if (a && a.given) (by[a.id] = by[a.id] || []).push(a);
    const out = {};
    for (const s of IX.sections) for (const [id, [xp, n, ans]] of Object.entries(s.xp)) for (const a of by[xp] || []) out[id] = { r: grade(ans, a.given[n]), at: a.at || 0, mock: true };
    return out;
  }
  const results = () => Object.assign({}, mockResults(), S.seen);
  function stats(ids, R) {
    const done = ids.filter(id => R[id] && R[id].r !== "skip"), c = done.filter(id => R[id].r === "correct").length;
    return { n: ids.length, att: done.length, c, w: done.length - c, acc: done.length ? Math.round(c / done.length * 100) : null, miss: ids.filter(id => R[id]?.r === "wrong" && !S.flag[id]) };
  }
  const bar = s => s.acc === null ? `<span class="muted small">not started</span>` :
    `<span class="qw-bar"><i style="width:${s.acc}%" class="${s.acc < 40 ? "bad" : s.acc < 70 ? "mid" : "ok"}"></i></span><span class="small">${s.c}/${s.att} right (${s.acc}%)</span>`;

  // ---------- routing ----------
  function leave() { stopClock(); }
  async function route(h) {
    stopClock(); A.show("xmix");
    const parts = h.split("/");
    if (parts[1] === "XAT" || parts[1] === "SNAP") { S.tab = parts[1]; save(); }
    if (parts[1] === "learn") return renderLearn(parts[2], parts[3]);         // primers work without the private packs
    view().innerHTML = `<h1>XAT &amp; SNAP mixes</h1><p class="muted">Loading…</p>`;
    let ok;
    try { ok = await loadIndex(); } catch (e) { return renderConnect(e.message); }
    if (!ok) return renderConnect();
    if (parts[1] === "report") return renderReport(parts[2]);
    if (parts[1] === "topics" && SEC[parts[2]]) return renderTopics(parts[2]);
    if (parts[1] === "go" && S.active) {
      view().innerHTML = `<h1>${esc(S.active.title)}</h1><p class="muted">Loading the questions…</p>`;
      try { for (const id of S.active.secs) if (!await loadPack(id)) return renderConnect(); } catch (e) { return renderConnect(e.message); }
      return openSession();
    }
    renderHome();
  }

  function renderConnect(err) {
    view().innerHTML = `<h1>XAT &amp; SNAP mixes</h1>
      <div class="card"><p>These are real XAT and SNAP questions, so they stay private and load from your private repo — the <b>same connection as Real CAT</b>. Add your access token once on each device (iPad included).</p>
      ${err ? `<p class="bad-t">${esc(err)}</p>` : ""}
      <div class="row gap"><a class="btn primary" href="#cat/setup">Connect GitHub (once per browser)</a><a class="btn ghost" href="#xsp">XAT &amp; SNAP papers</a></div></div>`;
  }

  // ---------- home ----------
  function resumeBox() {
    const a = S.active; if (!a) return "";
    return `<div class="resume"><div><b>Unfinished: ${esc(a.title)}</b><div class="muted small">${a.mode === "timed" ? "Timed · " + fmt(a.remaining) + " left" : "Practice · " + Object.keys(a.checked).length + " of " + a.qids.length + " checked"}</div></div>
      <div class="row gap"><button class="btn" id="xmDiscard">Discard</button><button class="btn primary" id="xmResume">Resume ▶</button></div></div>`;
  }
  function wireResume(again) {
    if (!S.active) return;
    $("#xmResume").onclick = () => { location.hash = "xmix/go"; };
    $("#xmDiscard").onclick = () => A.confirm("Discard the unfinished session?", "Answers in it will be lost.", "Discard", () => { S.active = null; save(); again(); });
  }
  function renderHome() {
    const tab = S.tab, E = EXAM[tab], R = results();
    const secs = E.order.map(id => SEC[id]).filter(Boolean);
    const total = secs.reduce((a, s) => a + E.real[s.id], 0);
    const papers = s => [...new Set(s.papers.map(p => p.replace(/^xat-(\d{4}).*/, "$1").replace(/^snap-(\d{4})-(\d)$/, "$1·$2")))].join(", ");
    const hist = S.attempts.filter(x => x.exam === tab);
    view().innerHTML = `
      <div class="report-head"><div><h1>XAT &amp; SNAP mixes</h1>
        <p class="muted">Real questions from every paper except ${E.held}, shuffled across years. Take a mock at the real size and time, practise a section with the answer and explanation after each question, or drill your weak topics.</p></div></div>
      ${resumeBox()}
      <div class="mode-tabs"><button class="mode-tab ${tab === "XAT" ? "active" : ""}" data-tab="XAT">XAT</button><button class="mode-tab ${tab === "SNAP" ? "active" : ""}" data-tab="SNAP">SNAP</button></div>
      <div class="card xm-mock"><div class="row between wrap"><div><h2>Full mixed mock · ${total} questions · ${E.total} min</h2>
        <p class="small">${esc(E.note)}</p></div>
        <button class="btn primary big" id="xmFull">▶ Start full mock</button></div>
        <p class="muted small">Sections in the real order (${secs.map(s => `${esc(s.name)} ${E.real[s.id]}`).join(" → ")}); topic counts copy a real paper. Answers and explanations come in the report. ${E.held} ${E.held.includes(" and ") ? "are" : "is"} kept back so you can still sit ${E.held.includes(" and ") ? "them as full papers" : "it as a full paper"}: <a class="link" href="#xsp">XAT &amp; SNAP papers →</a></p></div>
      <div class="xm-grid">${secs.map(s => { const st = stats(Object.keys(s.xp), R), n = E.real[s.id];
        return `<div class="card xm-sec">
          <h2>${esc(s.name)}</h2><p class="muted small">${esc(s.blurb)}</p>
          <p class="small">${s.n} questions · ${papers(s)}</p>
          <div class="qw-acc">${bar(st)}</div>
          <div class="xm-act">
            <button class="btn primary" data-mock="${s.id}">Sectional mock · ${n} Qs · ${minsFor(tab, s.id, n)} min</button>
            <button class="btn" data-go="${s.id}">Practise 15 · untimed, answer after each</button>
            <a class="btn" href="#xmix/topics/${s.id}">Weak spots by topic →</a>
            <button class="btn ghost" data-miss="${s.id}" ${st.miss.length ? "" : "disabled"}>Redo misses (${st.miss.length})</button>
          </div>
          <p class="muted small">First open downloads ≈ ${s.mb} MB once, then it's stored on this device.</p></div>`; }).join("")}</div>
      <p class="muted small">${esc(E.src)}</p>
      ${hist.length ? `<div class="card"><h2>Your ${tab} sessions</h2>${hist.slice(0, 25).map(at => `<a class="hist-item" href="#xmix/report/${at.id}"><div><div class="t">${esc(at.title)}</div><div class="muted small">${new Date(at.finishedAt).toLocaleString()} · ${at.mode === "practice" ? "Practice" : "Timed"} · ${fmtShort(at.used)}</div></div><span class="score-pill">${at.mode === "timed" ? at.score : at.c}/${at.n}</span></a>`).join("")}</div>` : ""}`;
    $$("[data-tab]").forEach(b => b.onclick = () => { S.tab = b.dataset.tab; save(); renderHome(); });
    $("#xmFull").onclick = e => startMock(E.order, e.currentTarget, true);
    $$("[data-mock]").forEach(b => b.onclick = () => startMock([b.dataset.mock], b, false));
    $$("[data-go]").forEach(b => b.onclick = () => startMix(b.dataset.go, b));
    $$("[data-miss]").forEach(b => b.onclick = () => startList(b.dataset.miss, stats(Object.keys(SEC[b.dataset.miss].xp), results()).miss, "practice", "redo misses", b));
    wireResume(renderHome);
  }

  // ---------- topics (weak spots) ----------
  function topicRows(secId) {
    const s = SEC[secId], by = {};
    for (const id of Object.keys(s.xp)) { const [t, sub] = s.tags[id] || ["", "Other"]; if (S.flag[id]) continue; ((by[t] = by[t] || {})[sub] = by[t][sub] || []).push(id); }
    return by;
  }
  function renderTopics(secId) {
    const s = SEC[secId], R = results(), by = topicRows(secId), exam = s.exam;
    const rows = Object.entries(by).sort(([a], [b]) => (a.startsWith("q-") ? 1 : 0) - (b.startsWith("q-") ? 1 : 0)).map(([t, subs]) => {
      const isQ = t.startsWith("q-");
      const head = isQ ? `${QNAME[t] || t} <span class="muted small">· also in <a class="link" href="#qweak/learn/${QW[t]}">Quant weak spots</a></span>` : esc(GROUP[t] || t);
      return `<div class="xm-tgroup"><div class="dp-slot-h">${head}</div>${Object.entries(subs).sort((x, y) => y[1].length - x[1].length).map(([sub, ids]) => {
        const st = stats(ids, R), learn = isQ ? `#qweak/learn/${QW[t]}` : P()[sub] ? `#xmix/learn/${subKey(sub)}/${secId}` : "";
        return `<div class="qw-row ${st.acc !== null && st.att >= 3 && st.acc < 50 ? "weak" : ""}">
          <span class="qw-num">${ids.length}</span><span class="qw-name"><b>${esc(sub)}</b></span>
          <span class="qw-acc">${bar(st)}</span>
          <span class="qw-act">${learn ? `<a class="btn ghost" href="${learn}">Learn</a>` : ""}<button class="btn" data-tp="${esc(sub)}">Practise</button><button class="btn ghost" data-tt="${esc(sub)}">Timed ${Math.min(10, ids.length)}</button></span></div>`; }).join("")}</div>`;
    }).join("");
    const all = Object.values(by).flatMap(x => Object.entries(x)).filter(([, ids]) => stats(ids, R).att >= 3).sort((x, y) => stats(x[1], R).acc - stats(y[1], R).acc).slice(0, 2);
    view().innerHTML = `
      <div class="report-head"><div><p class="muted small"><a class="link" href="#xmix/${exam}">← ${exam} mixes</a></p><h1>${esc(s.name)} · weak spots</h1>
        <p class="muted">Every ${exam} question in this section (all papers except 2025 and 2026), sorted by topic. Learn the topic, then practise the real questions — answer and explanation after each — or take a timed 10.</p></div></div>
      ${resumeBox()}
      ${all.length ? `<div class="card"><div class="row between wrap"><div><b>Your two weakest topics here:</b> ${all.map(([sub, ids]) => `${esc(sub)} (${stats(ids, R).acc}%)`).join(" and ")}</div><button class="btn primary" id="xmWeak">Drill them · timed 12</button></div></div>` : ""}
      <div class="card"><p class="muted small">Number = questions in the topic. Accuracy counts your practice here, your mocks, and full papers taken in the XAT &amp; SNAP screen. Red rows: under 50% after at least 3 answers.</p>
        <div class="qw-map">${rows}</div></div>`;
    const pool = sub => Object.values(by).flatMap(x => x[sub] || []);
    $$("[data-tp]").forEach(b => b.onclick = () => startList(secId, prioritise(pool(b.dataset.tp)), "practice", b.dataset.tp, b));
    $$("[data-tt]").forEach(b => b.onclick = () => startList(secId, pickUnits(secId, pool(b.dataset.tt), 10), "timed", `timed · ${b.dataset.tt}`, b));
    if ($("#xmWeak")) $("#xmWeak").onclick = e => startList(secId, pickUnits(secId, all.flatMap(([, ids]) => ids), 12), "timed", "weakest topics", e.currentTarget);
    wireResume(() => renderTopics(secId));
  }

  function renderLearn(key, secId) {
    const label = labelOfKey(key), t = P()[label];
    if (!t) { view().innerHTML = `<div class="card empty">Primer not found. <a href="#xmix">Back</a></div>`; return; }
    const sibs = Object.keys(P()).filter(l => P()[l].area === t.area), i = sibs.indexOf(label);
    const back = secId ? `#xmix/topics/${secId}` : "#xmix";
    view().innerHTML = `
      <div class="report-head"><div><p class="muted small">${esc(t.area)} · topic ${i + 1} of ${sibs.length} · <a class="link" href="${back}">All topics</a></p><h1>${esc(label)}</h1>
        <p class="muted">${esc(t.what)}</p></div>
        <div class="report-actions">${secId ? `<button class="btn primary" id="xmLGo">Practise the real questions →</button>` : ""}</div></div>
      <div class="grid-2">
        <div class="card qw-learn"><h2>Know these cold</h2><ul>${t.know.map(k => `<li>${esc(k)}</li>`).join("")}</ul></div>
        <div class="card qw-learn"><h2>Method</h2><ol>${t.method.map(k => `<li>${esc(k)}</li>`).join("")}</ol>
          <h2>Traps</h2><ul>${t.traps.map(k => `<li>${esc(k)}</li>`).join("")}</ul>
          <h2>Worked example</h2><p><b>${esc(t.ex[0])}</b></p>${t.ex.slice(1).map(p => `<p>${esc(p)}</p>`).join("")}</div>
      </div>
      <div class="row between"><span>${i ? `<a class="link" href="#xmix/learn/${P()[sibs[i - 1]].key}${secId ? "/" + secId : ""}">← ${esc(sibs[i - 1])}</a>` : ""}</span><span>${i < sibs.length - 1 ? `<a class="link" href="#xmix/learn/${P()[sibs[i + 1]].key}${secId ? "/" + secId : ""}">${esc(sibs[i + 1])} →</a>` : ""}</span></div>`;
    if (secId) $("#xmLGo").onclick = async () => {
      try { if (!await loadIndex()) return renderConnect(); } catch (e) { return renderConnect(e.message); }
      const by = topicRows(secId), ids = Object.values(by).flatMap(x => x[label] || []);
      if (!ids.length) return A.alert("No questions with this topic in this section.");
      startList(secId, prioritise(ids), "practice", label, $("#xmLGo"));
    };
  }

  // ---------- building sessions ----------
  // an unfinished session with nothing answered is simply replaced; otherwise ask first
  const guard = fn => {
    const a = S.active;
    if (!a || (!Object.keys(a.answers).length && !Object.keys(a.checked).length)) { S.active = null; return fn(); }
    A.confirm("Replace your unfinished session?", `“${a.title}” has answers in it. Starting a new one discards it.`, "Start new", () => { S.active = null; save(); fn(); });
  };
  const rankOf = R => id => !R[id] ? 0 : R[id].r === "wrong" ? 1 : R[id].r === "skip" ? 2 : 3;
  function prioritise(ids) { const rk = rankOf(results()); return shuffle(ids.filter(id => !S.flag[id])).sort((a, b) => rk(a) - rk(b)); }
  // units (sets stay together) from a pool of ids: unseen first, then wrong, then the rest; stop at n
  function unitsOf(secId, ids) {
    const keep = new Set(ids.filter(id => !S.flag[id])), rk = rankOf(results());
    return shuffle(SEC[secId].units.map(u => u.filter(id => keep.has(id))).filter(u => u.length)).map(u => [u, Math.min(...u.map(rk))]).sort((x, y) => x[1] - y[1]).map(x => x[0]);
  }
  function fill(units, n, out = []) {
    for (const u of units) { if (out.length >= n) break; if (out.includes(u[0])) continue; if (out.length + u.length > n) continue; out.push(...u); }
    return out;
  }
  const pickUnits = (secId, ids, n) => fill(unitsOf(secId, ids), n);
  // a mock section: topic counts copied from a random real paper, then topped up to the real size
  function mockSection(secId) {
    const s = SEC[secId], n = EXAM[s.exam].real[secId];
    const byPaper = {}; for (const [id, [xp]] of Object.entries(s.xp)) (byPaper[xp] = byPaper[xp] || []).push(id);
    const full = Object.values(byPaper).filter(ids => ids.length >= n * 0.8), tpl = full.length ? full[Math.floor(Math.random() * full.length)] : [];
    const quota = {}; tpl.forEach(id => { const sub = (s.tags[id] || [])[1] || "?"; quota[sub] = (quota[sub] || 0) + 1; });
    const out = [];
    for (const [sub, k] of shuffle(Object.entries(quota))) {
      const pool = Object.keys(s.xp).filter(id => (s.tags[id] || [])[1] === sub);
      const before = out.length; fill(unitsOf(secId, pool), Math.min(n, before + Math.round(k * n / tpl.length)), out);
    }
    fill(unitsOf(secId, Object.keys(s.xp)), n, out);
    return out;
  }
  function begin(o) {
    S.active = Object.assign({ id: "x" + Date.now().toString(36), idx: 0, answers: {}, marked: {}, visited: {}, checked: {}, time: {}, used: 0, pauses: 0, created: Date.now() }, o);
    save(); location.hash = "xmix/go";
  }
  function startMock(secIds, btn, full) {
    guard(async () => {
      if (!await loadAll(secIds, btn)) return;
      const exam = SEC[secIds[0]].exam, E = EXAM[exam], parts = secIds.map(id => ({ sec: id, qids: mockSection(id) }));
      const qids = parts.flatMap(p => p.qids), n = qids.length;
      const mins = full ? E.total : minsFor(exam, secIds[0], E.real[secIds[0]]);
      begin({ exam, secs: secIds, mode: "timed", kind: full ? "full" : "section", qids, parts: parts.map(p => ({ sec: p.sec, n: p.qids.length })),
        remaining: mins * 60e3, limit: mins, skipRule: full && exam === "XAT",
        title: full ? `${exam} full mixed mock · ${n} Qs · ${mins} min` : `${exam} ${SEC[secIds[0]].name} · sectional mock · ${n} Qs · ${mins} min` });
    });
  }
  function startMix(secId, btn) {
    guard(async () => {
      if (!await loadAll([secId], btn)) return;
      const qids = pickUnits(secId, Object.keys(SEC[secId].xp), 15);
      if (!qids.length) return A.alert("No questions to show here yet.");
      begin({ exam: SEC[secId].exam, secs: [secId], mode: "practice", kind: "mix", qids, title: `${SEC[secId].exam} ${SEC[secId].name} · mixed practice · ${qids.length} Qs` });
    });
  }
  function startList(secId, ids, mode, what, btn) {
    guard(async () => {
      if (!await loadAll([secId], btn)) return;
      // keep sets together and in order inside a topic list
      const seen = new Set(), qids = [];
      for (const id of ids.filter(x => Q[x])) { if (seen.has(id)) continue; const u = SEC[secId].units.find(u => u.includes(id)) || [id]; for (const x of u) if (ids.includes(x) && !seen.has(x)) { seen.add(x); qids.push(x); } }
      if (!qids.length) return A.alert("No questions to show here yet.");
      const exam = SEC[secId].exam, mins = minsFor(exam, secId, qids.length);
      begin({ exam, secs: [secId], mode, kind: "topic", qids, title: `${exam} ${SEC[secId].name} · ${what} · ${qids.length} Qs${mode === "timed" ? ` · ${mins} min` : ""}`,
        ...(mode === "timed" ? { remaining: mins * 60e3, limit: mins } : {}) });
    });
  }

  // ---------- session ----------
  function openSession() {
    const a = S.active; paused = false;
    view().innerHTML = `
      <div class="quizbar cat-bar">
        <div class="qmeta"><span id="xmQc"></span><span class="badge topic-b" id="xmSecB"></span></div>
        <div class="qctl">
          <span class="timer" id="xmTimer" title="${a.mode === "timed" ? "Time left" : "Time spent"}">00:00</span>
          <button class="btn ghost" id="xmPause">❚❚ Pause</button>
          <button class="btn ghost" id="xmExit">Save &amp; exit</button>
          <button class="btn danger" id="xmSubmit">${a.mode === "timed" ? "Submit" : "Finish"}</button>
          <button class="btn ghost palette-toggle" id="xmPalT" aria-label="Question palette">☰</button>
        </div>
      </div>
      <div class="quiz-layout"><div class="quiz-main" id="xmMain"></div>
        <aside class="palette" id="xmPal"><h3>${a.mode === "timed" ? `Timed · ${a.limit} min` : "Practice"}</h3><div id="xmPalGrid"></div>
          <div class="legend"><span><i class="dot ans"></i>${a.mode === "timed" ? "Answered" : "Correct"}</span><span><i class="dot mark"></i>Marked</span><span><i class="dot vis"></i>${a.mode === "timed" ? "Not answered" : "Wrong/skipped"}</span><span><i class="dot"></i>Not visited</span></div>
          <p class="muted small" id="xmQClock"></p>
          ${a.mode === "timed" ? `<p class="muted small">Marking: +1, −0.25 for a wrong answer${a.skipRule ? ", −0.10 for each unattempted question after the first 8" : ""}.</p>` : ""}
        </aside></div>
      <div class="pause-overlay hidden" id="xmPauseO"><div class="pause-card"><h2>Paused</h2><p class="muted">Timer stopped and questions hidden.</p>
        <button class="btn primary big" id="xmResumeB">▶ Resume</button><button class="btn ghost" id="xmPauseExit">Save &amp; exit</button></div></div>`;
    $("#xmPause").onclick = () => setPaused(true);
    $("#xmResumeB").onclick = () => setPaused(false);
    $("#xmExit").onclick = $("#xmPauseExit").onclick = () => { stopClock(); save(); location.hash = "xmix/" + a.exam; };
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
    if (!q.sol?.length) return `<p class="muted small">No worked explanation for this one yet — the key is above.</p>`;
    const by = q.solBy === "Cracku" ? "Explanation (Cracku)" : q.solBy === "Prepp" ? "Explanation (publisher's)" : "Explanation";
    return `<div class="expl dp-expl"><p class="dp-expl-h">${by}</p>${q.sol.map(p => `<p>${esc(p)}</p>`).join("")}</div>`;
  }
  const flagBtn = q => `<button class="btn ghost xm-flag ${S.flag[q.id] ? "on" : ""}" data-flag="${q.id}">${S.flag[q.id] ? "⚑ Flagged — tap to unflag" : "⚑ Flag (key or question looks wrong)"}</button>`;
  const learnLink = q => { const [t, sub] = tagOf(q.id); if (t.startsWith("q-")) return `<a class="link small" href="#qweak/learn/${QW[t]}" target="_blank" rel="noopener">Revise ${esc(QNAME[t])} ↗</a>`; return P()[sub] ? `<a class="link small" href="#xmix/learn/${subKey(sub)}/${q.sec}" target="_blank" rel="noopener">Revise ${esc(sub)} ↗</a>` : ""; };
  function optionsHTML(q, given, checked, interactive) {
    const tag = interactive ? "button" : "div";
    return `<div class="options opt-row ${q.opts.length === 5 ? "five" : ""}">${q.opts.split("").map((k, i) => {
      let cls = given === k ? "sel" : ""; if (checked) cls = k === q.ans ? "correct" : given === k ? "wrong" : "";
      return `<${tag} class="opt ${cls}" data-k="${k}" ${interactive && checked ? "disabled" : ""}><span class="k">${k}</span>${q.exam === "SNAP" ? `<span class="small muted">(${"abcd"[i]})</span>` : q.year >= 2024 ? `<span class="small muted">(${i + 1})</span>` : ""}</${tag}>`; }).join("")}</div>`;
  }
  const setBox = (q, a) => {
    if (!q.set) return "";
    const n = a ? a.qids.filter(id => Q[id]?.set === q.set).length : 0;
    return `<details class="xm-set" open><summary><b>Directions / passage for ${esc(q.set.label)}</b>${n > 1 ? `<span class="muted small"> · ${n} questions of this set are in this session, one after another</span>` : ""}</summary><div class="qimg qp-stem">${imgs(q.set.img, "Passage")}</div></details>`;
  };
  function renderQ() {
    const a = S.active, id = a.qids[a.idx], q = Q[id];
    if (!q) { a.qids = a.qids.filter(x => Q[x]); a.idx = Math.min(a.idx, a.qids.length - 1); save(); if (!a.qids.length) { S.active = null; save(); location.hash = "xmix"; return; } return renderQ(); }
    a.visited[id] = true;
    const checked = a.mode === "practice" && a.checked[id], given = a.answers[id], res = checked ? grade(q.ans, given) : null;
    $("#xmQc").textContent = `Question ${a.idx + 1} of ${a.qids.length}`;
    $("#xmSecB").textContent = `${q.exam} · ${SEC[q.sec].name}`;
    updTimer();
    let body = `<p class="muted small qw-src">${esc(q.src)}${a.mode === "practice" ? ` · ${esc(tagOf(id)[1])}` : ""}</p>${setBox(q, a)}<div class="qimg qp-stem">${imgs(q.img)}</div>
      <p class="muted small qp-hint">The options are in the question above${q.exam === "SNAP" ? " ((a)–(d) → A–D)" : q.year >= 2024 ? " (printed 1–5 → A–E)" : ""} — pick the letter:</p>`;
    body += optionsHTML(q, given, checked, true);
    if (checked) {
      body += `<div class="feedback ${res === "correct" ? "fb-ok" : "fb-no"}" id="xmFeedback">
        <div class="row between">${res === "correct" ? `<span class="verdict c">✓ Correct</span>` : res === "wrong" ? `<span class="verdict w">✗ Wrong</span>` : `<span class="verdict s">Not answered</span>`}
        <span>Answer: <b>${esc(q.ans)}</b>${res === "wrong" ? ` · yours: <b>${esc(given)}</b>` : ""}</span></div>
        ${solution(q)}<p class="row gap">${learnLink(q)}${flagBtn(q)}</p></div>`;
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
    const m = $("#xmMain"), bar = $("#view-xmix .quizbar"), lim = bar ? bar.getBoundingClientRect().bottom : 0;
    if (m && m.getBoundingClientRect().top < lim) window.scrollTo({ top: window.scrollY + m.getBoundingClientRect().top - lim - 8 });
  }
  function renderPal() {
    const a = S.active, cell = (id, i) => {
      let cls = a.marked[id] ? "mark" : a.answers[id] ? "ans" : a.visited[id] ? "vis" : "";
      if (a.mode === "practice" && a.checked[id]) cls = grade(Q[id].ans, a.answers[id]) === "correct" ? "ans" : "vis";
      return `<button class="${cls} ${i === a.idx ? "cur" : ""}" data-i="${i}">${i + 1}</button>`;
    };
    let html;
    if (a.parts && a.parts.length > 1) {
      let k = 0;
      html = a.parts.map(p => { const from = k; k += p.n; return `<p class="small"><b>${esc(SEC[p.sec].name)}</b> · ${p.n}</p><div class="pal-grid">${a.qids.slice(from, k).map((id, j) => cell(id, from + j)).join("")}</div>`; }).join("");
    } else html = `<div class="pal-grid">${a.qids.map(cell).join("")}</div>`;
    $("#xmPalGrid").innerHTML = html;
    $$("#xmPalGrid button").forEach(b => b.onclick = () => go(+b.dataset.i));
  }
  function submitPrompt() {
    const a = S.active, n = a.qids.filter(id => a.answers[id]).length;
    if (a.mode === "timed") A.confirm("Submit?", `${n} of ${a.qids.length} answered · ${fmt(a.remaining)} left.`, "Submit", finish);
    else A.confirm("Finish this session?", `${Object.keys(a.checked).length} of ${a.qids.length} checked. Unchecked answers are graded too; untouched ones don't count.`, "Finish", finish);
  }
  function finish() {
    const a = S.active; stopClock();
    const wrong = EXAM[a.exam].wrong;
    const ids = a.mode === "practice" ? a.qids.filter(id => a.checked[id] || a.answers[id]) : a.qids;
    const rs = ids.map(id => { const q = Q[id], given = a.answers[id] || null, r = grade(q.ans, given); return { id, sec: q.sec, sub: tagOf(id)[1], given, ans: q.ans, result: r, marks: r === "correct" ? 1 : r === "wrong" ? wrong : 0, time: a.time[id] || 0 }; });
    for (const r of rs) S.seen[r.id] = { r: r.result, at: Date.now() };
    const c = rs.filter(r => r.result === "correct").length, skipped = rs.filter(r => r.result === "skip").length;
    const skipPen = a.skipRule ? Math.max(0, skipped - 8) * 0.1 : 0;
    const rec = { id: a.id, exam: a.exam, secs: a.secs, kind: a.kind, mode: a.mode, title: a.title, limit: a.limit, finishedAt: Date.now(), used: a.used, results: rs, c, n: rs.length,
      skipPen: Math.round(skipPen * 100) / 100, score: Math.round((rs.reduce((x, r) => x + r.marks, 0) - skipPen) * 100) / 100 };
    S.attempts.unshift(rec); S.attempts = S.attempts.slice(0, 80); S.active = null; save();
    history.replaceState(null, "", "#xmix/report/" + rec.id);
    renderReport(rec.id);
  }

  // ---------- report ----------
  async function renderReport(id) {
    stopClock(); A.show("xmix");
    const rec = S.attempts.find(x => x.id === id);
    if (!rec) { view().innerHTML = `<div class="card empty">Report not found. <a href="#xmix">Back</a></div>`; return; }
    view().innerHTML = `<h1>${esc(rec.title)}</h1><p class="muted">Loading…</p>`;
    try { for (const s of rec.secs || []) await loadPack(s); } catch { /* the report still shows the keys */ }
    const R = rec.results, cnt = (f, rr = R) => rr.filter(r => r.result === f).length, att = cnt("correct") + cnt("wrong");
    const bySec = {}; R.forEach(r => (bySec[r.sec] = bySec[r.sec] || []).push(r));
    const bySub = {}; R.forEach(r => { const k = r.sub || "Other"; (bySub[k] = bySub[k] || []).push(r); });
    const weak = Object.entries(bySub).filter(([, rs]) => rs.some(r => r.result !== "correct")).sort((x, y) => y[1].filter(r => r.result !== "correct").length - x[1].filter(r => r.result !== "correct").length).slice(0, 5);
    const subLink = (sub, sec) => { const t = tagOf(R.find(r => r.sub === sub)?.id || "")[0]; return t.startsWith("q-") ? `#qweak/learn/${QW[t]}` : P()[sub] ? `#xmix/learn/${subKey(sub)}/${sec}` : `#xmix/topics/${sec}`; };
    view().innerHTML = `
      <div class="report-head"><div><h1>${esc(rec.title)}</h1><p class="muted">${rec.mode === "timed" ? `Timed · ${rec.limit} min · ${rec.exam} marking` : "Practice"} · ${new Date(rec.finishedAt).toLocaleString()}</p></div>
        <div class="report-actions"><a class="btn" href="#xmix/${rec.exam}">${rec.exam} mixes</a></div></div>
      <div class="kpis">
        ${rec.mode === "timed" ? `<div class="kpi"><div class="v">${rec.score}<span class="muted" style="font-size:1rem"> / ${R.length}</span></div><div class="l">Score (+1 / −0.25${rec.skipPen ? ` · −${rec.skipPen} skips` : ""})</div></div>` : ""}
        <div class="kpi ${att && cnt("correct") / att >= .75 ? "good" : att && cnt("correct") / att < .5 ? "bad" : ""}"><div class="v">${att ? pct(cnt("correct"), att) + "%" : "–"}</div><div class="l">Accuracy</div></div>
        <div class="kpi good"><div class="v">${cnt("correct")}</div><div class="l">Correct</div></div>
        <div class="kpi bad"><div class="v">${cnt("wrong")}</div><div class="l">Wrong</div></div>
        <div class="kpi"><div class="v">${cnt("skip")}</div><div class="l">Skipped</div></div>
        <div class="kpi"><div class="v">${fmt(rec.used)}</div><div class="l">Time · ${R.length ? fmtShort(rec.used / R.length) : "–"} per Q</div></div>
      </div>
      ${Object.keys(bySec).length > 1 ? `<div class="card"><h2>By section</h2><table class="tbl"><tr><th>Section</th><th>Qs</th><th>Right</th><th>Wrong</th><th>Skipped</th><th>Score</th><th>Time</th></tr>${Object.entries(bySec).map(([s, rs]) => `<tr><td>${esc(SEC[s]?.name || s)}</td><td>${rs.length}</td><td style="color:var(--good)">${cnt("correct", rs)}</td><td style="color:var(--bad)">${cnt("wrong", rs)}</td><td>${cnt("skip", rs)}</td><td><b>${Math.round(rs.reduce((x, r) => x + r.marks, 0) * 100) / 100}</b></td><td>${fmtShort(rs.reduce((x, r) => x + r.time, 0))}</td></tr>`).join("")}</table></div>` : ""}
      ${weak.length ? `<div class="card"><h2>Go back to</h2><ul class="insights">${weak.map(([sub, rs]) => `<li class="warn"><b>${esc(sub)}</b>: ${cnt("correct", rs)}/${rs.length} right — <a class="link" href="${subLink(sub, rs[0].sec)}">learn it</a>, then <a class="link" href="#xmix/topics/${rs[0].sec}">drill the topic</a>.</li>`).join("")}</ul></div>` : ""}
      <div class="card"><h2>Answers &amp; explanations</h2><p class="muted small">Tap a question to see it again with the key and the explanation.</p>
        <div class="filters"><button class="active" data-f="all">All (${R.length})</button><button data-f="wrong">Wrong (${cnt("wrong")})</button><button data-f="skip">Skipped (${cnt("skip")})</button><button data-f="correct">Correct (${cnt("correct")})</button></div>
        <div id="xmReview">${R.map((r, i) => { const q = Q[r.id]; return `<details class="review r-${r.result}" data-res="${r.result}" data-id="${r.id}">
          <summary class="review-head"><div class="tags"><b>Q${i + 1}</b><span class="badge">${esc(q ? q.src : r.id)}</span>${r.sub ? `<span class="badge topic-b">${esc(r.sub)}</span>` : ""}</div>
          <div class="tags">${r.result === "correct" ? '<span class="verdict c">✓</span>' : r.result === "wrong" ? '<span class="verdict w">✗</span>' : '<span class="verdict s">—</span>'}<span class="muted">Yours: <b>${r.given ? esc(r.given) : "—"}</b> · Key: <b>${esc(r.ans)}</b> · ⏱ ${fmtShort(r.time)}</span></div></summary>
          <div class="rv-body"></div></details>`; }).join("") || `<p class="muted">No answered questions in this session.</p>`}</div></div>`;
    $$(".filters button").forEach(b => b.onclick = () => {
      $$(".filters button").forEach(x => x.classList.toggle("active", x === b));
      $$("#xmReview .review").forEach(d => d.classList.toggle("hidden", b.dataset.f !== "all" && d.dataset.res !== b.dataset.f));
    });
    $$("#xmReview details").forEach(d => d.addEventListener("toggle", () => {
      const body = $(".rv-body", d), q = Q[d.dataset.id]; if (!d.open || body.dataset.done || !q) return;
      const r = R.find(x => x.id === q.id);
      body.innerHTML = `${q.set ? `<details class="xm-set"><summary><b>Directions / passage for ${esc(q.set.label)}</b></summary><div class="qimg qp-stem">${imgs(q.set.img, "Passage")}</div></details>` : ""}<div class="qimg qp-stem">${imgs(q.img)}</div>${optionsHTML(q, r.given, true, false)}${solution(q)}<p class="row gap">${learnLink(q)}${flagBtn(q)}</p>`;
      body.dataset.done = 1;
    }));
  }

  // flag / unflag a question (left out of future mixes)
  document.addEventListener("click", e => {
    const b = e.target.closest("#view-xmix [data-flag]"); if (!b) return;
    const id = b.dataset.flag; if (S.flag[id]) delete S.flag[id]; else S.flag[id] = Date.now(); save();
    b.classList.toggle("on", !!S.flag[id]); b.textContent = S.flag[id] ? "⚑ Flagged — tap to unflag" : "⚑ Flag (key or question looks wrong)";
  });
  // the crops are cut at 2× page scale: show them at a steady size (narrow crops must not be blown up)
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
