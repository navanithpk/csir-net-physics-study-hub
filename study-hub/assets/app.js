// Physics Study Hub: shared engine.
// - HUB: saved progress (localStorage), dates, streak, LaTeX rendering
// - HUBFILE: mirrors the progress into a JSON file the user picks (progress-data.json)
// - Lesson steps: one idea per screen, with prev/next and resume
// - Walks: reveal a worked solution one line at a time
// - "Your turn" boxes: solve on paper first, then reveal
// - MCQs with instant feedback

window.HUB = (() => {
  const KEY = "physics-hub-v1";
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  const save = () => {
    S.savedAt = Date.now();
    localStorage.setItem(KEY, JSON.stringify(S));
    if (window.HUBFILE) HUBFILE.push();
  };
  const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = () => fmt(new Date());
  const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return fmt(d); };
  const markActive = () => { S.days = S.days || []; if (!S.days.includes(today())) { S.days.push(today()); save(); } };
  const streak = () => {
    const set = new Set(S.days || []); const d = new Date(); let n = 0;
    if (!set.has(fmt(d))) d.setDate(d.getDate() - 1);
    while (set.has(fmt(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  };
  const math = (el) => {
    if (window.renderMathInElement) renderMathInElement(el, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
      ],
      throwOnError: false,
    });
  };
  // Spaced repetition (Leitner boxes). Box n → next review after INTERVALS[n] days.
  const INTERVALS = [0, 1, 3, 7, 14, 30];
  const NEW_PER_DAY = 10;
  const cardState = (id) => (S.cards || {})[id];
  const dueCards = (all) => all.filter((c) => { const st = cardState(c.id); return st && st.due <= today(); });
  const newCards = (all) => {
    const intro = S.newToday && S.newToday.date === today() ? S.newToday.n : 0;
    const unlocked = (c) => {
      if (!c.lesson) return true;
      const L = (S.lessons || {})[c.lesson];
      return !!L && (L.finished || L.max >= c.step - 1);
    };
    return all.filter((c) => !cardState(c.id) && unlocked(c)).slice(0, Math.max(0, NEW_PER_DAY - intro));
  };
  const rate = (id, r) => {
    S.cards = S.cards || {};
    const st = S.cards[id];
    if (!st) { const t = today(); S.newToday = S.newToday && S.newToday.date === t ? S.newToday : { date: t, n: 0 }; S.newToday.n++; }
    let box = st ? st.box : 0;
    let days;
    if (r === "forgot") { box = 1; days = 1; }
    else if (r === "shaky") { box = Math.max(1, box); days = 1; }
    else { box = Math.min(box + 1, 5); days = INTERVALS[box]; }
    S.cards[id] = { box, due: addDays(days) };
    markActive(); save();
  };
  return { S, save, today, addDays, markActive, streak, math, dueCards, newCards, rate, cardState };
})();

