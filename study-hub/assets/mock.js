// CSIR-NET style mock test: paper assembly, timed exam screen, scoring and review.
// Question sources: MOCK_STATIC (hand written), MOCK_GEN (fresh numbers) and the older MOCK_BANK.
// OFFICIAL_PAPERS are real papers, sat only as a whole: question images are local (tools/crop_paper.py).
// Saved in the progress file: S.mockLive (running attempt), S.mockLast, S.mockHist, S.mockSeen.
(() => {
  const RULES = { A: { pos: 2, neg: 0.5 }, B: { pos: 3.5, neg: 0.875 }, C: { pos: 5, neg: 1.25 } };
  const MODES = {
    full: { name: "Full paper (Parts A, B and C)", mins: 180, parts: { A: [20, 15], B: [25, 20], C: [30, 20] } },
    half: { name: "Half paper (Parts A, B and C)", mins: 90, parts: { A: [10, 8], B: [12, 10], C: [15, 10] } },
    partC: { name: "Part C sprint", mins: 90, parts: { C: [30, 20] } },
    partB: { name: "Part B sprint", mins: 55, parts: { B: [25, 20] } },
    partA: { name: "Part A sprint", mins: 30, parts: { A: [20, 15] } },
    unit: { name: "Unit test", parts: {} },
    paper: { name: "Official paper", parts: {} },
  };
  // How many questions each unit (module 1–9) gets in a full Part B and Part C.
  const QUOTA = {
    B: { 1: 4, 2: 3, 3: 3, 4: 4, 5: 3, 6: 3, 7: 1, 8: 2, 9: 2 },
    C: { 1: 4, 2: 3, 3: 4, 4: 6, 5: 4, 6: 3, 7: 2, 8: 2, 9: 2 },
  };

  const R = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = R(0, i); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  // ---------- question pool ----------
  function pool() {
    const out = [...(window.MOCK_STATIC || [])];
    const old = window.MOCK_BANK || { A: [], B: [], C: [] };
    const lessonOf = (mod) => ((window.LESSONS || []).find((l) => l.module === mod && l.ready) || {}).id;
    const modOf = { C01: 4, C02: 4, C03: 4, C04: 4, C05: 4, C06: 3, C07: 3, C08: 3, C09: 3, C10: 3, C11: 2, C12: 2, C13: 5, C14: 5, C15: 5, C16: 6, C17: 7, C18: 7, C19: 9, C20: 1 };
    const oldB = { B01: 1, B02: 1, B03: 2, B04: 2, B05: 3, B06: 3, B07: 4, B08: 4, B09: 5, B10: 5, B11: 6, B12: 6, B13: 7, B14: 7, B15: 8, B16: 9, B17: 9, B18: 2 };
    for (const sec of ["A", "B", "C"]) for (const q of old[sec] || []) {
      const mod = sec === "A" ? 0 : (sec === "B" ? oldB : modOf)[q.id] || q.mod || 1;
      // The older "Part C" items are single-step, so they are used as Part B questions.
      out.push({ id: "old-" + q.id, sec: sec === "C" ? "B" : sec, mod, lesson: lessonOf(mod), topic: q.topic || q.ref || "", q: q.q, sol: q.sol, level: 1,
        opts: [q.opts[q.ans], ...q.opts.filter((_, i) => i !== q.ans)] });
    }
    for (const g of window.MOCK_GEN || []) out.push({ id: g.id, sec: g.sec, mod: g.mod, lesson: g.lesson, topic: g.topic, gen: g.make, level: g.sec === "C" ? 3 : 2 });
    return out;
  }

  const papers = () => (window.OFFICIAL_PAPERS || []).filter((p) => (window.OFFICIAL_IMAGES || {})[p.id]);
  const paperItems = (p) => p.qs.map((q) => ({
    id: `off-${p.id}-${q.n}`, sec: q.sec, mod: q.mod, lesson: q.lesson, topic: q.topic, sol: q.sol, fixed: true, ans: q.ans, opts: ["", "", "", ""],
    q: `<img class="mk-scan" src="official/${p.id}/q${String(q.n).padStart(2, "0")}.webp" alt="Question ${q.n} of the official paper">`,
  }));

  // Least-seen first, harder first among equals, random within that.
  const rank = (list) => {
    const seen = HUB.S.mockSeen || {};
    return shuffle(list).sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0) || b.level - a.level);
  };

  function pickSection(all, sec, n) {
    const mine = all.filter((q) => q.sec === sec);
    if (sec === "A") return rank(mine).slice(0, n);
    const total = Object.values(QUOTA[sec]).reduce((a, b) => a + b, 0);
    const chosen = [];
    for (const [mod, k] of Object.entries(QUOTA[sec])) {
      const want = Math.floor((k * n) / total);
      chosen.push(...rank(mine.filter((q) => q.mod === +mod)).slice(0, want));
    }
    const rest = rank(mine.filter((q) => !chosen.includes(q)));
    while (chosen.length < n && rest.length) chosen.push(rest.shift());
    return chosen.slice(0, n).sort((a, b) => a.mod - b.mod);
  }

  // Freeze one question: run its generator and shuffle the options.
  function freeze(item) {
    // The options of a scanned question are printed in the image, so their order is kept.
    if (item.fixed) return { id: item.id, sec: item.sec, mod: item.mod, lesson: item.lesson, topic: item.topic, q: item.q, sol: item.sol, opts: item.opts, ans: item.ans };
    let q = item;
    if (item.gen) q = { ...item, ...item.gen(R) };
    const order = shuffle([0, 1, 2, 3]);
    return { id: item.id, sec: item.sec, mod: item.mod, lesson: item.lesson || "", topic: item.topic, q: q.q, sol: q.sol,
      opts: order.map((i) => q.opts[i]), ans: order.indexOf(0) };
  }

  function buildPaper(mode, unit) {
    if (mode === "paper") {
      const p = papers().find((x) => x.id === unit);
      return { mode, unit, title: p.name, parts: p.parts, mins: p.mins, qs: paperItems(p).map(freeze) };
    }
    const all = pool();
    const parts = {};
    let items = [], mins = MODES[mode].mins;
    if (mode === "unit") {
      items = rank(all.filter((q) => q.mod === unit && q.sec !== "A")).slice(0, 20).sort((a, b) => a.sec.localeCompare(b.sec));
      for (const s of ["B", "C"]) { const n = items.filter((q) => q.sec === s).length; if (n) parts[s] = [n, n]; }
      mins = Math.ceil(items.reduce((t, q) => t + (q.sec === "C" ? 5 : 2.5), 0));
    } else {
      for (const [sec, [n, max]] of Object.entries(MODES[mode].parts)) {
        const got = pickSection(all, sec, n);
        items.push(...got);
        parts[sec] = [got.length, Math.min(max, got.length)];
      }
    }
    return { mode, unit, parts, mins, qs: items.map(freeze) };
  }

  // ---------- screens ----------
  let root, tick = null, shownAt = 0;
  const S = () => HUB.S;
  const live = () => S().mockLive;
  const clock = (s) => { const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60); return `${h ? h + ":" : ""}${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };
  const modName = (m) => (m === 0 ? "General Aptitude" : (window.MODULES || [])[m] || "Unit " + m);
  const marksText = (sec) => `+${RULES[sec].pos} / −${RULES[sec].neg}`;

  function home() {
    clearInterval(tick);
    const units = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const hist = (S().mockHist || []).slice().reverse();
    const count = pool();
    root.innerHTML = `
      <p class="meta">Marking: Part A +2 / −0.5 · Part B +3.5 / −0.875 · Part C +5 / −1.25. Attempt limits are enforced, options are shuffled, and the clock keeps running if you close the page. Bank: ${count.filter((q) => !q.gen).length} written questions and ${count.filter((q) => q.gen).length} generators with fresh numbers.</p>
      <div class="grid">
        ${["full", "half", "partC", "partB", "partA"].map((k) => {
          const m = MODES[k];
          return `<button class="card mk-start" data-mode="${k}"><b>${m.name}</b><span class="st">${m.mins} min · ${Object.entries(m.parts).map(([s, [n, a]]) => `${s}: ${a} of ${n}`).join(" · ")}</span></button>`;
        }).join("")}
      </div>
      ${(window.OFFICIAL_PAPERS || []).length ? `<h2>Official papers</h2>${papers().length
        ? `<p class="meta">The real paper, in its own order, scored by the official final key. It is not mixed into the other tests, so it stays unseen until you sit it.</p><div class="grid">${papers().map((p) => `<button class="card mk-paper" data-paper="${p.id}"><b>${p.name}</b><span class="st">${p.mins} min · ${Object.entries(p.parts).map(([s, [n, a]]) => `${s}: ${a} of ${n}`).join(" · ")}</span></button>`).join("")}</div>`
        : `<p class="meta">The question images are not on this computer. Download the paper and run <code>python tools/crop_paper.py</code>.</p>`}` : ""}
      <h2>Unit test</h2>
      <p class="meta">Up to 20 Part B and Part C questions from one unit, least-seen first.</p>
      <div class="walkctl"><select class="btn" id="mk-unit">${units.map((u) => `<option value="${u}">${u} · ${modName(u)}</option>`).join("")}</select><button class="btn primary" id="mk-unitgo">Start unit test</button></div>
      ${S().mockLast ? `<h2>Last attempt</h2><button class="btn" id="mk-review">Review solutions</button>` : ""}
      ${hist.length ? `<h2>History</h2><table><tr><th>Date</th><th>Paper</th><th>Score</th><th>Correct</th><th>Wrong</th><th>Time used</th></tr>${hist.map((h) => `<tr><td>${h.date}</td><td>${h.name}</td><td>${h.score} / ${h.max}</td><td>${h.right}</td><td>${h.wrong}</td><td>${clock(h.secs)}</td></tr>`).join("")}</table>` : ""}`;
    root.querySelectorAll(".mk-start").forEach((b) => (b.onclick = () => start(b.dataset.mode)));
    root.querySelectorAll(".mk-paper").forEach((b) => (b.onclick = () => start("paper", b.dataset.paper)));
    root.querySelector("#mk-unitgo").onclick = () => start("unit", +root.querySelector("#mk-unit").value);
    const rv = root.querySelector("#mk-review");
    if (rv) rv.onclick = () => results(S().mockLast);
    HUB.math(root);
  }

  function start(mode, unit) {
    const paper = buildPaper(mode, unit);
    S().mockSeen = S().mockSeen || {};
    for (const q of paper.qs) S().mockSeen[q.id] = (S().mockSeen[q.id] || 0) + 1;
    S().mockLive = { ...paper, picks: {}, marks: {}, visited: { 0: 1 }, times: {}, cur: 0, startedAt: Date.now(), endAt: Date.now() + paper.mins * 60000 };
    HUB.save();
    exam();
  }

  const attempted = (L, sec) => L.qs.filter((q, i) => q.sec === sec && L.picks[i] !== undefined).length;

  function bankTime() {
    const L = live();
    if (!L || !shownAt) return;
    L.times[L.cur] = (L.times[L.cur] || 0) + Math.round((Date.now() - shownAt) / 1000);
    shownAt = Date.now();
  }

  function go(i) {
    const L = live();
    if (i < 0 || i >= L.qs.length) return;
    bankTime();
    L.cur = i; L.visited[i] = 1;
    HUB.save(); drawExam();
    window.scrollTo(0, 0);
  }

  function choose(o) {
    const L = live(), i = L.cur, q = L.qs[i];
    const [, max] = L.parts[q.sec];
    let msg = "";
    if (L.picks[i] === o) delete L.picks[i];
    else if (L.picks[i] === undefined && attempted(L, q.sec) >= max) msg = `You have already answered ${max} questions in Part ${q.sec}. Clear one of them before answering this one.`;
    else L.picks[i] = o;
    HUB.save(); drawExam(msg);
  }

  function exam() {
    clearInterval(tick);
    if (Date.now() >= live().endAt) return submit();
    shownAt = Date.now();
    drawExam();
    tick = setInterval(() => {
      const L = live();
      if (!L) return clearInterval(tick);
      const left = Math.max(0, Math.round((L.endAt - Date.now()) / 1000));
      const el = root.querySelector("#mk-timer");
      if (el) { el.textContent = clock(left); el.classList.toggle("low", left < 300); }
      if (left <= 0) submit();
    }, 1000);
  }

  function drawExam(msg) {
    const L = live(), i = L.cur, q = L.qs[i];
    const left = Math.max(0, Math.round((L.endAt - Date.now()) / 1000));
    const cls = (k) => [L.picks[k] !== undefined ? "ans" : L.visited[k] ? "seen" : "", L.marks[k] ? "mark" : "", k === i ? "here" : ""].join(" ");
    root.innerHTML = `
      <div class="mk-bar">
        <span class="mk-timer ${left < 300 ? "low" : ""}" id="mk-timer">${clock(left)}</span>
        <span class="mk-counts">${Object.entries(L.parts).map(([s, [, max]]) => `Part ${s}: <b>${attempted(L, s)}</b> / ${max}`).join(" · ")}</span>
        <button class="btn good" id="mk-submit">Submit</button>
      </div>
      <div class="mk-confirm" id="mk-confirm" hidden></div>
      <div class="q">
        <div class="meta"><b>Question ${i + 1} of ${L.qs.length}</b> · Part ${q.sec} · ${marksText(q.sec)}</div>
        <p>${q.q}</p>
        ${q.opts.map((o, k) => `<button class="mk-opt ${L.picks[i] === k ? "sel" : ""}" data-o="${k}" aria-pressed="${L.picks[i] === k}"><b>(${k + 1})</b> ${o}</button>`).join("")}
        ${msg ? `<div class="hint">${msg}</div>` : ""}
      </div>
      <div class="walkctl">
        <button class="btn" id="mk-prev" ${i ? "" : "disabled"}>← Previous</button>
        <button class="btn warn" id="mk-mark">${L.marks[i] ? "Unmark" : "Mark for review"}</button>
        <button class="btn" id="mk-clear">Clear response</button>
        <button class="btn primary" id="mk-next" ${i < L.qs.length - 1 ? "" : "disabled"}>Next →</button>
      </div>
      ${Object.keys(L.parts).map((s) => `<h3>Part ${s}</h3><div class="mk-pal">${L.qs.map((x, k) => (x.sec === s ? `<button class="${cls(k)}" data-go="${k}" aria-label="Question ${k + 1}">${k + 1}</button>` : "")).join("")}</div>`).join("")}
      <p class="meta">Filled: answered · outlined: seen · orange ring: marked for review. Keys: 1–4 choose, ← → move, M mark.</p>`;
    HUB.math(root);
    root.querySelectorAll(".mk-opt").forEach((b) => (b.onclick = () => choose(+b.dataset.o)));
    root.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => go(+b.dataset.go)));
    root.querySelector("#mk-prev").onclick = () => go(i - 1);
    root.querySelector("#mk-next").onclick = () => go(i + 1);
    root.querySelector("#mk-mark").onclick = () => { L.marks[i] = !L.marks[i]; HUB.save(); drawExam(); };
    root.querySelector("#mk-clear").onclick = () => { delete L.picks[i]; HUB.save(); drawExam(); };
    root.querySelector("#mk-submit").onclick = () => {
      const box = root.querySelector("#mk-confirm");
      box.hidden = false;
      box.innerHTML = `<p>You have answered ${Object.keys(L.picks).length} questions and ${clock(Math.max(0, Math.round((L.endAt - Date.now()) / 1000)))} remains. Submit the paper?</p>
        <div class="walkctl"><button class="btn good" id="mk-yes">Submit and score</button><button class="btn" id="mk-no">Continue the test</button><button class="btn bad" id="mk-quit">Discard this attempt</button></div>`;
      box.querySelector("#mk-yes").onclick = submit;
      box.querySelector("#mk-no").onclick = () => (box.hidden = true);
      box.querySelector("#mk-quit").onclick = () => { delete S().mockLive; HUB.save(); home(); };
      window.scrollTo(0, 0);
    };
  }

  function score(L) {
    const r = { score: 0, max: 0, right: 0, wrong: 0, lost: 0, bySec: {}, byMod: {} };
    for (const [s, [, max]] of Object.entries(L.parts)) { r.max += max * RULES[s].pos; r.bySec[s] = { score: 0, right: 0, wrong: 0 }; }
    L.qs.forEach((q, i) => {
      const p = L.picks[i], m = (r.byMod[q.mod] = r.byMod[q.mod] || { right: 0, wrong: 0, total: 0 });
      m.total++;
      if (p === undefined) return;
      const ok = p === q.ans, d = ok ? RULES[q.sec].pos : -RULES[q.sec].neg;
      r.score += d; r.bySec[q.sec].score += d;
      if (ok) { r.right++; m.right++; r.bySec[q.sec].right++; }
      else { r.wrong++; m.wrong++; r.lost += RULES[q.sec].neg; r.bySec[q.sec].wrong++; }
    });
    return r;
  }

  function submit() {
    const L = live();
    if (!L) return;
    bankTime(); shownAt = 0; clearInterval(tick);
    const r = score(L);
    const done = { ...L, result: r, date: HUB.today(), secs: Math.min(L.mins * 60, Math.round((Date.now() - L.startedAt) / 1000)), errors: {} };
    done.name = L.title || MODES[L.mode].name + (L.mode === "unit" ? `: ${modName(L.unit)}` : "");
    S().mockLast = done;
    S().mockHist = [...(S().mockHist || []), { date: done.date, name: done.name, score: +r.score.toFixed(3), max: r.max, right: r.right, wrong: r.wrong, secs: done.secs, byMod: r.byMod }].slice(-40);
    delete S().mockLive;
    HUB.save(); HUB.markActive();
    results(done);
    window.scrollTo(0, 0);
  }

  function results(d, filter = "all") {
    const r = d.result;
    const state = (i) => (d.picks[i] === undefined ? "skip" : d.picks[i] === d.qs[i].ans ? "right" : "wrong");
    const show = d.qs.map((q, i) => i).filter((i) => filter === "all" || (filter === "marked" ? d.marks[i] : state(i) === filter));
    const file = (id) => ((window.LESSONS || []).find((l) => l.id === id) || {}).file;
    const KINDS = ["Concept gap", "Sign or algebra slip", "Misread question", "Time pressure", "Guess"];
    root.innerHTML = `
      <h2>${d.name} · ${d.date}</h2>
      <div class="stats"><div><b>${r.score.toFixed(2)} / ${r.max}</b>score</div><div><b>${r.right}</b>correct</div><div><b>${r.wrong}</b>wrong</div><div><b>${r.lost.toFixed(2)}</b>lost to negative marking</div><div><b>${clock(d.secs)}</b>time used</div></div>
      <table><tr><th>Part</th><th>Score</th><th>Correct</th><th>Wrong</th></tr>${Object.entries(r.bySec).map(([s, x]) => `<tr><td>Part ${s}</td><td>${x.score.toFixed(2)} / ${d.parts[s][1] * RULES[s].pos}</td><td>${x.right}</td><td>${x.wrong}</td></tr>`).join("")}</table>
      <table><tr><th>Unit</th><th>Correct</th><th>Wrong</th><th>In paper</th></tr>${Object.entries(r.byMod).map(([m, x]) => `<tr><td>${modName(+m)}</td><td>${x.right}</td><td>${x.wrong}</td><td>${x.total}</td></tr>`).join("")}</table>
      <div class="walkctl">${[["all", "All"], ["wrong", "Wrong"], ["skip", "Not answered"], ["right", "Correct"], ["marked", "Marked"]].map(([k, t]) => `<button class="btn ${k === filter ? "primary" : ""}" data-f="${k}">${t}</button>`).join("")}<button class="btn" id="mk-home">Back to mock tests</button></div>
      ${show.map((i) => {
        const q = d.qs[i], st = state(i);
        const got = st === "skip" ? "not answered" : st === "right" ? `+${RULES[q.sec].pos}` : `−${RULES[q.sec].neg}`;
        return `<div class="q"><div class="meta"><b>Q${i + 1}</b> · Part ${q.sec} · ${modName(q.mod)} · ${q.topic} · ${got} · ${clock(d.times[i] || 0)}</div><p>${q.q}</p>
          ${q.opts.map((o, k) => `<div class="mk-opt ${k === q.ans ? "ok" : d.picks[i] === k ? "bad" : ""}"><b>(${k + 1})</b> ${o}${d.picks[i] === k ? " <i>(your answer)</i>" : ""}</div>`).join("")}
          <details ${st === "wrong" ? "open" : ""}><summary>Solution</summary><div class="ans">${q.sol}</div></details>
          ${st === "wrong" ? `<label class="meta">Type of mistake: <select class="btn" data-err="${i}"><option value="">choose…</option>${KINDS.map((k) => `<option ${d.errors[i] === k ? "selected" : ""}>${k}</option>`).join("")}</select></label>` : ""}
          ${file(q.lesson) ? `<div class="meta"><a href="${file(q.lesson)}">Open the related lesson</a></div>` : ""}</div>`;
      }).join("") || "<p>No questions in this group.</p>"}`;
    HUB.math(root);
    root.querySelectorAll("[data-f]").forEach((b) => (b.onclick = () => results(d, b.dataset.f)));
    root.querySelector("#mk-home").onclick = () => { home(); window.scrollTo(0, 0); };
    root.querySelectorAll("[data-err]").forEach((s) => (s.onchange = () => { d.errors[s.dataset.err] = s.value; HUB.save(); }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    root = document.getElementById("mock");
    if (!root) return;
    if (live()) exam(); else home();
    document.addEventListener("keydown", (e) => {
      const L = live();
      if (!L || e.ctrlKey || e.metaKey || e.altKey || e.target.matches("input, textarea, select")) return;
      if (/^[1-4]$/.test(e.key)) choose(+e.key - 1);
      else if (e.key === "ArrowRight") go(L.cur + 1);
      else if (e.key === "ArrowLeft") go(L.cur - 1);
      else if (e.key.toLowerCase() === "m") root.querySelector("#mk-mark").click();
    });
    window.addEventListener("beforeunload", () => { if (live()) { bankTime(); HUB.save(); } });
  });
})();
