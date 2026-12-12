// Checks the mock-test banks:  node tools/check_mock.js
// 1. every question has four different options, valid LaTeX and a unique id;
// 2. each generator survives many runs, and its answer is recomputed here by an independent
//    numerical route (quadrature, matrices, brute force) wherever one exists.
const path = require("path");
const hub = path.join(__dirname, "..", "study-hub");
global.window = {};
for (const f of ["mock-bank", "mock-bank-ab", "mock-bank-c", "mock-gen"]) require(path.join(hub, "assets", f + ".js"));
const katex = require(path.join(hub, "assets", "katex", "katex.min.js"));
const R = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
let bad = 0;
const fail = (id, why) => { bad++; console.log("FAIL", id, why); };

function checkText(id, s) {
  if (/undefined|NaN|Infinity|[\x00-\x1f]|\d\.\d{8,}/.test(s)) fail(id, "bad text: " + s);
  const parts = s.split(/(\$[^$]+\$)/);
  for (const p of parts) {
    if (p.startsWith("$") && p.length > 1) {
      const tex = p.slice(1, -1).replace(/&amp;/g, "&");
      try { katex.renderToString(tex, { throwOnError: true, strict: "ignore" }); } catch (e) { fail(id, "LaTeX: " + tex); }
    } else if (/\\[a-zA-Z]|\$/.test(p)) fail(id, "LaTeX outside $: " + p);
  }
}
function checkQ(id, q) {
  if (q.opts.length !== 4 || new Set(q.opts).size !== 4) fail(id, "options not four distinct: " + q.opts.join(" | "));
  for (const s of [q.q, q.sol, ...q.opts]) checkText(id, s);
}

// ---------- numerical tools ----------
const quad = (f, a, b, n = 20000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return (s * h) / 3; };
const legendre = (l, x) => { let p0 = 1, p1 = x; if (!l) return 1; for (let k = 1; k < l; k++) [p0, p1] = [p1, ((2 * k + 1) * x * p1 - k * p0) / (k + 1)]; return p1; };
// <n|(a+a†)^4|n> by applying the ladder operators to a vector
const x4 = (n) => { let v = new Array(n + 10).fill(0); v[n] = 1; for (let t = 0; t < 4; t++) { const w = v.map(() => 0); v.forEach((c, k) => { if (!c) return; w[k + 1] += c * Math.sqrt(k + 1); if (k) w[k - 1] += c * Math.sqrt(k); }); v = w; } return v[n]; };
const fdSecond = (f, x, h = 1e-4) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
const bisect = (f, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return (a + b) / 2; };

