// Mock bank, Parts A and B (original questions written for this hub).
// opts[0] is ALWAYS the correct option here; the engine shuffles options for every attempt.
(() => {
  const r = String.raw;
  const list = (window.MOCK_STATIC = window.MOCK_STATIC || []);
  const B = (id, mod, lesson, topic, q, opts, sol) => list.push({ id, sec: "B", mod, lesson, topic, q, opts, sol, level: 2 });
  const A = (id, topic, q, opts, sol) => list.push({ id, sec: "A", mod: 0, lesson: "apt-01", topic, q, opts, sol, level: 2 });

  // ---------- Part B ----------
  B("b-m-cayley", 1, "math-02", "Matrices", r`Given $A = \begin{pmatrix}2 &amp; 1 \\ 1 &amp; 2\end{pmatrix}$, what is the trace of $A^{8}$?`,
    [r`$6562$`, r`$6561$`, r`$512$`, r`$65536$`], r`The eigenvalues are $3$ and $1$.<br>Trace $= 3^8 + 1^8 = 6561 + 1 = 6562$.`);
  B("b-m-pdf", 1, "math-11", "Probability", r`A random variable $x$ is uniformly distributed on $(0, 1)$. What is the probability density of $y = x^2$ on $(0, 1)$?`,
    [r`$\dfrac{1}{2\sqrt y}$`, r`$2y$`, r`$\dfrac{1}{\sqrt y}$`, r`$1$`], r`$p(y) = p(x)\,|dx/dy|$ with $x = \sqrt y$.<br>So $p(y) = 1/(2\sqrt y)$.`);
  B("b-m-lap", 1, "math-09", "Laplace transforms", r`Solve $\ddot y + 4y = \delta(t - \pi)$ with $y(0) = \dot y(0) = 0$. What is $y(t)$ for $t \gt \pi$?`,
    [r`$\tfrac12\sin 2t$`, r`$\sin 2t$`, r`$\tfrac12\cos 2t$`, r`$-\tfrac12\sin 2t$`], r`The impulse response is $\tfrac12\sin 2(t - \pi)$ for $t \gt \pi$.<br>$\sin(2t - 2\pi) = \sin 2t$.`);
  B("b-m-grp", 1, "math-10", "Group theory", r`The symmetry group of a square has $8$ elements and $5$ conjugacy classes. What are the dimensions of its irreducible representations?`,
    [r`$1, 1, 1, 1, 2$`, r`$1, 1, 2, 1, 1, 2$`, r`$2, 2$`, r`$1, 1, 1, 2, 3$`], r`There are as many irreducible representations as classes, so five.<br>Their squared dimensions sum to $8$.<br>The only solution is $1 + 1 + 1 + 1 + 4$.`);
  B("b-m-nr", 1, "math-12", "Numerical methods", r`The Newton–Raphson method is applied to $f(x) = (x - 1)^2 = 0$. How does the error $e_n = x_n - 1$ behave from one step to the next?`,
    [r`$e_{n+1} = e_n/2$`, r`$e_{n+1} \propto e_n^2$`, r`$e_{n+1} = 2e_n$`, r`$e_{n+1} = e_n/4$`], r`$x_{n+1} = x_n - (x_n - 1)^2/[2(x_n - 1)]$.<br>So $e_{n+1} = e_n - e_n/2 = e_n/2$; convergence is only linear at a double root.`);
  B("b-cm-pb", 2, "mech-03", "Poisson brackets", r`If $L_x$ is a component of the orbital angular momentum and $p_y$ a component of linear momentum of a particle, what is the Poisson bracket $\{L_x, p_y\}$?`,
    [r`$p_z$`, r`$-p_z$`, r`$0$`, r`$L_z$`], r`$L_x = yp_z - zp_y$.<br>$\{L_x, p_y\} = \dfrac{\partial L_x}{\partial y} = p_z$.`);
  B("b-cm-top", 2, "mech-06", "Rigid bodies", r`A torque-free symmetric top has principal moments $I_1 = I_2 = I$ and $I_3 = 1.5I$, and spin component $\omega_3$ about the symmetry axis. With what angular frequency does $\boldsymbol\omega$ precess about the symmetry axis in the body frame?`,
    [r`$\omega_3/2$`, r`$\omega_3$`, r`$3\omega_3/2$`, r`$\omega_3/3$`], r`Euler's equations give $\Omega = \dfrac{I_3 - I}{I}\omega_3$.<br>$\Omega = 0.5\,\omega_3$.`);
  B("b-cm-vir", 2, "mech-04", "Virial theorem", r`A particle executes a bound motion in the potential $V(r) = \lambda r^4$ with $\lambda \gt 0$. What is the relation between its time-averaged kinetic and potential energies?`,
    [r`$\langle T\rangle = 2\langle V\rangle$`, r`$\langle T\rangle = \langle V\rangle$`, r`$2\langle T\rangle = -\langle V\rangle$`, r`$\langle T\rangle = 4\langle V\rangle$`], r`For $V \propto r^n$, $2\langle T\rangle = n\langle V\rangle$.<br>With $n = 4$, $\langle T\rangle = 2\langle V\rangle$.`);
  B("b-cm-mu", 2, "mech-07", "Relativistic kinematics", r`Muons of proper mean lifetime $2.2\ \mu\text{s}$ move at $v = 0.99c$. What is their mean decay length in the laboratory? (Take $c = 3\times10^8\ \text{m/s}$.)`,
    [r`About $4.6\ \text{km}$`, r`About $650\ \text{m}$`, r`About $92\ \text{m}$`, r`About $33\ \text{km}$`], r`$\gamma = 1/\sqrt{1 - 0.99^2} = 7.09$.<br>$L = \gamma v\tau = 7.09\times0.99\times3\times10^8\times2.2\times10^{-6} = 4.6\times10^3\ \text{m}$.`);
  B("b-em-cyl", 3, "em-01", "Gauss's law", r`A long cylinder of radius $R$ carries a charge density $\rho(r) = \rho_0 r/R$. What is the magnitude of the electric field at a distance $r \lt R$ from the axis?`,
    [r`$\dfrac{\rho_0 r^2}{3\varepsilon_0 R}$`, r`$\dfrac{\rho_0 r^2}{2\varepsilon_0 R}$`, r`$\dfrac{\rho_0 r}{2\varepsilon_0}$`, r`$\dfrac{\rho_0 r^2}{4\varepsilon_0 R}$`], r`Charge per unit length inside $r$ is $2\pi\rho_0 r^3/3R$.<br>$E\cdot 2\pi r = 2\pi\rho_0 r^3/3R\varepsilon_0$.`);
  B("b-em-sol", 3, "em-05", "Induction", r`A long solenoid of radius $R$ with $n$ turns per unit length carries a current $I = \kappa t$. What is the magnitude of the induced electric field at a radius $r \lt R$?`,
    [r`$\dfrac{\mu_0 n\kappa r}{2}$`, r`$\mu_0 n\kappa r$`, r`$\dfrac{\mu_0 n\kappa R^2}{2r}$`, r`Zero`], r`$E\cdot2\pi r = \pi r^2\,dB/dt = \pi r^2\mu_0 n\kappa$.`);
  B("b-em-pol", 3, "em-04", "Dielectrics", r`What is the electric field inside a sphere of radius $R$ that carries a uniform, frozen-in polarisation $\mathbf P$?`,
    [r`$-\mathbf P/3\varepsilon_0$`, r`$-\mathbf P/\varepsilon_0$`, r`$\mathbf P/3\varepsilon_0$`, r`$-\mathbf P/2\varepsilon_0$`], r`The bound charge $\sigma_b = P\cos\theta$ produces a uniform interior field of $-P/3\varepsilon_0$.`);
  B("b-em-press", 3, "em-06", "EM waves", r`A plane electromagnetic wave of intensity $I$ falls normally on a perfectly reflecting mirror in vacuum. What is the radiation pressure on the mirror?`,
    [r`$2I/c$`, r`$I/c$`, r`$I/2c$`, r`$4I/c$`], r`The momentum flux of the wave is $I/c$.<br>Reflection reverses it, so the pressure is $2I/c$.`);
  B("b-qm-comm", 4, "qm-03", "Commutators", r`What is the commutator $[x^2, p^2]$ for a particle in one dimension?`,
    [r`$2i\hbar(xp + px)$`, r`$4i\hbar xp$`, r`$2i\hbar xp$`, r`$i\hbar(xp + px)$`], r`$[x^2, p] = 2i\hbar x$.<br>$[x^2, p^2] = [x^2, p]p + p[x^2, p] = 2i\hbar(xp + px)$.`);
  B("b-qm-delta", 4, "qm-02", "Delta potential", r`A particle of mass $m$ and energy $E \gt 0$ is incident on the potential $V(x) = \alpha\delta(x)$. What is the transmission coefficient?`,
    [r`$\left(1 + \dfrac{m\alpha^2}{2\hbar^2E}\right)^{-1}$`, r`$\left(1 + \dfrac{2m\alpha^2}{\hbar^2E}\right)^{-1}$`, r`$\left(1 + \dfrac{\hbar^2E}{m\alpha^2}\right)^{-1}$`, r`$\dfrac{m\alpha^2}{2\hbar^2E}$`], r`With $\beta = m\alpha/\hbar^2k$, $T = 1/(1 + \beta^2)$.<br>$\beta^2 = m\alpha^2/2\hbar^2E$.`);
  B("b-qm-rho", 4, "qm-04", "Density matrix", r`A spin-$\tfrac12$ ensemble has density matrix $\rho = \tfrac12\left(I + 0.6\,\sigma_x + 0.8\,\sigma_z\right)$. Which statement is correct?`,
    [r`It is a pure state`, r`It is a mixed state with $\text{Tr}\,\rho^2 = 0.5$`, r`It is not a valid density matrix`, r`It is a mixed state with $\text{Tr}\,\rho^2 = 0.7$`], r`$\text{Tr}\,\rho^2 = \tfrac12(1 + |\mathbf r|^2)$.<br>$|\mathbf r|^2 = 0.36 + 0.64 = 1$, so the trace is $1$.`);
  B("b-qm-ps", 4, "qm-07", "Hydrogen-like systems", r`What is the wavelength of the photon emitted in the $n = 2 \to n = 1$ transition of positronium, if the corresponding hydrogen line is at $121.6\ \text{nm}$?`,
    [r`$243\ \text{nm}$`, r`$60.8\ \text{nm}$`, r`$121.6\ \text{nm}$`, r`$486\ \text{nm}$`], r`The reduced mass is $m_e/2$, so all level spacings halve.<br>The wavelength doubles.`);
  B("b-th-fd", 5, "th-05", "Fluctuations", r`A single fermion orbital has mean occupation $\bar n$. What is the mean-square fluctuation $\overline{(\Delta n)^2}$?`,
    [r`$\bar n(1 - \bar n)$`, r`$\bar n(1 + \bar n)$`, r`$\bar n$`, r`$\bar n^2$`], r`$n$ takes only the values $0$ and $1$, so $\overline{n^2} = \bar n$.<br>The variance is $\bar n - \bar n^2$.`);
  B("b-th-ising", 5, "th-07", "Ising model", r`Two Ising spins $s_1, s_2 = \pm1$ have energy $H = -Js_1s_2$. What is $\langle s_1s_2\rangle$ at temperature $T$?`,
    [r`$\tanh(J/k_BT)$`, r`$\coth(J/k_BT)$`, r`$\tanh(2J/k_BT)$`, r`$\sinh(J/k_BT)$`], r`Two states have $s_1s_2 = +1$ and two have $-1$.<br>The average is $(e^{\beta J} - e^{-\beta J})/(e^{\beta J} + e^{-\beta J})$.`);
  B("b-th-maxw", 5, "th-02", "Maxwell relations", r`Which of the following is equal to $\left(\dfrac{\partial S}{\partial V}\right)_T$?`,
    [r`$\left(\dfrac{\partial P}{\partial T}\right)_V$`, r`$-\left(\dfrac{\partial P}{\partial T}\right)_V$`, r`$\left(\dfrac{\partial V}{\partial T}\right)_P$`, r`$-\left(\dfrac{\partial V}{\partial T}\right)_P$`], r`$dF = -S\,dT - P\,dV$.<br>Equality of the mixed derivatives gives $(\partial S/\partial V)_T = (\partial P/\partial T)_V$.`);
  B("b-el-bool", 6, "elec-03", "Boolean algebra", r`Which expression is equivalent to $F = \bar AB + AB + A\bar B$?`,
    [r`$A + B$`, r`$AB$`, r`$A \oplus B$`, r`$\overline{AB}$`], r`$\bar AB + AB = B$.<br>$B + A\bar B = A + B$.`);
  B("b-el-lp", 6, "elec-02", "Filters", r`A first-order RC low-pass filter has $R = 1.6\ \text{k}\Omega$ and $C = 0.1\ \mu\text{F}$. What is the approximate magnitude of its voltage gain at $10\ \text{kHz}$?`,
    [r`$0.10$`, r`$0.71$`, r`$0.01$`, r`$0.50$`], r`$f_c = 1/(2\pi RC) \approx 995\ \text{Hz}$.<br>$|H| = 1/\sqrt{1 + (f/f_c)^2} = 1/\sqrt{1 + 101} \approx 0.10$.`);
  B("b-am-nmr", 7, "amo-06", "Resonance spectroscopy", r`The proton magnetic resonance frequency in a field of $1\ \text{T}$ is $42.6\ \text{MHz}$. What is it in a field of $9.4\ \text{T}$?`,
    [r`About $400\ \text{MHz}$`, r`About $42.6\ \text{MHz}$`, r`About $263\ \text{GHz}$`, r`About $4.5\ \text{MHz}$`], r`The resonance frequency is proportional to the field.<br>$42.6\times9.4 = 400\ \text{MHz}$.`);
  B("b-am-laser", 7, "amo-06", "Lasers", r`A gas laser has a mirror separation of $0.5\ \text{m}$ and refractive index $1$. What is the frequency spacing of adjacent longitudinal modes? (Take $c = 3\times10^8\ \text{m/s}$.)`,
    [r`$300\ \text{MHz}$`, r`$600\ \text{MHz}$`, r`$150\ \text{MHz}$`, r`$3\ \text{GHz}$`], r`$\Delta\nu = c/2nL = 3\times10^8/1.0 = 3\times10^8\ \text{Hz}$.`);
  B("b-cm-diatom", 8, "cmp-03", "Lattice vibrations", r`A one-dimensional diatomic chain has masses $M_1 \gt M_2$ and nearest-neighbour force constant $C$. What is the width of the frequency gap at the zone boundary?`,
    [r`$\sqrt{2C/M_2} - \sqrt{2C/M_1}$`, r`$\sqrt{2C(1/M_1 + 1/M_2)}$`, r`$\sqrt{C/M_2} - \sqrt{C/M_1}$`, r`Zero`], r`At $k = \pi/a$ the two sublattices decouple.<br>The frequencies are $\sqrt{2C/M_1}$ and $\sqrt{2C/M_2}$.`);
  B("b-cm-sc", 8, "cmp-08", "Superconductivity", r`The critical field of a superconductor is $H_c(T) = H_c(0)\left[1 - (T/T_c)^2\right]$. At what temperature is the critical field equal to half its zero-temperature value?`,
    [r`$T_c/\sqrt2$`, r`$T_c/2$`, r`$\sqrt3\,T_c/2$`, r`$T_c/4$`], r`$1 - t^2 = 1/2$ gives $t = 1/\sqrt2$.`);
  B("b-np-deut", 9, "np-02", "Deuteron", r`The observation of a non-zero electric quadrupole moment for the deuteron shows that its ground state`,
    [r`contains an admixture of the $L = 2$ state`, r`is a pure $^3S_1$ state`, r`has total spin $S = 0$`, r`contains an admixture of the $L = 1$ state`], r`A pure $S$ state is spherical.<br>Parity and $J = 1$ with $S = 1$ allow the $^3D_1$ admixture.`);
  B("b-np-mom", 9, "np-07", "Kinematics", r`A particle of rest energy $M c^2$ at rest decays into two photons. What is the momentum of each photon?`,
    [r`$Mc/2$`, r`$Mc$`, r`$Mc/\sqrt2$`, r`$2Mc$`], r`Each photon carries energy $Mc^2/2$.<br>$p = E/c = Mc/2$.`);

  // ---------- Part A ----------
  A("a-ratio", "Ratios", r`The ratio of the ages of two persons is $3 : 4$ today. Six years from now the ratio will be $4 : 5$. What is the present age of the older person?`,
    [r`$24$ years`, r`$18$ years`, r`$30$ years`, r`$20$ years`], r`Let the ages be $3x$ and $4x$.<br>$5(3x + 6) = 4(4x + 6)$ gives $x = 6$.<br>The older person is $24$.`);
  A("a-work", "Work and time", r`Twelve workers complete a job in $15$ days. After they have worked for $5$ days, $3$ workers leave. How many more days are needed to finish the job?`,
    [r`$13\tfrac13$`, r`$12$`, r`$10$`, r`$15$`], r`Total work is $180$ worker-days, of which $60$ are done.<br>$120/9 = 13\tfrac13$ days.`);
  A("a-remain", "Number theory", r`What is the units digit of $7^{2026}$?`,
    [r`$9$`, r`$7$`, r`$3$`, r`$1$`], r`The units digits of powers of $7$ repeat as $7, 9, 3, 1$.<br>$2026 = 4\times506 + 2$, so the digit is $9$.`);
  A("a-prob", "Probability", r`A box contains $4$ red and $6$ black balls. Two balls are drawn one after the other without replacement. What is the probability that they have different colours?`,
    [r`$\dfrac{8}{15}$`, r`$\dfrac{12}{25}$`, r`$\dfrac{4}{15}$`, r`$\dfrac{7}{15}$`], r`$P = 2\times\dfrac{4}{10}\times\dfrac{6}{9} = \dfrac{8}{15}$.`);
  A("a-area", "Geometry", r`A square is inscribed in a circle, and a second circle is inscribed in that square. What is the ratio of the area of the larger circle to the area of the smaller circle?`,
    [r`$2 : 1$`, r`$\sqrt2 : 1$`, r`$4 : 1$`, r`$\pi : 2$`], r`For side $s$, the radii are $s/\sqrt2$ and $s/2$.<br>The squared ratio is $2$.`);
  A("a-logic", "Logical reasoning", r`Exactly one of the following three statements is true. Statement 1: “The key is in box A.” Statement 2: “The key is not in box B.” Statement 3: “The key is not in box A.” The key is in one of the boxes A, B or C. Where is it?`,
    [r`Box B`, r`Box A`, r`Box C`, r`It cannot be determined`], r`Statements 1 and 3 are opposites, so exactly one of them is true.<br>Therefore statement 2 must be false.<br>So the key is in box B.`);
  A("a-series", "Series", r`What is the next term in the sequence $1,\ 4,\ 27,\ 256,\ \ldots$?`,
    [r`$3125$`, r`$1024$`, r`$625$`, r`$2500$`], r`The terms are $1^1, 2^2, 3^3, 4^4$.<br>The next is $5^5 = 3125$.`);
  A("a-mean", "Data interpretation", r`The mean of $10$ numbers is $24$. When two of the numbers are removed, the mean of the remaining $8$ is $22$. What is the mean of the two removed numbers?`,
    [r`$32$`, r`$26$`, r`$30$`, r`$28$`], r`The sum falls from $240$ to $176$.<br>The removed pair sums to $64$, with mean $32$.`);
  A("a-ladder", "Geometry", r`A ladder of length $10\ \text{m}$ rests against a vertical wall with its foot $6\ \text{m}$ from the wall. The top of the ladder slides down by $2\ \text{m}$. How far does the foot move further from the wall?`,
    [r`$2\ \text{m}$`, r`$1\ \text{m}$`, r`$3\ \text{m}$`, r`$4\ \text{m}$`], r`The initial height is $8\ \text{m}$; the new height is $6\ \text{m}$.<br>The new foot distance is $8\ \text{m}$, so it moved $2\ \text{m}$.`);
  A("a-digits", "Counting", r`How many three-digit numbers have all three digits different?`,
    [r`$648$`, r`$720$`, r`$504$`, r`$729$`], r`The hundreds digit has $9$ choices, the tens digit $9$, and the units digit $8$.<br>$9\times9\times8 = 648$.`);
})();
