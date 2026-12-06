// The lesson list. Sidebars, the home page and the Gym all read from here.
// To add a lesson: add an entry and set ready: true once its page exists.
window.LESSONS = [
  { id: "math-01", module: 1, n: "01", title: "Matrices & eigenvalues", file: "math-methods/01-matrices-eigenvalues.html", ready: true },
  { id: "math-02", module: 1, n: "02", title: "Special matrices & diagonalisation", file: "math-methods/02-special-matrices.html", ready: true },
  { id: "math-03", module: 1, n: "03", title: "Vector calculus", file: "math-methods/03-vector-calculus.html", ready: true },
  { id: "math-04", module: 1, n: "04", title: "Calculus refresh", file: "math-methods/04-calculus-refresh.html", ready: true },
  { id: "math-05", module: 1, n: "05", title: "Ordinary differential equations", file: "math-methods/05-odes.html", ready: true },
  { id: "math-06", module: 1, n: "06", title: "Special functions", file: "math-methods/06-special-functions.html", ready: true },
  { id: "math-07", module: 1, n: "07", title: "Fourier & Laplace transforms", file: "math-methods/07-fourier-laplace.html", ready: true },
  { id: "math-08", module: 1, n: "08", title: "Complex analysis", file: "math-methods/08-complex-analysis.html", ready: true },
  { id: "math-09", module: 1, n: "09", title: "PDEs & Green's functions", file: "math-methods/09-pdes-greens.html", ready: true },
  { id: "math-10", module: 1, n: "10", title: "Tensors & group theory", file: "math-methods/10-tensors-groups.html" },
  { id: "math-11", module: 1, n: "11", title: "Probability & statistics", file: "math-methods/11-probability.html" },
  { id: "math-12", module: 1, n: "12", title: "Numerical methods", file: "math-methods/12-numerical-methods.html" },
  { id: "mech-01", module: 2, n: "01", title: "Lagrangian mechanics", file: "classical-mechanics/01-lagrangian.html", ready: true },
  { id: "mech-02", module: 2, n: "02", title: "Hamiltonian mechanics & phase space", file: "classical-mechanics/02-hamiltonian.html", ready: true },
  { id: "mech-03", module: 2, n: "03", title: "Poisson brackets & canonical transformations", file: "classical-mechanics/03-poisson-canonical.html", ready: true },
  { id: "mech-04", module: 2, n: "04", title: "Central forces, orbits & scattering", file: "classical-mechanics/04-central-forces.html" },
  { id: "mech-05", module: 2, n: "05", title: "Small oscillations & normal modes", file: "classical-mechanics/05-small-oscillations.html" },
  { id: "mech-06", module: 2, n: "06", title: "Rigid bodies & rotating frames", file: "classical-mechanics/06-rigid-bodies.html" },
  { id: "mech-07", module: 2, n: "07", title: "Special relativity", file: "classical-mechanics/07-special-relativity.html" },
];
window.MODULES = ["", "Mathematical Methods", "Classical Mechanics", "Electromagnetic Theory", "Quantum Mechanics", "Thermo & Stat Physics", "Electronics & Experimental", "Atomic & Molecular", "Condensed Matter", "Nuclear & Particle"];