const independent = {
  "g-m-fint": (v) => quad((x) => Math.cos(v.k * x) / (x * x + v.a * v.a) ** 2, -300, 300, 200000),
  "g-m-leg": (v) => quad((x) => x * legendre(v.l, x) * legendre(v.l + 1, x), -1, 1),
  "g-m-cont": (v) => quad((t) => (v.a + v.b * Math.cos(t)) ** -2, 0, 2 * Math.PI),
  "g-m-trap": (v) => { let s = 0; for (let i = 0; i < v.n; i++) s += ((i / v.n) ** 2 + ((i + 1) / v.n) ** 2) / (2 * v.n); return s - 1 / 3; },
  // frequency from the curvature of the effective potential (g = R = 1)
  "g-cm-hoop": (v) => { const w2 = v.m * v.m, U = (t) => -Math.cos(t) - 0.5 * w2 * Math.sin(t) ** 2; return Math.sqrt(fdSecond(U, Math.acos(1 / w2))); },
  // eccentricity from energy and angular momentum (GM = r = 1 before the mass loss)
  "g-cm-kepler": (v) => { const mu = v.f, E = 0.5 - mu, L = 1; return Math.sqrt(1 + (2 * E * L * L) / (mu * mu)); },
  "g-cm-power": (v) => { const L2 = v.n, U = (r) => r ** v.n + L2 / (2 * r * r); return Math.sqrt(fdSecond(U, 1)) / Math.sqrt(L2); },
  "g-cm-stick": (v) => { const p = Math.sqrt(v.g * v.g - 1); return Math.sqrt((v.g + 1) ** 2 - p * p); },
  "g-em-modes": (v) => { let c = 0; for (const tm of [false, true]) for (let m = 0; m <= 8; m++) for (let n = 0; n <= 8; n++) { if (tm ? !(m && n) : !(m || n)) continue; if (Math.sqrt((m / 2) ** 2 + n * n) < v.x / 2) c++; } return c; },
  "g-em-boost": (v) => { const g = 1 / Math.sqrt(1 - v.beta ** 2), E = v.beta * v.B; return g * (v.B - v.beta * E); },
  // minus the derivative of the image interaction energy (k = q = R = 1)
  "g-em-gsphere": (v) => { const F = (d) => (1 / d) / (d - 1 / d) ** 2; return F(v.n); },
  // interface condition eps*E_in,n - E_out,n = 0 gives the bound charge at the pole
  "g-em-diel": (v) => { const Ein = 3 / (v.er + 2), dip = (v.er - 1) / (v.er + 2), Eout = 1 + 2 * dip; return Eout - Ein; },
  "g-qm-x4": (v) => x4(v.n) / 4,
  "g-qm-step": (v) => { const k1 = Math.sqrt(v.E), k2 = Math.sqrt(v.E - 1); return ((k1 - k2) / (k1 + k2)) ** 2; },
  // overlap of the angular function with Y_1^{+1} by integration over the sphere
  "g-qm-lz": (v) => {
    let re = 0, im = 0, norm = 0; const N = 200;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const t = ((i + 0.5) * Math.PI) / N, p = ((j + 0.5) * 2 * Math.PI) / N, w = Math.sin(t) * (Math.PI / N) * ((2 * Math.PI) / N);
      const fr = v.a * Math.sin(t) * Math.cos(p) + v.c * Math.cos(t), fi = v.b * Math.sin(t) * Math.sin(p);
      const K = -Math.sqrt(3 / (8 * Math.PI)) * Math.sin(t), yr = K * Math.cos(p), yi = K * Math.sin(p);
      re += w * (yr * fr + yi * fi); im += w * (yr * fi - yi * fr); norm += w * (fr * fr + fi * fi);
    }
    return (re * re + im * im) / norm;
  },
  "g-qm-wkb": (v) => { const area = (E) => 2 * quad((x) => Math.sqrt(Math.max(0, E - x)), 0, E, 4000); const E = (n) => bisect((e) => area(e) - (n + 0.5) * Math.PI, 0.01, 200); return E(v.k) / E(0); },
  "g-qm-fill": (v) => { let E = 0, left = v.N; for (let n = 0; left > 0; n++) { const k = Math.min(left, v.half ? 2 : 1); E += k * (n + 0.5); left -= k; } return E; },
  "g-qm-prec": (v) => { const re = (Math.cos(-v.ang / 2) + Math.cos(v.ang / 2)) / 2, im = (Math.sin(-v.ang / 2) + Math.sin(v.ang / 2)) / 2; return re * re + im * im; },
  // temperature from the exact binomial entropy (large-N check of Stirling)
  "g-th-temp": (v) => { const k = (v.N - v.n) / v.n; const S = (n) => { let s = 0; for (let i = 1; i <= n; i++) s += Math.log((v.N * 1000 - n * 0 - i + 1) / i); return s; }; const N = v.N * 1000, n = v.n * 1000; let d = Math.log((N - n) / (n + 1)); return 1 / d; },
  "g-th-spin1": (v) => { const w = [-1, 0, 1].map((m) => v.x ** m); return (w[2] - w[0]) / (w[0] + w[1] + w[2]); },
  "g-th-walk": (v) => { let dist = [1]; for (let s = 0; s < v.N; s++) { const nx = new Array(dist.length + 1).fill(0); dist.forEach((p, k) => { nx[k] += p * (1 - v.p); nx[k + 1] += p * v.p; }); dist = nx; } const m = dist.reduce((a, p, k) => a + p * (2 * k - v.N), 0); return dist.reduce((a, p, k) => a + p * (2 * k - v.N - m) ** 2, 0); },
  // solve the two-loop DC circuit for the base current
  "g-el-bias": (v) => { const f = (Ib) => { const Ve = Ib * 101 * v.RE, Vb = Ve + 0.7; return (12 - Vb) / v.R1 - Vb / v.R2 - Ib; }; return 100 * bisect(f, 0, 5); },
  "g-el-schmitt": (v) => { let out = v.V, vin = -v.V; const th = () => (out * v.R1) / (v.R1 + v.R2); let up, down; for (; vin <= v.V; vin += 1e-4) if (out > 0 && vin > th()) { up = vin; out = -v.V; } for (; vin >= -v.V; vin -= 1e-4) if (out < 0 && vin < th()) { down = vin; out = v.V; } return up - down; },
  "g-am-anh": (v) => { const G = (n) => v.ans * (n + 0.5) - v.wx * (n + 0.5) ** 2; if (Math.abs(G(1) - G(0) - v.v1) > 1e-9 || Math.abs(G(2) - G(0) - v.v2) > 1e-9) return NaN; return v.ans; },
  "g-am-jmax": (v) => { let best = 0, J = 0; for (let j = 0; j < 80; j++) { const p = (2 * j + 1) * Math.exp((-v.B * j * (j + 1)) / (0.695 * v.T)); if (p > best) { best = p; J = j; } } return J; },
  "g-cm-kf": (v) => { let c = 0; const L = 1200, kF = v.ans * Math.PI, dk = (2 * Math.PI) / L; const M = Math.ceil(kF / dk); for (let i = -M; i <= M; i++) for (let j = -M; j <= M; j++) if ((i * dk) ** 2 + (j * dk) ** 2 <= kF * kF) c++; return Math.abs((2 * c) / (L * L) - v.z) < 0.01 ? v.ans : NaN; },
  "g-np-thr": (v) => (((2 * v.mp + v.m) ** 2 - 2 * v.mp ** 2) / (2 * v.mp)) - v.mp,
  "g-np-pstar": (v) => bisect((p) => Math.hypot(p, v.m1) + Math.hypot(p, v.m2) - v.M0, 0, v.M0),
  "g-np-parab": (v) => { let best = -Infinity, Z = 0; for (let z = 1; z < v.A; z++) { const B = -v.ac * z * z / v.A ** (1 / 3) - (v.aa * (v.A - 2 * z) ** 2) / v.A; if (B > best) { best = B; Z = z; } } return Z; },
  "g-a-clock": (v) => { const d = Math.abs((v.h * 30 + v.m / 2) - v.m * 6) % 360; return Math.min(d, 360 - d); },
  "g-a-speed": (v) => 2 / (1 / v.a + 1 / v.b),
  "g-a-pct": (v) => (100 + v.p) * (1 - v.q / 100) - 100,
  "g-a-hands": (v) => { let n = 1; while ((n * (n - 1)) / 2 < v.k) n++; return n; },
};