// ---------- Progress file (auto-saved JSON) ----------
// The page keeps working from localStorage. Every save is also written to a JSON file the
// user picked once. The file handle is remembered in IndexedDB. If localStorage is ever
// wiped, the file is newer, and the page reloads with the file's data.
window.HUBFILE = (() => {
  const KEY = "physics-hub-v1";
  const ok = !!window.showSaveFilePicker && !!window.indexedDB;
  let handle = null, state = ok ? "none" : "unsupported", lastWrite = null, writing = null, again = false;
  const db = () => new Promise((res, rej) => {
    const r = indexedDB.open("physics-hub-file", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("h");
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
  const idb = async (mode, fn) => { const d = await db(); return new Promise((res, rej) => {
    const t = d.transaction("h", mode); const q = fn(t.objectStore("h"));
    t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }); };
  const remember = (h) => idb("readwrite", (st) => st.put(h, "file"));
  const recall = () => idb("readonly", (st) => st.get("file"));
  const forget = () => idb("readwrite", (st) => st.delete("file"));

  const readFile = async () => {
    try { const t = await (await handle.getFile()).text(); return t.trim() ? JSON.parse(t) : null; }
    catch (e) { return null; }
  };
  const write = async () => {
    if (state !== "on") return;
    if (writing) { again = true; return writing; }
    writing = (async () => {
      do {
        again = false;
        const w = await handle.createWritable();
        await w.write(JSON.stringify({ app: "physics-study-hub", version: 1, savedAt: HUB.S.savedAt || Date.now(), progress: HUB.S }, null, 1));
        await w.close();
        lastWrite = new Date();
      } while (again);
    })().catch((e) => { console.warn("Progress file write failed", e); state = "error"; }).finally(() => { writing = null; paint(); });
    return writing;
  };
  // Bring the file and localStorage in line. Returns true if the page is about to reload.
  const sync = async (picked) => {
    const data = await readFile();
    const fileAt = (data && data.savedAt) || 0, localAt = HUB.S.savedAt || 0;
    let useFile = data && data.progress && fileAt > localAt;
    if (picked && data && data.progress && !useFile) {
      // A file chosen by hand that already holds progress: never overwrite it without asking.
      const n = Object.keys(data.progress.cards || {}).length;
      useFile = confirm(`This file already holds progress (saved ${new Date(fileAt).toLocaleString()}, ${n} cards learned).

OK = load the progress from the file.
Cancel = replace the file with the progress in this window.`);
    }
    if (useFile) {
      localStorage.setItem(KEY, JSON.stringify(data.progress));
      location.reload();
      return true;
    }
    if (!data || localAt > fileAt || !localAt) { if (!HUB.S.savedAt) HUB.S.savedAt = Date.now(); localStorage.setItem(KEY, JSON.stringify(HUB.S)); await write(); }
    else lastWrite = new Date(fileAt);
    return false;
  };
  const connect = async (h, ask, picked) => {
    handle = h;
    let p = await h.queryPermission({ mode: "readwrite" });
    if (p !== "granted" && ask) p = await h.requestPermission({ mode: "readwrite" });
    state = p === "granted" ? "on" : "needs-ok";
    paint();
    if (state === "on") { await sync(picked); paint(); }
  };
  const choose = async () => {
    let h;
    try {
      h = await showSaveFilePicker({ id: "hub-progress", suggestedName: "progress-data.json", startIn: "documents",
        types: [{ description: "Study Hub progress", accept: { "application/json": [".json"] } }] });
    } catch (e) { return; } // picker cancelled
    await remember(h);
    await connect(h, true, true);
  };
  const push = () => { if (state === "on") write(); };
  const backup = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: "physics-study-hub", version: 1, savedAt: HUB.S.savedAt || Date.now(), progress: HUB.S }, null, 1)], { type: "application/json" }));
    a.download = "progress-data.json"; a.click();
  };

  // Sidebar status line
  let el = null;
  const time = (d) => d ? d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";
  const paint = () => {
    if (!el) return;
    const name = handle ? handle.name : "";
    const T = {
      on: `💾 Saving to <b>${name}</b><br><span class="sv-t">${lastWrite ? "Last saved " + time(lastWrite) : "Connected"}</span>`,
      "needs-ok": `💾 <a href="#" data-a="ok">Reconnect ${name}</a><br><span class="sv-t">Click once so your progress keeps saving to the file.</span>`,
      none: `💾 <a href="#" data-a="choose">Set up your progress file</a><br><span class="sv-t">Keeps your progress safe in a file you choose.</span>`,
      error: `⚠️ Couldn't save to ${name}. <a href="#" data-a="choose">Choose the file again</a>`,
      unsupported: `💾 <a href="#" data-a="backup">Download a progress backup</a>`,
    };
    el.innerHTML = T[state] + (state === "on" ? ` <a href="#" class="sv-t" data-a="choose">change</a>` : "");
  };
  const mount = () => {
    const nav = document.querySelector("nav.side");
    if (!nav) return;
    el = document.createElement("div"); el.className = "savefile"; nav.appendChild(el);
    el.addEventListener("click", (e) => {
      const a = e.target.closest("[data-a]"); if (!a) return; e.preventDefault();
      if (a.dataset.a === "choose") choose();
      if (a.dataset.a === "backup") backup();
      if (a.dataset.a === "ok") connect(handle, true);
    });
    paint();
  };
  const start = async () => {
    mount();
    if (!ok) return;
    try { const h = await recall(); if (h) await connect(h, false); }
    catch (e) { console.warn("Progress file unavailable", e); await forget().catch(() => {}); state = "none"; paint(); }
  };
  return { start, push, choose, backup, get state() { return state; } };
})();

