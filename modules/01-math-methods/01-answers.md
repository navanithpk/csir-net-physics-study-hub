# Lesson 01 answers (try first!)

## Check yourself
1. 7 and −2 (diagonal).
2. λ² − 5λ + 6 = 0 → **2 and 3**.
3. **±1** (λ² = 1).
4. **1/2 and 1/3** (same eigenvectors, eigenvalues inverted).
5. For a Hermitian matrix, the "average value" v†Mv is always real, and for an eigenvector it equals λ·(v†v), where v†v is a real positive length. So λ has to be real.

## Warm-up
W1. 2, 5.
W2. 3, 3 (triangular → read off the diagonal).
W3. trace 7, det 12 − 2 = 10 → λ² − 7λ + 10 = 0 → **5, 2**.
W4. Sum: 1 + 2 + x = 6 → x = 3. Product check: 1·2·3 = 6 ✓. **3**.

## Exam-level
E1. **(B)**. trace 0, det = 0 − (−i)(i) = −1 → λ² − 1 = 0. Also σ_y² = I. Hermitian → real, so (A) was a trap.
E2. **(B)**. Rank 1 → only one non-zero eigenvalue, which must equal the trace, 3.
E3. **(C)**. Eigenvalues of A² + 2A: 1+2 = 3, 4+4 = 8, 9+6 = 15. det = 3·8·15 = **360**.
E4. **(C)**. trace 2cos θ, det 1 → λ = cos θ ± i sin θ = e^(±iθ). Orthogonal/unitary → |λ| = 1 ✓.
E5. **(B)**. Eigenvalues 2 (vector (1, 1)) and 0 (vector (1, −1)). Real symmetric → orthogonal eigenvectors ✓.
E6. **(C)**. λ = 0, 0, but (N − 0)v = 0 only gives v ∝ (1, 0). Not diagonalisable; det 0 so not invertible.

## Deep dive
D1. Let Mv = λv. Multiply by v†: v†Mv = λ v†v. Take the dagger of both sides: v†M†v = λ* v†v. Since M† = M, the left sides are equal, so λ v†v = λ* v†v. And v†v > 0, so λ = λ*, which means λ is real. ∎
D2. Expand eˣ as a series: even powers of σₓ are I and odd powers are σₓ. The even terms collect to cos θ·I and the odd terms to i sin θ·σₓ. Eigenvalues: apply f(λ) = e^(iθλ) to λ = ±1 → **e^(±iθ)**.
D3. The matrix is J − I, where J is all-ones. J has eigenvalues n (once) and 0 (n−1 times), so J − I has **n − 1 (once) and −1 (n − 1 times)**. Check: trace = (n − 1) − (n − 1) = 0 ✓.
