// Mock generators: every mock gets fresh numbers. make(R) returns { q, opts, sol, val }.
// opts[0] is the correct option; the engine shuffles. Distractors come from typical mistakes.
// `val` holds the parameters and numeric answer so tools/check_mock.js can verify independently.
(() => {
  const r = String.raw;
  const G = (window.MOCK_GEN = []);
  const add = (id, sec, mod, lesson, topic, make) => G.push({ id, sec, mod, lesson, topic, make });
  const n3 = (x) => {
    const s = Number(x.toPrecision(3));
    return Math.abs(s) >= 1e4 || (s !== 0 && Math.abs(s) < 1e-2) ? x.toExponential(2).replace(/e\+?(-?\d+)/, r`\times10^{` + "$1}") : String(s);
  };
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const fr = (a, b) => { const g = gcd(a, b) || 1; a /= g; b /= g; return b === 1 ? String(a) : `\\dfrac{${a}}{${b}}`; };
  // Four different options from a correct one and candidate distractors.
  const four = (correct, wrong) => {
    const out = [correct];
    for (const w of wrong) if (out.length < 4 && !out.includes(w)) out.push(w);
    if (out.length < 4) throw new Error("too few distinct options: " + correct);
    return out;
  };
  const M = (s) => `$${s}$`;

  // ---------- 1 · Mathematical methods ----------
  add("g-m-fint", "C", 1, "math-08", "Contour integration", (R) => {
    const a = R(1, 3), k = R(1, 3);
    const e = `e^{-${a * k}}`;
    const form = (num, den) => M(r`\dfrac{${num}\,\pi}{${den}}\,${e}`);
    return {
      q: r`Evaluate the integral $\displaystyle\int_{-\infty}^{\infty}\dfrac{\cos ${k}x}{(x^2 + ${a * a})^2}\,dx$.`,
      opts: four(form(1 + a * k, 2 * a ** 3), [form(1, a), form(1 + a * k, 4 * a ** 3), form(a * k, 2 * a ** 3), form(1 + a * k, a ** 3), form(1, 2 * a ** 3)]),
      sol: r`Close the contour in the upper half plane for $e^{i${k}z}/(z^2+${a * a})^2$.<br>There is a double pole at $z = ${a}i$.<br>The general result is $\dfrac{\pi(1 + ka)e^{-ka}}{2a^3}$ with $k = ${k}$ and $a = ${a}$.`,
      val: { a, k, ans: (Math.PI * (1 + a * k) * Math.exp(-a * k)) / (2 * a ** 3) },
    };
  });
  add("g-m-leg", "C", 1, "math-06", "Legendre polynomials", (R) => {
    const l = R(1, 6), num = 2 * (l + 1), den = (2 * l + 1) * (2 * l + 3);
    return {
      q: r`What is the value of $\displaystyle\int_{-1}^{1} x\,P_{${l}}(x)\,P_{${l + 1}}(x)\,dx$, where $P_n$ is the Legendre polynomial of degree $n$?`,
      opts: four(M(fr(num, den)), [M(fr(2, 2 * l + 3)), M(fr(2 * l, den)), M(fr(l + 1, den)), M("0"), M(fr(2, 2 * l + 1))]),
      sol: r`Use $(2n+1)xP_n = (n+1)P_{n+1} + nP_{n-1}$ with $n = ${l}$.<br>Only the $P_{${l + 1}}$ term survives.<br>The integral is $\dfrac{${l + 1}}{${2 * l + 1}}\cdot\dfrac{2}{${2 * l + 3}}$.`,
      val: { l, ans: num / den },
    };
  });
  add("g-m-cont", "C", 1, "math-08", "Contour integration", (R) => {
    const [a, b, s] = [[5, 3, 4], [5, 4, 3], [13, 5, 12], [13, 12, 5], [10, 6, 8], [17, 8, 15]][R(0, 5)];
    return {
      q: r`Evaluate $\displaystyle\int_0^{2\pi}\dfrac{d\theta}{(${a} + ${b}\cos\theta)^2}$.`,
      opts: four(M(r`\dfrac{2\pi\times ${a}}{${s}^3}`), [M(r`\dfrac{2\pi}{${s}}`), M(r`\dfrac{2\pi}{${s}^2}`), M(r`\dfrac{2\pi\times ${b}}{${s}^3}`), M(r`\dfrac{\pi\times ${a}}{${s}^3}`)]),
      sol: r`$\displaystyle\int_0^{2\pi}\dfrac{d\theta}{a + b\cos\theta} = \dfrac{2\pi}{\sqrt{a^2 - b^2}}$.<br>Differentiate with respect to $a$ and change the sign: the result is $\dfrac{2\pi a}{(a^2-b^2)^{3/2}}$.<br>Here $\sqrt{a^2 - b^2} = ${s}$.`,
      val: { a, b, ans: (2 * Math.PI * a) / s ** 3 },
    };
  });
  add("g-m-trap", "B", 1, "math-12", "Numerical integration", (R) => {
    const n = R(2, 8);
    return {
      q: r`The integral $\displaystyle\int_0^1 x^2\,dx$ is estimated by the trapezoidal rule with $${n}$ equal strips. By how much does the estimate exceed the exact value?`,
      opts: four(M(fr(1, 6 * n * n)), [M(fr(1, 12 * n * n)), M(fr(1, 3 * n * n)), M(fr(1, 6 * n)), M("0")]),
      sol: r`The leading error is $\dfrac{h^2}{12}\left[f'(1) - f'(0)\right]$, which is exact for a quadratic.<br>With $h = 1/${n}$ it equals $\dfrac{1}{6\times ${n * n}}$.`,
      val: { n, ans: 1 / (6 * n * n) },
    };
  });

  // ---------- 2 · Classical mechanics ----------
  add("g-cm-hoop", "C", 2, "mech-05", "Small oscillations", (R) => {
    const m = R(2, 5);
    return {
      q: r`A bead slides without friction on a circular hoop of radius $R$ that rotates about its vertical diameter with constant angular velocity $\omega = ${m}\sqrt{g/R}$. What is the angular frequency of small oscillations of the bead about its stable off-axis equilibrium position?`,
      opts: four(M(r`\sqrt{${m * m} - \dfrac{1}{${m * m}}}\,\sqrt{g/R}`), [
        M(r`\sqrt{${m * m} - 1}\,\sqrt{g/R}`), M(r`${m}\sqrt{g/R}`), M(r`\sqrt{1 - \dfrac{1}{${m * m}}}\,\sqrt{g/R}`), M(r`\sqrt{${m * m} + \dfrac{1}{${m * m}}}\,\sqrt{g/R}`)]),
      sol: r`The equilibrium angle satisfies $\cos\theta_0 = g/\omega^2R = 1/${m * m}$.<br>Linearising $\ddot\theta = \sin\theta(\omega^2\cos\theta - g/R)$ gives $\Omega^2 = \omega^2\sin^2\theta_0$.<br>So $\Omega^2 = (g/R)\left(${m * m} - 1/${m * m}\right)$.`,
      val: { m, ans: Math.sqrt(m * m - 1 / (m * m)) },
    };
  });
  add("g-cm-kepler", "C", 2, "mech-04", "Kepler orbits", (R) => {
    const [p, qq] = [[3, 5], [2, 3], [3, 4], [4, 5], [5, 6], [5, 8]][R(0, 5)];
    return {
      q: r`A planet moves in a circular orbit around a star. The mass of the star suddenly drops to a fraction $${p}/${qq}$ of its original value, without disturbing the velocity of the planet. What is the eccentricity of the new orbit?`,
      opts: four(M(fr(qq - p, p)), [M(fr(qq - p, qq)), M(fr(p, qq)), M(fr(2 * p - qq, qq)), M(fr(2 * (qq - p), qq)), M("0")]),
      sol: r`Just after the change the velocity is still tangential, so the point is an apsis of the new orbit.<br>$v^2 = GM/r$ and the new mass is $fM$ with $f = ${p}/${qq}$.<br>For a tangential launch, $e = |v^2r/(GfM) - 1| = 1/f - 1$.`,
      val: { f: p / qq, ans: qq / p - 1 },
    };
  });
  add("g-cm-power", "C", 2, "mech-04", "Central forces", (R) => {
    const n = [1, 3, 4, 5, 6][R(0, 4)];
    const s = (k) => (Number.isInteger(Math.sqrt(k)) ? M(String(Math.sqrt(k))) : M(r`\sqrt{${k}}`));
    return {
      q: r`A particle moves in the central potential $V(r) = \lambda r^{${n}}$ with $\lambda \gt 0$. For small radial perturbations of a circular orbit, what is the ratio of the radial oscillation frequency to the orbital angular frequency?`,
      opts: four(s(n + 2), [s(n + 3), s(n), s(n + 1), s(n + 4), M("2")]),
      sol: r`The force is $F \propto -r^{${n - 1}}$.<br>For $F \propto r^k$, $\omega_r/\omega_\theta = \sqrt{3 + k}$.<br>With $k = ${n - 1}$ the ratio is $\sqrt{${n + 2}}$.`,
      val: { n, ans: Math.sqrt(n + 2) },
    };
  });
  add("g-cm-stick", "C", 2, "mech-07", "Relativistic collisions", (R) => {
    const g = R(2, 7);
    const s = (k) => (Number.isInteger(Math.sqrt(k)) ? M(`${Math.sqrt(k)}\\,m`) : M(r`\sqrt{${k}}\,m`));
    return {
      q: r`A particle of rest mass $m$ and Lorentz factor $\gamma = ${g}$ collides with an identical particle at rest, and the two stick together. What is the rest mass of the composite particle?`,
      opts: four(s(2 * (1 + g)), [M(`${g + 1}\\,m`), s(2 * g), M("2\\,m"), s((g + 1) * (g + 1) + 1), s(4 * g)]),
      sol: r`$M^2c^4 = E_{tot}^2 - p^2c^2$ with $E_{tot} = (\gamma + 1)mc^2$ and $p^2c^2 = (\gamma^2 - 1)m^2c^4$.<br>So $M^2 = 2(\gamma + 1)m^2 = ${2 * (g + 1)}\,m^2$.`,
      val: { g, ans: Math.sqrt(2 * (1 + g)) },
    };
  });

  // ---------- 3 · Electromagnetic theory ----------
  add("g-em-modes", "C", 3, "em-07", "Waveguides", (R) => {
    const x = [2.1, 2.5, 3.1, 3.5, 4.2][R(0, 4)];
    let te = 0, tm = 0;
    for (let m = 0; m < 10; m++) for (let n = 0; n < 10; n++) {
      if (Math.hypot(m, 2 * n) >= x || (!m && !n)) continue;
      te++; if (m && n) tm++;
    }
    const t = te + tm;
    return {
      q: r`A hollow rectangular waveguide has cross-section $a \times b$ with $a = 2b$. It is excited at a frequency $f = ${x}\,f_{10}$, where $f_{10}$ is the cut-off frequency of the $\text{TE}_{10}$ mode. How many TE and TM modes in total can propagate?`,
      opts: four(M(String(t)), [M(String(te)), M(String(t + 1)), M(String(t - 1)), M(String(2 * te)), M(String(t + 2))]),
      sol: r`The cut-off is $f_{mn} = f_{10}\sqrt{m^2 + 4n^2}$.<br>TE modes allow one of $m, n$ to be zero; TM modes need both to be at least $1$.<br>With $\sqrt{m^2 + 4n^2} \lt ${x}$ there are $${te}$ TE and $${tm}$ TM modes.`,
      val: { x, ans: t },
    };
  });
  add("g-em-boost", "C", 3, "em-09", "Field transformation", (R) => {
    const [p, qq, s] = [[3, 5, 4], [4, 5, 3], [5, 13, 12], [12, 13, 5], [8, 17, 15]][R(0, 4)];
    const k = R(2, 6), B = k * qq, ans = k * s;
    return {
      q: r`In a frame $S$ there are uniform perpendicular fields with $B = ${B}\ \text{mT}$ and $E = \dfrac{${p}}{${qq}}\,cB$. What is the magnitude of the magnetic field in the frame in which the electric field vanishes?`,
      opts: four(M(r`${ans}\ \text{mT}`), [M(r`${n3((B * qq) / s)}\ \text{mT}`), M(r`${B}\ \text{mT}`), M(r`${k * (qq - p)}\ \text{mT}`), M(r`${k * p}\ \text{mT}`)]),
      sol: r`The boost speed is $v = E/B = (${p}/${qq})c$.<br>The invariant $B^2 - E^2/c^2$ gives $B' = B\sqrt{1 - (${p}/${qq})^2}$.<br>$B' = ${B}\times ${s}/${qq} = ${ans}\ \text{mT}$.`,
      val: { beta: p / qq, B, ans },
    };
  });
  add("g-em-gsphere", "C", 3, "em-02", "Method of images", (R) => {
    const n = R(2, 5);
    const num = n, den = (n * n - 1) ** 2;
    const f = (a, b) => M(r`${fr(a, b)}\,\dfrac{kq^2}{R^2}`);
    return {
      q: r`A point charge $q$ is held at a distance $d = ${n}R$ from the centre of a grounded conducting sphere of radius $R$. What is the magnitude of the force on the charge? Take $k = 1/4\pi\varepsilon_0$.`,
      opts: four(f(num, den), [f(1, (n - 1) ** 2), f(1, n * n), f(1, n * (n - 1) ** 2), f(1, den), f(n, n * n - 1)]),
      sol: r`The image charge is $-q/${n}$ at distance $R/${n}$ from the centre.<br>The separation is $(${n} - 1/${n})R = \dfrac{${n * n - 1}}{${n}}R$.<br>$F = \dfrac{kq^2/${n}}{(${n * n - 1}/${n})^2R^2} = \dfrac{${n}}{${den}}\dfrac{kq^2}{R^2}$.`,
      val: { n, ans: num / den },
    };
  });
  add("g-em-diel", "C", 3, "em-04", "Dielectrics", (R) => {
    const er = R(2, 7);
    const f = (a, b) => M(r`${fr(a, b)}\,\varepsilon_0E_0`);
    return {
      q: r`A sphere of linear dielectric with relative permittivity $\varepsilon_r = ${er}$ is placed in a uniform external field $E_0$. What is the largest magnitude of the bound surface charge density on the sphere?`,
      opts: four(f(3 * (er - 1), er + 2), [f(er - 1, 1), f(3, er + 2), f(er - 1, er), f(3 * (er - 1), er + 1), f(er - 1, er + 2)]),
      sol: r`The field inside is $E = 3E_0/(\varepsilon_r + 2)$.<br>The polarisation is $P = \varepsilon_0(\varepsilon_r - 1)E$.<br>The maximum of $\sigma_b = P\cos\theta$ is $P = ${fr(3 * (er - 1), er + 2)}\,\varepsilon_0E_0$.`,
      val: { er, ans: (3 * (er - 1)) / (er + 2) },
    };
  });

  // ---------- 4 · Quantum mechanics ----------
  add("g-qm-x4", "C", 4, "qm-08", "Perturbation theory", (R) => {
    const n = R(1, 5), c = 3 * (2 * n * n + 2 * n + 1);
    const f = (a, b) => M(r`${fr(a, b)}\,\lambda\left(\dfrac{\hbar}{m\omega}\right)^2`);
    return {
      q: r`A harmonic oscillator of mass $m$ and frequency $\omega$ is perturbed by $H' = \lambda x^4$. What is the first-order correction to the energy of the state $n = ${n}$?`,
      opts: four(f(c, 4), [f(3 * (2 * n + 1), 4), f(3 * (n * n + n + 1), 4), f(c, 2), f(3, 4), f((2 * n + 1) ** 2, 4)]),
      sol: r`Write $x = \sqrt{\hbar/2m\omega}\,(a + a^\dagger)$.<br>$\langle n|(a + a^\dagger)^4|n\rangle = 6n^2 + 6n + 3$.<br>So $E^{(1)} = \dfrac{3\lambda}{4}\left(\dfrac{\hbar}{m\omega}\right)^2(2n^2 + 2n + 1)$.`,
      val: { n, ans: c / 4 },
    };
  });
  add("g-qm-step", "C", 4, "qm-02", "Step potential", (R) => {
    const [p, qq] = [[1, 2], [1, 3], [1, 4], [3, 5], [2, 3], [1, 5]][R(0, 5)];
    const E = fr(qq * qq, qq * qq - p * p);
    return {
      q: r`A particle of energy $E = ${E}\,V_0$ is incident on the potential step $V(x) = 0$ for $x \lt 0$ and $V(x) = V_0 \gt 0$ for $x \gt 0$. What is the reflection coefficient?`,
      opts: four(M(fr((qq - p) ** 2, (qq + p) ** 2)), [M(fr(qq - p, qq + p)), M(fr(4 * p * qq, (qq + p) ** 2)), M(fr(p * p, qq * qq)), M(fr(qq * qq - p * p, qq * qq)), M("0")]),
      sol: r`$k_2/k_1 = \sqrt{1 - V_0/E} = ${p}/${qq}$.<br>$R = \left(\dfrac{k_1 - k_2}{k_1 + k_2}\right)^2 = ${fr((qq - p) ** 2, (qq + p) ** 2)}$.`,
      val: { E: (qq * qq) / (qq * qq - p * p), ans: ((qq - p) / (qq + p)) ** 2 },
    };
  });
  add("g-qm-lz", "C", 4, "qm-06", "Angular momentum", (R) => {
    const a = R(1, 3), b = R(1, 3), c = R(1, 3), S = a * a + b * b + c * c;
    return {
      q: r`A particle has the wave function $\psi(\mathbf r) = (${a}x + ${b}iy + ${c}z)\,f(r)$. What is the probability that a measurement of $L_z$ gives $+\hbar$?`,
      opts: four(M(fr((a + b) ** 2, 2 * S)), [M(fr(a * a + b * b, 2 * S)), M(fr((a - b) ** 2, 2 * S)), M(fr(a * a, S)), M(fr(c * c, S)), M(fr((a + b) ** 2, 4 * S)), M(fr(a * a + b * b, S)), M("0"), M("1"), M(fr(1, 3))]),
      sol: r`Write $e_{\pm1} = \mp(x \pm iy)/\sqrt2$ and $e_0 = z$; multiplied by $f(r)$ these have $m = \pm1, 0$ and equal norms.<br>Then $${a}x + ${b}iy = -\dfrac{${a + b}}{\sqrt2}\,e_{+1} + \dfrac{${a - b}}{\sqrt2}\,e_{-1}$.<br>The total weight is $${a}^2 + ${b}^2 + ${c}^2 = ${S}$.<br>So $P(+\hbar) = \dfrac{(${a} + ${b})^2}{2\times ${S}} = ${fr((a + b) ** 2, 2 * S)}$.`,
      val: { a, b, c, ans: (a + b) ** 2 / (2 * S) },
    };
  });
  add("g-qm-wkb", "C", 4, "qm-09", "WKB", (R) => {
    const k = [1, 2, 3, 4, 13][R(0, 4)], m = 2 * k + 1;
    const p = (e) => M(r`${m}^{${e}}`);
    return {
      q: r`A particle moves in the potential $V(x) = F|x|$ with $F \gt 0$. Using the WKB quantisation rule for two soft turning points, what is the ratio $E_{${k}}/E_0$?`,
      opts: four(p("2/3"), [p(""), p("1/2"), p("4/3"), p("1/3")]).map((s) => s.replace("^{}", "")),
      sol: r`$\displaystyle\int p\,dx \propto E^{3/2}/F = (n + \tfrac12)\pi\hbar$.<br>So $E_n \propto (n + \tfrac12)^{2/3}$.<br>$E_{${k}}/E_0 = (${2 * k + 1})^{2/3}$.`,
      val: { k, ans: m ** (2 / 3) },
    };
  });
  add("g-qm-fill", "B", 4, "qm-10", "Identical particles", (R) => {
    const N = 2 * R(2, 5), half = Math.random() < 0.5;
    const ans = half ? (N * N) / 4 : (N * N) / 2;
    const f = (x) => M(r`${x}\,\hbar\omega`);
    return {
      q: r`$${N}$ non-interacting ${half ? r`spin-$\tfrac12$` : "spin-polarised (spinless)"} fermions are placed in a one-dimensional harmonic oscillator potential of frequency $\omega$. What is the ground-state energy of the system?`,
      opts: four(f(ans), [f(half ? (N * N) / 2 : (N * N) / 4), f(N / 2), f((N * (N + 1)) / 2), f(N * N), f(2 * N)]),
      sol: half
        ? r`Each level holds two fermions, so the lowest $${N / 2}$ levels are filled.<br>$E = 2\sum_{n=0}^{${N / 2 - 1}}(n + \tfrac12)\hbar\omega = ${ans}\,\hbar\omega$.`
        : r`Each level holds one fermion.<br>$E = \sum_{n=0}^{${N - 1}}(n + \tfrac12)\hbar\omega = ${ans}\,\hbar\omega$.`,
      val: { N, half, ans },
    };
  });
  add("g-qm-prec", "B", 4, "qm-04", "Spin precession", (R) => {
    const [label, ang, ans] = [["\\pi/3", Math.PI / 3, "3/4"], ["\\pi/2", Math.PI / 2, "1/2"], ["2\\pi/3", (2 * Math.PI) / 3, "1/4"]][R(0, 2)];
    return {
      q: r`A spin-$\tfrac12$ particle with Hamiltonian $H = \Omega S_z$ is in the $S_x = +\hbar/2$ state at $t = 0$. What is the probability of obtaining $S_x = +\hbar/2$ at time $t = ${label}\,/\,\Omega$?`,
      opts: four(M(ans), [M("3/4"), M("1/2"), M("1/4"), M("1"), M("0")]),
      sol: r`The spin precesses about $z$ with angular frequency $\Omega$.<br>$P = \cos^2(\Omega t/2)$ with $\Omega t = ${label}$.<br>So $P = ${ans}$.`,
      val: { ang, ans: Math.cos(ang / 2) ** 2 },
    };
  });

  // ---------- 5 · Thermodynamics and statistical physics ----------
  add("g-th-temp", "C", 5, "th-03", "Microcanonical ensemble", (R) => {
    const k = R(2, 6), N = (k + 1) * 100, n = 100;
    const f = (s) => M(r`\dfrac{\varepsilon}{k_B\ln ${s}}`);
    return {
      q: r`An isolated system consists of $N = ${N}$ distinguishable two-level units, each of energy $0$ or $\varepsilon$. The total energy is $${n}\varepsilon$. Using Stirling's approximation, what is the temperature?`,
      opts: four(f(k), [f(k + 1), M(r`\dfrac{\varepsilon}{k_B}\ln ${k}`), f(N / n + 1), M(r`-\dfrac{\varepsilon}{k_B\ln ${k}}`), M(r`\dfrac{${n}\varepsilon}{k_B}`)]),
      sol: r`$\dfrac1T = \dfrac{\partial S}{\partial E} = \dfrac{k_B}{\varepsilon}\ln\dfrac{N - n}{n}$.<br>$(N - n)/n = ${N - n}/${n} = ${k}$.`,
      val: { N, n, ans: 1 / Math.log(k) },
    };
  });
  add("g-th-spin1", "C", 5, "th-04", "Paramagnetism", (R) => {
    const x = R(2, 5);
    const num = x * x - 1, den = x * x + x + 1;
    return {
      q: r`$N$ independent spin-$1$ magnetic moments have energies $-m\mu B$ with $m = -1, 0, 1$. The temperature is such that $\mu B/k_BT = \ln ${x}$. What is the magnetisation in units of $N\mu$?`,
      opts: four(M(fr(num, den)), [M(fr(x * x - 1, x * x + 1)), M(fr(num, den + 1)), M(fr(x - 1, x + 1)), M(fr(x * x, den)), M(fr(1, den))]),
      sol: r`$M/N\mu = \dfrac{e^{y} - e^{-y}}{e^{y} + 1 + e^{-y}}$ with $e^y = ${x}$.<br>Multiplying numerator and denominator by $${x}$ gives $\dfrac{${num}}{${den}}$.`,
      val: { x, ans: num / den },
    };
  });
  add("g-th-walk", "B", 5, "th-08", "Random walk", (R) => {
    const [p10, N] = [[6, 100], [7, 100], [8, 100], [6, 400], [7, 400], [9, 100]][R(0, 5)];
    const p = p10 / 10, v = Math.round(4 * N * p * (1 - p));
    return {
      q: r`A one-dimensional random walker takes $${N}$ independent steps of unit length, each to the right with probability $${p}$ and to the left otherwise. What is the variance of the final position?`,
      opts: four(M(String(v)), [M(String(N)), M(String(v / 4)), M(String(Math.round((N * (2 * p - 1)) ** 2))), M(String(v / 2)), M(String(2 * v))]),
      sol: r`One step has mean $2p - 1$ and variance $1 - (2p - 1)^2 = 4p(1 - p)$.<br>Variances add, so the total is $4Np(1-p) = ${v}$.`,
      val: { N, p, ans: v },
    };
  });

  // ---------- 6 · Electronics ----------
  add("g-el-bias", "C", 6, "elec-01", "BJT biasing", (R) => {
    const R1 = [33, 47, 56][R(0, 2)], R2 = [10, 12, 15][R(0, 2)], RE = [1, 1.5, 2.2][R(0, 2)];
    const Vth = (12 * R2) / (R1 + R2), Rth = (R1 * R2) / (R1 + R2);
    const Ic = (100 * (Vth - 0.7)) / (Rth + 101 * RE);
    const f = (x) => M(r`${x.toFixed(2)}\ \text{mA}`);
    return {
      q: r`A silicon transistor with $\beta = 100$ and $V_{BE} = 0.7\ \text{V}$ is biased by a voltage divider with $R_1 = ${R1}\ \text{k}\Omega$ (to the supply) and $R_2 = ${R2}\ \text{k}\Omega$ (to ground). The supply is $12\ \text{V}$ and the emitter resistor is $R_E = ${RE}\ \text{k}\Omega$. What is the collector current in the active region?`,
      opts: four(f(Ic), [f(Vth / RE), f((100 * (Vth - 0.7)) / (Rth + RE)), f(((Vth - 0.7) / RE) * 1.2), f((Vth - 0.7) / (Rth + RE)), f(Ic / 2)]),
      sol: r`Thevenin: $V_{th} = ${n3(Vth)}\ \text{V}$ and $R_{th} = ${n3(Rth)}\ \text{k}\Omega$.<br>$I_B = \dfrac{V_{th} - 0.7}{R_{th} + (\beta + 1)R_E}$.<br>$I_C = 100\,I_B = ${Ic.toFixed(2)}\ \text{mA}$.`,
      val: { R1, R2, RE, ans: Ic },
    };
  });
  add("g-el-schmitt", "B", 6, "elec-02", "Comparators", (R) => {
    const V = [10, 12, 15][R(0, 2)], R1 = R(1, 4), R2 = [10, 20, 47][R(0, 2)];
    const h = (2 * V * R1) / (R1 + R2);
    const f = (x) => M(r`${x.toFixed(2)}\ \text{V}`);
    return {
      q: r`An inverting Schmitt trigger has output saturation levels $\pm ${V}\ \text{V}$. The non-inverting input is connected to ground through $R_1 = ${R1}\ \text{k}\Omega$ and to the output through $R_2 = ${R2}\ \text{k}\Omega$. What is the width of the hysteresis loop?`,
      opts: four(f(h), [f(h / 2), f((2 * V * R1) / R2), f((2 * V * R2) / (R1 + R2)), f(2 * V), f((V * R1) / R2)]),
      sol: r`The thresholds are $\pm V_{sat}R_1/(R_1 + R_2)$.<br>The width is $2\times ${V}\times ${R1}/${R1 + R2} = ${h.toFixed(2)}\ \text{V}$.`,
      val: { V, R1, R2, ans: h },
    };
  });

  // ---------- 7 · Atomic and molecular ----------
  add("g-am-anh", "C", 7, "amo-04", "Anharmonic oscillator", (R) => {
    const w = 100 * R(12, 30), wx = 2 * R(5, 26);
    const v1 = w - 2 * wx, v2 = 2 * w - 6 * wx;
    const f = (a, b) => M(r`\omega_e = ${a},\ \omega_ex_e = ${b}\ \text{cm}^{-1}`);
    return {
      q: r`The fundamental band and the first overtone of a diatomic molecule are observed at $${v1}\ \text{cm}^{-1}$ and $${v2}\ \text{cm}^{-1}$. What are the equilibrium wavenumber $\omega_e$ and the anharmonicity constant $\omega_ex_e$?`,
      opts: four(f(w, wx), [f(v1, wx), f(w, 2 * wx), f(v2 / 2, wx / 2), f(v1 + wx, wx / 2), f(w + wx, wx)]),
      sol: r`$\nu_1 = \omega_e - 2\omega_ex_e$ and $\nu_2 = 2\omega_e - 6\omega_ex_e$.<br>$\omega_e = 3\nu_1 - \nu_2 = ${w}$.<br>$\omega_ex_e = (2\nu_1 - \nu_2)/2 = ${wx}$, all in $\text{cm}^{-1}$.`,
      val: { v1, v2, ans: w, wx },
    };
  });
  add("g-am-jmax", "C", 7, "amo-04", "Rotational intensities", (R) => {
    const [B, T] = [[2, 300], [2, 600], [10.4, 300], [1, 300], [5, 500], [1.5, 1000]][R(0, 5)];
    const x = Math.sqrt((0.695 * T) / (2 * B)) - 0.5, J = Math.round(x);
    return {
      q: r`A diatomic molecule has rotational constant $B = ${B}\ \text{cm}^{-1}$. Which initial level $J$ gives the most intense line in its rotational absorption spectrum at $T = ${T}\ \text{K}$, judged by the population of the lower level? (Take $k_B/hc = 0.695\ \text{cm}^{-1}\text{K}^{-1}$.)`,
      opts: four(M(`J = ${J}`), [M(`J = ${J + 3}`), M(`J = ${Math.max(0, J - 3)}`), M("J = 0"), M(`J = ${2 * J + 1}`), M(`J = ${J + 6}`)]),
      sol: r`The population is proportional to $(2J+1)e^{-BJ(J+1)hc/k_BT}$.<br>It is largest at $J = \sqrt{k_BT/2hcB} - \tfrac12 = ${x.toFixed(2)}$.<br>The nearest integer is $${J}$.`,
      val: { B, T, ans: J },
    };
  });

  // ---------- 8 · Condensed matter ----------
  add("g-cm-kf", "C", 8, "cmp-04", "Fermi surface", (R) => {
    const z = R(1, 4);
    const f = (s) => M(s);
    const under = (num) => r`\sqrt{${num}/\pi}`;
    return {
      q: r`A two-dimensional square lattice of spacing $a$ has $${z}$ free electron${z > 1 ? "s" : ""} per atom. What is the ratio of the radius of the Fermi circle to the distance $\pi/a$ from the zone centre to the zone face?`,
      opts: four(f(under(2 * z)), [f(under(z)), f(under(4 * z)), f(r`\sqrt{${2 * z}\pi}`), f(r`${2 * z}/\pi`), f(r`\sqrt{${z}/2\pi}`)]),
      sol: r`In two dimensions $k_F = \sqrt{2\pi n}$, with $n = ${z}/a^2$.<br>$k_F = \sqrt{${2 * z}\pi}/a$.<br>Dividing by $\pi/a$ gives $\sqrt{${2 * z}/\pi}$.`,
      val: { z, ans: Math.sqrt((2 * z) / Math.PI) },
    };
  });

  // ---------- 9 · Nuclear and particle ----------
  add("g-np-thr", "C", 9, "np-06", "Threshold energy", (R) => {
    const [name, m] = [["\\pi^0", 135.0], ["\\eta", 547.9], ["\\omega", 782.7], ["\\eta'", 957.8]][R(0, 3)];
    const mp = 938.3, K = 2 * m + (m * m) / (2 * mp);
    const f = (x) => M(r`${x.toFixed(0)}\ \text{MeV}`);
    return {
      q: r`What is the minimum laboratory kinetic energy of a proton, incident on a proton at rest, for the reaction $p + p \to p + p + ${name}$ to occur? (Take $m_pc^2 = ${mp}\ \text{MeV}$ and $m_{${name}}c^2 = ${m}\ \text{MeV}$.)`,
      opts: four(f(K), [f(m), f(2 * m), f(4 * m + (m * m) / mp), f(m + (m * m) / (2 * mp)), f(2 * m + (m * m) / mp)]),
      sol: r`At threshold the invariant mass is $\sqrt s = 2m_p + m$.<br>$s = 4m_p^2 + 2m_pK$.<br>So $K = 2m + m^2/2m_p = ${K.toFixed(1)}\ \text{MeV}$.`,
      val: { m, mp, ans: K },
    };
  });
  add("g-np-pstar", "C", 9, "np-07", "Two-body decay", (R) => {
    const [name, M0, a, m1, b, m2] = [
      ["\\Lambda^0", 1115.7, "p", 938.3, "\\pi^-", 139.6],
      ["K^+", 493.7, "\\mu^+", 105.7, "\\nu_\\mu", 0],
      ["\\pi^+", 139.6, "\\mu^+", 105.7, "\\nu_\\mu", 0],
      ["K^0_S", 497.6, "\\pi^+", 139.6, "\\pi^-", 139.6],
      ["\\Delta^+", 1232, "p", 938.3, "\\pi^0", 135.0],
    ][R(0, 4)];
    const p = Math.sqrt((M0 ** 2 - (m1 + m2) ** 2) * (M0 ** 2 - (m1 - m2) ** 2)) / (2 * M0);
    const f = (x) => M(r`${x.toFixed(0)}\ \text{MeV}/c`);
    return {
      q: r`A $${name}$ of rest energy $${M0}\ \text{MeV}$ decays at rest into $${a}$ (rest energy $${m1}\ \text{MeV}$) and $${b}$ (rest energy $${m2}\ \text{MeV}$). What is the momentum of each product?`,
      opts: four(f(p), [f((M0 - m1 - m2) / 2), f(M0 / 2), f(M0 - m1 - m2), f(p / 2), f(p * 1.6)]),
      sol: r`$p = \dfrac{\sqrt{[M^2 - (m_1 + m_2)^2][M^2 - (m_1 - m_2)^2]}}{2M}c$.<br>Substituting the rest energies gives $${p.toFixed(1)}\ \text{MeV}/c$.`,
      val: { M0, m1, m2, ans: p },
    };
  });
  add("g-np-parab", "C", 9, "np-01", "Mass formula", (R) => {
    const A = [125, 150, 101, 181, 238][R(0, 4)];
    const ac = 0.714, aa = 23.2;
    const Z = A / (2 + (ac / (2 * aa)) * A ** (2 / 3));
    const J = Math.round(Z);
    return {
      q: r`In the semi-empirical mass formula take $a_c = ${ac}\ \text{MeV}$ (term $a_cZ^2/A^{1/3}$) and $a_a = ${aa}\ \text{MeV}$ (term $a_a(A - 2Z)^2/A$). Neglecting the neutron–proton mass difference and pairing, which atomic number is closest to the most stable isobar of mass number $A = ${A}$?`,
      opts: four(M(`Z = ${J}`), [M(`Z = ${Math.round(A / 2)}`), M(`Z = ${J - 4}`), M(`Z = ${J + 4}`), M(`Z = ${J - 8}`), M(`Z = ${J + 8}`)]),
      sol: r`Set $\partial B/\partial Z = 0$: $-2a_cZ/A^{1/3} + 4a_a(A - 2Z)/A = 0$.<br>$Z = \dfrac{A}{2 + (a_c/2a_a)A^{2/3}} = ${Z.toFixed(1)}$.`,
      val: { A, ac, aa, ans: J },
    };
  });

  // ---------- Part A ----------
  add("g-a-clock", "A", 0, "apt-03", "Clocks", (R) => {
    const h = R(1, 11), m = 2 * R(1, 29);
    let a = Math.abs(30 * h - 5.5 * m); if (a > 180) a = 360 - a;
    const f = (x) => M(r`${x}^\circ`);
    return {
      q: r`What is the smaller angle between the hour hand and the minute hand of a clock at ${h}:${String(m).padStart(2, "0")}?`,
      opts: four(f(a), [f(Math.min(Math.abs(30 * h - 6 * m), 360 - Math.abs(30 * h - 6 * m))), f(360 - a), f(Math.abs(a - m / 2)), f(a + 15), f(Math.abs(a - 10))]),
      sol: r`The hour hand is at $30\times ${h} + 0.5\times ${m}$ degrees and the minute hand at $6\times ${m}$ degrees.<br>The smaller angle between them is $${a}^\circ$.`,
      val: { h, m, ans: a },
    };
  });
  add("g-a-speed", "A", 0, "apt-01", "Average speed", (R) => {
    const [a, b] = [[30, 60], [40, 60], [20, 30], [60, 90], [45, 90], [36, 45]][R(0, 5)];
    const v = (2 * a * b) / (a + b);
    const f = (x) => M(r`${n3(x)}\ \text{km/h}`);
    return {
      q: r`A car covers a certain distance at $${a}\ \text{km/h}$ and returns over the same distance at $${b}\ \text{km/h}$. What is its average speed for the whole journey?`,
      opts: four(f(v), [f((a + b) / 2), f(Math.sqrt(a * b)), f(a + (b - a) / 3), f(b - (b - a) / 4), f(v + 5)]),
      sol: r`For equal distances the average speed is $2ab/(a+b)$.<br>$2\times ${a}\times ${b}/${a + b} = ${n3(v)}$.`,
      val: { a, b, ans: v },
    };
  });
  add("g-a-pct", "A", 0, "apt-01", "Percentages", (R) => {
    const p = 10 * R(1, 4), q2 = 10 * R(1, 4);
    const net = p - q2 - (p * q2) / 100;
    const f = (x) => (x === 0 ? "No change" : `${Math.abs(x)}% ${x > 0 ? "increase" : "decrease"}`);
    return {
      q: `The price of an article is first raised by ${p}% and then lowered by ${q2}%. What is the net change in the price?`,
      opts: four(f(net), [f(p - q2), f(p - q2 + (p * q2) / 100), f(-net), f(net - 5), f(net + 5)]),
      sol: r`The net factor is $(1 + ${p}/100)(1 - ${q2}/100)$.<br>This is a change of ${f(net)}.`,
      val: { p, q: q2, ans: net },
    };
  });
  add("g-a-hands", "A", 0, "apt-02", "Counting", (R) => {
    const n = R(8, 16), k = (n * (n - 1)) / 2;
    return {
      q: `In a gathering, every person shook hands exactly once with every other person. There were ${k} handshakes in all. How many people attended?`,
      opts: four(M(String(n)), [M(String(n - 1)), M(String(n + 1)), M(String(n + 2)), M(String(2 * n))]),
      sol: r`$n(n-1)/2 = ${k}$.<br>So $n(n-1) = ${2 * k} = ${n}\times ${n - 1}$.`,
      val: { k, ans: n },
    };
  });
})();
