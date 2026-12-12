# Physics hub audit, CSIR-NET style (12 December 2026)

## The main finding

**Only 35 of the 86 lessons marked "ready" are real lessons. The other 51 are one to seven step summaries.**

A summary has the formulas, but no diagnostic, little or no worked practice, almost no "Remember" cards and, usually, no exam lens.
The summaries are correct enough to revise from. They are not enough to relearn from.

| Module | Full lessons | Summaries only |
|---|---|---|
| 0 Higher Secondary | 0.01, 0.02, JEE set | 0.03–0.08 |
| 1 Mathematical Methods | 1.01–1.09 | 1.10 tensors and groups, 1.11 probability, 1.12 numerical methods |
| 2 Classical Mechanics | 2.01–2.04 | 2.05 small oscillations, 2.06 rigid bodies, 2.07 relativity |
| 3 Electromagnetic Theory | 3.01 | 3.02–3.09 |
| 4 Quantum Mechanics | 4.01–4.06 | 4.07–4.10 |
| 5 Thermo and Stat Physics | 5.01, 5.02 | 5.03–5.08 |
| 6 Electronics and Experimental | none | 6.01–6.06 |
| 7 Atomic and Molecular | none | 7.01–7.06 |
| 8 Condensed Matter | 8.01–8.08 | none |
| 9 Nuclear and Particle | 9.01, 9.02 | 9.03–9.08 |
| Part A Aptitude | none | all three |

Suggested order for rewriting them, by CSIR weight: 3.02–3.05, 4.07–4.10, 5.03–5.06, then 6, 7, 2.05–2.07.

## Syllabus topics with no coverage found by keyword search

- NMR and ESR.
- Transducers and sensors (temperature, pressure, position).
- Impedance matching.
- Radiation from moving charges (Liénard–Wiechert potentials).
- Introductory relativistic quantum mechanics (Klein–Gordon and Dirac equations).

## What was checked, and how

| Item | Read by eye in this audit | Automated check |
|---|---|---|
| 51 summary lessons | yes | LaTeX, numeric equalities |
| 35 full lessons | **no** | LaTeX, numeric equalities (1398 across lessons, cards and old mock) |
| Older mock bank | Parts B and C read, Part A spot-read | structure |
| Cards added after Module 8 | yes | 617 cards: unique ids, LaTeX |
| Gym | 61 newly added generators read | 211 generators, repeated random runs |
| Textbook page references added after Module 8 | page starts compared with the PDFs and contents files | — |

The full lessons were not re-proofread line by line.
The library page references were checked for chapter and section starts, not for every page of content.

## Errors found and fixed

| Where | Problem | Fix |
|---|---|---|
| Lesson 4.07 | Radial probability written as $4\pi r^2\lvert R\rvert^2$ | $r^2\lvert R\rvert^2$ |
| Lesson 9.07 | Weak-decay lifetimes said to start at $10^{-10}$ s | about $10^{-13}$ s |
| Lesson 9.05 and card | $\beta^+$ threshold did not say atomic masses | stated |
| Lesson 3.02 | Quadrupole tensor never defined | defined |
| Lessons 3.02, 4.08, 4.10 | Two "Step 5" headings; inexact textbook page citations | corrected |
| Gym: Zener regulator | Could give a negative Zener current | only breakdown cases |
| Gym: Venn problem | Could give a negative number of students | fixed ranges |
| Gym: neutrino decay | Could give equal masses and zero energy | allowed pairs only |
| Gym: three others | Broken grammar, undefined symbol, long decimal | fixed |
| Library: Griffiths EM | 14 page ranges belonged to an older edition | 5th edition pages |
| Library: Boas, lesson 1.12 | Pointed to a numerical-methods section that does not exist | removed |
| Library: six other books | Wrong or mislabelled ranges | corrected |
| Old mock exam | The correct option was (A) in most Part C questions | options now shuffled |
| Old mock exam | No attempt limits, no palette, attempts not saved, short paper | rebuilt |
| Old mock bank | Missing backslash in one solution; one option rounded wrongly | fixed |

## The new mock test (`study-hub/mock.html`)

- Full paper: 75 questions, 180 minutes, attempt 15, 20 and 20, maximum 200 marks.
- Marking: +2 / −0.5, +3.5 / −0.875, +5 / −1.25. Confirm these against the current CSIR information bulletin.
- Also: half paper, one sprint per Part, and unit tests.
- Attempts, history and your mistake types are saved in the progress file.
- Bank: 137 written questions and 33 generators that draw new numbers each time.
- `node tools/check_mock.js` rechecks the bank. All 33 generator answers are recomputed by a separate numerical method.
- The numerical hand-written Part C answers were recomputed separately once. Conceptual ones rest on review only.

### Honest limits

- All questions are original, in CSIR style. **No previous-year question text is included.**
- Part C is mostly two to four step problems. I would call it medium CSIR level, **not** consistently above it.
- There are about 46 written and 27 generated Part C items. After roughly two full papers you will meet repeats.
- Unit tests for some units are short (units 6, 7 and 8 have only 9 to 11 questions) because the pool is still small.

Next improvements: longer multi-concept Part C problems, and verified previous-year questions from your solved-papers book, kept in a private file that is not pushed to GitHub.
