# Module 0: Higher Secondary Foundations (map)

Why this module exists: CSIR assumes Class 11–12 physics without teaching it. Rolling down inclines, moment of inertia, RC decay and LCR resonance all turn up inside Part A, B and C questions. This module rebuilds that base before (and alongside) the MSc modules.

Conventions: $g = 10\ \text{m/s}^2$; the 3-4-5 angles ($\sin37° = 0.6$, $\cos37° = 0.8$) keep the arithmetic clean on paper.

## Lessons (hub ids `hs-01` … `hs-08`, folder `study-hub/higher-secondary/`)
| # | Lesson | Builds on | PYQs seen (see `question-bank/higher-secondary.md`) |
|---|---|---|---|
| 01 | Friction & inclined planes: free-body diagrams, static vs kinetic friction, angled pulls, smooth and rough inclines, angle of repose, pulleys, stacked blocks, energy with friction | — | None asked directly; three CSIR-style practice questions written for the lesson |
| 02 | Torque, moments & equilibrium: $\tau = rF\sin\theta$, levers, beams on supports, ladders against walls, centre of mass | 01 | 1 solved (2012 A12, a bar with two bobs on a fulcrum: D). The lesson also covers the net acceleration of connected systems and heavy pulleys |
| 03 | Moment of inertia: rods, rings, discs, spheres; parallel and perpendicular axis theorems; radius of gyration | 02, Math 04 (integrals) | ~2 |
| 04 | Rigid-body rotation & rolling: $\tau = I\alpha$, rotational KE, angular momentum, rolling without slipping, the incline race | 01–03 | 2 (June 2013 cylinder vs sphere; Dec 2013 B29 ring from height $h$) |
| 05 | Capacitance: parallel plates, dielectrics, series/parallel, stored energy, charge sharing | — | ~1 (Dec 2013 two-wire line is Module 3 level) |
| 06 | Inductance, RC & RL circuits: self/mutual inductance, energy in $L$, charging and decay, time constants | 05, Math 05 (ODEs) | 1 (June 2013 cable insulation from RC decay) |
| 07 | AC: phasors, reactance $X_L = \omega L$, $X_C = 1/\omega C$, impedance, LCR resonance, $Q$, bandwidth, power factor | 06, Math 08 (complex numbers) | ~2 (also Module 6 electronics) |
| 08 | LC oscillations & damped LCR: energy sloshing, $\omega_0 = 1/\sqrt{LC}$, the spring–circuit analogy, damping regimes | 06–07, Mech (oscillations) | ~1 |

## JEE problem suite
`study-hub/higher-secondary/jee-suite.html` (hub id `hs-jee`): Main- and Advanced-level sets for each lesson, written for the hub (not past papers). Real past papers: the official JEE Advanced archive at jeeadv.ac.in has papers 2007–2026 (no answer keys there); to be added once downloaded.

## Dependency picture
```
01 Friction & inclines ──► 02 Torque & equilibrium ──► 03 Moment of inertia ──► 04 Rotation & rolling
05 Capacitance ──► 06 RC & RL ──► 07 AC & LCR resonance ──► 08 LC oscillations
```
The two chains are independent: alternate between them if you like.

## Connections to point out
- Free-body diagrams (01) → constraint forces vanish in the Lagrangian (2.01).
- Moment of inertia (03) → the inertia tensor and principal axes (Taylor ch. 10; Math 01–02 eigenvalues).
- Rolling (04) → rolling constraints in Lagrangian mechanics.
- RC decay (06) → first-order ODEs (Math 05); exponential decay in nuclear physics (Module 9).
- LCR resonance (07–08) → driven damped oscillator (Taylor §5.5–5.6); $Q$ factor in spectroscopy line widths.
- LC circuit ↔ mass on a spring: $L \leftrightarrow m$, $1/C \leftrightarrow k$, $q \leftrightarrow x$.

## Reading
NCERT Physics, Class 11 Part 1 and Class 12 Part 1 (free from ncert.nic.in, listed on the Library page). Taylor covers the mechanics side at university level (Example 1.1 for inclines; ch. 10 for rigid bodies).