// ---------- Walks: reveal one line at a time ----------
function setupWalk(walk) {
  const lines = [...walk.querySelectorAll(":scope > .ln")];
  lines.forEach((l) => l.classList.add("hid"));
  const ctl = document.createElement("div");
  ctl.className = "walkctl";
  ctl.innerHTML = `<button class="btn primary">Show next line ▸</button><button class="btn">Show all</button><span class="stepcount"></span>`;
  walk.appendChild(ctl);
  const [next, all, count] = ctl.children;
  let i = 0;
  const upd = () => {
    count.textContent = i < lines.length ? `${i} / ${lines.length} lines · try to predict the next one` : "✓ done";
    next.hidden = all.hidden = i >= lines.length;
  };
  next.onclick = () => { if (i < lines.length) lines[i++].classList.remove("hid"); upd(); };
  all.onclick = () => { while (i < lines.length) lines[i++].classList.remove("hid"); upd(); };
  upd();
}

// ---------- "Your turn": solve on paper, then reveal ----------
function setupTry(box) {
  const walk = box.querySelector(".walk");
  if (!walk) return;
  walk.style.display = "none";
  const gate = document.createElement("div");
  gate.className = "walkctl";
  gate.innerHTML = `<button class="btn primary">✍️ I've written my answer: check it</button><button class="btn warn">I'm stuck: give me a hint</button>`;
  walk.before(gate);
  const [check, hint] = gate.children;
  const hintEl = box.querySelector(".hint");
  if (hintEl) hintEl.style.display = "none"; else hint.hidden = true;
  hint.onclick = () => { hintEl.style.display = "block"; hint.hidden = true; };
  check.onclick = () => { walk.style.display = "block"; gate.remove(); HUB.markActive(); };
}