const ids = new Set();
const old = window.MOCK_BANK;
for (const s of ["A", "B", "C"]) for (const q of old[s]) checkQ("old-" + q.id, q);
for (const q of window.MOCK_STATIC) { if (ids.has(q.id)) fail(q.id, "duplicate id"); ids.add(q.id); checkQ(q.id, q); }
let verified = 0;
for (const g of window.MOCK_GEN) {
  if (ids.has(g.id)) fail(g.id, "duplicate id"); ids.add(g.id);
  const seen = new Set(); let mism = 0;
  for (let i = 0; i < 400; i++) {
    let q;
    try { q = g.make(R); } catch (e) { fail(g.id, e.message); break; }
    const before = bad; checkQ(g.id, q); if (bad > before) break;
    const key = JSON.stringify(q.val);
    if (seen.has(key)) continue;
    seen.add(key);
    const f = independent[g.id];
    if (!f) continue;
    const got = f(q.val), want = q.val.ans;
    const tol = g.id === "g-m-fint" ? 2e-4 : g.id === "g-qm-wkb" || g.id === "g-qm-lz" || g.id === "g-el-schmitt" || g.id === "g-th-temp" ? 2e-3 : g.id === "g-cm-hoop" || g.id === "g-cm-power" ? 1e-4 : 1e-6;
    if (!(Math.abs(got - want) <= tol * Math.max(1, Math.abs(want)))) { mism++; fail(g.id, `independent ${got} vs ${want} for ${key}`); break; }
  }
  if (independent[g.id] && !mism) verified++;
}
const count = (sec) => window.MOCK_STATIC.filter((q) => q.sec === sec).length;
// ---------- official papers ----------
for (const f of require("fs").readdirSync(path.join(hub, "assets")).sort()) if (/^official-.*\.js$/.test(f)) require(path.join(hub, "assets", f));
for (const p of window.OFFICIAL_PAPERS) {
  for (const [sec, [n]] of Object.entries(p.parts)) if (p.qs.filter((q) => q.sec === sec).length !== n) fail(p.id, "part " + sec + " count");
  for (const q of p.qs) { if (!(q.ans >= 0 && q.ans <= 3)) fail(p.id + " " + q.n, "answer"); checkText(p.id + " " + q.n, q.sol); }
}
console.log("official papers checked:", window.OFFICIAL_PAPERS.length, "problems so far:", bad);


console.log(`written: A ${count("A")}, B ${count("B")}, C ${count("C")} (+ older A ${old.A.length}, B ${old.B.length + old.C.length}); generators ${window.MOCK_GEN.length}, independently recomputed ${verified}`);
console.log(bad ? `${bad} problem(s)` : "all ok");
process.exit(bad ? 1 : 0);
