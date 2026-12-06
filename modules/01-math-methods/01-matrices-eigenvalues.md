# Lesson 01: Matrices & eigenvalues

⏱ One 25-minute block · Prerequisites: multiplying a matrix by a vector

---

## ✨ Spark
Spin a globe. Every point on it moves, except the points on the axis. Those stay on the same line they started on.

A matrix is a machine that moves vectors around. Most vectors get knocked off their direction. But a few special directions only get **stretched or shrunk**, never turned. Those are the **eigenvectors**, and the stretch factor is the **eigenvalue**. (*Eigen* = German for "own": the matrix's own directions.)

In quantum mechanics this is everything: every measurable quantity is a matrix, and the **only values a measurement can ever give are its eigenvalues**.

---

## 🧠 Intuition first
Take M = [[2, 0], [0, 3]]. It stretches the x-direction by 2 and the y-direction by 3.
- Vector (1, 0) → (2, 0): same direction, ×2. Eigenvector, λ = 2.
- Vector (0, 1) → (0, 3): same direction, ×3. Eigenvector, λ = 3.
- Vector (1, 1) → (2, 3): it turned. Not an eigenvector.

For a diagonal matrix, the eigenvalues are just sitting on the diagonal. Every other matrix is a diagonal one "seen from a tilted angle", and finding eigenvalues means finding the angle from which it looks diagonal.

---

## 📐 The math
We want M**v** = λ**v**, with **v** ≠ 0. Rearranging: (M − λI)**v** = 0.

A non-zero **v** can satisfy this only if (M − λI) squashes some direction to zero, i.e. it isn't invertible:

> **det(M − λI) = 0** (the *characteristic equation*)

Solve for λ, then plug each λ back into (M − λI)**v** = 0 to find **v**.

### 2×2 shortcut (use this every time)
For M = [[a, b], [c, d]]:

> **λ² − (trace)λ + (det) = 0**, with trace = a + d, det = ad − bc

Example: M = [[0, 1], [1, 0]] → trace 0, det −1 → λ² − 1 = 0 → **λ = ±1**.
Eigenvectors: λ = 1 → (1, 1); λ = −1 → (1, −1). (Check: M(1, −1) = (−1, 1) = −1·(1, −1). ✓)

### Two facts that work for any n×n matrix
> **Sum of eigenvalues = trace** **Product of eigenvalues = determinant**

These two let you solve many CSIR questions without ever writing a characteristic equation.

---

## ⚓ Memory anchors
- **Diagonal or triangular matrix** → eigenvalues are the diagonal entries. Done.
- **M² = I** (the matrix undoes itself) → λ² = 1 → λ = ±1. (Swap matrices, Pauli matrices, reflections.)
- **Function of a matrix**: if M has eigenvalue λ, then M² has λ², M⁻¹ has 1/λ, M + cI has λ + c, and in general f(M) has f(λ), with the **same eigenvectors**.
- **det = 0** ⇔ at least one eigenvalue is 0 ⇔ not invertible.
- **Sanity check** every answer: do your λ's add up to the trace?

### Which matrix gives which eigenvalues (exam favourites)
| Matrix type | Defining property | Eigenvalues |
|---|---|---|
| Hermitian (real symmetric is a special case) | M† = M | real |
| Anti-Hermitian | M† = −M | purely imaginary |
| Unitary (real orthogonal is a special case) | M†M = I | \|λ\| = 1 (on the unit circle) |
| Projection | M² = M | 0 or 1 |
| Nilpotent | Mᵏ = 0 | all 0 |
| Involution | M² = I | ±1 |

(M† = "dagger" = transpose and complex-conjugate.) The fact that Hermitian matrices give real eigenvalues is *why* observables in QM are Hermitian: measurement results must be real numbers.

---

## 🎯 Exam lens
**Typical CSIR moves:**
- "Eigenvalues of this 3×3 matrix": look for a block structure, a triangular form, or use trace + det + one obvious eigenvalue.
- "All-ones n×n matrix": it has rank 1, so the eigenvalues are n (once) and 0 (n − 1 times).
- "Eigenvalues of A² + 3A + I given those of A": apply the function to each λ.
- "Which matrix is unitary / Hermitian / in SU(2)?": check the defining property, not the eigenvalues.

**Common traps:** forgetting the minus sign in det(M − λI); assuming every matrix has n independent eigenvectors (e.g. [[0, 1], [0, 0]] has only one).

### 📜 From the book: 2011, Part B, Q23
*Which of four 2×2 matrices is an element of SU(2)?*
SU(2) = **unitary** matrices with **det = +1**. Test each option:
- [[1, 1], [0, 1]]: det = 1, but the columns aren't unit length (|(1, 0)| = 1, |(1, 1)| = √2), so it's not unitary. ✗
- (1/√3)[[1+i, −1], [1, 1−i]]: column lengths are (|1+i|² + 1)/3 = (2 + 1)/3 = 1 ✓ and (1 + |1−i|²)/3 = 1 ✓. The columns are orthogonal: (1+i)*(−1) + (1)(1−i) = −(1−i) + (1−i) = 0 ✓. det = [(1+i)(1−i) + 1]/3 = 3/3 = 1 ✓. **This one is in SU(2).**
- [[2+i, i], [3, 1+i]]: entries far too big for unit columns. ✗
- [[½, √3/2], [√3/2, ½]]: det = ¼ − ¾ = −½. ✗

**Answer: (B).** *Speed tip:* checking the determinant first knocks out options fastest.

---

## ✅ Check yourself
1. What are the eigenvalues of [[7, 0], [0, −2]]?
2. A 2×2 matrix has trace 5 and determinant 6. What are its eigenvalues?
3. A matrix satisfies M² = I. What are its possible eigenvalues?
4. If A has eigenvalues 2 and 3, what are the eigenvalues of A⁻¹?
5. Why must the eigenvalues of a Hermitian matrix be real? (One sentence, in words.)

*(Answers in `01-answers.md`.)*
