# Module 4: Quantum Mechanics (map)

## Lessons (hub ids `qm-01` … `qm-10`, folder `study-hub/quantum-mechanics/`)
| # | Lesson | Builds on | PYQs seen (2011–Dec 2014, see `question-bank/quantum-mechanics.md`) |
|---|---|---|---|
| 01 | The wave function: Born's rule, normalisation, Schrödinger equation, current, ⟨x⟩, ⟨p⟩, uncertainty, measurement | Math 04 (integrals) | 2 (2011 B35, Dec 2012 B36) |
| 02 | Stationary states & the infinite well (1-D, 2-D, 3-D boxes, time evolution) | 01, Math 05 (ODEs) | 4 solved (2012 B36, Dec 2012 B41, Dec 2013 C54, June 2014 C53) + ~3 more |
| 03 | Harmonic oscillator: ladder operators, states, expectation values | 01–02 | 8 solved (Dec 2012 B35, C59; June 2013 B37 ⚠️ book slip, B40; Dec 2013 B35; June 2014 B32; Dec 2014 B37, C59) |
| 04 | Free particle, delta potential, finite well, steps, barriers, tunnelling | 01–02 | 3 solved (2012 C55; June 2014 C72; Dec 2014 C65) |
| 05 | Operators, commutators, Dirac notation, matrix mechanics | Math 01–02 (eigenvalues) | 7 solved (2012 B38, C56; Dec 2012 B37; Dec 2013 C53; June 2014 C63; Dec 2014 B35, B36) |
| 06 | Angular momentum & spin (L², Lz, ladders, Pauli matrices, addition, L·S) | 05 | 9 solved (2012 B35, B37, C68; June 2013 B39; Dec 2013 B34, B36, C55, C56; Dec 2014 B34) |
| 07 | Hydrogen atom & 3-D problems | 06, Math 06 (special functions) | ~4 |
| 08 | Time-independent perturbation theory & the variational method | 02–03, 05 | ~5 |
| 09 | Time-dependent perturbation theory & WKB | 08 | ~1–2 |
| 10 | Scattering (Born, partial waves) & identical particles | 01, 06 | ~4 |

## Dependency picture
```
01 Wave function ──► 02 Stationary states ──► 03 Oscillator
        │                    │                    │
        │                    └──► 04 Barriers      │
        └──► 05 Formalism (Dirac) ──► 06 Angular momentum & spin ──► 07 Hydrogen
                     │                                                  │
                     └──► 08 Perturbation / variational ◄───────────────┘
                                   └──► 09 Time-dependent, WKB
06 + 01 ──► 10 Scattering & identical particles
```

## Study order
01 → 10 in order. Angular momentum and spin (06) is the most-asked topic, so don't rush it.

## Connections to point out
- Poisson bracket {x, p} = 1 (lesson 2.03) → [x̂, p̂] = iħ.
- Effective potential (lesson 2.04) → the hydrogen radial equation (07).
- Fourier transforms (Math 07) → position ↔ momentum wave functions; uncertainty.
- Hermitian matrices (Math 01–02) → observables, real eigenvalues (05).
- Free-electron gas and Bloch states (8.04–8.05) → particle in a box (02), periodic potentials.
- Rutherford scattering (2.04) → Born-approximation scattering (10).

## Reading
Griffiths, *Introduction to QM*. Your copy is chapters 1–3 only, which covers lessons 01–05. Lesson 06 borrows the angular momentum pages of Krane (§2.5–2.6) and Banwell (§5.2, §5.4). For 06–10 you'll need Zettili or another copy of Griffiths; the Library page lists them.
