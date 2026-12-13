// Matrix Gym: endless generated problems with step-by-step solutions.
(() => {
  const R = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const p = (x) => (x < 0 ? `(${x})` : `${x}`); // bracket negatives
  const pm = (M) => `\\begin{pmatrix} ${M.map((r) => r.join(" & ")).join(" \\\\ ")} \\end{pmatrix}`;
  const vec = (v) => `(${v.join(",\\ ")})`;
  const frac = (n, d) => {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d); n /= g; d /= g;
    if (d === 1) return `${n}`;
    return `${n < 0 ? "-" : ""}\\tfrac{${Math.abs(n)}}{${d}}`;
  };
  const det2 = (M) => M[0][0] * M[1][1] - M[0][1] * M[1][0];
  const mul = (M, v) => M.map((r) => r.reduce((s, x, j) => s + x * v[j], 0));
  const norm = (v) => {
    const g = gcd(v[0], v[1]); let w = v.map((x) => x / g);
    if (w[0] < 0 || (w[0] === 0 && w[1] < 0)) w = w.map((x) => -x);
    return w;
  };
  const term = (c, x, first) => { // coefficient c on variable x, written nicely
    if (c === 0) return "";
    const s = c < 0 ? "-" : first ? "" : "+";
    const a = Math.abs(c) === 1 ? "" : Math.abs(c);
    return ` ${s} ${a}${x}`;
  };
  const eqn = (a, b) => `${term(a, "x", true)}${term(b, "y", !a)} = 0`;
  const poly = (t, d) => { // λ² − tλ + d
    let s = "\\lambda^2";
    if (t !== 0) s += ` ${t > 0 ? "-" : "+"} ${Math.abs(t) === 1 ? "" : Math.abs(t)}\\lambda`;
    if (d !== 0) s += ` ${d > 0 ? "+" : "-"} ${Math.abs(d)}`;
    return s;
  };
  const fac = (l) => (l === 0 ? "\\lambda" : `(\\lambda ${l > 0 ? "-" : "+"} ${Math.abs(l)})`);

  // A 2×2 integer matrix with chosen integer eigenvalues: M = P·D·P⁻¹ with det P = 1.
  const PS = [[[1,1],[0,1]],[[1,0],[1,1]],[[1,1],[1,2]],[[2,1],[1,1]],[[1,2],[1,3]],[[1,-1],[1,0]],[[2,3],[1,2]],[[1,0],[2,1]],[[1,2],[0,1]],[[3,1],[2,1]],[[1,1],[-1,0]],[[1,-1],[0,1]]];
  function eigenMatrix() {
    for (;;) {
      const l1 = R(-3, 6); let l2 = R(-3, 6); if (l2 === l1) continue;
      const P = pick(PS); const [[a, b], [c, d]] = P; const Pi = [[d, -b], [-c, a]];
      const PD = [[a * l1, b * l2], [c * l1, d * l2]];
      const M = [[PD[0][0] * Pi[0][0] + PD[0][1] * Pi[1][0], PD[0][0] * Pi[0][1] + PD[0][1] * Pi[1][1]],
                 [PD[1][0] * Pi[0][0] + PD[1][1] * Pi[1][0], PD[1][0] * Pi[0][1] + PD[1][1] * Pi[1][1]]];
      if (Math.max(...M.flat().map(Math.abs)) <= 9) return { M, ls: [Math.max(l1, l2), Math.min(l1, l2)], P };
    }
  }
  function eigvecSteps(M, l) {
    const A = [[M[0][0] - l, M[0][1]], [M[1][0], M[1][1] - l]];
    const steps = [`For $\\lambda = ${l}$, the matrix is $M - ${p(l)}I = ${pm(A)}$.`];
    let v, row;
    if (A[0][0] !== 0 || A[0][1] !== 0) { v = [A[0][1], -A[0][0]]; row = 1; }
    else { v = [A[1][1], -A[1][0]]; row = 2; }
    const r = A[row - 1];
    v = norm(v);
    steps.push(`Row ${row} gives the equation $${eqn(r[0], r[1])}$.`);
    steps.push(`A solution is $\\mathbf v = ${vec(v)}$. <span class="why">Check: ${p(r[0])}·${p(v[0])} + ${p(r[1])}·${p(v[1])} = 0 ✓</span>`);
    const Mv = mul(M, v);
    steps.push(`As a check, $M${vec(v)} = ${vec(Mv)} = ${l}\\cdot${vec(v)}$, as required.`);
    return { steps, v };
  }

  const GEN = {
    matvec: { name: "Matrix × vector", make() {
      const M = [[R(-4, 5), R(-4, 5)], [R(-4, 5), R(-4, 5)]], v = [R(-3, 3), R(-3, 3)];
      const out = mul(M, v);
      return { prompt: `Find the product of the matrix and the vector below. $$${pm(M)}\\begin{pmatrix} ${v[0]} \\\\ ${v[1]} \\end{pmatrix}$$`, steps: [
        `The top entry uses row 1: $${M[0][0]}\\cdot${p(v[0])} + ${p(M[0][1])}\\cdot${p(v[1])} = ${out[0]}$.`,
        `The bottom entry uses row 2: $${M[1][0]}\\cdot${p(v[0])} + ${p(M[1][1])}\\cdot${p(v[1])} = ${out[1]}$.`,
        `Answer: $\\begin{pmatrix} ${out[0]} \\\\ ${out[1]} \\end{pmatrix}$`] };
    } },
    trace: { name: "Trace", make() {
      const n = pick([2, 3, 3]); const M = Array.from({ length: n }, () => Array.from({ length: n }, () => R(-6, 9)));
      const d = M.map((r, i) => r[i]); const t = d.reduce((a, b) => a + b, 0);
      return { prompt: `Find the trace of the following matrix. $$${pm(M)}$$`, steps: [
        `The diagonal entries are $${d.join(",\\ ")}$.`, `Their sum is $${d.map(p).join(" + ")} = ${t}$.`, `Answer: $\\operatorname{tr} = ${t}$`] };
    } },
    det2: { name: "Determinant 2×2", make() {
      const M = [[R(-5, 7), R(-5, 7)], [R(-5, 7), R(-5, 7)]]; const ad = M[0][0] * M[1][1], bc = M[0][1] * M[1][0];
      return { prompt: `Evaluate the following determinant. $$\\det${pm(M)}$$`, steps: [
        `The leading product is $ad = ${M[0][0]}\\cdot${p(M[1][1])} = ${ad}$.`, `The other product is $bc = ${M[0][1]}\\cdot${p(M[1][0])} = ${bc}$.`,
        `Answer: $\\det = ad - bc = ${ad} - ${p(bc)} = ${ad - bc}$`] };
    } },
    det3: { name: "Determinant 3×3", make() {
      const M = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => (Math.random() < 0.25 ? 0 : R(-3, 4))));
      const [[a, b, c], [d, e, f], [g, h, i]] = M;
      const m1 = e * i - f * h, m2 = d * i - f * g, m3 = d * h - e * g;
      const tot = a * m1 - b * m2 + c * m3;
      return { prompt: `Evaluate the following determinant by expanding along the top row. $$\\det${pm(M)}$$`, steps: [
        `With the signs attached, the top-row entries are $+${p(a)},\\ -${p(b)},\\ +${p(c)}$.`,
        `For the entry $${a}$, the minor is $\\det${pm([[e, f], [h, i]])} = ${e * i} - ${p(f * h)} = ${m1}$, so the contribution is $+${p(a)}\\cdot${p(m1)} = ${a * m1}$.`,
        `For the entry $${b}$, the minor is $\\det${pm([[d, f], [g, i]])} = ${d * i} - ${p(f * g)} = ${m2}$, so the contribution is $-${p(b)}\\cdot${p(m2)} = ${-b * m2}$.`,
        `For the entry $${c}$, the minor is $\\det${pm([[d, e], [g, h]])} = ${d * h} - ${p(e * g)} = ${m3}$, so the contribution is $+${p(c)}\\cdot${p(m3)} = ${c * m3}$.`,
        `Answer: $\\det = ${a * m1} + ${p(-b * m2)} + ${p(c * m3)} = ${tot}$`] };
    } },
    check: { name: "Is it an eigenvector?", make() {
      const { M, ls } = eigenMatrix();
      let v, isEig = Math.random() < 0.5, l;
      if (isEig) { l = pick(ls); v = eigvecSteps(M, l).v; if (Math.random() < 0.4) v = v.map((x) => -x); }
      else { do { v = [R(-2, 3), R(-2, 3)]; const w = mul(M, v); if ((v[0] || v[1]) && w[0] * v[1] - w[1] * v[0] !== 0) break; } while (true); }
      const w = mul(M, v);
      const steps = [`Multiplying gives $M${vec(v)} = (${M[0][0]}\\cdot${p(v[0])} + ${p(M[0][1])}\\cdot${p(v[1])},\\ ${M[1][0]}\\cdot${p(v[0])} + ${p(M[1][1])}\\cdot${p(v[1])}) = ${vec(w)}$.`];
      if (isEig) steps.push(`Since $${vec(w)} = ${l}\\cdot${vec(v)}$, the vector <b>is</b> an eigenvector, with $\\lambda = ${l}$.`);
      else {
        let why;
        if (v[0] === 0) why = `The first entry of $\\mathbf v$ is 0, but the first entry of $M\\mathbf v$ is ${w[0]}, so no multiple of $\\mathbf v$ can match.`;
        else if (v[1] === 0) why = `The second entry of $\\mathbf v$ is 0, but the second entry of $M\\mathbf v$ is ${w[1]}, so no multiple of $\\mathbf v$ can match.`;
        else why = `The first entries require the factor $${frac(w[0], v[0])}$, but the second entries require $${frac(w[1], v[1])}$, and these differ.`;
        steps.push(why, `The vector is therefore <b>not</b> an eigenvector.`);
      }
      return { prompt: `Determine whether $\\mathbf v = ${vec(v)}$ is an eigenvector of the matrix $M = ${pm(M)}$. If it is, find the corresponding eigenvalue $\\lambda$.`, steps };
    } },
    eig2: { name: "Eigenvalues 2×2", make() {
      const { M, ls } = eigenMatrix(); const t = M[0][0] + M[1][1], d = det2(M);
      return { prompt: `Find the eigenvalues of the following matrix. $$M = ${pm(M)}$$`, steps: [
        `The trace is $${M[0][0]} + ${p(M[1][1])} = ${t}$.`,
        `The determinant is $${M[0][0]}\\cdot${p(M[1][1])} - ${p(M[0][1])}\\cdot${p(M[1][0])} = ${d}$.`,
        `The characteristic equation is therefore $${poly(t, d)} = 0$.`,
        `It factorises as $${fac(ls[0])}${fac(ls[1])} = 0$. <span class="why">Two numbers whose sum is ${t} and whose product is ${d}</span>`,
        `The eigenvalues are $\\lambda = ${ls[0]}$ and $\\lambda = ${ls[1]}$.`,
        `As a check, the sum $${ls[0]} + ${p(ls[1])} = ${t}$ equals the trace, and the product $${ls[0]}\\cdot${p(ls[1])} = ${d}$ equals the determinant.`] };
    } },
    evec2: { name: "Eigenvectors 2×2", make() {
      const { M, ls } = eigenMatrix();
      const a = eigvecSteps(M, ls[0]), b = eigvecSteps(M, ls[1]);
      return { prompt: `The matrix $M = ${pm(M)}$ has eigenvalues $${ls[0]}$ and $${ls[1]}$. Find an eigenvector corresponding to each eigenvalue.`, steps: [...a.steps, ...b.steps] };
    } },
    tri: { name: "Triangular 3×3", make() {
      const dg = [R(-4, 7), R(-4, 7), R(-4, 7)]; const up = Math.random() < 0.5;
      const M = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (i === j ? dg[i] : (up ? j > i : j < i) ? R(-5, 9) : 0)));
      const det = dg[0] * dg[1] * dg[2], tr = dg[0] + dg[1] + dg[2];
      return { prompt: `Find the eigenvalues, the trace and the determinant of the following matrix. $$${pm(M)}$$`, steps: [
        `Every entry ${up ? "below" : "above"} the diagonal is zero, so the matrix is triangular.`,
        `Its eigenvalues are therefore its diagonal entries, $${dg.join(",\\ ")}$.`,
        `The trace is their sum, $${dg.map(p).join(" + ")} = ${tr}$.`,
        `The determinant is their product, $${dg.map(p).join("\\cdot")} = ${det}$.`] };
    } },
    missing: { name: "Missing eigenvalue", make() {
      const l = [R(-3, 5), R(-3, 5), R(-3, 5)]; const tr = l[0] + l[1] + l[2];
      return { prompt: `A 3×3 matrix has trace $${tr}$. Two of its eigenvalues are $${l[0]}$ and $${l[1]}$. Find the third eigenvalue and the determinant.`, steps: [
        `By the sum rule, $${l[0]} + ${p(l[1])} + x = ${tr}$.`, `Hence the third eigenvalue is $x = ${tr} - ${p(l[0] + l[1])} = ${l[2]}$.`,
        `The determinant is the product of the eigenvalues, $${l.map(p).join("\\cdot")} = ${l[0] * l[1] * l[2]}$.`] };
    } },
    func: { name: "Eigenvalues of f(A)", make() {
      const n = pick([2, 3]); let l = []; while (l.length < n) { const x = R(-3, 4); if (x !== 0 && !l.includes(x)) l.push(x); }
      const k = pick([1, 2, 3, -1, -2]);
      const fs = [
        { tex: "A^2", f: (x) => x * x, ftex: (x) => `${p(x)}^2` },
        { tex: `A^2 ${k > 0 ? "+" : "-"} ${Math.abs(k) === 1 ? "" : Math.abs(k)}A`, f: (x) => x * x + k * x, ftex: (x) => `${p(x)}^2 ${k > 0 ? "+" : "-"} ${Math.abs(k)}\\cdot${p(x)}` },
        { tex: `A ${k > 0 ? "-" : "+"} ${Math.abs(k)}I`, f: (x) => x - k, ftex: (x) => `${x} ${k > 0 ? "-" : "+"} ${Math.abs(k)}` },
        { tex: "2A + I", f: (x) => 2 * x + 1, ftex: (x) => `2\\cdot${p(x)} + 1` },
        { tex: "A^{-1}", inv: true },
      ];
      const F = pick(fs);
      if (F.inv) {
        const prod = l.reduce((a, b) => a * b, 1);
        return { prompt: `A ${n}×${n} matrix $A$ has the eigenvalues $${l.join(",\\ ")}$. Find the eigenvalues and the determinant of $A^{-1}$.`, steps: [
          `The eigenvalues of $A^{-1}$ are $f(\\lambda) = 1/\\lambda$.`, `They are therefore $${l.map((x) => frac(1, x)).join(",\\ ")}$.`,
          `The determinant of $A^{-1}$ is their product, $${frac(1, prod)}$. <span class="why">= 1/det A, where det A = ${prod}</span>`] };
      }
      const vals = l.map(F.f);
      return { prompt: `A ${n}×${n} matrix $A$ has the eigenvalues $${l.join(",\\ ")}$. Find the eigenvalues, the trace and the determinant of $${F.tex}$.`, steps: [
        `Apply $f(\\lambda)$ to each eigenvalue of $A$.`,
        ...l.map((x, i) => `$f(${x}) = ${F.ftex(x)} = ${vals[i]}$.`),
        `The trace is the sum of these eigenvalues, $${vals.map(p).join(" + ")} = ${vals.reduce((a, b) => a + b, 0)}$.`,
        `The determinant is their product, $${vals.map(p).join("\\cdot")} = ${vals.reduce((a, b) => a * b, 1)}$.`] };
    } },
  };

  // ---------- Lesson 02 · Special matrices & diagonalisation ----------
  const mm = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
  const C = { // complex numbers as [re, im]
    f([a, b]) {
      if (!b) return `${a}`;
      const im = b === 1 ? "i" : b === -1 ? "-i" : `${b}i`;
      if (!a) return im;
      return `${a} ${b > 0 ? "+" : "-"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}i`;
    },
    conj: ([a, b]) => [a, -b], neg: ([a, b]) => [-a, -b],
    eq: (x, y) => x[0] === y[0] && x[1] === y[1],
  };
  const cpm = (M) => `\\begin{pmatrix} ${M.map((r) => r.map(C.f).join(" & ")).join(" \\\\ ")} \\end{pmatrix}`;
  const fracM = (M, d) => { // (1/d)·M, written nicely
    if (d === 1) return pm(M);
    if (d === -1) return pm(M.map((r) => r.map((x) => -x)));
    return `${d < 0 ? "-" : ""}\\tfrac{1}{${Math.abs(d)}}${pm(M)}`;
  };
  const PAULI = { x: [[[0, 0], [1, 0]], [[1, 0], [0, 0]]], y: [[[0, 0], [0, -1]], [[0, 1], [0, 0]]], z: [[[1, 0], [0, 0]], [[0, 0], [-1, 0]]] };
  Object.assign(GEN, {
    inv2: { lesson: "math-02", name: "Inverse of a 2×2", make() {
      let M, d; do { M = [[R(-4, 6), R(-4, 6)], [R(-4, 6), R(-4, 6)]]; d = det2(M); } while (d === 0 || Math.abs(d) > 12);
      const adj = [[M[1][1], -M[0][1]], [-M[1][0], M[0][0]]];
      const chk = mm(M, adj);
      return { prompt: `Find the inverse of the following matrix. $$M = ${pm(M)}$$`, steps: [
        `The determinant is $${M[0][0]}\\cdot${p(M[1][1])} - ${p(M[0][1])}\\cdot${p(M[1][0])} = ${d}$.`,
        `Exchanging $a$ and $d$ and changing the signs of $b$ and $c$ gives $${pm(adj)}$.`,
        `Answer: $M^{-1} = ${fracM(adj, d)}$`,
        `As a check, $M\\cdot${pm(adj)} = ${pm(chk)} = ${d}\\,I$, so dividing by ${d} gives $I$, as required.`] };
    } },
    diag2: { lesson: "math-02", name: "Diagonalise a 2×2", make() {
      const { M, ls } = eigenMatrix();
      const a = eigvecSteps(M, ls[0]), b = eigvecSteps(M, ls[1]);
      const P = [[a.v[0], b.v[0]], [a.v[1], b.v[1]]], D = [[ls[0], 0], [0, ls[1]]];
      const MP = mm(M, P), PD = mm(P, D);
      return { prompt: `The matrix $M = ${pm(M)}$ has the eigenvalues $${ls[0]}$ and $${ls[1]}$. Find matrices $P$ and $D$ such that $M = PDP^{-1}$, and verify that $MP = PD$.`, steps: [
        `For $\\lambda = ${ls[0]}$, one row of $M - ${p(ls[0])}I$ gives the eigenvector $\\mathbf v_1 = ${vec(a.v)}$.`,
        `For $\\lambda = ${ls[1]}$, the same method gives $\\mathbf v_2 = ${vec(b.v)}$.`,
        `With the eigenvectors as columns, $P = ${pm(P)}$, and with the eigenvalues in the same order, $D = ${pm(D)}$.`,
        `The product $MP$ is $${pm(MP)}$.`,
        `The product $PD$ is $${pm(PD)}$, the same matrix, as required. <span class="why">column 1 is ${ls[0]}·v₁, column 2 is ${ls[1]}·v₂</span>`] };
    } },
    power2: { lesson: "math-02", name: "Powers via M = PDP⁻¹", make() {
      for (;;) {
        const l1 = R(-2, 3), l2 = R(-2, 3); if (l1 === l2) continue;
        const P = pick(PS); const [[a, b], [c, d]] = P; const Pi = [[d, -b], [-c, a]];
        const M = mm(mm(P, [[l1, 0], [0, l2]]), Pi);
        if (Math.max(...M.flat().map(Math.abs)) > 9) continue;
        const n = pick([2, 3]);
        const Dn = [[l1 ** n, 0], [0, l2 ** n]], PDn = mm(P, Dn), Mn = mm(PDn, Pi);
        const direct = n === 2 ? mm(M, M) : mm(mm(M, M), M);
        if (JSON.stringify(direct) !== JSON.stringify(Mn)) continue; // safety check
        return { prompt: `The matrix $M = ${pm(M)}$ has the eigenvector $${vec([a, c])}$ with eigenvalue $${l1}$ and the eigenvector $${vec([b, d])}$ with eigenvalue $${l2}$. Use $M^n = PD^nP^{-1}$ to find $M^${n}$.`, steps: [
          `With the eigenvectors as columns, $P = ${pm(P)}$; since $\\det P = 1$, $P^{-1} = ${pm(Pi)}$.`,
          `The power of the diagonal matrix is $D^${n} = ${pm(Dn)}$. <span class="why">${p(l1)}^${n} = ${l1 ** n}, ${p(l2)}^${n} = ${l2 ** n}</span>`,
          `The product $PD^${n}$ is $${pm(PDn)}$.`,
          `Answer: $M^${n} = (PD^${n})P^{-1} = ${pm(Mn)}$`,
          `As a check, the trace is $${Mn[0][0] + Mn[1][1]}$, which equals $${p(l1)}^${n} + ${p(l2)}^${n} = ${l1 ** n + l2 ** n}$.`] };
      }
    } },
    comm2: { lesson: "math-02", name: "Commutator [A, B]", make() {
      const A = [[R(-3, 4), R(-3, 4)], [R(-3, 4), R(-3, 4)]], B = [[R(-3, 4), R(-3, 4)], [R(-3, 4), R(-3, 4)]];
      const AB = mm(A, B), BA = mm(B, A), K = AB.map((r, i) => r.map((x, j) => x - BA[i][j]));
      const zero = K.flat().every((x) => x === 0);
      return { prompt: `Find the commutator $[A, B]$ of the matrices $A = ${pm(A)}$ and $B = ${pm(B)}$, and state whether they commute.`, steps: [
        `The product $AB$ is $${pm(AB)}$.`, `The product $BA$ is $${pm(BA)}$.`,
        `The commutator is $[A, B] = AB - BA = ${pm(K)}$.`,
        zero ? `It is zero, so the matrices <b>commute</b> and share a set of eigenvectors.` : `It is not zero, so the matrices <b>do not commute</b>.`,
        `As a check, the trace is $${K[0][0]} + ${p(K[1][1])} = 0$, as it must be for every commutator.`] };
    } },
    herm2: { lesson: "math-02", name: "Hermitian? Find A†", make() {
      const kind = pick(["herm", "herm", "anti", "none"]);
      const z = () => [R(-3, 3), R(-3, 3)];
      let A;
      if (kind === "herm") { const o = z(); A = [[[R(-4, 5), 0], o], [C.conj(o), [R(-4, 5), 0]]]; }
      else if (kind === "anti") { const o = z(); A = [[[0, R(-3, 3)], o], [C.neg(C.conj(o)), [0, R(-3, 3)]]]; }
      else { for (;;) { A = [[z(), z()], [z(), z()]]; const H = A[0][1], L = A[1][0]; if (!C.eq(L, C.conj(H)) && !C.eq(L, C.neg(C.conj(H)))) break; } }
      const Ad = [[C.conj(A[0][0]), C.conj(A[1][0])], [C.conj(A[0][1]), C.conj(A[1][1])]];
      const isH = A.every((r, i) => r.every((x, j) => C.eq(x, Ad[i][j])));
      const isA = A.every((r, i) => r.every((x, j) => C.eq(x, C.neg(Ad[i][j]))));
      const verdict = isH ? `Since $A^\\dagger = A$, the matrix is <b>Hermitian</b>.` : isA ? `Since $A^\\dagger = -A$, the matrix is <b>anti-Hermitian</b>, so $iA$ is Hermitian.` : `Since $A^\\dagger$ equals neither $A$ nor $-A$, the matrix is <b>neither</b> Hermitian nor anti-Hermitian.`;
      return { prompt: `For the matrix $A = ${cpm(A)}$, find $A^\\dagger$, and state whether $A$ is Hermitian, anti-Hermitian or neither.`, steps: [
        `Conjugating every entry gives $${cpm(A.map((r) => r.map(C.conj)))}$.`,
        `Transposing gives $A^\\dagger = ${cpm(Ad)}$.`,
        `By the quick test, the diagonal ${[A[0][0], A[1][1]].every((x) => !x[1]) ? "is real" : "is not entirely real"}, and the lower entry $${C.f(A[1][0])}$ is to be compared with the conjugate of the upper entry, $${C.f(C.conj(A[0][1]))}$.`,
        verdict] };
    } },
    pauli: { lesson: "math-02", name: "Pauli algebra", make() {
      const ks = ["x", "y", "z"], cyc = { x: "y", y: "z", z: "x" };
      const a = pick(ks), b = pick(ks), comm = Math.random() < 0.4;
      const third = ks.find((k) => k !== a && k !== b);
      let ans, why;
      if (a === b) { ans = comm ? "0" : "I"; why = comm ? "Every matrix commutes with itself." : `Each Pauli matrix squares to the identity: $\\sigma_${a}^2 = I$.`; }
      else {
        const s = cyc[a] === b ? 1 : -1; // σaσb = s·i·σ_third
        if (comm) { ans = `${s > 0 ? "" : "-"}2i\\sigma_${third}`; why = `By the rules, $\\sigma_${a}\\sigma_${b} = ${s > 0 ? "" : "-"}i\\sigma_${third}$ and $\\sigma_${b}\\sigma_${a} = ${s > 0 ? "-" : ""}i\\sigma_${third}$; subtracting gives the commutator.`; }
        else { ans = `${s > 0 ? "" : "-"}i\\sigma_${third}`; why = s > 0 ? `The order ${a}→${b} follows the cyclic order x→y→z→x, so the coefficient is $+i$.` : `The order ${a}→${b} is against the cyclic order, so the sign changes and the coefficient is $-i$.`; }
      }
      const prod = (X, Y) => X.map((r) => Y[0].map((_, j) => r.reduce((acc, x, k) => { const y = Y[k][j]; return [acc[0] + x[0] * y[0] - x[1] * y[1], acc[1] + x[0] * y[1] + x[1] * y[0]]; }, [0, 0])));
      const P1 = prod(PAULI[a], PAULI[b]);
      const steps = [why, `Answer: $${comm ? `[\\sigma_${a}, \\sigma_${b}]` : `\\sigma_${a}\\sigma_${b}`} = ${ans}$`];
      if (!comm) steps.push(`As a check, multiplying the matrices gives $\\sigma_${a}\\sigma_${b} = ${cpm(P1)}$.`);
      return { prompt: `Using the rules of Pauli-matrix algebra, without multiplying the matrices out, find $${comm ? `[\\sigma_${a}, \\sigma_${b}]` : `\\sigma_${a}\\sigma_${b}`}$.`, steps };
    } },
  });

  // ---------- Lesson 03: vector calculus. Polynomials are lists of terms [c, ex, ey, ez]. ----------
  const VARS = ["x", "y", "z"];
  const pclean = (P) => { // combine like terms, drop zeros, fixed order
    const m = new Map();
    for (const [c, a, b, d] of P) { const k = `${a},${b},${d}`; m.set(k, (m.get(k) || 0) + c); }
    return [...m].filter(([, c]) => c !== 0).map(([k, c]) => [c, ...k.split(",").map(Number)])
      .sort((u, v) => (v[1] + v[2] + v[3]) - (u[1] + u[2] + u[3]) || v[1] - u[1] || v[2] - u[2]);
  };
  const pd = (P, i) => pclean(P.filter((t) => t[i + 1] > 0).map((t) => { const u = t.slice(); u[0] *= t[i + 1]; u[i + 1] -= 1; return u; }));
  const pev = (P, pt) => P.reduce((s, [c, a, b, d]) => s + c * pt[0] ** a * pt[1] ** b * pt[2] ** d, 0);
  const pneg = (P) => P.map((t) => [-t[0], ...t.slice(1)]);
  const pf = (P) => { // LaTeX
    P = pclean(P); if (!P.length) return "0";
    return P.map(([c, ...e], i) => {
      const mono = e.map((n, j) => (n === 0 ? "" : n === 1 ? VARS[j] : `${VARS[j]}^${n}`)).join("");
      const a = Math.abs(c), co = mono && a === 1 ? "" : `${a}`;
      return `${c < 0 ? (i ? " - " : "-") : i ? " + " : ""}${co}${mono}`;
    }).join("");
  };
  const rmono = (deg) => { const e = [0, 0, 0]; for (let k = 0; k < deg; k++) e[R(0, 2)]++; return [pick([-3, -2, -1, 1, 1, 2, 2, 3]), ...e]; };
  const rpoly = (n, lo, hi) => { let P; do { P = pclean(Array.from({ length: n }, () => rmono(R(lo, hi)))); } while (P.length < Math.min(n, 2)); return P; };
  const rpt = () => [R(-2, 2), R(-2, 2), R(-2, 2)];
  const sub = (P, pt) => { // show the substitution: 2x²y at (1,−1,2) → 2·(1)²·(−1)
    if (!P.length) return "0";
    return P.map(([c, ...e], i) => {
      const parts = e.map((n, j) => (n === 0 ? "" : `${p(pt[j])}${n > 1 ? `^${n}` : ""}`)).filter(Boolean);
      const body = [Math.abs(c) === 1 && parts.length ? "" : `${Math.abs(c)}`, ...parts].filter(Boolean).join("\\cdot ");
      return `${c < 0 ? (i ? " - " : "-") : i ? " + " : ""}${body}`;
    }).join("");
  };
  const sqrtS = (n) => { // √n simplified: [outside, inside]
    let o = 1, k = 2, m = n; while (k * k <= m) { if (m % (k * k) === 0) { m /= k * k; o *= k; } else k++; }
    return [o, m];
  };
  const sqrtF = (n) => { const [o, m] = sqrtS(n); return m === 1 ? `${o}` : `${o === 1 ? "" : o}\\sqrt{${m}}`; };
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

  Object.assign(GEN, {
    cross3: { lesson: "math-03", name: "Cross product", make() {
      let a, b, c; do { a = [R(-3, 3), R(-3, 3), R(-3, 3)]; b = [R(-3, 3), R(-3, 3), R(-3, 3)]; c = cross(a, b); } while (c.every((x) => !x));
      return { prompt: `Find the cross product $\\mathbf a\\times\\mathbf b$ of the vectors $\\mathbf a = ${vec(a)}$ and $\\mathbf b = ${vec(b)}$.`, steps: [
        `The x-component is $a_yb_z - a_zb_y = ${p(a[1])}\\cdot${p(b[2])} - ${p(a[2])}\\cdot${p(b[1])} = ${a[1] * b[2]} - ${p(a[2] * b[1])} = ${c[0]}$.`,
        `The y-component is $a_zb_x - a_xb_z = ${p(a[2])}\\cdot${p(b[0])} - ${p(a[0])}\\cdot${p(b[2])} = ${a[2] * b[0]} - ${p(a[0] * b[2])} = ${c[1]}$.`,
        `The z-component is $a_xb_y - a_yb_x = ${p(a[0])}\\cdot${p(b[1])} - ${p(a[1])}\\cdot${p(b[0])} = ${a[0] * b[1]} - ${p(a[1] * b[0])} = ${c[2]}$.`,
        `Answer: $\\mathbf a\\times\\mathbf b = ${vec(c)}$`,
        `As a check, $(\\mathbf a\\times\\mathbf b)\\cdot\\mathbf a = ${c.map((x, i) => `${p(x)}\\cdot${p(a[i])}`).join(" + ")} = ${dot(c, a)}$, since the cross product is perpendicular to both vectors.`] };
    } },
    grad3: { lesson: "math-03", name: "Gradient at a point", make() {
      let f, pt, g; do { f = rpoly(3, 1, 3); pt = rpt(); g = [0, 1, 2].map((i) => pev(pd(f, i), pt)); } while (g.every((x) => !x) || g.some((x) => Math.abs(x) > 60));
      return { prompt: `For the function $f = ${pf(f)}$, find the gradient $\\nabla f$ at the point $${vec(pt)}$.`, steps: [0, 1, 2].map((i) =>
        `The partial derivative is $\\partial f/\\partial ${VARS[i]} = ${pf(pd(f, i))}$, which at the point equals $${sub(pd(f, i), pt)} = ${g[i]}$.`).concat([
        `Answer: $\\nabla f = ${vec(g)}$`,
        `<span class="why">In each partial derivative, the other two variables are held fixed.</span>`]) };
    } },
    div3: { lesson: "math-03", name: "Divergence", make() {
      let F, pt, parts; do { F = [rpoly(2, 1, 3), rpoly(2, 1, 3), rpoly(2, 1, 3)]; pt = rpt(); parts = [0, 1, 2].map((i) => pd(F[i], i)); } while (parts.every((P) => !P.length) || Math.abs(parts.reduce((s, P) => s + pev(P, pt), 0)) > 60);
      const vals = parts.map((P) => pev(P, pt)), tot = vals.reduce((a, b) => a + b, 0);
      return { prompt: `For the vector field $\\mathbf F = \\big(${pf(F[0])},\\ ${pf(F[1])},\\ ${pf(F[2])}\\big)$, find the divergence $\\nabla\\cdot\\mathbf F$ and its value at $${vec(pt)}$.`, steps: [
        ...[0, 1, 2].map((i) => `The ${VARS[i]}-derivative of the ${VARS[i]}-component is $\\partial F_${VARS[i]}/\\partial ${VARS[i]} = ${pf(parts[i])}$.`),
        `Adding the three terms gives $\\nabla\\cdot\\mathbf F = ${pf([].concat(...parts))}$.`,
        `Answer: at the point $${vec(pt)}$, $\\nabla\\cdot\\mathbf F = ${vals.map(p).join(" + ")} = ${tot}$`] };
    } },
    curl3: { lesson: "math-03", name: "Curl", make() {
      let F, c, pt; do {
        F = [rpoly(2, 1, 2), rpoly(2, 1, 2), rpoly(2, 1, 2)]; pt = rpt();
        c = [pclean([...pd(F[2], 1), ...pneg(pd(F[1], 2))]), pclean([...pd(F[0], 2), ...pneg(pd(F[2], 0))]), pclean([...pd(F[1], 0), ...pneg(pd(F[0], 1))])];
      } while (c.every((P) => !P.length) || c.some((P) => Math.abs(pev(P, pt)) > 40));
      const L = [["y", "z", 2, 1], ["z", "x", 0, 2], ["x", "y", 1, 0]]; // component i: ∂_a F_b − ∂_b F_a
      return { prompt: `For the vector field $\\mathbf F = \\big(${pf(F[0])},\\ ${pf(F[1])},\\ ${pf(F[2])}\\big)$, find the curl $\\nabla\\times\\mathbf F$ and its value at $${vec(pt)}$.`, steps: [
        ...L.map(([a, b, i, j], k) => `The ${VARS[k]}-component is $\\partial_${a}F_${b === "z" ? "z" : b} - \\partial_${b}F_${a} = (${pf(pd(F[i], VARS.indexOf(a)))}) - (${pf(pd(F[j], VARS.indexOf(b)))}) = ${pf(c[k])}$.`),
        `Hence $\\nabla\\times\\mathbf F = \\big(${c.map(pf).join(",\\ ")}\\big)$.`,
        `Answer: at the point $${vec(pt)}$, $\\nabla\\times\\mathbf F = ${vec(c.map((P) => pev(P, pt)))}$`] };
    } },
    dirder: { lesson: "math-03", name: "Directional derivative", make() {
      const DIRS = [[1, 2, 2, 3], [2, 1, 2, 3], [2, 2, 1, 3], [3, 4, 0, 5], [0, 3, 4, 5], [4, 0, 3, 5], [2, 3, 6, 7], [6, 2, 3, 7], [1, 0, 0, 1], [0, 0, 1, 1]];
      let f, pt, g; do { f = rpoly(3, 1, 3); pt = rpt(); g = [0, 1, 2].map((i) => pev(pd(f, i), pt)); } while (g.every((x) => !x) || g.some((x) => Math.abs(x) > 40));
      const d = pick(DIRS), s = [pick([1, -1]), pick([1, -1]), pick([1, -1])], u = d.slice(0, 3).map((x, i) => x * s[i]), L = d[3];
      const num = dot(g, u);
      return { prompt: `For the function $f = ${pf(f)}$, find the rate of change of $f$ at the point $${vec(pt)}$ in the direction of the vector $${vec(u)}$.`, steps: [
        `The gradient is $\\nabla f = \\big(${[0, 1, 2].map((i) => pf(pd(f, i))).join(",\\ ")}\\big)$.`,
        `At the point, $\\nabla f = ${vec(g)}$.`,
        `The length of the direction vector is $\\sqrt{${u.map((x) => `${p(x)}^2`).join(" + ")}} = \\sqrt{${L * L}} = ${L}$, so the unit vector is $\\hat{\\mathbf u} = \\tfrac{1}{${L}}${vec(u)}$.`,
        `The directional derivative is $\\nabla f\\cdot\\hat{\\mathbf u} = \\tfrac{1}{${L}}\\big(${g.map((x, i) => `${p(x)}\\cdot${p(u[i])}`).join(" + ")}\\big) = \\tfrac{${num}}{${L}}$.`,
        `Answer: $${frac(num, L)}$ <span class="why">Forgetting to divide by the length is the classic error.</span>`] };
    } },
    normal3: { lesson: "math-03", name: "Normal to a surface", make() {
      let f, pt, g, c; do {
        const A = [R(1, 3), R(1, 3), R(1, 3)], kind = pick(["quad", "quad", "mixed"]);
        f = kind === "quad" ? A.map((a, i) => { const e = [0, 0, 0]; e[i] = 2; return [a, ...e]; }) : pclean([[A[0], 2, 0, 0], [pick([-2, -1, 1, 2]), 0, 1, 1], [A[2], 0, 0, 1]]);
        pt = rpt(); g = [0, 1, 2].map((i) => pev(pd(f, i), pt)); c = pev(f, pt);
      } while (g.every((x) => !x) || c <= 0);
      const n2 = dot(g, g), k = g.reduce((a, b) => gcd(a, b), 0) || 1, gs = g.map((x) => x / k), m2 = dot(gs, gs);
      return { prompt: `Find the unit normal to the surface $${pf(f)} = ${c}$ at the point $${vec(pt)}$.`, steps: [
        `First check that the point lies on the surface: $${sub(f, pt)} = ${c}$.`,
        `The gradient is $\\nabla f = \\big(${[0, 1, 2].map((i) => pf(pd(f, i))).join(",\\ ")}\\big)$.`,
        `At the point, $\\nabla f = ${vec(g)}$${k > 1 ? `, which equals $${k}${vec(gs)}$` : ""}.`,
        `The length of the direction is $|${vec(gs)}| = \\sqrt{${gs.map((x) => `${p(x)}^2`).join(" + ")}} = \\sqrt{${m2}}${sqrtF(m2) !== `\\sqrt{${m2}}` ? ` = ${sqrtF(m2)}` : ""}$.`,
        `Answer: $\\hat{\\mathbf n} = \\pm\\dfrac{${vec(gs)}}{${sqrtF(m2)}}$ <span class="why">Either sign gives a normal; $|\\nabla f| = ${sqrtF(n2)}$.</span>`] };
    } },
    radial: { lesson: "math-03", name: "Divergence of rⁿ r̂", make() {
      const n = pick([-3, -2, -1, 0, 1, 2, 3]), r = R(1, 3), val = (n + 2) * r ** (n - 1);
      const pw = n + 2, rp = n - 1;
      const cr = (c, e) => (e === 0 ? `${c}` : `${c === 1 ? "" : c === -1 ? "-" : c}r^{${e}}`);
      const valS = rp >= 0 ? `${val}` : frac(n + 2, r ** (1 - n));
      return { prompt: `Find the divergence $\\nabla\\cdot(r^{${n}}\\,\\hat{\\mathbf r})$ for $r \\neq 0$, and its value at $r = ${r}$.`, steps: [
        `In spherical coordinates, a radial field has $\\nabla\\cdot(F_r\\hat{\\mathbf r}) = \\dfrac{1}{r^2}\\dfrac{d}{dr}(r^2F_r)$.`,
        `Here $r^2\\cdot r^{${n}} = r^{${pw}}$.`,
        `Its derivative is $\\dfrac{d}{dr}r^{${pw}} = ${pw === 0 ? "0" : cr(pw, pw - 1)}$.`,
        pw === 0 ? `The divergence is therefore <b>0</b> everywhere except at $r = 0$. <span class="why">This is the Coulomb field: its entire source sits at the origin.</span>`
          : `Dividing by $r^2$ gives $${cr(pw, rp)}$, which agrees with $(n+2)r^{n-1}$ for $n = ${n}$.`,
        pw === 0 ? `Answer: at $r = ${r}$, the value is $0$` : `Answer: at $r = ${r}$, the value is $${pw}\\cdot${r}^{${rp}} = ${valS}$`] };
    } },
  });

  // ---------- Lesson 04: calculus refresh ----------
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  const dfact = (n) => (n <= 0 ? 1 : n * dfact(n - 2)); // double factorial, (−1)!! = 1
  const sqrtPiOver = (a) => (a === 1 ? "\\sqrt{\\pi}" : `\\sqrt{\\pi/${a}}`);
  Object.assign(GEN, {
    gammaint: { lesson: "math-04", name: "Gamma-function integrals", make() {
      if (Math.random() < 0.65) {
        const n = R(1, 5), a = n >= 4 ? R(1, 3) : R(1, 4);
        return { prompt: `Evaluate the integral $\\displaystyle\\int_0^\\infty x^{${n}}e^{-${a === 1 ? "" : a}x}\\,dx$.`, steps: [
          `Use the result $\\int_0^\\infty x^ne^{-ax}dx = \\dfrac{n!}{a^{n+1}}$ with $n = ${n}$ and $a = ${a}$.`,
          `Here $${n}! = ${fact(n)}$ and $${a}^{${n + 1}} = ${a ** (n + 1)}$.`,
          `Answer: $\\dfrac{${fact(n)}}{${a ** (n + 1)}}${gcd(fact(n), a ** (n + 1)) > 1 ? ` = ${frac(fact(n), a ** (n + 1))}` : ""}$`] };
      }
      const m = R(1, 4), num = dfact(2 * m - 1), den = 2 ** m;
      const chain = Array.from({ length: m }, (_, i) => `\\tfrac{${2 * (m - i) - 1}}{2}`).join("\\cdot ");
      return { prompt: `Find the value of the Gamma function $\\Gamma\\left(\\tfrac{${2 * m + 1}}{2}\\right)$, given that $\\Gamma(\\tfrac12) = \\sqrt\\pi$.`, steps: [
        `Apply the rule $\\Gamma(n+1) = n\\,\\Gamma(n)$ repeatedly until you reach $\\Gamma(\\tfrac12) = \\sqrt\\pi$.`,
        `This gives $\\Gamma(\\tfrac{${2 * m + 1}}{2}) = ${chain}\\cdot\\Gamma(\\tfrac12)$.`,
        `The numerator is $${Array.from({ length: m }, (_, i) => 2 * (m - i) - 1).join("\\cdot ")} = ${num}$ and the denominator is $2^{${m}} = ${den}$.`,
        `Answer: $${frac(num, den)}\\sqrt\\pi$`] };
    } },
    gaussmom: { lesson: "math-04", name: "Gaussian integrals", make() {
      const a = R(1, 4), kind = pick(["even", "even", "even", "odd", "half"]);
      if (kind === "odd") {
        const n = pick([1, 3, 5]);
        return { prompt: `Evaluate the integral $\\displaystyle\\int_{-\\infty}^\\infty x^{${n}}e^{-${a === 1 ? "" : a}x^2}dx$.`, steps: [
          `Replacing $x$ by $-x$ gives $(-x)^{${n}} = -x^{${n}}$, while $e^{-${a === 1 ? "" : a}x^2}$ is unchanged, so the integrand is <b>odd</b>.`,
          `The integral of an odd function over a symmetric range is zero, because the left half cancels the right half.`,
          `Answer: $0$`] };
      }
      const k = kind === "half" ? 0 : R(0, 2);
      const steps = [`Start from $I_0 = \\displaystyle\\int_{-\\infty}^\\infty e^{-ax^2}dx = \\sqrt{\\pi/a}$, which for $a = ${a}$ is $${sqrtPiOver(a)}$.`];
      if (k >= 1) steps.push(`Applying $-\\dfrac{d}{da}$ brings down a factor $x^2$, which gives $I_1 = \\dfrac{1}{2a}I_0 = \\dfrac{1}{${2 * a}}${sqrtPiOver(a)}$.`);
      if (k >= 2) steps.push(`Applying it once more gives $I_2 = \\dfrac{3}{2a}I_1 = \\dfrac{3}{${2 * a}}\\cdot\\dfrac{1}{${2 * a}}${sqrtPiOver(a)} = \\dfrac{3}{${4 * a * a}}${sqrtPiOver(a)}$.`);
      let num = dfact(2 * k - 1), den = (2 * a) ** k;
      if (kind === "half") { den *= 2; steps.push(`The range is only from $0$ to $\\infty$, so the integral is half of this, $\\tfrac12${sqrtPiOver(a)}$.`); }
      // tidy √(π/4) = √π/2
      let root = sqrtPiOver(a);
      if (a === 4) { den *= 2; root = "\\sqrt{\\pi}"; steps.push(`Simplify using $\\sqrt{\\pi/4} = \\tfrac{\\sqrt\\pi}{2}$.`); }
      const coef = frac(num, den);
      steps.push(`Answer: $${coef === "1" ? "" : coef}${root}$`);
      return { prompt: `Evaluate the integral $\\displaystyle\\int_{${kind === "half" ? "0" : "-\\infty"}}^\\infty ${k ? `x^{${2 * k}}` : ""}e^{-${a === 1 ? "" : a}x^2}dx$.`, steps };
    } },
    limser: { lesson: "math-04", name: "Limits by series", make() {
      const a = R(1, 4), b = R(1, 4), A = a === 1 ? "" : a, B = b === 1 ? "" : b;
      const T = [
        () => ({ q: `\\dfrac{e^{${A}x} - 1 - ${A}x}{x^2}`, s: [`Expand the exponential: $e^{${A}x} = 1 + ${A}x + \\dfrac{${a * a}x^2}{2} + \\dots$.`, `The numerator is therefore $\\dfrac{${a * a}}{2}x^2 + \\dots$; divide it by $x^2$.`], n: a * a, d: 2 }),
        () => ({ q: `\\dfrac{1 - \\cos ${A}x}{x^2}`, s: [`Expand the cosine: $\\cos ${A}x = 1 - \\dfrac{(${A}x)^2}{2} + \\dots = 1 - \\dfrac{${a * a}x^2}{2} + \\dots$.`, `The numerator is therefore $\\dfrac{${a * a}}{2}x^2 + \\dots$; divide it by $x^2$.`], n: a * a, d: 2 }),
        () => ({ q: `\\dfrac{\\sin ${A}x - ${A}x}{x^3}`, s: [`Expand the sine: $\\sin ${A}x = ${A}x - \\dfrac{(${A}x)^3}{6} + \\dots = ${A}x - \\dfrac{${a ** 3}x^3}{6} + \\dots$.`, `The numerator is therefore $-\\dfrac{${a ** 3}}{6}x^3 + \\dots$; divide it by $x^3$.`], n: -(a ** 3), d: 6 }),
        () => ({ q: `\\dfrac{\\ln(1 + ${A}x) - ${A}x}{x^2}`, s: [`Expand the logarithm: $\\ln(1 + ${A}x) = ${A}x - \\dfrac{(${A}x)^2}{2} + \\dots$.`, `The numerator is therefore $-\\dfrac{${a * a}}{2}x^2 + \\dots$; divide it by $x^2$.`], n: -a * a, d: 2 }),
        () => ({ q: `\\dfrac{1 - \\cos ${A}x}{1 - \\cos ${B}x}`, s: [`The numerator is $\\dfrac{${a * a}x^2}{2} + \\dots$ and the denominator is $\\dfrac{${b * b}x^2}{2} + \\dots$.`, `The ratio of the leading terms is $\\dfrac{${a * a}}{${b * b}}$.`], n: a * a, d: b * b }),
        () => ({ q: `\\dfrac{\\sin ${A}x}{e^{${B}x} - 1}`, s: [`The numerator is $${A}x + \\dots$ and the denominator is $${B}x + \\dots$.`, `The ratio of the leading terms is $\\dfrac{${a}}{${b}}$.`], n: a, d: b }),
      ];
      const t = pick(T)();
      return { prompt: `Evaluate the limit $\\displaystyle\\lim_{x\\to0}${t.q}$.`, steps: [...t.s, `Answer: $${frac(t.n, t.d)}$ <span class="why">as x → 0, the higher powers vanish</span>`] };
    } },
    stat2: { lesson: "math-04", name: "Stationary points (2 variables)", make() {
      let a, b, c, D; do { a = pick([-2, -1, 1, 2, 3]); b = R(-3, 3); c = pick([-2, -1, 1, 2, 3]); D = 4 * a * c - b * b; } while (D === 0);
      const x0 = R(-3, 3), y0 = R(-3, 3), d = -(2 * a * x0 + b * y0), e = -(b * x0 + 2 * c * y0);
      const f = [[a, 2, 0, 0], [b, 1, 1, 0], [c, 0, 2, 0], [d, 1, 0, 0], [e, 0, 1, 0]];
      const val = a * x0 * x0 + b * x0 * y0 + c * y0 * y0 + d * x0 + e * y0;
      const kind = D < 0 ? "a <b>saddle</b> point" : a > 0 ? "a <b>minimum</b>" : "a <b>maximum</b>";
      return { prompt: `Find the stationary point of the following function, state whether it is a maximum, a minimum or a saddle point, and find the value of the function there: $f = ${pf(f)}$.`, steps: [
        `The first condition is $f_x = ${pf(pd(f, 0))} = 0$.`, `The second condition is $f_y = ${pf(pd(f, 1))} = 0$.`,
        `Solving the pair gives $x = ${x0}$, $y = ${y0}$. <span class="why">check in f_x: ${2 * a}·${p(x0)} + ${p(b)}·${p(y0)} + ${p(d)} = 0</span>`,
        `The second derivatives are $f_{xx} = ${2 * a}$, $f_{yy} = ${2 * c}$ and $f_{xy} = ${b}$, so $D = ${2 * a}\\cdot${p(2 * c)} - ${p(b)}^2 = ${D}$.`,
        `Since ${D < 0 ? "D < 0" : `D > 0 and f<sub>xx</sub> ${a > 0 ? "> 0" : "< 0"}`}, the point $(${x0}, ${y0})$ is ${kind}, and there $f = ${val}$`] };
    } },
    lagr: { lesson: "math-04", name: "Lagrange multipliers", make() {
      const P = R(1, 3), Q = pick([-3, -2, -1, 1, 2, 3]), k = pick([-2, -1, 1, 2]), s2 = P * P + Q * Q, r = k * s2;
      const line = pf([[P, 1, 0, 0], [Q, 0, 1, 0]]);
      return { prompt: `Using the method of Lagrange multipliers, find the minimum value of $x^2 + y^2$ for points on the line $${line} = ${r}$.`, steps: [
        `The gradients are $\\nabla f = (2x, 2y)$ and $\\nabla g = (${P}, ${Q})$.`,
        `The condition $\\nabla f = \\lambda\\nabla g$ gives $2x = ${P === 1 ? "" : P}\\lambda$ and $2y = ${Q === 1 ? "" : Q === -1 ? "-" : Q}\\lambda$, so $x = ${P === 1 ? "" : P}\\lambda/2$ and $y = ${Q === 1 ? "" : Q === -1 ? "-" : Q}\\lambda/2$.`,
        `Substituting into the line gives $\\dfrac{\\lambda}{2}(${P}^2 + ${p(Q)}^2) = ${r}$, that is, $\\dfrac{\\lambda}{2}\\cdot${s2} = ${r}$, so $\\lambda/2 = ${k}$.`,
        `The point is $x = ${P}\\cdot${p(k)} = ${P * k}$, $y = ${p(Q)}\\cdot${p(k)} = ${Q * k}$.`,
        `The minimum value is $${p(P * k)}^2 + ${p(Q * k)}^2 = ${k * k * s2}$. <span class="why">this is the squared distance from the origin to the line</span>`] };
    } },
    jac2: { lesson: "math-04", name: "Jacobian of a change of variables", make() {
      let a, b, c, d, J; do { a = R(-3, 3); b = R(-3, 3); c = R(-3, 3); d = R(-3, 3); J = a * d - b * c; } while (J === 0);
      const ex = (m, n) => pf([].concat(m ? [[m, 1, 0, 0]] : [], n ? [[n, 0, 1, 0]] : [])).replace(/x/g, "u").replace(/y/g, "v");
      return { prompt: `The variables $x$ and $y$ are changed to new variables $u$ and $v$ by $x = ${ex(a, b)}$ and $y = ${ex(c, d)}$. Find the absolute value of the Jacobian, $|J|$, such that $dx\\,dy = |J|\\,du\\,dv$.`, steps: [
        `The partial derivatives are $x_u = ${a}$, $x_v = ${b}$, $y_u = ${c}$ and $y_v = ${d}$.`,
        `The Jacobian is $J = \\det${pm([[a, b], [c, d]])} = ${a}\\cdot${p(d)} - ${p(b)}\\cdot${p(c)} = ${J}$.`,
        `Answer: $|J| = ${Math.abs(J)}$ <span class="why">a unit square in the (u, v) plane becomes a parallelogram of area ${Math.abs(J)}</span>`] };
    } },
  });

  // ---------- Lesson 05: ODEs. Fractions are [num, den]. ----------
  const fr = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return [n / g, d / g]; };
  const frS = ([n, d]) => (d === 1 ? `${n}` : `${n < 0 ? "-" : ""}\\tfrac{${Math.abs(n)}}{${d}}`);
  const ex = (r) => (r === 0 ? "" : `e^{${r === 1 ? "" : r === -1 ? "-" : r}x}`);
  const trig = (f, b) => `\\${f} ${b === 1 ? "" : b}x`;
  const sumT = (terms) => { // [[fraction, body], ...] → "3e^{2x} - \tfrac{1}{2}xe^{x}"
    const out = terms.filter(([c]) => c[0] !== 0).map(([c, b], i) => {
      const neg = c[0] < 0, a = [Math.abs(c[0]), c[1]];
      const cs = a[0] === 1 && a[1] === 1 && b ? "" : frS(a);
      return `${neg ? (i ? " - " : "-") : i ? " + " : ""}${cs}${b}`;
    });
    return out.length ? out.join("") : "0";
  };
  const odeL = (b, c) => `y'' ${b ? `${b > 0 ? "+" : "-"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}y'` : ""} ${c ? `${c > 0 ? "+" : "-"} ${Math.abs(c) === 1 ? "" : Math.abs(c)}y` : ""}`.replace(/\s+/g, " ").trim();
  const charP = (b, c) => `m^2 ${b ? `${b > 0 ? "+" : "-"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}m` : ""} ${c ? `${c > 0 ? "+" : "-"} ${Math.abs(c)}` : ""}`.replace(/\s+/g, " ").trim();
  const rootCase = () => { // y'' + by' + cy = 0 with nice roots
    const kind = pick(["dist", "dist", "rep", "cx"]);
    if (kind === "dist") { let r1, r2; do { r1 = R(-4, 4); r2 = R(-4, 4); } while (r1 <= r2); return { kind, r1, r2, b: -(r1 + r2), c: r1 * r2 }; }
    if (kind === "rep") { const r = pick([-3, -2, -1, 1, 2, 3]); return { kind, r, b: -2 * r, c: r * r }; }
    const al = R(-3, 2), be = R(1, 4); return { kind, al, be, b: -2 * al, c: al * al + be * be };
  };
  const rootSteps = (k) => {
    const st = [`Trying $y = e^{mx}$ gives the characteristic equation $${charP(k.b, k.c)} = 0$.`];
    if (k.kind === "dist") st.push(`Its roots are $m = ${k.r1}$ and $m = ${k.r2}$. <span class="why">check: sum ${k.r1 + k.r2} = ${-k.b}, product ${k.r1 * k.r2} = ${k.c}</span>`);
    else if (k.kind === "rep") st.push(`It factorises as $(m ${k.r > 0 ? "-" : "+"} ${Math.abs(k.r)})^2 = 0$, so $m = ${k.r}$ is a repeated root.`);
    else st.push(`Its roots are $m = \\dfrac{${-k.b} \\pm \\sqrt{${k.b * k.b} - ${4 * k.c}}}{2} = \\dfrac{${-k.b} \\pm \\sqrt{${k.b * k.b - 4 * k.c}}}{2} = ${k.al === 0 ? "" : k.al} \\pm ${k.be === 1 ? "" : k.be}i$.`);
    return st;
  };
  Object.assign(GEN, {
    charroots: { lesson: "math-05", name: "General solution (constant coefficients)", make() {
      const k = rootCase();
      const ans = k.kind === "dist" ? `Ae^{${k.r1 === 1 ? "" : k.r1 === -1 ? "-" : k.r1}x} + Be^{${k.r2 === 1 ? "" : k.r2 === -1 ? "-" : k.r2}x}`.replace("Ae^{0x}", "A").replace("Be^{0x}", "B")
        : k.kind === "rep" ? `(A + Bx)${ex(k.r)}` : `${ex(k.al)}\\big(A${trig("cos", k.be)} + B${trig("sin", k.be)}\\big)`;
      const why = { dist: "two different real roots", rep: "a repeated root: the second solution is x times the first", cx: "complex roots α ± iβ: e^{αx} times cos and sin of βx" }[k.kind];
      return { prompt: `Find the general solution of the differential equation $${odeL(k.b, k.c)} = 0$.`, steps: [...rootSteps(k), `Answer: $y = ${ans}$ <span class="why">${why}</span>`] };
    } },
    ivp2: { lesson: "math-05", name: "Initial-value problem", make() {
      const k = rootCase(), y0 = R(-3, 3), v0 = R(-4, 4);
      if (!y0 && !v0) return this.make();
      const st = rootSteps(k);
      let ans;
      if (k.kind === "dist") {
        const A = fr(v0 - k.r2 * y0, k.r1 - k.r2), B = fr(k.r1 * y0 - v0, k.r1 - k.r2);
        st.push(`The general solution is $y = A${ex(k.r1)} + B${ex(k.r2)}$.`, `The condition on $y(0)$ gives $A + B = ${y0}$, and the condition on $y'(0)$ gives $${k.r1}A + ${p(k.r2)}B = ${v0}$.`,
          `Solving these gives $A = ${frS(A)}$ and $B = ${frS(B)}$. <span class="why">A = (${v0} − (${k.r2})(${y0}))/(${k.r1} − (${k.r2}))</span>`);
        ans = sumT([[A, ex(k.r1)], [B, ex(k.r2)]]);
      } else if (k.kind === "rep") {
        const A = fr(y0), B = fr(v0 - k.r * y0);
        st.push(`The general solution is $y = (A + Bx)${ex(k.r)}$.`, `At $x = 0$, $y(0) = A = ${y0}$.`, `The derivative is $y' = B${ex(k.r)} ${k.r < 0 ? "-" : "+"} ${Math.abs(k.r) === 1 ? "" : Math.abs(k.r)}(A + Bx)${ex(k.r)}$, so $y'(0) = B ${k.r < 0 ? "-" : "+"} ${Math.abs(k.r) === 1 ? "" : Math.abs(k.r)}A = ${v0}$, which gives $B = ${frS(B)}$.`);
        ans = sumT([[A, ex(k.r)], [B, `x${ex(k.r)}`]]);
      } else {
        const A = fr(y0), B = fr(v0 - k.al * y0, k.be);
        st.push(`The general solution is $y = ${ex(k.al)}(A${trig("cos", k.be)} + B${trig("sin", k.be)})$.`, `At $x = 0$, $y(0) = A = ${y0}$.`,
          `Differentiating and setting $x = 0$ gives $y'(0) = ${k.al === 0 ? "" : `${k.al === 1 ? "" : k.al === -1 ? "-" : k.al}A + `}${k.be === 1 ? "" : k.be}B = ${v0}$, so $B = ${frS(B)}$.`);
        const inner = sumT([[A, trig("cos", k.be)], [B, trig("sin", k.be)]]);
        ans = k.al === 0 ? inner : `${ex(k.al)}\\big(${inner}\\big)`;
      }
      st.push(`Answer: $y = ${ans}$`);
      return { prompt: `Solve the differential equation $${odeL(k.b, k.c)} = 0$ subject to the initial conditions $y(0) = ${y0}$, $y'(0) = ${v0}$.`, steps: st };
    } },
    partsol: { lesson: "math-05", name: "Particular solution", make() {
      const b = R(-4, 4); let c; do { c = R(-6, 6); } while (!c);
      const P = (m) => m * m + b * m + c, kind = pick(["const", "exp", "exp", "poly"]);
      if (kind === "const") {
        const K = c * R(-3, 3) || c;
        return { prompt: `Find a particular solution of the differential equation $${odeL(b, c)} = ${K}$.`, steps: [
          `The right-hand side is a constant, so guess $y_p = A$, for which $y_p' = y_p'' = 0$.`, `Substituting gives $${c}A = ${K}$.`, `Answer: $y_p = ${frS(fr(K, c))}$`] };
      }
      if (kind === "poly") {
        const pp = pick([-3, -2, -1, 1, 2, 3]), q = R(-3, 3), a1 = c * pp, a0 = c * q + b * pp;
        return { prompt: `Find a particular solution of the differential equation $${odeL(b, c)} = ${sumT([[fr(a1), "x"], [fr(a0), ""]])}$.`, steps: [
          `The right-hand side is a linear polynomial, so guess $y_p = px + q$, for which $y_p' = p$ and $y_p'' = 0$.`,
          `The left side becomes $${b ? `${b}p + ` : ""}${c}(px + q) = ${c}p\\,x + (${c}q${b ? ` + ${p(b)}p` : ""})$.`,
          `Matching the coefficients of $x$ gives $${c}p = ${a1}$, so $p = ${pp}$.`, `Matching the constant terms gives $${c}q${b ? ` + ${p(b)}\\cdot${p(pp)}` : ""} = ${a0}$, so $q = ${q}$.`,
          `Answer: $y_p = ${sumT([[fr(pp), "x"], [fr(q), ""]])}$`] };
      }
      let k; do { k = pick([-3, -2, -1, 1, 2, 3]); } while (P(k) === 0);
      const K = pick([P(k) * pick([1, 2, -1]), R(1, 6)]);
      return { prompt: `Find a particular solution of the differential equation $${odeL(b, c)} = ${K === 1 ? "" : K}${ex(k)}$.`, steps: [
        `Guess $y_p = Ae^{${k}x}$; each derivative brings down a factor ${k}.`,
        `Substituting gives $A\\big(${p(k)}^2 ${b ? `+ ${p(b)}\\cdot${p(k)}` : ""} + ${p(c)}\\big) = ${K}$, that is, $${P(k)}A = ${K}$. <span class="why">${k} is not a root of the characteristic equation, so there is no resonance</span>`,
        `Answer: $y_p = ${sumT([[fr(K, P(k)), ex(k)]])}$`] };
    } },
    damptype: { lesson: "math-05", name: "Damping type", make() {
      const g = R(1, 4), w2 = pick([g * g, R(1, 30), R(1, 30)]), b = 2 * g;
      const st = [`Comparing with $\\ddot x + 2\\gamma\\dot x + \\omega_0^2x = 0$ gives $2\\gamma = ${b}$, so $\\gamma = ${g}$, and $\\omega_0^2 = ${w2}$.`, `Compare $\\gamma^2 = ${g * g}$ with $\\omega_0^2 = ${w2}$.`];
      if (g * g < w2) st.push(`Since $\\gamma^2 &lt; \\omega_0^2$, the motion is <b>underdamped</b>. It oscillates at $\\omega = \\sqrt{${w2} - ${g * g}} = ${sqrtF(w2 - g * g)}$ while decaying like $e^{-${g === 1 ? "" : g}t}$.`);
      else if (g * g === w2) st.push(`Since the two are equal, the motion is <b>critically damped</b>, with $x = (A + Bt)e^{-${g === 1 ? "" : g}t}$.`);
      else st.push(`Since $\\gamma^2 &gt; \\omega_0^2$, the motion is <b>overdamped</b>. The roots $m = -${g} \\pm \\sqrt{${g * g} - ${w2}} = -${g} \\pm ${sqrtF(g * g - w2)}$ are both negative.`);
      return { prompt: `An oscillator obeys the equation $\\ddot x + ${b}\\dot x + ${w2 === 1 ? "" : w2}x = 0$. State whether its motion is underdamped, critically damped or overdamped.`, steps: st };
    } },
    euler2: { lesson: "math-05", name: "Euler–Cauchy equation", make() {
      let m1, m2; do { m1 = R(-3, 3); m2 = R(-3, 3); } while (m1 <= m2);
      const a = 1 - (m1 + m2), bb = m1 * m2;
      const lhs = `x^2y''${a ? ` ${a > 0 ? "+" : "-"} ${Math.abs(a) === 1 ? "" : Math.abs(a)}xy'` : ""}${bb ? ` ${bb > 0 ? "+" : "-"} ${Math.abs(bb) === 1 ? "" : Math.abs(bb)}y` : ""}`;
      const xp = (m, L) => (m === 0 ? L : `${L}x${m === 1 ? "" : `^{${m}}`}`);
      return { prompt: `Solve $${lhs} = 0$ for $x &gt; 0$, giving the general solution.`, steps: [
        `Try $y = x^m$, for which $x^2y'' = m(m-1)x^m$ and $xy' = mx^m$.`,
        `Substituting gives $m(m - 1)${a ? ` ${a > 0 ? "+" : "-"} ${Math.abs(a) === 1 ? "" : Math.abs(a)}m` : ""}${bb ? ` ${bb > 0 ? "+" : "-"} ${Math.abs(bb)}` : ""} = 0$, that is, $${charP(a - 1, bb)} = 0$.`,
        `The roots are $m = ${m1}$ and $m = ${m2}$. <span class="why">check: sum ${m1 + m2}, product ${m1 * m2}</span>`,
        `Answer: $y = ${xp(m1, "A")} + ${xp(m2, "B")}$`] };
    } },
    sepode: { lesson: "math-05", name: "Separable equations", make() {
      if (Math.random() < 0.5) {
        const k = pick([-3, -2, -1, 1, 2, 3]), y0 = R(1, 5);
        return { prompt: `Solve the differential equation $\\dfrac{dy}{dx} = ${k === 1 ? "" : k === -1 ? "-" : k}y$ with the initial condition $y(0) = ${y0}$.`, steps: [
          `Separating the variables gives $\\dfrac{dy}{y} = ${k === 1 ? "" : k === -1 ? "-" : k}\\,dx$.`, `Integrating gives $\\ln y = ${k === 1 ? "" : k === -1 ? "-" : k}x + C$, so $y = A${ex(k)}$.`, `The initial condition gives $y(0) = A = ${y0}$.`,
          `Answer: $y = ${sumT([[fr(y0), ex(k)]])}$`] };
      }
      const a = R(1, 3), x0 = R(1, 4), inv = x0 === 1 ? "1" : `\\dfrac{1}{${x0}}`;
      return { prompt: `A quantity $x(t)$ obeys $\\dfrac{dx}{dt} = ${a === 1 ? "" : a}x^2$ with the initial condition $x(0) = ${x0}$. At what time $t$ does the solution blow up, that is, become infinite?`, steps: [
        `Separating the variables gives $\\dfrac{dx}{x^2} = ${a}\\,dt$, so $-\\dfrac1x = ${a === 1 ? "" : a}t + C$.`,
        `At $t = 0$, this gives $-${inv} = C$.`,
        `Hence $\\dfrac1x = ${inv} - ${a === 1 ? "" : a}t$, which reaches 0, so that $x \\to \\infty$, when $${a === 1 ? "" : a}t = ${inv}$.`,
        `Answer: $t = ${frS(fr(1, a * x0))}$`] };
    } },
  });

  // ---------- Lesson 06: special functions ----------
  const Fadd = (a, b) => fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
  const Fmul = (a, b) => fr(a[0] * b[0], a[1] * b[1]);
  const pBr = (f) => (f[0] < 0 || f[1] !== 1 ? `\\left(${frS(f)}\\right)` : frS(f));
  // Γ(k/2) as [rational, power of √π]
  const gHalf = (k) => (k % 2 === 0 ? [fr(fact(k / 2 - 1)), 0] : [fr(fact(k - 1), 4 ** ((k - 1) / 2) * fact((k - 1) / 2)), 1]);
  const gS = (k) => (k % 2 === 0 ? `\\Gamma(${k / 2})` : `\\Gamma(\\tfrac{${k}}{2})`);
  const gV = (k) => { const [r, e] = gHalf(k); return `${frS(r) === "1" && e ? "" : frS(r)}${e ? "\\sqrt\\pi" : ""}`; };
  Object.assign(GEN, {
    legval: { lesson: "math-06", name: "Legendre values by recursion", make() {
      const n = R(2, 5), x = pick([fr(-1), fr(0), fr(1, 2), fr(-1, 2), fr(1), fr(2)]);
      const P = [fr(1), x], st = [`Use the recurrence relation $(k+1)P_{k+1} = (2k+1)\\,x\\,P_k - k\\,P_{k-1}$, starting from $P_0 = 1$ and $P_1 = x = ${frS(x)}$.`];
      for (let k = 1; k < n; k++) {
        const top = Fadd(Fmul(fr(2 * k + 1), Fmul(x, P[k])), Fmul(fr(-k), P[k - 1]));
        P.push(Fmul(top, fr(1, k + 1)));
        st.push(`For $k = ${k}$: $P_${k + 1} =\\dfrac{${2 * k + 1}\\cdot${pBr(x)}\\cdot${pBr(P[k])} - ${k}\\cdot${pBr(P[k - 1])}}{${k + 1}} = ${frS(P[k + 1])}$.`);
      }
      if (x[1] === 1 && Math.abs(x[0]) === 1) st.push(`As a check, $P_\\ell(${x[0]}) = (${x[0]})^\\ell$, so $P_${n}(${x[0]}) = ${x[0] < 0 && n % 2 ? -1 : 1}$, in agreement.`);
      st.push(`Answer: $P_${n}(${frS(x)}) = ${frS(P[n])}$`);
      return { prompt: `Using the recurrence relation of the Legendre polynomials, find the value of $P_${n}(${frS(x)})$.`, steps: st };
    } },
    legexp: { lesson: "math-06", name: "Expand in Legendre polynomials", make() {
      let a, b, c, d; do { a = pick([0, 0, R(-3, 3)]); b = R(-3, 3); c = R(-3, 3); d = R(-3, 3); } while (!a && !b);
      const poly = [[a, 3, 0, 0], [b, 2, 0, 0], [c, 1, 0, 0], [d, 0, 0, 0]];
      const c3 = fr(2 * a, 5), c2 = fr(2 * b, 3), c1 = Fadd(fr(c), fr(3 * a, 5)), c0 = Fadd(fr(d), fr(b, 3));
      const st = [];
      if (a) st.push(`Since $x^3 = \\tfrac25P_3 + \\tfrac35P_1$, the cubic term gives $${a === 1 ? "" : a === -1 ? "-" : a}x^3 = ${sumT([[c3, "P_3"], [fr(3 * a, 5), "P_1"]])}$.`);
      if (b) st.push(`Since $x^2 = \\tfrac23P_2 + \\tfrac13P_0$, the quadratic term gives $${b === 1 ? "" : b === -1 ? "-" : b}x^2 = ${sumT([[c2, "P_2"], [fr(b, 3), "P_0"]])}$.`);
      if (c || d) st.push(`For the remaining terms, use ${c ? `$x = P_1$` : ""}${c && d ? " and " : ""}${d ? `$1 = P_0$` : ""}.`);
      st.push(`Collecting the terms gives $${sumT([[c3, "P_3"], [c2, "P_2"], [c1, "P_1"], [c0, "P_0"]])}$.`);
      st.push(`As a check at $x = 1$, where every $P_\\ell = 1$, the combination gives $${frS(Fadd(Fadd(c3, c2), Fadd(c1, c0)))}$ and $${a} + ${p(b)} + ${p(c)} + ${p(d)} = ${a + b + c + d}$, in agreement.`);
      return { prompt: `Write $${pf(poly)}$ as a linear combination of Legendre polynomials.`, steps: st };
    } },
    hermite: { lesson: "math-06", name: "Hermite polynomials", make() {
      const n = R(2, 5), H = [[[1, 0, 0, 0]], [[2, 1, 0, 0]]];
      const shift = (P) => P.map(([c, e]) => [2 * c, e + 1, 0, 0]);
      for (let k = 1; k < n; k++) H.push(pclean([...shift(H[k]), ...H[k - 1].map(([c, e]) => [-2 * k * c, e, 0, 0])]));
      const k = n - 1;
      return { prompt: `The Hermite polynomials obey $H_{n+1} = 2xH_n - 2nH_{n-1}$. Given that $H_${k} = ${pf(H[k])}$ and $H_${k - 1} = ${pf(H[k - 1])}$, find $H_${n}$.`, steps: [
        `With $n = ${k}$, the recurrence relation gives $H_${n} = 2x\\,H_${k} - 2\\cdot${k}\\,H_${k - 1}$.`,
        `The first part is $2x\\,H_${k} = ${pf(shift(H[k]))}$.`,
        `The second part is $-${2 * k}\\,H_${k - 1} = ${pf(H[k - 1].map(([c, e]) => [-2 * k * c, e, 0, 0]))}$.`,
        `Answer: $H_${n} = ${pf(H[n])}$ <span class="why">the leading coefficient is always 2ⁿ, here ${2 ** n}</span>`] };
    } },
    betaint: { lesson: "math-06", name: "Beta-function integrals", make() {
      if (Math.random() < 0.5) {
        let a, b; do { a = R(0, 4); b = R(0, 4); } while (!a && !b);
        const val = fr(fact(a) * fact(b), fact(a + b + 1));
        return { prompt: `Evaluate the integral $\\displaystyle\\int_0^1 x^{${a}}(1 - x)^{${b}}\\,dx$ using the Beta function.`, steps: [
          `The integral is $B(${a + 1}, ${b + 1}) = \\dfrac{${a}!\\,${b}!}{${a + b + 1}!}$.`,
          `Numerically, this is $\\dfrac{${fact(a)}\\cdot${fact(b)}}{${fact(a + b + 1)}}$.`,
          `Answer: $${frS(val)}$`] };
      }
      let m, n; do { m = R(0, 4); n = R(0, 4); } while (!m && !n);
      const [g1, e1] = gHalf(m + 1), [g2, e2] = gHalf(n + 1), [g3, e3] = gHalf(m + n + 2);
      const val = Fmul(fr(1, 2), Fmul(Fmul(g1, g2), fr(g3[1], g3[0]))), piPow = (e1 + e2 - e3) / 2;
      const valS = `${frS(val) === "1" && piPow ? "" : frS(val)}${piPow ? "\\pi" : ""}`;
      return { prompt: `Evaluate the integral $\\displaystyle\\int_0^{\\pi/2}${m ? `\\sin^{${m}}\\theta` : ""}${n ? `\\cos^{${n}}\\theta` : ""}\\,d\\theta$ using the Beta function.`, steps: [
        `With $m = ${m}$ and $n = ${n}$, the integral is $\\tfrac12B\\left(\\tfrac{${m + 1}}{2}, \\tfrac{${n + 1}}{2}\\right) = \\tfrac12\\cdot\\dfrac{${gS(m + 1)}\\,${gS(n + 1)}}{${gS(m + n + 2)}}$.`,
        `The Gamma values are $${gS(m + 1)} = ${gV(m + 1)}$, $\\ ${gS(n + 1)} = ${gV(n + 1)}$, $\\ ${gS(m + n + 2)} = ${gV(m + n + 2)}$. <span class="why">Γ(½) = √π, Γ(k+1) = kΓ(k)</span>`,
        `Answer: $${valS}$`] };
    } },
  });

  // ---------- Lesson 07: Fourier & Laplace transforms ----------
  const expT = (r) => (r === 0 ? "" : `e^{${r === 1 ? "" : r === -1 ? "-" : r}t}`);
  const fsb = (r) => (r === 0 ? "s" : `s ${r > 0 ? "-" : "+"} ${Math.abs(r)}`); // s - r
  const fsp = (r) => (r === 0 ? "s" : `(${fsb(r)})`);
  const linS = (P, Q) => sumT([[fr(P), "s"], [fr(Q), ""]]);
  const cvr = (P, Q, r, o, L) => { // cover-up for (P s + Q)/((s - r)(s - o)) at s = r
    const top = P * r + Q, bot = r - o, val = top / bot;
    const Ps = !P ? "" : P === 1 || P === -1 ? (r === 0 || (P === 1 && Q === 0) ? `${P * r}` : `${P === 1 ? "" : "-"}${p(r)}`) : `${P}\\cdot${p(r)}`;
    const topS = [Ps, Q ? (Ps ? `${Q > 0 ? "+" : "-"} ${Math.abs(Q)}` : `${Q}`) : ""].filter(Boolean).join(" ");
    return { val, line: `For $${L}$, cover up $${fsp(r)}$ and put $s = ${r}$ in the rest. The numerator is $${topS === `${top}` ? topS : `${topS} = ${top}`}$ and the denominator is $${r} - ${p(o)} = ${bot}$, so $${L} = \\dfrac{${top}}{${bot}} = ${val}$.` };
  };
  const pfrac = (A, r1, B, r2) => `${A < 0 ? "-" : ""}\\dfrac{${Math.abs(A)}}{${fsb(r1)}} ${B < 0 ? "-" : "+"} \\dfrac{${Math.abs(B)}}{${fsb(r2)}}`;
  const shK = (x0) => (x0 === 0 ? "" : x0 > 0 ? `e^{-${x0 === 1 ? "" : x0}ik}` : `e^{${x0 === -1 ? "" : -x0}ik}`);
  const xSh = (x0) => (x0 === 0 ? "x" : `x ${x0 > 0 ? "-" : "+"} ${Math.abs(x0)}`);
  const ptlPair = () => { let r1, r2, A, B; do { r1 = R(-3, 3); r2 = R(-3, 3); A = pick([-3, -2, -1, 1, 2, 3]); B = pick([-3, -2, -1, 1, 2, 3]); } while (r1 <= r2); return { r1, r2, A, B }; };
  Object.assign(GEN, {
    laplace: { lesson: "math-07", name: "Laplace transforms", make() {
      const c = pick([1, 1, 2, 3]), a = R(-3, 3);
      if (Math.random() < 0.5) {
        let n; do { n = R(0, 3); } while (n === 0 && a === 0);
        const fT = `${c === 1 ? "" : c}${n === 0 ? "" : n === 1 ? "t" : `t^${n}`}${expT(a)}`;
        const den = a === 0 ? (n === 0 ? "s" : `s^{${n + 1}}`) : n === 0 ? fsb(a) : `(${fsb(a)})^{${n + 1}}`;
        const st = [`From the table, $\\mathcal L\\{${n === 0 ? "1" : n === 1 ? "t" : `t^${n}`}\\} = \\dfrac{${n}!}{s^{${n + 1}}} = \\dfrac{${fact(n)}}{s^{${n + 1}}}$.`];
        if (a !== 0) st.push(`The factor $${expT(a)}$ replaces $s$ by $${fsb(a)}$. <span class="why">$\\mathcal L\\{e^{at}f\\} = F(s - a)$ with $a = ${a}$</span>`);
        if (c !== 1) st.push(`Multiplying by ${c} gives the numerator $${c}\\cdot${fact(n)} = ${c * fact(n)}$.`);
        st.push(`Answer: $\\dfrac{${c * fact(n)}}{${den}}$`);
        return { prompt: `Find the Laplace transform $\\mathcal L\\{${fT}\\}$.`, steps: st };
      }
      const b = R(1, 4), fn = pick(["sin", "cos"]);
      const fT = `${c === 1 ? "" : c}${expT(a)}\\${fn} ${b === 1 ? "" : b}t`;
      const base = fn === "sin" ? `\\dfrac{${b}}{s^2 + ${b * b}}` : `\\dfrac{s}{s^2 + ${b * b}}`;
      const num = fn === "sin" ? `${c * b}` : c === 1 ? fsb(a) : a === 0 ? `${c}s` : `${c}(${fsb(a)})`;
      const den = a === 0 ? `s^2 + ${b * b}` : `(${fsb(a)})^2 + ${b * b}`;
      const st = [`From the table, $\\mathcal L\\{\\${fn} ${b === 1 ? "" : b}t\\} = ${base}$.`];
      if (a !== 0) st.push(`The factor $${expT(a)}$ replaces every $s$, in the numerator and the denominator, by $${fsb(a)}$. <span class="why">$\\mathcal L\\{e^{at}f\\} = F(s - a)$ with $a = ${a}$</span>`);
      if (c !== 1) st.push(`Multiply the result by ${c}.`);
      st.push(`Answer: $\\dfrac{${num}}{${den}}$`);
      return { prompt: `Find the Laplace transform $\\mathcal L\\{${fT}\\}$.`, steps: st };
    } },
    invlap: { lesson: "math-07", name: "Inverse Laplace (partial fractions)", make() {
      const { r1, r2, A, B } = ptlPair(), P = A + B, Q = -(A * r2 + B * r1);
      const den = r2 === 0 ? `s${fsp(r1)}` : `${fsp(r1)}${fsp(r2)}`;
      const c1 = cvr(P, Q, r1, r2, "A"), c2 = cvr(P, Q, r2, r1, "B");
      return { prompt: `Find the inverse Laplace transform of $\\dfrac{${linS(P, Q)}}{${den}}$.`, steps: [
        `Split the function into partial fractions: $\\dfrac{${linS(P, Q)}}{${den}} = \\dfrac{A}{${fsb(r1)}} + \\dfrac{B}{${fsb(r2)}}$.`,
        c1.line, c2.line,
        `Hence $F = ${pfrac(A, r1, B, r2)}$, and each term $\\dfrac{1}{s - r}$ is the transform of $e^{rt}$.`,
        `As a check, $f(0) = ${A} + ${p(B)} = ${P}$, which equals the coefficient of $s$ in the numerator, as it should.`,
        `Answer: $f(t) = ${sumT([[fr(A), expT(r1)], [fr(B), expT(r2)]])}$`] };
    } },
    lapode: { lesson: "math-07", name: "Solve an ODE by Laplace", make() {
      const { r1, r2, A, B } = ptlPair(), b = -(r1 + r2), c = r1 * r2, y0 = A + B, v0 = A * r1 + B * r2, Q = v0 + b * y0;
      const den = r2 === 0 ? `s${fsp(r1)}` : `${fsp(r1)}${fsp(r2)}`;
      const c1 = cvr(y0, Q, r1, r2, "A"), c2 = cvr(y0, Q, r2, r1, "B");
      return { prompt: `Using the Laplace transform, solve $${odeL(b, c)} = 0$ with $y(0) = ${y0}$, $y'(0) = ${v0}$.`, steps: [
        `Transform each term: $y''$ becomes $s^2Y - s\\,y(0) - y'(0)$, $y'$ becomes $sY - y(0)$, and $y$ becomes $Y$.`,
        `Collecting the terms in $Y$ gives $Y\\,(${charP(b, c).replace(/m/g, "s")}) = ${linS(y0, Q)}$. <span class="why">the initial values move to the right: $${[y0 ? sumT([[fr(y0), "s"]]) : "", v0 ? `${p(v0)}` : "", b && y0 ? `${p(b)}\\cdot${p(y0)}` : ""].filter(Boolean).join(" + ")}$</span>`,
        `Factorising the denominator gives $Y = \\dfrac{${linS(y0, Q)}}{${den}}$. <span class="why">roots ${r1} and ${r2}: sum ${r1 + r2}, product ${c}</span>`,
        c1.line, c2.line,
        `As a check, $y(0) = ${A} + ${p(B)} = ${y0}$, as required.`,
        `Answer: $y = ${sumT([[fr(A), expT(r1)], [fr(B), expT(r2)]])}$`] };
    } },
    fourier: { lesson: "math-07", name: "Fourier transforms", make() {
      const kind = pick(["gauss", "lor", "delta"]), x0 = pick([0, 0, R(-3, 3)]), c = pick([1, 1, 2, 3]), sh = shK(x0);
      const shiftLn = x0 ? [`By the shift rule, $f(x - x_0)$ transforms to $e^{-ikx_0}F$; with $x_0 = ${x0}$, multiply by $${sh}$.`] : [];
      const ask = (fx) => `Find the Fourier transform $F(k) = \\displaystyle\\int f(x)\\,e^{-ikx}dx$ of $f(x) = ${fx}$.`;
      const X = x0 ? `(${xSh(x0)})` : "x";
      if (kind === "delta") {
        const n = R(0, 3), ikn = ["1", "ik", "-k^2", "-ik^3"][n];
        return { prompt: ask(`\\delta${"'".repeat(n)}(${xSh(x0)})`), steps: [
          `The delta function $\\delta(x)$ transforms to 1, and each derivative multiplies the transform by $ik$, giving $(ik)^${n} = ${ikn}$.`, ...shiftLn,
          `Answer: $F(k) = ${n === 0 && x0 ? "" : ikn}${sh}$`] };
      }
      if (kind === "lor") {
        const a = R(1, 4);
        return { prompt: ask(`${c === 1 ? "" : c}e^{-${a === 1 ? "" : a}|${xSh(x0)}|}`), steps: [
          `The rule $e^{-a|x|} \\to \\dfrac{2a}{a^2 + k^2}$ with $a = ${a}$ gives $\\dfrac{${2 * a}}{${a * a} + k^2}$.`,
          ...(c !== 1 ? [`Multiplying by ${c} gives the numerator $${c}\\cdot${2 * a} = ${2 * a * c}$.`] : []), ...shiftLn,
          `Answer: $F(k) = \\dfrac{${2 * a * c}}{${a * a} + k^2}${sh}$`] };
      }
      const a = R(1, 4);
      const sq = a === 1 ? "\\sqrt\\pi" : a === 4 ? "\\tfrac{\\sqrt\\pi}{2}" : `\\sqrt{\\pi/${a}}`;
      const coef = a === 4 ? (c === 2 ? "\\sqrt\\pi" : `\\tfrac{${c === 1 ? "" : c}\\sqrt\\pi}{2}`) : `${c === 1 ? "" : c}${sq}`;
      return { prompt: ask(`${c === 1 ? "" : c}e^{-${a === 1 ? "" : a}${X}^2}`), steps: [
        `The rule $e^{-ax^2} \\to \\sqrt{\\pi/a}\\;e^{-k^2/4a}$ with $a = ${a}$ gives $${sq}\\,e^{-k^2/${4 * a}}$. <span class="why">4a = 4·${a} = ${4 * a}</span>`,
        ...(c !== 1 ? [`Multiply the result by ${c}.`] : []), ...shiftLn,
        `Answer: $F(k) = ${coef}\\,e^{-k^2/${4 * a}}${sh}$`] };
    } },
  });

  // ---------- Lesson 08: complex analysis ----------
  const pint = (P, i) => pclean(P.map((t) => { const u = t.slice(); u[i + 1] += 1; u[0] = t[0] / u[i + 1]; return u; }));
  const fzb = (r) => (r === 0 ? "z" : `z ${r > 0 ? "-" : "+"} ${Math.abs(r)}`);
  const fzp = (r) => (r === 0 ? "z" : `(${fzb(r)})`);
  const arith = (P, Q, r) => { // the value P·r + Q, written out
    const Ps = !P ? "" : P === 1 || P === -1 ? (r === 0 || (P === 1 && Q === 0) ? `${P * r}` : `${P === 1 ? "" : "-"}${p(r)}`) : `${P}\\cdot${p(r)}`;
    return [Ps, Q ? (Ps ? `${Q > 0 ? "+" : "-"} ${Math.abs(Q)}` : `${Q}`) : ""].filter(Boolean).join(" ");
  };
  const piFr = (f) => (f[0] === 0 ? "0" : `${f[0] < 0 ? "-" : ""}${f[1] === 1 ? `${Math.abs(f[0]) === 1 ? "" : Math.abs(f[0])}\\pi` : `\\dfrac{${Math.abs(f[0]) === 1 ? "" : Math.abs(f[0])}\\pi}{${f[1]}}`}`);
  Object.assign(GEN, {
    crv: { lesson: "math-08", name: "Cauchy–Riemann: find v from u", make() {
      let a, b, c; do { a = pick([0, R(-2, 2)]); b = R(-3, 3); c = R(-3, 3); } while (!a && !b);
      const u = pclean([[a, 3, 0, 0], [-3 * a, 1, 2, 0], [b, 2, 0, 0], [-b, 0, 2, 0], [c, 1, 0, 0]]);
      const v = pclean([[3 * a, 2, 1, 0], [-a, 0, 3, 0], [2 * b, 1, 1, 0], [c, 0, 1, 0]]);
      const ux = pd(u, 0), uy = pd(u, 1), vy0 = pint(ux, 1);
      return { prompt: `The function $u(x, y) = ${pf(u)}$ is the real part of an analytic function $f(z)$, where $z = x + iy$. Find the imaginary part $v(x, y)$, given that $v(0, 0) = 0$.`, steps: [
        `First check that $u$ is harmonic. We have $u_{xx} = ${pf(pd(ux, 0))}$ and $u_{yy} = ${pf(pd(uy, 1))}$, whose sum is 0, as required.`,
        `The first Cauchy–Riemann equation gives $v_y = u_x = ${pf(ux)}$.`,
        `Integrating with respect to $y$ gives $v = ${pf(vy0)} + g(x)$, where $g$ is a function of $x$ alone.`,
        `Then $v_x = ${pf(pd(vy0, 0))} + g'(x)$, and the second equation requires this to equal $-u_y = ${pf(pneg(uy))}$. Hence $g'(x) = 0$, and the condition $v(0, 0) = 0$ makes $g = 0$.`,
        `Answer: $v = ${pf(v)}$. <span class="why">The function is therefore $f = ${sumT([[fr(a), "z^3"], [fr(b), "z^2"], [fr(c), "z"]])}$.</span>`] };
    } },
    contour: { lesson: "math-08", name: "Contour integrals by residues", make() {
      const { r1, r2, A, B } = ptlPair(), P = A + B, Q = -(A * r2 + B * r1);
      const Rr = pick([1, 3, 3, 5, 5, 7]), RS = `\\tfrac{${Rr}}{2}`, inside = (r) => 2 * Math.abs(r) < Rr;
      const den = r2 === 0 ? `z${fzp(r1)}` : `${fzp(r1)}${fzp(r2)}`, num = sumT([[fr(P), "z"], [fr(Q), ""]]);
      const st = [`The integrand has simple poles at $z = ${r1}$, which lies ${inside(r1) ? "inside" : "outside"} the circle $|z| = ${RS}$, and at $z = ${r2}$, which lies ${inside(r2) ? "inside" : "outside"} it.`];
      let S = 0;
      for (const [r, o, val] of [[r1, r2, A], [r2, r1, B]]) {
        if (!inside(r)) continue;
        const top = P * r + Q, at = arith(P, Q, r);
        st.push(`For the residue at $z = ${r}$, cover up the factor $${fzp(r)}$ and put $z = ${r}$ in the rest. This gives $\\dfrac{${at}}{${r} - ${p(o)}} = \\dfrac{${top}}{${r - o}} = ${val}$.`);
        S += val;
      }
      if (!inside(r1) && !inside(r2)) st.push(`No pole lies inside the contour, so the integrand is analytic there and the integral is 0 by Cauchy's theorem.`);
      else st.push(`By the residue theorem, the integral is $2\\pi i \\times ${p(S)} = ${S ? `${2 * S}\\pi i` : "0"}$.`);
      st.push(`Answer: $${S ? `${2 * S}\\pi i` : "0"}$.`);
      return { prompt: `Evaluate the contour integral $\\displaystyle\\oint_{|z| = ${RS}}\\frac{${num}}{${den}}\\,dz$, where the circle is traversed anticlockwise.`, steps: st };
    } },
    realres: { lesson: "math-08", name: "Real integrals by residues", make() {
      const kind = pick(["one", "two", "cos"]);
      if (kind === "one") {
        const a = R(1, 4), c = pick([1, 1, 2, 3]);
        return { prompt: `Using contour integration, evaluate the integral $\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{${c === 1 ? "" : `${c}\\,`}dx}{x^2 + ${a * a}}$.`, steps: [
          `Close the contour in the upper half plane. The only pole there is $z = ${a === 1 ? "" : a}i$.`,
          `The residue is $\\dfrac{g}{h'} = \\dfrac{${c}}{2z} = \\dfrac{${c}}{${2 * a}i}$.`,
          `The integral is $2\\pi i\\cdot\\dfrac{${c}}{${2 * a}i} = \\dfrac{${2 * c}\\pi}{${2 * a}}$.`,
          `Answer: $${piFr(fr(c, a))}$.`] };
      }
      if (kind === "two") {
        let a, b; do { a = R(1, 3); b = R(1, 3); } while (a >= b);
        const d = b * b - a * a;
        return { prompt: `Using contour integration, evaluate the integral $\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{dx}{(x^2 + ${a * a})(x^2 + ${b * b})}$.`, steps: [
          `Close the contour in the upper half plane. The poles there are $z = ${a === 1 ? "" : a}i$ and $z = ${b}i$.`,
          `The residue at $z = ${a === 1 ? "" : a}i$ is $\\dfrac{1}{2(${a === 1 ? "" : a}i)\\big((${a === 1 ? "" : a}i)^2 + ${b * b}\\big)} = \\dfrac{1}{${2 * a}i\\cdot${d}} = \\dfrac{1}{${2 * a * d}i}$.`,
          `The residue at $z = ${b}i$ is $\\dfrac{1}{2(${b}i)\\big((${b}i)^2 + ${a * a}\\big)} = \\dfrac{1}{${2 * b}i\\cdot(${-d})} = -\\dfrac{1}{${2 * b * d}i}$.`,
          `The integral is $2\\pi i\\left(\\dfrac{1}{${2 * a * d}i} - \\dfrac{1}{${2 * b * d}i}\\right) = \\dfrac{\\pi}{${a * d}} - \\dfrac{\\pi}{${b * d}}$.`,
          `Answer: $${piFr(fr(1, a * b * (a + b)))}$. <span class="why">As a check, the shortcut $\\frac{\\pi}{ab(a+b)}$ with $a = ${a}$ and $b = ${b}$ gives the same value.</span>`] };
      }
      const a = R(1, 3), k = R(1, 3), ka = k * a, aiS = a === 1 ? "i" : `${a}i`;
      const ans = `${a === 1 ? "\\pi " : `\\dfrac{\\pi}{${a}}`}e^{-${ka}}`;
      return { prompt: `Using contour integration, evaluate the integral $\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{\\cos ${k === 1 ? "" : k}x}{x^2 + ${a * a}}\\,dx$.`, steps: [
        `Integrate $\\dfrac{e^{${k === 1 ? "" : k}iz}}{z^2 + ${a * a}}$ instead and take the real part at the end. The only pole in the upper half plane is $z = ${aiS}$.`,
        `The residue is $\\dfrac{e^{${k === 1 ? "" : k}i\\cdot ${aiS}}}{2\\cdot ${aiS}} = \\dfrac{e^{-${ka}}}{${2 * a}i}$. <span class="why">Here $i\\cdot i = -1$.</span>`,
        `The integral is $2\\pi i\\cdot\\dfrac{e^{-${ka}}}{${2 * a}i} = ${ans}$, which is already real.`,
        `Answer: $${ans}$. <span class="why">This agrees with the formula $\\frac{\\pi e^{-ka}}{a}$.</span>`] };
    } },
    trigres: { lesson: "math-08", name: "Integrals over 0 to 2π", make() {
      const [a, bb] = pick([[2, 1], [3, 1], [3, 2], [5, 3], [5, 4], [5, 1], [4, 2], [10, 6], [10, 8], [13, 5], [13, 12], [7, 5]]);
      const b = pick([1, -1]) * bb, fn = pick(["cos", "sin"]), n = a * a - bb * bb, [o, m] = sqrtS(n);
      const f2 = fr(2, o), ans = m === 1 ? piFr(f2) : `\\dfrac{${f2[0] === 1 ? "" : f2[0]}\\pi}{${f2[1] === 1 ? "" : f2[1]}\\sqrt{${m}}}`;
      return { prompt: `Evaluate the integral $\\displaystyle\\int_0^{2\\pi}\\frac{d\\theta}{${a} ${b > 0 ? "+" : "-"} ${bb === 1 ? "" : bb}\\${fn}\\theta}$.`, steps: [
        `Use the formula $\\displaystyle\\int_0^{2\\pi}\\frac{d\\theta}{a + b\\${fn}\\theta} = \\frac{2\\pi}{\\sqrt{a^2 - b^2}}$, which holds for $a &gt; |b|$ whatever the sign of $b$.`,
        `Here $a = ${a}$ and $b = ${b}$, so $a^2 - b^2 = ${a * a} - ${bb * bb} = ${n}$.`,
        ...(o === 1 ? [] : [`Simplifying the root gives $\\sqrt{${n}} = ${sqrtF(n)}$.`]),
        `Answer: $${ans}$.`] };
    } },
  });

  // ---------- Lesson 09: PDEs ----------
  const kk = (n) => (n === 1 ? "" : `${n}`);
  Object.assign(GEN, {
    wavestr: { lesson: "math-09", name: "Vibrating string (wave equation)", make() {
      const c = R(1, 3), n = R(1, 4), m = R(1, 4);
      let a, b; do { a = pick([0, R(-3, 3)]); b = pick([0, R(-3, 3)]); } while (!a && !b);
      const b1 = `\\sin ${kk(n)}x\\cos ${kk(n * c)}t`, b2 = `\\sin ${kk(m)}x\\sin ${kk(m * c)}t`;
      const shape = a ? sumT([[fr(a), `\\sin ${kk(n)}x`]]) : "0", vel = b ? sumT([[fr(b), `\\sin ${kk(m)}x`]]) : "0";
      const st = [`Here $c^2 = ${c * c}$, so $c = ${c}$. The modes are $\\sin nx$, with $\\omega_n = nc = ${c === 1 ? "n" : `${c}n`}$.`];
      st.push(a ? `The initial shape contains only $A_${n} = ${a}$. With $\\omega_${n} = ${n}\\cdot${c} = ${n * c}$, this gives the term $${sumT([[fr(a), b1]])}$.` : `The initial shape is 0, so every $A_n = 0$.`);
      st.push(b ? `The initial velocity requires $\\omega_${m}B_${m} = ${b}$ with $\\omega_${m} = ${m}\\cdot${c} = ${m * c}$, so $B_${m} = ${frS(fr(b, m * c))}$. This gives the term $${sumT([[fr(b, m * c), b2]])}$.` : `The initial velocity is 0, so every $B_n = 0$.`);
      st.push(`Answer: $u = ${sumT([[fr(a), b1], [fr(b, m * c), b2]])}$.`);
      return { prompt: `The displacement $u(x, t)$ of a string satisfies the wave equation $u_{tt} = ${c === 1 ? "" : c * c}u_{xx}$ on $0 \\le x \\le \\pi$, with $u = 0$ at both ends. The initial conditions are $u(x, 0) = ${shape}$ and $u_t(x, 0) = ${vel}$. Find $u(x, t)$.`, steps: st };
    } },
    heatmode: { lesson: "math-09", name: "Heat equation modes", make() {
      const D = R(1, 3); let n, m; do { n = R(1, 4); m = R(1, 4); } while (n >= m);
      const a = pick([-3, -2, -1, 1, 2, 3, 4, 5]), b = pick([-3, -2, -1, 1, 2, 3]);
      const body = (k) => `\\sin ${kk(k)}x\\,e^{-${kk(D * k * k)}t}`;
      return { prompt: `The temperature $u(x, t)$ in a rod satisfies the heat equation $u_t = ${D === 1 ? "" : D}u_{xx}$ on $0 \\le x \\le \\pi$, with $u = 0$ at both ends. The initial temperature is $u(x, 0) = ${sumT([[fr(a), `\\sin ${kk(n)}x`], [fr(b), `\\sin ${kk(m)}x`]])}$. Find $u(x, t)$.`, steps: [
        `Each mode decays independently: $\\sin kx$ becomes $\\sin kx\\,e^{-Dk^2t}$.`,
        `For $k = ${n}$, the decay rate is $Dk^2 = ${D}\\cdot${n * n} = ${D * n * n}$.`,
        `For $k = ${m}$, the decay rate is $Dk^2 = ${D}\\cdot${m * m} = ${D * m * m}$.`,
        `Answer: $u = ${sumT([[fr(a), body(n)], [fr(b), body(m)]])}$. <span class="why">The $\\sin ${kk(m)}x$ part decays $${m * m}/${n * n}$ times as fast.</span>`] };
    } },
    laplsph: { lesson: "math-09", name: "Laplace's equation in a sphere", make() {
      let a, b, c; do { a = R(-3, 3); b = R(-3, 3); c = pick([0, -3, -2, -1, 1, 2, 3]); } while (!b && !c);
      const inside = Math.random() < 0.5, l0 = Fadd(fr(a), fr(c, 3)), l1 = fr(b), l2 = fr(2 * c, 3);
      const B = inside ? ["", "\\dfrac{r}{R}\\cos\\theta", "\\dfrac{r^2}{R^2}P_2(\\cos\\theta)"] : ["\\dfrac{R}{r}", "\\dfrac{R^2}{r^2}\\cos\\theta", "\\dfrac{R^3}{r^3}P_2(\\cos\\theta)"];
      const st = [];
      if (c) st.push(`From lesson 1.06, $\\cos^2\\theta = \\tfrac13 + \\tfrac23P_2(\\cos\\theta)$ and $\\cos\\theta = P_1(\\cos\\theta)$.`);
      st.push(`In Legendre form, the surface potential is $${sumT([[l0, ""], [l1, "\\cos\\theta"], [l2, "P_2(\\cos\\theta)"]])}$.${c ? ` <span class="why">The constant term is $${a} + ${frS(fr(c, 3)).replace(/^-/, "(-") + (c < 0 ? ")" : "")} = ${frS(l0)}$.</span>` : ""}`);
      st.push(inside ? `Inside the sphere, each $P_\\ell$ is multiplied by $(r/R)^\\ell$, which is finite at the centre.` : `Outside the sphere, each $P_\\ell$ is multiplied by $(R/r)^{\\ell+1}$, which vanishes at infinity.`);
      st.push(`Answer: $V = ${sumT([[l0, B[0]], [l1, B[1]], [l2, B[2]]])}$.`);
      return { prompt: `A sphere of radius $R$ carries the surface potential $V(R, \\theta) = ${sumT([[fr(a), ""], [fr(b), "\\cos\\theta"], [fr(c), "\\cos^2\\theta"]])}$. There is no charge ${inside ? "within" : "beyond"} the surface. Find the potential $V(r, \\theta)$ ${inside ? "inside" : "outside"} the sphere.`, steps: st };
    } },
  });

  // ---------- Module 2 · Lesson 01: Lagrangian mechanics ----------
  const xp = (k) => (k === 0 ? "" : k === 1 ? "x" : `x^${k}`);
  const rp = (e) => (e === 0 ? "" : e === 1 ? "r" : `r^${e}`);
  const rsum = (ts) => ts.filter(([c]) => c).map(([c, e], i) => { // [[coef, power of r], ...]; negative powers as fractions
    const a = Math.abs(c), s = c < 0 ? (i ? " - " : "-") : i ? " + " : "";
    return s + (e >= 0 ? `${a === 1 && e ? "" : a}${rp(e)}` : `\\dfrac{${a}}{${rp(-e)}}`);
  }).join("") || "0";
  const tail = (s) => (s === "0" ? "" : s[0] === "-" ? ` - ${s.slice(1)}` : ` + ${s}`);
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  Object.assign(GEN, {
    eleq: { lesson: "mech-01", name: "Equation of motion from a Lagrangian", make() {
      const m = R(1, 4), kind = pick(["plain", "plain", "damp", "total"]), g = R(1, 3), c = pick([-3, -2, 2, 3, 4]);
      let k1, k2; do { k1 = R(1, 4); k2 = R(1, 4); } while (k1 >= k2);
      const a1 = pick([-3, -2, -1, 1, 2, 3, 4, 5]), a2 = pick([-3, -2, -1, 1, 2, 3]); // V = a1 x^k1 + a2 x^k2
      const T = [fr(m, 2), "\\dot x^2"], mV = [[fr(-a1), xp(k1)], [fr(-a2), xp(k2)]];
      const Vp = [[fr(k1 * a1), xp(k1 - 1)], [fr(k2 * a2), xp(k2 - 1)]], mVp = Vp.map(([f, b]) => [fr(-f[0]), b]);
      const mx = (b) => sumT([[fr(m), b]]), E = `e^{${kk(g)}t}`;
      const Ltex = kind === "damp" ? `${E}\\left(${sumT([T, ...mV])}\\right)` : sumT(kind === "total" ? [T, ...mV, [fr(c), "x\\dot x"]] : [T, ...mV]);
      const ans = `Answer: $${sumT([[fr(m), "\\ddot x"], ...(kind === "damp" ? [[fr(g * m), "\\dot x"]] : []), ...Vp])} = 0$`;
      const why = `<span class="why">This is $-V'(x)$ with $V = ${sumT([[fr(a1), xp(k1)], [fr(a2), xp(k2)]])}$.</span>`;
      let steps;
      if (kind === "plain") steps = [
        `The momentum term is $\\dfrac{\\partial L}{\\partial\\dot x} = ${mx("\\dot x")}$, so $\\dfrac{d}{dt}\\dfrac{\\partial L}{\\partial\\dot x} = ${mx("\\ddot x")}$.`,
        `The other partial derivative is $\\dfrac{\\partial L}{\\partial x} = ${sumT(mVp)}$. ${why}`, ans];
      else if (kind === "damp") steps = [
        `The momentum term is $\\dfrac{\\partial L}{\\partial\\dot x} = ${E}\\,${mx("\\dot x")}$.`,
        `By the product rule, $\\dfrac{d}{dt}\\left(${E}\\,${mx("\\dot x")}\\right) = ${E}\\left(${sumT([[fr(g * m), "\\dot x"], [fr(m), "\\ddot x"]])}\\right)$. <span class="why">Here $\\frac{d}{dt}${E} = ${g === 1 ? "" : g}${E}$.</span>`,
        `The other partial derivative is $\\dfrac{\\partial L}{\\partial x} = ${E}\\left(${sumT(mVp)}\\right)$.`,
        `Combine the terms and divide by $${E}$, which is never zero.`, ans];
      else steps = [
        `The momentum term is $\\dfrac{\\partial L}{\\partial\\dot x} = ${sumT([[fr(m), "\\dot x"], [fr(c), "x"]])}$, so $\\dfrac{d}{dt}\\dfrac{\\partial L}{\\partial\\dot x} = ${sumT([[fr(m), "\\ddot x"], [fr(c), "\\dot x"]])}$.`,
        `The other partial derivative is $\\dfrac{\\partial L}{\\partial x} = ${sumT([...mVp, [fr(c), "\\dot x"]])}$.`,
        `The $${sumT([[fr(c), "\\dot x"]])}$ terms cancel. <span class="why">The term $${sumT([[fr(c), "x\\dot x"]])} = \\frac{d}{dt}\\left(${sumT([[fr(c, 2), "x^2"]])}\\right)$ is a total derivative.</span>`, ans];
      return { prompt: `A particle moving along the $x$-axis is described by the Lagrangian $L = ${Ltex}$. Find its equation of motion.`, steps };
    } },
    elpolar: { lesson: "mech-01", name: "Polar Lagrangian: radial equation", make() {
      const m = R(1, 4), n = pick([-2, -1, 1, 2, 3, 4]); let k; do { k = R(-5, 5); } while (!k);
      const half = m === 2 ? "" : frS(fr(m, 2)), mS = m === 1 ? "" : `${m}`;
      return { prompt: `A particle moving in a plane is described, in polar coordinates, by the Lagrangian $L = ${half ? `${half}\\left(\\dot r^2 + r^2\\dot\\theta^2\\right)` : "\\dot r^2 + r^2\\dot\\theta^2"}${tail(rsum([[-k, n]]))}$. Find the radial equation of motion and a conserved quantity.`, steps: [
        `The momentum term is $\\dfrac{\\partial L}{\\partial\\dot r} = ${mS}\\dot r$, so $\\dfrac{d}{dt}\\dfrac{\\partial L}{\\partial\\dot r} = ${mS}\\ddot r$.`,
        `The other partial derivative is $\\dfrac{\\partial L}{\\partial r} = ${mS}r\\dot\\theta^2${tail(rsum([[-n * k, n - 1]]))}$. <span class="why">Here $\\frac{d}{dr}\\left(${rsum([[k, n]])}\\right) = ${rsum([[n * k, n - 1]])}$.</span>`,
        `The coordinate $\\theta$ never appears in $L$, so it is cyclic.`,
        `Answer: $${mS}\\ddot r - ${mS}r\\dot\\theta^2${tail(rsum([[n * k, n - 1]]))} = 0$, and $p_\\theta = ${mS}r^2\\dot\\theta$ is conserved.`] };
    } },
    dof: { lesson: "mech-01", name: "Counting degrees of freedom", make() {
      if (Math.random() < 0.2) {
        const d = R(2, 6), rot = (d * (d - 1)) / 2;
        return { prompt: `Find the number of degrees of freedom of a rigid body in ${d} space dimensions.`, steps: [
          `The body has $${d}$ translations.`, `It has one rotation for each plane spanned by two axes, which gives $\\dfrac{${d}\\cdot${d - 1}}{2} = ${rot}$ rotations.`, `Answer: $${d} + ${rot} = ${d + rot}$`] };
      }
      let a, b, c; do { a = R(0, 4); b = R(0, 3); c = R(0, 3); } while (a + b + c < 2);
      const r = a >= 2 ? R(0, a - 1) : 0, parts = [], steps = [];
      if (a) { parts.push(`${plural(a, "particle", "particles")} free in 3-D space`); steps.push(`The free particles contribute $${a}\\cdot3 = ${3 * a}$.`); }
      if (b) { parts.push(b === 1 ? "1 particle confined to a fixed surface" : `${b} particles each confined to a fixed surface`); steps.push(`The particles on surfaces contribute $${b}\\cdot(3 - 1) = ${2 * b}$. <span class="why">A surface imposes one equation.</span>`); }
      if (c) { parts.push(c === 1 ? "1 bead on a fixed wire" : `${c} beads each on a fixed wire`); steps.push(`The beads on wires contribute $${c}\\cdot(3 - 2) = ${c}$. <span class="why">A wire imposes two equations.</span>`); }
      if (r) steps.push(`The rods subtract $${r}$. <span class="why">Each rod fixes one distance.</span>`);
      const tot = 3 * a + 2 * b + c - r, nums = [a && 3 * a, b && 2 * b, c].filter(Boolean);
      steps.push(`Answer: $${nums.join(" + ")}${r ? ` - ${r}` : ""} = ${tot}$`);
      return { prompt: `A mechanical system consists of ${parts.join(", ")}.${r === 1 ? " In addition, 1 rigid rod joins two of the free particles." : r ? ` In addition, ${r} rigid rods join the free particles in a chain, each rod linking two of them.` : ""} Find the number of degrees of freedom of the system.`, steps };
    } },
  });

  // ---------- Module 2 · Lesson 02: Hamiltonian mechanics ----------
  const qp = (k) => (k === 0 ? "" : k === 1 ? "q" : `q^${k}`);
  const rV = () => { // V = a1 q^k1 + a2 q^k2 → [[coef, k], [coef, k]]
    let k1, k2; do { k1 = R(1, 4); k2 = R(1, 4); } while (k1 >= k2);
    return [[pick([-3, -2, -1, 1, 2, 3, 4]), k1], [pick([-2, -1, 1, 2, 3]), k2]];
  };
  const Vs = (V, s = 1) => V.map(([c, k]) => [fr(s * c), qp(k)]);
  Object.assign(GEN, {
    ltoh: { lesson: "mech-02", name: "Lagrangian → Hamiltonian", make() {
      const c = R(1, 4), kind = pick(["const", "const", "q2", "1q2", "lin"]), b = pick([-3, -2, -1, 1, 2, 3]), V = rV();
      const half = c === 2 ? "" : frS(fr(c, 2)), cS = c === 1 ? "" : `${c}`;
      const aS = { const: cS, lin: cS, q2: `${cS}q^2`, "1q2": `${cS}(1 + q^2)` }[kind];
      const aD = kind === "1q2" && c === 1 ? "1 + q^2" : aS; // a without needless brackets
      const kin = { const: `${half}\\dot q^2`, lin: `${half}\\dot q^2`, q2: `${half}q^2\\dot q^2`, "1q2": `${half}(1 + q^2)\\dot q^2` }[kind];
      const Lt = [[fr(1), kin], ...(kind === "lin" ? [[fr(b), "q\\dot q"]] : []), ...Vs(V, -1)];
      const pS = kind === "lin" ? `p ${b > 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}q` : "p";
      const top = kind === "lin" ? `(${pS})^2` : "p^2", den = { const: `${2 * c}`, lin: `${2 * c}`, q2: `${2 * c}q^2`, "1q2": `${2 * c}(1 + q^2)` }[kind];
      const Hs = `\\dfrac{${top}}{${den}}${tail(sumT(Vs(V)))}`;
      const steps = [
        `The momentum is $p = \\dfrac{\\partial L}{\\partial\\dot q} = ${sumT([[fr(1), `${aS}\\dot q`], ...(kind === "lin" ? [[fr(b), "q"]] : [])])}$.`,
        aS === "" ? `Solving for the velocity gives $\\dot q = ${pS}$.` : `Solving for the velocity gives $\\dot q = \\dfrac{${pS}}{${aD}}$.`];
      if (kind === "lin") steps.push(`In $p\\dot q - L$, the $${sumT([[fr(b), "q\\dot q"]])}$ term is absorbed, the kinetic part becomes $\\dfrac{(${pS})^2}{${den}}$, and $V$ changes sign. <span class="why">The algebra is the same as in step 14, problem 3.</span>`);
      else steps.push(`By the shortcut, $L = \\tfrac12a\\dot q^2 - V$ with $a = ${aD || "1"}$ gives $H = \\dfrac{p^2}{2a} + V$.`);
      steps.push(`Answer: $H = ${Hs}$`);
      return { prompt: `A system with one degree of freedom has the Lagrangian $L = ${sumT(Lt)}$. Find its Hamiltonian.`, steps };
    } },
    hameq: { lesson: "mech-02", name: "Hamilton's equations", make() {
      const m = R(1, 4), c = pick([0, 0, -2, -1, 1, 2, 3]), V = rV();
      const H = [[fr(1, 2 * m), "p^2"], ...(c ? [[fr(c), "qp"]] : []), ...Vs(V)];
      const dV = V.map(([a, k]) => [fr(-a * k), qp(k - 1)]);
      return { prompt: `A system with one degree of freedom has the Hamiltonian $H = ${sumT(H)}$. Write Hamilton's equations of motion.`, steps: [
        `The first equation is $\\dot q = \\dfrac{\\partial H}{\\partial p} = ${sumT([[fr(1, m), "p"], [fr(c), "q"]])}$.`,
        `The second equation is $\\dot p = -\\dfrac{\\partial H}{\\partial q} = -\\left(${sumT([[fr(c), "p"], ...V.map(([a, k]) => [fr(a * k), qp(k - 1)])])}\\right)$. <span class="why">The minus sign belongs to $\\dot p$.</span>`,
        `Answer: $\\dot q = ${sumT([[fr(1, m), "p"], [fr(c), "q"]])}$, $\\ \\dot p = ${sumT([[fr(-c), "p"], ...dV])}$`] };
    } },
    phaseell: { lesson: "mech-02", name: "Oscillator's phase-space ellipse", make() {
      const m = R(1, 4), w = R(1, 3), A = R(1, 4), k = m * w * w, E2 = m * w * w * A * A, P = m * w * A, area = m * w * A * A;
      return { prompt: `An oscillator has the Hamiltonian $H = \\dfrac{p^2}{2m} + \\tfrac12kx^2$ with $m = ${m}$, $k = ${k}$ and energy $E = ${frS(fr(E2, 2))}$, all in consistent units. Find the angular frequency $\\omega$, the amplitude $x_{\\max}$, the maximum momentum $p_{\\max}$ and the area of the ellipse that the oscillator traces in phase space.`, steps: [
        `The angular frequency is $\\omega = \\sqrt{k/m} = \\sqrt{${k}/${m}} = \\sqrt{${w * w}} = ${w}$.`,
        `Setting $p = 0$ gives the amplitude $x_{\\max} = \\sqrt{2E/k} = \\sqrt{${E2}/${k}} = \\sqrt{${A * A}} = ${A}$.`,
        `Setting $x = 0$ gives the maximum momentum $p_{\\max} = \\sqrt{2mE} = \\sqrt{${m}\\cdot${E2}} = \\sqrt{${m * E2}} = ${P}$.`,
        `The area is $\\pi\\,x_{\\max}\\,p_{\\max} = \\pi\\cdot${A}\\cdot${P} = ${area}\\pi$. As a check, $2\\pi E/\\omega = ${E2}\\pi/${w} = ${area}\\pi$, in agreement.`,
        `Answer: $\\omega = ${w}$, $x_{\\max} = ${A}$, $p_{\\max} = ${P}$, area $= ${area}\\pi$`] };
    } },
  });

  // ---------- Module 2 · Lesson 03: Poisson brackets & canonical transformations ----------
  // Polynomials in q, p as [[coef, power of q, power of p], ...]
  const bClean = (P) => { const m = new Map(); for (const [c, i, j] of P) m.set(`${i},${j}`, (m.get(`${i},${j}`) || 0) + c);
    return [...m].filter(([, c]) => c).map(([k, c]) => [c, ...k.split(",").map(Number)]).sort((a, b) => b[1] + b[2] - a[1] - a[2] || b[1] - a[1]); };
  const bMul = (A, B) => bClean(A.flatMap(([a, i, j]) => B.map(([b, k, l]) => [a * b, i + k, j + l])));
  const bDq = (P) => bClean(P.filter((t) => t[1]).map(([c, i, j]) => [c * i, i - 1, j]));
  const bDp = (P) => bClean(P.filter((t) => t[2]).map(([c, i, j]) => [c * j, i, j - 1]));
  const pPow = (j) => (j === 0 ? "" : j === 1 ? "p" : `p^${j}`);
  const bS = (P) => sumT(P.map(([c, i, j]) => [fr(c), `${qp(i)}${pPow(j)}`]));
  const bPar = (P) => (P.length > 1 || (P[0] && P[0][0] < 0) ? `\\left(${bS(P)}\\right)` : bS(P));
  const bRand = (n) => { let P; do { P = bClean(Array.from({ length: n }, () => [pick([-3, -2, -1, 1, 1, 2, 3]), R(0, 3), R(0, 2)]).filter((t) => t[1] + t[2] > 0)); } while (P.length < 1); return P; };
  const fracS = (num, den) => (den === "" || den === "1" ? num : `\\dfrac{${num}}{${den}}`);
  Object.assign(GEN, {
    pbpoly: { lesson: "mech-03", name: "Poisson brackets", make() {
      const asH = Math.random() < 0.3;
      let f, g, br;
      do {
        f = bRand(R(1, 2));
        g = asH ? bClean([[R(1, 2), 0, 2], [pick([-2, -1, 1, 2, 3]), R(1, 4), 0]]) : bRand(R(1, 2));
        br = bClean([...bMul(bDq(f), bDp(g)), ...bMul(bDp(f), bDq(g)).map(([c, i, j]) => [-c, i, j])]);
      } while (!br.length || bS(br).length > 60);
      const z = (P) => (P.length ? P : []), A = bDq(f), B = bDp(g), C = bDp(f), D = bDq(g);
      const sh = (P) => (z(P).length ? bPar(P) : "0");
      return { prompt: asH ? `A system with one degree of freedom has the Hamiltonian $H = ${bS(g)}$. Use a Poisson bracket to find $\\dfrac{d}{dt}\\left(${bS(f)}\\right)$.` : `Using the definition of the Poisson bracket for one degree of freedom, find $\\left\\{${bS(f)},\\ ${bS(g)}\\right\\}$.`, steps: [
        ...(asH ? [`Since $f = ${bS(f)}$ has no explicit time dependence, $\\dfrac{df}{dt} = \\{f, H\\}$.`] : []),
        `The first pair of derivatives is $\\partial_qf = ${A.length ? bS(A) : "0"}$ and $\\partial_p${asH ? "H" : "g"} = ${B.length ? bS(B) : "0"}$.`,
        `The second pair is $\\partial_pf = ${C.length ? bS(C) : "0"}$ and $\\partial_q${asH ? "H" : "g"} = ${D.length ? bS(D) : "0"}$.`,
        `The bracket is $${sh(A)}\\cdot ${sh(B)} - ${sh(C)}\\cdot ${sh(D)}$. <span class="why">This is $\\partial_qf\\,\\partial_pg - \\partial_pf\\,\\partial_qg$.</span>`,
        `Answer: $${bS(br)}$`] };
    } },
    canon: { lesson: "mech-03", name: "Is it canonical?", make() {
      const kind = pick(["pow", "pow", "find", "swap", "shear"]);
      let Qs, Ps, d, v;
      if (kind === "pow" || kind === "find") {
        const a = R(1, 3), n = R(1, 3), good = fr(1, a * n);
        const beta = kind === "find" ? good : pick([good, good, fr(1), fr(2), fr(1, 2), fr(1, 3), fr(1, 6)]);
        const bq = (b) => (n === 1 ? sumT([[b, "p"]]) : fracS(`${b[0] === 1 ? "" : b[0]}p`, `${b[1] === 1 ? "" : b[1]}${qp(n - 1)}`));
        Qs = sumT([[fr(a), qp(n)]]); Ps = kind === "find" ? (n === 1 ? "\\beta p" : `\\dfrac{\\beta p}{${qp(n - 1)}}`) : bq(beta);
        const dQ = sumT([[fr(a * n), qp(n - 1)]]), dP = kind === "find" ? (n === 1 ? "\\beta" : `\\dfrac{\\beta}{${qp(n - 1)}}`) : (n === 1 ? frS(beta) : fracS(`${beta[0]}`, `${beta[1] === 1 ? "" : beta[1]}${qp(n - 1)}`));
        d = [`The derivatives are $\\dfrac{\\partial Q}{\\partial q} = ${dQ}$ and $\\dfrac{\\partial P}{\\partial p} = ${dP}$.`, `Since $\\dfrac{\\partial Q}{\\partial p} = 0$, the second term of the bracket vanishes.`];
        if (kind === "find") return { prompt: `Find the value of the constant $\\beta$ for which the transformation $Q = ${Qs}$, $P = ${Ps}$ is canonical.`, steps: [...d,
          `Hence $\\{Q, P\\} = ${a * n === 1 ? "" : a * n}\\beta$, which must equal 1. <span class="why">The powers of $q$ cancel.</span>`, `Answer: $\\beta = ${frS(good)}$`] };
        v = Fmul(fr(a * n), beta);
        d.push(`Hence $\\{Q, P\\} = ${a * n}\\cdot${frS(beta)} = ${frS(v)}$. <span class="why">The powers of $q$ cancel.</span>`);
      } else if (kind === "swap") {
        const a = pick([-3, -2, -1, 1, 2, 3]), b = pick([fr(-1, a), fr(-1, a), fr(1, a), fr(a), fr(-a)]);
        Qs = sumT([[fr(a), "p"]]); Ps = sumT([[b, "q"]]); v = Fmul(fr(-a), b);
        d = [`Two of the derivatives are $\\dfrac{\\partial Q}{\\partial q} = 0$ and $\\dfrac{\\partial P}{\\partial p} = 0$.`, `The other two are $\\dfrac{\\partial Q}{\\partial p} = ${a}$ and $\\dfrac{\\partial P}{\\partial q} = ${frS(b)}$.`,
          `Hence $\\{Q, P\\} = 0 - ${p(a)}\\cdot${b[0] < 0 || b[1] !== 1 ? `\\left(${frS(b)}\\right)` : frS(b)} = ${frS(v)}$.`];
      } else {
        const c = pick([0, -2, -1, 1, 2]), e = c ? pick([0, 0, -1, 1, 2]) : pick([-1, 1, 2]);
        Qs = sumT([[fr(1), "q"], [fr(c), "p"]]); Ps = sumT([[fr(1), "p"], [fr(e), "q"]]); v = fr(1 - c * e);
        d = [`Two of the derivatives are $\\dfrac{\\partial Q}{\\partial q} = 1$ and $\\dfrac{\\partial P}{\\partial p} = 1$.`, `The other two are $\\dfrac{\\partial Q}{\\partial p} = ${c}$ and $\\dfrac{\\partial P}{\\partial q} = ${e}$.`,
          `Hence $\\{Q, P\\} = 1\\cdot1 - ${p(c)}\\cdot${p(e)} = ${frS(v)}$.`];
      }
      const ok = v[0] === 1 && v[1] === 1;
      return { prompt: `Determine whether the transformation $Q = ${Qs}$, $P = ${Ps}$ of a system with one degree of freedom is canonical.`, steps: [...d, `Answer: $\\{Q, P\\} = ${frS(v)}$, so the transformation is ${ok ? "<b>canonical</b>." : "<b>not canonical</b>, because the bracket must equal exactly 1."}`] };
    } },
    genfun: { lesson: "mech-03", name: "Generating functions", make() {
      const kind = pick(["F2pow", "F2shift", "F1lin", "F1inv"]);
      if (kind === "F2pow") {
        const c = R(1, 3), a = R(1, 3), ca = c * a, Fs = sumT([[fr(c), `${qp(a)}P`]]);
        const pS = sumT([[fr(ca), `${qp(a - 1)}P`]]), Pans = fracS("p", `${ca === 1 ? "" : ca}${qp(a - 1)}`), Qans = sumT([[fr(c), qp(a)]]);
        return { prompt: `A canonical transformation is generated by the function $F_2(q, P) = ${Fs}$. Find $Q$ and $P$ in terms of $q$ and $p$.`, steps: [
          `The first rule gives $p = \\dfrac{\\partial F_2}{\\partial q} = ${pS}$, so $P = ${Pans}$.`, `The second rule gives $Q = \\dfrac{\\partial F_2}{\\partial P} = ${Qans}$.`, `Answer: $Q = ${Qans}$, $P = ${Pans}$`] };
      }
      if (kind === "F2shift") {
        const c = pick([-3, -2, -1, 1, 2, 3]), Fs = sumT([[fr(1), "qP"], [fr(c), "q^2"]]), Pans = sumT([[fr(1), "p"], [fr(-2 * c), "q"]]);
        return { prompt: `A canonical transformation is generated by the function $F_2(q, P) = ${Fs}$. Find $Q$ and $P$ in terms of $q$ and $p$.`, steps: [
          `The first rule gives $p = \\dfrac{\\partial F_2}{\\partial q} = ${sumT([[fr(1), "P"], [fr(2 * c), "q"]])}$, so $P = ${Pans}$.`, `The second rule gives $Q = \\dfrac{\\partial F_2}{\\partial P} = q$.`, `Answer: $Q = q$, $P = ${Pans}$`] };
      }
      if (kind === "F1lin") {
        const c = pick([-3, -2, -1, 2, 3]), Fs = sumT([[fr(c), "qQ"]]);
        const Qans = Math.abs(c) === 1 ? sumT([[fr(c), "p"]]) : `${c < 0 ? "-" : ""}\\dfrac{p}{${Math.abs(c)}}`, Pans = sumT([[fr(-c), "q"]]);
        return { prompt: `A canonical transformation is generated by the function $F_1(q, Q) = ${Fs}$. Find $Q$ and $P$ in terms of $q$ and $p$.`, steps: [
          `The first rule gives $p = \\dfrac{\\partial F_1}{\\partial q} = ${sumT([[fr(c), "Q"]])}$, so $Q = ${Qans}$.`, `The second rule gives $P = -\\dfrac{\\partial F_1}{\\partial Q} = ${Pans}$.`, `Answer: $Q = ${Qans}$, $P = ${Pans}$`] };
      }
      const c = R(1, 3), Fs = `\\dfrac{${c === 1 ? "" : c}q^2}{Q}`, Qans = `\\dfrac{${2 * c}q}{p}`, Pans = `\\dfrac{p^2}{${4 * c}}`;
      return { prompt: `A canonical transformation is generated by the function $F_1(q, Q) = ${Fs}$. Find $Q$ and $P$ in terms of $q$ and $p$.`, steps: [
        `The first rule gives $p = \\dfrac{\\partial F_1}{\\partial q} = \\dfrac{${2 * c}q}{Q}$, so $Q = ${Qans}$.`,
        `The second rule gives $P = -\\dfrac{\\partial F_1}{\\partial Q} = \\dfrac{${c === 1 ? "" : c}q^2}{Q^2}$.`,
        `Substituting for $Q$ gives $P = \\dfrac{${c === 1 ? "" : c}q^2\\,p^2}{${4 * c * c}q^2} = ${Pans}$.`, `Answer: $Q = ${Qans}$, $P = ${Pans}$`] };
    } },
  });

  // ---------- Module 2 · Lesson 04: central forces, orbits & scattering ----------
  Object.assign(GEN, {
    redmass: { lesson: "mech-04", name: "Reduced mass & the centre of mass", make() {
      const [m1, m2] = pick([[3, 6], [4, 12], [6, 12], [10, 15], [5, 20], [4, 4], [6, 30], [12, 24], [6, 3], [12, 4], [20, 5], [15, 10]]);
      const M = m1 + m2, k = pick([1, 2, 3]), d = M * k, mu = (m1 * m2) / M;
      return { prompt: `Two bodies, of masses $m_1 = ${m1}$ kg and $m_2 = ${m2}$ kg, are $${d}$ m apart. Find the reduced mass $\\mu$ of the pair, and find the distance of each body from their centre of mass.`, steps: [
        `The reduced mass is $\\mu = \\dfrac{m_1m_2}{m_1 + m_2} = \\dfrac{${m1}\\cdot${m2}}{${m1} + ${m2}} = \\dfrac{${m1 * m2}}{${M}} = ${mu}$ kg.`,
        `The distance of body 1 from the centre of mass is $r_1 = \\dfrac{m_2}{m_1 + m_2}\\,r = \\dfrac{${m2}}{${M}}\\cdot${d} = ${m2 * k}$ m.`,
        `The distance of body 2 from the centre of mass is $r_2 = \\dfrac{m_1}{m_1 + m_2}\\,r = \\dfrac{${m1}}{${M}}\\cdot${d} = ${m1 * k}$ m.`,
        `As a check, $m_1r_1 = ${m1}\\cdot${m2 * k} = ${m1 * m2 * k}$ and $m_2r_2 = ${m2}\\cdot${m1 * k} = ${m1 * m2 * k}$, which are equal, as required.`,
        `Answer: $\\mu = ${mu}$ kg, $r_1 = ${m2 * k}$ m, $r_2 = ${m1 * k}$ m`] };
    } },
    orbscale: { lesson: "mech-04", name: "Kepler III: how speed and period scale", make() {
      const c = pick([2, 3, 4, 5]);
      if (Math.random() < 0.6) {
        const f = c * c;
        return { prompt: `A satellite is moved from a circular orbit of radius $r$ about the Earth to a circular orbit of radius $${f}r$. Find the factors by which its orbital speed and its orbital period change.`, steps: [
          `For a circular orbit $v = \\sqrt{GM/r}$, so $v \\propto r^{-1/2}$ and the speed changes by the factor $${f}^{-1/2} = \\dfrac{1}{\\sqrt{${f}}} = \\dfrac{1}{${c}}$.`,
          `By Kepler's third law $T \\propto r^{3/2}$, so the period changes by the factor $${f}^{3/2} = (\\sqrt{${f}})^3 = ${c}^3 = ${c ** 3}$.`,
          `Answer: speed ÷ ${c}, period × ${c ** 3}`] };
      }
      const f = c ** 3;
      return { prompt: `The orbital period of a planet about the Sun is $${f}$ times that of the Earth. Find how many times larger the semi-major axis of its orbit is than that of the Earth's orbit.`, steps: [
        `By Kepler's third law $T^2 \\propto a^3$, so $a \\propto T^{2/3}$.`,
        `The semi-major axis therefore changes by the factor $${f}^{2/3} = \\left(\\sqrt[3]{${f}}\\right)^2 = ${c}^2 = ${c * c}$.`,
        `Answer: × ${c * c}`] };
    } },
    powlaw: { lesson: "mech-04", name: "Power-law forces: stable? closed?", make() {
      const [V, F, n] = pick([["kr", "-k", 0], ["\\tfrac12kr^2", "-kr", 1], ["kr^3", "-3kr^2", 2], ["kr^4", "-4kr^3", 3],
        ["-\\dfrac{k}{r}", "-\\dfrac{k}{r^2}", -2], ["-\\dfrac{k}{r^2}", "-\\dfrac{2k}{r^3}", -3], ["-\\dfrac{k}{r^3}", "-\\dfrac{3k}{r^4}", -4], ["k\\ln r", "-\\dfrac{k}{r}", -1]]);
      const s = n + 3, steps = [`The force is $F = -\\dfrac{dV}{dr} = ${F}$.`, `This has the form $F \\propto -r^n$ with $n = ${n}$.`, `The stability test uses $n + 3 = ${n} + 3 = ${s}$.`];
      if (s <= 0) steps.push(`Since $n + 3 ${s === 0 ? "= 0" : "\\lt 0"}$, there is no restoring force when the circular orbit is slightly disturbed.`, `Answer: circular orbits are unstable`);
      else {
        const r = Math.sqrt(s), whole = Number.isInteger(r), rs = whole ? `${r}` : `\\sqrt{${s}} \\approx ${r.toFixed(2)}`;
        steps.push(`Since $n + 3 \\gt 0$, the orbit is stable, and $\\dfrac{\\omega_r}{\\omega_\\theta} = \\sqrt{n + 3} = ${whole && s > 1 ? `\\sqrt{${s}} = ${r}` : rs}$.`,
          `The angle turned from the nearest point to the farthest point is $\\dfrac{180°}{${whole ? r : r.toFixed(2)}} ${whole ? "=" : "\\approx"} ${(180 / r).toFixed(0)}°$.`,
          `Answer: $\\omega_r/\\omega_\\theta = ${rs}$; stable; ${n === -2 || n === 1 ? "every bound orbit closes" : "the orbits do not close (they precess)"}`);
      }
      return { prompt: `A particle moves in the central potential $V(r) = ${V}$ with $k \\gt 0$. Find the ratio $\\omega_r/\\omega_\\theta$ of the radial and angular frequencies for a slightly disturbed circular orbit, and state whether the circular orbit is stable.`, steps };
    } },
    ellipse: { lesson: "mech-04", name: "Kepler ellipse from nearest & farthest points", make() {
      let rn, rx; do { rn = R(1, 6); rx = R(2, 12); } while (rx <= rn || (rn + rx) % 2);
      const S = rn + rx, a = S / 2, P = rn * rx, e = fr(rx - rn, S), pp = fr(2 * P, S);
      return { prompt: `The nearest and farthest distances of a planet from the Sun are $r_{\\min} = ${rn}$ and $r_{\\max} = ${rx}$ (in arbitrary units). Find the semi-major axis $a$, the eccentricity $e$, the semi-latus rectum $p$ and the semi-minor axis $b$ of its elliptical orbit.`, steps: [
        `The semi-major axis is $a = \\dfrac{r_{\\min} + r_{\\max}}{2} = \\dfrac{${rn} + ${rx}}{2} = ${a}$.`,
        `The eccentricity is $e = \\dfrac{r_{\\max} - r_{\\min}}{r_{\\max} + r_{\\min}} = \\dfrac{${rx - rn}}{${S}} = ${frS(e)}$.`,
        `The semi-latus rectum is $p = \\dfrac{2r_{\\min}r_{\\max}}{r_{\\min} + r_{\\max}} = \\dfrac{2\\cdot${rn}\\cdot${rx}}{${S}} = \\dfrac{${2 * P}}{${S}} = ${frS(pp)}$.`,
        `The semi-minor axis satisfies $b^2 = a^2 - (a - r_{\\min})^2 = r_{\\min}r_{\\max} = ${P}$, so $b = ${sqrtF(P)}$.`,
        `As a check, $\\dfrac{b^2}{a} = ${a === 1 ? P : `\\dfrac{${P}}{${a}}`}${gcd(P, a) > 1 && a > 1 ? ` = ${frS(fr(P, a))}$` : "$"}, which equals $p$, as required.`,
        `Answer: $a = ${a}$, $e = ${frS(e)}$, $p = ${frS(pp)}$, $b = ${sqrtF(P)}$`] };
    } },
    visviva: { lesson: "mech-04", name: "Vis-viva & escape speed", make() {
      if (Math.random() < 0.3) {
        const v = pick([3, 4, 5, 6, 7.9, 8, 10]);
        return { prompt: `A body moves on a circular orbit about a planet, travelling at $${v}$ km/s. Find the escape speed from the same point.`, steps: [
          `On the circular orbit $v^2 = GM/r$, while escape ($E = 0$) requires $v^2 = 2GM/r$.`, `Hence $v_{\\text{esc}} = \\sqrt2\\,v_{\\text{circ}}$.`,
          `Answer: $${v}\\cdot1.414 \\approx ${(v * Math.SQRT2).toFixed(1)}$ km/s`] };
      }
      let r, a; do { r = R(1, 6); a = R(1, 6); } while (r >= 2 * a || r === a);
      const v2 = fr(2 * a - r, r * a);
      return { prompt: `Work in units in which $GM = 1$. A body moves on a Kepler ellipse with semi-major axis $a = ${a}$. Find its speed at the point where its distance from the centre of force is $r = ${r}$.`, steps: [
        `By the vis-viva law, $v^2 = GM\\left(\\dfrac2r - \\dfrac1a\\right) = \\dfrac{2}{${r}} - \\dfrac{1}{${a}}$.`,
        `Over the common denominator $${r * a}$, this is $\\dfrac{${2 * a}}{${r * a}} - \\dfrac{${r}}{${r * a}} = \\dfrac{${2 * a - r}}{${r * a}}${v2[1] !== r * a ? ` = ${frS(v2)}` : ""}$.`,
        `Answer: $v = \\sqrt{${frS(v2)}} \\approx ${Math.sqrt(v2[0] / v2[1]).toFixed(2)}$`] };
    } },
    ruthratio: { lesson: "mech-04", name: "Rutherford scattering: count ratios", make() {
      const S4 = { 60: [1, 16], 90: [1, 4], 120: [9, 16], 180: [1, 1] }, sinS = { 60: "\\tfrac12", 90: "\\tfrac{1}{\\sqrt2}", 120: "\\tfrac{\\sqrt3}{2}", 180: "1" };
      const N1 = 144 * R(1, 5);
      if (Math.random() < 0.7) {
        let t1, t2; do { t1 = pick([60, 90, 120, 180]); t2 = pick([60, 90, 120, 180]); } while (t1 === t2);
        const [a1, b1] = S4[t1], [a2, b2] = S4[t2], rat = fr(a1 * b2, b1 * a2), N2 = (N1 * rat[0]) / rat[1];
        return { prompt: `In a Rutherford scattering experiment, a detector counts $${N1}$ alpha particles per minute when placed at $${t1}°$. How many particles per minute will it count when placed at $${t2}°$ (same beam, same detector size)?`, steps: [
          `Since $N \\propto \\dfrac{1}{\\sin^4(\\theta/2)}$, the ratio of counts is $\\dfrac{N_2}{N_1} = \\dfrac{\\sin^4 ${t1 / 2}°}{\\sin^4 ${t2 / 2}°}$.`,
          `$\\sin ${t1 / 2}° = ${sinS[t1]}$, so $\\sin^4 ${t1 / 2}° = ${frS([a1, b1])}$.`,
          `$\\sin ${t2 / 2}° = ${sinS[t2]}$, so $\\sin^4 ${t2 / 2}° = ${frS([a2, b2])}$.`,
          `Hence $\\dfrac{N_2}{N_1} = ${frS([a1, b1])} \\div ${frS([a2, b2])} = ${frS(rat)}$.`,
          `Answer: $N_2 = ${N1}\\cdot${frS(rat)} = ${N2}$ per minute`] };
      }
      const f = pick([2, 3]), up = Math.random() < 0.5, t = pick([60, 90, 120, 180]), N2 = up ? N1 / (f * f) : N1 * f * f;
      return { prompt: `In a Rutherford scattering experiment, a detector placed at $${t}°$ counts $${N1}$ alpha particles per minute. The beam energy is then ${up ? "multiplied" : "divided"} by $${f}$, with the beam current unchanged. Find the new count per minute at the same angle.`, steps: [
        `The cross-section is $\\dfrac{d\\sigma}{d\\Omega} = \\left(\\dfrac{k}{4E}\\right)^2\\dfrac{1}{\\sin^4(\\theta/2)}$, so it is proportional to $\\dfrac{1}{E^2}$.`,
        `The energy is ${up ? "multiplied" : "divided"} by $${f}$, so the count is ${up ? "divided" : "multiplied"} by $${f}^2 = ${f * f}$.`,
        `Answer: $${N1} ${up ? "\\div" : "\\times"} ${f * f} = ${N2}$ per minute`] };
    } },
  });

  // ---------- Module 4 · Lesson 01: the wave function ----------
  const coefS = (c, im) => `${c === 1 && im ? "" : c}${im ? "i" : ""}`; // 2, 2i, i
  const isSq = (n) => Number.isInteger(Math.sqrt(n));
  const sqrtFr = ([p, q]) => (q === 1 ? sqrtF(p) : isSq(q) ? (isSq(p) ? frS([Math.sqrt(p), Math.sqrt(q)]) : `\\tfrac{${sqrtF(p)}}{${Math.sqrt(q)}}`) : `\\sqrt{${frS([p, q])}}`);
  Object.assign(GEN, {
    qnorm: { lesson: "qm-01", name: "Normalising a wave function", make() {
      const kind = pick(["exp", "xexp", "lin", "gauss"]);
      if (kind === "exp") {
        const b = R(2, 6);
        return { prompt: `A particle is described by the wave function $\\psi = Ae^{-${b === 1 ? "" : b}|x|}$, defined for all $x$. Find the real, positive normalisation constant $A$.`, steps: [
          `The probability density is $|\\psi|^2 = A^2e^{-${2 * b}|x|}$.`, `The integral over $x \\gt 0$ is $\\displaystyle\\int_0^\\infty e^{-${2 * b}x}dx = \\frac{1}{${2 * b}}$, so both sides together give $2\\cdot\\dfrac{1}{${2 * b}} = ${frS(fr(1, b))}$.`,
          `Setting $A^2\\cdot${frS(fr(1, b))} = 1$ gives $A^2 = ${b}$.`, `Answer: $A = ${sqrtF(b)}$`] };
      }
      if (kind === "xexp") {
        const b = R(1, 4), I = fr(2, 8 * b ** 3);
        return { prompt: `A particle is described by the wave function $\\psi = Axe^{-${b === 1 ? "" : b}x}$ for $x \\ge 0$, with $\\psi = 0$ for $x \\lt 0$. Find the real, positive normalisation constant $A$.`, steps: [
          `The probability density is $|\\psi|^2 = A^2x^2e^{-${2 * b}x}$.`, `The integral is $\\displaystyle\\int_0^\\infty x^2e^{-${2 * b}x}dx = \\frac{2!}{${2 * b}^3} = \\frac{2}{${8 * b ** 3}} = ${frS(I)}$.`,
          `Setting $A^2\\cdot${frS(I)} = 1$ gives $A^2 = ${4 * b ** 3}$.`, `Answer: $A = ${sqrtF(4 * b ** 3)}$`] };
      }
      if (kind === "lin") {
        const L = R(2, 4), a2 = fr(3, L ** 3);
        return { prompt: `A particle is described by the wave function $\\psi = Ax$ on $0 \\lt x \\lt ${L}$, with $\\psi = 0$ elsewhere. Find the real, positive normalisation constant $A$.`, steps: [
          `The integral is $\\displaystyle\\int_0^{${L}}x^2dx = \\frac{${L}^3}{3} = ${frS(fr(L ** 3, 3))}$.`, `Setting $A^2\\cdot${frS(fr(L ** 3, 3))} = 1$ gives $A^2 = ${frS(a2)}$.`,
          `Answer: $A = ${sqrtFr(a2)}$`] };
      }
      const b = R(1, 4);
      return { prompt: `A particle is described by the Gaussian wave function $\\psi = Ae^{-${b === 1 ? "" : b}x^2}$, defined for all $x$. Find the real, positive normalisation constant $A$.`, steps: [
        `The probability density is $|\\psi|^2 = A^2e^{-${2 * b}x^2}$.`, `The Gaussian integral is $\\displaystyle\\int_{-\\infty}^{\\infty}e^{-${2 * b}x^2}dx = \\sqrt{\\frac{\\pi}{${2 * b}}}$.`,
        `Setting $A^2\\sqrt{\\pi/${2 * b}} = 1$ gives $A^2 = \\sqrt{\\dfrac{${2 * b}}{\\pi}}$.`, `Answer: $A = \\left(\\dfrac{${2 * b}}{\\pi}\\right)^{1/4}$`] };
    } },
    qexpect: { lesson: "qm-01", name: "⟨x⟩, ⟨x²⟩ and Δx", make() {
      const k = pick([0, 2]), b = R(1, 4), c = 2 * b, N = c ** (k + 1) / (k === 2 ? 2 : 1);
      const ex1 = fr(k + 1, c), ex2 = fr((k + 1) * (k + 2), c * c), var_ = fr(k + 1, c * c);
      const fS = (n) => (k === 0 ? `${N}\\cdot\\frac{${n}!}{${c}^{${n + 1}}}` : `${N}\\cdot\\frac{${n + 2}!}{${c}^{${n + 3}}}`);
      const psi = k === 0 ? `${sqrtF(c)}\\,e^{-${b === 1 ? "" : b}x}` : `${sqrtF(N)}\\,xe^{-${b === 1 ? "" : b}x}`;
      const dx = k === 0 ? `\\dfrac{1}{${c}}` : `\\dfrac{\\sqrt3}{${c}}`; // Δx = √(k + 1)/(2b)
      return { prompt: `A particle is described by the normalised wave function $\\psi = ${psi}$ for $x \\ge 0$, with $\\psi = 0$ for $x \\lt 0$. Find $\\langle x\\rangle$, $\\langle x^2\\rangle$ and the uncertainty $\\Delta x$. You may use $\\int_0^\\infty x^ne^{-bx}dx = n!/b^{n + 1}$.`, steps: [
        `The probability density is $|\\psi|^2 = ${N}${k === 2 ? "x^2" : ""}e^{-${c}x}$.`,
        `The mean position is $\\langle x\\rangle = ${N}\\displaystyle\\int_0^\\infty x^{${k + 1}}e^{-${c}x}dx = ${fS(1)} = ${frS(ex1)}$.`.replace("x^{1}", "x"),
        `The mean square position is $\\langle x^2\\rangle = ${N}\\displaystyle\\int_0^\\infty x^{${k + 2}}e^{-${c}x}dx = ${fS(2)} = ${frS(ex2)}$.`,
        `The variance is $(\\Delta x)^2 = ${frS(ex2)} - \\left(${frS(ex1)}\\right)^2 = ${frS(var_)}$.`,
        `Answer: $\\langle x\\rangle = ${frS(ex1)}$, $\\langle x^2\\rangle = ${frS(ex2)}$, $\\Delta x = ${dx}$`] };
    } },
    qmeasure: { lesson: "qm-01", name: "Measurement probabilities & ⟨E⟩", make() {
      const well = Math.random() < 0.5;
      let m, n; do { m = R(well ? 1 : 0, well ? 3 : 2); n = R(well ? 1 : 0, well ? 3 : 2); } while (m >= n);
      const a = R(1, 3), b = R(1, 3), imA = false, imB = Math.random() < 0.4, S = a * a + b * b;
      const lbl = (j) => `\\phi_{${j}}`, st = `${coefS(a, imA) === "1" ? "" : coefS(a, imA)}${lbl(m)} + ${coefS(b, imB) === "1" ? "" : coefS(b, imB)}${lbl(n)}`;
      const En = (j) => (well ? j * j : 2 * j + 1); // well: units of E_1; oscillator: units of ħω/2
      const num = a * a * En(m) + b * b * En(n), avg = well ? fr(num, S) : fr(num, 2 * S);
      const eS = (j) => (well ? `E_{${j}} = ${j * j === 1 ? "" : j * j}E_1` : `E_{${j}} = \\tfrac{${2 * j + 1}}{2}\\hbar\\omega`);
      return { prompt: `A particle ${well ? "in an infinite square well, with energies $E_n = n^2E_1$," : "in a harmonic oscillator potential, with energies $E_n = (n + \\tfrac12)\\hbar\\omega$,"} is in the state $\\psi = ${st}$, which is not necessarily normalised. Find the probability of obtaining each energy in a measurement, and find the expectation value $\\langle E\\rangle$.`, steps: [
        `The sum of the squared coefficients is $\\sum|c|^2 = ${a}^2 + ${imB ? `|${coefS(b, true)}|^2` : `${b}^2`} = ${a * a} + ${b * b} = ${S}$.`,
        `The probabilities are therefore $P(E_{${m}}) = ${frS(fr(a * a, S))}$ and $P(E_{${n}}) = ${frS(fr(b * b, S))}$.`,
        well && m === 1 ? `The second energy is $${eS(n)}$.` : `The two energies are $${eS(m)}$ and $${eS(n)}$.`,
        well ? `The expectation value is $\\langle E\\rangle = \\dfrac{${a * a}\\cdot${En(m)} + ${b * b}\\cdot${En(n)}}{${S}}E_1 = \\dfrac{${num}}{${S}}E_1$.`
             : `The expectation value is $\\langle E\\rangle = \\dfrac{${a * a}\\cdot\\frac{${En(m)}}{2} + ${b * b}\\cdot\\frac{${En(n)}}{2}}{${S}}\\hbar\\omega = \\dfrac{${num}}{${2 * S}}\\hbar\\omega$.`,
        `Answer: $\\langle E\\rangle = ${frS(avg) === "1" ? "" : frS(avg)}${well ? "E_1" : "\\hbar\\omega"}$`] };
    } },
    qcurrent: { lesson: "qm-01", name: "Probability current", make() {
      let A, B; do { A = R(1, 5); B = R(0, 4); } while (B >= A);
      const j = A * A - B * B;
      return { prompt: `To the left of a potential barrier, a particle is described by the wave function $\\psi = ${A === 1 ? "" : A}e^{ikx}${B ? ` + ${B === 1 ? "" : B}e^{-ikx}` : ""}$. Find the probability current $j$ in units of $\\hbar k/m$, and find the fraction of the incident current that is reflected.`, steps: [
        `For $\\psi = Ae^{ikx} + Be^{-ikx}$ with real $A$ and $B$, the current is $j = \\dfrac{\\hbar k}{m}(A^2 - B^2)$.`,
        `Here $j = ${A * A} - ${B * B} = ${j}$, in units of $\\hbar k/m$.`,
        `The reflected fraction is $\\dfrac{B^2}{A^2} = \\dfrac{${B * B}}{${A * A}}${B === 0 || gcd(B, A) === 1 ? "" : ` = ${frS(fr(B * B, A * A))}`}$.`,
        `Answer: $j = ${j}\\,\\hbar k/m$; reflected fraction $${frS(fr(B * B, A * A))}$`] };
    } },
  });

  // ---------- Module 4 · Lesson 02: stationary states & the infinite well ----------
  Object.assign(GEN, {
    qboxE: { lesson: "qm-02", name: "Infinite-well energies", make() {
      if (Math.random() < 0.5) {
        const f = pick([2, 3]), up = Math.random() < 0.5, base = R(2, 6), n = R(1, 3);
        const E1 = up ? f * f * base : base, E1n = up ? base : f * f * base;
        return { prompt: `A particle in an infinite well has the ground-state energy $E_1 = ${E1}$ meV. The width is ${up ? "multiplied" : "divided"} by $${f}$. Find the new $E_{${n}}$, the energy of level $n = ${n}$.`, steps: [
          `The energies are $E_n = \\dfrac{n^2\\pi^2\\hbar^2}{2mL^2}$, so $E_n \\propto \\dfrac{1}{L^2}$.`,
          `The width is ${up ? "multiplied" : "divided"} by $${f}$, so every energy is ${up ? "divided" : "multiplied"} by $${f}^2 = ${f * f}$, and the new ground-state energy is $E_1 = ${E1} ${up ? "\\div" : "\\times"} ${f * f} = ${E1n}$ meV.`,
          ...(n === 1 ? [] : [`The level $n = ${n}$ then has $E_{${n}} = ${n}^2E_1 = ${n * n}\\cdot${E1n}$.`]),
          `Answer: $E_{${n}} = ${n * n * E1n}$ meV`] };
      }
      const E1 = R(2, 20); let ni, nf; do { ni = R(2, 5); nf = R(1, 4); } while (nf >= ni);
      const d = ni * ni - nf * nf;
      return { prompt: `A particle in an infinite well has the ground-state energy $E_1 = ${E1}$ meV. It drops from $n = ${ni}$ to $n = ${nf}$, emitting a photon. Find the energy of the photon.`, steps: [
        `The levels are $E_n = n^2E_1$.`,
        `The energy difference is $\\Delta E = (${ni}^2 - ${nf}^2)E_1 = (${ni * ni} - ${nf * nf})E_1 = ${d}E_1$.`,
        `Answer: $\\Delta E = ${d}\\cdot${E1} = ${d * E1}$ meV`] };
    } },
    qdegen: { lesson: "qm-02", name: "Box degeneracy", make() {
      const dim = pick([2, 3]), top = dim === 2 ? 5 : 4, st = [];
      for (let i = 0; i < dim; i++) st.push(R(1, top));
      const S = st.reduce((s, v) => s + v * v, 0), m = Math.floor(Math.sqrt(S)), sets = {};
      const walk = (pre) => { if (pre.length === dim) { if (pre.reduce((s, v) => s + v * v, 0) === S) { const k = [...pre].sort((a, b) => b - a).join(","); sets[k] = (sets[k] || 0) + 1; } return; } for (let v = 1; v <= m; v++) walk([...pre, v]); };
      walk([]);
      const keys = Object.keys(sets).sort((a, b) => +b.split(",")[0] - +a.split(",")[0]), deg = keys.reduce((s, k) => s + sets[k], 0);
      const sq = (k) => k.split(",").map((v) => v * v).join(" + "), why = (k) => { const u = new Set(k.split(",")).size; return u === dim ? "all the numbers are different" : u === 1 ? "all the numbers are equal" : "two of the numbers are equal"; };
      const nm = dim === 2 ? "n_x^2 + n_y^2" : "n_x^2 + n_y^2 + n_z^2", box = dim === 2 ? "square box" : "cubic box";
      return { prompt: `A particle in a ${box} of side $L$ is in the state $(${st.join(", ")})$. Find its energy in units of $E_0 = \\pi^2\\hbar^2/2mL^2$, and find the degeneracy of that energy level.`, steps: [
        `The energy is $E = E_0(${nm}) = (${st.map((v) => v * v).join(" + ")})E_0 = ${S}E_0$.`,
        `Next, find every set of ${dim} squares, each at least 1, that add up to $${S}$.`,
        ...keys.map((k) => `The set $\\{${k}\\}$ gives $${sq(k)} = ${S}$; ${why(k)}, so it has $${sets[k]}$ ordering${sets[k] === 1 ? "" : "s"}.`),
        `Answer: $E = ${S}E_0$, ${keys.length > 1 ? `$${keys.map((k) => sets[k]).join(" + ")} = ${deg}$` : `$${deg}$`}-fold${deg === 1 ? ", i.e. non-degenerate" : " degenerate"}`] };
    } },
    qfill: { lesson: "qm-02", name: "Filling a box with particles", make() {
      const kind = pick(["electrons", "spinless fermions", "bosons"]), N = R(2, kind === "electrons" ? 8 : 5), per = kind === "electrons" ? 2 : kind === "bosons" ? N : 1;
      const occ = []; let left = N, n = 1; while (left > 0) { const k = Math.min(per, left); occ.push([n, k]); left -= k; n++; }
      const T = occ.reduce((s, [j, k]) => s + k * j * j, 0), top = occ[occ.length - 1][0];
      const rule = kind === "electrons" ? "Spin-½ fermions can occupy each level at most twice (spin up and spin down)." : kind === "bosons" ? "Bosons can all occupy the ground state." : "Spinless fermions can occupy each level only once.";
      return { prompt: `$${N}$ non-interacting ${kind} of mass $m$ are placed in a one-dimensional infinite well of width $L$. Find their lowest possible total energy, both in units of $E_1 = \\pi^2\\hbar^2/2mL^2$ and in units of $\\pi^2\\hbar^2/mL^2$.`, steps: [
        rule,
        `The levels are filled as follows: ${occ.map(([j, k]) => `$n = ${j}$ holds ${k}`).join("; ")}.`,
        `The total energy is $E = ${occ.map(([j, k]) => `${k}\\cdot${j * j}`).join(" + ")} = ${T}$, in units of $E_1$, so $E = ${T}E_1$.`,
        ...(kind === "bosons" ? [] : [`The highest filled level is $${top}^2E_1 = ${top * top}E_1$${kind === "electrons" ? ", which is the Fermi energy" : ""}.`]),
        `Answer: $${T}E_1 = ${frS(fr(T, 2)) === "1" ? "" : frS(fr(T, 2))}\\dfrac{\\pi^2\\hbar^2}{mL^2}$`] };
    } },
    qwellprob: { lesson: "qm-02", name: "Probability in part of the well", make() {
      const n = R(1, 3), f = pick([[1, 4], [1, 3], [1, 6], [1, 8], [3, 4], [2, 3]]), th = fr(2 * n * f[0], f[1]);
      const s = Math.sin(Math.PI * th[0] / th[1]), a = Math.abs(s);
      const kind = a < 1e-9 ? 0 : Math.abs(a - 1) < 1e-9 ? 1 : Math.abs(a - Math.sqrt(3) / 2) < 1e-9 ? 3 : 2; // 0, 1, √3/2, √2/2
      const sinS = kind === 0 ? "0" : `${s < 0 ? "-" : ""}${kind === 1 ? "1" : kind === 3 ? "\\tfrac{\\sqrt3}{2}" : "\\tfrac{\\sqrt2}{2}"}`;
      const term = kind === 1 ? `\\dfrac{1}{${2 * n === 1 ? "" : 2 * n}\\pi}` : `\\dfrac{\\sqrt${kind}}{${4 * n}\\pi}`;
      const fS = frS(f), P = f[0] / f[1] - s / (2 * n * Math.PI);
      const ans = kind === 0 ? fS : `${fS} ${s > 0 ? "-" : "+"} ${term}`;
      return { prompt: `A particle is in the state $\\psi_{${n}} = \\sqrt{2/L}\\,\\sin(${n === 1 ? "" : n}\\pi x/L)$ of the infinite well $0 \\lt x \\lt L$. Find the probability of finding it in the region $0 \\lt x \\lt ${f[0] === 1 ? "" : f[0]}L/${f[1]}$.`, steps: [
        `The probability is $P = \\dfrac2L\\displaystyle\\int_0^{${fS}L}\\sin^2\\frac{${n === 1 ? "" : n}\\pi x}{L}dx = \\left[\\frac xL - \\frac{1}{${2 * n}\\pi}\\sin\\frac{${2 * n}\\pi x}{L}\\right]_0^{${fS}L}$.`,
        `At $x = ${fS}L$, the angle is $${2 * n}\\pi\\cdot${fS} = ${piFr(th)}$, and $\\sin${piFr(th)} = ${sinS}$.`,
        kind === 0 ? `The sine term is therefore 0, so $P = ${fS}$.` : `Hence $P = ${fS} - \\dfrac{1}{${2 * n}\\pi}\\cdot\\left(${sinS}\\right) = ${ans}$.`,
        `Answer: $P = ${ans} \\approx ${P.toFixed(3)}$`] };
    } },
  });

  // ---------- Module 4 · Lesson 03: the harmonic oscillator ----------
  const rootS = (f) => (f === 1 ? "" : isSq(f) ? `${Math.sqrt(f)}` : `\\sqrt{${f}}`); // √f as a coefficient: "", 2, √3
  const rt1 = (f) => (isSq(f) ? `${Math.sqrt(f)}` : `\\sqrt{${f}}`); // √f standing alone: 1, 2, √3
  const cSq = (c, r) => { // (fraction c) × √r as a coefficient string
    const [o, i] = sqrtS(r), cc = fr(c[0] * o, c[1]);
    return `${frS(cc) === "1" && i !== 1 ? "" : frS(cc)}${i === 1 ? "" : `\\sqrt{${i}}`}`;
  };
  Object.assign(GEN, {
    qladder: { lesson: "qm-03", name: "Ladder operators on |n⟩", make() {
      const n0 = R(0, 4), len = R(2, 3), ops = []; for (let i = 0; i < len; i++) ops.push(pick(["a", "ad"]));
      const opS = (o) => (o === "a" ? "a" : "a^{\\dagger}"), steps = [];
      let k = n0, P = 1, zero = false;
      for (let i = ops.length - 1; i >= 0; i--) {
        const o = ops[i];
        if (o === "a" && k === 0) { steps.push(`Since $a|0\\rangle = 0$, the whole expression vanishes.`); zero = true; break; }
        const f = o === "a" ? k : k + 1, k2 = o === "a" ? k - 1 : k + 1;
        P *= f;
        steps.push(`Applying the next operator gives $${opS(o)}|${k}\\rangle = ${rootS(f)}|${k2}\\rangle$${i > 0 ? `, so the state so far is $${P === 1 ? "" : sqrtF(P)}|${k2}\\rangle$` : ""}.`);
        k = k2;
      }
      return { prompt: `Simplify $${ops.map(opS).join("")}|${n0}\\rangle$ for the harmonic oscillator, applying the operators from right to left.`, steps: [
        `The ladder rules are $a^\\dagger|n\\rangle = \\sqrt{n + 1}|n + 1\\rangle$ and $a|n\\rangle = \\sqrt n|n - 1\\rangle$.`, ...steps,
        `Answer: ${zero ? "$0$" : `$${P === 1 ? "" : sqrtF(P)}|${k}\\rangle$`}`] };
    } },
    qxmatrix: { lesson: "qm-03", name: "Matrix elements of x and x²", make() {
      const sq = Math.random() < 0.5, n = R(0, 4);
      const m = sq ? pick([n, n + 2, n + 2, Math.max(n - 2, 0), n + 1]) : pick([n + 1, n + 1, Math.max(n - 1, 0), n + 2]);
      let val, why;
      if (!sq) {
        if (m === n + 1) { val = rootS(n + 1) || "1"; why = `Only $a^\\dagger$ raises the level by one, and $a^\\dagger|${n}\\rangle = ${rootS(n + 1)}|${n + 1}\\rangle$.`; }
        else if (m === n - 1) { val = rootS(n) || "1"; why = `Only $a$ lowers the level by one, and $a|${n}\\rangle = ${rootS(n)}|${n - 1}\\rangle$.`; }
        else { val = "0"; why = `The operators $a$ and $a^\\dagger$ change the level by exactly one, but $|${m}\\rangle$ is ${Math.abs(m - n)} level${Math.abs(m - n) === 1 ? "" : "s"} away.`; }
      } else if (m === n) { val = `${2 * n + 1}`; why = `Only the terms $aa^\\dagger$ and $a^\\dagger a$ contribute: $\\langle ${n}|aa^\\dagger|${n}\\rangle + \\langle ${n}|a^\\dagger a|${n}\\rangle = (${n} + 1) + ${n} = ${2 * n + 1}$.`; }
      else if (m === n + 2) { const f = (n + 1) * (n + 2); val = sqrtF(f); why = `Only $(a^\\dagger)^2$ contributes: $(a^\\dagger)^2|${n}\\rangle = ${rt1(n + 1)}\\cdot${rt1(n + 2)}\\,|${n + 2}\\rangle = ${sqrtF(f)}\\,|${n + 2}\\rangle$.`; }
      else if (m === n - 2) { const f = n * (n - 1); val = sqrtF(f); why = `Only $a^2$ contributes: $a^2|${n}\\rangle = ${rt1(n)}\\cdot${rt1(n - 1)}\\,|${n - 2}\\rangle = ${sqrtF(f)}\\,|${n - 2}\\rangle$.`; }
      else { val = "0"; why = `The operator $(a + a^\\dagger)^2$ changes the level by 0 or 2, but $|${m}\\rangle$ is ${Math.abs(m - n)} level${Math.abs(m - n) === 1 ? "" : "s"} away.`; }
      const unit = sq ? "\\ell^2" : "\\ell";
      return { prompt: `For the harmonic oscillator, find the matrix element $\\langle ${m}|x${sq ? "^2" : ""}|${n}\\rangle$ in units of $${unit}$, where $\\ell = \\sqrt{\\hbar/2m\\omega}$.`, steps: [
        sq ? `In ladder form, $x^2 = \\ell^2(a + a^\\dagger)^2 = \\ell^2\\left(a^2 + aa^\\dagger + a^\\dagger a + (a^\\dagger)^2\\right)$.` : `In ladder form, $x = \\ell(a + a^\\dagger)$.`,
        why,
        `Answer: $\\langle ${m}|x${sq ? "^2" : ""}|${n}\\rangle = ${val === "0" ? "0" : `${val === "1" ? "" : val}${unit}`}$`] };
    } },
    qhoexp: { lesson: "qm-03", name: "⟨x⟩ in an oscillator mixture", make() {
      const n = R(0, 2); let p, q; do { p = R(1, 4); q = R(1, 4); } while (gcd(p, q) !== 1);
      const S = p * p + q * q, r = n + 1, c = fr(2 * p * q, S), A = cSq(c, r);
      return { prompt: `A harmonic oscillator is in the state $|\\psi\\rangle \\propto ${p === 1 ? "" : p}|${n}\\rangle + ${q === 1 ? "" : q}|${n + 1}\\rangle$. Find $\\langle x\\rangle$ at $t = 0$ in units of $\\ell = \\sqrt{\\hbar/2m\\omega}$, and then find $\\langle x\\rangle(t)$.`, steps: [
        `To normalise, note that $${p}^2 + ${q}^2 = ${S}$, so $c_{${n}} = \\dfrac{${p}}{${rt1(S)}}$ and $c_{${n + 1}} = \\dfrac{${q}}{${rt1(S)}}$.`,
        `Only the cross terms survive, so $\\langle x\\rangle = 2c_{${n}}c_{${n + 1}}\\langle ${n}|x|${n + 1}\\rangle$.`,
        `The matrix element is $\\langle ${n}|x|${n + 1}\\rangle = ${r === 1 ? "\\ell" : `\\ell\\sqrt{${r}}`}$.`,
        `Hence $\\langle x\\rangle = 2\\cdot\\dfrac{${p}\\cdot${q}}{${S}}${r === 1 ? "" : `\\sqrt{${r}}`}\\,\\ell = ${A}\\,\\ell$.`,
        `The cross term carries the factor $e^{-i\\omega t}$, because neighbouring levels differ by $\\hbar\\omega$.`,
        `Answer: $\\langle x\\rangle = ${A}\\,\\ell$ at $t = 0$, and $\\langle x\\rangle(t) = ${A}\\,\\ell\\cos\\omega t$`] };
    } },
    qshift: { lesson: "qm-03", name: "Oscillator with a linear term", make() {
      const w = R(1, 3), a = R(1, 6), n = R(0, 2), sign = pick(["-", "+"]);
      const s = fr(a, w * w), dE = fr(a * a, 2 * w * w), En = fr((2 * n + 1) * w * w * w - a * a, 2 * w * w);
      return { prompt: `Work in units with $m = \\hbar = 1$. A particle moves in the potential $V = \\tfrac12\\omega^2x^2 ${sign} ax$ with $\\omega = ${w}$ and $a = ${a}$. Find the centre of the shifted well and $E_{${n}}$, the energy of level $n = ${n}$.`, steps: [
        `Completing the square gives $\\tfrac12\\omega^2x^2 ${sign} ax = \\tfrac12\\omega^2\\left(x ${sign === "-" ? "-" : "+"} \\dfrac{a}{\\omega^2}\\right)^2 - \\dfrac{a^2}{2\\omega^2}$.`,
        `The centre is therefore at $x = ${sign === "-" ? "" : "-"}\\dfrac{a}{\\omega^2} = ${sign === "-" ? "" : "-"}${frS(s)}$.`,
        `The energy shift is $-\\dfrac{a^2}{2\\omega^2} = -\\dfrac{${a * a}}{${2 * w * w}}${gcd(a * a, 2 * w * w) === 1 ? "" : ` = -${frS(dE)}`}$, the same for every level, whatever the sign of $a$.`,
        `Hence $E_{${n}} = (${n} + \\tfrac12)\\cdot${w} - ${frS(dE)} = ${frS(fr((2 * n + 1) * w, 2))} - ${frS(dE)}$.`,
        `Answer: centre $${sign === "-" ? "" : "-"}${frS(s)}$; $\\ E_{${n}} = ${frS(En)}$`] };
    } },
    qhodeg: { lesson: "qm-03", name: "2-D / 3-D oscillator degeneracy", make() {
      const d = pick([2, 3]), N = R(1, 4), E2 = 2 * N + d; // E = (N + d/2)ħω = (E2/2)ħω
      const types = {}; const walk = (pre, left) => { if (pre.length === d - 1) { const t = [...pre, left].sort((x, y) => y - x).join(","); types[t] = (types[t] || 0) + 1; return; } for (let v = 0; v <= left; v++) walk([...pre, v], left - v); };
      walk([], N);
      const keys = Object.keys(types).sort((x, y) => +y.split(",")[0] - +x.split(",")[0]), deg = d === 2 ? N + 1 : ((N + 1) * (N + 2)) / 2;
      return { prompt: `An isotropic ${d}-D oscillator has energy $E = ${frS(fr(E2, 2))}\\hbar\\omega$. Find the value of $N = ${d === 2 ? "n_x + n_y" : "n_x + n_y + n_z"}$ for this level, and find its degeneracy.`, steps: [
        `The energy is $E = (N + ${d === 2 ? "1" : "\\tfrac32"})\\hbar\\omega$, so $N = ${frS(fr(E2, 2))} - ${d === 2 ? "1" : "\\tfrac32"} = ${N}$.`,
        `Next, list the ways of sharing $N = ${N}$ among the ${d} directions.`,
        ...keys.map((k) => `States of the $(${k})$ type: $${types[k]}$ ordering${types[k] === 1 ? "" : "s"}.`),
        `As a check, ${d === 2 ? `$N + 1 = ${N + 1}$` : `$\\tfrac12(N + 1)(N + 2) = \\tfrac12\\cdot${N + 1}\\cdot${N + 2} = ${deg}$`}, in agreement.`,
        `Answer: $N = ${N}$, $${deg}$-fold degenerate`] };
    } },
  });

  // ---- Module 4 · lesson 04: barriers & tunnelling ----
  const p3 = (x) => +x.toPrecision(3);
  const sqEv = (n) => (isSq(n) ? `${Math.sqrt(n)}` : `\\sqrt{${n}}`);
  Object.assign(GEN, {
    qstep: { lesson: "qm-04", name: "Reflection at a potential step", make() {
      let p, q; do { q = R(2, 7); p = R(1, q - 1); } while (gcd(p, q) !== 1);
      const down = p > 1 && Math.random() < 0.5, V0 = q * q - p * p, E = down ? p * p : q * q;
      const k1 = down ? p : q, k2 = down ? q : p, s = k1 + k2;
      const Rf = fr((k1 - k2) * (k1 - k2), s * s), Tf = fr(4 * k1 * k2, s * s);
      const ratio = down
        ? `The ratio of wave numbers is $\\dfrac{k_2}{k_1} = \\sqrt{\\dfrac{E + V_0}{E}} = ${E === 1 ? `\\sqrt{${E + V0}} = ${q}` : `\\sqrt{\\dfrac{${E + V0}}{${E}}} = \\dfrac{${q}}{${p}}`}$.`
        : `The ratio of wave numbers is $\\dfrac{k_2}{k_1} = \\sqrt{\\dfrac{E - V_0}{E}} = \\sqrt{\\dfrac{${E - V0}}{${E}}} = \\dfrac{${p}}{${q}}$.`;
      return { prompt: down
        ? `A particle with energy $E = ${E}$ eV approaches a cliff from the left: the potential drops from $0$ to $-${V0}$ eV at $x = 0$. Find the reflection coefficient $R$ and the transmission coefficient $T$.`
        : `A particle with energy $E = ${E}$ eV approaches a potential step of height $V_0 = ${V0}$ eV from the left. Find the reflection coefficient $R$ and the transmission coefficient $T$.`, steps: [
        ratio,
        `Only the ratio matters, so we may take $k_1 = ${k1}$ and $k_2 = ${k2}$.`,
        `The reflection coefficient is $R = \\left(\\dfrac{${k1} - ${k2}}{${k1} + ${k2}}\\right)^2 = \\left(\\dfrac{${k1 - k2}}{${s}}\\right)^2 = ${frS(Rf)}$.`,
        `The transmission coefficient is $T = \\dfrac{4\\cdot${k1}\\cdot${k2}}{${s}^2} = \\dfrac{${4 * k1 * k2}}{${s * s}}${gcd(4 * k1 * k2, s * s) === 1 ? "" : ` = ${frS(Tf)}`}$.`,
        `As a check, $${frS(Rf)} + ${frS(Tf)} = 1$, as required.`,
        `Answer: $R = ${frS(Rf)}$, $T = ${frS(Tf)}$`] };
    } },
    qdelta: { lesson: "qm-04", name: "Delta well: bound state and transmission", make() {
      if (Math.random() < 0.5) {
        const al = R(1, 6), aS = al === 1 ? "" : `${al}`;
        return { prompt: `Work in units with $m = \\hbar = 1$. A particle moves in the potential $V = -${aS}\\,\\delta(x)$. Find the decay constant $\\kappa$, the bound-state energy $E$ and the expectation value $\\langle x^2\\rangle$.`, steps: [
          `The decay constant is $\\kappa = \\dfrac{m\\alpha}{\\hbar^2} = ${al}$.`,
          `The energy is $E = -\\dfrac{m\\alpha^2}{2\\hbar^2} = -\\dfrac{${al}^2}{2} = ${frS(fr(-al * al, 2))}$.`,
          `The normalised state is $\\psi = ${al === 1 ? "" : `${rt1(al)}\\,`}e^{-${aS}|x|}$, so $|\\psi|^2 = ${aS}e^{-${2 * al}|x|}$.`,
          `Then $\\langle x^2\\rangle = 2\\kappa\\displaystyle\\int_0^\\infty x^2e^{-2\\kappa x}dx = 2\\kappa\\cdot\\dfrac{2!}{(2\\kappa)^3} = \\dfrac{1}{2\\kappa^2} = \\dfrac{1}{${2 * al * al}}$.`,
          `Answer: $\\kappa = ${al}$, $\\ E = ${frS(fr(-al * al, 2))}$, $\\ \\langle x^2\\rangle = \\tfrac{1}{${2 * al * al}}$`] };
      }
      const al = R(1, 4), E = R(1, 10), sg = pick(["-", ""]), ra = fr(al * al, 2 * E);
      const T = fr(2 * E, 2 * E + al * al), Rr = fr(al * al, 2 * E + al * al);
      return { prompt: `Work in units with $m = \\hbar = 1$. A particle with energy $E = ${E}$ is incident on the potential $V = ${sg}${al === 1 ? "" : al}\\,\\delta(x)$. Find the transmission coefficient $T$ and the reflection coefficient $R$.`, steps: [
        `The sign of $\\alpha$ does not matter, because $T = \\dfrac{1}{1 + |E_b|/E}$ with $|E_b| = \\dfrac{m\\alpha^2}{2\\hbar^2}$.`,
        `The binding energy is $|E_b| = \\dfrac{${al}^2}{2} = ${frS(fr(al * al, 2))}$.`,
        `The ratio is $\\dfrac{|E_b|}{E} = ${E === 1 ? "" : `\\dfrac{${frS(fr(al * al, 2))}}{${E}} = `}${frS(ra)}$.`,
        `Hence $T = \\dfrac{1}{1 + ${frS(ra)}} = ${frS(T)}$.`,
        `The reflection coefficient is $R = 1 - T = ${frS(Rr)}$.`,
        `Answer: $T = ${frS(T)}$, $R = ${frS(Rr)}$`] };
    } },
    qwells: { lesson: "qm-04", name: "Counting bound states in a finite well", make() {
      let V0, a, z0, r; const wall = Math.random() < 0.4;
      do { V0 = R(1, 20); a = R(1, 10) / 10; z0 = 5.123 * a * Math.sqrt(V0); r = (2 * z0) / Math.PI; } while (Math.abs(r - Math.round(r)) < 0.08);
      const N = wall ? Math.floor((r + 1) / 2) : Math.floor(r) + 1, odd = [];
      for (let j = 1; j <= Math.max(1, N + 1); j += 2) odd.push(j);
      const zl = `With lengths in nm and $V_0$ in eV, $z_0 = ${wall ? "t" : "a"}\\cdot5.12\\sqrt{V_0} = ${a}\\cdot5.12\\cdot${isSq(V0) ? Math.sqrt(V0) : p3(Math.sqrt(V0))} = ${p3(z0)}$.`;
      return { prompt: wall
        ? `An electron moves in the potential $V = \\infty$ for $x &lt; 0$, $V = -${V0}$ eV for $0 &lt; x &lt; t$ and $V = 0$ for $x &gt; t$, where $t = ${a}$ nm. How many bound states does it have?`
        : `An electron is confined in a finite square well of depth $${V0}$ eV and width $2a = ${+(2 * a).toFixed(1)}$ nm. How many bound states does the well have?`, steps: [
        zl,
        `Then $\\dfrac{2z_0}{\\pi} = \\dfrac{${p3(2 * p3(z0))}}{3.142} = ${p3(r)}$.`,
        wall ? `The wall forces $\\psi(0) = 0$, so only the odd states are allowed. They appear as $2z_0/\\pi$ passes $1, 3, 5, \\dots$.` : `A new state appears each time $2z_0/\\pi$ passes a whole number, so $N = \\lfloor 2z_0/\\pi\\rfloor + 1$.`,
        wall ? (N === 0 ? `Since $${p3(r)} &lt; 1$, not even the first odd state fits, so $N = 0$.` : `Since $${p3(r)}$ exceeds ${odd.slice(0, N).join(", ")}, $N = ${N}$.`) : `Hence $N = ${Math.floor(r)} + 1 = ${N}$.`,
        `Answer: ${N === 0 ? "no bound state (the well is too shallow or too narrow)" : `${N} bound state${N === 1 ? "" : "s"}`}`] };
    } },
    qtunnel: { lesson: "qm-04", name: "Tunnelling through a barrier", make() {
      let E, V0, a, k, x;
      do { E = R(1, 5); V0 = E + R(2, 9); a = R(2, 10) / 10; k = +(5.12 * Math.sqrt(V0 - E)).toPrecision(4); x = +(2 * k * a).toFixed(2); } while (k * a < 2.5 || x > 30);
      const num = 16 * E * (V0 - E), pre = p3(num / (V0 * V0)), ex = Math.exp(-x), T = pre * ex;
      return { prompt: `An electron with energy $E = ${E}$ eV is incident on a rectangular barrier of height $V_0 = ${V0}$ eV and width $a = ${a}$ nm. Estimate the transmission coefficient $T$.`, steps: [
        `Since $V_0 - E = ${V0 - E}$ eV, the decay constant is $\\kappa = 5.12\\cdot${sqEv(V0 - E)} = ${k}$ nm$^{-1}$.`,
        `Then $\\kappa a = ${p3(k * a)}$, so the barrier is thick and $T \\approx \\dfrac{16E(V_0 - E)}{V_0^2}e^{-2\\kappa a}$.`,
        `The exponent is $2\\kappa a = ${x}$, and $e^{-${x}} = ${sci(ex)}$.`,
        `The prefactor is $\\dfrac{16\\cdot${E}\\cdot${V0 - E}}{${V0}^2} = \\dfrac{${num}}{${V0 * V0}} = ${pre}$.`,
        `Answer: $T \\approx ${pre}\\cdot${sci(ex)} = ${sci(T)}$`] };
    } },
  });

  // ---- Module 4 · lesson 05: operators & Dirac notation ----
  const polyQ = (T, v) => T.filter(([c]) => c !== 0).map(([c, n], i) => { // [[coef, power], ...] → "2p^3 - p + 4"
    const a = Math.abs(c), body = n === 0 ? `${a}` : `${a === 1 ? "" : a}${v}${n === 1 ? "" : `^${n}`}`;
    return i === 0 ? `${c < 0 ? "-" : ""}${body}` : ` ${c < 0 ? "-" : "+"} ${body}`; }).join("");
  const lamQ = (l) => (l === 0 ? "\\lambda" : l < 0 ? `(\\lambda + ${-l})` : `(\\lambda - ${l})`);
  const sgnT = (c, s) => (c === 0 ? "" : ` ${c < 0 ? "-" : "+"} ${Math.abs(c) === 1 && s ? "" : Math.abs(c)}${s}`);
  Object.assign(GEN, {
    qcomm: { lesson: "qm-05", name: "Commutators [x, f(p)] and [p, g(x)]", make() {
      const onP = Math.random() < 0.5, v = onP ? "p" : "x", n = R(2, 4), k = R(0, n - 1);
      const T = [[pick([1, 2, 3, -1, -2]), n], [pick([1, 2, 3, -1, -2, -3]), k]];
      const D = T.map(([c, m]) => [c * m, m - 1]).filter(([c]) => c !== 0);
      const one = D.length === 1, sg = onP ? 1 : -1;
      let ans;
      if (one) { const [c, m] = D[0], cc = sg * c, a = Math.abs(cc); ans = `${cc < 0 ? "-" : ""}${a === 1 ? "" : a}i\\hbar${m === 0 ? "" : ` ${v}${m === 1 ? "" : `^${m}`}`}`; }
      else ans = `${sg < 0 ? "-" : ""}i\\hbar(${polyQ(D, v)})`;
      const lhs = onP ? `[x, ${polyQ(T, "p")}]` : `[p, ${polyQ(T, "x")}]`;
      return { prompt: `Evaluate the commutator $${lhs}$, using the canonical commutation relation between $x$ and $p$.`, steps: [
        onP ? `The rule is $[x, f(p)] = i\\hbar f'(p)$.` : `The rule is $[p, g(x)] = -i\\hbar g'(x)$.`,
        `Differentiating gives $\\dfrac{d}{d${v}}\\left(${polyQ(T, v)}\\right) = ${polyQ(D, v)}$.`,
        `Answer: $${lhs} = ${ans}$`] };
    } },
    qmeas2: { lesson: "qm-05", name: "Measuring a 2×2 observable", make() {
      const [a, b] = pick([[1, 1], [1, -1], [1, 2], [2, 1], [1, -2], [2, -1]]), N = a * a + b * b, s = pick([1, 1, 2]);
      const l2 = R(-2, 3), l1 = l2 + s * N, A11 = l2 + s * a * a, A12 = s * a * b, A22 = l2 + s * b * b;
      const st = pick([1, 2]), tr = A11 + A22, det = A11 * A22 - A12 * A12;
      const P1 = fr(st === 1 ? a * a : b * b, N), P2 = fr(st === 1 ? b * b : a * a, N), avg = st === 1 ? A11 : A22;
      const nrm = `\\tfrac{1}{${rt1(N)}}`, ba = fr(b, a), vS = ba[1] === 1 && Math.abs(ba[0]) === 1 ? `${ba[0] < 0 ? "-" : ""}u` : `${frS(ba)}\\,u`;
      const o = b > 0 ? [b, -a] : [-b, a], cU = A11 - l1, aA = Math.abs(A12);
      return { prompt: `The observable $A = ${pm([[A11, A12], [A12, A22]])}$ is measured on the state $|${st}\\rangle = ${st === 1 ? "(1, 0)" : "(0, 1)"}$. Find the possible results of the measurement, their probabilities, and the expectation value $\\langle A\\rangle$.`, steps: [
        `The characteristic equation is $\\det(A - \\lambda) = \\lambda^2${sgnT(-tr, "\\lambda")}${sgnT(det, "")} = ${lamQ(l1)}${lamQ(l2)} = 0$, so $\\lambda = ${l1}$ or $${l2}$.`,
        `For $\\lambda = ${l1}$, row 1 of $(A - ${l1})$ gives $${polyQ([[cU, 1]], "u")} ${A12 < 0 ? "-" : "+"} ${aA === 1 ? "" : aA}v = 0$, so $v = ${vS}$ and $|${l1}\\rangle = ${nrm}(${a}, ${b})$.`,
        `For $\\lambda = ${l2}$, the eigenvector is orthogonal to the first: $|${l2}\\rangle = ${nrm}(${o[0]}, ${o[1]})$.`,
        `The probabilities are $P(${l1}) = |\\langle ${l1}|${st}\\rangle|^2 = \\dfrac{${Math.abs(st === 1 ? a : b)}^2}{${N}} = ${frS(P1)}$ and $P(${l2}) = ${frS(P2)}$.`,
        `The average is $\\langle A\\rangle = ${l1}\\cdot${frS(P1)} + ${l2 < 0 ? `(${l2})` : l2}\\cdot${frS(P2)} = ${avg}$. As a check, it equals $A_{${st}${st}} = ${avg}$, as required.`,
        `Answer: $${l1}$ with probability $${frS(P1)}$; $\\ ${l2}$ with probability $${frS(P2)}$; $\\ \\langle A\\rangle = ${avg}$`] };
    } },
    qmatcomm: { lesson: "qm-05", name: "Commutator of two matrices", make() {
      const rm = () => [[R(-2, 2), R(-2, 2)], [R(-2, 2), R(-2, 2)]];
      let A, B; do { A = rm(); B = Math.random() < 0.3 ? (() => { const p = pick([1, 2, -1]), q = R(-1, 2); return A.map((r, i) => r.map((x, j) => p * x + (i === j ? q : 0))); })() : rm(); }
      while (A.flat().every((x) => x === 0) || B.flat().every((x) => x === 0) || B.flat().every((x, i) => x === A.flat()[i]));
      const mul = (X, Y) => X.map((r, i) => r.map((_, j) => X[i][0] * Y[0][j] + X[i][1] * Y[1][j]));
      const AB = mul(A, B), BA = mul(B, A), C = AB.map((r, i) => r.map((x, j) => x - BA[i][j])), zero = C.flat().every((x) => x === 0);
      return { prompt: `Two matrices are given by $A = ${pm(A)}$ and $B = ${pm(B)}$. Find the commutator $[A, B]$, and state whether the matrices commute.`, steps: [
        `The first product is $AB = ${pm(AB)}$.`, `The second product is $BA = ${pm(BA)}$.`,
        `Hence $[A, B] = AB - BA = ${pm(C)}$.`,
        `Answer: $[A, B] = ${zero ? "0" : pm(C)}$: ${zero ? "they commute (and share a set of eigenvectors)" : "they do not commute"}`] };
    } },
    qtwostate: { lesson: "qm-05", name: "Two-state system: energies and oscillation", make() {
      const E0 = R(1, 6), A = R(1, 3), [k, d, sv, P] = pick([[1, 6, "\\tfrac{1}{2}", "\\tfrac{1}{4}"], [1, 4, "\\tfrac{1}{\\sqrt2}", "\\tfrac{1}{2}"], [1, 3, "\\tfrac{\\sqrt3}{2}", "\\tfrac{3}{4}"], [1, 2, "1", "1"], [2, 3, "\\tfrac{\\sqrt3}{2}", "\\tfrac{3}{4}"], [3, 4, "\\tfrac{1}{\\sqrt2}", "\\tfrac{1}{2}"], [5, 6, "\\tfrac{1}{2}", "\\tfrac{1}{4}"]]);
      const t = fr(k, d * A), th = fr(k, d);
      return { prompt: `Work in units with $\\hbar = 1$. A two-state system has the Hamiltonian $H = ${pm([[E0, -A], [-A, E0]])}$. Find its energies. The system starts in $|1\\rangle = (1, 0)$; find the probability of finding it in $|2\\rangle$ at $t = ${piFr(t)}$, and find the first time at which this probability equals 1.`, steps: [
        `The characteristic equation is $(${E0} - E)^2 = ${A}^2$, so $E = ${E0} \\mp ${A}$, that is, $${E0 - A}$ and $${E0 + A}$, with states $\\tfrac{1}{\\sqrt2}(1, \\pm1)$.`,
        `Since $|1\\rangle = \\tfrac{1}{\\sqrt2}\\left(|{+}\\rangle + |{-}\\rangle\\right)$, the probability is $P_2(t) = \\sin^2(At) = \\sin^2(${A === 1 ? "" : A}t)$.`,
        `At $t = ${piFr(t)}$, ${A === 1 ? "" : `$${A}t = ${piFr(th)}$ and `}$\\sin = ${sv}$, so $P_2 = ${P}$.`,
        A === 1 ? `The probability first equals 1 when $t = \\dfrac\\pi2$.` : `The probability first equals 1 when $${A}t = \\dfrac\\pi2$, that is, at $t = ${piFr(fr(1, 2 * A))}$.`,
        `Answer: $E = ${E0 - A}, ${E0 + A}$; $\\ P_2 = ${P}$; $\\ $first full swap at $t = ${piFr(fr(1, 2 * A))}$`] };
    } },
  });

  // ---- Module 4 · lesson 06: angular momentum & spin ----
  const pn = (x) => (x < 0 ? `(${x})` : `${x}`);
  const cf = (f, sym) => (f[0] === 0 ? "0" : f[1] === 1 && Math.abs(f[0]) === 1 ? `${f[0] < 0 ? "-" : ""}${sym}` : `${frS(f)}${sym}`); // (3/2, "\\hbar") → "\tfrac{3}{2}\hbar"
  const sqH = (n) => (n === 1 ? "\\hbar" : isSq(n) ? `${Math.sqrt(n)}\\hbar` : `${sqrtF(n)}\\,\\hbar`); // √n ħ
  const hf = (t) => (t % 2 === 0 ? `${t / 2}` : `\\tfrac{${t}}{2}`); // twice-value → j
  const cx = (p, q) => { // p + qi
    const im = q === 0 ? "" : `${Math.abs(q) === 1 ? "" : Math.abs(q)}i`;
    if (p === 0) return q === 0 ? "0" : `${q < 0 ? "-" : ""}${im}`;
    return q === 0 ? `${p}` : `${p} ${q < 0 ? "-" : "+"} ${im}`; };
  Object.assign(GEN, {
    qlpm: { lesson: "qm-06", name: "Ladder operators L± on |l m⟩", make() {
      const l = R(1, 4), up = Math.random() < 0.5, d = up ? 1 : -1, ll = l * (l + 1);
      const end = Math.random() < 0.15, m = end ? d * l : up ? R(-l, l - 1) : R(-l + 1, l);
      const m2 = m + d, prod = m * m2, val = ll - prod, op = `L_${up ? "+" : "-"}`;
      const steps = [`The first factor is $l(l + 1) = ${l}\\cdot${l + 1} = ${ll}$.`,
        `The second is $m(m ${up ? "+" : "-"} 1) = ${pn(m)}\\cdot${pn(m2)} = ${prod}$.`,
        `Their difference is $${ll} ${prod < 0 ? `+ ${-prod}` : `- ${prod}`} = ${val}$.`];
      if (end) steps.push(`The result is zero, because $m = ${m}$ is the ${up ? "top" : "bottom"} of the ladder: there is no state with $m = ${m2}$ for $l = ${l}$.`, `Answer: $${op}|${l}, ${m}\\rangle = 0$`);
      else steps.push(isSq(val) ? `Since $${val} = ${Math.sqrt(val)}^2$, the coefficient is $${sqH(val)}$.` : `The coefficient is $\\hbar\\sqrt{${val}}${sqrtS(val)[0] > 1 ? ` = ${sqH(val)}` : ""}$.`, `Answer: $${op}|${l}, ${m}\\rangle = ${sqH(val)}\\,|${l}, ${m2}\\rangle$`);
      return { prompt: `Using the standard ladder-operator formula, evaluate $${op}|${l}, ${m}\\rangle$, where the states are labelled $|l, m\\rangle$.`, steps };
    } },
    qlmix: { lesson: "qm-06", name: "⟨Lz⟩ and ⟨L²⟩ in a superposition of Y_l^m", make() {
      let l1, m1, l2, m2; do { l1 = R(0, 3); m1 = R(-l1, l1); l2 = R(0, 3); m2 = R(-l2, l2); } while (l1 === l2 && m1 === m2);
      const w1 = R(1, 4), w2 = R(1, 4), N = w1 + w2, neg = Math.random() < 0.3;
      const Lz = fr(w1 * m1 + w2 * m2, N), L2 = fr(w1 * l1 * (l1 + 1) + w2 * l2 * (l2 + 1), N);
      const eL = l1 === l2, eM = m1 === m2;
      const which = eL && eM ? "both" : eL ? "$L^2$ only" : eM ? "$L_z$ only" : "neither";
      return { prompt: `A particle is in the state $\\psi \\propto ${rootS(w1)}Y_{${l1}}^{${m1}} ${neg ? "-" : "+"} ${rootS(w2)}Y_{${l2}}^{${m2}}$. Find $\\langle L_z\\rangle$ and $\\langle L^2\\rangle$, and state whether $\\psi$ is an eigenstate of $L^2$ and whether it is an eigenstate of $L_z$.`, steps: [
        `The weights $|c|^2$ are $${w1}$ and $${w2}$, with total $${N}$, so the probabilities are $${frS(fr(w1, N))}$ and $${frS(fr(w2, N))}$${neg ? " (the minus sign does not change them)" : ""}.`,
        `The first average is $\\langle L_z\\rangle = \\dfrac{${w1}\\cdot${pn(m1)} + ${w2}\\cdot${pn(m2)}}{${N}}\\hbar = ${cf(Lz, "\\hbar")}$.`,
        `The second is $\\langle L^2\\rangle = \\dfrac{${w1}\\cdot${l1 * (l1 + 1)} + ${w2}\\cdot${l2 * (l2 + 1)}}{${N}}\\hbar^2 = ${cf(L2, "\\hbar^2")}$.`,
        `The values of $l$ are ${eL ? `both ${l1}` : `${l1} and ${l2} (mixed)`}, and the values of $m$ are ${eM ? `both ${m1}` : `${m1} and ${m2} (mixed)`}.`,
        `Answer: $\\langle L_z\\rangle = ${cf(Lz, "\\hbar")}$, $\\ \\langle L^2\\rangle = ${cf(L2, "\\hbar^2")}$; eigenstate of ${which}`] };
    } },
    qlx2: { lesson: "qm-06", name: "⟨Lx²⟩ and ΔLx in |l m⟩", make() {
      const l = R(1, 4), m = R(-l, l), ll = l * (l + 1), c = pick(["x", "y"]), v = fr(ll - m * m, 2);
      const dl = v[1] === 1 ? sqH(v[0]) : `\\sqrt{\\tfrac{${v[0]}}{2}}\\,\\hbar`;
      return { prompt: `For a particle in the angular momentum eigenstate $|l, m\\rangle = |${l}, ${m}\\rangle$, find $\\langle L_${c}\\rangle$, $\\langle L_${c}^2\\rangle$ and the uncertainty $\\Delta L_${c}$.`, steps: [
        `The operator $L_${c}$ is built from $L_\\pm$, which change $m$, so $\\langle L_${c}\\rangle = 0$.`,
        `By symmetry, $\\langle L_x^2\\rangle = \\langle L_y^2\\rangle = \\tfrac12\\left(l(l + 1) - m^2\\right)\\hbar^2$.`,
        `Substituting gives $\\tfrac12\\left(${ll} - ${m * m}\\right)\\hbar^2 = \\tfrac12\\cdot${ll - m * m}\\,\\hbar^2 = ${cf(v, "\\hbar^2")}$.`,
        `Hence $\\Delta L_${c} = \\sqrt{\\langle L_${c}^2\\rangle - 0} = ${dl} \\approx ${Math.sqrt(v[0] / v[1]).toFixed(2)}\\hbar$.`,
        `Answer: $\\langle L_${c}\\rangle = 0$, $\\ \\langle L_${c}^2\\rangle = ${cf(v, "\\hbar^2")}$, $\\ \\Delta L_${c} = ${dl}$`] };
    } },
    qspinor: { lesson: "qm-06", name: "Spinor: probabilities, ⟨Sz⟩ and ⟨Sx⟩", make() {
      let p, q, r, s; do { p = R(-3, 3); q = R(-3, 3); r = R(-3, 3); s = R(-3, 3); } while ((p === 0 && q === 0) || (r === 0 && s === 0) || (p < 0 && q <= 0));
      const u = p * p + q * q, dn = r * r + s * s, N = u + dn, re = p * r + q * s;
      const Sz = fr(u - dn, 2 * N), Sx = fr(re, N);
      return { prompt: `A spin-½ particle is in the state $\\chi \\propto \\begin{pmatrix} ${cx(p, q)} \\\\ ${cx(r, s)} \\end{pmatrix}$. Find the probabilities $P(S_z = +\\tfrac\\hbar2)$ and $P(S_z = -\\tfrac\\hbar2)$, and the expectation values $\\langle S_z\\rangle$ and $\\langle S_x\\rangle$.`, steps: [
        `The squared moduli are $|a|^2 = ${p * p} + ${q * q} = ${u}$ and $|b|^2 = ${r * r} + ${s * s} = ${dn}$, with total $${N}$.`,
        `The probabilities are $P(+) = ${frS(fr(u, N))}$ and $P(-) = ${frS(fr(dn, N))}$.`,
        `The first average is $\\langle S_z\\rangle = \\tfrac\\hbar2\\cdot\\dfrac{${u} - ${dn}}{${N}} = ${cf(Sz, "\\hbar")}$.`,
        `For the second, $\\langle S_x\\rangle = \\tfrac\\hbar2\\cdot\\dfrac{2\\,\\text{Re}(a^*b)}{${N}}$, with $\\text{Re}(a^*b) = ${pn(p)}\\cdot${pn(r)} + ${pn(q)}\\cdot${pn(s)} = ${re}$.`,
        `Hence $\\langle S_x\\rangle = \\dfrac{${re}}{${N}}\\hbar = ${cf(Sx, "\\hbar")}$.`,
        `Answer: $P(+) = ${frS(fr(u, N))}$, $\\ P(-) = ${frS(fr(dn, N))}$, $\\ \\langle S_z\\rangle = ${cf(Sz, "\\hbar")}$, $\\ \\langle S_x\\rangle = ${cf(Sx, "\\hbar")}$`] };
    } },
    qaddj: { lesson: "qm-06", name: "Adding angular momenta: allowed j", make() {
      const J1 = R(1, 6), J2 = R(1, Math.min(J1, 4)), lo = Math.abs(J1 - J2), hi = J1 + J2, js = [];
      for (let t = lo; t <= hi; t += 2) js.push(t);
      const list = js.map(hf).join(", "), cnt = (J1 + 1) * (J2 + 1);
      return { prompt: `Two angular momenta with $j_1 = ${hf(J1)}$ and $j_2 = ${hf(J2)}$ are added. Find the allowed values of the total angular momentum quantum number $j$, and check that the number of states is preserved.`, steps: [
        `The smallest value is $|j_1 - j_2| = ${hf(lo)}$ and the largest is $j_1 + j_2 = ${hf(hi)}$, in steps of 1.`,
        `Hence $j = ${list}$.`,
        `The number of states before coupling is $(2j_1 + 1)(2j_2 + 1) = ${J1 + 1}\\cdot${J2 + 1} = ${cnt}$.`,
        `The number after coupling is $\\sum(2j + 1) = ${js.map((t) => t + 1).join(" + ")} = ${js.reduce((a, t) => a + t + 1, 0)}$, in agreement.`,
        `Answer: $j = ${list}$`] };
    } },
    qlsplit: { lesson: "qm-06", name: "Spin-orbit: L·S shifts and splitting", make() {
      const l = R(1, 4), ll = l * (l + 1), A = (2 * l + 1) * (2 * l + 3), B = (2 * l - 1) * (2 * l + 1), L4 = 4 * ll;
      const up = fr(l, 2), dn = fr(-(l + 1), 2), sp = fr(2 * l + 1, 2), name = "spdfg"[l];
      return { prompt: `${name === "f" ? "An" : "A"} ${name} electron ($l = ${l}$, $s = \\tfrac12$) is subject to the spin-orbit interaction $H = a\\,\\vec L\\cdot\\vec S$. Find the energy shifts of the levels $j = l + \\tfrac12$ and $j = l - \\tfrac12$, and the splitting between them.`, steps: [
        `The product is $\\vec L\\cdot\\vec S = \\tfrac12\\left[j(j + 1) - l(l + 1) - s(s + 1)\\right]\\hbar^2$, with $l(l + 1) = ${ll}$ and $s(s + 1) = \\tfrac{3}{4}$.`,
        `For $j = ${hf(2 * l + 1)}$, $j(j + 1) = \\tfrac{${A}}{4}$, so the bracket gives $\\tfrac12\\cdot\\dfrac{${A} - ${L4} - 3}{4} = \\tfrac12\\cdot\\dfrac{${A - L4 - 3}}{4} = ${frS(up)}$.`,
        `For $j = ${hf(2 * l - 1)}$, $j(j + 1) = \\tfrac{${B}}{4}$, so the bracket gives $\\tfrac12\\cdot\\dfrac{${B} - ${L4} - 3}{4} = \\tfrac12\\cdot\\dfrac{${B - L4 - 3}}{4} = ${frS(dn)}$.`,
        `The splitting is $${frS(up)} - \\left(${frS(dn)}\\right) = ${frS(sp)}$. As a check, $l + \\tfrac12 = ${frS(sp)}$, in agreement.`,
        `Answer: $E_{${2 * l + 1}/2} = ${cf(up, "a\\hbar^2")}$, $\\ E_{${2 * l - 1}/2} = ${cf(dn, "a\\hbar^2")}$, $\\ \\Delta E = ${cf(sp, "a\\hbar^2")}$`] };
    } },
  });

  // ---- Module 0 · lesson 01: friction & inclined planes (g = 10) ----
  const r2 = (x) => Math.round(x * 100) / 100;
  const eqv = (x) => (Math.abs(r2(x) - x) < 1e-9 ? `= ${r2(x)}` : `\\approx ${r2(x)}`); // "= 2.5" or "≈ 1.67"
  const ANG = { 37: [0.6, 0.8], 53: [0.8, 0.6] };
  const anN = (n) => ([8, 11, 18].includes(n) ? "An" : "A");
  const MU = [0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75];
  Object.assign(GEN, {
    hfloor: { lesson: "hs-01", name: "Box pushed on a rough floor: static or sliding?", make() {
      const m = R(2, 10), k = R(1, MU.length - 2), ms = MU[k + 1], mk = MU[R(0, k)], N = 10 * m, fmax = r2(ms * N);
      let F; do F = R(Math.ceil(0.5 * fmax), Math.ceil(1.8 * fmax)); while (F === fmax);
      const steps = [`The normal force is $N = mg = ${m}\\cdot10 = ${N}$ N.`, `The largest possible static friction is $f_{s,\\max} = \\mu_sN = ${ms}\\cdot${N} = ${fmax}$ N.`];
      if (F < fmax) steps.push(`Since $${F} \\lt ${fmax}$, the box does not slide, and static friction exactly balances the push: $f = ${F}$ N.`, `Answer: the box stays at rest, $f = ${F}$ N, $a = 0$`);
      else { const fk = r2(mk * N), a = (F - fk) / m;
        steps.push(`Since $${F} \\gt ${fmax}$, the box slides, so the friction is kinetic: $f_k = ${mk}\\cdot${N} = ${fk}$ N.`,
          `The acceleration is $a = \\dfrac{${F} - ${fk}}{${m}} ${eqv(a)}\\ \\text{m/s}^2$.`, `Answer: the box slides, $f = ${fk}$ N, $a ${eqv(a)}\\ \\text{m/s}^2$`); }
      return { prompt: `${anN(m)} ${m} kg box rests on a level floor. The coefficients of static and kinetic friction between the box and the floor are $\\mu_s = ${ms}$ and $\\mu_k = ${mk}$. The box is pushed horizontally with a force of ${F} N. Determine whether the box moves, and find the friction force acting on it and its acceleration. (Take $g = 10\\ \\text{m/s}^2$.)`, steps };
    } },
    hstop: { lesson: "hs-01", name: "Sliding to a stop", make() {
      const v = pick([4, 5, 6, 8, 10, 12, 15, 20, 24, 30]), mu = pick(MU.slice(1)), a = r2(10 * mu), t = v / a, d = (v * v) / (2 * a);
      return { prompt: `A block slides along a level floor with an initial speed of ${v} m/s. The coefficient of kinetic friction between the block and the floor is $\\mu_k = ${mu}$. Find the time the block takes to come to rest and the distance it travels in that time. (Take $g = 10\\ \\text{m/s}^2$.)`, steps: [
        `Friction is the only horizontal force, so $\\mu_kmg = ma$ and the deceleration is $a = \\mu_kg = ${mu}\\cdot10 = ${a}\\ \\text{m/s}^2$. The mass cancels.`,
        `The stopping time is $t = \\dfrac{v}{a} = \\dfrac{${v}}{${a}} ${eqv(t)}$ s.`,
        `The stopping distance is $d = \\dfrac{v^2}{2a} = \\dfrac{${v * v}}{${r2(2 * a)}} ${eqv(d)}$ m.`,
        `Answer: $t ${eqv(t)}$ s, $\\ d ${eqv(d)}$ m`] };
    } },
    hincl: { lesson: "hs-01", name: "Released on a rough incline", make() {
      const th = pick([37, 53]), [s, c] = ANG[th], mu = pick(MU), m = R(1, 10), L = pick([2, 4, 5, 8, 9, 10, 16, 18, 20]);
      const mc = r2(mu * c), steps = [`Here $\\sin${th}° = ${s}$ and $\\mu\\cos${th}° = ${mu}\\cdot${c} = ${mc}$.`];
      if (s <= mc) steps.push(`The component of the weight down the slope ($\\propto ${s}$) does not exceed the friction limit ($\\propto ${mc}$), because $\\tan${th}° = ${r2(s / c)} \\le ${mu}$. The block stays at rest.`,
        `The friction therefore balances $mg\\sin\\theta = ${m}\\cdot10\\cdot${s} = ${r2(10 * m * s)}$ N.`, `Answer: the block stays at rest; friction $= ${r2(10 * m * s)}$ N`);
      else { const a = r2(10 * (s - mc)), t = Math.sqrt((2 * L) / a), v = Math.sqrt(2 * a * L);
        steps.push(`Since $\\tan${th}° = ${r2(s / c)} \\gt ${mu}$, the block slides.`, `The acceleration is $a = g(\\sin\\theta - \\mu\\cos\\theta) = 10(${s} - ${mc}) = ${a}\\ \\text{m/s}^2$.`,
          `The time to reach the bottom is $t = \\sqrt{\\dfrac{2L}{a}} = \\sqrt{\\dfrac{${2 * L}}{${a}}} ${eqv(t)}$ s, and the final speed is $v = \\sqrt{2aL} = \\sqrt{${r2(2 * a * L)}} ${eqv(v)}$ m/s.`,
          `Answer: $a = ${a}\\ \\text{m/s}^2$, $t ${eqv(t)}$ s, $v ${eqv(v)}$ m/s`); }
      return { prompt: `${anN(m)} ${m} kg block is released from rest at the top of a ${L} m long incline at $${th}°$ to the horizontal. The coefficients of static and kinetic friction are $\\mu_s = \\mu_k = ${mu}$. Determine whether the block slides. If it does, find its acceleration, the time it takes to reach the bottom and its speed there; if it does not, find the friction force acting on it. (Take $g = 10\\ \\text{m/s}^2$ and $\\sin37° = \\cos53° = 0.6$.)`, steps };
    } },
    hpush: { lesson: "hs-01", name: "Pushing up an incline, or holding a block", make() {
      const th = pick([37, 53]), [s, c] = ANG[th], mu = pick(MU), m = R(2, 20), W = 10 * m, mc = r2(mu * c);
      const up = r2(W * (s + mc)), hold = r2(W * (s - mc));
      return { prompt: `${anN(m)} ${m} kg crate sits on a $${th}°$ ramp with $\\mu = ${mu}$. Find the force, applied along the ramp, needed to push the crate up at constant speed, and the smallest force along the ramp that prevents it from sliding down. (Take $g = 10\\ \\text{m/s}^2$ and $\\sin37° = \\cos53° = 0.6$.)`, steps: [
        `Here $mg = ${W}$ N, $\\sin${th}° = ${s}$ and $\\mu\\cos${th}° = ${mu}\\cdot${c} = ${mc}$.`,
        `When the crate moves up at constant speed, friction acts down the slope, so $F = ${W}(${s} + ${mc}) = ${up}$ N.`,
        hold > 0 ? `When the crate is only just held, friction acts up the slope, so $F = ${W}(${s} - ${mc}) = ${hold}$ N.` : `For holding, $${s} - ${mc} \\le 0$, that is, $\\tan${th}° \\le \\mu$, so friction alone keeps the crate at rest and no force is needed.`,
        `Answer: push up with ${up} N; smallest hold ${hold > 0 ? `${hold} N` : "0 N (the crate rests by itself)"}`] };
    } },
    hpulley: { lesson: "hs-01", name: "Block on a rough table pulled by a hanging mass", make() {
      const m1 = R(1, 8), m2 = R(1, 8), mu = pick(MU), f = r2(10 * mu * m1), D = 10 * m2;
      const steps = [`The driving force is $m_2g = ${D}$ N, and the friction limit on the block is $\\mu m_1g = ${mu}\\cdot${10 * m1} = ${f}$ N.`];
      if (D <= f) steps.push(`Since $${D} \\le ${f}$, friction can hold the system, so nothing moves and the tension is $T = m_2g = ${D}$ N.`, `Answer: no motion, $a = 0$, $T = ${D}$ N`);
      else { const a = (D - f) / (m1 + m2), T = m2 * (10 - a);
        steps.push(`The acceleration is $a = \\dfrac{${D} - ${f}}{${m1} + ${m2}} = \\dfrac{${r2(D - f)}}{${m1 + m2}} ${eqv(a)}\\ \\text{m/s}^2$.`,
          `The tension follows from the hanging mass: $T = m_2(g - a) = ${m2}(10 - ${r2(a)}) ${eqv(T)}$ N.`,
          `As a check on the block, $T - f ${eqv(T - f)}$ N and $m_1a ${eqv(m1 * a)}$ N ✓`,
          `Answer: $a ${eqv(a)}\\ \\text{m/s}^2$, $T ${eqv(T)}$ N`); }
      return { prompt: `${anN(m1)} ${m1} kg block on a table ($\\mu_s = \\mu_k = ${mu}$) is connected by a light string, passing over a smooth pulley at the edge of the table, to a hanging ${m2} kg mass. Find the acceleration of the system and the tension in the string. (Take $g = 10\\ \\text{m/s}^2$.)`, steps };
    } },
  });

  // ---- Module 0 · lesson 02: torque, equilibrium & net acceleration (g = 10) ----
  const SIN = { 30: 0.5, 37: 0.6, 53: 0.8, 90: 1 }, TAN = { 37: 0.75, 45: 1, 53: 4 / 3 }, TANS = { 37: "\\tfrac{3}{4}", 45: "1", 53: "\\tfrac{4}{3}" };
  Object.assign(GEN, {
    htorque: { lesson: "hs-02", name: "Torque of a force", make() {
      const r = pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5]), F = pick([10, 12, 15, 20, 25, 30, 40, 50, 60, 80]), th = pick([30, 37, 53, 90]);
      const tau = r * F * SIN[th], arm = r * SIN[th];
      return { prompt: `A ${F} N force acts ${r} m from a pivot, at $${th}°$ to the line joining the pivot to its point of application. Find the torque of the force about the pivot and its lever arm.`, steps: [
        `The torque is $\\tau = rF\\sin\\theta = ${r}\\cdot${F}\\cdot\\sin${th}°$, where $\\sin${th}° = ${SIN[th]}$.`,
        `This gives $\\tau ${eqv(tau)}$ N·m.`,
        `The lever arm is $r\\sin\\theta = ${r}\\cdot${SIN[th]} ${eqv(arm)}$ m. As a check, $F\\times$ arm $= ${F}\\cdot${r2(arm)} ${eqv(F * r2(arm))}$ N·m ✓`,
        `Answer: $\\tau ${eqv(tau)}$ N·m, lever arm $${eqv(arm).replace(/^= /, "")}$ m`] };
    } },
    hbeam: { lesson: "hs-02", name: "Beam on two supports: the reactions", make() {
      const L = R(3, 10), W = 10 * R(5, 40), P = 50 * R(1, 16), x = R(1, L - 1);
      const RB = (W * L / 2 + P * x) / L, RA = W + P - RB, mom = W * L / 2 + P * x;
      return { prompt: `A uniform ${L} m beam weighing ${W} N rests on supports at its two ends, A and B. A ${P} N load sits ${x} m from A. Find the reactions $R_A$ and $R_B$ at the supports.`, steps: [
        `Taking torques about A, so that $R_A$ drops out: $R_B\\cdot${L} = ${W}\\cdot${L / 2} + ${P}\\cdot${x} = ${mom}$.`,
        `Hence $R_B = \\dfrac{${mom}}{${L}} ${eqv(RB)}$ N.`,
        `Balancing the vertical forces, $R_A = ${W} + ${P} - R_B ${eqv(RA)}$ N.`,
        `As a check, taking torques about B gives $R_A\\cdot${L} ${eqv(RA * L)}$, which matches $${W}\\cdot${L / 2} + ${P}\\cdot${L - x} = ${W * L / 2 + P * (L - x)}$ ✓`,
        `Answer: $R_A ${eqv(RA)}$ N, $\\ R_B ${eqv(RB)}$ N`] };
    } },
    hladder: { lesson: "hs-02", name: "Ladder against a smooth wall", make() {
      const W = 50 * R(2, 12), th = pick([37, 45, 53]), t = TAN[th], f = W / (2 * t), mu = 1 / (2 * t);
      return { prompt: `A uniform ladder weighing ${W} N leans at $${th}°$ to the floor against a smooth wall. Find the friction force at the foot of the ladder, the normal force exerted by the wall, and the least coefficient of friction that prevents slipping. (Take $\\tan${th}° = ${TANS[th]}$.)`, steps: [
        `The floor supports the whole weight, so $N = W = ${W}$ N. The smooth wall pushes only horizontally, so the friction must balance it: $f = N_w$.`,
        `Taking torques about the foot, $N_wL\\sin\\theta = W\\tfrac L2\\cos\\theta$, so $N_w = \\dfrac{W}{2\\tan\\theta}$.`,
        `Hence $N_w = f = \\dfrac{${W}}{2\\cdot${TANS[th]}} ${eqv(f)}$ N.`,
        `The least coefficient of friction is $\\mu_{\\min} = \\dfrac fN = \\dfrac{1}{2\\tan\\theta} ${eqv(mu)}$.`,
        `Answer: $f = N_w ${eqv(f)}$ N, $\\ \\mu_{\\min} ${eqv(mu)}$`] };
    } },
    hatwood: { lesson: "hs-02", name: "Atwood machine (light or heavy pulley)", make() {
      let m1, m2; do { m1 = R(2, 10); m2 = R(1, 9); } while (m2 >= m1);
      const kind = pick(["light", "disc", "ring"]), M = kind === "light" ? 0 : 2 * R(1, 3), k = kind === "disc" ? M / 2 : kind === "ring" ? M : 0;
      const a = ((m1 - m2) * 10) / (m1 + m2 + k), T1 = m1 * (10 - a), T2 = m2 * (10 + a);
      const pul = kind === "light" ? "a light pulley" : `a uniform ${kind} pulley of mass ${M} kg`;
      const steps = [kind === "light" ? "The pulley is light, so there is nothing extra to set spinning: $I/R^2 = 0$." : `The pulley adds an effective mass $I/R^2 = ${kind === "disc" ? `\\tfrac12\\cdot${M}` : `${M}`} = ${k}$ kg, which must also be set in motion.`,
        `The acceleration is $a = \\dfrac{(${m1} - ${m2})\\cdot10}{${m1} + ${m2}${k ? ` + ${k}` : ""}} = \\dfrac{${(m1 - m2) * 10}}{${m1 + m2 + k}} ${eqv(a)}\\ \\text{m/s}^2$.`,
        `On the heavier side, $T_1 = ${m1}(10 - ${r2(a)}) ${eqv(T1)}$ N; on the lighter side, $T_2 = ${m2}(10 + ${r2(a)}) ${eqv(T2)}$ N.`,
        k ? `As a check on the pulley, $T_1 - T_2 ${eqv(T1 - T2)}$ N, which equals $\\tfrac{I}{R^2}a ${eqv(k * a)}$ N ✓` : `For a light pulley the two tensions are equal, $T_1 = T_2$ ✓`,
        `Answer: $a ${eqv(a)}\\ \\text{m/s}^2$, $\\ T_1 ${eqv(T1)}$ N, $\\ T_2 ${eqv(T2)}$ N`];
      return { prompt: `Masses ${m1} kg and ${m2} kg hang over ${pul}, connected by a light string that does not slip on the pulley. Find the acceleration of the masses and the tension in the string on each side of the pulley. (Take $g = 10\\ \\text{m/s}^2$.)`, steps };
    } },
  });

  // ---- Module 8 · lesson 01: crystal structure ----
  const sqS = (N) => { let s = 1; for (let k = 2; k * k <= N; k++) if (N % (k * k) === 0) s = k; return [s, N / (s * s)]; }; // N = s²·t
  const rt = (t) => (t === 1 ? "" : `\\sqrt{${t}}`);
  const mi = (v) => v.map((x) => (x < 0 ? `\\bar{${-x}}` : `${x}`)).join(v.some((x) => Math.abs(x) > 9) ? "," : ""); // commas once an index has 2 digits
  const LAT = { SC: { n: 1, z: 6 }, BCC: { n: 2, z: 8 }, FCC: { n: 4, z: 12 } };
  Object.assign(GEN, {
    cubicgeo: { lesson: "cmp-01", name: "Cubic lattices: neighbours & atoms", make() {
      const L = pick(["SC", "BCC", "FCC"]), k = R(1, 4);
      const ask = "Find the number of atoms per conventional cube, the number of nearest neighbours and their distance, and the radius of the atoms modelled as touching spheres.";
      if (L === "SC") {
        const a = 2 * k;
        return { prompt: `A simple cubic crystal has a lattice constant $a = ${a}$ Å. ${ask}`, steps: [
          `The cube contains $8\\cdot\\tfrac18 = 1$ atom.`, `The neighbours lie along the edges: there are 6, at distance $a = ${a}$ Å.`, `The radius is $r = \\tfrac a2 = ${k}$ Å.`, `Answer: 1 atom, 6 neighbours at ${a} Å, $r = ${k}$ Å`] };
      }
      if (L === "BCC") {
        const m = 2 * k, d = 3 * k, r2 = 3 * k;
        return { prompt: `A BCC crystal has a lattice constant $a = ${m}\\sqrt3$ Å. ${ask}`, steps: [
          `The cube contains $8\\cdot\\tfrac18 + 1 = 2$ atoms.`, `The neighbours lie along the body diagonal: there are 8, at distance $\\tfrac{\\sqrt3}{2}a = \\tfrac{\\sqrt3}{2}\\cdot${m}\\sqrt3 = \\tfrac{${3 * m}}{2} = ${d}$ Å.`,
          `The radius is $r = \\tfrac{${d}}{2} = ${r2 / 2}$ Å.`, `Answer: 2 atoms, 8 neighbours at ${d} Å, $r = ${r2 / 2}$ Å`] };
      }
      const d = 2 * k;
      return { prompt: `An FCC crystal has a lattice constant $a = ${d}\\sqrt2$ Å. ${ask}`, steps: [
        `The cube contains $8\\cdot\\tfrac18 + 6\\cdot\\tfrac12 = 4$ atoms.`, `The neighbours lie along the face diagonals: there are 12, at distance $\\tfrac{a}{\\sqrt2} = \\tfrac{${d}\\sqrt2}{\\sqrt2} = ${d}$ Å.`,
        `The radius is $r = \\tfrac{${d}}{2} = ${k}$ Å.`, `Answer: 4 atoms, 12 neighbours at ${d} Å, $r = ${k}$ Å`] };
    } },
    density: { lesson: "cmp-01", name: "Density from the lattice constant", make() {
      const L = pick(["SC", "BCC", "FCC"]), n = LAT[L].n, a = R(30, 60) / 10, M = R(20, 200);
      const a3 = a ** 3, NA = 0.6022 * a3, rho = ((n * M) / NA).toPrecision(3);
      return { prompt: `${{ SC: "A simple cubic (SC)", BCC: "A BCC", FCC: "An FCC" }[L]} element has a lattice constant $a = ${a.toFixed(1)}$ Å and a molar mass $M = ${M}$ g/mol. Find its density. (Take $N_A = 6.022\\times10^{23}$ mol$^{-1}$.)`, steps: [
        `For ${L}, $n = ${n}$, so $nM = ${n}\\cdot${M} = ${n * M}$ g/mol.`,
        `The cell volume is $a^3 = ${a.toFixed(1)}^3\\times10^{-24} = ${a3.toFixed(2)}\\times10^{-24}$ cm³.`,
        `Then $N_Aa^3 = 6.022\\times10^{23}\\cdot${a3.toFixed(2)}\\times10^{-24} = 0.6022\\cdot${a3.toFixed(2)} = ${NA.toFixed(2)}$ cm³/mol.`,
        `Hence $\\rho = \\dfrac{${n * M}}{${NA.toFixed(2)}} = ${rho}$ g/cm³.`, `Answer: $\\rho \\approx ${rho}$ g/cm³`] };
    } },
    miller: { lesson: "cmp-01", name: "Miller indices from intercepts", make() {
      const opts = [[1, 1], [2, 1], [3, 1], [-1, 1], [-2, 1], [1, 2], [0, 0]]; // [p, q] = p/q; [0,0] = ∞
      let I; do I = [pick(opts), pick(opts), pick(opts)]; while (I.filter((x) => x[0] === 0).length > 1);
      const iS = (x) => (x[0] === 0 ? "\\infty" : x[1] === 1 ? `${x[0]}` : `\\tfrac{${x[0]}}{${x[1]}}`);
      const rec = I.map((x) => (x[0] === 0 ? [0, 1] : [x[1] * Math.sign(x[0]), Math.abs(x[0])])); // reciprocal q/p
      const rS = (x) => (x[0] === 0 ? "0" : x[1] === 1 ? `${x[0]}` : `${x[0] < 0 ? "-" : ""}\\tfrac{${Math.abs(x[0])}}{${x[1]}}`);
      const L = rec.reduce((l, x) => (l * x[1]) / gcd(l, x[1]), 1), hkl = rec.map((x) => (x[0] * L) / x[1]);
      const ax = ["a", "b", "c"], cut = I.map((x, i) => (x[0] === 0 ? `\\infty` : `${x[1] === 1 ? (x[0] === 1 ? "" : x[0] === -1 ? "-" : x[0]) : `\\tfrac{${x[0]}}{${x[1]}}`}${ax[i]}`)).join(",\\ ");
      return { prompt: `A crystal plane cuts the $x$-, $y$- and $z$-axes at $${cut}$. Find its Miller indices.`, steps: [
        `① In units of $a$, $b$ and $c$, the intercepts are $${I.map(iS).join(",\\ ")}$.`, `② The reciprocals are $${rec.map(rS).join(",\\ ")}$.`,
        L === 1 ? `③ These are already whole numbers, giving $(${mi(hkl)})$.` : `③ Multiplying by ${L} gives $${hkl.join(",\\ ")}$, that is, $(${mi(hkl)})$.`, `Answer: $(${mi(hkl)})$`] };
    } },
    dspace: { lesson: "cmp-01", name: "Plane spacing d(hkl), cubic", make() {
      const set = [[1, 1, 0], [1, 1, 1], [2, 0, 0], [2, 1, 0], [2, 1, 1], [2, 2, 0], [2, 2, 1], [3, 1, 1], [2, 2, 2], [3, 2, 1]];
      const hkl = pick(set), a = pick([2, 3, 4, 5, 6, 8, 9, 12]), N = hkl.reduce((s, x) => s + x * x, 0), [s, t] = sqS(N), g = gcd(a, s);
      const num = a / g, den = s / g, d = a / Math.sqrt(N);
      const exact = den === 1 && t === 1 ? `${num}` : `\\dfrac{${num}}{${den === 1 ? "" : den}${rt(t)}}`;
      return { prompt: `A cubic crystal has a lattice constant $a = ${a}$ Å. Find the spacing of the $(${hkl.join("")})$ planes.`, steps: [
        `The sum of squares is $h^2 + k^2 + l^2 = ${hkl.map((x) => `${x}^2`).join(" + ")} = ${N}$.`,
        s > 1 ? `Its square root simplifies to $\\sqrt{${N}} = ${s}${rt(t)}$.` : `Its square root, $\\sqrt{${N}}$, does not simplify.`,
        `Hence $d = \\dfrac{a}{\\sqrt{${N}}} = \\dfrac{${a}}{${s > 1 ? s : ""}${t === 1 && s === 1 ? "1" : rt(t)}} = ${exact}${t === 1 ? "" : ` \\approx ${d.toFixed(2)}`}$ Å.`,
        `Answer: $d_{${hkl.join("")}} = ${exact}${t === 1 ? "" : ` \\approx ${d.toFixed(2)}`}$ Å`] };
    } },
  });

  // ---- Module 8 · lesson 02: diffraction ----
  const LINES = { // first allowed reflections, one representative per N = h² + k² + l²
    SC: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [2, 0, 0], [2, 1, 0], [2, 1, 1]],
    BCC: [[1, 1, 0], [2, 0, 0], [2, 1, 1], [2, 2, 0], [3, 1, 0], [2, 2, 2]],
    FCC: [[1, 1, 1], [2, 0, 0], [2, 2, 0], [3, 1, 1], [2, 2, 2], [4, 0, 0]],
  };
  const NN = (v) => v.reduce((s, x) => s + x * x, 0), deg = (s) => ((Math.asin(s) * 180) / Math.PI).toFixed(1), n4 = (x) => `${+x.toFixed(4)}`;
  const latName = { SC: "simple cubic", BCC: "BCC", FCC: "FCC", DIA: "diamond" }, an = (L) => (L === "FCC" ? "an" : "a");
  Object.assign(GEN, {
    bragg: { lesson: "cmp-02", name: "Bragg angle of a cubic line", make() {
      const L = pick(["SC", "BCC", "FCC"]), hkl = pick(LINES[L].slice(0, 4)), a = pick([3, 3.5, 4, 4.5, 5, 5.5, 6]), lam = pick([1.54, 1.5]);
      const N = NN(hkl), d = a / Math.sqrt(N), s = lam / (2 * d);
      return { prompt: `${L === "FCC" ? "An" : "A"} ${latName[L]} crystal has $a = ${a}$ Å. X-rays of $\\lambda = ${lam}$ Å. Find the Bragg angle $\\theta$ of the $(${hkl.join("")})$ line.`, steps: [
        `$N = ${hkl.map((x) => `${x}^2`).join(" + ")} = ${N}$`, `$d = \\dfrac{a}{\\sqrt{N}} = \\dfrac{${a}}{\\sqrt{${N}}} = ${d.toFixed(3)}$ Å`,
        `$\\sin\\theta = \\dfrac{\\lambda}{2d} = \\dfrac{${lam}}{2\\cdot${d.toFixed(3)}} = ${s.toFixed(3)}$`, `Answer: $\\theta = \\sin^{-1}(${s.toFixed(3)}) \\approx ${deg(s)}^\\circ$`] };
    } },
    allowed: { lesson: "cmp-02", name: "Which X-ray lines appear?", make() {
      if (Math.random() < 0.35) {
        const L = pick(["SC", "BCC", "FCC"]), ls = LINES[L].slice(0, 4), rule = { SC: "every $(hkl)$ is allowed (1 atom per cube, $S = f$)", BCC: "$h + k + l$ must be even", FCC: "$h, k, l$ must be all even or all odd" }[L];
        return { prompt: `List the first four X-ray lines (lowest angle first) of ${an(L)} ${latName[L]} crystal, with $N = h^2 + k^2 + l^2$.`, steps: [
          `Rule: ${rule}`, `Go up in $N$ and keep the allowed ones: ${ls.map((v) => `$(${v.join("")})$, $N = ${NN(v)}$`).join("; ")}`,
          `Answer: ${ls.map((v) => `$(${v.join("")})$`).join(", ")} (ratio ${ls.map(NN).join(" : ")})`] };
      }
      const L = pick(["SC", "BCC", "FCC", "DIA"]), pool = [[1, 0, 0], [1, 1, 0], [1, 1, 1], [2, 0, 0], [2, 1, 0], [2, 1, 1], [2, 2, 0], [3, 1, 0], [3, 1, 1], [2, 2, 2], [4, 0, 0], [3, 3, 1], [4, 2, 0], [4, 2, 2]];
      const v = pick(pool), [h, k, l] = v, sum = h + k + l, ev = v.filter((x) => x % 2 === 0).length, un = ev === 0 || ev === 3, hk = `(${v.join("")})`;
      const q = `Does the $${hk}$ reflection appear for ${an(L)} ${latName[L]} crystal?`;
      if (L === "SC") return { prompt: q, steps: ["Simple cubic: one atom per cube, so $S = f$, never zero", `Answer: yes, $${hk}$ appears`] };
      if (L === "BCC") return { prompt: q, steps: [`BCC: $S = f[1 + (-1)^{h+k+l}]$`, `$h + k + l = ${h} + ${k} + ${l} = ${sum}$, which is ${sum % 2 ? "odd" : "even"}`,
        sum % 2 ? `$S = f(1 - 1) = 0$. Answer: no, $${hk}$ is missing` : `$S = 2f$. Answer: yes, $${hk}$ appears`] };
      const fcc = [`FCC part: $h, k, l = ${h}, ${k}, ${l}$ are ${un ? `all ${ev ? "even" : "odd"} (unmixed)` : "mixed"}`];
      if (L === "FCC") return { prompt: q, steps: [...fcc, un ? `$S = 4f$. Answer: yes, $${hk}$ appears` : `$S = 0$. Answer: no, $${hk}$ is missing`] };
      if (!un) return { prompt: q, steps: ["Diamond = FCC × an extra factor $1 + e^{-i\\pi(h+k+l)/2}$", ...fcc, `So the FCC part is already 0. Answer: no, $${hk}$ is missing`] };
      if (ev === 0) return { prompt: q, steps: ["Diamond = FCC × an extra factor $1 + e^{-i\\pi(h+k+l)/2}$", ...fcc, `All odd: $h + k + l = ${sum}$ is odd, so the extra factor is $1 \\pm i \\ne 0$`, `Answer: yes, $${hk}$ appears`] };
      return { prompt: q, steps: ["Diamond = FCC × an extra factor $1 + e^{-i\\pi(h+k+l)/2}$", ...fcc, `$h + k + l = ${sum}$: extra factor $1 + e^{-i\\pi\\cdot${sum}/2} = 1 + (${(sum / 2) % 2 ? "-1" : "1"}) = ${(sum / 2) % 2 ? 0 : 2}$`,
        (sum / 2) % 2 ? `Answer: no, $${hk}$ is missing ($h + k + l$ is not a multiple of 4)` : `Answer: yes, $${hk}$ appears ($h + k + l$ is a multiple of 4)`] };
    } },
    powder: { lesson: "cmp-02", name: "Powder pattern: BCC or FCC?", make() {
      const L = pick(["BCC", "FCC"]), u = pick([0.01, 0.0125, 0.02, 0.0225, 0.025, 0.03]), lam = 1.5, Ns = LINES[L].slice(0, 4).map(NN), s2 = Ns.map((N) => N * u);
      const r = s2.map((x) => (x / s2[0]).toFixed(2)), a = lam / (2 * Math.sqrt(u));
      return { prompt: `A cubic metal (BCC or FCC) gives its first four lines at $\\sin^2\\theta = ${s2.map(n4).join(",\\ ")}$ with $\\lambda = 1.5$ Å. Which lattice is it, and what is $a$?`, steps: [
        `Divide by the smallest: $${r.join(" : ")}$`,
        L === "BCC" ? "That is $1 : 2 : 3 : 4$, so $N = 2, 4, 6, 8$: <b>BCC</b> ($(110), (200), (211), (220)$)" : "Multiply by 3: $3 : 4 : 8 : 11$, so <b>FCC</b> ($(111), (200), (220), (311)$)",
        `$\\dfrac{\\lambda^2}{4a^2} = \\dfrac{${n4(s2[0])}}{${Ns[0]}} = ${n4(u)}$`,
        `$\\dfrac{\\lambda}{2a} = \\sqrt{${n4(u)}} = ${n4(Math.sqrt(u))}$, so $a = \\dfrac{1.5}{2\\cdot${n4(Math.sqrt(u))}} = ${a.toFixed(2)}$ Å`,
        `Answer: ${L}, $a \\approx ${a.toFixed(2)}$ Å`] };
    } },
  });

  // ---- Module 8 · lesson 03: phonons ----
  const KA = [ // [ka shown, sin(ka/2) shown, its value, ω/ω0 shown]
    ["\\tfrac{\\pi}{3}", "\\sin\\tfrac{\\pi}{6} = \\tfrac12", 0.5, "\\omega_0"],
    ["\\tfrac{\\pi}{2}", "\\sin\\tfrac{\\pi}{4} = \\tfrac{\\sqrt2}{2}", Math.SQRT1_2, "\\sqrt2\\,\\omega_0"],
    ["\\tfrac{2\\pi}{3}", "\\sin\\tfrac{\\pi}{3} = \\tfrac{\\sqrt3}{2}", Math.sqrt(3) / 2, "\\sqrt3\\,\\omega_0"],
    ["\\pi", "\\sin\\tfrac{\\pi}{2} = 1", 1, "2\\omega_0"],
  ];
  Object.assign(GEN, {
    chain: { lesson: "cmp-03", name: "Monatomic chain: ω(k) and sound speed", make() {
      const w0 = R(1, 5), C = w0 * w0;
      if (Math.random() < 0.5) {
        const [ka, sn, sv, wS] = pick(KA), w = 2 * w0 * sv;
        return { prompt: `A monatomic chain has $C/m = ${C}\\times10^{26}$ s⁻². Find $\\omega$ at $ka = ${ka}$.`, steps: [
          `$\\omega_0 = \\sqrt{C/m} = \\sqrt{${C}\\times10^{26}} = ${w0}\\times10^{13}$ s⁻¹`, `$\\omega = 2\\omega_0\\,|\\sin(ka/2)|$, and $${sn}$`,
          ...(sv === 1 ? [] : [`$\\omega = 2\\omega_0\\cdot${sn.split("= ")[1]} = ${wS}$`]), `Answer: $\\omega = ${wS} \\approx ${+(w).toFixed(2)}\\times10^{13}$ s⁻¹`] };
      }
      const a = R(2, 5), u = R(1, 2), v = a * u * 1000; // realistic sound speeds: 2–10 km/s
      return { prompt: `A monatomic chain has spacing $a = ${a}$ Å and $C/m = ${u * u}\\times10^{26}$ s⁻². Find the speed of sound.`, steps: [
        `$\\sqrt{C/m} = ${u}\\times10^{13}$ s⁻¹`, `$v_s = a\\sqrt{C/m} = ${a}\\times10^{-10}\\cdot${u}\\times10^{13} = ${a * u}\\times10^{3}$ m/s`, `Answer: $v_s = ${v}$ m/s`] };
    } },
    phonon: { lesson: "cmp-03", name: "Phonon occupation number", make() {
      const m = R(2, 6), n = m - 1;
      return { prompt: `A phonon mode has $\\hbar\\omega = kT\\ln ${m}$. Find the average number of phonons $\\langle n\\rangle$ in it.`, steps: [
        `$\\langle n\\rangle = \\dfrac{1}{e^{\\hbar\\omega/kT} - 1}$`, `$e^{\\hbar\\omega/kT} = e^{\\ln ${m}} = ${m}$`,
        `Answer: $\\langle n\\rangle = \\dfrac{1}{${m} - 1} = ${n === 1 ? "1" : `\\dfrac{1}{${n}}`}$`] };
    } },
    einstein: { lesson: "cmp-03", name: "Einstein heat capacity", make() {
      const x = pick([1, 2, 3]), ex = { 1: 2.718, 2: 7.389, 3: 20.09 }[x], d = ex - 1, d2 = d * d, top = x * x * ex, r = top / d2;
      const Ts = x === 1 ? "\\theta_E" : `\\theta_E/${x}`, eS = x === 1 ? "e" : `e^{${x}}`, topS = x === 1 ? `${ex}` : `${x * x}\\cdot${ex} = ${top.toFixed(3)}`;
      return { prompt: `In the Einstein model, find $C_V/3Nk$ at $T = ${Ts}$. (Use $${eS} = ${ex}$.)`, steps: [
        `$x = \\theta_E/T = ${x}$`, `$${eS} - 1 = ${d.toFixed(3)}$, $\\ (${d.toFixed(3)})^2 = ${d2.toFixed(3)}$`,
        `$x^2e^x = ${topS}$`, `Answer: $\\dfrac{C_V}{3Nk} = \\dfrac{${top.toFixed(3)}}{${d2.toFixed(3)}} \\approx ${r.toFixed(3)}$`] };
    } },
    debye: { lesson: "cmp-03", name: "Debye T³ law", make() {
      if (Math.random() < 0.5) {
        const T1 = R(2, 5), f = R(2, 3), T2 = T1 * f, C1 = R(1, 5), C2 = C1 * f ** 3;
        return { prompt: `At $T = ${T1}$ K a solid has $C_V = ${C1}$ mJ mol⁻¹ K⁻¹ (with $T \\ll \\theta_D$). Estimate $C_V$ at ${T2} K.`, steps: [
          `$C_V \\propto T^3$, and $\\dfrac{${T2}}{${T1}} = ${f}$`, `Factor: $${f}^3 = ${f ** 3}$`, `Answer: $C_V \\approx ${C1}\\cdot${f ** 3} = ${C2}$ mJ mol⁻¹ K⁻¹`] };
      }
      const th = pick([100, 200, 300, 400, 500]), m = pick([10, 20, 50, 100].filter((q) => th / q === Math.round(th / q))), T = th / m, C = 1944 / m ** 3;
      return { prompt: `A solid has $\\theta_D = ${th}$ K. Estimate its molar heat capacity at $T = ${T}$ K using the Debye $T^3$ law.`, steps: [
        `$C_V \\approx 1944\\left(\\dfrac{T}{\\theta_D}\\right)^3$ J mol⁻¹ K⁻¹`, `$\\dfrac{T}{\\theta_D} = \\dfrac{${T}}{${th}} = \\dfrac{1}{${m}}$, cubed: $\\dfrac{1}{${m ** 3}}$`,
        `Answer: $C_V \\approx \\dfrac{1944}{${m ** 3}} \\approx ${C.toPrecision(3)}$ J mol⁻¹ K⁻¹`] };
    } },
    tpower: { lesson: "cmp-03", name: "Low-T heat capacity: which power of T?", make() {
      const c = pick([[1, 1, "phonons in a 1-D chain"], [2, 1, "phonons in a 2-D sheet"], [3, 1, "phonons in a 3-D crystal"], [3, 2, "spin waves (magnons) in a 3-D ferromagnet"], [2, 2, "spin waves in a 2-D ferromagnet"], [1, 2, "excitations with $\\omega \\propto k^2$ in 1-D"]]);
      const [d, s, what] = c, g = gcd(d, s), ex = s / g === 1 ? `${d / g}` : `${d / g}/${s / g}`;
      return { prompt: `Low temperature: how does the heat capacity of ${what} depend on $T$?`, steps: [
        `Rule: $\\omega \\propto k^s$ in $d$ dimensions gives $C \\propto T^{d/s}$`, `Here $d = ${d}$ and $\\omega \\propto k${s === 1 ? "" : "^2"}$, so $s = ${s}$`, `Answer: $C \\propto ${ex === "1" ? "T" : `T^{${ex}}`}$${ex === "1" ? " (linear in $T$)" : ""}`] };
    } },
  });

  // ---- Module 8 · lesson 04: free electrons ----
  const sci = (x, p = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e;
    if (e >= 0 && e <= 2 && +x.toPrecision(p) < 1000) return `${+x.toPrecision(p)}`; /* plain numbers stay plain */
    const ms = m.toPrecision(p); return ms === (10).toPrecision(p) ? `${(1).toPrecision(p)}\\times10^{${e + 1}}` : `${ms}\\times10^{${e}}`; };
  const powS = (num, den) => { const g = gcd(num, den), a = num / g, b = den / g; return b === 1 ? `${a}` : `${a}/${b}`; };
  Object.assign(GEN, {
    fermik: { lesson: "cmp-04", name: "Fermi sphere radius from the structure", make() {
      const L = pick(["SC", "BCC", "FCC"]), at = LAT[L].n, v = R(1, 3), z = at * v, X = 3 * z;
      const vw = ["", "monovalent", "divalent", "trivalent"][v];
      return { prompt: `A ${vw} metal has ${an(L)} ${latName[L]} structure with cube side $a$. Find its Fermi wavevector $k_F$.`, steps: [
        `${latName[L]}: ${at} atom${at > 1 ? "s" : ""} per cube, ${v} free electron${v > 1 ? "s" : ""} each: $${at}\\cdot${v} = ${z}$ electrons per cube`,
        `$n = \\dfrac{${z}}{a^3}$`, `$k_F = (3\\pi^2n)^{1/3} = \\left(\\dfrac{3\\pi^2\\cdot${z}}{a^3}\\right)^{1/3}$`,
        `Answer: $k_F = \\left(\\dfrac{${X}\\pi^2}{a^3}\\right)^{1/3}$`] };
    } },
    fermiscale: { lesson: "cmp-04", name: "Fermi gas: how things scale with n", make() {
      const r = pick([8, 27, 64, 125]), c = Math.round(Math.cbrt(r)), q = pick(["k_F", "E_F", "P"]);
      const p = { k_F: [1, 3], E_F: [2, 3], P: [5, 3] }[q], val = c ** p[0], name = { k_F: "Fermi wavevector $k_F$", E_F: "Fermi energy $E_F$", P: "degeneracy pressure $P$ (at $T = 0$)" }[q];
      return { prompt: `The electron density of a free-electron gas is multiplied by ${r}. By what factor does the ${name} change?`, steps: [
        `$${q} \\propto n^{${powS(p[0], p[1])}}$`, p[0] === 1 ? `$${r}^{1/3} = ${c}$  (because $${c}^3 = ${c}\\cdot${c}\\cdot${c} = ${r}$)` : `$${r}^{${powS(p[0], p[1])}} = (${r}^{1/3})^{${p[0]}} = ${c}^{${p[0]}} = ${val}$`, `Answer: × ${val}`] };
    } },
    hall: { lesson: "cmp-04", name: "Hall effect", make() {
      let I, B, t, nm, ne, n, VH, den;
      do { // keep the Hall voltage realistic: 1 μV to 5 V
        I = pick([1, 2, 4, 5]); B = pick([0.1, 0.2, 0.5, 1]); t = pick([1, 10, 100]); nm = pick([1, 2, 4, 5]); ne = pick([20, 21, 22]);
        n = nm * 10 ** ne; den = n * 1.6e-19 * t * 1e-6; VH = (I * 1e-3 * B) / den;
      } while (VH > 5 || VH < 1e-6);
      if (Math.random() < 0.5) return { prompt: `A strip of thickness $${t}$ μm has $n = ${sci(n, 1)}$ m⁻³ electrons. It carries $I = ${I}$ mA in a field $B = ${B}$ T. Find the Hall voltage.`, steps: [
        `$V_H = \\dfrac{IB}{nqt}$`, `$nqt = ${sci(n, 1)}\\cdot1.6\\times10^{-19}\\cdot${sci(t * 1e-6, 1)} = ${sci(den)}$`,
        `$IB = ${sci(I * 1e-3, 1)}\\cdot${B} = ${sci(I * 1e-3 * B)}$`, `Answer: $V_H = \\dfrac{${sci(I * 1e-3 * B)}}{${sci(den)}} = ${sci(VH)}$ V`] };
      const S = VH / B; // sensitivity V/T
      return { prompt: `A Hall sensor ($${t}$ μm thick) must give $${sci(S)}$ V per tesla at a current of $${I}$ mA. What carrier density is needed?`, steps: [
        `Sensitivity $\\dfrac{V_H}{B} = \\dfrac{I}{nqt}$, so $n = \\dfrac{I}{qt\\,(V_H/B)}$`, `$qt\\,(V_H/B) = 1.6\\times10^{-19}\\cdot${sci(t * 1e-6, 1)}\\cdot${sci(S)} = ${sci(1.6e-19 * t * 1e-6 * S)}$`,
        `Answer: $n = \\dfrac{${sci(I * 1e-3, 1)}}{${sci(1.6e-19 * t * 1e-6 * S)}} = ${sci(n)}$ m⁻³`] };
    } },
    drude: { lesson: "cmp-04", name: "Drude conductivity and mobility", make() {
      const nm = pick([1, 2, 5, 8]), tm = pick([1, 2, 3, 4]), n = nm * 1e28, tau = tm * 1e-14, e = 1.6e-19, me = 9.11e-31;
      const s = (n * e * e * tau) / me, mu = (e * tau) / me;
      return { prompt: `A metal has $n = ${nm}\\times10^{28}$ m⁻³ and collision time $\\tau = ${tm}\\times10^{-14}$ s. Find $\\sigma$ and the mobility $\\mu$. ($e = 1.6\\times10^{-19}$ C, $m = 9.11\\times10^{-31}$ kg)`, steps: [
        `$\\sigma = \\dfrac{ne^2\\tau}{m} = \\dfrac{${nm}\\times10^{28}\\cdot2.56\\times10^{-38}\\cdot${tm}\\times10^{-14}}{9.11\\times10^{-31}}$`,
        `Top: $${sci(n * e * e * tau)}$. So $\\sigma = ${sci(s)}$ S/m`, `$\\mu = \\dfrac{e\\tau}{m} = \\dfrac{1.6\\times10^{-19}\\cdot${tm}\\times10^{-14}}{9.11\\times10^{-31}} = ${sci(mu)}$ m² V⁻¹ s⁻¹`,
        `Answer: $\\sigma \\approx ${sci(s)}$ S/m, $\\mu \\approx ${sci(mu)}$ m² V⁻¹ s⁻¹`] };
    } },
    dospow: { lesson: "cmp-04", name: "Density of states: which power of E?", make() {
      const [d, s, what] = pick([[1, 2, "free electrons in a 1-D wire"], [2, 2, "free electrons in a 2-D layer"], [3, 2, "free electrons in 3-D"], [3, 1, "photons in 3-D ($E = \\hbar ck$)"], [2, 1, "2-D electrons with $E = u\\hbar k$ (like graphene)"], [1, 1, "particles with $E \\propto k$ in 1-D"]]);
      const num = d - s, pw = powS(Math.abs(num), s).replace(/^/, num < 0 ? "-" : "");
      const ex = num === 0 ? "constant" : pw === "1" ? "\\propto E \\ \\text{(linear)}" : `\\propto E^{${pw}}`;
      return { prompt: `How does the density of states $D(E)$ depend on $E$ for ${what}?`, steps: [
        `Rule: $E \\propto k^s$ in $d$ dimensions gives $D(E) \\propto E^{d/s - 1}$`, `Here $d = ${d}$, $s = ${s}$: $\\ \\dfrac{${d}}{${s}} - 1 = ${num === 0 ? "0" : (num < 0 ? "-" : "") + powS(Math.abs(num), s)}$`,
        `Answer: ${num === 0 ? "$D(E)$ is constant" : `$D(E) ${ex}$`}`] };
    } },
  });

  // ---- Module 3 · lesson 01: electrostatics (k = 9 × 10^9) ----
  // sig(x): 3 significant figures, in scientific notation when very large or small.
  const sig = (x) => {
    if (x === 0) return "0";
    const ax = Math.abs(x);
    if (ax >= 0.01 && ax < 1e4) return `${Number(x.toPrecision(3))}`;
    let e = Math.floor(Math.log10(ax)), m = Number((ax / 10 ** e).toPrecision(3));
    if (m >= 10) { m = Number((m / 10).toPrecision(3)); e += 1; }
    return `${x < 0 ? "-" : ""}${m}\\times10^{${e}}`;
  };
  const sigEq = (x) => (Number(x.toPrecision(3)) === x ? `= ${sig(x)}` : `\\approx ${sig(x)}`);
  Object.assign(GEN, {
    eball: { lesson: "em-01", name: "Field of a uniformly charged ball (Gauss's law)", make() {
      const Q = pick([1, 2, 3, 4, 5, 6, 8, 9]), Rcm = pick([5, 10, 20, 30]), inside = Math.random() < 0.5;
      const rcm = inside ? pick([Rcm / 5, (2 * Rcm) / 5, Rcm / 2, (3 * Rcm) / 5]) : pick([2 * Rcm, 3 * Rcm, (3 * Rcm) / 2]);
      const R = Rcm / 100, r = rcm / 100, kQ = 9e3 * Q;
      const steps = [`$kQ = 9\\times10^9\\cdot${Q}\\times10^{-6} = ${sig(kQ)}\\ \\text{N m}^2/\\text{C}$.`];
      let E;
      if (inside) {
        E = (kQ * r) / R ** 3;
        steps.push(`The point is inside ($r = ${rcm}$ cm $\\lt R = ${Rcm}$ cm). A Gaussian sphere of radius $r$ encloses the fraction $r^3/R^3$ of the charge, so $E = \\dfrac{kQr}{R^3}$.`,
          `$E = \\dfrac{${sig(kQ)}\\cdot${r}}{(${R})^3} = \\dfrac{${sig(kQ * r)}}{${sig(R ** 3)}} ${sigEq(E)}$ N/C.`);
      } else {
        E = kQ / r ** 2;
        steps.push(`The point is outside ($r = ${rcm}$ cm $\\gt R = ${Rcm}$ cm), so the ball acts as a point charge: $E = \\dfrac{kQ}{r^2}$.`,
          `$E = \\dfrac{${sig(kQ)}}{(${r})^2} = \\dfrac{${sig(kQ)}}{${sig(r * r)}} ${sigEq(E)}$ N/C.`);
      }
      steps.push(`Answer: $E ${sigEq(E)}$ N/C, directed radially outwards`);
      return { prompt: `A solid non-conducting ball of radius ${Rcm} cm carries a charge of $${Q}\\ \\mu$C distributed uniformly through its volume. Find the magnitude of the electric field at a distance of ${rcm} cm from its centre. (Take $k = 1/4\\pi\\varepsilon_0 = 9\\times10^9\\ \\text{N m}^2\\,\\text{C}^{-2}$.)`, steps };
    } },
    ezero: { lesson: "em-01", name: "Point where the field of two charges vanishes", make() {
      let a, b; do { a = R(1, 4); b = R(1, 4); } while (a === b);
      const m = pick([1, 2, 3]), c = pick([1, 2, 3, 4, 5]), q1 = a * a * m, q2 = b * b * m, d = (a + b) * c, x = a * c;
      return { prompt: `A point charge of $+${q1}\\ \\mu$C is fixed at $x = 0$ and a point charge of $+${q2}\\ \\mu$C is fixed at $x = ${d}$ cm. Find the position on the line segment between them at which the electric field is zero.`, steps: [
        `Between two like charges the two fields point in opposite directions, so the field can vanish there. Let the point be at $x$ cm from the first charge.`,
        `Equal magnitudes: $\\dfrac{k\\cdot${q1}}{x^2} = \\dfrac{k\\cdot${q2}}{(${d} - x)^2}$.`,
        `Taking square roots: $\\dfrac{${d} - x}{x} = \\sqrt{\\dfrac{${q2}}{${q1}}} = \\dfrac{${b}}{${a}}$, so $${a}(${d} - x) = ${b}x$.`,
        `$${a * d} = ${a + b}x$, so $x = \\dfrac{${a * d}}{${a + b}} = ${x}$ cm. It lies nearer the ${q1 < q2 ? "first" : "second"} charge, the smaller one.`,
        `Answer: $x = ${x}$ cm`] };
    } },
    eassemble: { lesson: "em-01", name: "Energy needed to assemble point charges", make() {
      const acm = pick([10, 20, 30, 50]), a = acm / 100;
      if (Math.random() < 0.5) {
        let q; do { q = [pick([-3, -2, -1, 1, 2, 3]), pick([-3, -2, -1, 1, 2, 3]), pick([1, 2, 3])]; } while (q[0] * q[1] + q[1] * q[2] + q[0] * q[2] === 0);
        const S = q[0] * q[1] + q[1] * q[2] + q[0] * q[2], W = (9e-3 * S) / a;
        return { prompt: `Three point charges of $${q[0]}\\ \\mu$C, $${q[1]}\\ \\mu$C and $${q[2]}\\ \\mu$C are placed at the corners of an equilateral triangle of side ${acm} cm. Find the work needed to assemble this arrangement, bringing the charges in from infinity. (Take $k = 9\\times10^9\\ \\text{N m}^2\\,\\text{C}^{-2}$.)`, steps: [
          `Three charges form three pairs, all at the same separation $a = ${a}$ m, so $W = \\dfrac{k}{a}(q_1q_2 + q_2q_3 + q_1q_3)$.`,
          `In units of $(\\mu\\text{C})^2$: $${p(q[0])}\\cdot${p(q[1])} + ${p(q[1])}\\cdot${p(q[2])} + ${p(q[0])}\\cdot${p(q[2])} = ${q[0] * q[1]} + ${p(q[1] * q[2])} + ${p(q[0] * q[2])} = ${S}$.`,
          `$k\\times(1\\ \\mu\\text{C})^2 = 9\\times10^9\\cdot10^{-12} = 9\\times10^{-3}$ J m.`,
          `$W = \\dfrac{9\\times10^{-3}\\cdot${p(S)}}{${a}} ${sigEq(W)}$ J.${W < 0 ? " The negative sign means the arrangement releases energy as it forms: it is bound." : ""}`,
          `Answer: $W ${sigEq(W)}$ J`] };
      }
      const q = pick([1, 2, 3]), W = ((9e-3 * q * q) / a) * (4 + Math.SQRT2);
      return { prompt: `Four point charges, each of $${q}\\ \\mu$C, are placed at the corners of a square of side ${acm} cm. Find the work needed to assemble this arrangement, bringing the charges in from infinity. (Take $k = 9\\times10^9\\ \\text{N m}^2\\,\\text{C}^{-2}$.)`, steps: [
        `Four charges form $\\binom42 = 6$ pairs: four along the sides, at separation $a$, and two along the diagonals, at separation $a\\sqrt2$.`,
        `$W = \\dfrac{kq^2}{a}\\left(4 + \\dfrac{2}{\\sqrt2}\\right) = \\dfrac{kq^2}{a}(4 + \\sqrt2) \\approx 5.414\\,\\dfrac{kq^2}{a}$.`,
        `$\\dfrac{kq^2}{a} = \\dfrac{9\\times10^9\\cdot(${q}\\times10^{-6})^2}{${a}} = \\dfrac{${sig(9e-3 * q * q)}}{${a}} ${sigEq((9e-3 * q * q) / a)}$ J.`,
        `$W \\approx 5.414\\cdot${sig((9e-3 * q * q) / a)} ${sigEq(W)}$ J.`,
        `Answer: $W \\approx ${sig(W)}$ J`] };
    } },
  });

  // ---- Module 5 · lesson 01: laws of thermodynamics (R = 8.314, ln2 = 0.693, ln3 = 1.099) ----
  const RG = 8.314, LN = { 2: 0.693, 3: 1.099 };
  Object.assign(GEN, {
    tiso: { lesson: "th-01", name: "Isothermal work and heat for an ideal gas", make() {
      const n = pick([1, 2, 3, 4]), T = pick([300, 350, 400, 500]), b = pick([2, 3]), expand = Math.random() < 0.5;
      const nRT = n * RG * T, W = (expand ? 1 : -1) * nRT * LN[b];
      const word = expand ? (b === 2 ? "twice" : "three times") : (b === 2 ? "one half of" : "one third of");
      return { prompt: `${n} mol of an ideal gas at a temperature of ${T} K ${expand ? "expands" : "is compressed"} isothermally and reversibly to ${word} its initial volume. Find the work done by the gas and the heat it absorbs. (Take $R = 8.314\\ \\text{J mol}^{-1}\\text{K}^{-1}$ and $\\ln${b} = ${LN[b]}$.)`, steps: [
        `For an ideal gas at constant temperature, $\\Delta U = 0$, so $Q = W = nRT\\ln\\dfrac{V_2}{V_1}$.`,
        `$nRT = ${n}\\cdot8.314\\cdot${T} = ${r2(nRT)}$ J.`,
        `$\\dfrac{V_2}{V_1} = ${expand ? b : `\\tfrac1${b}`}$, so $\\ln\\dfrac{V_2}{V_1} = ${expand ? "" : "-"}${LN[b]}$.`,
        `$W = ${expand ? "" : "-"}${r2(nRT)}\\cdot${LN[b]} \\approx ${Math.round(W)}$ J.${expand ? "" : " The negative sign means work is done on the gas, and it gives out heat."}`,
        `Answer: $W = Q \\approx ${Math.round(W)}$ J`] };
    } },
    tadia: { lesson: "th-01", name: "Reversible adiabatic process: final temperature and work", make() {
      const mono = Math.random() < 0.5, n = pick([1, 2]), T1 = pick([200, 300, 400, 600]), base = 2;
      // monatomic: V ratio base^3 gives T factor base^2; diatomic: V ratio base^5 gives T factor base^2
      const ratio = mono ? base ** 3 : base ** 5, fac = base * base, compress = Math.random() < 0.5;
      const T2 = compress ? T1 * fac : T1 / fac;
      const Tf = Number.isInteger(T2) ? `${T2}` : `${r2(T2)}`;
      const Cv = mono ? 1.5 : 2.5, W = n * Cv * RG * (T1 - T2);
      return { prompt: `${n} mol of a ${mono ? "monatomic" : "diatomic"} ideal gas ($\\gamma = ${mono ? "5/3" : "7/5"}$) at ${T1} K ${compress ? "is compressed" : "expands"} adiabatically and reversibly ${compress ? `to $\\tfrac1{${ratio}}$ of` : `to ${ratio} times`} its initial volume. Find the final temperature and the work done by the gas. (Take $R = 8.314\\ \\text{J mol}^{-1}\\text{K}^{-1}$.)`, steps: [
        `Reversible adiabat: $TV^{\\gamma - 1} = $ const, so $T_2 = T_1\\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma - 1}$, with $\\gamma - 1 = ${mono ? "\\tfrac23" : "\\tfrac25"}$.`,
        `$\\dfrac{V_1}{V_2} = ${compress ? ratio : `\\tfrac1{${ratio}}`}$, and $${ratio}^{${mono ? "2/3" : "2/5"}} = (${base}^{${mono ? 3 : 5}})^{${mono ? "2/3" : "2/5"}} = ${base}^2 = ${fac}$.`,
        `$T_2 = ${T1}${compress ? `\\cdot${fac}` : `/${fac}`} = ${Tf}$ K.`,
        `$W = nC_V(T_1 - T_2) = ${n}\\cdot${mono ? "\\tfrac32" : "\\tfrac52"}\\cdot8.314\\cdot(${T1} - ${Tf}) \\approx ${Math.round(W)}$ J.${compress ? " It is negative: work is done on the gas." : ""}`,
        `Answer: $T_2 = ${Tf}$ K, $\\ W \\approx ${Math.round(W)}$ J`] };
    } },
    tcarnot: { lesson: "th-01", name: "Carnot engine or refrigerator", make() {
      if (Math.random() < 0.5) {
        const [Th, Tc] = pick([[400, 300], [500, 300], [600, 300], [500, 400], [800, 200], [600, 400]]);
        const Qh = pick([1000, 1200, 1500, 2000, 3000]), eta = (Th - Tc) / Th, W = (Qh * (Th - Tc)) / Th;
        return { prompt: `A Carnot engine works between a hot reservoir at $${Th - 273}\\ °$C and a cold reservoir at $${Tc - 273}\\ °$C. In each cycle it absorbs ${Qh} J of heat from the hot reservoir. Find its efficiency, the work it delivers per cycle, and the heat it rejects per cycle. (Take $0\\ °\\text{C} = 273$ K.)`, steps: [
          `Convert to kelvin: $T_h = ${Th - 273} + 273 = ${Th}$ K and $T_c = ${Tc - 273} + 273 = ${Tc}$ K.`,
          `$\\eta = 1 - \\dfrac{T_c}{T_h} = 1 - \\dfrac{${Tc}}{${Th}} ${eqv(eta)}$.`,
          `$W = \\eta Q_h = \\dfrac{${Th - Tc}}{${Th}}\\cdot${Qh} ${Number.isInteger(W) ? "=" : "\\approx"} ${Math.round(W)}$ J.`,
          `$Q_c = Q_h - W = ${Qh} - ${Math.round(W)} = ${Qh - Math.round(W)}$ J.`,
          `Answer: $\\eta ${eqv(eta)}$, $\\ W ${Number.isInteger(W) ? "=" : "\\approx"} ${Math.round(W)}$ J, $\\ Q_c ${Number.isInteger(W) ? "=" : "\\approx"} ${Qh - Math.round(W)}$ J`] };
      }
      const [Tc, Th] = pick([[270, 300], [250, 300], [280, 320], [240, 300], [260, 300]]);
      const K = Tc / (Th - Tc), Qc = pick([1, 2, 3, 6]) * Tc * 10, W = Qc / K;
      return { prompt: `A Carnot refrigerator keeps its interior at ${Tc} K while the room is at ${Th} K. Find its coefficient of performance and the work it needs in order to extract ${Qc} J of heat from the interior.`, steps: [
        `$K = \\dfrac{T_c}{T_h - T_c} = \\dfrac{${Tc}}{${Th} - ${Tc}} = \\dfrac{${Tc}}{${Th - Tc}} ${eqv(K)}$.`,
        `$W = \\dfrac{Q_c}{K} = ${Qc}\\cdot\\dfrac{${Th - Tc}}{${Tc}} = ${r2(W)}$ J.`,
        `The room receives $Q_h = Q_c + W = ${Qc} + ${r2(W)} = ${r2(Qc + W)}$ J.`,
        `Answer: $K ${eqv(K)}$, $\\ W = ${r2(W)}$ J`] };
    } },
    tentropy: { lesson: "th-01", name: "Entropy change of an ideal gas", make() {
      const n = pick([1, 2, 3]), b = pick([2, 3]), kind = pick(["iso", "V", "P", "free"]), mono = Math.random() < 0.5;
      const Cv = mono ? 1.5 : 2.5, gas = mono ? "monatomic" : "diatomic";
      let prompt, steps, dS;
      if (kind === "iso" || kind === "free") {
        dS = n * RG * LN[b];
        prompt = kind === "iso"
          ? `${n} mol of an ideal gas expands isothermally and reversibly to ${b === 2 ? "twice" : "three times"} its initial volume. Find the change in the entropy of the gas.`
          : `${n} mol of an ideal gas, held in one part of an insulated container, expands freely into the evacuated remainder, so that its volume becomes ${b === 2 ? "twice" : "three times"} its initial value. Find the change in the entropy of the gas.`;
        steps = [kind === "iso" ? `At constant $T$ only the volume term remains: $\\Delta S = nR\\ln\\dfrac{V_2}{V_1}$.`
            : `In a free expansion $Q = W = 0$, so $\\Delta U = 0$ and $T$ is unchanged. Entropy is a state function, so use a reversible isothermal path between the same states: $\\Delta S = nR\\ln\\dfrac{V_2}{V_1}$.`,
          `$\\Delta S = ${n}\\cdot8.314\\cdot${LN[b]} \\approx ${r2(dS)}$ J/K.`];
      } else {
        const C = kind === "V" ? Cv : Cv + 1, T1 = pick([200, 250, 300]);
        dS = n * C * RG * LN[b];
        prompt = `${n} mol of a ${gas} ideal gas is heated at constant ${kind === "V" ? "volume" : "pressure"} from ${T1} K to ${b * T1} K. Find the change in its entropy.`;
        steps = [`At constant ${kind === "V" ? "volume" : "pressure"} the molar heat capacity is $C_${kind} = ${kind === "V" ? (mono ? "\\tfrac32R" : "\\tfrac52R") : (mono ? "\\tfrac52R" : "\\tfrac72R")}$, so $\\Delta S = nC_${kind}\\ln\\dfrac{T_2}{T_1}$.`,
          `$\\dfrac{T_2}{T_1} = \\dfrac{${b * T1}}{${T1}} = ${b}$.`,
          `$\\Delta S = ${n}\\cdot${C}\\cdot8.314\\cdot${LN[b]} \\approx ${r2(dS)}$ J/K.`];
      }
      steps.push(`Answer: $\\Delta S \\approx ${r2(dS)}$ J/K`);
      return { prompt: `${prompt} (Take $R = 8.314\\ \\text{J mol}^{-1}\\text{K}^{-1}$, $\\ln2 = 0.693$ and $\\ln3 = 1.099$.)`, steps };
    } },
  });

  // ---- Module 5 · lesson 02: thermodynamic potentials ----
  Object.assign(GEN, {
    tpot: { lesson: "th-02", name: "Enthalpy, Helmholtz and Gibbs free energy from U, T, S, P, V", make() {
      const U = R(5, 30) * 100, T = pick([250, 300, 400, 500]), S = pick([1, 1.5, 2, 2.5, 3, 4]);
      const Pb = pick([1, 2, 5]), Vm = pick([1, 2, 3, 4, 5]), PV = Pb * Vm * 100, TS = T * S;
      return { prompt: `A thermodynamic system has internal energy $U = ${U}$ J, temperature $T = ${T}$ K, entropy $S = ${S}$ J/K, pressure $P = ${Pb}\\times10^5$ Pa and volume $V = ${Vm}\\times10^{-3}\\ \\text{m}^3$. Find its enthalpy $H$, Helmholtz free energy $F$ and Gibbs free energy $G$.`, steps: [
        `$PV = ${Pb}\\times10^5\\cdot${Vm}\\times10^{-3} = ${PV}$ J.`,
        `$TS = ${T}\\cdot${S} = ${TS}$ J.`,
        `$H = U + PV = ${U} + ${PV} = ${U + PV}$ J.`,
        `$F = U - TS = ${U} - ${TS} = ${U - TS}$ J.`,
        `$G = U - TS + PV = ${U - TS} + ${PV} = ${U - TS + PV}$ J. (Check: $G = H - TS = ${U + PV} - ${TS}$ ✓.)`,
        `Answer: $H = ${U + PV}$ J, $\\ F = ${U - TS}$ J, $\\ G = ${U - TS + PV}$ J`] };
    } },
    tenergy: { lesson: "th-02", name: "Energy equation for a van der Waals gas", make() {
      const n = pick([1, 2]), a = pick([0.1, 0.2, 0.4, 0.5]), b = pick([3, 4]), k = pick([2, 4, 5]);
      const an2 = a * n * n, P1 = an2 * 1e6, dU = an2 * (1000 - 1000 / k);
      return { prompt: `${n} mol of a van der Waals gas obeys $P = \\dfrac{nRT}{V - nb} - \\dfrac{an^2}{V^2}$, with $a = ${a}\\ \\text{Pa m}^6\\,\\text{mol}^{-2}$ and $b = ${b}\\times10^{-5}\\ \\text{m}^3/\\text{mol}$. Using the energy equation $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = T\\left(\\dfrac{\\partial P}{\\partial T}\\right)_V - P$, find $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T$ at $V = 1.0$ L, and the change in internal energy when the gas expands isothermally from 1.0 L to ${k}.0 L.`, steps: [
        `$\\left(\\dfrac{\\partial P}{\\partial T}\\right)_V = \\dfrac{nR}{V - nb}$, so $T\\left(\\dfrac{\\partial P}{\\partial T}\\right)_V = \\dfrac{nRT}{V - nb}$.`,
        `Subtracting $P$: $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = \\dfrac{an^2}{V^2}$. The constant $b$ cancels.`,
        `At $V = 1.0\\times10^{-3}\\ \\text{m}^3$: $\\dfrac{${a}\\cdot${n * n}}{10^{-6}} = ${sig(P1)}$ Pa.`,
        `$\\Delta U = an^2\\left(\\dfrac1{V_1} - \\dfrac1{V_2}\\right) = ${sig(an2)}\\,(1000 - ${1000 / k}) = ${sig(an2)}\\cdot${1000 - 1000 / k} = ${sig(dU)}$ J, with $V$ in m³ ($1/V_1 = 1000$ and $1/V_2 = ${1000 / k}\\ \\text{m}^{-3}$).`,
        `Answer: $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = ${sig(P1)}$ Pa, $\\ \\Delta U = ${sig(dU)}$ J`] };
    } },
    tcpcv: { lesson: "th-02", name: "Cp − Cv from expansion and compressibility", make() {
      const T = pick([200, 300, 400]), Vm = pick([1, 2, 5]), be = pick([2, 3, 4, 5]), ka = pick([1, 2, 4, 5]);
      const TV = T * Vm * 1e-5, b2 = (be * be) * 1e-10, D = TV * b2 / (ka * 1e-11);
      return { prompt: `At $T = ${T}$ K, a solid has molar volume $${Vm}\\times10^{-5}\\ \\text{m}^3/\\text{mol}$, volume expansion coefficient $\\beta = ${be}\\times10^{-5}\\ \\text{K}^{-1}$ and isothermal compressibility $\\kappa_T = ${ka}\\times10^{-11}\\ \\text{Pa}^{-1}$. Find $C_P - C_V$ per mole.`, steps: [
        `The relation is $C_P - C_V = \\dfrac{TV\\beta^2}{\\kappa_T}$.`,
        `$TV = ${T}\\cdot${Vm}\\times10^{-5} = ${sig(TV)}$.`,
        `$\\beta^2 = (${be}\\times10^{-5})^2 = ${be * be}\\times10^{-10}$.`,
        `$C_P - C_V = \\dfrac{${sig(TV)}\\cdot${be * be}\\times10^{-10}}{${ka}\\times10^{-11}} ${sigEq(D)}$ J mol⁻¹ K⁻¹.`,
        `Answer: $C_P - C_V ${sigEq(D)}$ J mol⁻¹ K⁻¹`] };
    } },
    tgibbs: { lesson: "th-02", name: "Gibbs energy of a reaction and spontaneity", make() {
      let dH, dS, T, G;
      do { dH = pick([-400, -300, -200, -100, 100, 200, 300]); dS = pick([-200, -100, -50, 50, 100, 200, 300]); T = pick([300, 400, 500]); G = dH - (T * dS) / 1000; } while (G === 0);
      const TS = (T * dS) / 1000, spont = G < 0;
      return { prompt: `A reaction at constant temperature $T = ${T}$ K and constant pressure has $\\Delta H = ${dH}$ kJ/mol and $\\Delta S = ${dS}$ J/(mol K). Find $\\Delta G$ for the reaction. State whether the reaction is spontaneous in the forward direction, and, if it is, the maximum non-expansion work obtainable per mole.`, steps: [
        `$T\\Delta S = ${T}\\cdot(${dS})/1000 = ${TS}$ kJ/mol.`,
        `$\\Delta G = \\Delta H - T\\Delta S = ${dH} - (${TS}) = ${G}$ kJ/mol.`,
        spont ? `$\\Delta G \\lt 0$, so the reaction is spontaneous at constant $T$ and $P$.` : `$\\Delta G \\gt 0$, so the reaction is not spontaneous in the forward direction; the reverse reaction is.`,
        spont ? `The maximum non-expansion work is $-\\Delta G = ${-G}$ kJ per mole.` : `No work can be extracted from the forward reaction; at least ${G} kJ per mole must be supplied.`,
        `Answer: $\\Delta G = ${G}$ kJ/mol, ${spont ? `spontaneous, $W_{\\max} = ${-G}$ kJ/mol` : "not spontaneous"}`] };
    } },
    tcc: { lesson: "th-02", name: "Clausius–Clapeyron slope and shift of the transition temperature", make() {
      const T = pick([300, 400, 500]), dvt = pick([2, 4, 5, 10, 20]), s = pick([1, 2, 3, 4, 5, 6, 8]), dT = pick([2, 5, 10]);
      const L = s * 100 * T * dvt, dv = dvt / 10, Tdv = (T * dvt) / 10;
      return { prompt: `At $T = ${T}$ K, a liquid boils with latent heat of vaporisation $L = ${sig(L)}\\ \\text{J/kg}$, and its specific volume increases by $${dv}\\ \\text{m}^3/\\text{kg}$ on vaporising. Use the Clausius–Clapeyron equation to find $dP/dT$ along the boiling curve, in kPa/K, and the pressure increase that raises the boiling point by ${dT} K. (Take the slope to be constant over this range.)`, steps: [
        `The Clausius–Clapeyron equation is $\\dfrac{dP}{dT} = \\dfrac{L}{T\\,\\Delta v}$.`,
        `$T\\Delta v = ${T}\\cdot${dv} = ${Tdv}\\ \\text{m}^3\\,\\text{K/kg}$.`,
        `$\\dfrac{dP}{dT} = \\dfrac{${sig(L)}}{${Tdv}} = ${sig(s * 1000)}$ Pa/K $= ${s}$ kPa/K.`,
        `$\\Delta P = \\dfrac{dP}{dT}\\,\\Delta T = ${s}\\cdot${dT} = ${s * dT}$ kPa.`,
        `Answer: $dP/dT = ${s}$ kPa/K, $\\ \\Delta P = ${s * dT}$ kPa`] };
    } },
  });

  // ---- Module 9: nuclear & particle physics ----
  Object.assign(GEN, {
    nradius: { lesson: "np-01", name: "Nuclear radius from the A^(1/3) law", make() {
      const cubes = [8, 27, 64, 125, 216, 343];
      const a1 = pick(cubes), a2 = pick(cubes.filter(c => c !== a1));
      const k1 = Math.round(Math.cbrt(a1)), k2 = Math.round(Math.cbrt(a2));
      const R1 = r2(1.2 * k1), R2 = r2(1.2 * k2);
      return { prompt: `The radius of a nucleus of mass number $A = ${a1}$ is $${R1}\\ \\text{fm}$. Assuming that the nuclear radius varies as $R = R_0A^{1/3}$, find the radius of a nucleus of mass number $A = ${a2}$, and the value of $R_0$.`, steps: [
        `The nuclear radius law is $R = R_0A^{1/3}$.`,
        `$${a1}^{1/3} = ${k1}$, because $${k1}^3 = ${a1}$.`,
        `$R_0 = \\dfrac{${R1}}{${k1}} = ${r2(R1 / k1)}$ fm.`,
        `$${a2}^{1/3} = ${k2}$, because $${k2}^3 = ${a2}$.`,
        `$R = ${r2(R1 / k1)}\\cdot${k2} = ${R2}$ fm.`,
        `Answer: $R_0 = ${r2(R1 / k1)}$ fm, $\\ R = ${R2}$ fm`] };
    } },
    nbind: { lesson: "np-01", name: "Binding energy and binding energy per nucleon from atomic masses", make() {
      const tab = [["{}^2\\text{H}", 1, 1, 2.014102], ["{}^3\\text{H}", 1, 2, 3.016049], ["{}^3\\text{He}", 2, 1, 3.016029], ["{}^4\\text{He}", 2, 2, 4.002603], ["{}^7\\text{Li}", 3, 4, 7.016003], ["{}^{16}\\text{O}", 8, 8, 15.994915]];
      const [nm, Z, N, M] = pick(tab), A = Z + N;
      const mH = 1.007825, mn = 1.008665;
      const p = Z * mH, n = N * mn, sum = p + n, d = sum - M, B = d * 931.5;
      const f = (x) => x.toFixed(6);
      return { prompt: `The atomic mass of $${nm}$ is $${M.toFixed(6)}\\ \\text{u}$. Given $m({}^1\\text{H}) = 1.007825\\ \\text{u}$, $m_n = 1.008665\\ \\text{u}$ and $1\\ \\text{u} = 931.5\\ \\text{MeV}/c^2$, find the binding energy of this nucleus and its binding energy per nucleon.`, steps: [
        `The nucleus has $Z = ${Z}$ and $N = ${N}$, so $A = ${A}$.`,
        `$Z\\,m({}^1\\text{H}) = ${Z}\\cdot1.007825 = ${f(p)}$ u.`,
        `$N\\,m_n = ${N}\\cdot1.008665 = ${f(n)}$ u.`,
        `Sum of the parts: $${f(p)} + ${f(n)} = ${f(sum)}$ u.`,
        `Mass defect: $${f(sum)} - ${M.toFixed(6)} = ${f(d)}$ u.`,
        `$B = ${f(d)}\\cdot931.5 = ${sig(B)}$ MeV.`,
        `$B/A = \\dfrac{${sig(B)}}{${A}} = ${sig(B / A)}$ MeV.`,
        `Answer: $B = ${sig(B)}$ MeV, $\\ B/A = ${sig(B / A)}$ MeV per nucleon`] };
    } },
    nsemf: { lesson: "np-01", name: "Semi-empirical mass formula: binding energy of a nucleus", make() {
      const A = pick([27, 64, 125, 216]), k = Math.round(Math.cbrt(A));
      const Zs = { 27: [12, 13, 14], 64: [26, 28, 30], 125: [50, 52, 54], 216: [82, 84, 86] }[A];
      const Z = pick(Zs), N = A - Z;
      const vol = 15.5 * A, sur = 16.8 * k * k, cou = 0.72 * Z * (Z - 1) / k, sym = 23 * (A - 2 * Z) ** 2 / A;
      const B = vol - sur - cou - sym;
      return { prompt: `Use the semi-empirical mass formula $B = a_vA - a_sA^{2/3} - a_cZ(Z-1)A^{-1/3} - a_{\\text{sym}}(A-2Z)^2/A$ with $a_v = 15.5$ MeV, $a_s = 16.8$ MeV, $a_c = 0.72$ MeV and $a_{\\text{sym}} = 23$ MeV (neglect the pairing term) to estimate the binding energy and the binding energy per nucleon of the nucleus with $A = ${A}$ and $Z = ${Z}$.`, steps: [
        `$A^{1/3} = ${k}$ and $A^{2/3} = ${k * k}$. Also $A - 2Z = ${A} - ${2 * Z} = ${A - 2 * Z}$.`,
        `Volume: $15.5\\cdot${A} = ${sig(vol)}$ MeV.`,
        `Surface: $16.8\\cdot${k * k} = ${sig(sur)}$ MeV.`,
        `Coulomb: $0.72\\cdot\\dfrac{${Z}\\cdot${Z - 1}}{${k}} = 0.72\\cdot${sig(Z * (Z - 1) / k)} = ${sig(cou)}$ MeV.`,
        `Symmetry: $23\\cdot\\dfrac{${A - 2 * Z}^2}{${A}} = ${sig(sym)}$ MeV.`,
        `$B = ${sig(vol)} - ${sig(sur)} - ${sig(cou)} - ${sig(sym)} = ${sig(B)}$ MeV.`,
        `$B/A = \\dfrac{${sig(B)}}{${A}} = ${sig(B / A)}$ MeV.`,
        `Answer: $B \\approx ${sig(B)}$ MeV, $\\ B/A \\approx ${sig(B / A)}$ MeV per nucleon`] };
    } },
    nstable: { lesson: "np-01", name: "Most stable isobar from the mass formula", make() {
      let A, ac, asym, z;
      do {
        A = pick([8, 27, 64, 125, 216, 343]); ac = pick([0.7, 0.72, 0.75, 0.8]); asym = pick([20, 23, 24, 25]);
        const k2 = Math.round(Math.cbrt(A)) ** 2;
        z = (A / 2) / (1 + ac * k2 / (4 * asym));
      } while (Math.abs((z % 1) - 0.5) < 0.08);
      const k2 = Math.round(Math.cbrt(A)) ** 2, x = ac * k2 / (4 * asym);
      return { prompt: `In the binding energy formula $B = a_vA - a_sA^{2/3} - a_{\\text{sym}}(A-2Z)^2/A - a_cZ^2A^{-1/3}$, take $a_c = ${ac}$ MeV and $a_{\\text{sym}} = ${asym}$ MeV. Find the value of $Z$ of the most stable isobar for $A = ${A}$, correct to the nearest integer.`, steps: [
        `Set $\\dfrac{\\partial B}{\\partial Z} = 0$. This gives $Z_{\\min} = \\dfrac{A/2}{1 + a_cA^{2/3}/(4a_{\\text{sym}})}$.`,
        `$A^{2/3} = ${k2}$.`,
        `$\\dfrac{a_cA^{2/3}}{4a_{\\text{sym}}} = \\dfrac{${ac}\\cdot${k2}}{${4 * asym}} = ${x.toFixed(3)}$.`,
        `$A/2 = ${A / 2}$.`,
        `$Z_{\\min} = \\dfrac{${A / 2}}{${(1 + x).toFixed(3)}} = ${z.toFixed(1)}$.`,
        `Answer: $Z \\approx ${Math.round(z)}$`] };
    } },
  });

  Object.assign(GEN, {
    nrange: { lesson: "np-02", name: "Range of a force from the mass of the exchanged particle", make() {
      const m = pick([100, 140, 200, 250, 280, 400, 500, 780]);
      const R = 197.3 / m;
      return { prompt: `A force between two nucleons is transmitted by the exchange of a meson of rest energy $${m}\\ \\text{MeV}$. Estimate the range of the force. (Take $\\hbar c = 197.3\\ \\text{MeV fm}$.)`, steps: [
        `A virtual particle of mass $m_x$ can exist for a time $\\Delta t \\approx \\dfrac{\\hbar}{m_xc^2}$.`,
        `In this time it travels at most $R = c\\,\\Delta t = \\dfrac{\\hbar c}{m_xc^2}$.`,
        `$R = \\dfrac{197.3}{${m}} = ${sig(R)}$ fm.`,
        `Answer: $R \\approx ${sig(R)}$ fm`] };
    } },
    ndecay: { lesson: "np-02", name: "Decay constant k₂ and decay length of a loosely bound two-nucleon state", make() {
      const B = pick([0.5, 1.0, 1.5, 2.0, 2.224, 3.0, 4.0]);
      const m = 938.9, hc = 197.3, mB = m * B, s = Math.sqrt(mB), k = s / hc;
      return { prompt: `Two nucleons, each with rest energy $938.9\\ \\text{MeV}$, form a bound $s$-state with binding energy $B = ${B}\\ \\text{MeV}$. Outside the potential the radial function falls as $u(r) \\propto e^{-k_2r}$ with $k_2 = \\sqrt{2\\mu B}/\\hbar$. Find $k_2$ and the decay length $1/k_2$. (Take $\\hbar c = 197.3\\ \\text{MeV fm}$.)`, steps: [
        `The reduced mass is $\\mu = m/2$, so $2\\mu = m$ and $k_2 = \\sqrt{mc^2\\,B}/\\hbar c$.`,
        `$mc^2B = 938.9\\cdot${B} = ${sig(mB)}\\ \\text{MeV}^2$.`,
        `$\\sqrt{${sig(mB)}} = ${sig(s)}$ MeV.`,
        `$k_2 = \\dfrac{${sig(s)}}{197.3} = ${sig(k)}\\ \\text{fm}^{-1}$.`,
        `$\\dfrac1{k_2} = ${sig(1 / k)}$ fm.`,
        `Answer: $k_2 = ${sig(k)}\\ \\text{fm}^{-1}$, $\\ 1/k_2 = ${sig(1 / k)}$ fm`] };
    } },
    ndfrac: { lesson: "np-02", name: "d-state admixture from the magnetic moment", make() {
      const mus = 0.8798, mud = 0.3101;
      const mu = pick([0.8300, 0.8400, 0.8450, 0.8500, 0.8550, 0.8574, 0.8600, 0.8650]);
      const x = (mus - mu) / (mus - mud);
      return { prompt: `The magnetic moment of a pure $^3S_1$ state of the neutron–proton system is $0.8798\\ \\mu_N$ and that of a pure $^3D_1$ state is $0.3101\\ \\mu_N$. The measured moment of a nuclear ground state with $J = 1$ and even parity is $${mu.toFixed(4)}\\ \\mu_N$. Assuming that the state is a mixture of $^3S_1$ and $^3D_1$ only, find the percentage of the $d$-state.`, steps: [
        `The mixture has $\\mu = (1 - a_d^2)\\cdot0.8798 + a_d^2\\cdot0.3101$.`,
        `Solving: $a_d^2 = \\dfrac{0.8798 - \\mu}{0.8798 - 0.3101}$.`,
        `$0.8798 - ${mu.toFixed(4)} = ${(mus - mu).toFixed(4)}$ and $0.8798 - 0.3101 = 0.5697$.`,
        `$a_d^2 = \\dfrac{${(mus - mu).toFixed(4)}}{0.5697} = ${x.toFixed(4)}$.`,
        `Answer: the $d$-state is $${(x * 100).toFixed(1)}\\%$ and the $s$-state is $${(100 - x * 100).toFixed(1)}\\%$`] };
    } },
    nstate: { lesson: "np-02", name: "Allowed J and parity for a two-nucleon state (S, ℓ)", make() {
      const S = pick([0, 1]), L = pick([0, 1, 2, 3]), Ls = "SPDF"[L];
      const js = []; for (let j = Math.abs(L - S); j <= L + S; j++) js.push(j);
      const par = L % 2 === 0 ? "even" : "odd";
      const dts = js.includes(1) && L % 2 === 0;
      return { prompt: `A neutron–proton pair has total spin $S = ${S}$ and orbital angular momentum $\\ell = ${L}$. Find the possible values of the total angular momentum $J$, the parity of the state, and the spectroscopic symbols $^{2S+1}L_J$. State whether any of these states could be the ground state of the deuteron ($J = 1$, even parity).`, steps: [
        `$J$ runs from $|\\ell - S|$ to $\\ell + S$: from $|${L} - ${S}| = ${Math.abs(L - S)}$ to $${L} + ${S} = ${L + S}$.`,
        `Possible $J$: $${js.join(",\\ ")}$.`,
        `Parity $= (-1)^\\ell = (-1)^{${L}} = ${L % 2 === 0 ? "+1" : "-1"}$ (${par}).`,
        `The symbols are ${js.map(j => `$^{${2 * S + 1}}${Ls}_{${j}}$`).join(", ")}.`,
        dts ? `The state with $J = 1$ has even parity, so it can describe the deuteron (it is the $^${2 * S + 1}${Ls}_1$ state).` : (L % 2 === 1 ? `The parity is odd, so none of these states can be the deuteron.` : `No state has $J = 1$ with this $S$ and $\\ell$, so none can be the deuteron.`),
        `Answer: $J = ${js.join(",\\ ")}$, parity ${par}${dts ? ", the $J = 1$ state is allowed" : ", none is the deuteron"}`] };
    } },
    nvmin: { lesson: "np-02", name: "Minimum depth of a square well to bind two nucleons", make() {
      const R = pick([1.2, 1.4, 1.6, 1.8, 2.0, 2.1, 2.4, 2.5]);
      const C = Math.PI ** 2 * 197.3 ** 2 / (4 * 938.9), V = C / (R * R);
      return { prompt: `Two nucleons, each with rest energy $938.9\\ \\text{MeV}$, interact through a three-dimensional square well of radius $R = ${R}\\ \\text{fm}$. Find the minimum depth $V_0$ for which a bound $s$-state exists. (Take $\\hbar c = 197.3\\ \\text{MeV fm}$.)`, steps: [
        `At threshold $E \\to 0$ and $k_1R = \\dfrac\\pi2$, with $k_1^2 = \\dfrac{2\\mu V_0}{\\hbar^2} = \\dfrac{mV_0}{\\hbar^2}$ (since $\\mu = m/2$).`,
        `So $V_0R^2 = \\dfrac{\\pi^2(\\hbar c)^2}{4mc^2} = \\dfrac{9.870\\cdot38927}{4\\cdot938.9} = ${sig(C)}\\ \\text{MeV fm}^2$.`,
        `$R^2 = ${R}^2 = ${sig(R * R)}\\ \\text{fm}^2$.`,
        `$V_{0,\\min} = \\dfrac{${sig(C)}}{${sig(R * R)}} = ${sig(V)}$ MeV.`,
        `Answer: $V_0 \\gt ${sig(V)}$ MeV`] };
    } },
    // ---- Lesson 8.05: band theory ----
    bandtb: { lesson: "cmp-05", name: "Tight-binding band: width and effective mass", make() {
      const g = pick([0.5, 1, 1.5, 2, 2.5, 4]), a = pick([2, 2.5, 3, 4]), W = 4 * g, ms = 7.62 / (2 * g * a * a);
      return { prompt: `The energy band of an electron in a one-dimensional crystal with lattice constant $a = ${a}$ Å is $E(k) = E_0 - 2\\gamma\\cos ka$ with $\\gamma = ${g}$ eV. Find the width of the band and the effective mass at the bottom of the band in units of the free-electron mass. (Take $\\hbar^2/m = 7.62$ eV Å².)`, steps: [
        `The cosine runs from $-1$ to $+1$, so $E$ runs from $E_0 - 2\\gamma$ to $E_0 + 2\\gamma$.`,
        `Width $= 4\\gamma = 4\\cdot${g} = ${sig(W)}$ eV.`,
        `Near $k = 0$: $E \\approx E_0 - 2\\gamma + \\gamma k^2a^2$, so $\\dfrac{\\hbar^2}{2m^*} = \\gamma a^2$.`,
        `$\\dfrac{m^*}{m} = \\dfrac{\\hbar^2/m}{2\\gamma a^2} = \\dfrac{7.62}{2\\cdot${g}\\cdot${sig(a * a)}} = \\dfrac{7.62}{${sig(2 * g * a * a)}}$.`,
        `Answer: width $${sig(W)}$ eV, $m^*/m ${sigEq(ms)}$`] };
    } },
    bandfill: { lesson: "cmp-05", name: "Counting band filling: metal or insulator?", make() {
      const z = R(1, 6), Nn = pick([1, 2, 5, 10]), Ne = pick([20, 22, 23]), N = Nn * 10 ** Ne, fb = z / 2;
      return { prompt: `A crystal has $N = ${sci(N, 1)}$ primitive cells, each contributing $z = ${z}$ valence electron${z > 1 ? "s" : ""} to the bands. Each non-degenerate band holds one orbital state per primitive cell, and each orbital holds two electrons. Assuming that the bands do not overlap, find the number of electrons the band structure must accommodate, the number of states per band, and the number of completely filled bands. State whether the crystal is a metal.`, steps: [
        `Number of electrons: $zN = ${z}\\cdot${sci(N, 1)} = ${sci(z * N, 1)}$.`,
        `States per band: $2N = 2\\cdot${sci(N, 1)} = ${sci(2 * N, 1)}$.`,
        `Bands filled: $\\dfrac{zN}{2N} = \\dfrac z2 = \\dfrac{${z}}{2} = ${fb}$.`,
        z % 2 === 1 ? `This is not an integer: the last band is exactly half full, so the crystal is a metal.` : `This is an integer: ${fb} band${fb > 1 ? "s are" : " is"} completely filled and the next is empty, so the crystal is an insulator (or a semiconductor if the gap is small). It becomes a metal only if bands overlap.`,
        `Answer: ${fb} filled band${fb > 1 ? "s" : ""}${z % 2 === 1 ? " (the last half full): a metal" : ": an insulator (no overlap)"}`] };
    } },
    // ---- Lesson 8.06: semiconductors ----
    semini: { lesson: "cmp-06", name: "Intrinsic carriers: temperature dependence", make() {
      const nm = pick([["germanium", 0.66], ["silicon", 1.12], ["gallium arsenide", 1.42]]), Eg = nm[1], T2 = pick([320, 340, 350, 360, 400]), k = 8.617e-5;
      const fac = (T2 / 300) ** 1.5, ex = (Eg / (2 * k)) * (1 / 300 - 1 / T2), ratio = fac * Math.exp(ex);
      return { prompt: `The energy gap of ${nm[0]} is $E_g = ${Eg}$ eV. Find the factor by which the intrinsic carrier concentration increases when the temperature is raised from $300$ K to $${T2}$ K. (Take $k = 8.617\\times10^{-5}$ eV/K and $n_i \\propto T^{3/2}e^{-E_g/2kT}$.)`, steps: [
        `Ratio $= \\left(\\dfrac{${T2}}{300}\\right)^{3/2}\\exp\\left[\\dfrac{E_g}{2k}\\left(\\dfrac1{300} - \\dfrac1{${T2}}\\right)\\right]$.`,
        `$\\left(\\dfrac{${T2}}{300}\\right)^{3/2} = ${sig(fac)}$.`,
        `$\\dfrac{E_g}{2k} = \\dfrac{${Eg}}{2\\cdot8.617\\times10^{-5}} = ${sig(Eg / (2 * k))}$ K.`,
        `$\\dfrac1{300} - \\dfrac1{${T2}} = ${sig(1 / 300 - 1 / T2)}$ K⁻¹, so the exponent is $${sig(Eg / (2 * k))}\\cdot${sig(1 / 300 - 1 / T2)} = ${sig(ex)}$.`,
        `$e^{${sig(ex)}} = ${sig(Math.exp(ex))}$.`,
        `Answer: $${sig(fac)}\\cdot${sig(Math.exp(ex))} ${sigEq(ratio)}$`] };
    } },
    semidope: { lesson: "cmp-06", name: "Conductivity of doped silicon", make() {
      let Nd, Na;
      do { Nd = pick([1, 2, 3, 4, 5, 6, 8]); Na = pick([0, 1, 2, 3, 4, 5, 6, 8]); } while (Nd === Na);
      const ntype = Nd > Na, net = Math.abs(Nd - Na) * 1e21, mu = ntype ? 0.13 : 0.05, sg = net * 1.602e-19 * mu;
      return { prompt: `A sample of silicon at $300$ K contains donors at a concentration of $${Nd}\\times10^{21}\\ \\text{m}^{-3}$ and acceptors at a concentration of $${Na}\\times10^{21}\\ \\text{m}^{-3}$. The mobilities are $\\mu_n = 0.13\\ \\text{m}^2\\text{V}^{-1}\\text{s}^{-1}$ for electrons and $\\mu_p = 0.05\\ \\text{m}^2\\text{V}^{-1}\\text{s}^{-1}$ for holes. Take $e = 1.602\\times10^{-19}$ C and neglect the minority carriers. State the type of the sample and find its conductivity.`, steps: [
        `Donors ($N_d = ${Nd}\\times10^{21}$) and acceptors ($N_a = ${Na}\\times10^{21}$) compensate each other.`,
        `$N_d - N_a = ${Nd}\\times10^{21} - ${Na}\\times10^{21} = ${Nd - Na}\\times10^{21}\\ \\text{m}^{-3}$.`,
        ntype ? `$N_d \\gt N_a$: n-type, with $n = ${Nd - Na}\\times10^{21}\\ \\text{m}^{-3}$. Use $\\mu_n$.` : `$N_a \\gt N_d$: p-type, with $p = ${Na - Nd}\\times10^{21}\\ \\text{m}^{-3}$. Use $\\mu_p$.`,
        `$\\sigma = ${ntype ? "ne\\mu_n" : "pe\\mu_p"} = ${sig(net)}\\cdot1.602\\times10^{-19}\\cdot${mu}$.`,
        `Answer: ${ntype ? "n-type" : "p-type"}, $\\sigma ${sigEq(sg)}\\ \\Omega^{-1}\\text{m}^{-1}$`] };
    } },
    semipn: { lesson: "cmp-06", name: "Built-in potential of a p–n junction", make() {
      const ea = pick([21, 22, 23, 24]), ed = pick([21, 22, 23, 24]), ma = pick([1, 2, 5]), md = pick([1, 2, 5]);
      const Na = ma * 10 ** ea, Nd = md * 10 ** ed, ni = 1.5e16, kT = 0.02585, ratio = (Na * Nd) / (ni * ni), V = kT * Math.log(ratio);
      return { prompt: `A silicon p–n junction at $300$ K has an acceptor concentration $N_a = ${sci(Na, 1)}\\ \\text{m}^{-3}$ on the p side and a donor concentration $N_d = ${sci(Nd, 1)}\\ \\text{m}^{-3}$ on the n side. Take $n_i = 1.5\\times10^{16}\\ \\text{m}^{-3}$ and $kT/e = 0.02585$ V. Find the built-in potential $V_{bi}$.`, steps: [
        `$V_{bi} = \\dfrac{kT}{e}\\ln\\dfrac{N_aN_d}{n_i^2}$.`,
        `$N_aN_d = ${sci(Na, 1)}\\cdot${sci(Nd, 1)} = ${sci(Na * Nd)}\\ \\text{m}^{-6}$.`,
        `$n_i^2 = (1.5\\times10^{16})^2 = 2.25\\times10^{32}\\ \\text{m}^{-6}$.`,
        `$\\dfrac{N_aN_d}{n_i^2} = ${sci(ratio)}$, and $\\ln(${sci(ratio)}) = ${sig(Math.log(ratio))}$.`,
        `Answer: $V_{bi} = 0.02585\\cdot${sig(Math.log(ratio))} ${sigEq(V)}$ V`] };
    } },
    semisolar: { lesson: "cmp-06", name: "Solar-cell efficiency and fill factor", make() {
      const J = pick([20, 25, 28, 30, 35]), Voc = pick([0.5, 0.6, 0.65, 0.7]), ff = pick([0.5, 0.6, 0.7, 0.75, 0.8]), P = pick([100, 100, 100, 80]);
      const pw = J * Voc * ff, eta = (pw / P) * 100;
      return { prompt: `A solar cell is illuminated by light of power density $${P}\\ \\text{mW/cm}^2$. Its short-circuit current density is $${J}\\ \\text{mA/cm}^2$, its open-circuit voltage is $${Voc}$ V and its fill factor is $${ff}$. Find its percentage efficiency.`, steps: [
        `$\\eta = \\dfrac{J_{sc}V_{oc}\\,FF}{P_{in}}$.`,
        `$J_{sc}V_{oc} = ${J}\\cdot${Voc} = ${sig(J * Voc)}\\ \\text{mW/cm}^2$.`,
        `Output power density $= ${sig(J * Voc)}\\cdot${ff} ${sigEq(pw)}\\ \\text{mW/cm}^2$.`,
        `Answer: $\\eta = \\dfrac{${sig(pw)}}{${P}}\\cdot100 ${sigEq(eta)}\\%$`] };
    } },
    // ---- Lesson 8.07: magnetism ----
    magpara: { lesson: "cmp-07", name: "Spin-½ paramagnet: magnetisation", make() {
      const n = pick([1, 2, 5]) * 1e27, B = pick([0.5, 1, 2, 5]), T = pick([2, 4, 5, 10, 20, 50]), kB = 1.381e-23, muB = 9.274e-24;
      const x = (muB * B) / (kB * T), M = n * muB * Math.tanh(x);
      return { prompt: `A paramagnetic salt contains $n = ${sci(n, 1)}\\ \\text{m}^{-3}$ independent spin-½ moments, each of magnitude $\\mu_B = 9.274\\times10^{-24}$ J/T. The sample is placed in a magnetic field of $B = ${B}$ T at a temperature of $T = ${T}$ K. Find the magnetisation. (Take $k = 1.381\\times10^{-23}$ J/K.)`, steps: [
        `$M = n\\mu_B\\tanh\\dfrac{\\mu_BB}{kT}$.`,
        `$\\mu_BB = 9.274\\times10^{-24}\\cdot${B} = ${sci(muB * B)}$ J.`,
        `$kT = 1.381\\times10^{-23}\\cdot${T} = ${sci(kB * T)}$ J.`,
        `$x = \\dfrac{${sci(muB * B)}}{${sci(kB * T)}} = ${sig(x)}$ and $\\tanh x = ${sig(Math.tanh(x))}$.`,
        `$n\\mu_B = ${sci(n, 1)}\\cdot9.274\\times10^{-24} = ${sci(n * muB)}$ A/m.`,
        `Answer: $M = ${sci(n * muB)}\\cdot${sig(Math.tanh(x))} ${sigEq(M)}$ A/m`] };
    } },
    maghund: { lesson: "cmp-07", name: "Hund's rules: J, g and the moment of an ion", make() {
      const ions = [["Ti³⁺", 1], ["V³⁺", 2], ["Cr³⁺", 3], ["Fe³⁺", 5], ["Fe²⁺", 6], ["Co²⁺", 7], ["Ni²⁺", 8], ["Cu²⁺", 9]];
      const [nm, d] = pick(ions), up = Math.min(d, 5), dn = d - 5 > 0 ? d - 5 : 0;
      const S2 = up - dn; // 2S
      let L = 0; const ml = [2, 1, 0, -1, -2];
      for (let i = 0; i < up; i++) L += ml[i];
      for (let i = 0; i < dn; i++) L += ml[i];
      const half = d === 5, more = d > 5, J2 = half ? S2 : more ? 2 * L + S2 : Math.abs(2 * L - S2);
      const S = S2 / 2, J = J2 / 2, JJ = J * (J + 1), SS = S * (S + 1), LL = L * (L + 1), g = JJ === 0 ? 0 : 1 + (JJ + SS - LL) / (2 * JJ), p = g * Math.sqrt(JJ);
      const hf = (v2) => (v2 % 2 === 0 ? `${v2 / 2}` : `\\tfrac{${v2}}{2}`);
      return { prompt: `The ion ${nm} has the configuration $3d^{${d}}$. Use Hund's rules to find its total spin $S$, total orbital angular momentum $L$ and total angular momentum $J$ in the ground state. Then find the Landé factor $g$ and the effective moment number $p = g\\sqrt{J(J+1)}$.`, steps: [
        `Rule 1: put ${up} electron${up > 1 ? "s" : ""} with parallel spins in distinct orbitals${dn ? ` and the remaining ${dn} with opposite spin` : ""}. $S = \\dfrac{${up}${dn ? ` - ${dn}` : ""}}{2} = ${hf(S2)}$.`,
        `Rule 2: $L = \\sum m_\\ell$ over the occupied orbitals ($m_\\ell = 2, 1, 0, -1, -2$ filled in this order) $= ${L}$.`,
        half ? `Half-full shell: $L = 0$ and $J = S = ${hf(J2)}$.` : more ? `Rule 3: the shell is more than half full, so $J = L + S = ${L} + ${hf(S2)} = ${hf(J2)}$.` : `Rule 3: the shell is less than half full, so $J = |L - S| = |${L} - ${hf(S2)}| = ${hf(J2)}$.`,
        `$J(J+1) = ${sig(JJ)}$, $S(S+1) = ${sig(SS)}$, $L(L+1) = ${LL}$.`,
        `$g = 1 + \\dfrac{${sig(JJ)} + ${sig(SS)} - ${LL}}{2\\cdot${sig(JJ)}} ${sigEq(g)}$.`,
        `Answer: $S = ${hf(S2)}$, $L = ${L}$, $J = ${hf(J2)}$, $g ${sigEq(g)}$, $p = g\\sqrt{J(J+1)} ${sigEq(p)}$`] };
    } },
    magcw: { lesson: "cmp-07", name: "Curie–Weiss susceptibility", make() {
      const Tc = pick([300, 500, 600, 800, 1000]), T1 = Tc + pick([100, 200, 300]), T2 = Tc + pick([50, 150, 250, 400]);
      if (T1 === T2) return GEN.magcw.make();
      const c = pick([2, 3, 4, 5, 8]), chi1 = c * 1e-3, C = chi1 * (T1 - Tc), chi2 = C / (T2 - Tc);
      return { prompt: `A ferromagnet has a Curie temperature $T_C = ${Tc}$ K and obeys the Curie–Weiss law above $T_C$. Its susceptibility at $T = ${T1}$ K is measured to be $${c}\\times10^{-3}$. Find its susceptibility at $T = ${T2}$ K.`, steps: [
        `$\\chi = \\dfrac{C}{T - T_C}$, so $C = \\chi(T - T_C)$.`,
        `$C = ${c}\\times10^{-3}\\cdot(${T1} - ${Tc}) = ${c}\\times10^{-3}\\cdot${T1 - Tc} = ${sig(C)}$ K.`,
        `$\\chi(${T2}) = \\dfrac{${sig(C)}}{${T2} - ${Tc}} = \\dfrac{${sig(C)}}{${T2 - Tc}}$.`,
        `Answer: $\\chi ${sigEq(chi2)}$`] };
    } },
    magbloch: { lesson: "cmp-07", name: "Spin waves: Bloch's T^{3/2} law", make() {
      const T1 = pick([10, 20, 25]), T2 = pick([40, 50, 80, 100, 160]), d = pick([1, 2, 4, 5]), r = (T2 / T1) ** 1.5;
      return { prompt: `At a temperature of $${T1}$ K a ferromagnet has lost a fraction $${d}\\times10^{-3}$ of its zero-temperature magnetisation. Using Bloch's law for the thermal excitation of spin waves, find the fraction lost at $${T2}$ K.`, steps: [
        `Bloch's law: $\\dfrac{M(0) - M(T)}{M(0)} \\propto T^{3/2}$.`,
        `$\\left(\\dfrac{${T2}}{${T1}}\\right)^{3/2} = ${sig(T2 / T1)}^{3/2} = ${sig(r)}$.`,
        `Answer: $${d}\\times10^{-3}\\cdot${sig(r)} ${sigEq(d * 1e-3 * r)}$`] };
    } },
    // ---- Lesson 8.08: superconductivity ----
    sccrit: { lesson: "cmp-08", name: "Critical field against temperature", make() {
      const Tc = pick([4, 6, 8, 9]), f = pick([0.25, 0.5, 0.75]), T = Tc * f, B0 = pick([0.05, 0.08, 0.1, 0.2]), Bc = B0 * (1 - f * f);
      return { prompt: `A type I superconductor has a critical temperature $T_c = ${Tc}$ K and a critical field $B_c(0) = ${B0}$ T at zero temperature. Using $B_c(T) = B_c(0)\\left[1 - (T/T_c)^2\\right]$, find the critical field at $T = ${T}$ K.`, steps: [
        `$\\dfrac{T}{T_c} = \\dfrac{${T}}{${Tc}} = ${f}$.`,
        `$\\left(\\dfrac T{T_c}\\right)^2 = ${sig(f * f)}$.`,
        `$1 - ${sig(f * f)} = ${sig(1 - f * f)}$.`,
        `Answer: $B_c = ${B0}\\cdot${sig(1 - f * f)} ${sigEq(Bc)}$ T`] };
    } },
    sclondon: { lesson: "cmp-08", name: "London penetration depth", make() {
      const ns = pick([1, 2, 4, 5, 8]) * pick([1e28, 1e29]), mu0 = 4 * Math.PI * 1e-7, e = 1.602e-19, m = 9.109e-31;
      const den = mu0 * ns * e * e, l2 = m / den, l = Math.sqrt(l2);
      return { prompt: `A superconductor contains $n_s = ${sci(ns, 1)}\\ \\text{m}^{-3}$ superconducting electrons per unit volume. Find the London penetration depth $\\lambda_L$ in nanometres. (Take $m = 9.109\\times10^{-31}$ kg, $e = 1.602\\times10^{-19}$ C and $\\mu_0 = 4\\pi\\times10^{-7}$ H/m.)`, steps: [
        `$\\lambda_L = \\sqrt{\\dfrac{m}{\\mu_0n_se^2}}$.`,
        `$\\mu_0n_se^2 = 4\\pi\\times10^{-7}\\cdot${sci(ns, 1)}\\cdot(1.602\\times10^{-19})^2 = ${sci(den)}$.`,
        `$\\lambda_L^2 = \\dfrac{9.109\\times10^{-31}}{${sci(den)}} = ${sci(l2)}\\ \\text{m}^2$.`,
        `Answer: $\\lambda_L = ${sci(l)}\\ \\text{m} ${sigEq(l * 1e9)}$ nm`] };
    } },
    scvortex: { lesson: "cmp-08", name: "Type II: H_c1, H_c2 and kappa", make() {
      const lam = pick([50, 100, 150, 200, 300]), xi = pick([5, 10, 20, 50]), P0 = 2.068e-15;
      const b1 = P0 / (Math.PI * (lam * 1e-9) ** 2), b2 = P0 / (Math.PI * (xi * 1e-9) ** 2), k = lam / xi, t2 = k > 1 / Math.SQRT2;
      return { prompt: `A superconductor has a penetration depth $\\lambda = ${lam}$ nm and a coherence length $\\xi = ${xi}$ nm. Find the Ginzburg–Landau parameter $\\kappa$, state the type of the superconductor, and find the estimates $B_{c1} = \\Phi_0/\\pi\\lambda^2$ and $B_{c2} = \\Phi_0/\\pi\\xi^2$ of the lower and upper critical fields. (Take $\\Phi_0 = 2.068\\times10^{-15}$ Wb.)`, steps: [
        `$\\kappa = \\dfrac\\lambda\\xi = \\dfrac{${lam}}{${xi}} = ${sig(k)}$.`,
        t2 ? `$${sig(k)} \\gt \\dfrac1{\\sqrt2} = 0.707$: type II.` : `$${sig(k)} \\lt \\dfrac1{\\sqrt2} = 0.707$: type I (the $B_{c1}$ and $B_{c2}$ estimates are then not physical, only the formulas are being practised).`,
        `$\\pi\\lambda^2 = \\pi(${lam}\\times10^{-9})^2 = ${sci(Math.PI * (lam * 1e-9) ** 2)}\\ \\text{m}^2$, so $B_{c1} = \\dfrac{2.068\\times10^{-15}}{${sci(Math.PI * (lam * 1e-9) ** 2)}} = ${sig(b1)}$ T.`,
        `$\\pi\\xi^2 = \\pi(${xi}\\times10^{-9})^2 = ${sci(Math.PI * (xi * 1e-9) ** 2)}\\ \\text{m}^2$, so $B_{c2} = \\dfrac{2.068\\times10^{-15}}{${sci(Math.PI * (xi * 1e-9) ** 2)}} = ${sig(b2)}$ T.`,
        `Answer: $\\kappa = ${sig(k)}$, ${t2 ? "type II" : "type I"}, $B_{c1} = ${sig(b1)}$ T, $B_{c2} = ${sig(b2)}$ T`] };
    } },
    scjoseph: { lesson: "cmp-08", name: "Josephson frequency and voltage", make() {
      const fwd = Math.random() < 0.5, V = pick([1, 2, 5, 10, 20, 50]), f = (2 * 1.602e-19 * V * 1e-6) / 6.626e-34;
      if (fwd) return { prompt: `A dc voltage of $${V}\\ \\mu\\text{V}$ is applied across a Josephson junction. Find the frequency of the alternating supercurrent that flows through it. (Take $e = 1.602\\times10^{-19}$ C and $h = 6.626\\times10^{-34}$ J s.)`, steps: [
        `$f = \\dfrac{2eV}{h}$.`, `$2eV = 2\\cdot1.602\\times10^{-19}\\cdot${V}\\times10^{-6} = ${sci(2 * 1.602e-19 * V * 1e-6)}$ J.`,
        `Answer: $f = \\dfrac{${sci(2 * 1.602e-19 * V * 1e-6)}}{6.626\\times10^{-34}} = ${sci(f)}$ Hz $= ${sig(f / 1e9)}$ GHz`] };
      return { prompt: `A Josephson junction carries an alternating supercurrent of frequency $${sig(f / 1e9)}$ GHz. Find the dc voltage across it in microvolts. (Take $e = 1.602\\times10^{-19}$ C and $h = 6.626\\times10^{-34}$ J s.)`, steps: [
        `$V = \\dfrac{hf}{2e}$.`, `$hf = 6.626\\times10^{-34}\\cdot${sig(f / 1e9)}\\times10^{9} = ${sci(6.626e-34 * f)}$ J.`,
        `Answer: $V = \\dfrac{${sci(6.626e-34 * f)}}{2\\cdot1.602\\times10^{-19}} = ${sci(V * 1e-6)}$ V $= ${V}\\ \\mu$V`] };
    } },
    scgap: { lesson: "cmp-08", name: "BCS gap and isotope effect", make() {
      const Tc = pick([1.2, 3, 4.2, 7.2, 9.2]), Eg = 3.52 * 8.617e-5 * Tc * 1e3, M1 = pick([199, 200, 202]), M2 = M1 + pick([2, 4, 6]), T1 = pick([4.1, 4.2, 4.3]), T2 = T1 * Math.sqrt(M1 / M2);
      if (Math.random() < 0.5) return { prompt: `A superconductor has a critical temperature $T_c = ${Tc}$ K. Using the BCS result $E_g(0) = 3.52\\,kT_c$, find the energy gap at zero temperature in meV. (Take $k = 8.617\\times10^{-5}$ eV/K.)`, steps: [
        `$kT_c = 8.617\\times10^{-5}\\cdot${Tc} = ${sci(8.617e-5 * Tc)}$ eV $= ${sig(8.617e-2 * Tc)}$ meV.`, `Answer: $E_g = 3.52\\cdot${sig(8.617e-2 * Tc)} ${sigEq(Eg)}$ meV`] };
      return { prompt: `A mercury isotope of mass number $${M1}$ has a critical temperature of $${T1}$ K. Using the isotope effect $T_c \\propto M^{-1/2}$, find the critical temperature of the isotope of mass number $${M2}$.`, steps: [
        `$\\dfrac{T_c(${M2})}{T_c(${M1})} = \\sqrt{\\dfrac{${M1}}{${M2}}} = \\sqrt{${sig(M1 / M2)}} = ${sig(Math.sqrt(M1 / M2))}$.`,
        `Answer: $T_c = ${T1}\\cdot${sig(Math.sqrt(M1 / M2))} ${sigEq(T2)}$ K`] };
    } },

    // ---------- Math 10–12 ----------
    tenscontract: { lesson: "math-10", name: "Index contraction (δ, ε)", make() {
      const d = pick([2, 3, 4]), c = R(2, 5);
      return { prompt: `In $${d}$ dimensions, evaluate the contracted tensor expression $${c}\\,\\delta_{ij}\\delta_{jk}\\delta_{ki}$.`, steps: [
        `$\\delta_{ij}\\delta_{jk} = \\delta_{ik}$.`,
        `$\\delta_{ik}\\delta_{ki} = \\delta_{ii} = ${d}$.`,
        `Answer: $${c} \\times ${d} = ${c * d}$`] };
    } },
    errprop: { lesson: "math-11", name: "Error propagation", make() {
      const a = R(1, 3), b = R(1, 3), ex = pick([1, 2, 3]), ey = pick([1, 2, 3]);
      const tot = Math.sqrt((a * ex) ** 2 + (b * ey) ** 2);
      return { prompt: `A quantity $f = x^${a}/y^${b}$ is computed from measurements with uncertainties $\\sigma_x/x = ${ex}\\%$ and $\\sigma_y/y = ${ey}\\%$. Find the percentage uncertainty in $f$.`, steps: [
        `$\\left(\\dfrac{\\sigma_f}{f}\\right)^2 = \\left(${a}\\dfrac{\\sigma_x}{x}\\right)^2 + \\left(${b}\\dfrac{\\sigma_y}{y}\\right)^2 = (${a * ex}\\%)^2 + (${b * ey}\\%)^2 = ${(a * ex) ** 2 + (b * ey) ** 2}\\%^2$.`,
        `Answer: $\\dfrac{\\sigma_f}{f} ${sigEq(tot)}\\%$`] };
    } },
    nrstep: { lesson: "math-12", name: "Newton–Raphson step", make() {
      const a = pick([2, 3, 5, 7, 10]), x0 = pick([1, 2, 3]);
      const x1 = x0 - (x0 * x0 - a) / (2 * x0);
      return { prompt: `Perform one Newton–Raphson step for $f(x) = x^2 - ${a} = 0$ starting from $x_0 = ${x0}$.`, steps: [
        `$f'(x) = 2x$, so $x_1 = x_0 - \\dfrac{x_0^2 - ${a}}{2x_0}$.`,
        `Answer: $x_1 = ${x0} - \\dfrac{${x0 * x0 - a}}{${2 * x0}} ${sigEq(x1)}$`] };
    } },

    // ---------- Classical 2.05–2.07 ----------
    normalmodes: { lesson: "mech-05", name: "Coupled oscillator normal modes", make() {
      const k = R(1, 4), kp = R(1, 4);
      return { prompt: `Two equal masses $m$ are attached to rigid walls by springs of constant $k = ${k}\\,\\text{N/m}$ and coupled to each other by a spring $k' = ${kp}\\,\\text{N/m}$. Find $\\omega_1^2$ and $\\omega_2^2$ in units of $1/m$.`, steps: [
        `In-phase mode (coupling spring unstretched): $\\omega_1^2 = k/m = ${k}/m$.`,
        `Out-of-phase mode: $\\omega_2^2 = (k + 2k')/m = (${k} + ${2 * kp})/m = ${k + 2 * kp}/m$.`,
        `Answer: $\\omega_1^2 = ${k}/m,\\ \\omega_2^2 = ${k + 2 * kp}/m$`] };
    } },
    coriolis: { lesson: "mech-06", name: "Coriolis acceleration", make() {
      const v = pick([10, 20, 50, 100]), lat = pick([30, 45, 60]);
      const om = 7.292e-5, a = 2 * om * v * Math.sin((lat * Math.PI) / 180);
      return { prompt: `A projectile moves horizontally at $v = ${v}\\ \\text{m/s}$ at latitude $${lat}^\\circ\\text{N}$. Find the magnitude of its horizontal Coriolis acceleration ($\\Omega_\\oplus = 7.292\\times10^{-5}\\ \\text{rad/s}$).`, steps: [
        `$a_C = 2\\Omega_\\oplus v\\sin\\lambda = 2(7.292\\times10^{-5})(${v})\\sin ${lat}^\\circ$.`,
        `Answer: $a_C ${sigEq(a * 1e3)}\\times10^{-3}\\ \\text{m/s}^2$`] };
    } },
    reldecay: { lesson: "mech-07", name: "Two-body relativistic decay", make() {
      const [M, m] = pick([[140, 106], [494, 106], [494, 140], [938, 106], [938, 140]]);
      const E = (M * M - m * m) / (2 * M);
      return { prompt: `A particle of rest mass $M = ${M}\\ \\text{MeV}/c^2$ decays at rest into a particle of mass $m = ${m}\\ \\text{MeV}/c^2$ and a massless neutrino. Find the neutrino energy $E_\\nu$.`, steps: [
        `$(P_M - P_\\nu)^2 = P_m^2 \\implies M^2 - 2ME_\\nu = m^2$.`,
        `Answer: $E_\\nu = \\dfrac{${M}^2 - ${m}^2}{2(${M})} ${sigEq(E)}\\ \\text{MeV}$`] };
    } },

    // ---------- Electromagnetism 3.02–3.09 ----------
    imagesphere: { lesson: "em-02", name: "Method of images (grounded sphere)", make() {
      const n = pick([2, 3, 4, 5]), q = R(2, 9);
      return { prompt: `A point charge $q = ${q}\\ \\mu\\text{C}$ is placed at distance $d = ${n}R$ from the centre of a grounded conducting sphere of radius $R$. Find the image charge $q'$ and its distance $d'$ from the centre (in terms of $R$).`, steps: [
        `$q' = -\\dfrac{R}{d}q = -\\dfrac{${q}}{${n}} ${sigEq(-q / n)}\\ \\mu\\text{C}$.`,
        `Answer: $q' = -${frac(q, n)}\\ \\mu\\text{C}$ at $d' = \\dfrac{R^2}{d} = \\dfrac{R}{${n}}$`] };
    } },
    amperewire: { lesson: "em-03", name: "Ampère's law inside a thick wire", make() {
      const I = pick([4, 8, 10, 12]), Rw = pick([2, 4]), r = Rw / 2;
      const B = (2e-7 * I * r * 1e-3) / ((Rw * 1e-3) ** 2);
      return { prompt: `A long straight cylindrical wire of radius $R = ${Rw}$ mm carries a uniform current $I = ${I}$ A. Find the magnetic field $B$ at $r = ${r}$ mm inside the wire.`, steps: [
        `$B(r) = \\dfrac{\\mu_0 I r}{2\\pi R^2}$.`,
        `Answer: $B = \\dfrac{2\\times10^{-7}\\cdot${I}\\cdot${r}\\times10^{-3}}{(${Rw}\\times10^{-3})^2} ${sigEq(B * 1e3)}\\ \\text{mT}$`] };
    } },
    dielecinterf: { lesson: "em-04", name: "Electric field refraction at dielectric interface", make() {
      const e1 = R(1, 3), e2 = R(2, 6), t1 = pick([30, 45, 60]);
      const t2 = (Math.atan((e2 / e1) * Math.tan((t1 * Math.PI) / 180)) * 180) / Math.PI;
      return { prompt: `An electric field in medium $\\varepsilon_{r1} = ${e1}$ strikes a charge-free interface with $\\varepsilon_{r2} = ${e2}$ at $\\theta_1 = ${t1}^\\circ$ to the normal. Find $\\theta_2$.`, steps: [
        `$\\dfrac{\\tan\\theta_1}{\\tan\\theta_2} = \\dfrac{\\varepsilon_{r1}}{\\varepsilon_{r2}} \\implies \\tan\\theta_2 = \\dfrac{${e2}}{${e1}}\\tan ${t1}^\\circ$.`,
        `Answer: $\\theta_2 ${sigEq(t2)}^\\circ$`] };
    } },
    poyntingflux: { lesson: "em-05", name: "Wave intensity & peak fields", make() {
      const E0 = pick([10, 30, 60, 100]), c = 3e8, eps0 = 8.854e-12;
      const I = 0.5 * c * eps0 * E0 * E0;
      return { prompt: `A plane EM wave in vacuum has electric field amplitude $E_0 = ${E0}$ V/m. Find its time-averaged intensity $I = \\langle S\\rangle$ and magnetic field amplitude $B_0$.`, steps: [
        `$B_0 = E_0/c = ${E0}/(3\\times10^8) ${sigEq((E0 / c) * 1e9)}\\ \\text{nT}$.`,
        `Answer: $I = \\frac{1}{2}c\\varepsilon_0 E_0^2 ${sigEq(I)}\\ \\text{W/m}^2$, $B_0 ${sigEq((E0 / c) * 1e9)}$ nT`] };
    } },
    skindepth: { lesson: "em-06", name: "Skin depth in a conductor", make() {
      const fMHz = pick([1, 4, 10, 100]), sigm = pick([5.8e7, 3.5e7]), mu0 = 4 * Math.PI * 1e-7;
      const d = Math.sqrt(2 / (mu0 * 2 * Math.PI * fMHz * 1e6 * sigm));
      return { prompt: `Find the skin depth $\\delta$ at $f = ${fMHz}$ MHz in a non-magnetic metal of conductivity $\\sigma = ${sci(sigm, 2)}$ S/m.`, steps: [
        `$\\delta = \\sqrt{\\dfrac{2}{\\mu_0 (2\\pi f)\\sigma}}$.`,
        `Answer: $\\delta ${sigEq(d * 1e6)}\\ \\mu\\text{m}$`] };
    } },
    waveguidecut: { lesson: "em-07", name: "Rectangular waveguide cut-off", make() {
      const a = pick([1.5, 3, 5, 6]);
      const f10 = 3e8 / (2 * a * 1e-2);
      return { prompt: `Find the cut-off frequency $f_{10}$ of the dominant $\\text{TE}_{10}$ mode in a rectangular air-filled waveguide of width $a = ${a}$ cm.`, steps: [
        `$f_{10} = \\dfrac{c}{2a}$.`,
        `Answer: $f_{10} = \\dfrac{3\\times10^8}{2(${a}\\times10^{-2})} ${sigEq(f10 / 1e9)}$ GHz`] };
    } },
    dipolerad: { lesson: "em-08", name: "Dipole radiation scaling", make() {
      const k = pick([2, 3, 4]);
      return { prompt: `If the oscillation frequency of an electric dipole is increased by a factor of $${k}$ (at fixed dipole amplitude $p_0$), by what factor does the radiated power increase?`, steps: [
        `$\\langle P\\rangle = \\dfrac{\\mu_0 p_0^2 \\omega^4}{12\\pi c} \\propto \\omega^4$.`,
        `Answer: factor of $${k}^4 = ${k ** 4}$`] };
    } },
    eminvariant: { lesson: "em-09", name: "EM Lorentz invariant", make() {
      const E = pick([3, 5, 10]), cB = pick([2, 4, 6]);
      const inv = E * E - cB * cB;
      return { prompt: `In an inertial frame, $E = ${E}\\times10^6$ V/m and $cB = ${cB}\\times10^6$ V/m with $\\mathbf E\\perp\\mathbf B$. Determine whether a frame exists where $\\mathbf B'=0$ or $\\mathbf E'=0$.`, steps: [
        `Compute $E^2 - c^2 B^2 = (${E}^2 - ${cB}^2)\\times10^{12} = ${inv}\\times10^{12}$.`,
        inv > 0 ? `Since $E^2 - c^2 B^2 > 0$ and $\\mathbf E\\cdot\\mathbf B = 0$, a frame exists with $\\mathbf B' = 0$.` : inv < 0 ? `Since $E^2 - c^2 B^2 < 0$ and $\\mathbf E\\cdot\\mathbf B = 0$, a frame exists with $\\mathbf E' = 0$.` : `Since $E^2 - c^2 B^2 = 0$, $E' = cB'$ in every frame (radiation-like).`] };
    } },

    // ---------- Quantum Mechanics 4.07–4.10 ----------
    hydnodes: { lesson: "qm-07", name: "Hydrogen energy, degeneracy & nodes", make() {
      const n = R(2, 5), l = R(0, n - 1), Z = pick([1, 2, 3]);
      const En = (-13.6 * Z * Z) / (n * n);
      return { prompt: `For a hydrogenic ion with $Z = ${Z}$ in the $(n=${n},\\ \\ell=${l})$ state, find the energy $E_n$, total degeneracy of level $n$ (without spin), and number of radial nodes.`, steps: [
        `$E_n = -\\dfrac{13.6\\cdot${Z}^2}{${n}^2} ${sigEq(En)}$ eV.`,
        `Degeneracy (no spin) $= n^2 = ${n * n}$. Radial nodes $= n - \\ell - 1 = ${n - l - 1}$.`] };
    } },
    varho: { lesson: "qm-08", name: "Variational bound", make() {
      const a = pick([1, 2, 4]), b = pick([2, 8, 18]);
      const Emin = 2 * Math.sqrt(a * b);
      return { prompt: `A trial wave function gives $E(\\alpha) = ${a}\\alpha + \\dfrac{${b}}{\\alpha}$ (in natural units). Find the optimal $\\alpha$ and variational minimum $E_{\\min}$.`, steps: [
        `$\\dfrac{dE}{d\\alpha} = ${a} - \\dfrac{${b}}{\\alpha^2} = 0 \\implies \\alpha = \\sqrt{${b / a}} ${sigEq(Math.sqrt(b / a))}$.`,
        `Answer: $E_{\\min} = 2\\sqrt{${a}\\cdot${b}} ${sigEq(Emin)}$`] };
    } },
    wkbbox: { lesson: "qm-09", name: "WKB quantisation", make() {
      const n = R(0, 5), hw = pick([2, 4, 6]);
      return { prompt: `Using the WKB quantisation rule for two soft turning points, find the $n = ${n}$ energy level of a 1-D harmonic oscillator with $\\hbar\\omega = ${hw}$ eV.`, steps: [
        `$\\int_{-x_0}^{x_0} p(x)\\,dx = \\frac{\\pi E}{\\omega} = \\left(n + \\frac12\\right)\\pi\\hbar$.`,
        `Answer: $E_${n} = (${n} + 0.5)\\cdot${hw} = ${(n + 0.5) * hw}$ eV`] };
    } },
    bornruth: { lesson: "qm-10", name: "Momentum transfer in elastic scattering", make() {
      const k = pick([2, 4, 5]), th = pick([60, 90, 120, 180]);
      const q = 2 * k * Math.sin((th * Math.PI) / 360);
      return { prompt: `A particle with wave number $k = ${k}\\ \\text{\\AA}^{-1}$ scatters elastically through $\\theta = ${th}^\\circ$. Find the momentum transfer wave number $q$.`, steps: [
        `$q = 2k\\sin(\\theta/2) = 2(${k})\\sin(${th / 2}^\\circ)$.`,
        `Answer: $q ${sigEq(q)}\\ \\text{\\AA}^{-1}$`] };
    } },

    // ---------- Stat Physics 5.03–5.08 ----------
    boltzS: { lesson: "th-03", name: "Boltzmann entropy of a two-level system", make() {
      const N = R(4, 8), k = R(1, 3);
      let C = 1; for (let i = 0; i < k; i++) C = (C * (N - i)) / (i + 1);
      return { prompt: `A system of $${N}$ distinguishable spins has $${k}$ pointing up and $${N - k}$ pointing down. Find the number of microstates $\\Omega$ and entropy $S/k_B$.`, steps: [
        `$\\Omega = \\binom{${N}}{${k}} = ${C}$.`,
        `Answer: $S/k_B = \\ln(${C}) ${sigEq(Math.log(C))}$`] };
    } },
    partfunc: { lesson: "th-04", name: "Canonical partition function (2-level)", make() {
      const eps = pick([1, 2]), T = pick([1, 2]);
      const Z = 1 + Math.exp(-eps / T), E = eps / (Math.exp(eps / T) + 1);
      return { prompt: `A two-level system has energies $0$ and $\\varepsilon = ${eps}$ (with $k_B T = ${T}$). Find $Z$ and $\\langle E\\rangle$.`, steps: [
        `$Z = 1 + e^{-${eps}/${T}} ${sigEq(Z)}$.`,
        `Answer: $\\langle E\\rangle = \\dfrac{\\varepsilon}{e^{\\varepsilon/k_B T} + 1} ${sigEq(E)}$`] };
    } },
    fermiocc: { lesson: "th-05", name: "Fermi–Dirac occupation", make() {
      const x = pick([1, 2, 3]);
      const f = 1 / (Math.exp(x) + 1);
      return { prompt: `Find the Fermi–Dirac occupation probability $f(\\varepsilon)$ at energy $\\varepsilon - \\mu = ${x}\\,k_B T$.`, steps: [
        `$f(\\varepsilon) = \\dfrac{1}{e^${x} + 1}$.`,
        `Answer: $f(\\varepsilon) ${sigEq(f)}$`] };
    } },
    becfrac: { lesson: "th-06", name: "BEC ground-state fraction", make() {
      const ratio = pick([0.25, 0.5, 0.64, 0.81]);
      const frac0 = 1 - Math.pow(ratio, 1.5);
      return { prompt: `An ideal 3-D Bose gas is cooled to $T = ${ratio}\\,T_c$. What fraction $N_0/N$ of bosons is in the ground state?`, steps: [
        `$\\dfrac{N_0}{N} = 1 - \\left(\\dfrac{T}{T_c}\\right)^{3/2} = 1 - (${ratio})^{3/2}$.`,
        `Answer: $N_0/N ${sigEq(frac0)}$`] };
    } },
    clausius: { lesson: "th-07", name: "Clausius–Clapeyron slope", make() {
      const L = pick([2000, 3000]), T = pick([300, 373]), dv = pick([0.5, 1.0]);
      return { prompt: `A first-order transition at $T = ${T}$ K has latent heat $L = ${L}$ J/kg and volume change $\\Delta v = ${dv}\\ \\text{m}^3/\\text{kg}$. Find $dP/dT$.`, steps: [
        `$\\dfrac{dP}{dT} = \\dfrac{L}{T\\,\\Delta v} = \\dfrac{${L}}{${T}\\cdot${dv}}$.`,
        `Answer: $\\dfrac{dP}{dT} ${sigEq(L / (T * dv))}$ Pa/K`] };
    } },
    maxwellspeeds: { lesson: "th-08", name: "Random walk RMS displacement", make() {
      const N = pick([100, 400, 900, 1600]), a = pick([1, 2, 5]);
      return { prompt: `A 1-D random walker takes $N = ${N}$ unbiased steps of length $a = ${a}$ nm. Find the RMS displacement $x_{\\text{rms}}$.`, steps: [
        `$\\langle x^2\\rangle = N a^2 \\implies x_{\\text{rms}} = \\sqrt{N}\\,a$.`,
        `Answer: $x_{\\text{rms}} = \\sqrt{${N}}\\cdot${a} = ${Math.sqrt(N) * a}$ nm`] };
    } },

    // ---------- Electronics & Experimental 6.01–6.06 ----------
    zenerreg: { lesson: "elec-01", name: "Zener regulator current", make() {
      const Vin = pick([15, 18, 20]), Vz = pick([5, 6, 9]), Rs = pick([100, 200]), Rl = pick([500, 1000]);
      if ((Vin - Vz) / Rs <= Vz / Rl) return GEN.zenerreg.make(); // the Zener must actually be in breakdown
      const Is = (Vin - Vz) / Rs, Il = Vz / Rl, Iz = Is - Il;
      return { prompt: `In a Zener regulator, $V_{\\text{in}} = ${Vin}$ V, $V_Z = ${Vz}$ V, $R_S = ${Rs}\\ \\Omega$, and load $R_L = ${Rl}\\ \\Omega$. Find the Zener current $I_Z$ in mA.`, steps: [
        `$I_S = \\dfrac{${Vin} - ${Vz}}{${Rs}} = ${sig(Is * 1e3)}$ mA; $I_L = \\dfrac{${Vz}}{${Rl}} = ${sig(Il * 1e3)}$ mA.`,
        `Answer: $I_Z = I_S - I_L ${sigEq(Iz * 1e3)}$ mA`] };
    } },
    opampgain: { lesson: "elec-02", name: "Op-amp inverting & non-inverting gain", make() {
      const R1 = pick([1, 2, 5]), Rf = pick([10, 20, 50]), inv = Math.random() < 0.5;
      return { prompt: `An ideal op-amp has $R_{\\text{in}} = ${R1}\\ \\text{k}\\Omega$ and $R_f = ${Rf}\\ \\text{k}\\Omega$ in a ${inv ? "inverting" : "non-inverting"} configuration. Find the closed-loop voltage gain $A_v$.`, steps: [
        inv ? `$A_v = -\\dfrac{R_f}{R_{\\text{in}}} = -\\dfrac{${Rf}}{${R1}} = ${-Rf / R1}$.` : `$A_v = 1 + \\dfrac{R_f}{R_{\\text{in}}} = 1 + \\dfrac{${Rf}}{${R1}} = ${1 + Rf / R1}$.`] };
    } },
    ripplecnt: { lesson: "elec-03", name: "Ripple counter division", make() {
      const n = R(3, 6), f = pick([64, 128, 256, 512]);
      return { prompt: `A $${n}$-bit binary ripple counter is clocked at $f_{\\text{clk}} = ${f}$ kHz. Find the output frequency of the MSB flip-flop.`, steps: [
        `An $n$-bit counter divides frequency by $2^n = 2^${n} = ${2 ** n}$.`,
        `Answer: $f_{\\text{out}} = \\dfrac{${f}}{${2 ** n}} ${sigEq(f / 2 ** n)}$ kHz`] };
    } },
    astable555: { lesson: "elec-04", name: "555 astable frequency", make() {
      const Ra = pick([1, 2]), Rb = pick([2, 4]), C = pick([1, 10]);
      const f = 1.44 / ((Ra + 2 * Rb) * 1e3 * C * 1e-6);
      return { prompt: `A 555 timer in astable mode uses $R_A = ${Ra}\\ \\text{k}\\Omega$, $R_B = ${Rb}\\ \\text{k}\\Omega$, and $C = ${C}\\ \\mu\\text{F}$. Find its oscillation frequency $f$.`, steps: [
        `$f = \\dfrac{1.44}{(R_A + 2R_B)C} = \\dfrac{1.44}{(${Ra + 2 * Rb}\\times10^3)(${C}\\times10^{-6})}$.`,
        `Answer: $f ${sigEq(f)}$ Hz`] };
    } },
    chisquare: { lesson: "elec-05", name: "Reduced chi-square", make() {
      const chi2 = pick([8, 12, 18, 25]), n = pick([10, 12, 15]), p0 = pick([2, 3]);
      return { prompt: `A fit of $${p0}$ parameters to $${n}$ data points yields $\\chi^2 = ${chi2}$. Find the degrees of freedom $\\nu$ and reduced $\\chi^2_\\nu$.`, steps: [
        `$\\nu = n - p = ${n} - ${p0} = ${n - p0}$.`,
        `Answer: $\\chi^2_\\nu = \\dfrac{${chi2}}{${n - p0}} ${sigEq(chi2 / (n - p0))}$`] };
    } },
    gmdead: { lesson: "elec-06", name: "GM counter dead-time correction", make() {
      const nobs = pick([1000, 2000]), tau = pick([100, 200]);
      const ntrue = nobs / (1 - nobs * tau * 1e-6);
      return { prompt: `A GM counter with dead time $\\tau_d = ${tau}\\ \\mu\\text{s}$ records $n_{\\text{obs}} = ${nobs}$ counts/s. Find the true count rate $n_{\\text{true}}$.`, steps: [
        `$n_{\\text{true}} = \\dfrac{n_{\\text{obs}}}{1 - n_{\\text{obs}}\\tau_d} = \\dfrac{${nobs}}{1 - ${sig(nobs * tau * 1e-6)}}$.`,
        `Answer: $n_{\\text{true}} ${sigEq(ntrue)}$ counts/s`] };
    } },

    // ---------- Atomic & Molecular 7.01–7.06 ----------
    fslevels: { lesson: "amo-01", name: "Spin–orbit splitting ⟨L·S⟩", make() {
      const L = pick([1, 2]), S = 0.5, J = pick([L - 0.5, L + 0.5]);
      const val = 0.5 * (J * (J + 1) - L * (L + 1) - S * (S + 1));
      return { prompt: `Evaluate $\\langle\\mathbf L\\cdot\\mathbf S\\rangle/\\hbar^2$ for a state with $L = ${L}$, $S = 1/2$, and $J = ${J}$.`, steps: [
        `$\\langle\\mathbf L\\cdot\\mathbf S\\rangle/\\hbar^2 = \\frac12[J(J+1) - L(L+1) - S(S+1)]$.`,
        `Answer: $${val}$`] };
    } },
    landeg: { lesson: "amo-02", name: "Landé g-factor", make() {
      const L = pick([1, 2]), S = 0.5, J = pick([L - 0.5, L + 0.5]);
      const g = 1 + (J * (J + 1) + S * (S + 1) - L * (L + 1)) / (2 * J * (J + 1));
      return { prompt: `Compute the Landé $g$-factor $g_J$ for a state with $L = ${L}$, $S = 1/2$, and $J = ${J}$.`, steps: [
        `$g_J = 1 + \\dfrac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)}$.`,
        `Answer: $g_J ${sigEq(g)}$`] };
    } },
    hundrule: { lesson: "amo-03", name: "Hund's rule ground term", make() {
      const cfg = pick([["p^2", "^3P_0"], ["p^3", "^4S_{3/2}"], ["p^4", "^3P_2"], ["d^1", "^2D_{3/2}"], ["d^2", "^3F_2"]]);
      return { prompt: `Find the ground-state spectroscopic term symbol $^{2S+1}L_J$ for the electronic configuration $${cfg[0]}$.`, steps: [
        `Apply Hund's rules: maximise $S$, maximise $L$, then $J = |L-S|$ (less than half-full) or $L+S$ (more than half-full).`,
        `Answer: $${cfg[1]}$`] };
    } },
    rotspacing: { lesson: "amo-04", name: "Rotational spectrum transition", make() {
      const B = pick([4, 6, 10, 12]), J = R(0, 4);
      return { prompt: `A diatomic molecule has rotational constant $B = ${B}\\ \\text{cm}^{-1}$. Find the wavenumber of the $J = ${J} \\to ${J + 1}$ pure rotational transition.`, steps: [
        `$\\bar\\nu(J \\to J+1) = 2B(J+1) = 2(${B})(${J + 1})$.`,
        `Answer: $${2 * B * (J + 1)}\\ \\text{cm}^{-1}$`] };
    } },
    ramanline: { lesson: "amo-05", name: "Pure rotational Raman lines", make() {
      const nu0 = 20000, B = pick([2, 5, 10]);
      return { prompt: `A diatomic molecule with $B = ${B}\\ \\text{cm}^{-1}$ is illuminated at $\\bar\\nu_0 = ${nu0}\\ \\text{cm}^{-1}$. Find the position of the first Stokes rotational Raman line and the spacing between subsequent lines.`, steps: [
        `First Stokes line ($J=0 \\to 2$): $\\bar\\nu_0 - 6B = ${nu0} - ${6 * B} = ${nu0 - 6 * B}\\ \\text{cm}^{-1}$.`,
        `Answer: first line at $${nu0 - 6 * B}\\ \\text{cm}^{-1}$, spacing $4B = ${4 * B}\\ \\text{cm}^{-1}$`] };
    } },
    einsteinab: { lesson: "amo-06", name: "Spontaneous vs stimulated emission ratio", make() {
      const x = pick([1, 2, 4]);
      return { prompt: `In thermal equilibrium at $h\\nu = ${x}\\,k_B T$, what is the ratio of spontaneous emission rate to stimulated emission rate $A_{21} / [B_{21}\\rho(\\nu)]$?`, steps: [
        `$\\dfrac{A_{21}}{B_{21}\\rho(\\nu)} = e^{h\\nu/k_B T} - 1 = e^${x} - 1$.`,
        `Answer: $${sig(Math.exp(x) - 1)}$`] };
    } },

    // ---------- Nuclear & Particle 9.03–9.08 ----------
    rotband: { lesson: "np-03", name: "Nuclear rotational band", make() {
      const E2 = pick([45, 60, 90, 120]), J = pick([4, 6]);
      const EJ = (E2 * J * (J + 1)) / 6;
      return { prompt: `In a deformed even–even nucleus, the first $2^+$ rotational state is at $E(2^+) = ${E2}$ keV. Predict the energy of the $${J}^+$ state.`, steps: [
        `$E(J) \\propto J(J+1) \\implies E(${J}^+) = \\dfrac{${J}\\cdot${J + 1}}{2\\cdot 3} E(2^+)$.`,
        `Answer: $E(${J}^+) = ${EJ}$ keV`] };
    } },
    parallelhalves: { lesson: "np-04", name: "Parallel decay half-life", make() {
      const T1 = pick([6, 10, 12]), T2 = pick([12, 15, 30]);
      const Teff = (T1 * T2) / (T1 + T2);
      return { prompt: `A nuclide decays by two competing modes with partial half-lives $T_1 = ${T1}$ h and $T_2 = ${T2}$ h. Find its effective half-life.`, steps: [
        `$\\dfrac{1}{T_{\\text{eff}}} = \\dfrac{1}{${T1}} + \\dfrac{1}{${T2}}$.`,
        `Answer: $T_{\\text{eff}} = \\dfrac{${T1 * T2}}{${T1 + T2}} ${sigEq(Teff)}$ h`] };
    } },
    alphake: { lesson: "np-05", name: "Alpha kinetic energy from Q-value", make() {
      const A = pick([212, 226, 238]), Q = pick([5.0, 6.0, 8.0]);
      const Ka = ((A - 4) / A) * Q;
      return { prompt: `A nucleus of mass number $A = ${A}$ undergoes $\\alpha$ decay with $Q_\\alpha = ${Q}$ MeV. Find the kinetic energy $K_\\alpha$ of the $\\alpha$ particle.`, steps: [
        `$K_\\alpha = \\dfrac{A - 4}{A} Q_\\alpha = \\dfrac{${A - 4}}{${A}} \\cdot ${Q}$.`,
        `Answer: $K_\\alpha ${sigEq(Ka)}$ MeV`] };
    } },
    nthreshold: { lesson: "np-06", name: "Endothermic threshold energy", make() {
      const ma = pick([1, 4]), MX = pick([12, 14, 16]), Qm = pick([1.5, 2.5, 4.0]);
      const Kth = Qm * (1 + ma / MX);
      return { prompt: `For an endothermic nuclear reaction with $Q = -${Qm}$ MeV, projectile mass $m_a = ${ma}$ u, and stationary target $M_X = ${MX}$ u, find the threshold kinetic energy $K_{\\text{th}}$.`, steps: [
        `$K_{\\text{th}} = -Q\\left(1 + \\dfrac{m_a}{M_X}\\right) = ${Qm}\\left(1 + \\dfrac{${ma}}{${MX}}\\right)$.`,
        `Answer: $K_{\\text{th}} ${sigEq(Kth)}$ MeV`] };
    } },
    gmnishijima: { lesson: "np-07", name: "Gell-Mann–Nishijima strangeness", make() {
      const p = pick([["\\Sigma^+", 1, 1, 1, -1], ["\\Xi^-", -1, 1, -0.5, -2], ["K^+", 1, 0, 0.5, 1]]);
      return { prompt: `Given charge $Q = ${p[1]}$, baryon number $B = ${p[2]}$, and isospin $I_3 = ${p[3]}$ for $${p[0]}$, find its strangeness $S$.`, steps: [
        `$Q = I_3 + \\dfrac{B + S}{2} \\implies S = 2(Q - I_3) - B$.`,
        `Answer: $S = ${p[4]}$`] };
    } },
    quarkcharge: { lesson: "np-08", name: "Quark content & charge", make() {
      const h = pick([["\\Delta^{++}", "uuu", "+2"], ["\\Omega^-", "sss", "-1"], ["\\pi^+", "u\\bar d", "+1"], ["K^-", "s\\bar u", "-1"]]);
      return { prompt: `Verify the electric charge of $${h[0]}$ from its quark content $${h[1]}$.`, steps: [
        `Recall $Q(u) = +2/3,\\ Q(d) = Q(s) = -1/3$ (opposite for antiquarks).`,
        `Answer: total charge $= ${h[2]}$`] };
    } },

    // ---------- Higher Secondary 0.03–0.08 ----------
    moi_axis: { lesson: "hs-03", name: "Parallel-axis moment of inertia", make() {
      const M = pick([2, 3, 4]), R0 = pick([1, 2]);
      return { prompt: `A uniform solid disc of mass $M = ${M}$ kg and radius $R = ${R0}$ m rotates about an axis perpendicular to the disc passing through its rim. Find $I$.`, steps: [
        `$I_{\\text{cm}} = \\frac12 MR^2 = \\frac12(${M})(${R0}^2) = ${0.5 * M * R0 * R0}\\ \\text{kg}\\cdot\\text{m}^2$.`,
        `By parallel axes: $I = I_{\\text{cm}} + MR^2 = \\frac32 MR^2 = ${1.5 * M * R0 * R0}\\ \\text{kg}\\cdot\\text{m}^2$.`] };
    } },
    rollrace: { lesson: "hs-04", name: "Rolling acceleration on an incline", make() {
      const b = pick([["solid sphere", 2 / 5], ["solid disc", 1 / 2], ["ring", 1]]);
      const a = (10 * 0.6) / (1 + b[1]);
      return { prompt: `A ${b[0]} rolls without slipping down a $37^\\circ$ incline ($\\sin 37^\\circ = 0.6$, $g = 10\\ \\text{m/s}^2$). Find its acceleration $a$.`, steps: [
        `$a = \\dfrac{g\\sin\\theta}{1 + k^2/R^2} = \\dfrac{6}{1 + ${sig(b[1])}}$.`,
        `Answer: $a ${sigEq(a)}\\ \\text{m/s}^2$`] };
    } },
    capenergy: { lesson: "hs-05", name: "Dielectric insertion energy", make() {
      const U0 = pick([10, 20, 40]), k = pick([2, 4, 5]), conn = Math.random() < 0.5;
      return { prompt: `A capacitor stores $U_0 = ${U0}\\ \\mu\\text{J}$. A dielectric slab ($\\kappa = ${k}$) is inserted while the battery is ${conn ? "connected ($V$ fixed)" : "disconnected ($Q$ fixed)"}. Find the new stored energy $U$.`, steps: [
        conn ? `With $V$ fixed, $U = \\kappa U_0 = ${k}\\cdot${U0} = ${k * U0}\\ \\mu\\text{J}$.` : `With $Q$ fixed, $U = U_0/\\kappa = ${U0}/${k} ${sigEq(U0 / k)}\\ \\mu\\text{J}$.`] };
    } },
    rcdecay: { lesson: "hs-06", name: "RC / RL time constant", make() {
      const R0 = pick([10, 20, 50]), C = pick([2, 4, 5]);
      return { prompt: `A capacitor $C = ${C}\\ \\mu\\text{F}$ discharges through $R = ${R0}\\ \\text{k}\\Omega$. Find the time constant $\\tau$ in ms.`, steps: [
        `$\\tau = RC = (${R0}\\times10^3)(${C}\\times10^{-6})$.`,
        `Answer: $\\tau = ${R0 * C}$ ms`] };
    } },
    lcrres: { lesson: "hs-07", name: "LCR resonance & Q-factor", make() {
      const L = pick([1, 4, 9]), C = pick([1, 4]), R0 = pick([10, 20]);
      const w0 = 1 / Math.sqrt(L * 1e-3 * C * 1e-6), Q = (1 / R0) * Math.sqrt((L * 1e-3) / (C * 1e-6));
      return { prompt: `A series LCR circuit has $R = ${R0}\\ \\Omega$, $L = ${L}$ mH, and $C = ${C}\\ \\mu\\text{F}$. Find $\\omega_0$ and the quality factor $Q$.`, steps: [
        `$\\omega_0 = \\dfrac{1}{\\sqrt{LC}} ${sigEq(w0)}$ rad/s.`,
        `Answer: $Q = \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}} ${sigEq(Q)}$`] };
    } },
    lcfreq: { lesson: "hs-08", name: "Critical damping resistance", make() {
      const L = pick([1, 4]), C = pick([1, 4, 25]);
      const Rc = 2 * Math.sqrt((L * 1e-3) / (C * 1e-6));
      return { prompt: `Find the critical damping resistance $R_c$ for a series LCR circuit with $L = ${L}$ mH and $C = ${C}\\ \\mu\\text{F}$.`, steps: [
        `$R_c = 2\\sqrt{L/C}$.`,
        `Answer: $R_c ${sigEq(Rc)}\\ \\Omega$`] };
    } },

    venn2: { lesson: "apt-02", name: "Inclusion–exclusion Venn problem (Part A)", make() {
      const tot = pick([50, 60, 80]), none = pick([5, 10]), either = tot - none;
      const both = R(3, 15), onlyA = R(10, either - both - 5), a = both + onlyA, b = either - onlyA;
      return { prompt: `In a group of $${tot}$ students, $${a}$ play chess, $${b}$ play carrom, and $${none}$ play neither. How many play both?`, steps: [
        `$A \\cup B = ${tot} - ${none} = ${tot - none}$.`,
        `Answer: $|A \\cap B| = ${a} + ${b} - ${tot - none} = ${both}$`] };
    } },
    wkbpower: { lesson: "qm-09", name: "WKB power-law energy scaling (Part C)", make() {
      const k = pick([1, 2, 4, 6]);
      return { prompt: `Using the WKB approximation, find how the energy levels $E_n$ of a 1-D potential $V(x) = c|x|^${k}$ scale with quantum number $n$ for large $n$.`, steps: [
        `Turning point $x_0 \\propto E^{1/${k}}$.`,
        `WKB integral $\\int_{-x_0}^{x_0}\\sqrt{2m(E - cx^${k})}\\,dx \\propto E^{1/2 + 1/${k}} = E^{${frac(k + 2, 2 * k)}} \\propto n$.`,
        `Answer: $E_n \\propto n^{${frac(2 * k, k + 2)}}$`] };
    } },
    pt2osc: { lesson: "qm-08", name: "2nd-order perturbation on HO (Part C)", make() {
      const al = pick([0.1, 0.2, 0.4]);
      return { prompt: `A 1-D harmonic oscillator of frequency $\\omega$ is perturbed by $H' = \\frac12 m\\alpha\\omega^2 x^2$ with $\\alpha = ${al}$. Find the $O(\\alpha^2)$ second-order shift $E_0^{(2)}/(\\hbar\\omega)$ to the ground state.`, steps: [
        `Exact $\\omega' = \\omega\\sqrt{1+\\alpha}$, so $E_0' = \\frac12\\hbar\\omega(1 + \\frac{\\alpha}{2} - \\frac{\\alpha^2}{8} + \\dots)$.`,
        `Answer: $E_0^{(2)} = -\\frac{1}{16}(${al})^2\\hbar\\omega = ${sig(-(al * al) / 16)}\\,\\hbar\\omega$`] };
    } },
    activefilt: { lesson: "elec-02", name: "Active low-pass op-amp corner frequency (Part C)", make() {
      const Rf = pick([10, 20, 50]), C = pick([10, 20, 50]);
      const fc = 1 / (2 * Math.PI * Rf * 1e3 * C * 1e-9);
      return { prompt: `An inverting active low-pass filter has feedback resistor $R_f = ${Rf}\\ \\text{k}\\Omega$ in parallel with $C_f = ${C}$ nF. Find its $-3$ dB cut-off frequency $f_c$.`, steps: [
        `$f_c = \\dfrac{1}{2\\pi R_f C_f} = \\dfrac{1}{2\\pi(${Rf}\\times10^3)(${C}\\times10^{-9})}$.`,
        `Answer: $f_c ${sigEq(fc)}$ Hz`] };
    } },
  });

  // ---------- General Aptitude (Part A) 10.01–10.03 ----------
  // `v` holds the drawn numbers and the answer, so that a test script can recheck them.
  const aRatio = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? `${n}` : `\\dfrac{${n}}{${d}}`; };
  const aFact = (n) => (n < 2 ? 1 : n * aFact(n - 1));
  const aChoose = (n, k) => aFact(n) / (aFact(k) * aFact(n - k));
  Object.assign(GEN, {
    pipeswork: { lesson: "apt-01", name: "Pipes and a leak (Part A)", make() {
      for (;;) {
        const a = R(2, 30), b = R(2, 30), leak = Math.random() < 0.5, c = R(5, 60);
        const num = leak ? a * b * c : a * b, den = leak ? b * c + a * c - a * b : a + b;
        if (a === b || den <= 0 || num / den > 60) continue;
        return { v: { a, b, c: leak ? c : 0, ans: num / den },
          prompt: `Pipe A alone fills an empty tank in $${a}$ hours and pipe B alone fills it in $${b}$ hours.${leak ? ` A leak at the bottom can empty the full tank in $${c}$ hours.` : ""} Both pipes are opened together${leak ? " while the leak is active" : ""}. How many hours does it take to fill the tank?`,
          steps: [
            `Net rate $= \\dfrac{1}{${a}} + \\dfrac{1}{${b}}${leak ? ` - \\dfrac{1}{${c}}` : ""} = ${aRatio(den, num)}$ tank per hour.`,
            `Answer: $T = ${aRatio(num, den)}$ hours.`] };
      }
    } },
    workdays: { lesson: "apt-01", name: "Men, days and hours (Part A)", make() {
      for (;;) {
        const m1 = R(4, 30), d1 = R(5, 30), h1 = R(5, 10), m2 = R(4, 40), h2 = R(5, 10);
        const d2 = (m1 * d1 * h1) / (m2 * h2);
        if (!Number.isInteger(d2) || m1 === m2 || d2 > 60) continue;
        return { v: { m1, d1, h1, m2, h2, ans: d2 },
          prompt: `$${m1}$ workers, each working $${h1}$ hours a day, complete a job in $${d1}$ days. In how many days will $${m2}$ workers, each working $${h2}$ hours a day, complete the same job? All workers work at the same rate.`,
          steps: [
            `Total work $= ${m1}\\times${d1}\\times${h1} = ${m1 * d1 * h1}$ worker-hours.`,
            `Answer: days $= \\dfrac{${m1 * d1 * h1}}{${m2}\\times${h2}} = ${d2}$.`] };
      }
    } },
    workleave: { lesson: "apt-01", name: "One worker leaves early (Part A)", make() {
      for (;;) {
        const a = R(6, 40), b = R(6, 40), k = R(2, 10);
        const num = a * b - k * (a + b); // remaining fraction of the work is num / (a·b)
        if (a === b || num <= 0) continue;
        return { v: { a, b, k, ans: num / a },
          prompt: `A alone can finish a piece of work in $${a}$ days and B alone in $${b}$ days. They start together, and A leaves after $${k}$ days. How many more days does B need to finish the work?`,
          steps: [
            `Work done together $= ${k}\\left(\\dfrac{1}{${a}} + \\dfrac{1}{${b}}\\right) = ${aRatio(k * (a + b), a * b)}$.`,
            `Work left $= ${aRatio(num, a * b)}$.`,
            `Answer: B needs $${aRatio(num, a * b)}\\times ${b} = ${aRatio(num, a)}$ days.`] };
      }
    } },
    succpct: { lesson: "apt-01", name: "Successive percentages and scaling (Part A)", make() {
      const kind = R(0, 2);
      if (kind === 0) {
        const p0 = 5 * R(1, 20), [what, k] = pick([["side of a square is increased", 2], ["radius of a circle is increased", 2], ["radius of a sphere is increased", 3], ["edge of a cube is increased", 3]]);
        const out = what.startsWith("side") ? "area" : what.includes("circle") ? "area" : "volume";
        const net = ((1 + p0 / 100) ** k - 1) * 100;
        return { v: { kind, p0, k, ans: net },
          prompt: `The ${what} by $${p0}\\%$. By what percentage does the ${out} increase?`,
          steps: [`Factor $= (1 + ${p0 / 100})^{${k}} = ${sig((1 + p0 / 100) ** k)}$.`, `Answer: increase $${sigEq(net)}\\%$.`] };
      }
      if (kind === 1) {
        const a = 5 * R(1, 12), b = 5 * R(1, 12), net = a - b - (a * b) / 100;
        return { v: { kind, a, b, ans: net },
          prompt: `The price of an article is first increased by $${a}\\%$ and then decreased by $${b}\\%$. What is the net percentage change in the price? Give an increase as positive and a decrease as negative.`,
          steps: [`Net $= a - b - \\dfrac{ab}{100} = ${a} - ${b} - \\dfrac{${a}\\times${b}}{100}$.`, `Answer: $${sigEq(net)}\\%$.`] };
      }
      const a = 5 * R(1, 20), cut = (100 * a) / (100 + a);
      return { v: { kind, a, ans: cut },
        prompt: `The price of rice increases by $${a}\\%$. By what percentage must a family reduce its consumption so that its expenditure on rice stays the same?`,
        steps: [`New consumption $= \\dfrac{100}{${100 + a}}$ of the old one.`, `Answer: reduction $= \\dfrac{${a}}{${100 + a}}\\times100 ${sigEq(cut)}\\%$.`] };
    } },
    avgspeed: { lesson: "apt-01", name: "Average speed: equal distance or equal time (Part A)", make() {
      const v1 = 5 * R(4, 24); let v2 = 5 * R(4, 24); if (v2 === v1) v2 += 10;
      const byTime = Math.random() < 0.35, va = byTime ? (v1 + v2) / 2 : (2 * v1 * v2) / (v1 + v2);
      return { v: { v1, v2, byTime, ans: va },
        prompt: byTime
          ? `A car travels at $${v1}$ km/h for the first half of the total time of a journey and at $${v2}$ km/h for the second half of the time. Find its average speed.`
          : `A car travels from town P to town Q at $${v1}$ km/h and returns along the same road at $${v2}$ km/h. Find its average speed for the round trip.`,
        steps: byTime
          ? [`The times are equal, so take the ordinary mean.`, `Answer: $\\dfrac{${v1} + ${v2}}{2} = ${sig(va)}$ km/h.`]
          : [`The distances are equal, so take the harmonic mean.`, `Answer: $\\dfrac{2\\times${v1}\\times${v2}}{${v1 + v2}} ${sigEq(va)}$ km/h.`] };
    } },
    trains: { lesson: "apt-01", name: "Two trains crossing (Part A)", make() {
      const L1 = 10 * R(8, 30), L2 = 10 * R(8, 30), v1 = 18 * R(3, 7), v2 = 18 * R(1, 2), opp = Math.random() < 0.5;
      const rel = (opp ? v1 + v2 : v1 - v2) * (5 / 18), t = (L1 + L2) / rel;
      return { v: { L1, L2, v1, v2, opp, ans: t },
        prompt: `Two trains of lengths $${L1}$ m and $${L2}$ m run on parallel tracks at $${v1}$ km/h and $${v2}$ km/h in ${opp ? "opposite directions" : "the same direction"}. How long do they take to cross each other completely, measured from the moment they meet?`,
        steps: [`Relative speed $= (${v1} ${opp ? "+" : "-"} ${v2})\\times\\tfrac{5}{18} = ${sig(rel)}$ m/s.`, `Answer: $t = \\dfrac{${L1} + ${L2}}{${sig(rel)}} ${sigEq(t)}$ s.`] };
    } },
    mixture: { lesson: "apt-01", name: "Dilution of a mixture (Part A)", make() {
      for (;;) {
        const x = R(10, 90), p0 = 5 * R(4, 18), q = 5 * R(2, 16), add = (x * (p0 - q)) / q;
        if (q >= p0) continue;
        return { v: { x, p0, q, ans: add },
          prompt: `A vessel contains $${x}$ litres of a solution that is $${p0}\\%$ alcohol by volume. How many litres of water must be added to make it $${q}\\%$ alcohol? Neglect any change of volume on mixing.`,
          steps: [`Alcohol stays $= ${x}\\times${p0 / 100} = ${sig((x * p0) / 100)}$ L.`, `New volume $= \\dfrac{${sig((x * p0) / 100)}}{${q / 100}} = ${sig((x * p0) / q)}$ L.`, `Answer: water added $${sigEq(add)}$ L.`] };
      }
    } },

    handshakes: { lesson: "apt-02", name: "Handshakes, diagonals and matches (Part A)", make() {
      const n = R(6, 60), kind = R(0, 2);
      const ans = [(n * (n - 1)) / 2, (n * (n - 3)) / 2, n * (n - 1)][kind];
      const prompt = [
        `At a meeting, each of the $${n}$ people present shakes hands exactly once with every other person. How many handshakes take place?`,
        `How many diagonals does a convex polygon with $${n}$ sides have?`,
        `In a league of $${n}$ teams, every team plays every other team twice. How many matches are played in all?`][kind];
      const step = [`$\\binom{${n}}{2} = \\dfrac{${n}\\times${n - 1}}{2}$.`, `$\\binom{${n}}{2} - ${n}$ (all segments minus the sides).`, `$2\\binom{${n}}{2} = ${n}\\times${n - 1}$.`][kind];
      return { v: { n, kind, ans }, prompt, steps: [step, `Answer: $${ans}$.`] };
    } },
    arrange: { lesson: "apt-02", name: "Arrangements with repeated letters (Part A)", make() {
      const word = pick(["LEVEL", "PHYSICS", "BALLOON", "TENSOR", "ATOM", "SPIN", "PROTON", "NEUTRON", "LASER", "BOSON", "OPTICS", "ENERGY", "MATTER", "COFFEE", "BANANA", "MOMENT", "VECTOR", "LATTICE", "ORBITAL", "PHOTON", "DIPOLE", "ENTROPY", "FERMION", "INERTIA"]);
      const count = {}; for (const ch of word) count[ch] = (count[ch] || 0) + 1;
      const rep = Object.values(count).filter((c) => c > 1);
      const ans = rep.reduce((t, c) => t / aFact(c), aFact(word.length));
      return { v: { word, ans },
        prompt: `In how many distinct ways can all the letters of the word ${word} be arranged in a row?`,
        steps: [`The word has $${word.length}$ letters. Repeated letters: ${Object.entries(count).filter(([, c]) => c > 1).map(([ch, c]) => `${ch} (${c} times)`).join(", ") || "none"}.`,
          `Answer: $\\dfrac{${word.length}!}{${rep.map((c) => c + "!").join("\\,") || "1"}} = ${ans}$.`] };
    } },
    twoballs: { lesson: "apt-02", name: "Two balls without replacement (Part A)", make() {
      const r = R(2, 12), b = R(2, 12), same = Math.random() < 0.5, n = r + b;
      const fav = same ? (r * (r - 1) + b * (b - 1)) / 2 : r * b, tot = (n * (n - 1)) / 2;
      return { v: { r, b, same, ans: fav / tot },
        prompt: `A bag contains $${r}$ red balls and $${b}$ blue balls. Two balls are drawn at random without replacement. What is the probability that they are of ${same ? "the same colour" : "different colours"}?`,
        steps: [`All pairs $= \\binom{${n}}{2} = ${tot}$.`, `Favourable pairs $= ${same ? `\\binom{${r}}{2} + \\binom{${b}}{2}` : `${r}\\times${b}`} = ${fav}$.`, `Answer: $${aRatio(fav, tot)}$.`] };
    } },
    dicesum: { lesson: "apt-02", name: "Sum of two dice (Part A)", make() {
      const s = R(3, 11), mode = R(0, 2), word = ["exactly", "at least", "at most"][mode];
      let fav = 0; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (mode === 0 ? i + j === s : mode === 1 ? i + j >= s : i + j <= s) fav++;
      return { v: { s, mode, ans: fav / 36 },
        prompt: `Two fair six-sided dice are thrown together. What is the probability that the sum of the two numbers is ${word} $${s}$?`,
        steps: [`There are $36$ equally likely ordered outcomes.`, `Outcomes with sum ${word} $${s}$: $${fav}$.`, `Answer: $${aRatio(fav, 36)}$.`] };
    } },
    committee: { lesson: "apt-02", name: "Committee with at least one woman (Part A)", make() {
      const m = R(3, 9), w = R(2, 7), k = R(2, 4);
      const all = aChoose(m + w, k), none = m >= k ? aChoose(m, k) : 0;
      return { v: { m, w, k, ans: all - none },
        prompt: `A committee of $${k}$ members is to be chosen from $${m}$ men and $${w}$ women. In how many ways can it be chosen if it must include at least one woman?`,
        steps: [`All committees $= \\binom{${m + w}}{${k}} = ${all}$.`, `Committees with no woman $= ${none}$.`, `Answer: $${all} - ${none} = ${all - none}$.`] };
    } },

    clockangle: { lesson: "apt-03", name: "Angle between clock hands (Part A)", make() {
      const H = R(1, 12), M = R(1, 59);
      const raw = Math.abs(30 * (H % 12) - 5.5 * M), ang = raw > 180 ? 360 - raw : raw;
      return { v: { H, M, ans: ang },
        prompt: `What is the smaller angle, in degrees, between the hour hand and the minute hand of a clock at $${H}{:}${String(M).padStart(2, "0")}$?`,
        steps: [`$\\theta = |30\\times${H % 12} - 5.5\\times${M}| = ${raw}^\\circ$.`, `Answer: $${ang}^\\circ$${raw > 180 ? ` (take $360^\\circ - ${raw}^\\circ$)` : ""}.`] };
    } },
    gpsum: { lesson: "apt-03", name: "Infinite geometric series (Part A)", make() {
      const a = R(2, 40), d = R(2, 9), n = R(1, d - 1), neg = Math.random() < 0.3;
      const num = a * d, den = neg ? d + n : d - n;
      const r = `${neg ? "-" : ""}${aRatio(n, d)}`;
      return { v: { a, n, d, neg, ans: num / den },
        prompt: `Find the sum of the infinite geometric series whose first term is $${a}$ and whose common ratio is $${r}$.`,
        steps: [`$S = \\dfrac{a}{1 - r}$, valid because $|r| \\lt 1$.`, `Answer: $S = ${aRatio(num, den)}$.`] };
    } },
    melt: { lesson: "apt-03", name: "Melting and recasting (Part A)", make() {
      for (;;) {
        const Rc = R(3, 18), H = R(4, 40), r = R(1, 6), count = (3 * Rc * Rc * H) / (4 * r * r * r);
        if (!Number.isInteger(count) || r >= Rc) continue;
        return { v: { Rc, H, r, ans: count },
          prompt: `A solid metal cylinder of radius $${Rc}$ cm and height $${H}$ cm is melted and recast into identical solid spheres of radius $${r}$ cm. How many spheres are obtained, assuming that no metal is lost?`,
          steps: [`$N = \\dfrac{\\pi R^2 H}{\\frac43\\pi r^3} = \\dfrac{3\\times${Rc}^2\\times${H}}{4\\times${r}^3}$.`, `Answer: $N = ${count}$.`] };
      }
    } },
    newmean: { lesson: "apt-03", name: "Average after a change (Part A)", make() {
      for (;;) {
        const n = R(5, 30), mean = R(20, 80), m2 = mean + pick([-4, -3, -2, -1, 1, 2, 3, 4]), x = m2 * (n + 1) - mean * n;
        if (x <= 0) continue;
        return { v: { n, mean, m2, ans: x },
          prompt: `The average of $${n}$ numbers is $${mean}$. When one more number is included, the average becomes $${m2}$. What is the number that was included?`,
          steps: [`Old sum $= ${n}\\times${mean} = ${n * mean}$.`, `New sum $= ${n + 1}\\times${m2} = ${(n + 1) * m2}$.`, `Answer: $${(n + 1) * m2} - ${n * mean} = ${x}$.`] };
      }
    } },
    pie: { lesson: "apt-03", name: "Reading a pie chart (Part A)", make() {
      const total = 360 * R(2, 40), deg = 6 * R(3, 30), val = (total * deg) / 360;
      return { v: { total, deg, ans: val },
        prompt: `In a pie chart of a total annual budget of Rs $${total}$ lakh, the sector for laboratory equipment has a central angle of $${deg}^\\circ$. How much money, in lakh rupees, is allotted to laboratory equipment?`,
        steps: [`Share $= \\dfrac{${deg}}{360}$.`, `Answer: $\\dfrac{${deg}}{360}\\times${total} = ${val}$ lakh.`] };
    } },
    ladder: { lesson: "apt-03", name: "Sliding ladder (Part A)", make() {
      const trip = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 12, 15], [20, 21, 29]]), k = R(1, 6);
      const x = trip[0] * k, y = trip[1] * k, L = trip[2] * k, slip = R(1, Math.max(1, y - 1));
      const x2 = Math.sqrt(L * L - (y - slip) ** 2), move = x2 - x;
      return { v: { L, x, y, slip, ans: move },
        prompt: `A ladder of length $${L}$ m leans against a vertical wall with its foot $${x}$ m from the wall. The top of the ladder then slides down by $${slip}$ m. By how many metres does the foot move away from the wall?`,
        steps: [`Initial height $= \\sqrt{${L}^2 - ${x}^2} = ${y}$ m.`, `New height $= ${y - slip}$ m, so the new distance of the foot is $\\sqrt{${L}^2 - ${y - slip}^2} ${sigEq(x2)}$ m.`, `Answer: the foot moves $${sigEq(move)}$ m.`] };
    } },
  });

  // ---------- Wider question sets for the short lessons ----------
  // Each entry draws its numbers, keeps them in `v` (with the answer) for checking,
  // and returns a full-sentence question with the arithmetic of each step.
  const W = (lesson, key, name, make) => { GEN[key] = { lesson, name, make }; };
  const out = (v, prompt, ...steps) => ({ v, prompt, steps: steps.filter(Boolean) });
  const n3 = (x) => sig(x);
  const eq = (x) => sigEq(x);
  const tenth = (lo, hi) => R(lo, hi) / 10;
  const coprimeTriple = () => pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]]);

  // 1.10 tensors and groups
  W("math-10", "groupdim", "Number of real parameters of a matrix group", () => {
    const n = R(2, 14), t = pick(["O", "SO", "U", "SU", "GL", "SL", "Sp"]);
    const d = { O: (n * (n - 1)) / 2, SO: (n * (n - 1)) / 2, U: n * n, SU: n * n - 1, GL: n * n, SL: n * n - 1, Sp: n * (2 * n + 1) }[t];
    const nm = t === "Sp" ? `Sp(${2 * n},\\mathbb{R})` : t === "GL" || t === "SL" ? `${t}(${n},\\mathbb{R})` : `${t}(${n})`;
    const rule = { O: "n(n-1)/2", SO: "n(n-1)/2", U: "n^2", SU: "n^2-1", GL: "n^2", SL: "n^2-1", Sp: "n(2n+1)" }[t];
    return out({ n, t, ans: d }, `How many independent real parameters are needed to specify an element of the group $${nm}$?`, `For this family the number is $${rule}$ with $n = ${n}$.`, `Answer: $${d}$.`);
  });
  W("math-10", "groupwhich", "Which matrix groups contain this matrix?", () => {
    const [a, b, c] = coprimeTriple(), kind = R(0, 4), k = R(2, 9), s = pick([1, -1]);
    const f = (x) => (x < 0 ? "-" : "") + `\\tfrac{${Math.abs(x)}}{${c}}`;
    let M, list, why;
    if (kind === 0) { M = [[f(a), f(-s * b)], [f(s * b), f(a)]]; list = ["U(2)", "SU(2)", "O(2)", "SO(2)", "SL(2)"]; why = "It is real, its columns are orthonormal and $\\det = +1$."; }
    else if (kind === 1) { M = [[f(a), f(s * b)], [f(s * b), f(-a)]]; list = ["U(2)", "O(2)"]; why = "It is real with orthonormal columns, but $\\det = -1$ (a reflection)."; }
    else if (kind === 2) { M = [[f(a), `${s > 0 ? "" : "-"}\\tfrac{${b}i}{${c}}`], [`${s > 0 ? "" : "-"}\\tfrac{${b}i}{${c}}`, f(a)]]; list = ["U(2)", "SU(2)"]; why = "$M^\\dagger M = I$ and $\\det = +1$, but the entries are complex."; }
    else if (kind === 3) { M = [[`${s * k}`, "0"], ["0", `${s > 0 ? "" : "-"}\\tfrac{1}{${k}}`]]; list = ["SL(2)"]; why = "$\\det = 1$, but $M^TM \\ne I$."; }
    else { M = [[f(a) + "i", f(s * b) + "i"], [f(s * b) + "i", f(-a) + "i"]]; list = ["U(2)", "SU(2)"]; why = "It is $i$ times a real reflection: $M^\\dagger M = I$ and $\\det = i^2(-1) = 1$."; }
    return out({ kind, a, b, c, k, s, ans: list.length },
      `To which of the groups $U(2)$, $SU(2)$, $O(2)$, $SO(2)$ and $SL(2,\\mathbb{R})$ does the matrix $M = \\begin{pmatrix} ${M[0].join(" & ")} \\\\ ${M[1].join(" & ")} \\end{pmatrix}$ belong? List every one.`,
      "Test whether the entries are real, whether $M^\\dagger M = I$, and the determinant.", why, `Answer: ${list.map((x) => `$${x === "SL(2)" ? "SL(2,\\mathbb{R})" : x}$`).join(", ")}.`);
  });

  // 1.11 probability and errors
  W("math-11", "poisson", "Poisson probability", () => {
    const m = tenth(5, 60), k = R(0, 6), ans = (Math.exp(-m) * m ** k) / fact(k);
    return out({ m, k, ans }, `A radioactive source gives on average $${m}$ counts per second, and the counts follow a Poisson distribution. What is the probability of recording exactly $${k}$ counts in a given second?`,
      `$P(k) = e^{-\\mu}\\mu^k/k!$ with $\\mu = ${m}$ and $k = ${k}$.`, `Answer: $P ${eq(ans)}$.`);
  });
  W("math-11", "binomvar", "Binomial mean and standard deviation", () => {
    const n = 10 * R(2, 100), p = tenth(1, 9), ans = Math.sqrt(n * p * (1 - p));
    return out({ n, p, ans }, `A biased coin shows heads with probability $${p}$. It is tossed $${n}$ times. Find the standard deviation of the number of heads.`,
      `Mean $= np = ${n3(n * p)}$.`, `Variance $= np(1-p) = ${n3(n * p * (1 - p))}$.`, `Answer: $\\sigma ${eq(ans)}$.`);
  });

  // 1.12 numerical methods
  W("math-12", "bisect", "Number of bisection steps", () => {
    const w = R(1, 9), k = R(2, 8), ans = Math.ceil(Math.log2(w / 10 ** -k));
    return out({ w, k, ans }, `A root of $f(x) = 0$ is bracketed in an interval of width $${w}$. What is the minimum number of bisection steps after which the width of the interval is at most $10^{-${k}}$?`,
      `After $n$ steps the width is $${w}/2^n$.`, `$2^n \\ge ${w}\\times10^{${k}}$.`, `Answer: $n = ${ans}$.`);
  });
  W("math-12", "simpson", "Simpson's one-third rule", () => {
    const b = 2 * R(1, 6), c = R(1, 9), d = R(0, 9), h = b / 2, f = (x) => c * x ** 4 + d, ans = (h / 3) * (f(0) + 4 * f(h) + f(b));
    return out({ b, c, d, ans }, `Estimate $\\int_0^{${b}} (${c}x^4 + ${d})\\,dx$ using Simpson's one-third rule with two equal sub-intervals.`,
      `$h = ${h}$, with $f(0) = ${f(0)}$, $f(${h}) = ${f(h)}$, $f(${b}) = ${f(b)}$.`, `Answer: $\\tfrac{h}{3}[f_0 + 4f_1 + f_2] ${eq(ans)}$.`);
  });

  // 2.05 small oscillations
  W("mech-05", "coupledk", "Frequencies of two coupled masses", () => {
    const m = R(1, 9), k = R(2, 40), kc = R(1, 30), ans = Math.sqrt((k + 2 * kc) / m);
    return out({ m, k, kc, ans }, `Two equal masses of $${m}$ kg are each joined to a fixed wall by a spring of constant $${k}$ N/m, and to each other by a spring of constant $${kc}$ N/m. The motion is along one line. Find the higher normal-mode angular frequency.`,
      "In the higher mode the masses move in opposite directions, so the middle spring is stretched twice as much.", `$\\omega^2 = (k + 2k_c)/m = (${k} + ${2 * kc})/${m}$.`, `Answer: $\\omega ${eq(ans)}$ rad/s.`);
  });
  W("mech-05", "physpend", "Period of a physical pendulum", () => {
    const L = tenth(4, 30), d = R(10, 45) / 100 * L, ans = 2 * Math.PI * Math.sqrt((L * L / 12 + d * d) / (9.8 * d));
    const dd = Number(d.toFixed(3));
    const T = 2 * Math.PI * Math.sqrt((L * L / 12 + dd * dd) / (9.8 * dd));
    return out({ L, d: dd, ans: T }, `A uniform thin rod of length $${L}$ m swings in a vertical plane about a horizontal axis at a distance $${dd}$ m from its centre. Find the period of small oscillations. (Take $g = 9.8$ m/s².)`,
      `$I = m(L^2/12 + d^2)$ and $T = 2\\pi\\sqrt{I/(mgd)}$.`, `$T = 2\\pi\\sqrt{(${L}^2/12 + ${dd}^2)/(9.8\\times${dd})}$.`, `Answer: $T ${eq(T)}$ s.`);
  });

  // 2.06 rigid bodies
  W("mech-06", "gyro", "Precession of a top", () => {
    const m = tenth(2, 15), r = R(3, 10), I = R(5, 40), w = 10 * R(20, 60), ans = (m * 9.8 * r / 100) / (I * 1e-3 * w);
    return out({ m, r, I, w, ans }, `A top of mass $${m}$ kg spins with angular speed $${w}$ rad/s about its symmetry axis, about which its moment of inertia is $${I}\\times10^{-3}$ kg m². Its centre of mass is $${r}$ cm from the fixed pivot. Find the angular speed of steady precession. (Take $g = 9.8$ m/s².)`,
      `$\\Omega = mgr/(I\\omega)$.`, `$\\Omega = (${m}\\times9.8\\times${r / 100})/(${I}\\times10^{-3}\\times${w})$.`, `Answer: $\\Omega ${eq(ans)}$ rad/s.`);
  });
  W("mech-06", "pivotdisc", "Moment of inertia about a shifted axis", () => {
    const M = R(1, 20), Rr = R(2, 20), f = pick([["uniform disc", 0.5], ["thin ring", 1], ["uniform solid sphere", 0.4], ["thin spherical shell", 2 / 3]]), d = R(1, 20), ans = M * (f[1] * (Rr / 10) ** 2 + (d / 10) ** 2);
    return out({ M, Rr, c: f[1], d, ans }, `A ${f[0]} of mass $${M}$ kg and radius $${Rr / 10}$ m rotates about an axis at a distance $${d / 10}$ m from its centre, parallel to an axis of symmetry through the centre (for the disc and ring, the axis perpendicular to their plane). Find its moment of inertia about this axis.`,
      `$I = I_{cm} + Md^2$ with $I_{cm} = ${n3(f[1])}\\,MR^2$.`, `$I = ${M}\\,(${n3(f[1])}\\times${Rr / 10}^2 + ${d / 10}^2)$.`, `Answer: $I ${eq(ans)}$ kg m².`);
  });

  // 2.07 relativity
  W("mech-07", "veladd", "Relativistic addition of velocities", () => {
    const u = R(2, 19) / 20, w = R(2, 19) / 20, sm = pick([1, -1]), ans = (u + sm * w) / (1 + sm * u * w);
    return out({ u, w, sm, ans }, `A rocket moves at $${u}c$ relative to the Earth. It fires a probe at $${w}c$ relative to itself, ${sm > 0 ? "forwards" : "backwards"}. Find the velocity of the probe relative to the Earth, taking the rocket's direction of motion as positive.`,
      `$V = \\dfrac{u + v'}{1 + uv'/c^2}$ with $u = ${u}c$ and $v' = ${sm * w}c$.`, `Answer: $V ${eq(ans)}\\,c$.`);
  });
  W("mech-07", "lifetime", "Time dilation and distance travelled", () => {
    const beta = R(50, 995) / 1000, tau = R(2, 90), g = 1 / Math.sqrt(1 - beta * beta), ans = g * beta * 2.998e8 * tau * 1e-9;
    return out({ beta, tau, ans }, `An unstable particle has a proper mean life of $${tau}$ ns and moves in the laboratory with speed $${beta}c$. Find the mean distance it travels before decaying. (Take $c = 3.00\\times10^8$ m/s.)`,
      `$\\gamma = 1/\\sqrt{1 - ${beta}^2} ${eq(g)}$.`, `$d = \\gamma\\beta c\\tau$.`, `Answer: $d ${eq(ans)}$ m.`);
  });

  // 3.02 to 3.09
  W("em-02", "imageplane", "Image charge and a grounded plane", () => {
    const q = R(1, 20), d = R(2, 50), ans = (8.99e9 * (q * 1e-9) ** 2) / (2 * d / 100) ** 2;
    return out({ q, d, ans }, `A point charge of $${q}$ nC is held $${d}$ cm from an infinite grounded conducting plane. Find the magnitude of the force on the charge. (Take $1/4\\pi\\varepsilon_0 = 8.99\\times10^9$ N m²/C².)`,
      `The image charge is $-q$ at distance $2d = ${2 * d}$ cm.`, `$F = k q^2/(2d)^2$.`, `Answer: $F ${eq(ans)}$ N.`);
  });
  W("em-02", "dipolepot", "Potential of a dipole", () => {
    const p = R(1, 30), r = R(5, 90), th = pick([0, 30, 45, 60, 120, 135, 150, 180]), ans = (8.99e9 * p * 1e-12 * Math.cos((th * Math.PI) / 180)) / (r / 100) ** 2;
    return out({ p, r, th, ans }, `A pure dipole of moment $${p}\\times10^{-12}$ C m is at the origin. Find the potential at distance $${r}$ cm in a direction making $${th}^\\circ$ with the dipole moment. (Take $1/4\\pi\\varepsilon_0 = 8.99\\times10^9$ SI units.)`,
      `$V = kp\\cos\\theta/r^2$.`, `Answer: $V ${eq(ans)}$ V.`);
  });
  W("em-03", "loopaxis", "Field on the axis of a circular loop", () => {
    const I = R(1, 30), a = R(2, 30), z = R(0, 40), A = a / 100, ans = (4e-7 * Math.PI * I * A * A) / (2 * (A * A + (z / 100) ** 2) ** 1.5);
    return out({ I, a, z, ans }, `A circular loop of radius $${a}$ cm carries a current of $${I}$ A. Find the magnetic field on its axis at a distance $${z}$ cm from the centre. (Take $\\mu_0 = 4\\pi\\times10^{-7}$ T m/A.)`,
      `$B = \\dfrac{\\mu_0 I a^2}{2(a^2 + z^2)^{3/2}}$.`, `Answer: $B ${eq(ans)}$ T.`);
  });
  W("em-03", "parwires", "Force between parallel wires", () => {
    const I1 = R(1, 40), I2 = R(1, 40), d = R(1, 50), same = Math.random() < 0.5, ans = (2e-7 * I1 * I2) / (d / 100);
    return out({ I1, I2, d, ans }, `Two long parallel wires $${d}$ cm apart carry currents of $${I1}$ A and $${I2}$ A in ${same ? "the same direction" : "opposite directions"}. Find the force per unit length on each, and state whether it is attractive or repulsive.`,
      `$F/L = \\mu_0 I_1 I_2/(2\\pi d)$.`, `Answer: $F/L ${eq(ans)}$ N/m, ${same ? "attractive" : "repulsive"}.`);
  });
  W("em-04", "slabcap", "Capacitor partly filled with a dielectric", () => {
    const A = 10 * R(1, 50), d = R(2, 10), t = R(1, d - 1), k = R(2, 12), ans = (8.854e-12 * A * 1e-4) / ((d - t + t / k) * 1e-3) * 1e12;
    return out({ A, d, t, k, ans }, `A parallel-plate capacitor has plate area $${A}$ cm² and plate separation $${d}$ mm. A dielectric slab of thickness $${t}$ mm and relative permittivity $${k}$, covering the whole area, is placed between the plates. Find the capacitance. (Take $\\varepsilon_0 = 8.854\\times10^{-12}$ F/m.)`,
      `$C = \\varepsilon_0 A/(d - t + t/K)$.`, `Effective gap $= ${d} - ${t} + ${t}/${k} = ${n3(d - t + t / k)}$ mm.`, `Answer: $C ${eq(ans)}$ pF.`);
  });
  W("em-04", "boundq", "Bound charge on a dielectric surface", () => {
    const s = R(1, 90), k = tenth(15, 90), ans = s * (1 - 1 / k);
    return out({ s, k, ans }, `The plates of an isolated parallel-plate capacitor carry free charge densities of magnitude $${s}$ nC/m². The space between them is completely filled with a linear dielectric of relative permittivity $${k}$. Find the magnitude of the bound surface charge density.`,
      `$\\sigma_b = \\sigma_f\\,(1 - 1/K)$.`, `Answer: $\\sigma_b ${eq(ans)}$ nC/m².`);
  });
  W("em-05", "e0int", "Field amplitude from intensity", () => {
    const I = 10 * R(1, 500), ans = Math.sqrt((2 * I) / (2.998e8 * 8.854e-12));
    return out({ I, ans }, `A plane electromagnetic wave in vacuum has a time-averaged intensity of $${I}$ W/m². Find the amplitude of its electric field. (Take $c = 3.00\\times10^8$ m/s and $\\varepsilon_0 = 8.854\\times10^{-12}$ F/m.)`,
      `$I = \\tfrac12 c\\varepsilon_0 E_0^2$.`, `Answer: $E_0 = \\sqrt{2I/(c\\varepsilon_0)} ${eq(ans)}$ V/m.`);
  });
  W("em-10", "fringewidth", "Fringe width in Young's experiment", () => {
    const lam = 10 * R(40, 70), d = tenth(1, 9), D = tenth(10, 30), ans = (lam * D) / d / 1000;
    return out({ lam, d, D, ans }, `In a Young double-slit experiment the slits are $${d}$ mm apart and the screen is $${D}$ m away. Light of wavelength $${lam}$ nm is used. Find the fringe width.`,
      `$\\beta = \\lambda D/d$.`, `Answer: $\\beta ${eq(ans)}$ mm.`);
  });
  W("em-10", "gratingorder", "Diffraction angle of a grating", () => {
    const N = 100 * R(2, 5), lam = 10 * R(40, 65), m = R(1, 2), s = m * lam * N * 1e-6, ans = (Math.asin(s) * 180) / Math.PI;
    return out({ N, lam, m, ans }, `A diffraction grating has $${N}$ lines per millimetre. Light of wavelength $${lam}$ nm falls on it at normal incidence. Find the angle of the order $m = ${m}$ maximum.`,
      `$\\sin\\theta = m\\lambda/d = ${n3(s)}$.`, `Answer: $\\theta ${eq(ans)}^\\circ$.`);
  });
  W("qm-11", "diracspeed", "Speed from relativistic momentum", () => {
    const pc = tenth(2, 30), mc = tenth(2, 30), E = Math.hypot(pc, mc), ans = pc / E;
    return out({ pc, mc, ans }, `A free Dirac particle of rest energy $${mc}$ MeV has momentum $p$ with $pc = ${pc}$ MeV. Find the mean speed of a positive-energy wave packet as a fraction of $c$.`,
      `$E = \\sqrt{(pc)^2 + (mc^2)^2} ${eq(E)}$ MeV.`, `$v/c = pc/E$.`, `Answer: $v ${eq(ans)}\\,c$.`);
  });
  W("qm-11", "yukawarange", "Range from the Klein-Gordon mass", () => {
    const M = R(100, 900), ans = 197.3 / M;
    return out({ M, ans }, `A force is carried by a spin-zero particle of rest energy $${M}$ MeV. Find the range $\\hbar/mc$ of the force in femtometres. (Take $\\hbar c = 197.3$ MeV fm.)`,
      `Range $= \\hbar c/mc^2$.`, `Answer: $${n3(ans)}$ fm.`);
  });
  W("amo-07", "nmrfreq", "Proton resonance frequency", () => {
    const B = tenth(5, 180), ans = 42.58 * B;
    return out({ B, ans }, `Find the NMR frequency of a proton in a magnetic field of $${B}$ T. (The proton resonates at $42.58$ MHz per tesla.)`,
      `$\\nu = 42.58 \\times B$.`, `Answer: $\\nu ${eq(ans)}$ MHz.`);
  });
  W("amo-07", "chemshift", "Chemical shift in ppm", () => {
    const f = 100 * R(2, 8), off = 10 * R(20, 400), ans = off / f;
    return out({ f, off, ans }, `A proton resonates $${off}$ Hz above the TMS reference in a spectrometer operating at $${f}$ MHz. Find its chemical shift in ppm.`,
      `$\\delta = \\Delta\\nu / \\nu_{spec} \\times 10^6$.`, `Answer: $\\delta ${eq(ans)}$ ppm.`);
  });
  W("em-05", "radpress", "Force due to radiation pressure", () => {
    const P = R(1, 200), Rf = tenth(0, 10), ans = ((1 + Rf) * P) / 2.998e8 * 1e9;
    return out({ P, Rf, ans }, `A laser beam of power $${P}$ W falls normally on a surface which reflects a fraction $${Rf}$ of the energy and absorbs the rest. Find the force on the surface. (Take $c = 3.00\\times10^8$ m/s.)`,
      `$F = (1 + R)P/c$.`, `Answer: $F ${eq(ans)}$ nN.`);
  });
  W("em-06", "reflectn", "Reflectance at normal incidence", () => {
    const a = tenth(10, 40); let b = tenth(10, 40); if (a === b) b += 0.5; const ans = (((a - b) / (a + b)) ** 2) * 100;
    return out({ a, b, ans }, `Light travelling in a medium of refractive index $${a}$ strikes a plane boundary with a medium of refractive index $${n3(b)}$ at normal incidence. What percentage of the power is reflected? Both media are non-magnetic and lossless.`,
      `$R = \\left(\\dfrac{n_1 - n_2}{n_1 + n_2}\\right)^2$.`, `Answer: $R ${eq(ans)}\\%$.`);
  });
  W("em-06", "brewster", "Brewster and critical angles", () => {
    const a = R(100, 180) / 100, b = R(181, 250) / 100, crit = Math.random() < 0.5, ans = ((crit ? Math.asin(a / b) : Math.atan(b / a)) * 180) / Math.PI;
    return out({ a, b, crit, ans }, crit
      ? `Find the critical angle for total internal reflection when light in a medium of refractive index $${b}$ meets a medium of refractive index $${a}$.`
      : `Find the Brewster angle for light passing from a medium of refractive index $${a}$ into a medium of refractive index $${b}$.`,
      crit ? `$\\sin\\theta_c = ${a}/${b}$.` : `$\\tan\\theta_B = ${b}/${a}$.`, `Answer: $${n3(ans)}^\\circ$.`);
  });
  W("em-07", "guidevg", "Group velocity in a waveguide", () => {
    const fc = tenth(20, 90), f = tenth(95, 300), ans = Math.sqrt(1 - (fc / f) ** 2);
    return out({ fc, f, ans }, `A hollow metal waveguide mode has a cut-off frequency of $${fc}$ GHz. A wave of frequency $${f}$ GHz propagates in this mode. Find the group velocity as a fraction of $c$.`,
      `$v_g/c = \\sqrt{1 - (f_c/f)^2}$.`, `Answer: $v_g ${eq(ans)}\\,c$.`);
  });
  W("em-07", "temn", "Cut-off frequency of a TE mode", () => {
    const a = tenth(20, 80), b = tenth(8, 19), m = R(0, 3), n = m === 0 ? R(1, 3) : R(0, 3), ans = 15 * Math.sqrt((m / a) ** 2 + (n / b) ** 2);
    return out({ a, b, m, n, ans }, `A hollow rectangular waveguide has inner sides $a = ${a}$ cm and $b = ${b}$ cm. Find the cut-off frequency of the $\\mathrm{TE}_{${m}${n}}$ mode. (Take $c = 3.00\\times10^8$ m/s.)`,
      `$f_c = \\dfrac{c}{2}\\sqrt{(m/a)^2 + (n/b)^2}$.`, `Answer: $f_c ${eq(ans)}$ GHz.`);
  });
  W("em-08", "larmorratio", "Scaling of radiated power", () => {
    const q = R(2, 9), a = R(2, 9), m = R(2, 9), byF = Math.random() < 0.5, ans = byF ? (q * q * a * a) / (m * m) : q * q * a * a;
    return out({ q, a, m, byF, ans }, byF
      ? `A non-relativistic particle of charge $q$ and mass $M$, acted on by a force $F$, radiates power $P$. A second particle has charge $${q}q$ and mass $${m}M$ and is acted on by a force $${a}F$. Find the power it radiates in units of $P$.`
      : `A non-relativistic charge $q$ with acceleration $a$ radiates power $P$. Find, in units of $P$, the power radiated by a charge $${q}q$ with acceleration $${a}a$.`,
      `Larmor: $P \\propto q^2 a^2$.`, byF ? `The new acceleration is $(${a}/${m})$ times the old one.` : "", `Answer: $${n3(ans)}\\,P$.`);
  });
  W("em-08", "radres", "Radiation resistance of a short dipole", () => {
    const k = R(12, 60), I = tenth(5, 100), r = 80 * Math.PI ** 2 / (k * k), ans = 0.5 * I * I * r;
    return out({ k, I, ans }, `A short dipole antenna of length $\\lambda/${k}$ carries a current of amplitude $${I}$ A which is uniform along its length. Find the time-averaged power radiated. (Use $R_{rad} = 80\\pi^2(l/\\lambda)^2$ ohm.)`,
      `$R_{rad} = 80\\pi^2/${k}^2 ${eq(r)}$ ohm.`, `$P = \\tfrac12 I_0^2 R_{rad}$.`, `Answer: $P ${eq(ans)}$ W.`);
  });
  W("em-09", "boostfield", "Fields seen from a moving frame", () => {
    const E = R(1, 90), B = R(1, 90), beta = R(1, 19) / 20, g = 1 / Math.sqrt(1 - beta * beta), ans = g * (E - beta * B);
    return out({ E, B, beta, ans }, `In frame $S$ there are uniform fields $E_y = ${E}c_0$ and $cB_z = ${B}c_0$, where $c_0$ is a common constant. Frame $S'$ moves with velocity $${beta}c$ along $+x$. Find $E'_y$ in units of $c_0$.`,
      `$E'_y = \\gamma(E_y - vB_z)$, with $\\gamma ${eq(g)}$.`, `Answer: $E'_y ${eq(ans)}\\,c_0$.`);
  });
  W("em-09", "fieldinv", "Frame in which one field vanishes", () => {
    const E = R(1, 60); let B = R(1, 60); if (B === E) B++;
    const eSmall = E < B, ans = eSmall ? E / B : B / E;
    return out({ E, B, ans }, `In a frame there are perpendicular uniform fields with $E = ${E}c_0$ and $cB = ${B}c_0$, where $c_0$ is a common constant. Find the speed, as a fraction of $c$, of the frame in which one of the two fields vanishes, and name the field that vanishes.`,
      "The invariant $E^2 - c^2B^2$ tells which field can be removed: the smaller one.", `$v/c = $ smaller / larger.`, `Answer: $v ${eq(ans)}\\,c$, and the ${eSmall ? "electric" : "magnetic"} field vanishes.`);
  });

  // 4.07 to 4.10
  W("qm-07", "hydr", "Mean radius in a hydrogen-like atom", () => {
    const n = R(1, 8), l = R(0, n - 1), Z = R(1, 6), ans = (3 * n * n - l * (l + 1)) / (2 * Z);
    return out({ n, l, Z, ans }, `For a hydrogen-like ion with nuclear charge $Z = ${Z}$ in the state $n = ${n}$, $l = ${l}$, find $\\langle r\\rangle$ in units of the Bohr radius $a_0$.`,
      `$\\langle r\\rangle = \\dfrac{a_0}{2Z}\\,[3n^2 - l(l+1)]$.`, `$= [${3 * n * n} - ${l * (l + 1)}]/${2 * Z}$.`, `Answer: $${n3(ans)}\\,a_0$.`);
  });
  W("qm-07", "hlines", "Wavelength of a hydrogen-like transition", () => {
    const Z = R(1, 5), f = R(1, 5), i = f + R(1, 5), ans = 91.18 / (Z * Z * (1 / (f * f) - 1 / (i * i)));
    return out({ Z, f, i, ans }, `Find the wavelength of the photon emitted when the electron in a hydrogen-like ion with $Z = ${Z}$ falls from $n = ${i}$ to $n = ${f}$. (Take $1/R_H = 91.18$ nm and neglect the motion of the nucleus and fine structure.)`,
      `$1/\\lambda = Z^2 R\\,(1/${f}^2 - 1/${i}^2)$.`, `Answer: $\\lambda ${eq(ans)}$ nm.`);
  });
  W("qm-08", "deltawell", "First-order shift from a delta spike", () => {
    const n = R(1, 9), [p, q] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 6], [1, 5], [2, 5]]), c = R(1, 30), ans = 2 * c * Math.sin((n * Math.PI * p) / q) ** 2;
    return out({ n, p, q, c, ans }, `A particle in an infinite square well ($0 \\lt x \\lt L$) is perturbed by $H' = ${c}\\,\\epsilon L\\,\\delta(x - ${p === 1 ? "" : p}L/${q})$, where $\\epsilon$ is a small energy. Find the first-order energy shift of the level $n = ${n}$ in units of $\\epsilon$.`,
      `$E^{(1)} = ${c}\\,\\epsilon L\\,|\\psi_n(x_0)|^2 = ${2 * c}\\,\\epsilon\\sin^2(n\\pi x_0/L)$.`, `Answer: $E^{(1)} ${eq(Math.abs(ans) < 1e-9 ? 0 : ans)}\\,\\epsilon$.`);
  });
  W("qm-08", "twolevel", "Exact energies of a two-level system", () => {
    const a = R(0, 20), b = a + R(1, 20), v = R(1, 15), ans = (a + b) / 2 - Math.sqrt(((b - a) / 2) ** 2 + v * v);
    return out({ a, b, v, ans }, `A two-level system has Hamiltonian $H = \\begin{pmatrix} ${a} & ${v} \\\\ ${v} & ${b} \\end{pmatrix}$ in units of meV. Find the exact ground-state energy.`,
      `$E_\\pm = \\tfrac{E_1 + E_2}{2} \\pm \\sqrt{\\left(\\tfrac{E_2 - E_1}{2}\\right)^2 + V^2}$.`, `Answer: $E_- ${eq(ans)}$ meV.`);
  });
  W("qm-09", "tunnel", "Tunnelling through a wide barrier", () => {
    const V = R(2, 12), E = tenth(5, V * 10 - 5), a = R(3, 20), kap = Math.sqrt(V - E) * 5.123, ans = 2 * kap * (a / 10);
    return out({ V, E, a, ans }, `An electron of energy $${E}$ eV meets a rectangular barrier of height $${V}$ eV and width $${a / 10}$ nm. Using $T \\approx e^{-2\\kappa a}$, find the exponent $2\\kappa a$. (For an electron, $\\sqrt{2m}/\\hbar = 5.123$ nm⁻¹ eV^{-1/2}.)`,
      `$\\kappa = 5.123\\sqrt{${V} - ${E}} ${eq(kap)}$ nm⁻¹.`, `Answer: $2\\kappa a ${eq(ans)}$.`);
  });
  W("qm-09", "boundcount", "WKB count of levels in a linear well", () => {
    const F = R(1, 9), E = R(5, 90);
    const half = (2 * Math.sqrt(2) * E ** 1.5) / (3 * F), count = Math.floor(half / Math.PI + 0.25);
    return out({ F, E, ans: count }, `A particle of unit mass moves in the potential $V(x) = ${F}x$ for $x \\gt 0$ with an infinite wall at $x = 0$. In units $\\hbar = 1$, use the WKB condition $\\int_0^{x_t} p\\,dx = (n - \\tfrac14)\\pi$ to find the number of bound levels with energy below $${E}$.`,
      `$\\int_0^{E/${F}} \\sqrt{2(E - ${F}x)}\\,dx = \\dfrac{2\\sqrt2\\,E^{3/2}}{3\\times${F}} ${eq(half)}$.`, `The largest $n$ satisfies $n \\le ${n3(half)}/\\pi + \\tfrac14$.`, `Answer: $${count}$.`);
  });
  W("qm-10", "swave", "s-wave cross section", () => {
    const d = 5 * R(2, 34), k = tenth(2, 50), ans = (4 * Math.PI * Math.sin((d * Math.PI) / 180) ** 2) / (k * k);
    return out({ d, k, ans }, `At wave number $k = ${k}$ fm⁻¹ only the s-wave scatters, with phase shift $\\delta_0 = ${d}^\\circ$. Find the total cross section.`,
      `$\\sigma = \\dfrac{4\\pi}{k^2}\\sin^2\\delta_0$.`, `Answer: $\\sigma ${eq(ans)}$ fm².`);
  });
  W("qm-10", "partialsum", "Cross section from several partial waves", () => {
    const k = R(1, 9), d0 = pick([30, 45, 60, 90]), d1 = pick([30, 45, 60, 90]), d2 = pick([0, 30, 45, 60]);
    const s2 = (x) => Math.sin((x * Math.PI) / 180) ** 2, sum = s2(d0) + 3 * s2(d1) + 5 * s2(d2), ans = (4 * sum) / (k * k);
    return out({ k, d0, d1, d2, ans }, `A spinless particle with wave number $k = ${k}$ fm⁻¹ scatters with phase shifts $\\delta_0 = ${d0}^\\circ$, $\\delta_1 = ${d1}^\\circ$, $\\delta_2 = ${d2}^\\circ$, all others being zero. Find the total cross section in units of $\\pi$ fm².`,
      `$\\sigma = \\dfrac{4\\pi}{k^2}\\sum (2l+1)\\sin^2\\delta_l$.`, `The sum is $${n3(sum)}$.`, `Answer: $\\sigma ${eq(ans)}\\,\\pi$ fm².`);
  });

  // 5.03 to 5.08
  W("th-03", "twolevel_u", "Mean energy of two-level particles", () => {
    const N = R(2, 50), x = tenth(2, 50), ans = N / (Math.exp(x) + 1);
    return out({ N, x, ans }, `A system of $${N}\\times10^{20}$ independent two-level particles with level energies $0$ and $\\epsilon$ is at temperature $T$ such that $\\epsilon/kT = ${x}$. Find the mean total energy in units of $10^{20}\\epsilon$.`,
      `$U = N\\epsilon/(e^{\\epsilon/kT} + 1)$.`, `Answer: $U ${eq(ans)}\\times10^{20}\\epsilon$.`);
  });
  W("th-03", "multip", "Microstates and entropy", () => {
    const N = R(6, 40), n = R(2, N - 2), ans = Math.log(aChoose(N, n));
    return out({ N, n, ans }, `A system has $${N}$ distinguishable sites, of which exactly $${n}$ are occupied by identical particles, at most one per site. Find the entropy $S/k$.`,
      `$\\Omega = \\binom{${N}}{${n}}$.`, `Answer: $S/k = \\ln\\Omega ${eq(ans)}$.`);
  });
  W("th-04", "equip", "Equipartition heat capacity", () => {
    const mol = R(2, 40), g = pick([["monatomic", 1.5, ""], ["diatomic", 2.5, " at a temperature where rotation is classical and vibration is frozen"], ["diatomic", 3.5, " at a temperature where both rotation and vibration are classical"], ["linear triatomic", 2.5, " with all vibrations frozen"], ["non-linear polyatomic", 3, " with all vibrations frozen"]]), ans = mol * g[1] * 8.314;
    return out({ mol, f: g[1], ans }, `Find the heat capacity at constant volume of $${mol}$ mol of an ideal ${g[0]} gas${g[2]}. (Take $R = 8.314$ J mol⁻¹ K⁻¹.)`,
      `$C_V = n\\times${g[1]}R$.`, `Answer: $C_V ${eq(ans)}$ J/K.`);
  });
  W("th-04", "boltzratio", "Population ratio with degeneracy", () => {
    const g1 = R(1, 7), g2 = R(1, 9), dE = R(5, 200), T = 50 * R(2, 20), ans = (g2 / g1) * Math.exp(-dE / (0.08617 * T));
    return out({ g1, g2, dE, T, ans }, `Two atomic levels are separated by $${dE}$ meV. The lower has degeneracy $${g1}$ and the upper $${g2}$. Find the ratio of the upper to the lower population in equilibrium at $${T}$ K. (Take $k = 0.08617$ meV/K.)`,
      `$N_2/N_1 = (g_2/g_1)e^{-\\Delta E/kT}$.`, `$kT ${eq(0.08617 * T)}$ meV.`, `Answer: $${n3(ans)}$.`);
  });
  W("th-05", "fermie", "Fermi energy of free electrons", () => {
    const n = tenth(10, 200), ans = ((1.0546e-34) ** 2 / (2 * 9.109e-31)) * (3 * Math.PI ** 2 * n * 1e28) ** (2 / 3) / 1.602e-19;
    return out({ n, ans }, `A metal has a free-electron density of $${n}\\times10^{28}$ m⁻³. Find its Fermi energy at $T = 0$. (Take $\\hbar = 1.055\\times10^{-34}$ J s, $m_e = 9.11\\times10^{-31}$ kg, $e = 1.60\\times10^{-19}$ C.)`,
      `$E_F = \\dfrac{\\hbar^2}{2m}(3\\pi^2 n)^{2/3}$.`, `Answer: $E_F ${eq(ans)}$ eV.`);
  });
  W("th-05", "qoccup", "Occupation numbers: Bose, Fermi and classical", () => {
    const x = tenth(2, 60), t = pick([["Bose–Einstein", -1], ["Fermi–Dirac", 1], ["Maxwell–Boltzmann", 0]]), ans = 1 / (Math.exp(x) + t[1]);
    return out({ x, s: t[1], ans }, `Find the mean occupation number of a single-particle state for which $(\\epsilon - \\mu)/kT = ${x}$, for particles obeying ${t[0]} statistics.`,
      `$\\bar n = 1/(e^{x} ${t[1] > 0 ? "+ 1" : t[1] < 0 ? "- 1" : "+ 0"})$.`, `Answer: $\\bar n ${eq(ans)}$.`);
  });
  W("th-06", "wien", "Wien's displacement law", () => {
    const T = 50 * R(6, 200), ans = 2.898e6 / T;
    return out({ T, ans }, `Find the wavelength at which a black body at $${T}$ K has its maximum spectral energy density per unit wavelength. (Take Wien's constant $b = 2.898\\times10^{-3}$ m K.)`,
      `$\\lambda_{max} = b/T$.`, `Answer: $\\lambda_{max} ${eq(ans)}$ nm.`);
  });
  W("th-06", "stefan", "Power radiated by a sphere", () => {
    const r = R(1, 30), T = 100 * R(3, 40), e = tenth(2, 10), ans = e * 5.67e-8 * 4 * Math.PI * (r / 100) ** 2 * T ** 4;
    return out({ r, T, e, ans }, `A sphere of radius $${r}$ cm and emissivity $${e}$ is at $${T}$ K. Find the total power it radiates. (Take $\\sigma = 5.67\\times10^{-8}$ W m⁻² K⁻⁴.)`,
      `$P = e\\sigma(4\\pi r^2)T^4$.`, `Answer: $P ${eq(ans)}$ W.`);
  });
  W("th-07", "isoentropy", "Entropy change of an ideal gas", () => {
    const n = R(1, 20), r = R(2, 30), comp = Math.random() < 0.5, ans = (comp ? -1 : 1) * n * 8.314 * Math.log(r);
    return out({ n, r, comp, ans }, `$${n}$ mol of an ideal gas ${comp ? "is compressed reversibly and isothermally to" : "expands reversibly and isothermally to"} ${comp ? `$1/${r}$ of` : `$${r}$ times`} its initial volume. Find the change in entropy of the gas. (Take $R = 8.314$ J mol⁻¹ K⁻¹.)`,
      `$\\Delta S = nR\\ln(V_2/V_1)$.`, `Answer: $\\Delta S ${eq(ans)}$ J/K.`);
  });
  W("th-07", "cpslope", "Slope of a first-order phase boundary", () => {
    const L = R(2, 60), T = 10 * R(10, 60), dv = R(1, 50), ans = (L * 1000) / (T * dv * 1e-6) / 1e6;
    return out({ L, T, dv, ans }, `A substance melts at $${T}$ K with a molar latent heat of $${L}$ kJ/mol, and its molar volume increases by $${dv}$ cm³/mol on melting. Find the slope $dP/dT$ of the melting curve.`,
      `$dP/dT = L/(T\\,\\Delta v)$.`, `Answer: $dP/dT ${eq(ans)}$ MPa/K.`);
  });
  W("th-08", "meanfree", "Mean free path in a gas", () => {
    const T = 50 * R(4, 16), P = R(1, 200), d = tenth(20, 50), ans = (1.381e-23 * T) / (Math.SQRT2 * Math.PI * (d * 1e-10) ** 2 * P * 100) * 1e6;
    return out({ T, P, d, ans }, `Find the mean free path of molecules of diameter $${d}$ Å in a gas at $${T}$ K and pressure $${P}$ hPa. (Take $k = 1.381\\times10^{-23}$ J/K.)`,
      `$\\lambda = \\dfrac{kT}{\\sqrt2\\,\\pi d^2 P}$.`, `Answer: $\\lambda ${eq(ans)}$ μm.`);
  });
  W("th-08", "fluct", "Relative fluctuation of particle number", () => {
    const N = R(2, 90), k = R(4, 16), m = R(2, 10), ans = Math.sqrt((m - 1) / (N * 10 ** k));
    return out({ N, k, m, ans }, `A box holds $${N}\\times10^{${k}}$ independent ideal-gas molecules. Find the relative root-mean-square fluctuation in the number of molecules found in a marked region having $1/${m}$ of the volume of the box.`,
      `The number is binomial with $p = 1/${m}$: $\\sigma/\\bar n = \\sqrt{(1-p)/(Np)}$.`, `Answer: $\\sigma/\\bar n = \\sqrt{(${m} - 1)/N} ${eq(ans)}$.`);
  });

  // 6.01 to 6.06
  W("elec-01", "bjtq", "Operating point of a base-biased transistor", () => {
    const Vcc = R(9, 20), Rb = 10 * R(30, 90), Rc = tenth(5, 25), b = 10 * R(5, 12);
    const Ib = (Vcc - 0.7) / (Rb * 1e3), ans = Vcc - b * Ib * Rc * 1e3;
    if (ans < 0.5) return GEN.bjtq.make();
    return out({ Vcc, Rb, Rc, b, ans }, `A silicon npn transistor with $\\beta = ${b}$ has its base connected to $V_{CC} = ${Vcc}$ V through $${Rb}$ kΩ, its collector connected to $V_{CC}$ through $${Rc}$ kΩ and its emitter grounded. Find $V_{CE}$. (Take $V_{BE} = 0.7$ V.)`,
      `$I_B = (${Vcc} - 0.7)/${Rb}\\,\\text{k}\\Omega ${eq(Ib * 1e6)}$ μA.`, `$I_C = \\beta I_B ${eq(b * Ib * 1e3)}$ mA.`, `Answer: $V_{CE} ${eq(ans)}$ V.`);
  });
  W("elec-01", "ripple", "Ripple of a filtered rectifier", () => {
    const I = 5 * R(2, 60), C = 100 * R(1, 47), full = Math.random() < 0.5, f = full ? 100 : 50, ans = (I * 1e-3) / (f * C * 1e-6);
    return out({ I, C, full, ans }, `A ${full ? "full-wave" : "half-wave"} rectifier working from a 50 Hz supply feeds a load drawing $${I}$ mA, with a $${C}$ μF filter capacitor. Estimate the peak-to-peak ripple voltage.`,
      `The ripple frequency is $${f}$ Hz.`, `$V_r \\approx I/(fC)$.`, `Answer: $V_r ${eq(ans)}$ V.`);
  });
  W("elec-02", "summer", "Inverting summing amplifier", () => {
    const Rf = 10 * R(1, 10), R1 = R(2, 50), R2 = R(2, 50), V1 = tenth(1, 9) * pick([1, -1]), V2 = tenth(1, 9) * pick([1, -1]), ans = -Rf * (V1 / R1 + V2 / R2);
    return out({ Rf, R1, R2, V1, V2, ans }, `An ideal op-amp inverting summer has feedback resistance $${Rf}$ kΩ. An input of $${V1}$ V is applied through $${R1}$ kΩ and an input of $${V2}$ V through $${R2}$ kΩ. Assuming no saturation, find the output voltage.`,
      `$V_o = -R_f(V_1/R_1 + V_2/R_2)$.`, `Answer: $V_o ${eq(Math.abs(ans) < 1e-9 ? 0 : ans)}$ V.`);
  });
  W("elec-03", "basecv", "Number base conversion", () => {
    const n = R(20, 500), to = pick([2, 8, 16]), name = { 2: "binary", 8: "octal", 16: "hexadecimal" }[to], s = n.toString(to).toUpperCase(), back = Math.random() < 0.5;
    return out({ n, to, back, ans: n }, back ? `Convert the ${name} number $(${s})_{${to}}$ to decimal.` : `Write the decimal number $${n}$ in ${name}.`,
      back ? "Add each digit times its power of the base." : `Divide repeatedly by $${to}$ and read the remainders upwards.`, `Answer: $${back ? n : `(${s})_{${to}}`}$.`);
  });
  W("elec-03", "maxfreq", "Speed of a ripple counter", () => {
    const n = R(3, 12), t = R(4, 50), ans = 1000 / (n * t);
    return out({ n, t, ans }, `A $${n}$-bit asynchronous (ripple) counter is built from flip-flops each with a propagation delay of $${t}$ ns. Find the maximum clock frequency at which its count can be read correctly, neglecting decoding delay.`,
      `The total delay is $${n}\\times${t} = ${n * t}$ ns.`, `Answer: $f_{max} ${eq(ans)}$ MHz.`);
  });
  W("elec-04", "dacout", "Output of a binary-weighted DAC", () => {
    const n = R(4, 10), V = R(2, 16), code = R(1, 2 ** n - 1), ans = (V * code) / 2 ** n;
    return out({ n, V, code, ans }, `An ideal $${n}$-bit digital-to-analogue converter gives $V_o = V_{ref}\\times D/2^{${n}}$ with $V_{ref} = ${V}$ V. Find the output for the input code $${code.toString(2).padStart(n, "0")}_2$.`,
      `The code is $D = ${code}$ in decimal.`, `Answer: $V_o = ${V}\\times${code}/${2 ** n} ${eq(ans)}$ V.`);
  });
  W("elec-04", "adcres", "Resolution and conversion time of an ADC", () => {
    const n = R(6, 16), V = R(2, 12), f = R(1, 20), dual = Math.random() < 0.5, ans = dual ? (V / 2 ** n) * 1000 : (2 ** n - 1) / f;
    return out({ n, V, f, dual, ans }, dual
      ? `An $${n}$-bit analogue-to-digital converter has a full-scale range of $${V}$ V. Find the voltage step of one least significant bit.`
      : `An $${n}$-bit counter-type (ramp) analogue-to-digital converter is driven by a $${f}$ MHz clock. Find the longest conversion time.`,
      dual ? `Step $= V_{FS}/2^{n}$.` : `The worst case needs $2^{${n}} - 1$ clock pulses.`, dual ? `Answer: $${n3(ans)}$ mV.` : `Answer: $${n3(ans)}$ μs.`);
  });
  W("elec-05", "wmean", "Weighted mean of two measurements", () => {
    const x1 = tenth(90, 110), x2 = tenth(90, 110), s1 = R(1, 9), s2 = R(1, 9), w1 = 1 / (s1 / 10) ** 2, w2 = 1 / (s2 / 10) ** 2, ans = (w1 * x1 + w2 * x2) / (w1 + w2);
    return out({ x1, x2, s1, s2, ans }, `Two independent measurements of a length give $${x1} \\pm ${s1 / 10}$ cm and $${x2} \\pm ${s2 / 10}$ cm. Find the weighted mean and its standard error.`,
      `Weights are $1/\\sigma^2$: $${n3(w1)}$ and $${n3(w2)}$.`, `Answer: $\\bar x ${eq(ans)}$ cm, with error $${n3(1 / Math.sqrt(w1 + w2))}$ cm.`);
  });
  W("elec-05", "countrate", "Counting time for a required precision", () => {
    const rate = R(2, 90), p = pick([0.5, 1, 2, 2.5, 4, 5]), ans = (100 / p) ** 2 / rate;
    return out({ rate, p, ans }, `A detector records a mean rate of $${rate}$ counts per second. For how long must one count so that the statistical standard error of the total is $${p}\\%$ of the total?`,
      `$\\sigma/N = 1/\\sqrt N$, so $N = (100/${p})^2$.`, `Answer: $t = N/r ${eq(ans)}$ s.`);
  });
  W("elec-06", "johnson", "Thermal noise of a resistor", () => {
    const Rr = R(1, 100), T = 10 * R(8, 60), B = R(1, 100), ans = Math.sqrt(4 * 1.381e-23 * T * Rr * 1e3 * B * 1e3) * 1e6;
    return out({ Rr, T, B, ans }, `Find the root-mean-square thermal noise voltage across a $${Rr}$ kΩ resistor at $${T}$ K in a bandwidth of $${B}$ kHz. (Take $k = 1.381\\times10^{-23}$ J/K.)`,
      `$V_{rms} = \\sqrt{4kTR\\,\\Delta f}$.`, `Answer: $V_{rms} ${eq(ans)}$ μV.`);
  });
  W("elec-06", "strain", "Strain gauge", () => {
    const G = tenth(18, 45), e = 10 * R(5, 200), Rr = pick([120, 350, 600, 1000]), ans = G * e * 1e-6 * Rr * 1000;
    return out({ G, e, Rr, ans }, `A strain gauge of resistance $${Rr}$ Ω and gauge factor $${G}$ is subjected to a strain of $${e}\\times10^{-6}$. Find the change in its resistance.`,
      `$\\Delta R = G\\,\\varepsilon\\,R$.`, `Answer: $\\Delta R ${eq(ans)}$ mΩ.`);
  });

  // 7.01 to 7.06
  W("amo-01", "interval", "Landé interval rule", () => {
    const S = pick([1, 1.5, 2, 2.5]), L = R(1, 4), A = R(2, 60), J = L + S - R(0, Math.floor(2 * Math.min(L, S)) - 1), ans = A * J;
    const half = (x) => (Number.isInteger(x) ? `${x}` : `${2 * x}/2`);
    return out({ A, J, ans }, `In an LS-coupled multiplet with $L = ${L}$ and $S = ${half(S)}$, the spin–orbit energy is $\\frac{A}{2}[J(J+1) - L(L+1) - S(S+1)]$ with $A = ${A}$ cm⁻¹. Find the separation between the levels $J = ${half(J)}$ and $J - 1$.`,
      `The interval rule gives $E_J - E_{J-1} = AJ$.`, `Answer: $${n3(ans)}$ cm⁻¹.`);
  });
  // Calculus, chapter 11
  W("cal-11b", "chainpow", "Chain rule at a point", () => {
    const a = R(1, 4), b = R(1, 5), n = R(3, 5), ans = n * (a + b) ** (n - 1) * 2 * a;
    return out({ a, b, n, ans }, `Given $y = (${a === 1 ? "" : a}x^2 + ${b})^{${n}}$, find $\\dfrac{dy}{dx}$ at $x = 1$.`,
      `$y' = ${n}(${a === 1 ? "" : a}x^2 + ${b})^{${n - 1}}\\cdot ${2 * a}x$.`, `At $x = 1$: $${n}\\cdot ${a + b}^{${n - 1}}\\cdot ${2 * a}$.`, `Answer: $${ans}$.`);
  });
  W("cal-11b", "prodzero", "Product rule at x = 0", () => {
    const k = R(2, 9), c = R(1, 9), m = R(1, 9), ans = k * c + m;
    return out({ k, c, m, ans }, `Given $y = e^{${k}x}(${m}x + ${c})$, find $\\dfrac{dy}{dx}$ at $x = 0$.`,
      `$y' = ${k}e^{${k}x}(${m}x + ${c}) + ${m}e^{${k}x}$.`, `At $x = 0$: $${k}\\cdot${c} + ${m}$.`, `Answer: $${ans}$.`);
  });
  W("cal-11d", "implicitslope", "Slope of an implicit curve", () => {
    const x = R(1, 5), y = R(1, 5), a = R(1, 5), c = x * x + a * x * y + y * y, ans = -(2 * x + a * y) / (a * x + 2 * y);
    return out({ x, y, a, ans }, `The curve $x^2 + ${a === 1 ? "" : a}xy + y^2 = ${c}$ passes through the point $(${x}, ${y})$. Find $\\dfrac{dy}{dx}$ there.`,
      `$2x + ${a === 1 ? "" : a}(y + xy') + 2yy' = 0$.`, `$y' = -\\dfrac{2x + ${a === 1 ? "" : a}y}{${a === 1 ? "" : a}x + 2y}$.`, `Answer: $y' = -\\dfrac{${2 * x + a * y}}{${a * x + 2 * y}} ${eq(ans)}$.`);
  });
  W("cal-11d", "paramslope", "Parametric derivative", () => {
    const m = R(2, 5), n = R(2, 5), t = R(1, 3), ans = (n * t ** (n - 1)) / (m * t ** (m - 1));
    return out({ m, n, t, ans }, `A curve is given by $x = t^{${m}} + 1$ and $y = t^{${n}} - 2$. Find $\\dfrac{dy}{dx}$ at $t = ${t}$.`,
      `$dx/dt = ${m}t^{${m - 1}}$ and $dy/dt = ${n}t^{${n - 1}}$.`, `At $t = ${t}$: $\\dfrac{${n * t ** (n - 1)}}{${m * t ** (m - 1)}}$.`, `Answer: $\\dfrac{dy}{dx} ${eq(ans)}$.`);
  });

  // Calculus, chapter 19
  W("cal-19a", "linpower", "Integral of a linear power", () => {
    const a = R(2, 6), b = R(1, 9), n = R(2, 6), ans = a * (n + 1);
    return out({ a, b, n, ans }, `Given $\\displaystyle\\int (${a}x + ${b})^{${n}}\\,dx = \\dfrac{(${a}x + ${b})^{${n + 1}}}{k} + C$, find $k$.`,
      `$\\int f(ax+b)\\,dx = F(ax+b)/a$.`, `$k = ${a}\\times${n + 1}$.`, `Answer: $k = ${ans}$.`);
  });
  W("cal-19c", "atanform", "Inverse tangent form", () => {
    const p = R(2, 6), q = R(1, 7), ans = 1 / (p * q);
    return out({ p, q, ans }, `Given $\\displaystyle\\int \\dfrac{dx}{${p * p}x^2 + ${q * q}} = k\\tan^{-1}\\left(\\dfrac{${p}x}{${q}}\\right) + C$, find $k$.`,
      `Put $t = ${p}x$, so $dx = dt/${p}$.`, `$\\dfrac1{${p}}\\int\\dfrac{dt}{t^2 + ${q * q}} = \\dfrac{1}{${p}\\times${q}}\\tan^{-1}\\dfrac{t}{${q}}$.`, `Answer: $k = \\dfrac{1}{${p * q}}$.`);
  });
  W("cal-19d", "byparts", "By parts with an exponential", () => {
    const k = R(2, 6), ans = 1 / (k * k);
    return out({ k, ans }, `Given $\\displaystyle\\int x e^{${k}x}\\,dx = m\\,(${k}x - 1)e^{${k}x} + C$, find $m$.`,
      `$\\int xe^{${k}x}dx = \\dfrac{x e^{${k}x}}{${k}} - \\dfrac{e^{${k}x}}{${k * k}}$.`, `Answer: $m = \\dfrac{1}{${k * k}}$.`);
  });
  W("cal-19e", "coverup", "Partial fractions by cover-up", () => {
    const a = R(1, 5), b = R(1, 5) + 5, p = R(1, 6), q = R(1, 9), ans = (p * a + q) / (a - b);
    return out({ a, b, p, q, ans }, `Given $\\dfrac{${p === 1 ? "" : p}x + ${q}}{(x - ${a})(x - ${b})} = \\dfrac{A}{x - ${a}} + \\dfrac{B}{x - ${b}}$, find $A$.`,
      `Cover $(x - ${a})$ and put $x = ${a}$.`, `$A = \\dfrac{${p * a + q}}{${a} - ${b}}$.`, `Answer: $A = -\\dfrac{${p * a + q}}{${b - a}} ${eq(ans)}$.`);
  });

  // Calculus, chapter 20
  W("cal-20a", "defpoly", "Definite integral of a polynomial", () => {
    const p = R(1, 5), q = R(1, 9), b = R(2, 6), ans = p * b * b * b + q * b;
    return out({ p, q, b, ans }, `Evaluate $\\displaystyle\\int_0^{${b}} (${3 * p}x^2 + ${q})\\,dx$.`,
      `$F = ${p === 1 ? "" : p}x^3 + ${q}x$.`, `$F(${b}) - F(0) = ${p}\\times${b * b * b} + ${q}\\times${b}$.`, `Answer: $${ans}$.`);
  });
  W("cal-20c", "splitmod", "Integral of a modulus", () => {
    const c = R(1, 6), b = c + R(1, 6), ans = (c * c + (b - c) * (b - c)) / 2;
    return out({ c, b, ans }, `Evaluate $\\displaystyle\\int_0^{${b}} |x - ${c}|\\,dx$.`,
      `The sign changes at $x = ${c}$, giving two triangles.`, `$\\tfrac12(${c})^2 + \\tfrac12(${b - c})^2$.`, `Answer: $${n3(ans)}$.`);
  });
  W("cal-20d", "seriesint", "A series as an integral", () => {
    const k = R(2, 8), ans = 1 / (k + 1);
    return out({ k, ans }, `Find $\\displaystyle\\lim_{n\\to\\infty} \\dfrac{1^{${k}} + 2^{${k}} + \\dots + n^{${k}}}{n^{${k + 1}}}$.`,
      `This is $\\dfrac1n\\sum (r/n)^{${k}}$.`, `$\\int_0^1 x^{${k}}\\,dx$.`, `Answer: $\\dfrac{1}{${k + 1}}$.`);
  });

  // Calculus, chapter 22
  W("cal-22b", "sepcircle", "Separable equation with a condition", () => {
    const [p, q, r] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25], [9, 12, 15]][R(0, 5)];
    return out({ p, q, r, ans: q }, `The function $y \\gt 0$ satisfies $\\dfrac{dy}{dx} = -\\dfrac{x}{y}$ with $y(0) = ${r}$. Find $y(${p})$.`,
      `$y\\,dy = -x\\,dx$, so $x^2 + y^2 = ${r * r}$.`, `$y^2 = ${r * r} - ${p * p} = ${q * q}$.`, `Answer: $${q}$.`);
  });
  W("cal-22d", "linpart", "Particular part of a linear equation", () => {
    const n = R(1, 5), m = R(1, 5), ans = 1 / (m + n);
    return out({ n, m, ans }, `The equation $x\\dfrac{dy}{dx} + ${n === 1 ? "" : n}y = x^{${m}}$ has solution $y = k x^{${m}} + C x^{-${n}}$ for $x \\gt 0$. Find $k$.`,
      `Standard form: $y' + \\dfrac{${n}}{x}y = x^{${m - 1}}$, with $\\mu = x^{${n}}$.`, `$x^{${n}}y = \\int x^{${m + n - 1}}dx + C$.`, `Answer: $k = \\dfrac{1}{${m + n}}$.`);
  });
  W("cal-22e", "cooling", "Newton's law of cooling", () => {
    const s = R(2, 6) * 5, D = 16 * R(2, 6), T = R(2, 10), n = R(2, 4), ans = s + D / Math.pow(2, n);
    return out({ s, D, T, n, ans }, `A body at $${s + D}^\\circ$C is placed in surroundings at $${s}^\\circ$C. It cools to $${s + D / 2}^\\circ$C in $${T}$ minutes. Find its temperature after $${n * T}$ minutes.`,
      `The excess $${D}$ halves every $${T}$ minutes.`, `After $${n}$ halvings the excess is $${D}/${Math.pow(2, n)} = ${D / Math.pow(2, n)}$.`, `Answer: $${n3(ans)}^\\circ$C.`);
  });

  W("amo-01", "moseley", "Moseley's law for the Kα line", () => {
    const Z = R(20, 50), ans = (10.2 * (Z - 1) ** 2) / 1000;
    return out({ Z, ans }, `Find the energy of the $K_\\alpha$ X-ray line of an element with atomic number $${Z}$. (Take the screening constant to be 1 and the Rydberg energy to be 13.6 eV.)`,
      `$E = 13.6\\,(Z-1)^2(1 - \\tfrac14) = 10.2\\,(Z-1)^2$ eV.`, `$10.2\\times${Z - 1}^2 = ${Math.round(10.2 * (Z - 1) ** 2)}$ eV.`, `Answer: $E ${eq(ans)}$ keV.`);
  });
  W("amo-01", "duanehunt", "Shortest wavelength of an X-ray tube", () => {
    const V = R(10, 100), ans = 1240 / V;
    return out({ V, ans }, `An X-ray tube is operated at an accelerating voltage of $${V}$ kV. Find the shortest wavelength of the emitted radiation. (Take $hc = 1240$ eV·nm.)`,
      `$\\lambda_{min} = hc/eV$.`, `$\\lambda_{min} = 1240/(${V}\\times10^3)$ nm.`, `Answer: $\\lambda_{min} ${eq(ans)}$ pm.`);
  });
  W("amo-02", "zeesplit", "Zeeman splitting in a field", () => {
    const B = tenth(1, 100), g = pick([["2/3", 2 / 3], ["4/3", 4 / 3], ["2", 2], ["4/5", 4 / 5], ["6/5", 6 / 5], ["1", 1], ["3/2", 3 / 2]]), ans = g[1] * 5.788e-5 * B * 1e6;
    return out({ B, g: g[1], ans }, `A level with Landé factor $g_J = ${g[0]}$ is placed in a magnetic field of $${B}$ T. Find the energy separation between adjacent $M_J$ sublevels. (Take $\\mu_B = 5.788\\times10^{-5}$ eV/T.)`,
      `$\\Delta E = g_J\\mu_B B$.`, `Answer: $\\Delta E ${eq(ans)}$ μeV.`);
  });
  W("amo-02", "normzee", "Normal Zeeman wavelength shift", () => {
    const lam = 10 * R(35, 80), B = tenth(2, 60), ans = ((lam * 1e-9) ** 2 * 5.788e-5 * 1.602e-19 * B) / (6.626e-34 * 2.998e8) * 1e12;
    return out({ lam, B, ans }, `A spectral line of wavelength $${lam}$ nm shows the normal Zeeman effect in a field of $${B}$ T. Find the wavelength separation between the central and an outer component. (Take $\\mu_B = 5.788\\times10^{-5}$ eV/T and $hc = 1240$ eV nm.)`,
      `$\\Delta\\lambda = \\lambda^2\\mu_B B/(hc)$.`, `Answer: $\\Delta\\lambda ${eq(ans)}$ pm.`);
  });
  W("amo-03", "microstates", "Counting microstates of equivalent electrons", () => {
    const [sh, m] = pick([["p", 6], ["d", 10], ["f", 14]]), n = R(2, m - 2), ans = aChoose(m, n);
    return out({ m, n, ans }, `How many microstates (distinct ways of assigning $m_l$ and $m_s$ allowed by the Pauli principle) does the configuration $${sh}^{${n}}$ have?`,
      `The subshell has $${m}$ spin-orbitals.`, `Answer: $\\binom{${m}}{${n}} = ${ans}$.`);
  });
  W("amo-03", "termcount", "Levels in an LS term", () => {
    const L = R(0, 6), S2 = R(0, 6), S = S2 / 2, ans = Math.min(2 * L, S2) + 1, sym = "SPDFGHI"[L];
    return out({ L, S2, ans }, `How many fine-structure levels (values of $J$) does the term $^{${S2 + 1}}${sym}$ contain?`,
      `$L = ${L}$, $S = ${S2 % 2 ? `${S2}/2` : S}$, and $J$ runs from $|L - S|$ to $L + S$.`, `Answer: $${ans}$.`);
  });
  W("amo-04", "bondlen", "Bond length from rotational spacing", () => {
    const m1 = R(1, 16), m2 = R(12, 80), B = tenth(5, 200), mu = (m1 * m2) / (m1 + m2) * 1.6605e-27;
    const ans = Math.sqrt(6.626e-34 / (8 * Math.PI ** 2 * 2.998e10 * B * mu)) * 1e10;
    return out({ m1, m2, B, ans }, `A diatomic molecule made of atoms of masses $${m1}$ u and $${m2}$ u has rotational constant $B = ${B}$ cm⁻¹. Find its bond length. (Take 1 u $= 1.66\\times10^{-27}$ kg.)`,
      `$B = h/(8\\pi^2 c\\mu r^2)$ with $\\mu = ${n3((m1 * m2) / (m1 + m2))}$ u.`, `Answer: $r ${eq(ans)}$ Å.`);
  });
  W("amo-04", "isotope", "Isotope shift of a vibration", () => {
    const w = 10 * R(50, 300), m1 = R(1, 16), m2 = R(12, 40), d = R(1, 3), mu = (a, b) => (a * b) / (a + b), ans = w * Math.sqrt(mu(m1, m2) / mu(m1 + d, m2));
    return out({ w, m1, m2, d, ans }, `A diatomic molecule with atomic masses $${m1}$ u and $${m2}$ u has vibrational wavenumber $${w}$ cm⁻¹. Find the wavenumber when the atom of mass $${m1}$ u is replaced by an isotope of mass $${m1 + d}$ u, assuming the force constant is unchanged.`,
      `$\\tilde\\nu \\propto 1/\\sqrt\\mu$.`, `Answer: $${n3(ans)}$ cm⁻¹.`);
  });
  W("amo-05", "stokes", "Wavelength of a Raman line", () => {
    const lam = pick([488, 514.5, 532, 632.8, 785]), s = 10 * R(20, 330), anti = Math.random() < 0.5, ans = 1e7 / (1e7 / lam + (anti ? s : -s));
    return out({ lam, s, anti, ans }, `Light of wavelength $${lam}$ nm excites a molecule with a Raman-active mode of wavenumber $${s}$ cm⁻¹. Find the wavelength of the ${anti ? "anti-Stokes" : "Stokes"} line.`,
      `$\\tilde\\nu = 10^7/${lam} ${anti ? "+" : "-"} ${s}$ cm⁻¹.`, `Answer: $\\lambda ${eq(ans)}$ nm.`);
  });
  W("amo-05", "rotraman", "Positions of pure rotational Raman lines", () => {
    const B = tenth(2, 200), J = R(0, 12), ans = B * (4 * J + 6);
    return out({ B, J, ans }, `A linear molecule has rotational constant $B = ${B}$ cm⁻¹. In the rigid-rotor approximation, find the Raman shift of the line arising from the transition $J = ${J} \\to ${J + 2}$.`,
      `$\\Delta\\tilde\\nu = B(4J + 6)$.`, `Answer: $${n3(ans)}$ cm⁻¹.`);
  });
  W("amo-06", "lasermode", "Longitudinal mode spacing", () => {
    const L = R(10, 200), n = pick([1, 1.5, 1.76, 3.6]), g = tenth(10, 90), df = 2.998e8 / (2 * n * (L / 100)) / 1e6;
    return out({ L, n, g, ans: df }, `A laser cavity of length $${L}$ cm is filled with a medium of refractive index $${n}$. Find the frequency spacing of adjacent longitudinal modes. (Take $c = 3.00\\times10^8$ m/s.)`,
      `$\\Delta\\nu = c/(2nL)$.`, `Answer: $\\Delta\\nu ${eq(df)}$ MHz.`);
  });
  W("amo-06", "poptherm", "Thermal population at an optical transition", () => {
    const lam = 50 * R(8, 40), T = 100 * R(3, 100), ans = 1.4388e7 / (lam * T);
    return out({ lam, T, ans }, `For a transition of wavelength $${lam}$ nm between two non-degenerate levels in equilibrium at $${T}$ K, the population ratio is $N_2/N_1 = e^{-x}$. Find $x$. (Take $hc/k = 1.439\\times10^{-2}$ m K.)`,
      `$x = hc/(\\lambda kT)$.`, `Answer: $x ${eq(ans)}$.`);
  });

  // 9.03 to 9.08
  W("np-03", "rotlevel", "Rotational band energies", () => {
    const E2 = R(40, 160), J = 2 * R(2, 9), ans = (E2 * J * (J + 1)) / 6;
    return out({ E2, J, ans }, `The first $2^+$ state of a deformed even–even nucleus lies at $${E2}$ keV. Assuming a rigid rotational band built on the $0^+$ ground state, find the energy of the $${J}^+$ state.`,
      `$E_J \\propto J(J+1)$, so $E_J = E_2\\,J(J+1)/6$.`, `Answer: $${n3(ans)}$ keV.`);
  });
  W("np-03", "radius", "Nuclear radii", () => {
    const A = R(8, 240), B = R(8, 240), ans = 1.2 * Math.cbrt(A);
    return out({ A, B, ans }, `Using $R = r_0 A^{1/3}$ with $r_0 = 1.2$ fm, find the radius of a nucleus with mass number $${A}$, and its ratio to the radius of a nucleus with mass number $${B}$.`,
      `$R = 1.2\\times${A}^{1/3}$.`, `Answer: $R ${eq(ans)}$ fm, and the ratio is $(${A}/${B})^{1/3} ${eq(Math.cbrt(A / B))}$.`);
  });
  W("np-04", "shellj", "Spin and parity from the shell model", () => {
    const levels = [["1s_{1/2}", 2, 1, 0], ["1p_{3/2}", 4, 3, 1], ["1p_{1/2}", 2, 1, 1], ["1d_{5/2}", 6, 5, 2], ["2s_{1/2}", 2, 1, 0], ["1d_{3/2}", 4, 3, 2], ["1f_{7/2}", 8, 7, 3], ["2p_{3/2}", 4, 3, 1], ["1f_{5/2}", 6, 5, 3], ["2p_{1/2}", 2, 1, 1], ["1g_{9/2}", 10, 9, 4]];
    const fill = (N) => { let left = N; for (const lv of levels) { if (left <= lv[1]) return lv; left -= lv[1]; } return levels[levels.length - 1]; };
    const odd = 2 * R(1, 24) + 1, protonOdd = Math.random() < 0.5, lv = fill(odd), even = odd + (protonOdd ? pick([1, 3]) : pick([-1, 1])), Z = protonOdd ? odd : even, N = protonOdd ? even : odd;
    return out({ odd, ans: lv[2] / 2 * (lv[3] % 2 ? -1 : 1) }, `Using the single-particle shell model (level order $1s_{1/2}, 1p_{3/2}, 1p_{1/2}, 1d_{5/2}, 2s_{1/2}, 1d_{3/2}, 1f_{7/2}, 2p_{3/2}, 1f_{5/2}, 2p_{1/2}, 1g_{9/2}$), predict the ground-state spin and parity of the nucleus with $Z = ${Z}$ and $N = ${N}$.`,
      `The odd nucleon is a ${protonOdd ? "proton" : "neutron"}: number $${odd}$.`, `It sits in the $${lv[0]}$ level.`, `Answer: $J^P = ${lv[2]}/2^{${lv[3] % 2 ? "-" : "+"}}$.`);
  });
  W("np-04", "schmidt", "Schmidt magnetic moment", () => {
    const l = R(1, 6), up = Math.random() < 0.5, proton = Math.random() < 0.5, j = up ? l + 0.5 : l - 0.5, gl = proton ? 1 : 0, gs = proton ? 5.586 : -3.826;
    const ans = up ? gl * (j - 0.5) + gs / 2 : (j / (j + 1)) * (gl * (j + 1.5) - gs / 2);
    return out({ l, up, proton, ans }, `Find the Schmidt magnetic moment, in nuclear magnetons, for a single odd ${proton ? "proton" : "neutron"} with $l = ${l}$ and $j = ${2 * j}/2$. (Take $g_s = ${gs}$ and $g_l = ${gl}$.)`,
      up ? "For $j = l + \\tfrac12$: $\\mu = g_l(j - \\tfrac12) + g_s/2$." : "For $j = l - \\tfrac12$: $\\mu = \\dfrac{j}{j+1}\\,[g_l(j + \\tfrac32) - g_s/2]$.", `Answer: $\\mu ${eq(ans)}\\,\\mu_N$.`);
  });
  W("np-05", "activity", "Radioactive decay", () => {
    const T = R(2, 60), t = R(2, 200), A0 = 10 * R(5, 200), ans = A0 * 2 ** (-t / T);
    return out({ T, t, A0, ans }, `A sample of a radioactive isotope with half-life $${T}$ days has an initial activity of $${A0}$ kBq. Find its activity after $${t}$ days.`,
      `$A = A_0\\,2^{-t/T}$.`, `The number of half-lives is $${t}/${T} ${eq(t / T)}$.`, `Answer: $A ${eq(ans)}$ kBq.`);
  });
  W("np-05", "recoil", "Recoil energy in gamma emission", () => {
    const E = 10 * R(5, 300), A = R(10, 240), ans = (E * E) / (2 * A * 931.494 * 1000) * 1000;
    return out({ E, A, ans }, `A free nucleus of mass number $${A}$, initially at rest, emits a gamma photon of energy $${E}$ keV. Find the recoil energy of the nucleus. (Take 1 u $= 931.5$ MeV/$c^2$.)`,
      `$E_R = E_\\gamma^2/(2Mc^2)$.`, `Answer: $E_R ${eq(ans)}$ eV.`);
  });
  W("np-06", "attenu", "Attenuation of a neutron beam", () => {
    const n = tenth(20, 90), s = tenth(5, 400), x = tenth(2, 50), S = n * 1e22 * s * 1e-24, ans = 100 * Math.exp(-S * x);
    return out({ n, s, x, ans }, `A material has $${n}\\times10^{22}$ nuclei per cm³, each with a total neutron cross section of $${s}$ barn. What percentage of a narrow neutron beam passes through a $${x}$ cm thick slab without interacting?`,
      `$\\Sigma = n\\sigma ${eq(S)}$ cm⁻¹.`, `Answer: $100\\,e^{-\\Sigma x} ${eq(ans)}\\%$.`);
  });
  W("np-06", "fraction", "Energy lost in an elastic collision", () => {
    const A = R(2, 240), ans = (100 * 4 * A) / (1 + A) ** 2;
    return out({ A, ans }, `A neutron makes a head-on elastic collision with a nucleus of mass number $${A}$ at rest. What percentage of its kinetic energy is transferred to the nucleus? (Treat the motion as non-relativistic and take the mass ratio equal to $${A}$.)`,
      `Fraction $= 4A/(1+A)^2$.`, `Answer: $${n3(ans)}\\%$.`);
  });
  W("np-07", "twobodyp", "Momentum in a two-body decay", () => {
    const M = 10 * R(50, 250), m = 5 * R(0, 40), ans = (M * M - m * m) / (2 * M);
    if (m >= M) return GEN.twobodyp.make();
    return out({ M, m, ans }, `A particle of rest energy $${M}$ MeV at rest decays into a particle of rest energy $${m}$ MeV and a massless particle. Find the momentum of either product.`,
      `$p c = (M^2 - m^2)c^2/(2M)$.`, `Answer: $p = ${n3(ans)}$ MeV/$c$.`);
  });
  W("np-07", "allowed", "Which conservation law forbids the process?", () => {
    const list = [
      ["\\mu^- \\to e^- + \\gamma", "lepton flavour (electron and muon numbers)"], ["p \\to e^+ + \\pi^0", "baryon number (and lepton number)"], ["n \\to p + e^- + \\nu_e", "lepton number"],
      ["\\pi^- + p \\to \\pi^0 + \\Lambda^0", "strangeness, so it cannot go by the strong interaction"], ["p + p \\to p + p + n", "baryon number"], ["\\mu^+ \\to e^+ + \\nu_e", "muon number"],
      ["e^- \\to \\nu_e + \\gamma", "electric charge"], ["\\pi^+ \\to \\mu^+ + \\bar\\nu_\\mu", "lepton number"], ["p + \\bar p \\to \\gamma", "momentum and energy (a single photon)"],
      ["K^- + p \\to n + n", "electric charge balances, but baryon number and strangeness do not"], ["\\Lambda^0 \\to p + K^-", "energy (the products are heavier than the parent)"], ["\\tau^- \\to \\mu^- + \\nu_\\mu + \\nu_\\tau", "muon number"],
      ["\\Sigma^+ \\to n + e^+ + \\nu_e", "the $\\Delta S = \\Delta Q$ rule"], ["\\pi^0 \\to \\gamma + \\gamma + \\gamma", "charge-conjugation parity"], ["\\nu_\\mu + n \\to \\mu^+ + p", "lepton number (and charge)"],
    ];
    const i = R(0, list.length - 1);
    return out({ i, ans: i }, `Consider the process $${list[i][0]}$. State the conservation law or selection rule that forbids it (or forbids it in the strong interaction).`,
      "Check charge, baryon number, each lepton number, energy, and strangeness in turn.", `Answer: ${list[i][1]}.`);
  });
  W("np-08", "quarkq", "Quantum numbers from quark content", () => {
    const q = { u: [2, 0, 0], d: [-1, 0, 0], s: [-1, -1, 0], c: [2, 0, 1], b: [-1, 0, 0] }, bary = Math.random() < 0.5, f = ["u", "d", "s", "c"];
    const a = pick(f), b = pick(f), c = pick(f);
    const parts = bary ? [[a, 1], [b, 1], [c, 1]] : [[a, 1], [b, -1]];
    const Q = parts.reduce((t, [x, s]) => t + s * q[x][0], 0) / 3, S = parts.reduce((t, [x, s]) => t + s * q[x][1], 0), C = parts.reduce((t, [x, s]) => t + s * q[x][2], 0);
    const name = parts.map(([x, s]) => (s > 0 ? x : `\\bar ${x}`)).join("\\,");
    return out({ name, ans: Q }, `Find the electric charge (in units of $e$), the strangeness and the charm of a ${bary ? "baryon" : "meson"} with quark content $${name}$.`,
      "Charges: $u, c = +2/3$; $d, s = -1/3$. An $s$ quark has $S = -1$, a $c$ quark has $C = +1$, and antiquarks reverse the signs.", `Answer: $Q = ${Q}$, $S = ${S}$, $C = ${C}$.`);
  });
  W("np-08", "isoratio", "Isospin and cross-section ratios", () => {
    const k = R(2, 40), i = R(0, 2), sig32 = 9 * k;
    const t = [["\\pi^+ p \\to \\pi^+ p", 1], ["\\pi^- p \\to \\pi^- p", 1 / 9], ["\\pi^- p \\to \\pi^0 n", 2 / 9]][i], j = (i + R(1, 2)) % 3;
    const u = [["\\pi^+ p \\to \\pi^+ p", 1], ["\\pi^- p \\to \\pi^- p", 1 / 9], ["\\pi^- p \\to \\pi^0 n", 2 / 9]][j], ans = sig32 * u[1];
    return out({ k, i, j, ans }, `At the $\\Delta(1232)$ resonance only the isospin $3/2$ amplitude is important. The cross section for $${t[0]}$ is $${n3(sig32 * t[1])}$ mb. Find the cross section for $${u[0]}$ at the same energy.`,
      "The ratios $\\pi^+p : \\pi^-p\\ \\text{elastic} : \\text{charge exchange} = 9 : 1 : 2$.", `Answer: $${n3(ans)}$ mb.`);
  });

  // 0.03 to 0.08
  W("hs-03", "pulleyI", "Block unwinding from a solid pulley", () => {
    const m = tenth(5, 80), M = tenth(5, 120), ans = (m * 9.8) / (m + M / 2);
    return out({ m, M, ans }, `A block of mass $${m}$ kg hangs from a light string wound on a uniform solid cylindrical pulley of mass $${M}$ kg, which turns without friction. Find the acceleration of the block. (Take $g = 9.8$ m/s².)`,
      `$mg - T = ma$ and $TR = I\\alpha = \\tfrac12 MRa$.`, `$a = mg/(m + M/2)$.`, `Answer: $a ${eq(ans)}$ m/s².`);
  });
  W("hs-03", "torquespin", "Angular acceleration from a torque", () => {
    const F = R(5, 90), Rr = tenth(1, 10), M = R(1, 25), shape = pick([["solid disc", 0.5], ["thin ring", 1]]), ans = F / (shape[1] * M * Rr);
    return out({ F, Rr, M, c: shape[1], ans }, `A ${shape[0]} of mass $${M}$ kg and radius $${Rr}$ m is free to rotate about its central axis. A constant tangential force of $${F}$ N acts at its rim. Find its angular acceleration.`,
      `$\\tau = FR = I\\alpha$ with $I = ${shape[1]}\\,MR^2$.`, `Answer: $\\alpha ${eq(ans)}$ rad/s².`);
  });
  W("hs-04", "rollspeed", "Speed after rolling down a height", () => {
    const h = tenth(2, 80), b = pick([["solid sphere", 0.4], ["thin spherical shell", 2 / 3], ["solid cylinder", 0.5], ["thin ring", 1]]), ans = Math.sqrt((2 * 9.8 * h) / (1 + b[1]));
    return out({ h, c: b[1], ans }, `A ${b[0]} starts from rest and rolls without slipping down an incline, descending a vertical height of $${h}$ m. Find the speed of its centre at the bottom. (Take $g = 9.8$ m/s².)`,
      `$mgh = \\tfrac12 mv^2(1 + I/mR^2)$ with $I/mR^2 = ${n3(b[1])}$.`, `Answer: $v ${eq(ans)}$ m/s.`);
  });
  W("hs-04", "rollmu", "Friction needed for rolling", () => {
    const th = 5 * R(2, 12), b = pick([["solid sphere", 0.4], ["thin spherical shell", 2 / 3], ["solid cylinder", 0.5], ["thin ring", 1]]), ans = (Math.tan((th * Math.PI) / 180) * b[1]) / (1 + b[1]);
    return out({ th, c: b[1], ans }, `Find the minimum coefficient of static friction needed for a ${b[0]} to roll without slipping down an incline of angle $${th}^\\circ$.`,
      `$\\mu_{min} = \\dfrac{k}{1+k}\\tan\\theta$ with $k = I/mR^2 = ${n3(b[1])}$.`, `Answer: $\\mu ${eq(ans)}$.`);
  });
  W("hs-05", "capcombo", "Series and parallel capacitors", () => {
    const a = R(2, 40), b = R(2, 40), c = R(2, 40), ans = ((a + b) * c) / (a + b + c);
    return out({ a, b, c, ans }, `Capacitors of $${a}$ μF and $${b}$ μF are connected in parallel, and this combination is connected in series with a capacitor of $${c}$ μF. Find the equivalent capacitance.`,
      `Parallel part: $${a} + ${b} = ${a + b}$ μF.`, `Series: $\\dfrac{${a + b}\\times${c}}{${a + b + c}}$.`, `Answer: $C ${eq(ans)}$ μF.`);
  });
  W("hs-05", "sharecharge", "Sharing charge between capacitors", () => {
    const C1 = R(1, 20), C2 = R(1, 20), V = 10 * R(1, 30), ans = 0.5 * ((C1 * C2) / (C1 + C2)) * V * V;
    return out({ C1, C2, V, ans }, `A capacitor of $${C1}$ μF charged to $${V}$ V is connected across an uncharged capacitor of $${C2}$ μF. Find the energy lost in reaching the final steady state.`,
      `$\\Delta U = \\tfrac12\\dfrac{C_1C_2}{C_1+C_2}V^2$.`, `Answer: $${n3(ans)}$ μJ.`);
  });
  W("hs-06", "rltime", "Growth of current in an RL circuit", () => {
    const V = R(3, 48), Rr = R(2, 60), L = 5 * R(2, 100), k = tenth(5, 40), I = (V / Rr) * (1 - Math.exp(-k));
    return out({ V, Rr, L, k, ans: I }, `A coil of inductance $${L}$ mH and total resistance $${Rr}$ Ω is connected to a $${V}$ V battery. Find the current after a time equal to $${k}$ time constants.`,
      `$\\tau = L/R ${eq(L / Rr)}$ ms.`, `$I = (V/R)(1 - e^{-t/\\tau})$.`, `Answer: $I ${eq(I)}$ A.`);
  });
  W("hs-06", "rchalf", "Time to reach a given charge", () => {
    const Rr = R(1, 100), C = R(1, 100), p = 5 * R(2, 19), ans = -Rr * C * Math.log(1 - p / 100);
    return out({ Rr, C, p, ans }, `A capacitor of $${C}$ μF is charged through a resistor of $${Rr}$ kΩ from a constant voltage source. How long does it take for the charge to reach $${p}\\%$ of its final value?`,
      `$q = Q(1 - e^{-t/RC})$, with $RC = ${Rr * C}$ ms.`, `Answer: $t = -RC\\ln(1 - ${p / 100}) ${eq(ans)}$ ms.`);
  });
  W("hs-07", "lcrI", "Current in a series LCR circuit", () => {
    const V = 10 * R(1, 30), Rr = 5 * R(1, 40), XL = 10 * R(1, 50), XC = 10 * R(1, 50), ans = V / Math.hypot(Rr, XL - XC);
    return out({ V, Rr, XL, XC, ans }, `A series circuit with $R = ${Rr}$ Ω, inductive reactance $${XL}$ Ω and capacitive reactance $${XC}$ Ω is connected to an alternating supply of rms voltage $${V}$ V. Find the rms current.`,
      `$Z = \\sqrt{R^2 + (X_L - X_C)^2} ${eq(Math.hypot(Rr, XL - XC))}$ Ω.`, `Answer: $I ${eq(ans)}$ A.`);
  });
  W("hs-07", "qfactor", "Quality factor and resonance", () => {
    const L = R(1, 100), C = R(1, 100), Rr = R(2, 60), ans = Math.sqrt((L * 1e-3) / (C * 1e-9)) / Rr;
    return out({ L, C, Rr, ans }, `A series LCR circuit has $L = ${L}$ mH, $C = ${C}$ nF and $R = ${Rr}$ Ω. Find its quality factor at resonance.`,
      `$Q = \\dfrac{1}{R}\\sqrt{L/C}$.`, `Answer: $Q ${eq(ans)}$.`);
  });
  W("hs-08", "lcsplit", "Energy sharing in an LC circuit", () => {
    const f = pick([2, 3, 4, 5, 6, 8, 10]), L = R(1, 90), C = R(1, 90), ans = 2 * Math.PI * Math.sqrt(L * 1e-3 * C * 1e-6) * 1000 * (Math.acos(1 / f) / (2 * Math.PI));
    return out({ f, L, C, ans }, `In an ideal LC circuit with $L = ${L}$ mH and $C = ${C}$ μF, the capacitor carries its maximum charge at $t = 0$. Find the first time at which the charge has fallen to $1/${f}$ of its maximum.`,
      `$q = Q\\cos\\omega t$ with $\\omega = 1/\\sqrt{LC}$.`, `$t = \\sqrt{LC}\\,\\cos^{-1}(1/${f})$.`, `Answer: $t ${eq(ans)}$ ms.`);
  });
  W("hs-08", "lcpeak", "Peak current in an LC circuit", () => {
    const L = R(1, 100), C = R(1, 100), V = R(2, 100), ans = V * Math.sqrt((C * 1e-6) / (L * 1e-3));
    return out({ L, C, V, ans }, `A capacitor of $${C}$ μF charged to $${V}$ V is connected across an ideal inductor of $${L}$ mH. Find the maximum current in the circuit.`,
      `$\\tfrac12 LI^2 = \\tfrac12 CV^2$.`, `Answer: $I = V\\sqrt{C/L} ${eq(ans)}$ A.`);
  });

  // Every generator belongs to a lesson (default: lesson 01). "Mixed" draws only from lessons you've started.
  for (const k of Object.keys(GEN)) GEN[k].lesson = GEN[k].lesson || "math-01";
  const started = () => {
    const LS = HUB.S.lessons || {};
    const ids = new Set(Object.keys(GEN).map((k) => GEN[k].lesson).filter((id) => LS[id] && (LS[id].finished || LS[id].max > 0)));
    if (!ids.size) ids.add("math-01");
    return Object.keys(GEN).filter((k) => ids.has(GEN[k].lesson));
  };
  // Mixed mode: first pick a lesson (each started lesson equally likely, however many problem
  // types it has), then a type within it, avoiding the last few types shown.
  const recent = [];
  const pickMixed = () => {
    const keys = started(), byLesson = {};
    for (const k of keys) (byLesson[GEN[k].lesson] = byLesson[GEN[k].lesson] || []).push(k);
    const lessons = Object.keys(byLesson), avoid = recent.slice(-Math.min(3, keys.length - 1));
    let k;
    for (let tries = 0; tries < 20; tries++) { k = pick(byLesson[pick(lessons)]); if (!avoid.includes(k)) break; }
    recent.push(k); if (recent.length > 5) recent.shift();
    return k;
  };
  window.GYM_PICK_MIXED = pickMixed; // exposed for testing

  window.GYM_GEN = GEN; // exposed for testing

  // ---------- UI ----------
  document.addEventListener("DOMContentLoaded", () => {
    const sel = document.getElementById("type"), area = document.getElementById("problem"), statEl = document.getElementById("gymstats");
    const groups = (window.LESSONS || []).filter((l) => Object.values(GEN).some((g) => g.lesson === l.id));
    sel.innerHTML = `<option value="mixed">🔀 Mixed: every lesson you've started (best for memory)</option>` +
      groups.map((l) => `<optgroup label="Lesson ${l.module !== 1 && /^\d+$/.test(l.n) ? l.module + "." : ""}${l.n} · ${l.title}">` +
        Object.entries(GEN).filter(([, g]) => g.lesson === l.id).map(([k, g]) => `<option value="${k}">${g.name}</option>`).join("") + `</optgroup>`).join("");
    const G = () => (HUB.S.gym = HUB.S.gym || {});
    let cur;

    function showStats() {
      const g = G(); const rows = Object.entries(GEN).map(([k, x]) => { const s = g[k] || { r: 0, w: 0 }; return { k, name: x.name, ...s, n: s.r + s.w }; });
      const tot = rows.reduce((a, b) => a + b.n, 0), right = rows.reduce((a, b) => a + b.r, 0);
      const weak = rows.filter((r) => r.n >= 2).sort((a, b) => a.r / a.n - b.r / b.n)[0];
      statEl.innerHTML = `<div class="stats"><div><b>${tot}</b>problems solved</div><div><b>${tot ? Math.round((100 * right) / tot) : 0}%</b>right first time</div><div><b>${HUB.streak()} 🔥</b>day streak</div></div>` +
        (weak && weak.r / weak.n < 0.8 ? `<p>Weakest spot: <b>${weak.name}</b> (${weak.r}/${weak.n}). <a href="#" id="drill">Drill it →</a></p>` : "") +
        `<table><tr><th>Type</th><th>Right</th><th>Slipped</th></tr>${rows.map((r) => `<tr><td>${r.name}</td><td>${r.r}</td><td>${r.w}</td></tr>`).join("")}</table>`;
      const dr = document.getElementById("drill"); if (dr) dr.onclick = (e) => { e.preventDefault(); sel.value = weak.k; newProblem(); };
    }

    function newProblem() {
      const k = sel.value === "mixed" ? pickMixed() : sel.value;
      const pr = GEN[k].make(); cur = k;
      area.innerHTML = `<div class="try"><span class="tagline">✍️ ${GEN[k].name}: solve on paper first</span><div>${pr.prompt}</div>
        <div class="walk">${pr.steps.map((s) => `<div class="ln">${s}</div>`).join("")}</div>
        <div class="walkctl" id="rategym" style="display:none"><span class="stepcount">How did you do?</span>
          <button class="btn good" data-r="r">✓ Got it right</button><button class="btn bad" data-r="w">✗ Slipped somewhere</button></div></div>`;
      HUB.math(area);
      const walk = area.querySelector(".walk");
      setupWalk(walk);
      const lines = walk.querySelectorAll(".ln");
      const obs = new MutationObserver(() => { if (![...lines].some((l) => l.classList.contains("hid"))) area.querySelector("#rategym").style.display = "flex"; });
      lines.forEach((l) => obs.observe(l, { attributes: true }));
      area.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => {
        const g = G(); g[cur] = g[cur] || { r: 0, w: 0 }; g[cur][b.dataset.r]++; HUB.markActive(); HUB.save(); showStats(); newProblem();
      }));
    }
    document.getElementById("newp").onclick = newProblem;
    sel.onchange = newProblem;
    newProblem(); showStats();
  });
})();
