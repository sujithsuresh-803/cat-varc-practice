/* Quant weak spots — real XAT and SNAP (every paper except 2025, kept back as full mocks) Quant questions, grouped by topic in the order of the
   weak areas: logs → arithmetic → averages → progressions → inequalities → geometry → algebra, numbers, P&C.
   Each topic opens with a learn-first primer (original text, below), then untimed practice with the key and a
   worked solution, or a timed drill with XAT marking. The questions are image crops from the papers, so they are NOT
   in this repo: they load from the owner's private repo (same token as Real CAT) or an imported file. */
(() => {
  "use strict";
  const A = window.VARCApp;
  const { esc, fmt, fmtShort, pct } = A;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const KEY = "varc.qweak.v1", FILE = "qweak/pack.json", CACHE = "qweak:pack:v4";

  // ---------- topics, in the order he asked for ----------
  const TOPICS = [
    { id: "logs", name: "Logarithms, indices & surds", bank: ["c-log", "Logarithms"],
      what: "SNAP asks a direct log question almost every year; XAT hides logs inside equations and domains. Small topic, quick marks once the rules are automatic.",
      know: ["log_a(xy) = log_a x + log_a y · log_a(x/y) = log_a x − log_a y · log_a(xⁿ) = n·log_a x",
        "Change of base: log_a b = log b / log a = 1 / log_b a, so log_a b × log_b c = log_a c",
        "log_a 1 = 0, log_a a = 1, a^(log_a x) = x · log_(aᵏ) x = (1/k)·log_a x",
        "Domain: the argument must be > 0 and the base > 0 and ≠ 1 — check every root you find against this",
        "Indices: aᵐ·aⁿ = aᵐ⁺ⁿ, (aᵐ)ⁿ = aᵐⁿ, a^(−n) = 1/aⁿ; to compare or solve, bring everything to the same prime base",
        "Surds: √(a + 2√b) = √x + √y where x + y = a and xy = b (e.g. √(7 + 4√3) = 2 + √3)",
        "Common log: log 2 ≈ 0.301, log 3 ≈ 0.477, log 5 = 1 − log 2 ≈ 0.699; log(8.76 × 10⁴) = 4 + log 8.76"],
      method: ["Write every number as a power of the same prime (16 = 2⁴, 125 = 5³, 0.001 = 10⁻³).",
        "Turn the log equation into an exponential one (log_a x = k ⇔ x = aᵏ) or combine logs into one.",
        "Solve, then reject roots that make any argument ≤ 0 or the base 1."],
      traps: ["log(a + b) is NOT log a + log b.", "Forgetting the domain check — XAT 2024 had a 'no solution' answer for exactly this reason.",
        "With the base as a variable, it can't be 1 (and must be positive)."],
      ex: ["Solve log₂x + log₂(x − 2) = 3.", "Combine: log₂[x(x − 2)] = 3 → x² − 2x = 8 → (x − 4)(x + 2) = 0.", "x = −2 makes log₂x undefined, so x = 4 only."] },
    { id: "arith", name: "Arithmetic", bank: ["c-pct", "Percentages → Speed, distance and time (chapters 1–8)"],
      what: "The biggest block in both papers: percentages, profit, interest, ratios and mixtures, speed and work. XAT wraps them in long stories — the maths is usually one equation.",
      know: ["Successive changes a% then b%: a + b + ab/100 (10% and −5% → 4.5%) · price ↑ r% ⇒ quantity for the same money ↓ r/(100 + r)",
        "Profit on CP; discount on MP: SP = MP(1 − d) = CP(1 + p). Mark-up x and discount x ⇒ loss of x²/100 %",
        "SI = PRT/100; CI amount = P(1 + r)ⁿ; 2-year CI − SI = P(r/100)²; doubling in n years ⇒ ×2ᵏ in kn years",
        "Ratios: make the common term equal (a:b = 1:2, b:c = 5:6 → 5:10:12). Alligation: (dearer − mean) : (mean − cheaper)",
        "Partnership profit ∝ capital × time. Ages: the gap stays fixed",
        "Speed: relative speed adds (opposite) or subtracts (same direction); average speed = total distance / total time (not the mean of speeds)",
        "Boats: down = b + s, up = b − s. Trains cross a pole in L/v, a platform in (L + P)/v",
        "Work: rates add (1/a + 1/b); pay is shared in the ratio of work done; pipes that empty have negative rates"],
      method: ["Name one unknown (usually the original value or the cost price) and set it to 100 or to the LCM of the numbers in the question.",
        "Translate each sentence into one equation; don't compute until the equations are written.",
        "In MCQs, plug the options back in — often faster than solving."],
      traps: ["Percent of what? A % change is always on the earlier value.", "Average speed is never the simple mean unless the times are equal.",
        "Units: km/h × 5/18 = m/s; minutes vs hours.", "Read whether the question asks for the profit, the profit % or the selling price."],
      ex: ["A shopkeeper marks 30% above cost, gives 15% off, and uses an 800 g weight for 1 kg. Profit %?",
        "SP per 'kg' = 1.30 × 0.85 = 1.105 of the cost of 1 kg, but he gives only 0.8 kg.",
        "Profit = 1.105 / 0.8 − 1 = 38.125%."] },
    { id: "stats", name: "Averages & statistics (mean, median, range)", bank: ["c-avg", "Averages", "c-stat", "Statistics"],
      what: "Averages show up as quick SNAP questions and as XAT reasoning puzzles ('which is definitely false about the ratings?').",
      know: ["Mean = sum / count, so work with SUMS: a change in the mean × count = the change in the sum",
        "Replacing one item: new mean = old mean + (new − old)/n. Adding one item x: the mean moves by (x − old mean)/(n + 1)",
        "Weighted mean of groups = Σ(nᵢ·meanᵢ) / Σnᵢ — the combined mean lies between the group means",
        "Median: sort first; for an even count it's the mean of the two middle values. Mode = most frequent",
        "Overlapping groups (top five / bottom five of eight) share the middle items: sum(top) + sum(bottom) − total = the overlap",
        "Range = max − min; standard deviation is unchanged when you add a constant, scales when you multiply"],
      method: ["Convert every average into a total immediately.", "For 'definitely false' puzzles, sort the values r₁ ≤ … ≤ rₙ and write the totals as equations.",
        "Use the ordering (each value ≥ the one before) to bound the unknowns."],
      traps: ["Correcting a wrongly copied value: change the SUM by (right − wrong), then divide.", "The median needs sorting — the middle of the list as written isn't the median.",
        "Integer ratings: a bound like r₅ ≥ 37.5 means r₅ ≥ 38."],
      ex: ["The mean of 50 values is 36; a 48 was copied as 23. Correct mean?", "The sum rises by 48 − 23 = 25.", "New mean = 36 + 25/50 = 36.5."] },
    { id: "prog", name: "Progressions & series", bank: ["c-prog", "Progressions and series"],
      what: "AP and GP formulas, sums of special series, and recursive sequences. XAT likes radii or class sizes in AP; SNAP asks the formulas directly.",
      know: ["AP: tₙ = a + (n − 1)d, Sₙ = n/2·(first + last) = n/2·[2a + (n − 1)d]; three terms in AP: a − d, a, a + d",
        "If Sₙ is given, tₙ = Sₙ − Sₙ₋₁ (Sₙ = n² + 4n → t₁₀ = 140 − 117 = 23)",
        "GP: tₙ = arⁿ⁻¹, Sₙ = a(rⁿ − 1)/(r − 1); infinite GP (|r| < 1): S = a/(1 − r)",
        "Bouncing ball from h with ratio r: total distance = h + 2hr/(1 − r)",
        "1 + 2 + … + n = n(n + 1)/2; squares n(n + 1)(2n + 1)/6; cubes [n(n + 1)/2]²; triangular numbers n(n + 1)/2",
        "Sum of multiples of k in a range is an AP; for 'divisible by 5 or 7' use inclusion–exclusion"],
      method: ["Write the terms in a, d (or a, r) and turn the given facts into two equations.", "For recursive sequences, compute the first 4–5 terms and look for a pattern or a cycle."],
      traps: ["Number of terms from p to q in steps of d is (q − p)/d + 1.", "A recurring decimal is an infinite GP — it's how 3.1416… questions are solved."],
      ex: ["In a GP the 3rd term is 12 and the 6th is 96. Sum of the first 5 terms?", "r³ = 96/12 = 8 → r = 2, a = 12/4 = 3.", "S₅ = 3(2⁵ − 1) = 93."] },
    { id: "ineq", name: "Inequalities, modulus & max–min", bank: ["c-func", "Inequalities, modulus, functions and logs", "c-opt", "Maxima, minima and optimisation"],
      what: "XAT's favourite way to test reasoning with numbers: 'what is the maximum possible…', |x| cases, sign of a product, integer constraints.",
      know: ["|x − a| < b ⇔ a − b < x < a + b; |x| is the distance from 0 — split at every point where an expression inside |…| changes sign",
        "A product of linear factors changes sign at each root: count the roots and use alternating signs",
        "AM ≥ GM: for positive a, b, (a + b)/2 ≥ √(ab) — a fixed sum makes the product largest when the parts are equal",
        "Max/min of ax² + bx + c at x = −b/2a",
        "Integer max–min: push the other variables to their extremes (min 0 or 1, max allowed), then check the boundary cases",
        "Multiplying an inequality by a negative number flips it"],
      method: ["List the constraints in symbols first.", "Decide which variables help and which hurt the target, set them to their extremes, and check the result is allowed.",
        "For |…| problems, make a case for each interval and check each answer lies in its interval."],
      traps: ["Dividing by a variable whose sign you don't know.", "'Maximum possible' answers must be achievable — build an actual example.",
        "Strict vs non-strict: integer answers sit just inside the boundary."],
      ex: ["Eight integer ratings average 30; the top five average 38 and the bottom five 25. Can the highest be 40?",
        "Sorted: r₄ + r₅ = 190 + 125 − 240 = 75, so r₅ ≥ 38 and r₆ + r₇ + r₈ = 115.",
        "With r₈ = 40, r₆ + r₇ = 75, but both are ≥ 38 (sum ≥ 76). So no."] },
    { id: "geo", name: "Geometry, mensuration & trigonometry", bank: ["c-tri", "Triangles → Mensuration: solids (chapters 14–18)", "c-trg", "Trigonometry"],
      what: "Triangles and circles, areas and volumes, coordinates, and heights & distances. SNAP adds direct trig values; XAT builds figures you must draw yourself.",
      know: ["Right triangles: 3-4-5, 5-12-13, 8-15-17; 30-60-90 sides 1 : √3 : 2; 45-45-90 sides 1 : 1 : √2",
        "Equilateral side a: height √3a/2, area √3a²/4, circumradius a/√3, inradius a/(2√3)",
        "Angle bisector divides the opposite side in the ratio of the other two sides; similar triangles: areas in the square of the side ratio",
        "Circle: angle at the centre = 2 × angle at the circumference; tangent ⟂ radius; a chord's perpendicular from the centre bisects it",
        "Two opposite right angles in a quadrilateral ⇒ it's cyclic, and the diagonal joining the other corners is a diameter",
        "Cylinder πr²h, cone ⅓πr²h (slant l = √(r² + h²), curved πrl), sphere ⁴⁄₃πr³ (surface 4πr²), hemisphere curved 2πr², frustum curved π(R + r)l",
        "Melting/recasting keeps the VOLUME; painting/plating uses only the EXPOSED surface",
        "Coordinates: distance √(Δx² + Δy²), centroid = mean of the vertices, area = ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|, distance from a point to ax + by + c = 0 is |ax₀ + by₀ + c|/√(a² + b²)",
        "Trig: sin 30 = ½, sin 45 = 1/√2, sin 60 = √3/2; tan 30 = 1/√3, tan 45 = 1, tan 60 = √3; sin(90 − θ) = cos θ; sin² + cos² = 1; tan θ + cot θ = k ⇒ tan² + cot² = k² − 2",
        "Heights: height = distance × tan(elevation); for two observers on the same side, the gap = h(cot α − cot β)"],
      method: ["Always draw the figure and mark every length you know.", "Look for a right triangle or similar triangles — most XAT geometry reduces to one of them.",
        "Use coordinates when a figure has right angles or symmetric circles (put a corner or the tangent on the axis)."],
      traps: ["Eye level: subtract the observer's height before using tan.", "Surface area of a cut or joined solid: add the new faces, remove the hidden ones.",
        "A semicircle path is πr, not 2πr."],
      ex: ["From 10 km apart on the same side, a balloon is seen at 60° and 30°. Height?",
        "Distances h/tan 60 = h/√3 and h/tan 30 = h√3; the difference is 10.",
        "h(√3 − 1/√3) = 10 → h·2/√3 = 10 → h = 5√3 km."] },
    { id: "alg", name: "Algebra: equations, quadratics, functions", bank: ["c-lin", "Linear equations", "c-quad", "Quadratics and polynomials"],
      what: "Word problems that become equations, quadratics and their roots, and XAT's 'define a function, then evaluate' questions.",
      know: ["ax² + bx + c: sum of roots −b/a, product c/a; discriminant b² − 4ac (> 0 two real, = 0 equal, < 0 none; a perfect square ⇒ rational roots)",
        "One root k times the other ⇒ kb² = (k + 1)²ac (half ⇒ 2b² = 9ac)",
        "Two equations a₁x + b₁y = c₁, a₂x + b₂y = c₂: no solution if a₁/a₂ = b₁/b₂ ≠ c₁/c₂, infinitely many if all three ratios are equal",
        "Factor polynomials by trying x = ±1, ±2 (remainder theorem: p(a) = remainder on dividing by x − a)",
        "Recursive functions: compute f(0, y), then f(1, y), then f(2, y) — a pattern appears fast",
        "k + 1/k = t ⇒ k² + 1/k² = t² − 2 and k³ + 1/k³ = t³ − 3t"],
      method: ["One variable per unknown, one equation per sentence.", "For integer answers, list the small cases instead of solving generally.", "Check answers against the options early."],
      traps: ["Squaring both sides can create false roots — substitute back.", "'Positive integers' rules out 0 and negatives."],
      ex: ["Water left in a tank: m³ − n³ − mn = 85 with positive integers m > n. Find m.", "Try n = 1, 2, …: n = 6 gives m³ − 6m = 301.", "m = 7 works (343 − 42 = 301)."] },
    { id: "num", name: "Number system", bank: ["c-fact", "Factors, HCF–LCM", "c-rem", "Remainders, unit digits"],
      what: "Divisibility, HCF/LCM word problems, remainders and digits. XAT often hides a divisibility rule inside a story.",
      know: ["Divisibility: 4 → last two digits; 8 → last three; 3/9 → digit sum; 11 → (sum of odd places − sum of even places) divisible by 11",
        "HCF × LCM = product of two numbers; 'the greatest number dividing a, b, c leaving the same remainder' = HCF of the differences",
        "Equal packing with no mixing → HCF; things that happen together again (bells, buses) → LCM",
        "Number of factors of p^a·q^b = (a + 1)(b + 1); a number with an odd number of factors is a perfect square",
        "Remainders multiply and add: (a·b) mod n = (a mod n)(b mod n) mod n; unit digits repeat in cycles of 4",
        "Chinese-remainder style: list numbers ≡ r₁ (mod m₁) and pick the first that fits the second condition"],
      method: ["Factorise everything into primes first.", "For digits questions, write the number as 1000a + 100b + 10c + d.", "Small cases and patterns beat formulas."],
      traps: ["1 is neither prime nor composite.", "'Between' — check whether the ends are included."],
      ex: ["Smallest number between 2000 and 3000 divisible by 21, 24 and 28?", "LCM = 168.", "168 × 12 = 2016."] },
    { id: "pnc", name: "P&C, probability & sets", bank: ["c-pc", "Permutations and combinations", "c-prob", "Probability", "c-sets", "Set theory and Venn"],
      what: "Counting, probability with balls/cards/dice, and Venn questions ('minimum who read all three').",
      know: ["Arrangements of n distinct things: n!; choose r: ⁿCᵣ = n!/(r!(n − r)!); arrange r of n: ⁿPᵣ",
        "'At least' = total − none, or add the cases (at least 3 men of 5: 3M2W + 4M1W + 5M)",
        "No two of a kind together: arrange the others, then place them in the gaps",
        "Probability = favourable / total; P(A or B) = P(A) + P(B) − P(A and B); 'not' = 1 − P",
        "Two sets: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Minimum in all three of a, b, c % = a + b + c − 200",
        "Geometric probability: a favourable region's area / total area (a coin's centre must stay r away from the lines)"],
      method: ["Decide: order matters (P) or not (C)?", "Split into disjoint cases and add; independent stages multiply.", "Check by complementary counting."],
      traps: ["Double counting the same group in different orders.", "Drawing 'without replacement' changes the denominator."],
      ex: ["From 7 men and 6 women, committees of 5 with at least 3 men?", "⁷C₃·⁶C₂ + ⁷C₄·⁶C₁ + ⁷C₅ = 525 + 210 + 21.", "= 756."] },
  ];
  const TOPIC = Object.fromEntries(TOPICS.map(t => [t.id, t]));
  const SHORT = { logs: "Logs", arith: "Arithmetic", stats: "Averages", prog: "Progressions", ineq: "Inequalities", geo: "Geometry", alg: "Algebra", num: "Numbers", pnc: "P&C" };

  // ---------- state ----------
  const blank = () => ({ attempts: [], active: null, seen: {}, pref: { src: "both" } });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch { S = blank(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage unavailable */ } };
  let D = null, Q = {}, tick = null, last = 0, paused = false;
  const view = () => $("#view-qweak");

  async function load() {
    if (D) return D;
    D = await window.RealCAT.cachedJSON(FILE, CACHE);
    if (!D) return null;
    Q = Object.fromEntries(D.questions.map(q => [q.id, q]));
    return D;
  }

  // ---------- helpers ----------
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const imgs = (list, alt = "Question") => (list || []).map(u => `<img src="${u}" alt="${alt}" loading="lazy">`).join("");
  const grade = (q, g) => !g ? "skip" : g === q.ans ? "correct" : "wrong";
  const marks = (q, r) => r === "correct" ? 1 : r === "wrong" ? -0.25 : 0;
  const inSrc = q => S.pref.src === "both" || q.exam === S.pref.src;
  const qsOf = t => D.questions.filter(q => q.topic === t && inSrc(q));

  // answers from his XAT attempts in the XAT & SNAP exam screen (same paper ids and question numbers)
  function mockResults() {
    let xs; try { xs = JSON.parse(localStorage.getItem("varc.xsp.v1")) || {}; } catch { xs = {}; }
    const out = {};
    for (const a of xs.attempts || []) {
      if (!a || !a.given) continue;
      for (const q of D.questions) if (q.paper === a.id) out[q.id] = { r: grade(q, a.given[q.n]), at: a.at || 0 };
    }
    return out;
  }
  // practice result wins over the mock result when both exist
  function results() { const m = mockResults(); return Object.assign({}, m, S.seen); }
  function topicStats(t, R) {
    const qs = D.questions.filter(q => q.topic === t), done = qs.filter(q => R[q.id] && R[q.id].r !== "skip");
    const c = done.filter(q => R[q.id].r === "correct").length, skipped = qs.filter(q => R[q.id]?.r === "skip").length;
    return { n: qs.length, att: done.length, c, w: done.length - c, skipped, acc: done.length ? Math.round(c / done.length * 100) : null };
  }

  // ---------- routing ----------
  function leave() { stopClock(); }
  async function route(h) {
    stopClock(); A.show("qweak");
    view().innerHTML = `<h1>Quant weak spots</h1><p class="muted">Loading…</p>`;
    let ok;
    const parts = h.split("/");
    try { ok = await load(); } catch (e) { if (parts[1] === "learn" && TOPIC[parts[2]]) return renderLearn(parts[2]); return renderConnect(e.message); }
    if (parts[1] === "learn" && TOPIC[parts[2]]) return renderLearn(parts[2]);      // the primers work without the private pack
    if (!ok) return renderConnect();
    if (parts[1] === "report") return renderReport(parts[2]);
    if (parts[1] === "go" && S.active) return openSession();
    renderHome();
  }

  function renderConnect(err) {
    view().innerHTML = `<h1>Quant weak spots · XAT &amp; SNAP</h1>
      <div class="card"><p>These are real XAT and SNAP questions, so they stay private and load from your private repo — the <b>same connection as Real CAT</b>.</p>
      ${err ? `<p class="bad-t">${esc(err)}</p>` : ""}
      <div class="row gap"><a class="btn primary" href="#cat/setup/qweak">Connect GitHub (once per browser)</a></div>
      <p class="muted small" style="margin-top:14px">Or import the file <code>${FILE}</code> from the private pack (≈11 MB, stored in this browser only):</p>
      <input type="file" id="qwFile" accept=".json,application/json"><p class="muted small" id="qwMsg"></p></div>
      ${TOPICS.map(t => `<a class="link small" href="#qweak/learn/${t.id}">${esc(t.name)}</a>`).join(" · ")}`;
    $("#qwFile").onchange = async e => {
      try {
        const d = JSON.parse(await e.target.files[0].text());
        if (!d.questions || !d.questions[0]?.topic || !d.questions.some(q => q.exam === "SNAP")) throw new Error("That isn't the Quant weak-spots file (qweak/pack.json).");
        await window.RealCAT.putCache(CACHE, d); D = null; route("qweak");
      } catch (err2) { $("#qwMsg").textContent = err2.message; }
    };
  }

  // ---------- home ----------
  function renderHome() {
    const a = S.active, R = results(), mock = mockResults();
    const stats = TOPICS.map(t => [t, topicStats(t.id, R)]);
    const tried = stats.filter(([, s]) => s.att >= 3);
    const weakest = tried.slice().sort((x, y) => x[1].acc - y[1].acc || y[1].w - x[1].w).slice(0, 2).map(([t]) => t);
    const misses = D.questions.filter(q => R[q.id]?.r === "wrong");
    const nMock = Object.keys(mock).length;
    const src = S.pref.src;
    const bar = s => s.acc === null ? `<span class="muted small">not tried yet</span>` :
      `<span class="qw-bar"><i style="width:${s.acc}%" class="${s.acc < 40 ? "bad" : s.acc < 70 ? "mid" : "ok"}"></i></span><span class="small">${s.c}/${s.att} right (${s.acc}%)</span>`;
    view().innerHTML = `
      <div class="report-head"><div><h1>Quant weak spots · XAT &amp; SNAP</h1>
        <p class="muted">${D.questions.length} real questions (${D.questions.filter(q => q.exam === "XAT").length} XAT, ${D.questions.filter(q => q.exam === "SNAP").length} SNAP — every paper except 2025, which stays a full mock) sorted by topic. Learn the topic first, then drill the real questions — key and worked solution after each one.</p></div></div>
      ${a ? `<div class="resume"><div><b>Unfinished: ${esc(a.title)}</b><div class="muted small">${a.mode === "timed" ? "Timed · " + fmt(a.remaining) + " left" : "Practice · " + Object.keys(a.checked).length + " of " + a.qids.length + " checked"}</div></div>
        <div class="row gap"><button class="btn" id="qwDiscard">Discard</button><button class="btn primary" id="qwResume">Resume ▶</button></div></div>` : ""}
      <div class="card"><div class="row between wrap"><h2>Your weak-point map</h2>
        <div class="seg" id="qwSrc">${[["both", "XAT + SNAP"], ["XAT", "XAT only"], ["SNAP", "SNAP only"]].map(([v, l]) => `<button data-v="${v}" class="${src === v ? "active" : ""}">${l}</button>`).join("")}</div></div>
        <p class="muted small">Accuracy per topic from your practice here${nMock ? ` and your XAT mock attempts in the exam screen (${nMock} of these questions)` : " (your XAT mock attempts will count too once you take one in the exam screen)"}. Work down the list in this order — it's the order of your weak areas.</p>
        <div class="qw-map">${stats.map(([t, s], i) => `<div class="qw-row ${weakest.includes(t) ? "weak" : ""}">
          <span class="qw-num">${i + 1}</span><span class="qw-name"><b>${esc(t.name)}</b><span class="muted small"> · ${qsOf(t.id).length} Qs</span>${weakest.includes(t) ? ' <span class="badge new">weakest</span>' : ""}</span>
          <span class="qw-acc">${bar(s)}</span>
          <span class="qw-act"><a class="btn ghost" href="#qweak/learn/${t.id}">Learn</a><button class="btn" data-practice="${t.id}">Practise</button><button class="btn ghost" data-timed="${t.id}" title="10 questions, 2 minutes each, XAT marking">Timed 10</button></span></div>`).join("")}</div>
        <div class="row gap wrap" style="margin-top:14px">
          <button class="btn primary" id="qwWeak" ${weakest.length ? "" : "disabled"}>Drill my 2 weakest topics (12 Qs)</button>
          <button class="btn" id="qwMiss" ${misses.length ? "" : "disabled"}>Redo my misses (${misses.length})</button>
          <button class="btn ghost" id="qwMix">Timed mix · 15 Qs · 30 min</button>
        </div>
        ${!weakest.length ? `<p class="muted small">“Weakest” appears after at least 3 answers in a topic.</p>` : ""}</div>
      <div class="card"><h2>Practice by sub-topic · untimed</h2><p class="muted small">Unseen questions come first, then the ones you got wrong.</p><div class="dp-grid">${TOPICS.map(t => {
        const subs = {}; qsOf(t.id).forEach(q => (subs[q.sub] = subs[q.sub] || []).push(q.id));
        return `<div class="dp-slot"><div class="dp-slot-h">${esc(SHORT[t.id])}</div>${Object.entries(subs).map(([s, ids]) => {
          const done = ids.filter(id => R[id] && R[id].r !== "skip"), c = done.filter(id => R[id].r === "correct").length;
          return `<button class="dp-set qw-sub" data-t="${t.id}" data-s="${esc(s)}"><span class="badge topic-b">${ids.length}</span><span class="dp-name">${esc(s)}</span><span class="muted small">${done.length ? `${done.length} done · ${c} right` : "not started"}</span></button>`; }).join("")}</div>`; }).join("")}</div></div>
      ${S.attempts.length ? `<div class="card"><h2>Your sessions</h2>${S.attempts.slice(0, 25).map(at => `<a class="hist-item" href="#qweak/report/${at.id}"><div><div class="t">${esc(at.title)}</div><div class="muted small">${new Date(at.finishedAt).toLocaleString()} · ${at.mode === "practice" ? "Practice" : "Timed"} · ${fmtShort(at.used)}</div></div><span class="score-pill">${at.c}/${at.n}</span></a>`).join("")}</div>` : ""}
      <p class="muted small">Sources: XAT 2018–2024 from Cracku copies (unofficial keys), XAT 2026 official paper and key. Explanations are written for this site where marked “Explanation”; the rest are the source’s. SNAP questions are memory-based (Prepp) — only the ones whose key was checked by solving are included; the explanation is the publisher's. Data-interpretation sets are left out here (practise them in the XAT exam screen). More drills per topic: the original <a class="link" href="xat-quant-bank.html">XAT Quant bank</a>.</p>`;
    $$("#qwSrc button").forEach(b => b.onclick = () => { S.pref.src = b.dataset.v; save(); renderHome(); });
    $$("[data-practice]").forEach(b => b.onclick = () => startPractice(b.dataset.practice));
    $$("[data-timed]").forEach(b => b.onclick = () => startTimed([b.dataset.timed], 10, `Timed · ${SHORT[b.dataset.timed]}`));
    $$(".qw-sub").forEach(b => b.onclick = () => startPractice(b.dataset.t, b.dataset.s));
    $("#qwWeak").onclick = () => weakest.length && startTimed(weakest.map(t => t.id), 12, `Weakest: ${weakest.map(t => SHORT[t.id]).join(" + ")}`);
    $("#qwMiss").onclick = () => misses.length && guard(() => begin({ mode: "practice", qids: shuffle(misses.map(q => q.id)), title: `Redo my misses · ${misses.length} Qs` }));
    $("#qwMix").onclick = () => startTimed(TOPICS.map(t => t.id), 15, "Timed mix · all topics");
    if (a) {
      $("#qwResume").onclick = () => { location.hash = "qweak/go"; };
      $("#qwDiscard").onclick = () => A.confirm("Discard the unfinished session?", "Answers in it will be lost.", "Discard", () => { S.active = null; save(); renderHome(); });
    }
  }

  // ---------- learn ----------
  function renderLearn(id) {
    const t = TOPIC[id], i = TOPICS.indexOf(t), has = !!D, qs = has ? qsOf(id) : [], R = has ? results() : {}, s = has ? topicStats(id, R) : { att: 0, w: 0 };
    const subs = {}; qs.forEach(q => { subs[q.sub] = (subs[q.sub] || 0) + 1; });
    const bank = []; for (let k = 0; k < t.bank.length; k += 2) bank.push(`<a class="link" href="xat-quant-bank.html#${t.bank[k]}">${esc(t.bank[k + 1])}</a>`);
    view().innerHTML = `
      <div class="report-head"><div><p class="muted small">Topic ${i + 1} of ${TOPICS.length} · <a class="link" href="#qweak">All topics</a></p><h1>${esc(t.name)}</h1>
        <p class="muted">${esc(t.what)}</p></div>
        <div class="report-actions">${has ? `<button class="btn primary" id="qwGo">Practise ${qs.length} real questions →</button>` : `<a class="btn" href="#qweak">Load the questions</a>`}</div></div>
      <div class="grid-2">
        <div class="card qw-learn"><h2>Know these cold</h2><ul>${t.know.map(k => `<li>${esc(k)}</li>`).join("")}</ul></div>
        <div class="card qw-learn"><h2>Method</h2><ol>${t.method.map(k => `<li>${esc(k)}</li>`).join("")}</ol>
          <h2>Traps</h2><ul>${t.traps.map(k => `<li>${esc(k)}</li>`).join("")}</ul>
          <h2>Worked example</h2><p><b>${esc(t.ex[0])}</b></p>${t.ex.slice(1).map(p => `<p>${esc(p)}</p>`).join("")}</div>
      </div>
      ${has ? `<div class="card"><h2>Real questions on this topic</h2>
        <p>${Object.entries(subs).map(([k, n]) => `<span class="badge">${esc(k)} · ${n}</span>`).join(" ")}</p>
        <p class="small">${s.att ? `So far: <b>${s.c}/${s.att}</b> right (${s.acc}%).` : "Not tried yet."} ${s.w ? `${s.w} to redo.` : ""}</p>
        <div class="row gap wrap"><button class="btn primary" id="qwGo2">Practise (untimed, check each)</button><button class="btn" id="qwTimed">Timed 10 · 20 min</button></div>
        <p class="muted small" style="margin-top:10px">More drills on the same ideas (original questions with solutions): ${bank.join(" · ")} in the XAT Quant bank.</p></div>` : `<div class="card"><p class="small">The real XAT/SNAP questions load from your private pack — <a class="link" href="#qweak">connect or import it</a>. Meanwhile: ${bank.join(" · ")} in the XAT Quant bank.</p></div>`}
      <div class="row between"><span>${i ? `<a class="link" href="#qweak/learn/${TOPICS[i - 1].id}">← ${esc(TOPICS[i - 1].name)}</a>` : ""}</span><span>${i < TOPICS.length - 1 ? `<a class="link" href="#qweak/learn/${TOPICS[i + 1].id}">${esc(TOPICS[i + 1].name)} →</a>` : ""}</span></div>`;
    if (!has) return;
    $("#qwGo").onclick = $("#qwGo2").onclick = () => startPractice(id);
    $("#qwTimed").onclick = () => startTimed([id], 10, `Timed · ${SHORT[id]}`);
  }

  // ---------- building sessions ----------
  // an unfinished session with nothing answered is simply replaced; otherwise ask first
  const guard = fn => {
    const a = S.active;
    if (!a || (!Object.keys(a.answers).length && !Object.keys(a.checked).length)) { S.active = null; return fn(); }
    A.confirm("Replace your unfinished session?", `“${a.title}” has answers in it. Starting a new one discards it.`, "Start new", () => { S.active = null; save(); fn(); });
  };
  function begin(o) {
    S.active = Object.assign({ id: "w" + Date.now().toString(36), idx: 0, answers: {}, marked: {}, visited: {}, checked: {}, time: {}, used: 0, pauses: 0, created: Date.now() }, o);
    save(); location.hash = "qweak/go";
  }
  // unseen first, then wrong, then the rest; newest papers first inside each group
  function prioritise(qs) {
    const R = results(), rank = q => !R[q.id] ? 0 : R[q.id].r === "wrong" ? 1 : R[q.id].r === "skip" ? 2 : 3;
    return shuffle(qs).sort((x, y) => rank(x) - rank(y));
  }
  function startPractice(t, sub) {
    guard(() => {
      const qs = prioritise(qsOf(t).filter(q => !sub || q.sub === sub));
      if (!qs.length) return A.alert("No questions here for the selected source.");
      begin({ mode: "practice", qids: qs.map(q => q.id), title: `Practice · ${sub || TOPIC[t].name}` });
    });
  }
  function startTimed(topics, n, title) {
    guard(() => {
      const pool = prioritise(D.questions.filter(q => topics.includes(q.topic) && inSrc(q)));     // unseen, then wrong, first
      let chosen = [];
      if (topics.length > 1) {                      // spread across the chosen topics
        const by = topics.map(t => pool.filter(q => q.topic === t));
        for (let k = 0; chosen.length < n && by.some(b => b.length); k = (k + 1) % by.length) if (by[k].length) chosen.push(by[k].shift());
      } else chosen = pool.slice(0, n);
      if (!chosen.length) return A.alert("No questions match.");
      const mins = chosen.length * 2;
      begin({ mode: "timed", qids: shuffle(chosen).map(q => q.id), remaining: mins * 60e3, limit: mins, title: `${title} · ${chosen.length} Qs · ${mins} min` });
    });
  }

  // ---------- session ----------
  function openSession() {
    const a = S.active; paused = false;
    view().innerHTML = `
      <div class="quizbar cat-bar">
        <div class="qmeta"><span id="qwQc"></span><span id="qwTags"></span></div>
        <div class="qctl">
          <span class="timer" id="qwTimer" title="${a.mode === "timed" ? "Time left" : "Time spent"}">00:00</span>
          <button class="btn ghost" id="qwPause">❚❚ Pause</button>
          <button class="btn ghost" id="qwExit">Save &amp; exit</button>
          <button class="btn danger" id="qwSubmit">${a.mode === "timed" ? "Submit" : "Finish"}</button>
          <button class="btn ghost palette-toggle" id="qwPalT" aria-label="Question palette">☰</button>
        </div>
      </div>
      <div class="quiz-layout"><div class="quiz-main" id="qwMain"></div>
        <aside class="palette" id="qwPal"><h3>${a.mode === "timed" ? `Timed · ${a.limit} min` : "Practice"}</h3><div class="pal-grid" id="qwPalGrid"></div>
          <div class="legend"><span><i class="dot ans"></i>${a.mode === "timed" ? "Answered" : "Correct"}</span><span><i class="dot mark"></i>Marked</span><span><i class="dot vis"></i>${a.mode === "timed" ? "Not answered" : "Wrong/skipped"}</span><span><i class="dot"></i>Not visited</span></div>
          <p class="muted small" id="qwQClock"></p>
          ${a.mode === "timed" ? `<p class="muted small">XAT marking: +1, −0.25 for a wrong answer.</p>` : ""}
        </aside></div>
      <div class="pause-overlay hidden" id="qwPauseO"><div class="pause-card"><h2>Paused</h2><p class="muted">Timer stopped and questions hidden.</p>
        <button class="btn primary big" id="qwResumeB">▶ Resume</button><button class="btn ghost" id="qwPauseExit">Save &amp; exit</button></div></div>`;
    $("#qwPause").onclick = () => setPaused(true);
    $("#qwResumeB").onclick = () => setPaused(false);
    $("#qwExit").onclick = $("#qwPauseExit").onclick = () => { stopClock(); save(); location.hash = "qweak"; };
    $("#qwSubmit").onclick = submitPrompt;
    $("#qwPalT").onclick = () => $("#qwPal").classList.toggle("open");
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
    const a = S.active, el = $("#qwTimer"); if (!el) return;
    if (a.mode === "timed") { el.textContent = fmt(a.remaining); el.classList.toggle("low", a.remaining < 3 * 60e3); }
    else el.textContent = fmt(a.used);
    const qc = $("#qwQClock"), t = a.time[a.qids[a.idx]] || 0;
    if (qc) { qc.textContent = `This question: ${fmt(t)}`; qc.classList.toggle("bad-t", t > 3 * 60e3); }
  }
  function setPaused(v) { paused = v; last = Date.now(); if (v) S.active.pauses++; $("#qwPauseO").classList.toggle("hidden", !v); save(); }
  document.addEventListener("visibilitychange", () => { if (document.hidden && S.active && tick && !paused) setPaused(true); });

  function solution(q) {
    if (!q.sol?.length) return "";
    const by = q.solBy === "Cracku" ? "Explanation (Cracku)" : q.solBy === "Prepp" ? "Explanation (publisher's)" : "Explanation";
    return `<div class="expl dp-expl"><p class="dp-expl-h">${by}</p>${q.sol.map(p => `<p>${esc(p)}</p>`).join("")}</div>`;
  }
  const primerLink = q => `<a class="link small" href="#qweak/learn/${q.topic}" target="_blank" rel="noopener">Revise ${esc(SHORT[q.topic])} ↗</a>`;
  function optionsHTML(q, given, checked, interactive) {
    const tag = interactive ? "button" : "div";
    return `<div class="options opt-row ${q.opts.length === 5 ? "five" : ""}">${q.opts.split("").map((k, i) => {
      let cls = given === k ? "sel" : ""; if (checked) cls = k === q.ans ? "correct" : given === k ? "wrong" : "";
      return `<${tag} class="opt ${cls}" data-k="${k}" ${interactive && checked ? "disabled" : ""}><span class="k">${k}</span><span class="small muted">(${q.exam === "SNAP" ? "abcd"[i] : i + 1})</span></${tag}>`; }).join("")}</div>`;
  }
  function renderQ() {
    const a = S.active, id = a.qids[a.idx], q = Q[id];
    if (!q) { a.qids = a.qids.filter(x => Q[x]); a.idx = Math.min(a.idx, a.qids.length - 1); save(); if (!a.qids.length) { S.active = null; save(); location.hash = "qweak"; return; } return renderQ(); }
    a.visited[id] = true;
    const checked = a.mode === "practice" && a.checked[id], given = a.answers[id], res = checked ? grade(q, given) : null;
    $("#qwQc").textContent = `Question ${a.idx + 1} of ${a.qids.length}`;
    $("#qwTags").innerHTML = a.mode === "practice" || checked ? `<span class="badge topic-b">${esc(SHORT[q.topic])}</span><span class="badge">${esc(q.sub)}</span>` : "";
    updTimer();
    let body = `<p class="muted small qw-src">${esc(q.src)}</p><div class="qimg qp-stem">${imgs(q.img)}</div>
      <p class="muted small qp-hint">The options are in the question above${q.exam === "XAT" && q.year >= 2025 ? " (printed 1–5 → A–E)" : q.exam === "SNAP" ? " ((a)–(d) → A–D)" : ""} — pick the letter:</p>`;
    body += optionsHTML(q, given, checked, true);
    if (checked) {
      body += `<div class="feedback ${res === "correct" ? "fb-ok" : "fb-no"}" id="qwFeedback">
        <div class="row between">${res === "correct" ? `<span class="verdict c">✓ Correct</span>` : res === "wrong" ? `<span class="verdict w">✗ Wrong</span>` : `<span class="verdict s">Not answered</span>`}
        <span>Answer: <b>${esc(q.ans)}</b>${res === "wrong" ? ` · yours: <b>${esc(given)}</b>` : ""}</span></div>
        ${solution(q)}<p>${primerLink(q)}</p></div>`;
    }
    const lastQ = a.idx === a.qids.length - 1;
    body += `<div class="qnav"><div class="grp"><button class="btn" id="qwPrev" ${a.idx === 0 ? "disabled" : ""}>← Previous</button>${checked ? "" : `<button class="btn ghost" id="qwClear">Clear</button>`}</div>
      <div class="grp">${a.mode === "practice"
        ? (checked ? "" : `<button class="btn primary" id="qwCheck">Check answer</button>`) + `<button class="btn ${checked ? "primary" : ""}" id="qwNext">${lastQ ? "Finish" : "Next →"}</button>`
        : `<button class="btn ghost" id="qwMark">${a.marked[id] ? "★ Unmark" : "☆ Mark for review"}</button><button class="btn primary" id="qwNext">${lastQ ? "Save" : "Save & next →"}</button>`}</div></div>`;
    $("#qwMain").innerHTML = `<div class="qcard qp-card">${body}</div>`;
    $$("#qwMain .opt").forEach(b => b.onclick = () => { if (checked) return; a.answers[id] = a.answers[id] === b.dataset.k ? undefined : b.dataset.k; if (!a.answers[id]) delete a.answers[id]; save(); renderQ(); });
    $("#qwPrev").onclick = () => go(a.idx - 1);
    $("#qwNext").onclick = () => lastQ ? submitPrompt() : go(a.idx + 1);
    if ($("#qwClear")) $("#qwClear").onclick = () => { delete a.answers[id]; save(); renderQ(); };
    if ($("#qwMark")) $("#qwMark").onclick = () => { a.marked[id] = !a.marked[id]; save(); a.marked[id] && !lastQ ? go(a.idx + 1) : renderQ(); };
    if ($("#qwCheck")) $("#qwCheck").onclick = () => {
      const doCheck = () => { a.checked[id] = true; S.seen[id] = { r: grade(q, a.answers[id]), at: Date.now() }; save(); renderQ(); const fb = $("#qwFeedback"); if (fb) fb.scrollIntoView({ behavior: "smooth", block: "nearest" }); };
      if (!a.answers[id]) return A.confirm("Reveal without answering?", "This question will count as skipped.", "Show answer", doCheck);
      doCheck();
    };
    renderPal();
  }
  // re-rendering after an option tap keeps the scroll position; moving to another question goes back to its top
  function go(i) {
    const a = S.active; if (i < 0 || i >= a.qids.length) return; a.idx = i; save(); renderQ(); $("#qwPal").classList.remove("open");
    const m = $("#qwMain"); if (m && m.getBoundingClientRect().top < (($("#view-qweak .quizbar") || m).getBoundingClientRect().bottom)) window.scrollTo({ top: window.scrollY + m.getBoundingClientRect().top - (($("#view-qweak .quizbar") || m).getBoundingClientRect().bottom + 8) });
  }
  function renderPal() {
    const a = S.active;
    $("#qwPalGrid").innerHTML = a.qids.map((id, i) => {
      let cls = a.marked[id] ? "mark" : a.answers[id] ? "ans" : a.visited[id] ? "vis" : "";
      if (a.mode === "practice" && a.checked[id]) cls = grade(Q[id], a.answers[id]) === "correct" ? "ans" : "vis";
      return `<button class="${cls} ${i === a.idx ? "cur" : ""}" data-i="${i}">${i + 1}</button>`;
    }).join("");
    $$("#qwPalGrid button").forEach(b => b.onclick = () => go(+b.dataset.i));
  }
  function submitPrompt() {
    const a = S.active, n = a.qids.filter(id => a.answers[id]).length;
    if (a.mode === "timed") A.confirm("Submit?", `${n} of ${a.qids.length} answered · ${fmt(a.remaining)} left.`, "Submit", finish);
    else A.confirm("Finish this practice?", `${Object.keys(a.checked).length} of ${a.qids.length} checked. Unchecked answers are graded too; untouched ones don't count.`, "Finish", finish);
  }
  function finish() {
    const a = S.active; stopClock();
    const ids = a.mode === "practice" ? a.qids.filter(id => a.checked[id] || a.answers[id]) : a.qids;
    const results = ids.map(id => { const q = Q[id], given = a.answers[id] || null, r = grade(q, given); return { id, topic: q.topic, sub: q.sub, given, ans: q.ans, result: r, marks: marks(q, r), time: a.time[id] || 0 }; });
    for (const r of results) S.seen[r.id] = { r: r.result, at: Date.now() };
    const c = results.filter(r => r.result === "correct").length;
    const rec = { id: a.id, mode: a.mode, title: a.title, limit: a.limit, finishedAt: Date.now(), used: a.used, pauses: a.pauses, results, c, n: results.length,
      score: Math.round(results.reduce((x, r) => x + r.marks, 0) * 100) / 100 };
    S.attempts.unshift(rec); S.attempts = S.attempts.slice(0, 80); S.active = null; save();
    history.replaceState(null, "", "#qweak/report/" + rec.id);
    renderReport(rec.id);
  }

  // ---------- report ----------
  function renderReport(id) {
    stopClock(); A.show("qweak");
    const rec = S.attempts.find(x => x.id === id);
    if (!rec) { view().innerHTML = `<div class="card empty">Report not found. <a href="#qweak">Back</a></div>`; return; }
    const R = rec.results.filter(r => Q[r.id]);
    const cnt = f => R.filter(r => r.result === f).length;
    const att = cnt("correct") + cnt("wrong");
    const bySub = {}; R.forEach(r => { const k = `${SHORT[r.topic]} · ${r.sub}`; (bySub[k] = bySub[k] || []).push(r); });
    const weakSubs = Object.entries(bySub).filter(([, rs]) => rs.some(r => r.result !== "correct")).sort((x, y) => y[1].filter(r => r.result !== "correct").length - x[1].filter(r => r.result !== "correct").length);
    view().innerHTML = `
      <div class="report-head"><div><h1>${esc(rec.title)}</h1><p class="muted">${rec.mode === "timed" ? `Timed · ${rec.limit} min · XAT marking` : "Practice"} · ${new Date(rec.finishedAt).toLocaleString()}</p></div>
        <div class="report-actions"><a class="btn" href="#qweak">Weak-spots home</a></div></div>
      <div class="kpis">
        ${rec.mode === "timed" ? `<div class="kpi"><div class="v">${rec.score}<span class="muted" style="font-size:1rem"> / ${R.length}</span></div><div class="l">Score (+1 / −0.25)</div></div>` : ""}
        <div class="kpi ${att && cnt("correct") / att >= .75 ? "good" : att && cnt("correct") / att < .5 ? "bad" : ""}"><div class="v">${att ? pct(cnt("correct"), att) + "%" : "–"}</div><div class="l">Accuracy</div></div>
        <div class="kpi good"><div class="v">${cnt("correct")}</div><div class="l">Correct</div></div>
        <div class="kpi bad"><div class="v">${cnt("wrong")}</div><div class="l">Wrong</div></div>
        <div class="kpi"><div class="v">${cnt("skip")}</div><div class="l">Skipped</div></div>
        <div class="kpi"><div class="v">${fmt(rec.used)}</div><div class="l">Time</div></div>
      </div>
      ${weakSubs.length ? `<div class="card"><h2>Go back to</h2><ul class="insights">${weakSubs.slice(0, 4).map(([k, rs]) => { const t = rs[0].topic; return `<li class="warn"><b>${esc(k)}</b>: ${rs.filter(r => r.result === "correct").length}/${rs.length} right — <a class="link" href="#qweak/learn/${t}">re-read the primer</a>, then practise it again.</li>`; }).join("")}</ul></div>` : ""}
      <div class="card"><h2>Answers</h2>
        <div class="filters"><button class="active" data-f="all">All (${R.length})</button><button data-f="wrong">Wrong (${cnt("wrong")})</button><button data-f="skip">Skipped (${cnt("skip")})</button><button data-f="correct">Correct (${cnt("correct")})</button></div>
        <div id="qwReview">${R.map((r, i) => { const q = Q[r.id]; return `<details class="review r-${r.result}" data-res="${r.result}" data-id="${r.id}">
          <summary class="review-head"><div class="tags"><b>Q${i + 1}</b><span class="badge topic-b">${esc(SHORT[q.topic])}</span><span class="badge">${esc(q.sub)}</span><span class="badge">${esc(q.src)}</span></div>
          <div class="tags">${r.result === "correct" ? '<span class="verdict c">✓</span>' : r.result === "wrong" ? '<span class="verdict w">✗</span>' : '<span class="verdict s">—</span>'}<span class="muted">Yours: <b>${r.given ? esc(r.given) : "—"}</b> · Key: <b>${esc(q.ans)}</b> · ⏱ ${fmtShort(r.time)}</span></div></summary>
          <div class="rv-body"></div></details>`; }).join("") || `<p class="muted">No answered questions in this session.</p>`}</div></div>`;
    $$(".filters button").forEach(b => b.onclick = () => {
      $$(".filters button").forEach(x => x.classList.toggle("active", x === b));
      $$("#qwReview .review").forEach(d => d.classList.toggle("hidden", b.dataset.f !== "all" && d.dataset.res !== b.dataset.f));
    });
    $$("#qwReview details").forEach(d => d.addEventListener("toggle", () => {
      const body = $(".rv-body", d); if (!d.open || body.dataset.done) return;
      const q = Q[d.dataset.id], r = R.find(x => x.id === q.id);
      body.innerHTML = `<div class="qimg qp-stem">${imgs(q.img)}</div>${optionsHTML(q, r.given, true, false)}${solution(q)}<p>${primerLink(q)}</p>`;
      body.dataset.done = 1;
    }));
  }

  // the crops are cut at 2× page scale: show them all at the same scale (narrow crops must not be blown up)
  document.addEventListener("load", e => {
    const img = e.target; if (img.tagName !== "IMG" || !img.closest("#view-qweak .qimg")) return;
    img.style.width = Math.round(img.naturalWidth * 0.75) + "px"; img.style.maxWidth = "100%"; img.style.margin = "0";
  }, true);

  // tap an image to view it full size
  document.addEventListener("click", e => {
    const img = e.target.closest("#view-qweak .qimg img"); if (!img) return;
    const o = document.createElement("div"); o.className = "zoom";
    o.innerHTML = `<button class="btn" aria-label="Close">✕ Close</button><div class="zoom-inner"><img src="${img.src}" alt=""></div>`;
    o.onclick = ev => { if (ev.target === o || ev.target.tagName === "BUTTON") o.remove(); };
    document.body.appendChild(o);
  });
  document.addEventListener("keydown", e => {
    if (!tick || !S.active || e.target.tagName === "INPUT" || !$("#modal").classList.contains("hidden") || $("#view-qweak").classList.contains("hidden")) return;
    if (e.key.toLowerCase() === "p") return setPaused(!paused);
    if (paused) return;
    const k = e.key.toUpperCase();
    if (k.length === 1 && "ABCDE".includes(k)) { const b = $(`#qwMain .opt[data-k="${k}"]`); if (b) b.click(); }
    else if (e.key === "ArrowRight") go(S.active.idx + 1);
    else if (e.key === "ArrowLeft") go(S.active.idx - 1);
  });
  window.addEventListener("beforeunload", save);
  window.QWEAK = { route, leave };
})();
