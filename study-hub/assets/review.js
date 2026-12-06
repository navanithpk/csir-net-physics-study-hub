// Review session: due cards first, then new ones. Shuffled to interleave topics.
document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("session");
  const statsEl = document.getElementById("stats");
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const queue = [...shuffle(HUB.dueCards(CARDS)), ...HUB.newCards(CARDS)];
  let done = 0;

  function stats() {
    const st = HUB.S.cards || {};
    const seen = Object.keys(st).length;
    const strong = Object.values(st).filter((c) => c.box >= 3).length;
    statsEl.innerHTML =
      `<div><b>${queue.length - done}</b>left today</div>` +
      `<div><b>${seen}</b>cards learned</div>` +
      `<div><b>${strong}</b>in long-term memory (≥ 1 week)</div>` +
      `<div><b>${HUB.streak()} 🔥</b>day streak</div>`;
    const badge = document.getElementById("due-badge");
    if (badge) badge.textContent = queue.length - done || "✓";
  }

  function next() {
    stats();
    if (done >= queue.length) {
      box.innerHTML = `<div class="flash"><div>🎉 All done for today.</div><div class="deck">Come back tomorrow. The schedule will have the right cards waiting.</div></div>`;
      return;
    }
    const c = queue[done];
    const isNew = !HUB.cardState(c.id);
    box.innerHTML = `
      <div class="flash">
        <div class="deck">${c.deck}${isNew ? " · new" : ""}</div>
        <div>${c.front}</div>
        <div class="back" style="display:none">${c.back}</div>
      </div>
      <div class="walkctl" style="justify-content:center;margin-top:1rem">
        <button class="btn primary" id="flip">✍️ I've written my answer: flip</button>
        <span id="rate" style="display:none;gap:8px">
          <button class="btn bad" data-r="forgot">Forgot</button>
          <button class="btn warn" data-r="shaky">Shaky</button>
          <button class="btn good" data-r="got">Got it</button>
        </span>
      </div>`;
    HUB.math(box);
    document.getElementById("flip").onclick = () => {
      box.querySelector(".back").style.display = "block";
      document.getElementById("flip").style.display = "none";
      document.getElementById("rate").style.display = "inline-flex";
    };
    box.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => {
      HUB.rate(c.id, b.dataset.r);
      if (b.dataset.r === "forgot") queue.push(c); // see it once more today
      done++;
      next();
    }));
  }
  next();
});
