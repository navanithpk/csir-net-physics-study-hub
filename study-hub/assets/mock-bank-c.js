// Mock bank, Part C (original questions written for this hub).
// opts[0] is ALWAYS the correct option here; the engine shuffles options for every attempt.
// Written with String.raw so LaTeX needs single backslashes.
(() => {
  const r = String.raw;
  const list = (window.MOCK_STATIC = window.MOCK_STATIC || []);
  const C = (id, mod, lesson, topic, q, opts, sol) => list.push({ id, sec: "C", mod, lesson, topic, q, opts, sol, level: 3 });

  // ---------- 1 · Mathematical methods ----------
  C("c-m-res", 1, "math-08", "Residues",
    r`Let $f(z) = \dfrac{e^{1/z}}{1 - z}$. What is the residue of $f(z)$ at the point $z = 0$?`,
    [r`$e - 1$`, r`$e$`, r`$1$`, r`$1 - e$`],
    r`$e^{1/z} = \sum_{m\ge0} z^{-m}/m!$ and $1/(1-z) = \sum_{n\ge0} z^n$.<br>The coefficient of $z^{-1}$ needs $n - m = -1$, so $m = n + 1$.<br>Residue $= \sum_{n\ge0} 1/(n+1)! = e - 1$.`);
  C("c-m-zmod", 1, "math-07", "Fourier series",
    r`The function $f(x) = |x|$ on $-\pi \le x \le \pi$ is expanded in a Fourier series. Using Parseval's theorem for this series, what is the value of $\displaystyle\sum_{k=0}^{\infty} \frac{1}{(2k+1)^4}$?`,
    [r`$\dfrac{\pi^4}{96}$`, r`$\dfrac{\pi^4}{90}$`, r`$\dfrac{\pi^4}{48}$`, r`$\dfrac{\pi^2}{8}$`],
    r`$|x| = \dfrac{\pi}{2} - \dfrac{4}{\pi}\sum_k \dfrac{\cos(2k+1)x}{(2k+1)^2}$.<br>Parseval: $\dfrac1\pi\int_{-\pi}^{\pi} x^2\,dx = \dfrac{2\pi^2}{3} = \dfrac{a_0^2}{2} + \sum a_n^2$, with $a_0 = \pi$.<br>So $\dfrac{2\pi^2}{3} - \dfrac{\pi^2}{2} = \dfrac{\pi^2}{6} = \dfrac{16}{\pi^2}\sum (2k+1)^{-4}$.<br>Hence the sum is $\pi^4/96$.`);
  C("c-m-green", 1, "math-05", "Green's functions",
    r`The Green's function $G(x, x')$ satisfies $\dfrac{d^2 G}{dx^2} - k^2 G = -\delta(x - x')$ on $-\infty \lt x \lt \infty$ and vanishes as $|x| \to \infty$, where $k \gt 0$. What is $G(x, x')$?`,
    [r`$\dfrac{1}{2k}\,e^{-k|x - x'|}$`, r`$\dfrac{1}{k}\,e^{-k|x - x'|}$`, r`$-\dfrac{1}{2k}\,e^{-k|x - x'|}$`, r`$\dfrac{1}{2k}\,\sin k|x - x'|$`],
    r`Away from $x'$ the decaying solution is $G = A e^{-k|x-x'|}$.<br>Integrating across $x'$ gives the jump $G'(x'^+) - G'(x'^-) = -1$.<br>So $-2kA = -1$, and $A = 1/2k$.`);
  C("c-m-eig", 1, "math-02", "Matrices",
    r`$M$ is an $N \times N$ matrix with every element equal to $1$, and $I$ is the identity matrix. What is $\det(I + \lambda M)$?`,
    [r`$1 + N\lambda$`, r`$(1 + \lambda)^N$`, r`$1 + \lambda^N$`, r`$1 + N^2\lambda$`],
    r`$M$ has rank one.<br>Its eigenvalues are $N$ (once) and $0$ ($N-1$ times).<br>The eigenvalues of $I + \lambda M$ are $1 + N\lambda$ and $1$ repeated.<br>The determinant is $1 + N\lambda$.`);
  C("c-m-delta", 1, "math-07", "Delta function",
    r`What is the value of the integral $\displaystyle I = \int_{-\infty}^{\infty} e^{-|x|}\,\delta\!\left(x^2 + x - 2\right)dx$?`,
    [r`$\dfrac13\left(e^{-1} + e^{-2}\right)$`, r`$e^{-1} + e^{-2}$`, r`$\dfrac13\left(e^{-1} - e^{-2}\right)$`, r`$\dfrac12\left(e^{-1} + e^{-2}\right)$`],
    r`The roots of $g(x) = x^2 + x - 2$ are $x = 1$ and $x = -2$.<br>$|g'(x)| = |2x + 1|$ equals $3$ at both roots.<br>So $I = (e^{-1} + e^{-2})/3$.`);

  // ---------- 2 · Classical mechanics ----------
  C("c-cm-canon", 2, "mech-03", "Canonical transformations",
    r`For what values of the constants $\alpha$ and $\beta$ is the transformation $Q = q^{\alpha}\cos\beta p$, $P = q^{\alpha}\sin\beta p$ canonical?`,
    [r`$\alpha = \tfrac12,\ \beta = 2$`, r`$\alpha = 2,\ \beta = \tfrac12$`, r`$\alpha = 1,\ \beta = 1$`, r`$\alpha = \tfrac12,\ \beta = 1$`],
    r`$\{Q, P\} = \dfrac{\partial Q}{\partial q}\dfrac{\partial P}{\partial p} - \dfrac{\partial Q}{\partial p}\dfrac{\partial P}{\partial q} = \alpha\beta\, q^{2\alpha - 1}$.<br>This equals $1$ for all $q$ only if $2\alpha - 1 = 0$ and $\alpha\beta = 1$.<br>So $\alpha = 1/2$ and $\beta = 2$.`);
  C("c-cm-dpend", 2, "mech-05", "Normal modes",
    r`A double pendulum consists of two point masses, each of mass $m$, and two massless rods, each of length $\ell$, moving in a vertical plane under gravity $g$. What are the squared normal-mode frequencies for small oscillations?`,
    [r`$(2 \pm \sqrt2)\,g/\ell$`, r`$(1 \pm 1/\sqrt2)\,g/\ell$`, r`$g/\ell$ and $3g/\ell$`, r`$(3 \pm \sqrt5)\,g/(2\ell)$`],
    r`$T = \tfrac12 m\ell^2(2\dot\theta_1^2 + 2\dot\theta_1\dot\theta_2 + \dot\theta_2^2)$ and $V = \tfrac12 mg\ell(2\theta_1^2 + \theta_2^2)$.<br>With $\lambda = \omega^2\ell/g$, $\det\begin{pmatrix} 2 - 2\lambda &amp; -\lambda \\ -\lambda &amp; 1 - \lambda\end{pmatrix} = 0$.<br>So $\lambda^2 - 4\lambda + 2 = 0$, giving $\lambda = 2 \pm \sqrt2$.`);
  C("c-cm-cube", 2, "mech-06", "Inertia tensor",
    r`A uniform solid cube of mass $M$ and side $a$ has one corner at the origin and its edges along the coordinate axes. What are the principal moments of inertia about that corner?`,
    [r`$\dfrac{Ma^2}{6},\ \dfrac{11Ma^2}{12},\ \dfrac{11Ma^2}{12}$`, r`$\dfrac{Ma^2}{6},\ \dfrac{Ma^2}{6},\ \dfrac{Ma^2}{6}$`, r`$\dfrac{2Ma^2}{3},\ \dfrac{2Ma^2}{3},\ \dfrac{2Ma^2}{3}$`, r`$\dfrac{Ma^2}{6},\ \dfrac{2Ma^2}{3},\ \dfrac{11Ma^2}{12}$`],
    r`$I_{xx} = \tfrac23 Ma^2$ and $I_{xy} = -\tfrac14 Ma^2$.<br>For a matrix with diagonal $d$ and off-diagonal $o$, the eigenvalues are $d + 2o$ and $d - o$ (twice).<br>$d + 2o = \tfrac23 - \tfrac12 = \tfrac16$, and $d - o = \tfrac23 + \tfrac14 = \tfrac{11}{12}$, in units of $Ma^2$.`);
  C("c-cm-relF", 2, "mech-07", "Relativistic dynamics",
    r`A particle of rest mass $m$ starts from rest at $t = 0$ and is acted on by a constant force $F$ in one dimension, so that $dp/dt = F$. How far has it travelled at the instant $t = mc/F$?`,
    [r`$(\sqrt2 - 1)\,mc^2/F$`, r`$mc^2/(2F)$`, r`$mc^2/(\sqrt2 F)$`, r`$\sqrt2\,mc^2/F$`],
    r`$p = Ft$, so $v = \dfrac{Ft/m}{\sqrt{1 + (Ft/mc)^2}}$.<br>Integrating, $x = \dfrac{mc^2}{F}\left(\sqrt{1 + (Ft/mc)^2} - 1\right)$.<br>At $Ft = mc$, $x = (\sqrt2 - 1)mc^2/F$.`);
  C("c-cm-ham", 2, "mech-02", "Hamiltonian",
    r`A system has the Lagrangian $L = \tfrac12 \dot q^2 + q\,\dot q\,t - \tfrac12 q^2$. Which of the following is its Hamiltonian?`,
    [r`$\tfrac12 (p - qt)^2 + \tfrac12 q^2$`, r`$\tfrac12 p^2 + \tfrac12 q^2$`, r`$\tfrac12 (p + qt)^2 + \tfrac12 q^2$`, r`$\tfrac12 (p - qt)^2 - \tfrac12 q^2$`],
    r`$p = \partial L/\partial\dot q = \dot q + qt$, so $\dot q = p - qt$.<br>$H = p\dot q - L = \tfrac12\dot q^2 + \tfrac12 q^2$.<br>Hence $H = \tfrac12(p - qt)^2 + \tfrac12 q^2$.`);
  C("c-cm-log", 2, "mech-04", "Central forces",
    r`A particle of mass $m$ moves in the central potential $V(r) = V_0 \ln(r/r_0)$ with $V_0 \gt 0$. For small radial perturbations of a circular orbit, what is the ratio of the radial oscillation frequency to the orbital angular frequency?`,
    [r`$\sqrt2$`, r`$1$`, r`$\sqrt3$`, r`$2$`],
    r`The force is $F = -V_0/r$, so $F \propto r^{k}$ with $k = -1$.<br>For a power-law force, $\omega_r/\omega_\theta = \sqrt{3 + k}$.<br>So the ratio is $\sqrt2$.`);

  // ---------- 3 · Electromagnetic theory ----------
  C("c-em-corner", 3, "em-02", "Method of images",
    r`A point charge $q$ is placed at $(d, d, 0)$ near two semi-infinite grounded conducting planes occupying the half-planes $x = 0$ and $y = 0$ that meet at a right angle. What is the magnitude of the force on the charge? Take $k = 1/4\pi\varepsilon_0$.`,
    [r`$\dfrac{kq^2}{8d^2}\,(2\sqrt2 - 1)$`, r`$\dfrac{kq^2}{8d^2}\,(2\sqrt2 + 1)$`, r`$\dfrac{kq^2}{4d^2}\,\sqrt2$`, r`$\dfrac{kq^2}{8d^2}$`],
    r`Images: $-q$ at $(-d,d)$ and $(d,-d)$, and $+q$ at $(-d,-d)$.<br>The two negative images pull with $kq^2/4d^2$ each, resultant $\sqrt2\,kq^2/4d^2$ toward the corner.<br>The positive image pushes away from the corner with $kq^2/8d^2$.<br>Net: $\dfrac{kq^2}{8d^2}(2\sqrt2 - 1)$.`);
  C("c-em-disc", 3, "em-03", "Magnetostatics",
    r`A thin disc of radius $R$ carries a uniform surface charge density $\sigma$ and rotates about its axis with angular velocity $\omega$. What is the magnitude of the magnetic field at the centre of the disc?`,
    [r`$\dfrac{\mu_0\sigma\omega R}{2}$`, r`$\dfrac{\mu_0\sigma\omega R}{4}$`, r`$\mu_0\sigma\omega R$`, r`$\dfrac{\mu_0\sigma\omega R^2}{2}$`],
    r`A ring of radius $r$ and width $dr$ carries current $dI = \sigma\omega r\,dr$.<br>Its field at the centre is $dB = \mu_0\,dI/2r = \tfrac12\mu_0\sigma\omega\,dr$.<br>Integrating from $0$ to $R$ gives $\mu_0\sigma\omega R/2$.`);
  C("c-em-rotdip", 3, "em-08", "Radiation",
    r`An electric dipole of constant magnitude $p_0$ rotates in the $xy$-plane with angular frequency $\omega$. What is the total time-averaged radiated power?`,
    [r`$\dfrac{\mu_0 p_0^2\omega^4}{6\pi c}$`, r`$\dfrac{\mu_0 p_0^2\omega^4}{12\pi c}$`, r`$\dfrac{\mu_0 p_0^2\omega^4}{3\pi c}$`, r`$\dfrac{\mu_0 p_0^2\omega^4}{24\pi c}$`],
    r`A rotating dipole is the sum of two perpendicular oscillating dipoles of amplitude $p_0$, a quarter period out of phase.<br>Their cross term averages to zero.<br>Each radiates $\mu_0 p_0^2\omega^4/12\pi c$, so the total is $\mu_0 p_0^2\omega^4/6\pi c$.`);
  C("c-em-mult", 3, "em-02", "Multipole expansion",
    r`Point charges $+q$ are placed at $z = +a$ and $z = -a$, and a point charge $-2q$ is placed at the origin. What is the leading term of the potential at a distance $r \gg a$, at polar angle $\theta$? Take $k = 1/4\pi\varepsilon_0$.`,
    [r`$\dfrac{kqa^2}{r^3}(3\cos^2\theta - 1)$`, r`$\dfrac{kqa^2}{2r^3}(3\cos^2\theta - 1)$`, r`$\dfrac{2kqa\cos\theta}{r^2}$`, r`$\dfrac{2kqa^2}{r^3}(3\cos^2\theta - 1)$`],
    r`The two charges at $\pm a$ give $2kq\left[\dfrac1r + \dfrac{a^2 P_2(\cos\theta)}{r^3} + \dots\right]$.<br>The central charge cancels the $1/r$ term.<br>The result is $2kqa^2 P_2/r^3 = kqa^2(3\cos^2\theta - 1)/r^3$.`);
  C("c-em-cable", 3, "em-05", "Poynting vector",
    r`A long straight wire of radius $a$ and conductivity $\sigma$ carries a steady current $I$ uniformly over its cross-section. What is the flux of the Poynting vector <em>into</em> the surface of a length $L$ of the wire?`,
    [r`$\dfrac{I^2 L}{\sigma\pi a^2}$`, r`$\dfrac{I^2 L}{2\sigma\pi a^2}$`, r`Zero, because the current is steady`, r`$\dfrac{I^2 L}{\sigma 2\pi a}$`],
    r`At the surface $E = I/(\sigma\pi a^2)$ along the wire and $B = \mu_0 I/2\pi a$ around it.<br>$S = EB/\mu_0$ points radially inward.<br>Flux $= S\cdot 2\pi a L = I^2 L/(\sigma\pi a^2)$, which equals $I^2 R$.`);
  C("c-em-gauge", 3, "em-08", "Potentials and gauges",
    r`In a region free of charges and currents the potentials are $V = 0$ and $\mathbf A = A_0\sin(kz - \omega t)\,\hat x$. Which relation must hold for these potentials to satisfy Maxwell's equations, and what is the amplitude of $\mathbf B$?`,
    [r`$\omega = ck$ and $B_0 = kA_0$`, r`$\omega = ck$ and $B_0 = \omega A_0$`, r`$\omega = 2ck$ and $B_0 = kA_0$`, r`Any $\omega$ and $B_0 = kA_0$`],
    r`$\nabla\cdot\mathbf A = 0$, so the Lorenz gauge is satisfied with $V = 0$.<br>Then $\mathbf A$ obeys the wave equation, so $\omega = ck$.<br>$\mathbf B = \nabla\times\mathbf A = kA_0\cos(kz-\omega t)\,\hat y$.`);

  // ---------- 4 · Quantum mechanics ----------
  C("c-qm-expand", 4, "qm-02", "Sudden approximation",
    r`A particle is in the ground state of an infinite square well of width $L$, extending from $x = 0$ to $x = L$. The wall at $x = L$ is moved suddenly to $x = 2L$. What is the probability that the particle is then found in the ground state of the new well?`,
    [r`$\dfrac{32}{9\pi^2}$`, r`$\dfrac{8}{9\pi^2}$`, r`$\dfrac12$`, r`$\dfrac{64}{9\pi^2}$`],
    r`$c_1 = \displaystyle\int_0^L \sqrt{\tfrac2L}\sin\tfrac{\pi x}{L}\,\sqrt{\tfrac1L}\sin\tfrac{\pi x}{2L}\,dx = \dfrac{4\sqrt2}{3\pi}$.<br>$|c_1|^2 = 32/9\pi^2 \approx 0.36$.`);
  C("c-qm-tritium", 4, "qm-07", "Sudden approximation",
    r`A tritium atom in its ground state undergoes beta decay, so the nuclear charge changes suddenly from $Z = 1$ to $Z = 2$. What is the probability that the resulting $\text{He}^+$ ion is left in its $1s$ ground state?`,
    [r`$\dfrac{512}{729}$`, r`$\dfrac{64}{81}$`, r`$\dfrac{8}{27}$`, r`$\dfrac12$`],
    r`$\psi_Z = \sqrt{Z^3/\pi a^3}\,e^{-Zr/a}$.<br>$\langle\psi_2|\psi_1\rangle = \dfrac{\sqrt8}{\pi a^3}\,4\pi\displaystyle\int_0^\infty r^2 e^{-3r/a}\,dr = \dfrac{8\sqrt8}{27}$.<br>The probability is $512/729 \approx 0.70$.`);
  C("c-qm-gauss", 4, "qm-09", "Time-dependent perturbation",
    r`A one-dimensional harmonic oscillator of mass $m$ and frequency $\omega$ is in its ground state at $t = -\infty$. It is perturbed by $H'(t) = -F_0\,x\,e^{-t^2/\tau^2}$. To first order, what is the probability of finding it in the first excited state at $t = +\infty$?`,
    [r`$\dfrac{\pi F_0^2\tau^2}{2m\hbar\omega}\,e^{-\omega^2\tau^2/2}$`, r`$\dfrac{\pi F_0^2\tau^2}{2m\hbar\omega}\,e^{-\omega^2\tau^2/4}$`, r`$\dfrac{\pi F_0^2\tau^2}{m\hbar\omega}\,e^{-\omega^2\tau^2/2}$`, r`$\dfrac{F_0^2\tau^2}{2m\hbar\omega}\,e^{-\omega^2\tau^2}$`],
    r`$\langle1|x|0\rangle = \sqrt{\hbar/2m\omega}$.<br>$c_1 = \dfrac{iF_0}{\hbar}\sqrt{\dfrac{\hbar}{2m\omega}}\displaystyle\int e^{i\omega t - t^2/\tau^2}dt$, and the integral is $\sqrt\pi\,\tau\,e^{-\omega^2\tau^2/4}$.<br>Squaring gives the result.`);
  C("c-qm-2dosc", 4, "qm-08", "Degenerate perturbation",
    r`A two-dimensional isotropic harmonic oscillator of mass $m$ and frequency $\omega$ is perturbed by $H' = \lambda xy$. What are the first-order corrections to the energy of the first excited level?`,
    [r`$\pm\dfrac{\lambda\hbar}{2m\omega}$`, r`$\pm\dfrac{\lambda\hbar}{m\omega}$`, r`$0$ and $\dfrac{\lambda\hbar}{m\omega}$`, r`Both zero`],
    r`The degenerate states are $|10\rangle$ and $|01\rangle$.<br>$\langle10|xy|01\rangle = \langle1|x|0\rangle\langle0|y|1\rangle = \hbar/2m\omega$.<br>The diagonal elements vanish by parity.<br>The eigenvalues are $\pm\lambda\hbar/2m\omega$.`);
  C("c-qm-spins", 4, "qm-06", "Addition of angular momentum",
    r`Two spin-$\tfrac12$ particles interact through $H = \dfrac{J}{\hbar^2}\,\mathbf S_1\cdot\mathbf S_2$. At $t = 0$ the state is $|\!\uparrow\downarrow\rangle$. What is the earliest time at which the state is $|\!\downarrow\uparrow\rangle$ up to a phase?`,
    [r`$\pi\hbar/J$`, r`$\pi\hbar/2J$`, r`$2\pi\hbar/J$`, r`It never occurs`],
    r`$|\!\uparrow\downarrow\rangle = (|1,0\rangle + |0,0\rangle)/\sqrt2$.<br>$E_{\text{triplet}} = J/4$ and $E_{\text{singlet}} = -3J/4$, so the splitting is $J$.<br>The state becomes $|\!\downarrow\uparrow\rangle$ when the relative phase is $\pi$: $Jt/\hbar = \pi$.`);
  C("c-qm-born", 4, "qm-10", "Born approximation",
    r`A particle of mass $m$ scatters from the delta-shell potential $V(r) = V_0\,a\,\delta(r - a)$. In the first Born approximation, what is the total cross-section in the low-energy limit $ka \ll 1$?`,
    [r`$\dfrac{16\pi m^2 V_0^2 a^6}{\hbar^4}$`, r`$\dfrac{4\pi m^2 V_0^2 a^6}{\hbar^4}$`, r`$\dfrac{8\pi m^2 V_0^2 a^6}{\hbar^4}$`, r`$\dfrac{64\pi m^2 V_0^2 a^6}{\hbar^4}$`],
    r`At low energy $f = -\dfrac{m}{2\pi\hbar^2}\displaystyle\int V\,d^3r = -\dfrac{2mV_0a^3}{\hbar^2}$.<br>The scattering is isotropic, so $\sigma = 4\pi|f|^2 = 16\pi m^2V_0^2a^6/\hbar^4$.`);
  C("c-qm-unc", 4, "qm-03", "Operators",
    r`For a spin-$\tfrac12$ particle in the state $\chi = \dfrac{1}{\sqrt5}\begin{pmatrix}2 \\ i\end{pmatrix}$ in the $S_z$ basis, what is $\langle S_y\rangle$?`,
    [r`$\dfrac{2\hbar}{5}$`, r`$-\dfrac{2\hbar}{5}$`, r`$\dfrac{3\hbar}{10}$`, r`$0$`],
    r`$\langle S_y\rangle = \tfrac\hbar2\,\chi^\dagger\sigma_y\chi$.<br>$\sigma_y\chi = \dfrac{1}{\sqrt5}\begin{pmatrix} -i\cdot i \\ i\cdot 2\end{pmatrix} = \dfrac{1}{\sqrt5}\begin{pmatrix}1 \\ 2i\end{pmatrix}$.<br>$\chi^\dagger\sigma_y\chi = \tfrac15\left(2\cdot1 + (-i)(2i)\right) = \tfrac45$.<br>So $\langle S_y\rangle = 2\hbar/5$.`);

  // ---------- 5 · Thermodynamics and statistical physics ----------
  C("c-th-2d", 5, "th-06", "Fermi gas",
    r`A gas of non-interacting spin-$\tfrac12$ fermions is confined to two dimensions and has Fermi energy $\varepsilon_F$ at $T = 0$. At temperature $T$ with fixed particle number, what is the chemical potential $\mu(T)$?`,
    [r`$k_BT\ln\left(e^{\varepsilon_F/k_BT} - 1\right)$`, r`$k_BT\ln\left(e^{\varepsilon_F/k_BT} + 1\right)$`, r`$\varepsilon_F$ at every temperature`, r`$\varepsilon_F - k_BT\ln 2$`],
    r`The density of states $g$ is constant in two dimensions, so $N = g\,\varepsilon_F$.<br>Also $N = g\displaystyle\int_0^\infty \dfrac{d\varepsilon}{e^{(\varepsilon - \mu)/k_BT} + 1} = g\,k_BT\ln\left(1 + e^{\mu/k_BT}\right)$.<br>Solving gives $\mu = k_BT\ln(e^{\varepsilon_F/k_BT} - 1)$.`);
  C("c-th-landau", 5, "th-07", "Landau theory",
    r`Near a continuous transition the free energy is $F(m, T) = F_0(T) + a(T - T_c)m^2 + b\,m^4$, with constants $a, b \gt 0$. What is the discontinuity in the heat capacity $C(T_c^-) - C(T_c^+)$?`,
    [r`$\dfrac{a^2T_c}{2b}$`, r`$\dfrac{a^2T_c}{4b}$`, r`$\dfrac{a^2T_c}{b}$`, r`Zero`],
    r`Below $T_c$, $m^2 = a(T_c - T)/2b$.<br>Then $F - F_0 = -a^2(T_c - T)^2/4b$.<br>$C = -T\,\partial^2F/\partial T^2$ gives an extra $a^2T/2b$ below $T_c$.`);
  C("c-th-eff", 5, "th-08", "Kinetic theory",
    r`A vessel of volume $V$ holds an ideal gas at temperature $T$. The gas leaks into vacuum through a small hole of area $A$, with $T$ held constant. The mean molecular speed is $\bar v$. How does the number of molecules depend on time?`,
    [r`$N_0\exp\left(-\dfrac{A\bar v}{4V}t\right)$`, r`$N_0\exp\left(-\dfrac{A\bar v}{V}t\right)$`, r`$N_0\exp\left(-\dfrac{A\bar v}{2V}t\right)$`, r`$N_0\left(1 - \dfrac{A\bar v}{4V}t\right)$`],
    r`The rate of molecules striking unit area is $n\bar v/4$.<br>So $dN/dt = -(N/V)\,\bar v A/4$.<br>Integrating gives the exponential with rate $A\bar v/4V$.`);
  C("c-th-disp", 5, "th-06", "Quantum gases",
    r`Non-interacting bosons with dispersion $\varepsilon = \alpha k^{s}$ (with $\alpha, s \gt 0$) move in $d$ spatial dimensions with conserved particle number. For which condition does Bose–Einstein condensation occur at a non-zero temperature?`,
    [r`$d \gt s$`, r`$d \gt 2s$`, r`$d \ge 2$ for every $s$`, r`$s \gt d$`],
    r`The density of states is $D(\varepsilon) \propto \varepsilon^{d/s - 1}$.<br>The excited-state number at $\mu = 0$ is $\int D(\varepsilon)\,d\varepsilon/(e^{\beta\varepsilon} - 1)$.<br>Near $\varepsilon = 0$ the integrand behaves as $\varepsilon^{d/s - 2}$.<br>It is finite only if $d/s \gt 1$.`);
  C("c-th-pwr", 5, "th-04", "Canonical ensemble",
    r`A classical particle in three dimensions has kinetic energy $p^2/2m$ and potential energy $V(r) = \lambda r^4$, with $\lambda \gt 0$. What is its mean total energy at temperature $T$?`,
    [r`$\dfrac94 k_BT$`, r`$3k_BT$`, r`$\dfrac74 k_BT$`, r`$2k_BT$`],
    r`The kinetic part contributes $\tfrac32 k_BT$.<br>The configurational integral $\int e^{-\beta\lambda r^4}r^2\,dr \propto \beta^{-3/4}$.<br>So $\langle V\rangle = \tfrac34 k_BT$.<br>The total is $\tfrac94 k_BT$.`);
  C("c-th-adiab", 5, "th-02", "Thermodynamics",
    r`The internal energy of blackbody radiation in a volume $V$ is $U = aVT^4$ and its pressure is $P = U/3V$. During a reversible adiabatic expansion from $V$ to $8V$, by what factor does the pressure change?`,
    [r`$\dfrac1{16}$`, r`$\dfrac18$`, r`$\dfrac12$`, r`$\dfrac1{32}$`],
    r`The entropy is $S \propto VT^3$, so $T \propto V^{-1/3}$.<br>$P \propto T^4 \propto V^{-4/3}$.<br>$8^{-4/3} = 1/16$.`);

  // ---------- 6 · Electronics and experimental methods ----------
  C("c-el-wmean", 6, "elec-05", "Error analysis",
    r`Two independent measurements of a length give $(20.0 \pm 0.3)\ \text{mm}$ and $(20.5 \pm 0.4)\ \text{mm}$. What is the weighted mean with its uncertainty?`,
    [r`$(20.18 \pm 0.24)\ \text{mm}$`, r`$(20.25 \pm 0.35)\ \text{mm}$`, r`$(20.18 \pm 0.35)\ \text{mm}$`, r`$(20.25 \pm 0.25)\ \text{mm}$`],
    r`Weights are $1/0.09 = 11.11$ and $1/0.16 = 6.25$.<br>Mean $= (11.11\times20.0 + 6.25\times20.5)/17.36 = 20.18$.<br>Uncertainty $= 1/\sqrt{17.36} = 0.24$.`);
  C("c-el-kmap", 6, "elec-03", "Boolean algebra",
    r`A Boolean function of four variables is $F(A,B,C,D) = \sum m(0, 2, 5, 7, 8, 10, 13, 15)$, with $A$ as the most significant bit. What is its simplest form?`,
    [r`$BD + \bar B\bar D$`, r`$B\bar D + \bar BD$`, r`$AC + \bar A\bar C$`, r`$BD + \bar A\bar C$`],
    r`Minterms $0, 2, 8, 10$ have $B = 0$ and $D = 0$.<br>Minterms $5, 7, 13, 15$ have $B = 1$ and $D = 1$.<br>So $F = BD + \bar B\bar D$.`);
  C("c-el-integ", 6, "elec-02", "Op-amp circuits",
    r`An ideal op-amp integrator has input resistance $R = 10\ \text{k}\Omega$ and feedback capacitance $C = 0.1\ \mu\text{F}$. A square wave of amplitude $\pm 2\ \text{V}$ and frequency $500\ \text{Hz}$ with zero mean is applied. What is the peak-to-peak value of the steady triangular output?`,
    [r`$2\ \text{V}$`, r`$4\ \text{V}$`, r`$1\ \text{V}$`, r`$0.5\ \text{V}$`],
    r`$RC = 10^{4}\times10^{-7} = 10^{-3}\ \text{s}$.<br>Each half period lasts $1\ \text{ms}$.<br>The change in output over a half period is $(2\ \text{V}\times 1\ \text{ms})/RC = 2\ \text{V}$.`);
  C("c-el-count", 6, "elec-05", "Counting statistics",
    r`A source plus background gives $1600$ counts in $100\ \text{s}$. The background alone gives $400$ counts in $100\ \text{s}$. What is the net source count rate with its statistical uncertainty?`,
    [r`$(12.0 \pm 0.45)\ \text{s}^{-1}$`, r`$(12.0 \pm 0.35)\ \text{s}^{-1}$`, r`$(12.0 \pm 0.60)\ \text{s}^{-1}$`, r`$(12.0 \pm 0.20)\ \text{s}^{-1}$`],
    r`Net rate $= 16.0 - 4.0 = 12.0\ \text{s}^{-1}$.<br>$\sigma = \sqrt{1600/100^2 + 400/100^2} = \sqrt{0.20} = 0.45\ \text{s}^{-1}$.`);

  // ---------- 7 · Atomic and molecular ----------
  C("c-am-hfs", 7, "amo-01", "Hyperfine structure",
    r`An atomic level with $J = \tfrac32$ in an atom with nuclear spin $I = \tfrac32$ has hyperfine interaction $A\,\mathbf I\cdot\mathbf J/\hbar^2$. What is the energy separation between the levels $F = 3$ and $F = 2$?`,
    [r`$3A$`, r`$2A$`, r`$A$`, r`$6A$`],
    r`$E_F = \tfrac A2\,[F(F+1) - I(I+1) - J(J+1)]$.<br>The interval rule gives $E_F - E_{F-1} = AF$.<br>For $F = 3$ this is $3A$.`);
  C("c-am-zee", 7, "amo-02", "Zeeman effect",
    r`In a weak magnetic field, into how many distinct spectral components does the transition $^2D_{3/2} \to {}^2P_{1/2}$ split?`,
    [r`$6$`, r`$4$`, r`$3$`, r`$8$`],
    r`The upper level has $m_J = \pm\tfrac32, \pm\tfrac12$ and the lower level has $m_J = \pm\tfrac12$.<br>$\Delta m_J = 0, \pm1$ allows $3$ upper states for each lower state, so $6$ transitions.<br>The two $g_J$ factors ($4/5$ and $2/3$) differ, so all six are distinct.`);
  C("c-am-raman", 7, "amo-05", "Vibrational and Raman spectra",
    r`A molecule $AB_2$ shows two bands that are infrared active but not Raman active, and one line that is Raman active (strongly polarised) but not infrared active. What is its structure?`,
    [r`Linear and symmetric, $B$–$A$–$B$`, r`Bent, $B$–$A$–$B$`, r`Linear and unsymmetric, $A$–$B$–$B$`, r`An equilateral triangle`],
    r`Mutual exclusion between infrared and Raman activity shows a centre of inversion.<br>A triatomic with a centre of inversion is linear $B$–$A$–$B$.<br>Its symmetric stretch is Raman active only; the bend and asymmetric stretch are infrared active only.`);

  // ---------- 8 · Condensed matter ----------
  C("c-cm-diam", 8, "cmp-02", "Structure factor",
    r`A powder of a crystal with the diamond structure is studied by X-ray diffraction. Which of the following reflections is absent?`,
    [r`$(200)$`, r`$(111)$`, r`$(220)$`, r`$(400)$`],
    r`The fcc factor needs $h, k, l$ all odd or all even.<br>The two-atom basis gives $1 + e^{i\pi(h+k+l)/2}$.<br>This vanishes when $h + k + l = 4n + 2$, as for $(200)$.`);
  C("c-cm-tb", 8, "cmp-05", "Tight binding",
    r`A one-dimensional tight-binding band is $E(k) = -2t_1\cos ka - 2t_2\cos 2ka$, with $t_1 \gt 4t_2 \gt 0$. What is the effective mass at $k = 0$?`,
    [r`$\dfrac{\hbar^2}{2a^2(t_1 + 4t_2)}$`, r`$\dfrac{\hbar^2}{2a^2(t_1 + 2t_2)}$`, r`$\dfrac{\hbar^2}{2a^2 t_1}$`, r`$\dfrac{\hbar^2}{2a^2(t_1 - 4t_2)}$`],
    r`$E''(k) = 2t_1a^2\cos ka + 8t_2a^2\cos 2ka$.<br>At $k = 0$, $E'' = 2a^2(t_1 + 4t_2)$.<br>$m^* = \hbar^2/E''$.`);
  C("c-cm-hall", 8, "cmp-06", "Hall effect",
    r`In a semiconductor the electron mobility is $b$ times the hole mobility. For what ratio $p/n$ of hole to electron concentration does the Hall coefficient vanish?`,
    [r`$b^2$`, r`$b$`, r`$1/b^2$`, r`$1$`],
    r`$R_H = \dfrac{p\mu_h^2 - n\mu_e^2}{e(p\mu_h + n\mu_e)^2}$.<br>It vanishes when $p\mu_h^2 = n\mu_e^2$.<br>So $p/n = b^2$.`);
  C("c-cm-dos", 8, "cmp-04", "Free electrons",
    r`Electrons in a two-dimensional material have the dispersion $E = \hbar v|k|$. Including a spin degeneracy of $2$, how does the Fermi energy depend on the areal density $n$ at $T = 0$?`,
    [r`$\hbar v\sqrt{2\pi n}$`, r`$\hbar v\sqrt{4\pi n}$`, r`$\hbar v\,\pi n$`, r`$\hbar v\sqrt{\pi n}$`],
    r`$n = 2\times\dfrac{\pi k_F^2}{(2\pi)^2} = \dfrac{k_F^2}{2\pi}$.<br>So $k_F = \sqrt{2\pi n}$ and $E_F = \hbar vk_F$.`);
  C("c-cm-magnon", 8, "cmp-07", "Magnetism",
    r`At low temperature the spin-wave dispersion of a three-dimensional isotropic ferromagnet is $\omega \propto k^2$. How does the deviation of the magnetisation from its saturation value depend on temperature?`,
    [r`$T^{3/2}$`, r`$T^2$`, r`$T^3$`, r`$T^{1/2}$`],
    r`The number of magnons is $\int \dfrac{4\pi k^2\,dk}{e^{\hbar\omega/k_BT} - 1}$.<br>With $\omega \propto k^2$, substituting $k \propto \sqrt T\,x$ gives $T^{3/2}$ (Bloch's law).`);

  // ---------- 9 · Nuclear and particle ----------
  C("c-np-iso", 9, "np-07", "Isospin",
    r`At the $\Delta(1232)$ resonance, assume pure isospin $I = \tfrac32$. What is the ratio $\sigma(\pi^+p \to \pi^+p) : \sigma(\pi^-p \to \pi^0 n) : \sigma(\pi^-p \to \pi^-p)$?`,
    [r`$9 : 2 : 1$`, r`$9 : 1 : 2$`, r`$3 : 2 : 1$`, r`$1 : 1 : 1$`],
    r`$\pi^+p$ is pure $I = 3/2$ with amplitude $1$.<br>$\langle\tfrac32|\pi^-p\rangle = \sqrt{1/3}$ and $\langle\tfrac32|\pi^0n\rangle = \sqrt{2/3}$.<br>The amplitudes are $1$, $\sqrt2/3$ and $1/3$, so the cross-sections are in the ratio $9 : 2 : 1$.`);
  C("c-np-cpar", 9, "np-07", "Conservation laws",
    r`Which of the following decays is forbidden by charge-conjugation invariance of the electromagnetic interaction?`,
    [r`$\pi^0 \to 3\gamma$`, r`$\pi^0 \to 2\gamma$`, r`$\pi^0 \to \gamma e^+e^-$`, r`$\eta \to 2\gamma$`],
    r`A photon has $C = -1$, so $n$ photons have $C = (-1)^n$.<br>The $\pi^0$ has $C = +1$.<br>So it cannot decay to three photons.`);
  C("c-np-mirror", 9, "np-01", "Nuclear radius",
    r`The Coulomb energy of a uniformly charged nucleus is $\tfrac35\,Z(Z-1)e^2/4\pi\varepsilon_0R$. The mirror nuclei $^{27}_{14}\text{Si}$ and $^{27}_{13}\text{Al}$ differ in binding energy only through this term. Taking $e^2/4\pi\varepsilon_0 = 1.44\ \text{MeV fm}$ and $R = 3.6\ \text{fm}$, what is the Coulomb energy difference?`,
    [r`$6.24\ \text{MeV}$`, r`$3.12\ \text{MeV}$`, r`$10.4\ \text{MeV}$`, r`$5.76\ \text{MeV}$`],
    r`$Z(Z-1)$ is $14\times13 = 182$ for Si and $13\times12 = 156$ for Al.<br>The difference is $26$.<br>$\Delta E = 0.6\times26\times1.44/3.6 = 6.24\ \text{MeV}$.`);
  C("c-np-shell", 9, "np-03", "Shell model",
    r`According to the single-particle shell model, what are the ground-state spin and parity of $^{39}_{19}\text{K}$?`,
    [r`$\tfrac32^+$`, r`$\tfrac72^-$`, r`$\tfrac12^+$`, r`$\tfrac52^+$`],
    r`$N = 20$ is closed.<br>$Z = 19$ is one proton hole in the $1d_{3/2}$ orbit.<br>So $J^P = \tfrac32^+$.`);
})();