// ---------- Lesson steps: one idea per screen ----------
function setupSteps() {
  const steps = [...document.querySelectorAll("section.step")];
  if (!steps.length) return;
  const id = document.body.dataset.lesson || location.pathname;
  HUB.S.lessons = HUB.S.lessons || {};
  const rec = HUB.S.lessons[id] || { at: 0, max: 0 };
  const nav = document.getElementById("stepnav");
  const bar = document.querySelector(".stepbar > div");
  const label = document.getElementById("steplabel");
  const reads = (window.LIBRARY && LIBRARY.readings[id]) || {};
  const root = document.body.dataset.root || "";
  steps.forEach((s, k) => {
    const items = reads[k + 1];
    if (!items) return;
    const box = document.createElement("div");
    box.className = "deeper";
    box.innerHTML = `<span class="tagline">📚 Go deeper (optional, after the "Your turn" box)</span>` + items.map((r) => {
      if (r.free !== undefined) {
        const f = LIBRARY.free[r.free];
        return `<div>▸ <a href="${f.url}" target="_blank">${f.title}</a> (${f.by}): ${r.where} <span class="pill">free</span></div>`;
      }
      const b = LIBRARY.books[r.book];
      if (b.have && r.pages) {
        return `<div>▸ <a href="#" class="readlink" data-book="${r.book}" data-from="${r.pages[0]}" data-to="${r.pages[1]}" data-where="${r.where.replace(/"/g, "&quot;")}"><b>${b.author}</b>: ${r.where}</a> <span class="pill">${r.pages[0] === r.pages[1] ? `p. ${r.pages[0]}` : `pp. ${r.pages[0]}–${r.pages[1]}`}</span></div>`;
      }
      return `<div>▸ <b>${b.author}</b>, <i>${b.title}</i>: ${r.where}. <span class="meta">(<a href="${root}library.html">Add this book</a> to get a direct link to the page.)</span></div>`;
    }).join("");
    const nav = s.querySelector(".stepnav");
    s.insertBefore(box, nav || null);
  });
  const links = steps.map((s, k) => {
    const a = document.createElement("a");
    a.href = "#";
    a.textContent = `${k + 1}. ${s.dataset.title}`;
    a.onclick = (e) => { e.preventDefault(); show(k); };
    if (nav) nav.appendChild(a);
    const ctl = document.createElement("div");
    ctl.className = "stepnav";
    ctl.innerHTML = `<button class="btn">◂ Previous</button><button class="btn primary">${k === steps.length - 1 ? "Finish lesson ✓" : "Next step ▸"}</button>`;
    ctl.children[0].style.visibility = k === 0 ? "hidden" : "visible";
    ctl.children[0].onclick = () => show(k - 1);
    ctl.children[1].onclick = () => (k === steps.length - 1 ? finish() : show(k + 1));
    s.appendChild(ctl);
    return a;
  });
  function show(k) {
    k = Math.max(0, Math.min(steps.length - 1, k));
    steps.forEach((s, j) => (s.style.display = j === k ? "block" : "none"));
    rec.at = k; rec.max = Math.max(rec.max, k); rec.total = steps.length; rec.seen = Date.now(); // seen: home page resumes the latest lesson
    HUB.S.lessons[id] = rec; HUB.save();
    links.forEach((a, j) => { a.classList.toggle("on", j === k); a.classList.toggle("done", !!(j < rec.max || rec.finished)); });
    if (bar) bar.style.width = `${((k + 1) / steps.length) * 100}%`;
    if (label) label.textContent = `Step ${k + 1} of ${steps.length}`;
    window.scrollTo(0, 0);
  }
  function finish() {
    rec.finished = true; HUB.S.lessons[id] = rec; HUB.save(); HUB.markActive();
    const done = document.getElementById("finished");
    steps.forEach((s) => (s.style.display = "none"));
    if (done) { done.style.display = "block"; window.scrollTo(0, 0); }
  }
  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea, select")) return;
    const rd = document.getElementById("reader");
    if (rd && !rd.hidden) return; // arrow keys scroll the book, not the lesson
    if (e.key === "ArrowRight") show(rec.at + 1);
    if (e.key === "ArrowLeft") show(rec.at - 1);
  });
  show(rec.at || 0);
}

