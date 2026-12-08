# Question bank: JEE Main (official NTA papers) for Module 0

Source: the official site jeemain.nta.nic.in, "Question Papers" menu. Twenty B.Tech papers are stored in the local, git-ignored folder `jee-papers/` as `jee-main-YYYY-MM-DD-sN.pdf`. They are never published.

- 2025: 23 Jan S2, 28 Jan S1, 2/3/4/7 Apr S1 and S2, 8 Apr S2 (11 papers).
- 2026: 2/4/5/6 Apr S1 and S2, 8 Apr S2 (9 papers).

In the hub each question is restated in our own words with its date, shift and question number.

**No official answer keys.** The multiple-choice options carry no marker. The numeric questions print "Possible Answers: 1" in green, but that value is 1 for all 68 numeric questions in the 20 papers, so it is a placeholder, not a key. Every answer below is our own working.

The question text is an image. The text layer holds only the question frame, so the questions were found with OCR and then read from the page images.

Status marks as in `jee-advanced.md`: ✅ read from the page image, solved, checked by a second method where possible; ⚠️ read and solved, but the question is flawed; 🔎 found by OCR search, topic-tagged, not solved yet. "Page" is the PDF page.

Lesson numbers refer to Module 0: 01 friction & inclines, 02 torque & net acceleration, 03 moment of inertia, 04 rolling, 05 capacitance, 06 RC circuits, 07 AC, reactance & LCR, 08 inductance & LC.

## Friction, inclines and pulleys (lessons 01–02)

| Paper | Q | Lesson | Sub-topic | Answer (our working) | Status | Page | Used in |
|---|---|---|---|---|---|---|---|
| 2026-04-04 S1 | 28 | 01 | Rough vs smooth $45°$ incline; rough takes 50% longer: find $\mu_k$ | $5/9$ | ✅ | 10 | JEE suite set 6 |
| 2026-04-06 S2 | 46 | 01 | $45°$ incline; smooth time is half the rough time: $\mu = \alpha/100$ | $\alpha = 75$ | ✅ | 19 | JEE suite set 6 |
| 2025-04-07 S1 | 30 | 01 | Block slides down a $60°$ incline with $a = g/2$: find $\mu_k$ | $\sqrt3 - 1$ | ✅ | 22 | JEE suite set 6 |
| 2025-04-04 S2 | 44 | 01 | 25 kg block pulled at $45°$ at uniform velocity, $\mu = 0.25$: work over 5 m | 245 J (with $g = 9.8$) | ✅ | 38 | JEE suite set 6 |
| 2026-04-05 S2 | 28 | 01 | Block at rest on a $30°$ incline; assembly moved up at 4 m/s: work by friction in 2 s | 20 J | ✅ | 11 | JEE suite set 6 |
| 2026-04-02 S2 | 27 | 01 | Mass held on the inner wall of a rotating drum: minimum $\mu$ | — | 🔎 | 10 | |
| 2026-04-02 S2 | 28 | 02 | Atwood 2 kg / 1 kg from rest: distance moved by the centre of mass in 2 s | $20/9 \approx 2.22$ m | ✅ | 10–11 | JEE suite set 7 |
| 2026-04-05 S1 | 29 | 02 | Pulley: 4 kg on one side; 4 kg with 6 kg hanging below it on the other: $T_1/T_2$ | $5/3$ | ✅ | 10–11 | JEE suite set 7 |
| 2026-04-06 S2 | 44 | 02 | 6 kg and 2 kg over a pulley; 6 kg falls 6 m: speed at the ground | $\sqrt{60} \approx 7.74$ m/s | ✅ | 18 | JEE suite set 7 |
| 2026-04-06 S1 | 29 | 02 | Blocks on a cube accelerating at $g/2$; $P$ on the smooth top, $Q$ on the rough side: $\mu$ | $2/3 \approx 0.67$ (minimum) | ✅ | 11 | JEE suite set 7 |
| 2026-04-05 S1 | 30 | 02 | Block on a smooth $37°$ wedge; wedge pulled by 24 N: time to slide 8.8 m | Rigorous 1.89 s, not an option; listed answers assume $A = F/(M+m) = 2$ m/s², giving 2 s | ⚠️ | 11 | |
| 2025-04-03 S1 | 36 | 02 | Two blocks on a frictionless table with a string | — | 🔎 | 28 | |
| 2025-04-02 S2 | 46 | 02 | Wheel of radius 0.2 m, string pulled with 10 N, $\alpha = 2$ rad/s²: find $I$ | 1 kg·m² | ✅ | 38 | JEE suite set 7 |

