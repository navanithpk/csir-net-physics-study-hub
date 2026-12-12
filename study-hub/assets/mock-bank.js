// CSIR-UGC NET Physical Sciences Mock & Section Bank (Part A, Part B, Part C)
// Sourced from standard textbooks in study-hub/library/ and CSIR exam patterns.
window.MOCK_BANK = {
  A: [
    {
      id: "A01", topic: "Work & Pipes",
      q: "Pipe A fills a tank in $4\\text{ h}$, pipe B fills it in $6\\text{ h}$, and an outlet pipe C empties the full tank in $12\\text{ h}$. If all three are opened together, how long will it take to fill the tank?",
      opts: ["$2\\text{ h}$", "$3\\text{ h}$", "$3.5\\text{ h}$", "$4\\text{ h}$"], ans: 1,
      sol: "Net filling rate $= \\frac{1}{4} + \\frac{1}{6} - \\frac{1}{12} = \\frac{3 + 2 - 1}{12} = \\frac{4}{12} = \\frac{1}{3}$ tank/h. Hence time $= 3\\text{ h}$."
    },
    {
      id: "A02", topic: "Speed & Distance",
      q: "A car travels from P to Q at $40\\text{ km/h}$ and returns from Q to P at $60\\text{ km/h}$. What is its average speed for the whole round trip?",
      opts: ["$48\\text{ km/h}$", "$50\\text{ km/h}$", "$52\\text{ km/h}$", "$45\\text{ km/h}$"], ans: 0,
      sol: "Over equal distances, average speed is the harmonic mean: $\\dfrac{2 v_1 v_2}{v_1 + v_2} = \\dfrac{2(40)(60)}{40+60} = \\dfrac{4800}{100} = 48\\text{ km/h}$."
    },
    {
      id: "A03", topic: "Percentages",
      q: "The radius of a sphere is increased by $10\\%$. By what percentage does its volume increase?",
      opts: ["$30\\%$", "$31\\%$", "$33.1\\%$", "$21\\%$"], ans: 2,
      sol: "$V \\propto r^3$, so $V'/V = (1.1)^3 = 1.331$, a $33.1\\%$ increase."
    },
    {
      id: "A04", topic: "Clocks",
      q: "What is the smaller angle between the hour and minute hands of a clock at $3:40$?",
      opts: ["$120^\\circ$", "$130^\\circ$", "$140^\\circ$", "$150^\\circ$"], ans: 1,
      sol: "$\\theta = |30H - 5.5M| = |30(3) - 5.5(40)| = |90 - 220| = 130^\\circ$."
    },
    {
      id: "A05", topic: "Combinatorics",
      q: "How many distinct $4$-letter words (with or without meaning) can be formed using the letters of the word $\\text{PHYSICS}$ if each letter is used at most once per word (ignoring repetition of S, i.e., from $\\text{P,H,Y,S,I,C}$)?",
      opts: ["$120$", "$240$", "$360$", "$720$"], ans: 2,
      sol: "From $6$ distinct letters $\\{\\text{P,H,Y,S,I,C}\\}$, the number of $4$-letter permutations is $^6P_4 = 6\\times 5\\times 4\\times 3 = 360$."
    },
    {
      id: "A06", topic: "Probability",
      q: "Two fair dice are thrown simultaneously. What is the probability that the sum of the two numbers is a prime number?",
      opts: ["$\\frac{5}{12}$", "$\\frac{7}{12}$", "$\\frac{1}{2}$", "$\\frac{13}{36}$"], ans: 0,
      sol: "Prime sums possible: $2$ (1 way), $3$ (2 ways), $5$ (4 ways), $7$ (6 ways), $11$ (2 ways). Total $= 1+2+4+6+2 = 15$ out of $36$, so $P = 15/36 = 5/12$."
    },
    {
      id: "A07", topic: "Number Series",
      q: "Find the next number in the sequence: $2,\\ 6,\\ 12,\\ 20,\\ 30,\\ 42,\\ ?$",
      opts: ["$52$", "$54$", "$56$", "$60$"], ans: 2,
      sol: "Terms are $n(n+1)$ for $n = 1, 2, 3, 4, 5, 6$: next is $7\\times 8 = 56$ (or differences $4,6,8,10,12,14$)."
    },
    {
      id: "A08", topic: "Venn Diagrams",
      q: "In a class of $60$ students, $35$ like Quantum Mechanics, $30$ like Electromagnetism, and $10$ like neither. How many students like both?",
      opts: ["$5$", "$10$", "$15$", "$20$"], ans: 2,
      sol: "$|Q \\cup E| = 60 - 10 = 50$. By inclusion–exclusion, $|Q \\cap E| = 35 + 30 - 50 = 15$."
    },
    {
      id: "A09", topic: "Geometry",
      q: "A wire of length $44\\text{ cm}$ is bent first into a circle and then into a square. What is the ratio of the area of the circle to the area of the square? (Take $\\pi = 22/7$.)",
      opts: ["$11 : 14$", "$14 : 11$", "$4 : \\pi$", "$7 : 11$"], ans: 1,
      sol: "Circle: $2\\pi r = 44 \\implies r = 7\\text{ cm}$, $A_c = \\pi r^2 = 154\\text{ cm}^2$. Square: side $= 44/4 = 11\\text{ cm}$, $A_s = 121\\text{ cm}^2$. Ratio $= 154/121 = 14/11$."
    },
    {
      id: "A10", topic: "Pigeonhole Principle",
      q: "A bag contains $5$ red, $7$ blue, and $9$ green balls. What is the minimum number of balls you must draw blindfolded to be guaranteed at least $3$ balls of the same colour?",
      opts: ["$4$", "$6$", "$7$", "$9$"], ans: 2,
      sol: "Worst case without $3$ of any colour: $2$ red $+ 2$ blue $+ 2$ green $= 6$ balls. The $7$th ball guarantees $3$ of one colour."
    },
    {
      id: "A11", topic: "Calendar / Remainders",
      q: "What is the remainder when $2^{100}$ is divided by $7$?",
      opts: ["$1$", "$2$", "$4$", "$6$"], ans: 1,
      sol: "$2^3 = 8 \\equiv 1 \\pmod 7$. Since $100 = 3(33) + 1$, $2^{100} = (2^3)^{33}\\cdot 2 \\equiv 1^{33}\\cdot 2 = 2 \\pmod 7$."
    },
    {
      id: "A12", topic: "Averages",
      q: "The average of $5$ consecutive odd numbers is $27$. What is the product of the first and the last of these numbers?",
      opts: ["$713$", "$725$", "$729$", "$697$"], ans: 0,
      sol: "The middle (3rd) number is $27$, so the numbers are $23, 25, 27, 29, 31$. Product $= 23 \\times 31 = 713$."
    },
    {
      id: "A13", topic: "Boats & Streams",
      q: "A boat goes $24\\text{ km}$ downstream in $2\\text{ h}$ and returns the same distance upstream in $3\\text{ h}$. What is the speed of the stream?",
      opts: ["$1\\text{ km/h}$", "$2\\text{ km/h}$", "$3\\text{ km/h}$", "$4\\text{ km/h}$"], ans: 1,
      sol: "Downstream $v_d = 24/2 = 12\\text{ km/h}$; upstream $v_u = 24/3 = 8\\text{ km/h}$. Stream speed $= (v_d - v_u)/2 = (12-8)/2 = 2\\text{ km/h}$."
    },
    {
      id: "A14", topic: "Mixtures & Ratios",
      q: "A $60\\text{ L}$ mixture of milk and water has milk and water in the ratio $2:1$. How much water must be added to make the ratio $1:2$?",
      opts: ["$30\\text{ L}$", "$40\\text{ L}$", "$60\\text{ L}$", "$80\\text{ L}$"], ans: 2,
      sol: "Initially milk $= 40\\text{ L}$, water $= 20\\text{ L}$. For $1:2$ with $40\\text{ L}$ milk, water must be $80\\text{ L}$, so add $80 - 20 = 60\\text{ L}$."
    },
    {
      id: "A15", topic: "Geometry",
      q: "A solid cube of side $3\\text{ cm}$ is painted red on all faces and then cut into $27$ smaller cubes of side $1\\text{ cm}$. How many small cubes have exactly $2$ faces painted?",
      opts: ["$6$", "$8$", "$12$", "$16$"], ans: 2,
      sol: "Cubes with $2$ painted faces sit on the $12$ edges (excluding the $8$ corners). Each edge of length $3$ has $3-2 = 1$ such cube, so $12 \\times 1 = 12$."
    },
  ],

  B: [
    {
      id: "B01", mod: 1, ref: "Boas Ch. 10 / Math 10",
      q: "In $3$ dimensions, what is the value of the contracted expression $\\varepsilon_{ijk}\\varepsilon_{ijl}\\delta_{kl}$?",
      opts: ["$2$", "$3$", "$6$", "$9$"], ans: 2,
      sol: "$\\varepsilon_{ijk}\\varepsilon_{ijl} = 2\\delta_{kl}$. Contracting with $\\delta_{kl}$ gives $2\\delta_{kl}\\delta_{kl} = 2\\delta_{kk} = 2(3) = 6$."
    },
    {
      id: "B02", mod: 1, ref: "Boas §1.15 / Math 12",
      q: "Which numerical integration rule is exact for all polynomials up to degree $3$ and has global error $O(h^4)$?",
      opts: ["Euler's method", "Trapezoidal rule", "Simpson's $1/3$ rule", "Midpoint rule"], ans: 2,
      sol: "Simpson's $1/3$ rule fits parabolas over pairs of strips; by symmetry, the cubic error cancels, making it exact for cubics with global error $O(h^4)$."
    },
    {
      id: "B03", mod: 2, ref: "Taylor Ch. 11 / Mech 05",
      q: "Two equal masses $m$ are connected to walls by springs $k$ and to each other by spring $k'$. What are the normal-mode frequencies?",
      opts: ["$\\sqrt{k/m},\\ \\sqrt{k'/m}$", "$\\sqrt{k/m},\\ \\sqrt{(k+2k')/m}$", "$\\sqrt{(k+k')/m},\\ \\sqrt{(k-k')/m}$", "$\\sqrt{2k/m},\\ \\sqrt{(k+k')/m}$"], ans: 1,
      sol: "Symmetric (in-phase) mode leaves $k'$ unstretched: $\\omega_1 = \\sqrt{k/m}$. Antisymmetric mode stretches $k'$ by $2x$: $\\omega_2 = \\sqrt{(k+2k')/m}$."
    },
    {
      id: "B04", mod: 2, ref: "Taylor Ch. 15 / Mech 07",
      q: "A particle of rest mass $M$ at rest decays into two identical particles of rest mass $m$ each. What is the speed of each daughter particle?",
      opts: ["$c\\sqrt{1 - 4m^2/M^2}$", "$c\\sqrt{1 - m^2/M^2}$", "$c(1 - 2m/M)$", "$c\\sqrt{1 - 2m^2/M^2}$"], ans: 0,
      sol: "Each daughter gets energy $E = Mc^2/2 = \\gamma mc^2 \\implies \\gamma = M/(2m)$. Then $\\beta = \\sqrt{1 - 1/\\gamma^2} = \\sqrt{1 - 4m^2/M^2}$."
    },
    {
      id: "B05", mod: 3, ref: "Griffiths EM §3.2 / EM 02",
      q: "A point charge $q$ is placed at distance $d$ from an infinite grounded conducting plane. What is the magnitude of the force on $q$?",
      opts: ["$\\dfrac{q^2}{4\\pi\\varepsilon_0 d^2}$", "$\\dfrac{q^2}{16\\pi\\varepsilon_0 d^2}$", "$\\dfrac{q^2}{8\\pi\\varepsilon_0 d^2}$", "$\\dfrac{q^2}{2\\pi\\varepsilon_0 d^2}$"], ans: 1,
      sol: "The image charge is $-q$ at distance $2d$ away, so $F = \\dfrac{q^2}{4\\pi\\varepsilon_0 (2d)^2} = \\dfrac{q^2}{16\\pi\\varepsilon_0 d^2}$."
    },
    {
      id: "B06", mod: 3, ref: "Griffiths EM §9.5 / EM 07",
      q: "In a hollow metallic rectangular waveguide, if the phase velocity at a given frequency is $v_p = 1.5c$, what is the group velocity $v_g$?",
      opts: ["$1.5c$", "$c$", "$\\frac{2}{3}c$", "$\\frac{4}{9}c$"], ans: 2,
      sol: "From $\\omega^2 = \\omega_{mn}^2 + c^2 k_z^2$, $v_p v_g = c^2$, so $v_g = c^2/(1.5c) = \\frac{2}{3}c$."
    },
    {
      id: "B07", mod: 4, ref: "Griffiths QM 1e §4.2 / QM 07",
      q: "How many radial nodes and angular nodes does a $4d$ ($n = 4, \\ell = 2$) hydrogen orbital have?",
      opts: ["$1$ radial, $2$ angular", "$2$ radial, $2$ angular", "$2$ radial, $1$ angular", "$1$ radial, $3$ angular"], ans: 0,
      sol: "Angular nodes $= \\ell = 2$; radial nodes $= n - \\ell - 1 = 4 - 2 - 1 = 1$ (total $n - 1 = 3$)."
    },
    {
      id: "B08", mod: 4, ref: "Griffiths QM 1e §6.1 / QM 08",
      q: "A 1-D harmonic oscillator is perturbed by $H' = \\lambda x^3$. What is the first-order energy correction $E_n^{(1)}$?",
      opts: ["$\\frac{3}{2}\\lambda (\\hbar/m\\omega)^{3/2}$", "$\\lambda (n+1/2)^3$", "$0$", "$\\frac{1}{2}\\lambda (\\hbar/m\\omega)$"], ans: 2,
      sol: "$|n\\rangle$ has definite parity, so $|\\psi_n(x)|^2$ is even while $x^3$ is odd; hence $\\langle n|\\lambda x^3|n\\rangle = 0$."
    },
    {
      id: "B09", mod: 5, ref: "Schroeder §7.3–7.6 / Stat 06",
      q: "For a degenerate 3-D non-relativistic Fermi gas at $T = 0$, how does the Fermi energy $\\varepsilon_F$ depend on the number density $n = N/V$?",
      opts: ["$n^{1/3}$", "$n^{2/3}$", "$n^{1/2}$", "$n$"], ans: 1,
      sol: "In 3D, $\\varepsilon_F = \\dfrac{\\hbar^2}{2m}(3\\pi^2 n)^{2/3} \\propto n^{2/3}$."
    },
    {
      id: "B10", mod: 5, ref: "Schroeder §1.7 / Stat 08",
      q: "For an ideal gas at temperature $T$, what is the ratio $v_{\\text{mp}} : \\bar{v} : v_{\\text{rms}}$?",
      opts: ["$\\sqrt{2} : \\sqrt{8/\\pi} : \\sqrt{3}$", "$1 : 2 : 3$", "$\\sqrt{3} : \\sqrt{8/\\pi} : \\sqrt{2}$", "$\\sqrt{2} : \\sqrt{3} : \\sqrt{8/\\pi}$"], ans: 0,
      sol: "$v_{\\text{mp}} = \\sqrt{2k_B T/m}$, $\\bar{v} = \\sqrt{8k_B T/(\\pi m)}$, $v_{\\text{rms}} = \\sqrt{3k_B T/m}$."
    },
    {
      id: "B11", mod: 6, ref: "Boylestad Ch. 10 / Elec 02",
      q: "An ideal inverting op-amp has $R_{\\text{in}} = 2\\text{ k}\\Omega$ and feedback resistor $R_f = 10\\text{ k}\\Omega$. If $V_{\\text{in}} = +0.5\\text{ V}$, what is $V_{\\text{out}}$?",
      opts: ["$+2.5\\text{ V}$", "$-2.5\\text{ V}$", "$+3.0\\text{ V}$", "$-3.0\\text{ V}$"], ans: 1,
      sol: "$V_{\\text{out}} = -(R_f/R_{\\text{in}})V_{\\text{in}} = -(10/2)(0.5) = -2.5\\text{ V}$."
    },
    {
      id: "B12", mod: 6, ref: "Elec 03",
      q: "A $4$-bit binary ripple counter is driven by a $64\\text{ kHz}$ clock. What is the output frequency of the most significant bit (MSB)?",
      opts: ["$16\\text{ kHz}$", "$8\\text{ kHz}$", "$4\\text{ kHz}$", "$2\\text{ kHz}$"], ans: 2,
      sol: "A $4$-bit ripple counter divides by $2^4 = 16$, so $f_{\\text{MSB}} = 64/16 = 4\\text{ kHz}$."
    },
    {
      id: "B13", mod: 7, ref: "Banwell Ch. 2 / AMO 04",
      q: "Which of the following molecules exhibits a pure rotational (microwave) absorption spectrum?",
      opts: ["$\\text{H}_2$", "$\\text{N}_2$", "$\\text{CO}_2$", "$\\text{CO}$"], ans: 3,
      sol: "Pure rotational microwave absorption requires a permanent electric dipole moment; $\\text{H}_2, \\text{N}_2$ (homonuclear) and linear symmetric $\\text{CO}_2$ have zero permanent dipole, while $\\text{CO}$ is polar."
    },
    {
      id: "B14", mod: 7, ref: "AMO 03",
      q: "Using Hund's rules, what is the ground-state term symbol of a $d^2$ configuration?",
      opts: ["$^3F_2$", "$^3F_4$", "$^1D_2$", "$^3P_0$"], ans: 0,
      sol: "For $d^2$: $S = 1$ ($2S+1 = 3$), $L = 2+1 = 3$ ($F$). Less than half-full ($<5$), so $J = |L-S| = 2 \\implies {}^3F_2$."
    },
    {
      id: "B15", mod: 8, ref: "Kittel Ch. 10 / CMP 08",
      q: "A Josephson junction carries an ac supercurrent when a dc voltage $V = 10\\ \\mu\\text{V}$ is applied across it. Using $2e/h \\approx 483.6\\text{ MHz}/\\mu\\text{V}$, what is the frequency?",
      opts: ["$4.84\\text{ GHz}$", "$2.42\\text{ GHz}$", "$484\\text{ MHz}$", "$9.67\\text{ GHz}$"], ans: 0,
      sol: "$f = (2e/h)V = 483.6\\text{ MHz}/\\mu\\text{V} \\times 10\\ \\mu\\text{V} = 4836\\text{ MHz} \\approx 4.84\\text{ GHz}$."
    },
    {
      id: "B16", mod: 9, ref: "Krane Ch. 5 / NP 03",
      q: "According to the single-particle nuclear shell model, what is the ground-state spin-parity $J^P$ of $^{17}_8\\text{O}$?",
      opts: ["$\\frac{1}{2}^+$", "$\\frac{3}{2}^+$", "$\\frac{5}{2}^+$", "$\\frac{7}{2}^-$"], ans: 2,
      sol: "$Z=8$ (magic); $N=9$ places the unpaired neutron in $1d_{5/2}$ ($\\ell = 2, j = 5/2$), so $J^P = \\frac{5}{2}^+$."
    },
    {
      id: "B17", mod: 9, ref: "Griffiths PP Ch. 4 / NP 07",
      q: "The decay $\\Lambda^0 \\to p + \\pi^-$ violates strangeness by $\\Delta S = +1$. Which interaction mediates this decay?",
      opts: ["Strong", "Electromagnetic", "Weak", "Gravitational"], ans: 2,
      sol: "Strangeness $S$ is conserved in strong and electromagnetic interactions, and violated ($\\Delta S = \\pm 1$) only in weak decays."
    },
    {
      id: "B18", mod: 0, ref: "HS 04",
      q: "A solid sphere, a solid disc, and a thin ring of equal radius roll without slipping from rest down the same incline. Which reaches the bottom first?",
      opts: ["Ring", "Solid disc", "Solid sphere", "All reach together"], ans: 2,
      sol: "$a = \\dfrac{g\\sin\\theta}{1 + k^2/R^2}$. Solid sphere has the smallest $k^2/R^2 = 2/5$ (vs $1/2$ disc, $1$ ring), so it has the largest acceleration."
    },
  ],

  C: [
    {
      id: "C01", mod: 4, ref: "Griffiths QM 1e Ch. 6 Prob. / Zettili Ch. 9",
      q: "A 1-D harmonic oscillator of frequency $\\omega$ is perturbed by $H' = \\frac{1}{2}m\\alpha\\omega^2 x^2$ (small $\\alpha$). Using second-order perturbation theory (or exact expansion), what is the $O(\\alpha^2)$ shift $E_0^{(2)}$ to the ground-state energy?",
      opts: ["$-\\frac{1}{16}\\alpha^2\\hbar\\omega$", "$+\\frac{1}{16}\\alpha^2\\hbar\\omega$", "$-\\frac{1}{8}\\alpha^2\\hbar\\omega$", "$-\\frac{1}{4}\\alpha^2\\hbar\\omega$"], ans: 0,
      sol: "Exact frequency is $\\omega' = \\omega\\sqrt{1+\\alpha}$, so $E_0' = \\frac{1}{2}\\hbar\\omega(1+\\alpha)^{1/2} = \\frac{1}{2}\\hbar\\omega\\left(1 + \\frac{\\alpha}{2} - \\frac{\\alpha^2}{8} + \\dots\\right)$. Thus $E_0^{(2)} = -\\frac{1}{16}\\alpha^2\\hbar\\omega$ (also directly from $x^2 \\propto (a+a^\\dagger)^2$ coupling $|0\\rangle$ to $|2\\rangle$ with $\\Delta E = -2\\hbar\\omega$)."
    },
    {
      id: "C02", mod: 4, ref: "Griffiths QM 1e §6.2 (p. 232)",
      q: "Consider the linear Stark effect on the $n = 2$ level of hydrogen ($|2,0,0\\rangle$ and $|2,1,0\\rangle$, with $\\langle 200|z|210\\rangle = -3a_0$) in a uniform electric field $\\mathcal{E}\\hat{z}$. What are the four $n=2$ energy shifts?",
      opts: ["$\\pm 3ea_0\\mathcal{E},\\ 0,\\ 0$", "$\\pm 6ea_0\\mathcal{E},\\ 0,\\ 0$", "$\\pm \\frac{3}{2}ea_0\\mathcal{E},\\ \\pm \\frac{3}{2}ea_0\\mathcal{E}$", "$0,\\ 0,\\ 0,\\ 0$"], ans: 0,
      sol: "$m = \\pm 1$ states have $0$ matrix elements with $z$ (since $[L_z, z] = 0$), giving two unshifted states ($0, 0$). In the $m=0$ subspace $\\{|200\\rangle, |210\\rangle\\}$, $H' = \\begin{pmatrix} 0 & -3ea_0\\mathcal{E} \\\\ -3ea_0\\mathcal{E} & 0 \\end{pmatrix}$, whose eigenvalues are $\\pm 3ea_0\\mathcal{E}$."
    },
    {
      id: "C03", mod: 4, ref: "Griffiths QM 1e §7.1 / Zettili Ch. 9",
      q: "For a 1-D particle of mass $m$ in a delta potential $V(x) = -\\gamma\\delta(x)$ ($\\gamma > 0$), use the Gaussian trial wave function $\\psi(x) = e^{-ax^2}$ to find the variational upper bound $E_{\\min}$.",
      opts: ["$-\\dfrac{m\\gamma^2}{\\pi\\hbar^2}$", "$-\\dfrac{m\\gamma^2}{2\\hbar^2}$", "$-\\dfrac{m\\gamma^2}{2\\pi\\hbar^2}$", "$-\\dfrac{2m\\gamma^2}{\\pi\\hbar^2}$"], ans: 0,
      sol: "$\\langle T\\rangle = \\dfrac{\\hbar^2 a}{2m}$ and $\\langle V\\rangle = -\\gamma\\dfrac{\\psi(0)^2}{\\int e^{-2ax^2}dx} = -\\gamma\\sqrt{\\dfrac{2a}{\\pi}}$. Minimising $E(a) = \\dfrac{\\hbar^2 a}{2m} - \\gamma\\sqrt{\\dfrac{2a}{\\pi}}$ gives $\\sqrt{a} = \\dfrac{m\\gamma}{\\hbar^2}\\sqrt{\\dfrac{2}{\\pi}}$, so $E_{\\min} = -\\dfrac{m\\gamma^2}{\\pi\\hbar^2}$ (compare exact $-\\frac{m\\gamma^2}{2\\hbar^2}$)."
    },
    {
      id: "C04", mod: 4, ref: "Griffiths QM 1e §8.1 / QM 09",
      q: "Using the WKB approximation, how do the energy levels $E_n$ of a 1-D potential $V(x) = c|x|^4$ scale with the quantum number $n$ for large $n$?",
      opts: ["$E_n \\propto n^{2/3}$", "$E_n \\propto n$", "$E_n \\propto n^{4/3}$", "$E_n \\propto n^2$"], ans: 2,
      sol: "At turning point $x_0 \\propto E^{1/4}$. WKB: $\\int_{-x_0}^{x_0} \\sqrt{2m(E - cx^4)}\\,dx \\propto E^{1/2} x_0 \\propto E^{1/2 + 1/4} = E^{3/4} \\propto n$. Hence $E_n \\propto n^{4/3}$."
    },
    {
      id: "C05", mod: 4, ref: "Griffiths QM 1e §11.3 (p. 366)",
      q: "In the first Born approximation for scattering off a Yukawa potential $V(r) = \\beta\\frac{e^{-\\mu r}}{r}$, what is the differential cross-section $\\dfrac{d\\sigma}{d\\Omega}$?",
      opts: ["$\\left(\\dfrac{2m\\beta}{\\hbar^2(q^2 + \\mu^2)}\\right)^2$", "$\\left(\\dfrac{m\\beta}{2\\pi\\hbar^2(q^2 + \\mu^2)}\\right)^2$", "$\\left(\\dfrac{2m\\beta}{\\hbar^2 q^2}\\right)^2$", "$\\dfrac{4m^2\\beta^2}{\\hbar^4(q^2 - \\mu^2)^2}$"], ans: 0,
      sol: "$f(\\mathbf{q}) = -\\dfrac{m}{2\\pi\\hbar^2}\\int e^{-i\\mathbf{q}\\cdot\\mathbf{r}}\\beta\\dfrac{e^{-\\mu r}}{r}d^3r = -\\dfrac{2m\\beta}{\\hbar^2(q^2+\\mu^2)}$, so $\\dfrac{d\\sigma}{d\\Omega} = |f|^2 = \\left(\\dfrac{2m\\beta}{\\hbar^2(q^2+\\mu^2)}\\right)^2$."
    },
    {
      id: "C06", mod: 3, ref: "Griffiths EM §3.2 (p. 129)",
      q: "A point charge $q$ is at distance $d > R$ from the centre of a grounded conducting sphere of radius $R$. What is the total induced charge $Q_{\\text{ind}}$ on the sphere?",
      opts: ["$-q$", "$-\\dfrac{R}{d}q$", "$-\\dfrac{R^2}{d^2}q$", "$0$"], ans: 1,
      sol: "By Gauss's law, the total flux leaving the sphere equals the enclosed image charge divided by $\\varepsilon_0$, so $Q_{\\text{ind}} = q' = -\\dfrac{R}{d}q$."
    },
    {
      id: "C07", mod: 3, ref: "Griffiths EM §3.3 (p. 142)",
      q: "An uncharged conducting sphere of radius $R$ is placed in a uniform external electric field $\\mathbf{E}_0 = E_0\\hat{z}$. What is the potential $V(r, \\theta)$ outside the sphere ($r \\ge R$)?",
      opts: ["$-E_0\\left(r - \\dfrac{R^3}{r^2}\\right)\\cos\\theta$", "$-E_0\\left(r + \\dfrac{R^3}{r^2}\\right)\\cos\\theta$", "$-E_0\\left(r - \\dfrac{R^2}{r}\\right)\\cos\\theta$", "$E_0\\dfrac{R^3}{r^2}\\cos\\theta$"], ans: 0,
      sol: "For $r \\to \\infty$, $V \\to -E_0 r\\cos\\theta$. Adding the $\\ell = 1$ decaying term $B_1\\cos\\theta/r^2$ and enforcing $V(R, \\theta) = 0$ gives $B_1 = E_0 R^3$, so $V = -E_0\\left(r - \\dfrac{R^3}{r^2}\\right)\\cos\\theta$."
    },
    {
      id: "C08", mod: 3, ref: "Griffiths EM §9.3 / EM 06",
      q: "At Brewster's angle $\\theta_B = \\tan^{-1}(n_2/n_1)$ for light travelling from medium $n_1$ to $n_2$, what is the angle between the reflected ray and the refracted (transmitted) ray?",
      opts: ["$45^\\circ$", "$60^\\circ$", "$90^\\circ$", "$180^\\circ - 2\\theta_B$"], ans: 2,
      sol: "By Snell's law, $n_1\\sin\\theta_B = n_2\\sin\\theta_t$. Since $\\tan\\theta_B = n_2/n_1$, $\\cos\\theta_B = \\sin\\theta_t \\implies \\theta_B + \\theta_t = 90^\\circ$. Thus the reflected and refracted rays are perpendicular ($90^\\circ$)."
    },
    {
      id: "C09", mod: 3, ref: "Griffiths EM §9.5 / EM 07",
      q: "An air-filled rectangular waveguide has cross-section $a = 3\\text{ cm}$ by $b = 1.5\\text{ cm}$. Which modes can propagate at $f = 7.5\\text{ GHz}$?",
      opts: ["None", "$\\text{TE}_{10}$ only", "$\\text{TE}_{10}$ and $\\text{TE}_{01}$", "$\\text{TE}_{10},\\ \\text{TE}_{20},\\ \\text{TE}_{01}$"], ans: 1,
      sol: "$f_{10} = \\frac{c}{2a} = \\frac{3\\times 10^8}{0.06} = 5\\text{ GHz}$. $f_{01} = \\frac{c}{2b} = \\frac{3\\times 10^8}{0.03} = 10\\text{ GHz}$, and $f_{20} = 2f_{10} = 10\\text{ GHz}$. At $7.5\\text{ GHz}$, only $\\text{TE}_{10}$ is above cut-off."
    },
    {
      id: "C10", mod: 3, ref: "Griffiths EM Ch. 12 / EM 09",
      q: "In frame $S$, $\\mathbf{E} = E_0\\hat{y}$ and $\\mathbf{B} = B_0\\hat{z}$ with $E_0 > cB_0$. What boost velocity $\\mathbf{v} = v\\hat{x}$ transforms to a frame $S'$ where $\\mathbf{B}' = 0$?",
      opts: ["$v = c^2 B_0 / E_0$", "$v = E_0 / B_0$", "$v = c\\sqrt{1 - c^2 B_0^2 / E_0^2}$", "$v = c E_0 / (E_0 + cB_0)$"], ans: 0,
      sol: "$B'_z = \\gamma\\left(B_z - \\dfrac{v}{c^2}E_y\\right) = 0 \\implies v = \\dfrac{c^2 B_0}{E_0}$ (valid since $E_0 > cB_0 \\implies v < c$)."
    },
    {
      id: "C11", mod: 2, ref: "Goldstein Ch. 6 / Taylor Ch. 11",
      q: "Two identical pendulums of length $\\ell$ and mass $m$ are coupled by a massless spring of constant $k$ attached at their bobs. For small oscillations, what are the squared normal frequencies?",
      opts: ["$\\dfrac{g}{\\ell},\\ \\dfrac{g}{\\ell} + \\dfrac{2k}{m}$", "$\\dfrac{g}{\\ell},\\ \\dfrac{g}{\\ell} + \\dfrac{k}{m}$", "$\\dfrac{g}{\\ell} \\pm \\dfrac{k}{m}$", "$\\dfrac{g}{\\ell} + \\dfrac{k}{m},\\ \\dfrac{g}{\\ell} + \\dfrac{2k}{m}$"], ans: 0,
      sol: "$T = \\frac{1}{2}m\\ell^2(\\dot\\theta_1^2 + \\dot\\theta_2^2)$ and $V = \\frac{1}{2}mg\\ell(\\theta_1^2 + \\theta_2^2) + \\frac{1}{2}k\\ell^2(\\theta_1 - \\theta_2)^2$. Solving $\\det(V - \\omega^2 T) = 0$ gives $\\omega_1^2 = g/\\ell$ and $\\omega_2^2 = g/\\ell + 2k/m$."
    },
    {
      id: "C12", mod: 2, ref: "Taylor Ch. 15 / Goldstein Ch. 7",
      q: "What is the threshold kinetic energy $K_{\\text{th}}$ of an incoming proton hitting a stationary proton target to produce a proton–antiproton pair ($p + p \\to p + p + p + \\bar{p}$)?",
      opts: ["$2m_p c^2$", "$4m_p c^2$", "$6m_p c^2$", "$7m_p c^2$"], ans: 2,
      sol: "Invariant $s = (P_1 + P_2)^2/c^2 = 2m_p^2 c^2 + 2E_1 m_p$. At threshold, all $4$ protons are at rest in the CM frame: $s_{\\text{th}} = (4m_p c)^2 = 16 m_p^2 c^2$. Equating gives $2E_1 m_p = 14 m_p^2 c^2 \\implies E_1 = 7m_p c^2$, so kinetic energy $K_{\\text{th}} = E_1 - m_p c^2 = 6m_p c^2$."
    },
    {
      id: "C13", mod: 5, ref: "Pathria Ch. 3 / Schroeder Ch. 6",
      q: "A system of $N$ non-interacting, distinguishable (localised) quantum harmonic oscillators at temperature $T$ has single-oscillator energy levels $E_n = (n + \\frac{1}{2})\\hbar\\omega$. What is its canonical partition function $Z_N$?",
      opts: ["$\\left[\\dfrac{e^{-\\beta\\hbar\\omega/2}}{1 - e^{-\\beta\\hbar\\omega}}\\right]^N$", "$\\dfrac{1}{N!}\\left[\\dfrac{1}{1 - e^{-\\beta\\hbar\\omega}}\\right]^N$", "$\\left[2\\cosh\\left(\\frac{\\beta\\hbar\\omega}{2}\\right)\\right]^{-N}$", "$\\left[\\dfrac{1}{1 + e^{-\\beta\\hbar\\omega}}\\right]^N$"], ans: 0,
      sol: "For one oscillator, $Z_1 = \\sum_{n=0}^\\infty e^{-\\beta(n+1/2)\\hbar\\omega} = \\dfrac{e^{-\\beta\\hbar\\omega/2}}{1 - e^{-\\beta\\hbar\\omega}}$. For $N$ distinguishable oscillators, $Z_N = Z_1^N$."
    },
    {
      id: "C14", mod: 5, ref: "Pathria §8.1 / Schroeder §7.3",
      q: "For an ultra-relativistic 3-D Fermi gas ($\\varepsilon = cp$) at $T = 0$, what is the relation between pressure $P$ and energy density $u = U/V$?",
      opts: ["$P = \\frac{2}{3}u$", "$P = \\frac{1}{3}u$", "$P = u$", "$P = \\frac{1}{2}u$"], ans: 1,
      sol: "For $\\varepsilon = cp$ in $3$ dimensions, $D(\\varepsilon) \\propto \\varepsilon^2$, so $U \\propto N\\varepsilon_F \\propto V^{-1/3}$. Thus $P = -(\\partial U/\\partial V)_S = \\frac{1}{3}(U/V) = \\frac{1}{3}u$ (same as a photon gas!)."
    },
    {
      id: "C15", mod: 5, ref: "Pathria Ch. 12 / Stat 07",
      q: "In a 1-D Ising chain of $N$ spins with nearest-neighbour coupling $J$ in zero magnetic field ($H = -J\\sum s_i s_{i+1}$), what is the exact free energy per spin $f(T)$ in the thermodynamic limit?",
      opts: ["$-k_B T\\ln[2\\cosh(\\beta J)]$", "$-k_B T\\ln[2\\sinh(\\beta J)]$", "$-J - k_B T\\ln 2$", "$-k_B T\\ln[\\cosh(2\\beta J)]$"], ans: 0,
      sol: "With free boundaries (or large-$N$ transfer matrix largest eigenvalue $\\lambda_+ = 2\\cosh(\\beta J)$), $Z_N \\sim [2\\cosh(\\beta J)]^N$, so $f = -k_B T\\ln[2\\cosh(\\beta J)]$."
    },
    {
      id: "C16", mod: 6, ref: "Boylestad Ch. 10 / Elec 02",
      q: "An ideal op-amp circuit has input $V_{\\text{in}}$ connected to the inverting terminal through a parallel $R_1 C_1$ network, and feedback resistor $R_f$ from output to the inverting terminal. What is the magnitude of the gain $|V_{\\text{out}}/V_{\\text{in}}|$ at angular frequency $\\omega$?",
      opts: ["$\\dfrac{R_f}{R_1}\\sqrt{1 + \\omega^2 R_1^2 C_1^2}$", "$\\dfrac{R_f}{R_1\\sqrt{1 + \\omega^2 R_1^2 C_1^2}}$", "$\\dfrac{R_f}{R_1 + 1/(\\omega C_1)}$", "$\\omega R_f C_1$"], ans: 0,
      sol: "The input impedance is $Z_{\\text{in}} = \\dfrac{R_1}{1 + j\\omega R_1 C_1}$. Gain $A_v = -\\dfrac{R_f}{Z_{\\text{in}}} = -\\dfrac{R_f}{R_1}(1 + j\\omega R_1 C_1)$, so $|A_v| = \\dfrac{R_f}{R_1}\\sqrt{1 + \\omega^2 R_1^2 C_1^2}$."
    },
    {
      id: "C17", mod: 7, ref: "Griffiths QM 1e §6.4 / AMO 02",
      q: "In a weak magnetic field $\\mathbf{B} = B\\hat{z}$, into how many Zeeman sublevels does a $^2P_{3/2}$ atomic state split, and what is the energy spacing between adjacent sublevels?",
      opts: ["$4$ levels, spacing $\\frac{4}{3}\\mu_B B$", "$4$ levels, spacing $\\frac{2}{3}\\mu_B B$", "$3$ levels, spacing $\\mu_B B$", "$4$ levels, spacing $2\\mu_B B$"], ans: 0,
      sol: "For $^2P_{3/2}$: $S = 1/2, L = 1, J = 3/2$. Number of sublevels $= 2J+1 = 4$ ($m_J = \\pm 3/2, \\pm 1/2$). Landé $g_J = 1 + \\frac{\\frac{3}{2}\\cdot\\frac{5}{2} + \\frac{1}{2}\\cdot\\frac{3}{2} - 1\\cdot 2}{2\\cdot\\frac{3}{2}\\cdot\\frac{5}{2}} = 1 + \\frac{15/4 + 3/4 - 2}{15/2} = 1 + \\frac{5/2}{15/2} = \\frac{4}{3}$. Adjacent spacing ($\\Delta m_J = 1$) $= \\frac{4}{3}\\mu_B B$."
    },
    {
      id: "C18", mod: 7, ref: "Banwell Ch. 2 / AMO 04",
      q: "For the $^{12}\\text{C}^{16}\\text{O}$ molecule, the $J = 0 \\to 1$ rotational transition occurs at $3.842\\text{ cm}^{-1}$. Approximately where does the $J = 0 \\to 1$ line occur for $^{13}\\text{C}^{16}\\text{O}$?",
      opts: ["$3.673\\text{ cm}^{-1}$", "$4.016\\text{ cm}^{-1}$", "$3.546\\text{ cm}^{-1}$", "$3.842\\text{ cm}^{-1}$"], ans: 0,
      sol: "$B \\propto 1/\\mu$. $\\mu_{12} = \\frac{12\\cdot 16}{28} = 6.857$, $\\mu_{13} = \\frac{13\\cdot 16}{29} = 7.172$. Ratio $\\mu_{12}/\\mu_{13} = 0.956$, so $\\bar{\\nu}_{13} \\approx 3.842 \\times 0.956 = 3.673\\text{ cm}^{-1}$."
    },
    {
      id: "C19", mod: 9, ref: "Krane Ch. 6 / NP 04",
      q: "A radionuclide A ($\\lambda_A$) decays into B ($\\lambda_B$), starting with $N_A(0) = N_0$ and $N_B(0) = 0$. At what time $t^*$ does the number of daughter nuclei $N_B(t)$ reach its maximum?",
      opts: ["$t^* = \\dfrac{\\ln(\\lambda_B / \\lambda_A)}{\\lambda_B - \\lambda_A}$", "$t^* = \\dfrac{1}{\\lambda_A + \\lambda_B}$", "$t^* = \\dfrac{\\ln 2}{\\lambda_B - \\lambda_A}$", "$t^* = \\dfrac{\\lambda_B - \\lambda_A}{\\lambda_A \\lambda_B}$"], ans: 0,
      sol: "$N_B(t) = N_0\\dfrac{\\lambda_A}{\\lambda_B - \\lambda_A}(e^{-\\lambda_A t} - e^{-\\lambda_B t})$. Setting $dN_B/dt = 0$ gives $\\lambda_A e^{-\\lambda_A t^*} = \\lambda_B e^{-\\lambda_B t^*} \\implies t^* = \\dfrac{\\ln(\\lambda_B/\\lambda_A)}{\\lambda_B - \\lambda_A}$."
    },
    {
      id: "C20", mod: 1, ref: "Boas Ch. 14 / Math 08",
      q: "Evaluate the real integral $I = \\displaystyle\\int_0^{2\\pi} \\dfrac{d\\theta}{5 + 3\\cos\\theta}$ using contour integration.",
      opts: ["$\\dfrac{\\pi}{2}$", "$\\dfrac{\\pi}{4}$", "$\\pi$", "$\\dfrac{2\\pi}{3}$"], ans: 0,
      sol: "Set $z = e^{i\\theta}$, $d\\theta = dz/(iz)$, $\\cos\\theta = (z + z^{-1})/2$. Then $I = \\oint_{|z|=1} \\dfrac{2\\,dz}{i(3z^2 + 10z + 3)} = \\oint \\dfrac{2\\,dz}{i(3z+1)(z+3)}$. Only $z = -1/3$ is inside $|z|=1$, with residue $\\dfrac{2}{i(3)(-1/3+3)} = \\dfrac{2}{8i} = \\dfrac{1}{4i}$. Hence $I = 2\\pi i\\cdot\\dfrac{1}{4i} = \\dfrac{\\pi}{2}$."
    },
  ]
};