// ---------- In-app book reader: shows only the linked pages ----------
function setupReader() {
  const root = document.body.dataset.root || "";
  const el = document.createElement("div");
  el.id = "reader";
  el.hidden = true;
  el.innerHTML = `
    <div class="rbar">
      <button class="btn primary" id="r-close">◂ Back to the lesson</button>
      <div class="rinfo"><b id="r-title"></b><span id="r-pages"></span></div>
      <button class="btn" id="r-out" title="Smaller">A−</button>
      <button class="btn" id="r-in" title="Larger">A+</button>
      <button class="btn" id="r-night" title="Dark pages for tired eyes">🌙</button>
    </div>
    <div class="rbody" id="r-body"></div>`;
  document.body.appendChild(el);
  const body = el.querySelector("#r-body");
  HUB.S.reader = HUB.S.reader || { width: 820, night: matchMedia("(prefers-color-scheme: dark)").matches };
  const R = HUB.S.reader;
  const apply = () => {
    el.style.setProperty("--rw", `${R.width}px`);
    el.classList.toggle("night", !!R.night);
  };
  const close = () => { el.hidden = true; document.body.style.overflow = ""; };
  el.querySelector("#r-close").onclick = close;
  el.querySelector("#r-in").onclick = () => { R.width = Math.min(R.width + 100, 1600); apply(); HUB.save(); };
  el.querySelector("#r-out").onclick = () => { R.width = Math.max(R.width - 100, 420); apply(); HUB.save(); };
  el.querySelector("#r-night").onclick = () => { R.night = !R.night; apply(); HUB.save(); };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !el.hidden) close(); }, true);
  document.addEventListener("click", (e) => {
    const a = e.target.closest(".readlink");
    if (!a) return;
    e.preventDefault();
    const b = LIBRARY.books[a.dataset.book];
    const from = +a.dataset.from, to = +a.dataset.to;
    el.querySelector("#r-title").textContent = `${b.author}, ${b.title}`;
    el.querySelector("#r-pages").textContent = `${a.dataset.where} · ${from === to ? `page ${from}` : `pages ${from}–${to}`}`;
    let html = "";
    for (let p = from; p <= to; p++) html += `<figure><img src="${root}library/pages/${a.dataset.book}/${p}.webp" alt="Page ${p}"><figcaption>page ${p}</figcaption></figure>`;
    // Page images aren't in public copies of the hub (the books are copyrighted): say where to read instead.
    setTimeout(() => body.querySelectorAll("img").forEach((img) => { img.onerror = () => {
      img.closest("figure").outerHTML = `<p class="rend">📖 This page isn't included in this copy of the hub. Open your own copy of <b>${b.title}</b> (${b.author}) at printed page ${img.alt.replace("Page ", "")}.</p>`;
    }; if (img.complete && !img.naturalWidth) img.onerror(); }));
    html += `<p class="rend">End of the reading · <a href="#" id="r-done">◂ Back to the lesson</a></p>`;
    body.innerHTML = html;
    body.querySelector("#r-done").onclick = (ev) => { ev.preventDefault(); close(); };
    apply();
    el.hidden = false;
    body.scrollTop = 0;
    document.body.style.overflow = "hidden";
    HUB.markActive();
  });
}

// ---------- MCQs ----------
function setupMCQ(group) {
  let done = false;
  group.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (done) return;
      done = true;
      const ok = btn.dataset.k === group.dataset.answer;
      btn.classList.add(ok ? "right" : "wrong");
      if (!ok) group.querySelector(`button[data-k="${group.dataset.answer}"]`).classList.add("right");
      const det = group.parentElement.querySelector("details");
      if (det) det.open = true;
      HUB.markActive();
    });
  });
}

// ---------- Sidebar lesson list (from lessons.js) ----------
function setupLessonNav() {
  const box = document.getElementById("lessonnav");
  if (!box || !window.LESSONS) return;
  const root = document.body.dataset.root || "";
  const here = document.body.dataset.lesson;
  const done = (id) => { const L = (HUB.S.lessons || {})[id]; return !!(L && L.finished); };
  let html = "";
  for (let m = 0; m < MODULES.length; m++) {
    const list = LESSONS.filter((l) => l.module === m);
    if (!list.length) continue;
    html += `<h4>${m} · ${MODULES[m]}</h4>`;
    let soon = 0;
    for (const l of list) {
      const label = `${l.n} · ${l.title.replace(/&/g, "&amp;")}`;
      if (l.ready) html += `<a href="${root}${l.file}" class="${l.id === here ? "on" : ""} ${done(l.id) ? "done" : ""}">${label}</a>`;
      else if (soon++ < 2) html += `<span class="soon">${label}</span>`;
      else if (soon === 3) html += `<span class="soon">…</span>`;
    }
  }
  box.innerHTML = html;
}

// ---------- Sidebar badges ----------
function setupBadges() {
  const due = document.getElementById("due-badge");
  if (due && window.CARDS) {
    const n = HUB.dueCards(CARDS).length + HUB.newCards(CARDS).length;
    due.textContent = n ? n : "✓";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  HUB.math(document.body);
  document.querySelectorAll(".try").forEach(setupTry);
  document.querySelectorAll(".walk").forEach(setupWalk);
  document.querySelectorAll(".opts[data-answer]").forEach(setupMCQ);
  setupSteps();
  if (window.LIBRARY) setupReader();
  setupLessonNav();
  setupBadges();
  HUBFILE.start();
});
