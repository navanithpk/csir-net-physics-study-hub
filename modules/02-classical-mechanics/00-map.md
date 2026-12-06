# Module 2: Classical Mechanics — map

## Lessons (hub ids `mech-01` … `mech-07`, folder `study-hub/classical-mechanics/`)
| # | Lesson | Builds on | PYQs seen (2011–Dec 2014) |
|---|---|---|---|
| 01 | Lagrangian mechanics: DoF, constraints, Euler–Lagrange, cyclic coordinates, energy function, charged particle | Math 03 (vector calculus), Math 05 (ODEs) | ~6 (June 2013 B44, Dec 2014 B29, 2011 C43, June 2013 C62, …) |
| 02 | Hamiltonian mechanics & phase space | 01 | ~6 (2011 B27, 2012 B28, 2012 L→H, Dec 2012 C52, Dec 2013 B28, June 2014 L→H) |
| 03 | Poisson brackets & canonical transformations | 02 | ~4 (2012 C50, Dec 2013 B27, June 2014 Q66, …) |
| 04 | Central forces, Kepler orbits & scattering | 01, Math 05 | ~4 (June 2013 B43, Dec 2012 C50, …) |
| 05 | Small oscillations & normal modes | 01, Math 01–02 (eigenvalues) | ~3 (2012 C60, Dec 2013 ring + springs, …) |
| 06 | Rigid bodies & rotating frames | 01, Math 02 (diagonalisation) | ~3 (2011 C48, June 2013 B45 rolling, …) |
| 07 | Special relativity | Math 10 (tensors) is useful but not required | ~3 (June 2013 muon, …) |

## Dependency picture
```
01 Lagrangian ──► 02 Hamiltonian ──► 03 Poisson brackets / canonical
      │
      ├──► 04 Central forces
      ├──► 05 Small oscillations  (needs eigenvalues, Math 01–02)
      └──► 06 Rigid bodies        (needs diagonalisation, Math 02)
07 Special relativity: stands alone; links to EM (relativistic EM) later
```

## Study order
01 → 02 → 03 → 04 → 05 → 06 → 07. Lessons 04–06 can be swapped if one feels fresher.

## Connections to point out
- Hamiltonian → QM: Poisson bracket {q, p} = 1 becomes [x̂, p̂] = iħ.
- Small oscillations = eigenvalue problem (Math 01–02) = coupled LC circuits = phonons (Module 8).
- Charged-particle Lagrangian → gauge invariance → EM (Module 3) and the QM minimal coupling p → p − qA.
- Central force & effective potential → hydrogen atom radial equation (Module 4).