Note on 2026-04-05 S1 Q30: with all surfaces frictionless, the block pushes back on the wedge. Use the wedge frame:

- Normal force: $N = 16 + 1.2A$.
- Wedge: $10A = 24 - 0.6N$, so $A = 14.4/10.72 \approx 1.34$ m/s².
- Block relative to the wedge: $a_{\text{rel}} = 6 - 0.8A \approx 4.93$ m/s².
- Time: $t = \sqrt{17.6/4.93} \approx 1.89$ s.

The option 2 s comes only from $A = 24/12 = 2$ m/s², which treats block and wedge as one body. Not used in the hub.

## Rotation: torque, moment of inertia, rolling (lessons 02–04)

| Paper | Q | Lesson | Sub-topic | Answer | Status | Page | Used in |
|---|---|---|---|---|---|---|---|
| 2025-01-23 S2 | 29 | 02 | Rotating disk and torque | — | 🔎 | 24 | |
| 2025-04-08 S2 | 47 | 02 | Disk about a diameter at 1500 rpm; torque applied for 40 s | — | 🔎 | 37 | |
| 2026-04-06 S1 | 31 | 02 | Sphere at 1200 rpm stopped in 10 s: torque and number of turns | — | 🔎 | 11 | |
| 2026-04-05 S2 | 30 | 02 | Uniform angular acceleration: angles in successive 2 s intervals | — | 🔎 | 12 | |
| 2026-04-02 S1 | 29 | 02 | Position $10t^2\hat i + 5t^3\hat j$: momentum, force, $\vec L$, $\vec\tau$ | — | 🔎 | 11 | |
| 2025-04-04 S1 | 28 | 02 | Which expressions for torque are correct | — | 🔎 | 20 | |
| 2025-01-28 S1 | 49 | 03 | Disc vs ring about a diameter: ratio of radii | — | 🔎 | 43 | |
| 2025-04-02 S1 | 32 | 03 | Rod moment of inertia, axis through the centre | — | 🔎 | 25 | |
| 2025-04-02 S2 | 28 | 03 | Ring about a tangential axis in its plane | — | 🔎 | 22 | |
| 2025-04-07 S1 | 46 | 03 | Disc, solid sphere and shell placed together: total $I$ | — | 🔎 | 36 | |
| 2025-04-07 S2 | 46 | 03 | Disc with a smaller disc removed | — | 🔎 | 38 | |
| 2026-04-02 S2 | 50 | 03 | Rod about axis $AB$ equals a sphere about a parallel axis | — | 🔎 | 19 | |
| 2026-04-04 S1 | 30 | 03 | Sphere split into a small sphere and a disc: $I_2/I_1$ | — | 🔎 | 10 | |
| 2025-04-03 S1 | 31 | 04 | Tangential force at the top of a solid sphere on a rough floor | — | 🔎 | 23 | |
| 2025-04-04 S2 | 28 | 04 | Rolling wheel: top point at 8 m/s | — | 🔎 | 22 | |
| 2026-04-05 S2 | 31 | 04 | Object rolls up a curve: identify it from the height reached | — | 🔎 | 12 | |
| 2026-04-06 S2 | 28 | 04 | Solid sphere and shell pushed at the top: rolling accelerations | — | 🔎 | 11 | |
| 2026-04-08 S2 | 32 | 04 | Slipping cylinder on a rough floor: time to start pure rolling | — | 🔎 | 13 | |

## Circuits (lessons 05–08)

| Paper | Q | Lesson | Sub-topic | Answer | Status | Page | Used in |
|---|---|---|---|---|---|---|---|
| 2025-01-23 S2 | 50 | 06 | Steady-state charge on a capacitor in a circuit | — | 🔎 | 42 | |
| 2025-04-03 S1 | 38 | 05 | Capacitor half-filled with two dielectrics | — | 🔎 | 30 | |
| 2025-04-03 S2 | 38 | 05 | 100 pF charged to 60 V, battery removed | — | 🔎 | 26 | |
| 2025-04-04 S2 | 35 | 05 | Three parallel-plate capacitors of 5 µF | — | 🔎 | 29 | |
| 2025-04-07 S2 | 49 | 05 | Dielectric slab inserted at fixed charge | — | 🔎 | 40 | |
| 2025-04-08 S2 | 49 | 05 | Plates filled with dielectric materials | — | 🔎 | 38 | |
| 2026-04-02 S1 | 32 | 05 | Capacitor half filled with $K = 5$: % increase | — | 🔎 | 12 | |
| 2026-04-04 S1 | 40 | 05 | Plates pulled apart at speed $v$ with the battery connected | — | 🔎 | 14 | |
| 2026-04-04 S2 | 37 | 05 | Capacitance between terminals A and B | — | 🔎 | 14 | |
| 2026-04-06 S2 | 40 | 05 | Charged sphere touches an identical sphere: energy lost | — | 🔎 | 16 | |
| 2026-04-08 S2 | 46 | 05 | Capacitor filled with an insulator: dielectric constant | — | 🔎 | 19 | |
| 2026-04-04 S1 | 42 | 06 | Capacitor, resistor and two diodes: time constant | — | 🔎 | 14 | |
| 2026-04-05 S2 | 37 | 06 | Steady-state voltage across a capacitor | — | 🔎 | 15 | |
| 2026-04-08 S2 | 49 | 06 | Steady-state charge on a 100 µF capacitor | — | 🔎 | 19 | |
| 2025-01-23 S2 | 49 | 07 | Series LCR (300 Ω, 25 nF, 100 mH): $\omega$ for maximum current | — | 🔎 | 41 | |
| 2025-04-04 S2 | 48 | 07 | 1 H inductor with 100 Ω on 100 V, 50 Hz: maximum current | — | 🔎 | 42 | |
| 2025-04-07 S2 | 48 | 07 | $X_L = 100$ Ω, $X_C = 50$ Ω, $R = 50$ Ω in series | — | 🔎 | 40 | |
| 2026-04-02 S2 | 42 | 07 | LCR circuit with two switches: phase differences | — | 🔎 | 16 | |
| 2026-04-04 S1 | 50 | 07 | 10 mH, 0.1 µF, 100 Ω at 70 Hz: power factor | — | 🔎 | 18 | |
| 2026-04-05 S1 | 44 | 07 | RC series: current change when the frequency changes | — | 🔎 | 16 | |
| 2026-04-05 S2 | 48 | 07 | Series LCR, $R = 20$ Ω, $L = 1.6$ H, 40 µF: reactance at resonance | — | 🔎 | 19 | |
| 2026-04-06 S1 | 45 | 07 | Series LCR at 30 Hz, $R = 80$ Ω, $X_L = 20$ Ω | — | 🔎 | 16 | |
| 2026-04-06 S1 | 43 | 08 | 10 mH, 100 Ω coil switched onto 1 V: voltage ratio | — | 🔎 | 16 | |
| 2026-04-05 S1 | 50 | 08 | Three equal inductors: magnetic energy fractions | — | 🔎 | 18 | |
