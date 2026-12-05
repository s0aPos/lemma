LEMMA.addCourse({
id: 'linalg-de', order: 2, symbol: 'λ', title: 'Linear Algebra & Differential Equations', area: 'Linear Algebra & DE', level: 'Intermediate', length: 'Year', weeks: 32, hours: 7,
short: 'Matrices, vector spaces, eigenvalues and the SVD — then ordinary differential equations, systems, stability and the Laplace transform.',
description: String.raw`The two courses every scientist, engineer and mathematician takes after Calculus III, taught as one connected year. **Semester 1** builds linear algebra from linear systems to vector spaces, linear maps, eigenvalues, orthogonality, the spectral theorem and the singular value decomposition. **Semester 2** uses that machinery to study differential equations: first-order models, second-order oscillators, linear systems $\mathbf x'=A\mathbf x$, phase portraits, the matrix exponential, Laplace transforms and nonlinear stability.`,
prereqs: ['Calculus I & II (Calculus III is helpful, and can be taken alongside)'],
outcomes: [
 'Solve linear systems by row reduction and describe every solution set geometrically',
 'Work with abstract vector spaces, bases, dimension, rank and the four fundamental subspaces',
 'Diagonalize matrices, orthogonalize bases, solve least-squares problems and compute the SVD',
 'Solve first-order and second-order linear ODEs and model growth, mixing and vibration',
 'Solve linear systems $\\mathbf x\'=A\\mathbf x$ with eigenvalues and the matrix exponential, and sketch phase portraits',
 'Use Laplace transforms for initial-value problems and linearization for nonlinear stability'
],
resources: [
 { t: 'MIT 18.06SC Linear Algebra (Strang)', u: 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/', d: 'Lectures, problem-solving videos and exams.' },
 { t: 'Linear Algebra — Jim Hefferon (free)', u: 'https://hefferon.net/linearalgebra/', d: 'Free text with complete answers to exercises.' },
 { t: 'Notes on Diffy Qs — Jiří Lebl (free)', u: 'https://www.jirka.org/diffyqs/', d: 'Free ODE text matching Semester 2.' },
 { t: 'MIT 18.03SC Differential Equations', u: 'https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/', d: 'Full ODE course with recitation videos.' }
],
text: String.raw`
# Semester 1: Linear Algebra
## Unit 1: Linear Systems and Matrices

### systems | Linear systems and Gaussian elimination | 75
A **linear system** is a collection of equations like
$$\begin{aligned}x+2y-z&=4\\2x+y+z&=5\\x-y+2z&=1\end{aligned}$$
Each equation describes a plane in $\mathbb R^3$, and a solution is a point lying on all of them. Geometrically there are only three possibilities, and the same is true algebraically:

!thm Trichotomy :: Every linear system has either **no solution**, **exactly one solution**, or **infinitely many solutions**.

We record the system as an **augmented matrix** $[A\mid\mathbf b]$ and simplify it with **elementary row operations**, none of which changes the solution set:
1. Swap two rows.
2. Multiply a row by a nonzero constant.
3. Add a multiple of one row to another.

**Gaussian elimination** uses these to reach **echelon form**: each row's first nonzero entry (its **pivot**) sits to the right of the pivot above it, and zero rows are at the bottom. Then solve by **back-substitution**.

!key :: A row $[0\ 0\ \cdots\ 0\mid c]$ with $c\ne0$ says $0=c$: the system is **inconsistent**. Otherwise, each column without a pivot gives a **free variable**, and free variables mean infinitely many solutions.
@example
Solve the system above.
@solution
$\left[\begin{array}{ccc|c}1&2&-1&4\\2&1&1&5\\1&-1&2&1\end{array}\right]\xrightarrow{R_2-2R_1,\ R_3-R_1}\left[\begin{array}{ccc|c}1&2&-1&4\\0&-3&3&-3\\0&-3&3&-3\end{array}\right]\xrightarrow{R_3-R_2}\left[\begin{array}{ccc|c}1&2&-1&4\\0&-3&3&-3\\0&0&0&0\end{array}\right]$

There's no pivot in column 3, so $z=t$ is free. Row 2: $-3y+3t=-3\Rightarrow y=1+t$. Row 1: $x=4-2(1+t)+t=2-t$.

Solutions: $(x,y,z)=(2,1,0)+t(-1,1,1)$ — a **line** of solutions (the three planes share a common line).
@practice
? Solve $x+y=3$, $2x-y=0$.
= Add: $3x=3$, $x=1$, $y=2$.
? Solve $x+2y=1$, $2x+4y=3$.
= $R_2-2R_1$ gives $0=1$: no solution (parallel lines).
? For which $h$ is the system $x+hy=2$, $3x+6y=6$ consistent with infinitely many solutions?
= $R_2-3R_1$: $(6-3h)y=0$. If $h=2$, the second row vanishes and there are infinitely many solutions; otherwise there's exactly one.
? Solve $x-y+z=1$, $2x-2y+2z=2$, $x+y=3$.
= Row 2 is twice row 1. From $x+y=3$ and $x-y+z=1$: let $y=t$, $x=3-t$, $z=1-x+y=2t-2$. Solutions $(3,0,-2)+t(-1,1,2)$.
@read
Hefferon, Linear Algebra — Chapter One, §I | https://hefferon.net/linearalgebra/
MIT 18.06SC — Lecture 2 (elimination with matrices) | https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/

### rref | Reduced row echelon form and solution sets | 75
Continue elimination upward until every pivot is $1$ and is the only nonzero entry in its column. The result is the **reduced row echelon form** (RREF).

!thm Uniqueness of RREF :: Every matrix is row-equivalent to exactly one matrix in reduced row echelon form.

So the RREF — and in particular the **number of pivots**, the **rank** — is an invariant of the matrix.

#### Homogeneous systems
$A\mathbf x=\mathbf 0$ always has the **trivial solution** $\mathbf x=\mathbf 0$. It has nontrivial solutions exactly when there is a free variable. In particular, a homogeneous system with **more unknowns than equations** always has nontrivial solutions.

#### Structure of solutions
!thm Particular + homogeneous :: If $\mathbf p$ is one solution of $A\mathbf x=\mathbf b$, then every solution is $\mathbf p+\mathbf h$ where $\mathbf h$ solves $A\mathbf x=\mathbf 0$.

So solution sets are **translated subspaces**: a point, line, plane… shifted away from the origin. You'll see this exact structure again for linear differential equations in Semester 2.

**Parametric vector form** writes the solution as $\mathbf x=\mathbf p+t_1\mathbf v_1+\cdots+t_k\mathbf v_k$, one vector per free variable.
@example
Find the RREF and parametric vector form of the solutions of $A\mathbf x=\mathbf 0$ for $A=\begin{pmatrix}1&2&0&3\\2&4&1&8\end{pmatrix}$.
@solution
$R_2-2R_1$: $\begin{pmatrix}1&2&0&3\\0&0&1&2\end{pmatrix}$ — already reduced. Pivots in columns 1 and 3; $x_2=s$, $x_4=t$ free.

$x_1=-2s-3t$, $x_3=-2t$:
$$\mathbf x=s\begin{pmatrix}-2\\1\\0\\0\end{pmatrix}+t\begin{pmatrix}-3\\0\\-2\\1\end{pmatrix}.$$
A plane through the origin in $\mathbb R^4$; the rank is 2.
@practice
? Find the RREF of $\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}$.
= $\begin{pmatrix}1&0&-1\\0&1&2\\0&0&0\end{pmatrix}$; rank 2.
? A $3\times5$ homogeneous system has rank 3. How many free variables?
= $5-3=2$.
? Given that $\mathbf p=(1,1,0)$ solves $A\mathbf x=\mathbf b$ and the solutions of $A\mathbf x=\mathbf 0$ are multiples of $(1,-1,1)$, describe all solutions of $A\mathbf x=\mathbf b$.
= $\mathbf x=(1,1,0)+t(1,-1,1)$.
? Can a system of 4 equations in 3 unknowns have infinitely many solutions?
= Yes — e.g. if all four equations are multiples of one another. Rank at most 3, and if the rank is less than 3 and the system is consistent, there are free variables.
@read
Hefferon, Linear Algebra — Chapter One, §III | https://hefferon.net/linearalgebra/

### matrix-algebra | Matrix algebra | 60
An $m\times n$ matrix $A$ times a vector $\mathbf x\in\mathbb R^n$ is the **linear combination of the columns** of $A$ with weights from $\mathbf x$:
$$A\mathbf x=x_1\mathbf a_1+x_2\mathbf a_2+\cdots+x_n\mathbf a_n.$$
So "$A\mathbf x=\mathbf b$ is consistent" means "$\mathbf b$ is a combination of the columns of $A$."

The **product** $AB$ (defined when $A$ is $m\times n$ and $B$ is $n\times p$) has columns $A\mathbf b_1,\dots,A\mathbf b_p$; entrywise, $(AB)_{ij}=\sum_k a_{ik}b_{kj}$ (row $i$ of $A$ dotted with column $j$ of $B$).

!def Transpose :: $(A^T)_{ij}=A_{ji}$. Rules: $(AB)^T=B^TA^T$ and $(A^T)^T=A$.

!warn Matrix multiplication is not commutative :: In general $AB\neq BA$, and $AB=0$ does **not** imply $A=0$ or $B=0$. Example: $\begin{pmatrix}0&1\\0&0\end{pmatrix}^2=0$.

What does hold: associativity $(AB)C=A(BC)$, distributivity $A(B+C)=AB+AC$, and $I A=AI=A$.

The key viewpoint: **a matrix is a function**. $AB$ is the composition "do $B$, then $A$" — which is why the product is defined the way it is, and why order matters.
@example
Compute $AB$ and $BA$ for $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$.
@solution
$AB=\begin{pmatrix}1\cdot0+2\cdot1&1\cdot1+2\cdot0\\0+1&0\end{pmatrix}=\begin{pmatrix}2&1\\1&0\end{pmatrix}$.

$BA=\begin{pmatrix}0&1\\1&2\end{pmatrix}$ (swapping rows of $A$). Different — $B$ swaps coordinates, $A$ shears, and the order of operations matters.
@practice
? Write $\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}5\\6\end{pmatrix}$ as a combination of columns and compute it.
= $5\begin{pmatrix}1\\3\end{pmatrix}+6\begin{pmatrix}2\\4\end{pmatrix}=\begin{pmatrix}17\\39\end{pmatrix}$.
? If $A$ is $3\times4$ and $B$ is $4\times2$, what size is $AB$? Is $BA$ defined?
= $3\times2$. $BA$ would need $2=3$: not defined.
? Show $(AB)^T=B^TA^T$ entrywise.
= $((AB)^T)_{ij}=(AB)_{ji}=\sum_k a_{jk}b_{ki}=\sum_k (B^T)_{ik}(A^T)_{kj}=(B^TA^T)_{ij}$.
? Find a nonzero $2\times2$ matrix $A$ with $A^2=0$ other than the example given.
= $\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$: its square is $\begin{pmatrix}0&0\\0&0\end{pmatrix}$.
@read
MIT 18.06SC — Lecture 3 (multiplication and inverse matrices) | https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/

### inverses | Matrix inverses and the invertible matrix theorem | 75
A square matrix $A$ is **invertible** if there is $A^{-1}$ with $AA^{-1}=A^{-1}A=I$. Then $A\mathbf x=\mathbf b$ has the unique solution $\mathbf x=A^{-1}\mathbf b$.

For $2\times2$: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$, provided $ad-bc\neq0$.

**Algorithm:** row reduce $[A\mid I]$. If the left side becomes $I$, the right side is $A^{-1}$; if not, $A$ is not invertible.

Each row operation is multiplication by an **elementary matrix** $E$ (do the operation to $I$). Row reducing $A$ to $I$ means $E_k\cdots E_1A=I$, so $A^{-1}=E_k\cdots E_1$.

Rules: $(AB)^{-1}=B^{-1}A^{-1}$ (reverse order — "socks and shoes"), $(A^T)^{-1}=(A^{-1})^T$.

!thm Invertible matrix theorem :: For an $n\times n$ matrix $A$, the following are equivalent:
- $A$ is invertible;
- $A$ row reduces to $I$ (rank $n$);
- $A\mathbf x=\mathbf 0$ has only the trivial solution;
- $A\mathbf x=\mathbf b$ has a solution for every $\mathbf b$;
- the columns of $A$ are linearly independent and span $\mathbb R^n$;
- $\det A\neq0$;
- $0$ is not an eigenvalue of $A$.

You will add to this list all year. It's one of the most useful theorems in the subject.
@example
Find the inverse of $A=\begin{pmatrix}1&0&2\\0&1&0\\1&0&3\end{pmatrix}$.
@solution
$\left[\begin{array}{ccc|ccc}1&0&2&1&0&0\\0&1&0&0&1&0\\1&0&3&0&0&1\end{array}\right]\xrightarrow{R_3-R_1}\left[\begin{array}{ccc|ccc}1&0&2&1&0&0\\0&1&0&0&1&0\\0&0&1&-1&0&1\end{array}\right]\xrightarrow{R_1-2R_3}\left[\begin{array}{ccc|ccc}1&0&0&3&0&-2\\0&1&0&0&1&0\\0&0&1&-1&0&1\end{array}\right]$

$A^{-1}=\begin{pmatrix}3&0&-2\\0&1&0\\-1&0&1\end{pmatrix}$. Check: $AA^{-1}=I$ ✓.
@practice
? Invert $\begin{pmatrix}2&5\\1&3\end{pmatrix}$.
= $ad-bc=1$: $\begin{pmatrix}3&-5\\-1&2\end{pmatrix}$.
? Is $\begin{pmatrix}1&2\\2&4\end{pmatrix}$ invertible? Give two reasons.
= No: $ad-bc=0$; also the second column is twice the first, so the columns are dependent.
? If $A$, $B$ are invertible, solve $AXB=C$ for $X$.
= $X=A^{-1}CB^{-1}$.
? Show that if $A^2=0$ then $I-A$ is invertible.
= $(I-A)(I+A)=I-A^2=I$, so $(I-A)^{-1}=I+A$.
@read
Hefferon, Linear Algebra — Chapter Three, §IV | https://hefferon.net/linearalgebra/

### determinants | Determinants | 75
The **determinant** assigns a number to each square matrix. For $2\times2$, $\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$. For larger matrices use **cofactor expansion** along any row or column:
$$\det A=\sum_{j}(-1)^{i+j}a_{ij}\det A_{ij},$$
where $A_{ij}$ deletes row $i$ and column $j$.

!thm Properties :: (1) Swapping two rows changes the sign. (2) Scaling a row by $c$ scales $\det$ by $c$. (3) Adding a multiple of one row to another leaves $\det$ unchanged. (4) $\det$ of a triangular matrix is the product of the diagonal. (5) $\det(AB)=\det A\det B$. (6) $\det A^T=\det A$.

The efficient algorithm is therefore: row reduce to triangular form, keep track of swaps and scalings, multiply the diagonal.

!key Geometric meaning :: $|\det A|$ is the factor by which $A$ scales volumes; the sign says whether it preserves or reverses orientation. That's why $\det A=0$ exactly when $A$ squashes space into a lower dimension — and so is not invertible.

This is the same Jacobian factor that appeared in change of variables in Calculus III. **Cramer's rule** ($x_i=\det A_i/\det A$) is elegant for theory but slow for computation.
@example
Compute $\det\begin{pmatrix}2&1&3\\0&4&1\\2&3&5\end{pmatrix}$.
@solution
$R_3-R_1$: $\begin{pmatrix}2&1&3\\0&4&1\\0&2&2\end{pmatrix}$. $R_3-\tfrac12R_2$: $\begin{pmatrix}2&1&3\\0&4&1\\0&0&\tfrac32\end{pmatrix}$.

No swaps or scalings, so $\det=2\cdot4\cdot\tfrac32=12$.

(Check by cofactors along column 1: $2(20-3)-0+2(1-12)=34-22=12$ ✓.)
@practice
? Compute $\det\begin{pmatrix}1&2\\3&4\end{pmatrix}$.
= $4-6=-2$.
? If $\det A=3$ for a $4\times4$ matrix $A$, find $\det(2A)$, $\det(A^{-1})$ and $\det(A^TA)$.
= $2^4\cdot3=48$; $1/3$; $9$.
? Find the area of the triangle with vertices $(0,0)$, $(3,1)$, $(1,4)$.
= $\tfrac12|\det\begin{pmatrix}3&1\\1&4\end{pmatrix}|=\tfrac12\cdot11=\tfrac{11}{2}$.
? For which $k$ is $\begin{pmatrix}1&k\\k&4\end{pmatrix}$ singular?
= $4-k^2=0$: $k=\pm2$.
@read
MIT 18.06SC — Lectures 18–20 (determinants) | https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/

## Unit 2: Vector Spaces

### vector-spaces | Vector spaces and subspaces | 75
The same algebra works for arrows, polynomials, matrices and functions. We capture it abstractly.

!def Vector space :: A set $V$ with addition and scalar multiplication satisfying the usual rules: commutativity and associativity of addition, a zero vector, additive inverses, $1\mathbf v=\mathbf v$, and the distributive and associative laws for scalars.

Examples: $\mathbb R^n$; $\mathcal P_n$ (polynomials of degree $\le n$); $M_{m\times n}$ (matrices); $C[a,b]$ (continuous functions on $[a,b]$); the set of solutions of $y''+y=0$.

!def Subspace :: A subset $W\subseteq V$ that contains $\mathbf 0$ and is **closed** under addition and scalar multiplication. A subspace is itself a vector space.

!key Quick test :: To check $W$ is a subspace, verify (1) $\mathbf 0\in W$; (2) $\mathbf u,\mathbf v\in W\Rightarrow\mathbf u+\mathbf v\in W$; (3) $\mathbf u\in W\Rightarrow c\mathbf u\in W$. To show it's *not*, find one failure.

Subspaces of $\mathbb R^3$: $\{\mathbf 0\}$, lines through the origin, planes through the origin, and $\mathbb R^3$ itself. A line *not* through the origin is not a subspace.

The **null space** $\{\mathbf x: A\mathbf x=\mathbf 0\}$ is always a subspace; the solution set of $A\mathbf x=\mathbf b$ with $\mathbf b\ne\mathbf 0$ never is.
@example
Which are subspaces of $M_{2\times2}$? (a) symmetric matrices; (b) invertible matrices; (c) matrices with trace 0.
@solution
(a) Yes: $0$ is symmetric, and $(A+B)^T=A+B$, $(cA)^T=cA$ when $A$, $B$ are symmetric.

(b) No: $0$ is not invertible. (Also $I+(-I)=0$.)

(c) Yes: trace is linear, so $\operatorname{tr}(A+B)=0+0$ and $\operatorname{tr}(cA)=c\cdot0$; and $\operatorname{tr}0=0$.
@practice
? Is $\{(x,y): xy\ge0\}$ a subspace of $\mathbb R^2$?
= No: $(1,0)+(0,-1)=(1,-1)$ leaves the set.
? Is $\{p\in\mathcal P_3: p(2)=0\}$ a subspace?
= Yes: the zero polynomial is in it, and sums and multiples of polynomials vanishing at 2 vanish at 2.
? Is the set of solutions of $y''+y=1$ a subspace of $C^2(\mathbb R)$?
= No: $y=0$ is not a solution. (The solutions of $y''+y=0$ do form a subspace.)
? Show that the intersection of two subspaces is a subspace.
= $\mathbf 0$ lies in both; if $\mathbf u,\mathbf v$ lie in both, so do $\mathbf u+\mathbf v$ and $c\mathbf u$ because each subspace is closed.
@read
Hefferon, Linear Algebra — Chapter Two, §I | https://hefferon.net/linearalgebra/
Axler, Linear Algebra Done Right — Chapter 1 | https://linear.axler.net/

### span-independence | Span and linear independence | 75
!def Span :: $\operatorname{span}\{\mathbf v_1,\dots,\mathbf v_k\}$ is the set of all linear combinations $c_1\mathbf v_1+\cdots+c_k\mathbf v_k$. It is always a subspace — the smallest one containing the $\mathbf v_i$.

!def Linear independence :: $\mathbf v_1,\dots,\mathbf v_k$ are **linearly independent** if $c_1\mathbf v_1+\cdots+c_k\mathbf v_k=\mathbf 0$ forces $c_1=\cdots=c_k=0$. Otherwise they are **dependent**: some vector is a combination of the others.

In $\mathbb R^n$, both questions become row-reduction questions about the matrix $A$ whose columns are the vectors:
- $\mathbf b\in\operatorname{span}$ ⇔ $A\mathbf x=\mathbf b$ is consistent.
- The columns span $\mathbb R^n$ ⇔ a pivot in **every row**.
- The columns are independent ⇔ a pivot in **every column** ⇔ $A\mathbf x=\mathbf 0$ has only the trivial solution.

!key Counting :: More than $n$ vectors in $\mathbb R^n$ are always dependent. Fewer than $n$ vectors can never span $\mathbb R^n$.

For functions, the **Wronskian** $W(f,g)=fg'-f'g$ helps: if $W\ne0$ at some point, $f$ and $g$ are independent. You'll use this in Semester 2.
@example
Are $(1,2,3)$, $(4,5,6)$, $(7,8,9)$ independent? Do they span $\mathbb R^3$?
@solution
The matrix with these columns has RREF $\begin{pmatrix}1&0&-1\\0&1&2\\0&0&0\end{pmatrix}$ — only two pivots.

Not independent: from the RREF, $\mathbf v_3=-\mathbf v_1+2\mathbf v_2$ (check: $-(1,2,3)+2(4,5,6)=(7,8,9)$ ✓). They span only a plane, not $\mathbb R^3$.
@practice
? Is $(1,1,0)$ in the span of $(1,0,1)$ and $(0,1,-1)$?
= $a(1,0,1)+b(0,1,-1)=(a,b,a-b)$; need $a=1,b=1,a-b=0$ ✓. Yes: it's their sum.
? Are $1$, $x$, $x^2$ independent in $\mathcal P_2$?
= Yes: $c_0+c_1x+c_2x^2$ is the zero polynomial only if every coefficient is 0.
? Are $\sin x$ and $\cos x$ independent? Use the Wronskian.
= $W=\sin x(-\sin x)-\cos x\cos x=-1\ne0$: independent.
? Show that any set containing the zero vector is dependent.
= $1\cdot\mathbf 0+0\cdot(\text{others})=\mathbf 0$ is a nontrivial relation.
@read
Hefferon, Linear Algebra — Chapter Two, §II | https://hefferon.net/linearalgebra/

### basis-dimension | Basis and dimension | 75
!def Basis :: A **basis** of $V$ is a linearly independent set that spans $V$. Equivalently, every vector in $V$ can be written **uniquely** as a combination of basis vectors.

!thm Dimension is well defined :: If $V$ has a basis with $n$ vectors, every basis of $V$ has $n$ vectors. This number is $\dim V$.

Standard bases: $\mathbf e_1,\dots,\mathbf e_n$ for $\mathbb R^n$ ($\dim n$); $1,x,\dots,x^n$ for $\mathcal P_n$ ($\dim n+1$); the matrix units for $M_{m\times n}$ ($\dim mn$).

The key lemma behind the theorem: in a space spanned by $m$ vectors, any independent set has at most $m$ vectors.

!thm Useful facts in an n-dimensional space :: (1) Any $n$ independent vectors form a basis. (2) Any $n$ spanning vectors form a basis. (3) Any independent set can be extended to a basis; any spanning set can be trimmed to one. (4) A subspace $W\subseteq V$ has $\dim W\le\dim V$, with equality only if $W=V$.

The **coordinates** of $\mathbf v$ relative to a basis $\mathcal B$ are the unique weights $[\mathbf v]_{\mathcal B}$. Choosing a basis turns any $n$-dimensional space into $\mathbb R^n$.
@example
Find a basis and the dimension of $W=\{(x,y,z,w): x+y=z+w\}$.
@solution
$W$ is the null space of $\begin{pmatrix}1&1&-1&-1\end{pmatrix}$. Free variables $y,z,w$; $x=-y+z+w$.

$(x,y,z,w)=y(-1,1,0,0)+z(1,0,1,0)+w(1,0,0,1)$.

Basis $\{(-1,1,0,0),(1,0,1,0),(1,0,0,1)\}$ — independent (look at the last three coordinates), so $\dim W=3$.
@practice
? What is the dimension of the space of $3\times3$ symmetric matrices?
= Choose the 3 diagonal entries and 3 above-diagonal entries freely: $6$.
? Do $1+x$, $1-x$, $x^2$ form a basis of $\mathcal P_2$?
= Yes: three vectors in a 3-dimensional space, and they're independent ($a(1+x)+b(1-x)+cx^2=0$ forces $a+b=0$, $a-b=0$, $c=0$).
? Find the coordinates of $3+5x$ relative to the basis $\{1+x,1-x\}$ of $\mathcal P_1$.
= $a+b=3$, $a-b=5$: $a=4$, $b=-1$. Coordinates $(4,-1)$.
? Why can't four vectors in $\mathbb R^3$ be a basis?
= Any four vectors in a 3-dimensional space are dependent.
@read
Axler, Linear Algebra Done Right — Chapter 2 | https://linear.axler.net/

### four-subspaces | Column space, null space and rank–nullity | 90
Every $m\times n$ matrix $A$ comes with four fundamental subspaces:
- **Column space** $\operatorname{Col}A\subseteq\mathbb R^m$ — span of the columns; the set of $\mathbf b$ for which $A\mathbf x=\mathbf b$ is solvable.
- **Null space** $\operatorname{Nul}A\subseteq\mathbb R^n$ — solutions of $A\mathbf x=\mathbf 0$.
- **Row space** $\operatorname{Row}A=\operatorname{Col}A^T\subseteq\mathbb R^n$.
- **Left null space** $\operatorname{Nul}A^T\subseteq\mathbb R^m$.

!key Finding bases :: Row reduce $A$ to echelon form $U$. The **pivot columns of the original $A$** form a basis of $\operatorname{Col}A$. The nonzero rows of $U$ form a basis of $\operatorname{Row}A$. The parametric solution of $U\mathbf x=\mathbf 0$ gives a basis of $\operatorname{Nul}A$.

!thm Rank–nullity :: $\operatorname{rank}A+\dim\operatorname{Nul}A=n$, where $\operatorname{rank}A=\dim\operatorname{Col}A=\dim\operatorname{Row}A$.

Each column is either a pivot column (counted by rank) or a free column (one null-space basis vector). That's the whole proof.

!thm Orthogonality :: $\operatorname{Row}A\perp\operatorname{Nul}A$ in $\mathbb R^n$ and $\operatorname{Col}A\perp\operatorname{Nul}A^T$ in $\mathbb R^m$ — because $A\mathbf x=\mathbf 0$ says exactly that $\mathbf x$ is orthogonal to every row.

Strang's "big picture": $A$ maps the row space one-to-one onto the column space and sends the null space to zero.
@example
Find bases for the four subspaces of $A=\begin{pmatrix}1&2&1\\2&4&3\end{pmatrix}$.
@solution
$U=\begin{pmatrix}1&2&1\\0&0&1\end{pmatrix}$, RREF $\begin{pmatrix}1&2&0\\0&0&1\end{pmatrix}$. Pivots in columns 1, 3; rank 2.

Col: $\{(1,2),(1,3)\}$ — all of $\mathbb R^2$. Row: $\{(1,2,0),(0,0,1)\}$. Nul: $x_2=t$ free, $x_1=-2t$, $x_3=0$: $\{(-2,1,0)\}$. Left null space: $\{\mathbf 0\}$ (dimension $2-2=0$).

Check: $2+1=3$ ✓, and $(-2,1,0)$ is orthogonal to both row-space vectors ✓.
@practice
? A $5\times7$ matrix has rank 4. Find the dimensions of all four subspaces.
= Col 4, Row 4, Nul $7-4=3$, left null $5-4=1$.
? Can a $3\times5$ matrix have a null space of dimension 1?
= No: rank $\le3$, so nullity $\ge5-3=2$.
? If $A\mathbf x=\mathbf b$ has a solution for every $\mathbf b\in\mathbb R^4$ and $A$ is $4\times6$, what is $\dim\operatorname{Nul}A$?
= Col is all of $\mathbb R^4$, rank 4, nullity $6-4=2$.
? Show that $\operatorname{Nul}A=\operatorname{Nul}(A^TA)$.
= If $A\mathbf x=0$ then $A^TA\mathbf x=0$. Conversely if $A^TA\mathbf x=0$ then $\mathbf x^TA^TA\mathbf x=\|A\mathbf x\|^2=0$, so $A\mathbf x=0$.
@read
MIT 18.06SC — Lecture 10 (the four fundamental subspaces) | https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/

## Unit 3: Linear Transformations

### linear-maps | Linear transformations and their matrices | 75
!def Linear transformation :: $T:V\to W$ is linear if $T(\mathbf u+\mathbf v)=T\mathbf u+T\mathbf v$ and $T(c\mathbf v)=cT\mathbf v$ for all vectors and scalars.

Examples: rotations and reflections of the plane; projection onto a line; differentiation $D:\mathcal P_n\to\mathcal P_{n-1}$; integration; $X\mapsto AX$ on matrices. Non-examples: translations $\mathbf x\mapsto\mathbf x+\mathbf b$ ($\mathbf b\ne\mathbf 0$), $\mathbf x\mapsto\|\mathbf x\|$.

!thm Standard matrix :: Every linear $T:\mathbb R^n\to\mathbb R^m$ is $T\mathbf x=A\mathbf x$, where the columns of $A$ are $T\mathbf e_1,\dots,T\mathbf e_n$.

So to find the matrix of a geometric transformation, ask where it sends the standard basis vectors. Rotation by $\theta$: $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$.

**Kernel** $\ker T=\{\mathbf v:T\mathbf v=\mathbf 0\}$ and **range** $\operatorname{im}T$ generalize the null space and column space. $T$ is one-to-one iff $\ker T=\{\mathbf 0\}$; rank–nullity becomes $\dim\ker T+\dim\operatorname{im}T=\dim V$.

For abstract spaces, pick bases $\mathcal B$ of $V$ and $\mathcal C$ of $W$; the matrix $[T]_{\mathcal C\leftarrow\mathcal B}$ has columns $[T\mathbf b_j]_{\mathcal C}$.
@example
Find the matrix of $D=\frac{d}{dx}$ from $\mathcal P_3$ to $\mathcal P_2$ in the bases $\{1,x,x^2,x^3\}$ and $\{1,x,x^2\}$. What are its kernel and range?
@solution
$D(1)=0$, $D(x)=1$, $D(x^2)=2x$, $D(x^3)=3x^2$. The columns are these coordinate vectors:
$$[D]=\begin{pmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\end{pmatrix}.$$
Kernel: constants (dimension 1). Range: all of $\mathcal P_2$ (dimension 3). Check: $1+3=4=\dim\mathcal P_3$ ✓.
@practice
? Find the standard matrix of reflection across the line $y=x$.
= $\mathbf e_1\mapsto\mathbf e_2$, $\mathbf e_2\mapsto\mathbf e_1$: $\begin{pmatrix}0&1\\1&0\end{pmatrix}$.
? Find the matrix of projection onto the $x$-axis in $\mathbb R^2$, and its kernel.
= $\begin{pmatrix}1&0\\0&0\end{pmatrix}$; kernel is the $y$-axis.
? Is $T(x,y)=(x+y,\,xy)$ linear?
= No: $T(2,2)=(4,4)$ but $2T(1,1)=(4,2)$.
? Show that the composition of linear maps is linear and that its matrix is the product.
= $S(T(\mathbf u+\mathbf v))=S(T\mathbf u+T\mathbf v)=ST\mathbf u+ST\mathbf v$ (same for scalars). $S(T\mathbf x)=B(A\mathbf x)=(BA)\mathbf x$.
@read
Axler, Linear Algebra Done Right — Chapter 3 | https://linear.axler.net/

### change-of-basis | Change of basis and similarity | 75
The same vector has different coordinates in different bases. If $\mathcal B=\{\mathbf b_1,\dots,\mathbf b_n\}$ is a basis of $\mathbb R^n$ and $P=[\mathbf b_1\ \cdots\ \mathbf b_n]$, then
$$\mathbf x=P[\mathbf x]_{\mathcal B},\qquad [\mathbf x]_{\mathcal B}=P^{-1}\mathbf x.$$

A linear map $T\mathbf x=A\mathbf x$ has, in the basis $\mathcal B$, the matrix
$$[T]_{\mathcal B}=P^{-1}AP.$$

!def Similar matrices :: $A$ and $B$ are **similar** if $B=P^{-1}AP$ for some invertible $P$. Similar matrices represent the **same linear map** in different bases.

So similar matrices share everything intrinsic to the map: determinant, trace, rank, characteristic polynomial and eigenvalues.

!key Why bother :: The right basis makes a map simple. A shear or a stretch along tilted axes looks messy in standard coordinates but becomes diagonal or nearly diagonal in a basis adapted to it. Finding such bases is the goal of the next unit.
@example
Let $A=\begin{pmatrix}3&1\\0&2\end{pmatrix}$ and $\mathcal B=\{(1,0),(1,-1)\}$. Find $[T]_{\mathcal B}$.
@solution
$P=\begin{pmatrix}1&1\\0&-1\end{pmatrix}$, $P^{-1}=\begin{pmatrix}1&1\\0&-1\end{pmatrix}$ (it is its own inverse).

$AP=\begin{pmatrix}3&2\\0&-2\end{pmatrix}$, so $P^{-1}AP=\begin{pmatrix}1&1\\0&-1\end{pmatrix}\begin{pmatrix}3&2\\0&-2\end{pmatrix}=\begin{pmatrix}3&0\\0&2\end{pmatrix}.$

In this basis $T$ simply stretches by 3 and 2 — the basis vectors are eigenvectors.
@practice
? Find $[\mathbf x]_{\mathcal B}$ for $\mathbf x=(3,1)$ and $\mathcal B=\{(1,1),(1,-1)\}$.
= Solve $a+b=3$, $a-b=1$: $(2,1)$.
? Show similar matrices have the same determinant.
= $\det(P^{-1}AP)=\det P^{-1}\det A\det P=\det A$.
? Are $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ and $I$ similar?
= No: $P^{-1}IP=I$ for every $P$, so $I$ is only similar to itself.
? Show that the trace satisfies $\operatorname{tr}(AB)=\operatorname{tr}(BA)$ and deduce similar matrices have equal trace.
= $\operatorname{tr}(AB)=\sum_{i,k}a_{ik}b_{ki}=\operatorname{tr}(BA)$. Then $\operatorname{tr}(P^{-1}(AP))=\operatorname{tr}((AP)P^{-1})=\operatorname{tr}A$.
@read
Hefferon, Linear Algebra — Chapter Three, §V | https://hefferon.net/linearalgebra/

## Unit 4: Eigenvalues, Orthogonality and the SVD

### eigen | Eigenvalues and eigenvectors | 75
!def Eigenvector :: A nonzero vector $\mathbf v$ with $A\mathbf v=\lambda\mathbf v$; the scalar $\lambda$ is the **eigenvalue**. Along $\mathbf v$, the map $A$ is just stretching by $\lambda$.

$A\mathbf v=\lambda\mathbf v$ with $\mathbf v\ne\mathbf 0$ means $(A-\lambda I)$ has a nontrivial null space, so $\det(A-\lambda I)=0$.

!def Characteristic polynomial :: $p(\lambda)=\det(A-\lambda I)$, a polynomial of degree $n$. Its roots are the eigenvalues.

The **eigenspace** for $\lambda$ is $\operatorname{Nul}(A-\lambda I)$. Its dimension is the **geometric multiplicity**; the multiplicity as a root of $p$ is the **algebraic multiplicity**. Always $1\le\text{geometric}\le\text{algebraic}$.

!thm Useful facts :: The product of the eigenvalues (with multiplicity) is $\det A$; their sum is $\operatorname{tr}A$. Eigenvalues of a triangular matrix are its diagonal entries. Eigenvectors for distinct eigenvalues are linearly independent.

Real matrices can have **complex** eigenvalues — rotations have no real eigenvectors. They come in conjugate pairs $a\pm bi$ and will produce oscillations in differential equations.
@example
Find the eigenvalues and eigenvectors of $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$.
@solution
$p(\lambda)=(4-\lambda)(3-\lambda)-2=\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$.

$\lambda=5$: $A-5I=\begin{pmatrix}-1&1\\2&-2\end{pmatrix}$, eigenvector $(1,1)$.

$\lambda=2$: $A-2I=\begin{pmatrix}2&1\\2&1\end{pmatrix}$, eigenvector $(1,-2)$.

Check: trace $7=5+2$ ✓, $\det=10=5\cdot2$ ✓.
@practice
? Find the eigenvalues of $\begin{pmatrix}2&0&0\\1&3&0\\4&5&-1\end{pmatrix}$.
= Triangular: $2,3,-1$.
? Find the eigenvalues of the rotation $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.
= $\lambda^2+1=0$: $\lambda=\pm i$.
? If $A\mathbf v=\lambda\mathbf v$, show $A^2\mathbf v=\lambda^2\mathbf v$ and, if $A$ is invertible, $A^{-1}\mathbf v=\lambda^{-1}\mathbf v$.
= $A^2\mathbf v=A(\lambda\mathbf v)=\lambda^2\mathbf v$. Apply $A^{-1}$ to $A\mathbf v=\lambda\mathbf v$: $\mathbf v=\lambda A^{-1}\mathbf v$ ($\lambda\ne0$ since $A$ is invertible).
? Find the algebraic and geometric multiplicity of $\lambda=1$ for $\begin{pmatrix}1&1\\0&1\end{pmatrix}$.
= Algebraic 2; $A-I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ has a 1-dimensional null space, so geometric 1.
@read
MIT 18.06SC — Lecture 21 (eigenvalues and eigenvectors) | https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/

### diagonalization | Diagonalization and matrix powers | 75
!thm Diagonalization :: An $n\times n$ matrix $A$ is diagonalizable — $A=PDP^{-1}$ with $D$ diagonal — if and only if $A$ has $n$ linearly independent eigenvectors. Then the columns of $P$ are eigenvectors and the diagonal of $D$ holds the matching eigenvalues.

Sufficient condition: $n$ **distinct** eigenvalues. Failure happens exactly when some geometric multiplicity is smaller than the algebraic one (a **defective** matrix, like $\begin{pmatrix}1&1\\0&1\end{pmatrix}$).

Why it matters: powers become trivial,
$$A^k=PD^kP^{-1},$$
and so do polynomials and exponentials of $A$.

!key Dynamical systems :: For $\mathbf x_{k+1}=A\mathbf x_k$, write $\mathbf x_0=c_1\mathbf v_1+\cdots+c_n\mathbf v_n$ in eigenvectors. Then $\mathbf x_k=c_1\lambda_1^k\mathbf v_1+\cdots+c_n\lambda_n^k\mathbf v_n$. The largest $|\lambda|$ dominates in the long run.

The **Fibonacci numbers** satisfy $\begin{pmatrix}F_{k+1}\\F_k\end{pmatrix}=\begin{pmatrix}1&1\\1&0\end{pmatrix}\begin{pmatrix}F_k\\F_{k-1}\end{pmatrix}$; the eigenvalues $\frac{1\pm\sqrt5}{2}$ give Binet's formula and explain why $F_{k+1}/F_k\to$ the golden ratio.
@example
Diagonalize $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$ and compute $A^k$.
@solution
From the last lesson: eigenvalues 5, 2 with eigenvectors $(1,1)$, $(1,-2)$.

$P=\begin{pmatrix}1&1\\1&-2\end{pmatrix}$, $D=\begin{pmatrix}5&0\\0&2\end{pmatrix}$, $P^{-1}=\frac{1}{-3}\begin{pmatrix}-2&-1\\-1&1\end{pmatrix}=\frac13\begin{pmatrix}2&1\\1&-1\end{pmatrix}$.

$A^k=\frac13\begin{pmatrix}1&1\\1&-2\end{pmatrix}\begin{pmatrix}5^k&0\\0&2^k\end{pmatrix}\begin{pmatrix}2&1\\1&-1\end{pmatrix}=\frac13\begin{pmatrix}2\cdot5^k+2^k&5^k-2^k\\2\cdot5^k-2\cdot2^k&5^k+2\cdot2^k\end{pmatrix}.$

Check $k=1$: $\frac13\begin{pmatrix}12&3\\6&9\end{pmatrix}=A$ ✓.
@practice
? Is $\begin{pmatrix}2&1\\0&2\end{pmatrix}$ diagonalizable?
= No: $\lambda=2$ has algebraic multiplicity 2 but only one independent eigenvector.
? Is every $3\times3$ matrix with eigenvalues $1,2,3$ diagonalizable?
= Yes: three distinct eigenvalues give three independent eigenvectors.
? A population vector evolves by $\mathbf x_{k+1}=A\mathbf x_k$ where $A$ has eigenvalues $1$ and $0.5$, with $\mathbf v_1=(2,1)$. What happens long-term if $\mathbf x_0$ has a nonzero $\mathbf v_1$-component?
= The $0.5^k$ term dies out, so $\mathbf x_k\to c_1(2,1)$: a steady state in ratio $2:1$.
? Show that if $A=PDP^{-1}$ then $\det A$ is the product of the eigenvalues.
= $\det A=\det P\det D\det P^{-1}=\det D=\lambda_1\cdots\lambda_n$.
@read
MIT 18.06SC — Lecture 22 (diagonalization and powers of A) | https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/

### orthogonality | Orthogonal projections and Gram–Schmidt | 90
In $\mathbb R^n$ the dot product gives lengths and angles. A set of vectors is **orthogonal** if every pair is perpendicular, and **orthonormal** if, in addition, each has length 1.

!thm Coordinates in an orthogonal basis :: If $\{\mathbf u_1,\dots,\mathbf u_k\}$ is an orthogonal basis of $W$, then for $\mathbf y\in W$, $\mathbf y=\sum_i\dfrac{\mathbf y\cdot\mathbf u_i}{\mathbf u_i\cdot\mathbf u_i}\mathbf u_i$ — no row reduction needed.

!thm Orthogonal projection :: For any $\mathbf y$ and subspace $W$ with orthogonal basis $\{\mathbf u_i\}$, $\hat{\mathbf y}=\operatorname{proj}_W\mathbf y=\sum_i\dfrac{\mathbf y\cdot\mathbf u_i}{\mathbf u_i\cdot\mathbf u_i}\mathbf u_i$ is the **closest point** in $W$ to $\mathbf y$, and $\mathbf y-\hat{\mathbf y}\perp W$.

#### Gram–Schmidt
Turn any basis $\mathbf x_1,\dots,\mathbf x_k$ into an orthogonal one:
$$\mathbf v_1=\mathbf x_1,\quad\mathbf v_2=\mathbf x_2-\frac{\mathbf x_2\cdot\mathbf v_1}{\mathbf v_1\cdot\mathbf v_1}\mathbf v_1,\quad\mathbf v_3=\mathbf x_3-\frac{\mathbf x_3\cdot\mathbf v_1}{\mathbf v_1\cdot\mathbf v_1}\mathbf v_1-\frac{\mathbf x_3\cdot\mathbf v_2}{\mathbf v_2\cdot\mathbf v_2}\mathbf v_2,\ \dots$$
Each step subtracts the projection onto what you've built so far. Normalize at the end for an orthonormal basis.

An **orthogonal matrix** $Q$ is square with orthonormal columns: $Q^TQ=I$, so $Q^{-1}=Q^T$. Orthogonal matrices preserve lengths and angles — they are rotations and reflections.

The same ideas work in function spaces with $\langle f,g\rangle=\int_a^bf(x)g(x)\,dx$; this is the foundation of **Fourier series** (see the PDE course).
@example
Apply Gram–Schmidt to $\mathbf x_1=(1,1,0)$, $\mathbf x_2=(1,0,1)$.
@solution
$\mathbf v_1=(1,1,0)$.

$\mathbf v_2=(1,0,1)-\frac{1}{2}(1,1,0)=(\tfrac12,-\tfrac12,1)$, or scaled, $(1,-1,2)$.

Check: $(1,1,0)\cdot(1,-1,2)=0$ ✓. Orthonormal basis: $\frac{1}{\sqrt2}(1,1,0)$, $\frac{1}{\sqrt6}(1,-1,2)$.
@practice
? Project $\mathbf y=(3,4)$ onto the line spanned by $(1,1)$.
= $\frac{7}{2}(1,1)=(3.5,3.5)$.
? Find the distance from $(1,2,3)$ to the plane spanned by $(1,0,0)$ and $(0,1,0)$.
= Projection $(1,2,0)$; distance $\|(0,0,3)\|=3$.
? Show an orthogonal matrix preserves lengths.
= $\|Q\mathbf x\|^2=\mathbf x^TQ^TQ\mathbf x=\mathbf x^T\mathbf x=\|\mathbf x\|^2$.
? Are $\sin x$ and $\cos x$ orthogonal in $C[-\pi,\pi]$ with $\langle f,g\rangle=\int_{-\pi}^\pi fg\,dx$?
= $\int_{-\pi}^\pi\sin x\cos x\,dx=0$ (odd integrand): yes.
@read
MIT 18.06SC — Lectures 15–17 (projections, Gram–Schmidt) | https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/

### least-squares | Least squares and QR | 75
When $A\mathbf x=\mathbf b$ has no solution (too many equations — typical of real data), find the $\hat{\mathbf x}$ that makes $A\hat{\mathbf x}$ as close as possible to $\mathbf b$.

!thm Normal equations :: $\hat{\mathbf x}$ minimizes $\|A\mathbf x-\mathbf b\|$ if and only if $A^TA\hat{\mathbf x}=A^T\mathbf b$. If the columns of $A$ are independent, $A^TA$ is invertible and $\hat{\mathbf x}=(A^TA)^{-1}A^T\mathbf b$.

Why: the closest point to $\mathbf b$ in $\operatorname{Col}A$ is the projection $A\hat{\mathbf x}$, and the error $\mathbf b-A\hat{\mathbf x}$ must be orthogonal to every column, i.e. $A^T(\mathbf b-A\hat{\mathbf x})=\mathbf 0$.

**Line of best fit:** for data $(x_i,y_i)$, fit $y=c_0+c_1x$ by least squares with
$$A=\begin{pmatrix}1&x_1\\\vdots&\vdots\\1&x_m\end{pmatrix},\qquad\mathbf b=\begin{pmatrix}y_1\\\vdots\\y_m\end{pmatrix}.$$
The same template fits parabolas, exponentials (after taking logs) and any model linear in its parameters — this is linear regression.

!key QR factorization :: Gram–Schmidt on the columns gives $A=QR$ with orthonormal $Q$ and upper-triangular $R$. Then the normal equations become $R\hat{\mathbf x}=Q^T\mathbf b$ — more numerically stable than forming $A^TA$.
@example
Find the least-squares line through $(0,1)$, $(1,1)$, $(2,3)$.
@solution
$A=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix}$, $\mathbf b=(1,1,3)$.

$A^TA=\begin{pmatrix}3&3\\3&5\end{pmatrix}$, $A^T\mathbf b=\begin{pmatrix}5\\7\end{pmatrix}$.

Solve: $3c_0+3c_1=5$, $3c_0+5c_1=7$ ⇒ $c_1=1$, $c_0=\tfrac23$. Best line $y=\tfrac23+x$.
@practice
? Find the least-squares solution of $x=1$, $x=3$, $x=5$.
= $A=(1,1,1)^T$: $3\hat x=9$, $\hat x=3$ — the mean.
? Show that if $\mathbf b\in\operatorname{Col}A$, the least-squares solution is an exact solution.
= The projection of $\mathbf b$ is $\mathbf b$ itself, so $A\hat{\mathbf x}=\mathbf b$.
? Fit $y=c_0+c_1x$ to $(-1,0)$, $(0,1)$, $(1,4)$.
= $A^TA=\begin{pmatrix}3&0\\0&2\end{pmatrix}$, $A^T\mathbf b=(5,4)$: $c_0=\tfrac53$, $c_1=2$.
? Why is $A^TA$ invertible when $A$ has independent columns?
= $\operatorname{Nul}(A^TA)=\operatorname{Nul}A=\{\mathbf 0\}$ (shown in the four-subspaces lesson), and $A^TA$ is square.
@read
MIT 18.06SC — Lecture 16 (projection matrices and least squares) | https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/

### spectral | Symmetric matrices and the spectral theorem | 75
Symmetric matrices ($A^T=A$) are the best-behaved matrices in linear algebra — and they are everywhere: Hessians, covariance matrices, the stiffness matrices of engineering.

!thm Spectral theorem :: A real $n\times n$ matrix is symmetric if and only if it is **orthogonally diagonalizable**: $A=QDQ^T$ with $Q$ orthogonal and $D$ real diagonal.

So for symmetric matrices: all eigenvalues are real; eigenvectors for different eigenvalues are orthogonal; and there is always a full orthonormal basis of eigenvectors.

Writing $Q=[\mathbf q_1\cdots\mathbf q_n]$ gives the **spectral decomposition**
$$A=\lambda_1\mathbf q_1\mathbf q_1^T+\cdots+\lambda_n\mathbf q_n\mathbf q_n^T,$$
a sum of projections onto perpendicular directions, weighted by eigenvalues.

#### Quadratic forms
$Q(\mathbf x)=\mathbf x^TA\mathbf x$. In eigenvector coordinates $\mathbf x=Q\mathbf y$, it becomes $\lambda_1y_1^2+\cdots+\lambda_ny_n^2$ — no cross terms (the **principal axes theorem**). $A$ is **positive definite** if $\mathbf x^TA\mathbf x>0$ for all $\mathbf x\ne\mathbf 0$, equivalently all eigenvalues are positive.

This is exactly what the multivariable second-derivative test uses: a critical point is a minimum when the Hessian is positive definite.
@example
Orthogonally diagonalize $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ and describe the curve $2x^2+2xy+2y^2=1$.
@solution
$p(\lambda)=(2-\lambda)^2-1$, eigenvalues $3$ and $1$, with eigenvectors $(1,1)$ and $(1,-1)$ — orthogonal, as promised.

$Q=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $D=\begin{pmatrix}3&0\\0&1\end{pmatrix}$.

In rotated coordinates the curve is $3u^2+v^2=1$: an **ellipse** with semi-axes $1/\sqrt3$ along $(1,1)$ and $1$ along $(1,-1)$.
@practice
? Is $\begin{pmatrix}1&2\\2&1\end{pmatrix}$ positive definite?
= Eigenvalues $3$ and $-1$: no (indefinite).
? Show that eigenvectors of a symmetric matrix for distinct eigenvalues are orthogonal.
= $\lambda_1\mathbf v_1\cdot\mathbf v_2=(A\mathbf v_1)\cdot\mathbf v_2=\mathbf v_1\cdot A\mathbf v_2=\lambda_2\mathbf v_1\cdot\mathbf v_2$, so $(\lambda_1-\lambda_2)\mathbf v_1\cdot\mathbf v_2=0$.
? Show that $A^TA$ is symmetric with nonnegative eigenvalues.
= $(A^TA)^T=A^TA$. If $A^TA\mathbf v=\lambda\mathbf v$ with $\|\mathbf v\|=1$, then $\lambda=\mathbf v^TA^TA\mathbf v=\|A\mathbf v\|^2\ge0$.
? Classify the quadratic form $x^2+4xy+y^2$.
= Its matrix $\begin{pmatrix}1&2\\2&1\end{pmatrix}$ has eigenvalues $3,-1$: indefinite (a saddle).
@read
MIT 18.06SC — Lectures 25–27 (symmetric and positive definite matrices) | https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/

### svd | The singular value decomposition | 90
Not every matrix is diagonalizable, and non-square matrices have no eigenvalues at all. The SVD works for **every** matrix.

!thm Singular value decomposition :: Every $m\times n$ matrix $A$ factors as $A=U\Sigma V^T$, where $U$ ($m\times m$) and $V$ ($n\times n$) are orthogonal and $\Sigma$ ($m\times n$) is zero except for the **singular values** $\sigma_1\ge\sigma_2\ge\cdots\ge\sigma_r>0$ on its diagonal, with $r=\operatorname{rank}A$.

How to find it:
1. The singular values are $\sigma_i=\sqrt{\lambda_i}$, where $\lambda_i$ are the eigenvalues of $A^TA$.
2. The columns $\mathbf v_i$ of $V$ are orthonormal eigenvectors of $A^TA$.
3. For $\sigma_i>0$, $\mathbf u_i=A\mathbf v_i/\sigma_i$; extend to an orthonormal basis of $\mathbb R^m$ if needed.

!key Geometry :: Every linear map is a rotation ($V^T$), then a stretch along perpendicular axes ($\Sigma$), then another rotation ($U$). The unit sphere maps to an ellipsoid with semi-axes $\sigma_i\mathbf u_i$.

Applications:
- **Low-rank approximation** (Eckart–Young): keeping the $k$ largest terms of $A=\sum\sigma_i\mathbf u_i\mathbf v_i^T$ gives the best rank-$k$ approximation — image compression, recommender systems.
- **Principal component analysis**: the top right singular vectors of a centered data matrix are the directions of greatest variance.
- **Pseudoinverse and condition number** $\sigma_1/\sigma_r$, which measures how sensitive $A\mathbf x=\mathbf b$ is to errors.
@example
Find the singular values of $A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$.
@solution
$A^TA=\begin{pmatrix}3&4\\0&5\end{pmatrix}\begin{pmatrix}3&0\\4&5\end{pmatrix}=\begin{pmatrix}25&20\\20&25\end{pmatrix}$.

Eigenvalues: $(25-\lambda)^2=400$, so $\lambda=45$ or $5$.

$\sigma_1=\sqrt{45}=3\sqrt5$, $\sigma_2=\sqrt5$. Check: $\sigma_1\sigma_2=15=|\det A|$ ✓.
@practice
? What are the singular values of an orthogonal matrix?
= All equal to 1, since $Q^TQ=I$.
? Find the singular values of $\begin{pmatrix}1&1\end{pmatrix}$ (a $1\times2$ matrix).
= $A^TA=\begin{pmatrix}1&1\\1&1\end{pmatrix}$ with eigenvalues $2,0$: one singular value $\sqrt2$.
? Explain why the number of nonzero singular values equals the rank.
= $\operatorname{rank}A=\operatorname{rank}A^TA$ (same null space), and the rank of the symmetric matrix $A^TA$ equals its number of nonzero eigenvalues.
? For symmetric positive definite $A$, how are the SVD and the spectral decomposition related?
= They coincide: $U=V=Q$ and $\sigma_i=\lambda_i$.
@read
MIT 18.06SC — Lecture 29 (singular value decomposition) | https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/

# Semester 2: Differential Equations
## Unit 5: First-Order Equations

### de-intro | Differential equations and direction fields | 60
A **differential equation** relates an unknown function to its derivatives. Its **order** is the highest derivative appearing. An **ordinary** differential equation (ODE) has one independent variable; a **partial** one (PDE) has several.

A **solution** on an interval is a function that makes the equation true there. Most ODEs have a whole **family** of solutions; an **initial condition** like $y(t_0)=y_0$ picks one out — an **initial value problem** (IVP).

!def Linear ODE :: An $n$th-order ODE is **linear** if it can be written $a_n(t)y^{(n)}+\cdots+a_1(t)y'+a_0(t)y=g(t)$. Anything else (e.g. $y'=y^2$, $y''+\sin y=0$) is **nonlinear**.

#### Direction fields
For $y'=f(t,y)$, draw at each point $(t,y)$ a short segment of slope $f(t,y)$. Solution curves follow the segments. Without solving anything you can see equilibria, growth, decay and long-term behavior.

#### Euler's method
Step along the direction field: $y_{n+1}=y_n+h\,f(t_n,y_n)$. Error is roughly proportional to the step $h$. Better methods (Runge–Kutta) are covered in Numerical Analysis.
@example
Verify that $y=Ce^{2t}-1$ solves $y'=2y+2$, and find the solution with $y(0)=3$.
@solution
$y'=2Ce^{2t}$ and $2y+2=2Ce^{2t}-2+2=2Ce^{2t}$ ✓.

$y(0)=C-1=3$, so $C=4$: $y=4e^{2t}-1$.
@practice
? Classify $t^2y''+ty'+y=\sin t$ by order and linearity.
= Second order, linear.
? Find all constant solutions of $y'=y(4-y)$.
= $y=0$ and $y=4$.
? Use Euler's method with $h=0.5$ to estimate $y(1)$ for $y'=y$, $y(0)=1$. Compare with the exact value.
= $y_1=1.5$, $y_2=2.25$. Exact $e\approx2.718$ — Euler underestimates for this convex solution.
? For which $r$ is $y=e^{rt}$ a solution of $y''-5y'+6y=0$?
= $r^2-5r+6=0$: $r=2,3$.
@read
Lebl, Notes on Diffy Qs — §0.2, §1.1–1.2 | https://www.jirka.org/diffyqs/

### separable | Separable equations and modeling | 75
An equation $\dfrac{dy}{dt}=g(t)h(y)$ is **separable**. Separate and integrate:
$$\int\frac{dy}{h(y)}=\int g(t)\,dt.$$
Don't forget constant solutions where $h(y)=0$ — they can be lost when dividing.

#### Classic models
- **Exponential growth/decay:** $y'=ky\Rightarrow y=y_0e^{kt}$. Half-life $\ln2/|k|$.
- **Newton's law of cooling:** $T'=-k(T-T_{\text{env}})\Rightarrow T=T_{\text{env}}+(T_0-T_{\text{env}})e^{-kt}$.
- **Logistic growth:** $P'=rP\left(1-\frac PK\right)\Rightarrow P=\dfrac{K}{1+Ae^{-rt}}$, with carrying capacity $K$.

!key Modeling workflow :: (1) Name the quantity and its units. (2) Write "rate of change = rate in − rate out." (3) Solve. (4) Check the answer makes physical sense (signs, limits, units).

**Mixing problems** are the template: a tank of volume $V$ holds $x(t)$ kg of salt; brine at concentration $c$ flows in at rate $r$ and mixed solution leaves at rate $r$. Then $x'=rc-\frac{r}{V}x$.
@example
Solve $y'=ty^2$, $y(0)=1$. Where does the solution exist?
@solution
$\int y^{-2}dy=\int t\,dt\Rightarrow -\frac1y=\frac{t^2}{2}+C$. At $t=0$: $C=-1$.

$y=\dfrac{1}{1-t^2/2}=\dfrac{2}{2-t^2}$.

It blows up at $t=\pm\sqrt2$, so the solution exists only on $(-\sqrt2,\sqrt2)$ — nonlinear equations can "explode in finite time," even with smooth right-hand sides.
@practice
? Solve $y'=y\cos t$, $y(0)=2$.
= $\ln|y|=\sin t+C$: $y=2e^{\sin t}$.
? A radioactive sample loses 10% of its mass in 3 days. Find its half-life.
= $e^{3k}=0.9$, $k=\ln0.9/3$. Half-life $=\ln2/|k|=3\ln2/(-\ln0.9)\approx19.7$ days.
? Coffee at 90°C sits in a 20°C room and cools to 60°C in 10 minutes. When will it reach 40°C?
= $70e^{-10k}=40$, $e^{-10k}=4/7$. Need $70e^{-kt}=20$: $t=10\ln(7/2)/\ln(7/4)\approx22.4$ min.
? A 100 L tank of pure water receives brine with 0.5 kg/L of salt at 4 L/min, and the mixture drains at 4 L/min. Find $x(t)$.
= $x'=2-0.04x$, $x(0)=0$: $x=50(1-e^{-0.04t})$, approaching 50 kg.
@read
Lebl, Notes on Diffy Qs — §1.3, §1.6 | https://www.jirka.org/diffyqs/

### linear-first | First-order linear equations and integrating factors | 75
A first-order linear equation has the standard form
$$y'+p(t)y=g(t).$$

!thm Integrating factor :: Multiply by $\mu(t)=e^{\int p(t)\,dt}$. The left side becomes $(\mu y)'$, so $\mu y=\int\mu g\,dt+C$.

Why it works: $(\mu y)'=\mu y'+\mu'y=\mu y'+\mu p\,y$, since $\mu'=p\mu$.

!warn :: Put the equation in standard form first — the coefficient of $y'$ must be 1. For $ty'+2y=t^2$, divide by $t$ to get $p=2/t$.

The general solution always has the structure **particular + homogeneous**: $y=y_p+Ce^{-\int p}$ — exactly like linear algebraic systems. The homogeneous part often decays, leaving a **steady-state** response to the forcing $g(t)$.
@example
Solve $y'+2y=e^{-t}$, $y(0)=0$.
@solution
$\mu=e^{2t}$. Then $(e^{2t}y)'=e^{2t}e^{-t}=e^{t}$, so $e^{2t}y=e^t+C$ and $y=e^{-t}+Ce^{-2t}$.

$y(0)=1+C=0\Rightarrow C=-1$: $y=e^{-t}-e^{-2t}$.
@practice
? Solve $y'-y=2$, $y(0)=0$.
= $\mu=e^{-t}$; $(e^{-t}y)'=2e^{-t}$; $y=-2+Ce^t$; $C=2$: $y=2e^t-2$.
? Solve $ty'+2y=t^2$ for $t>0$.
= Standard form $y'+\frac2ty=t$, $\mu=t^2$: $(t^2y)'=t^3$, $y=\frac{t^2}{4}+\frac{C}{t^2}$.
? Solve $y'+y=\sin t$ and identify the steady-state solution.
= $y=\tfrac12(\sin t-\cos t)+Ce^{-t}$. Steady state $\tfrac12(\sin t-\cos t)$.
? Show that $y'+p(t)y=0$ has solutions forming a 1-dimensional vector space.
= Every solution is $Ce^{-\int p}$, a multiple of one nonzero function; sums and multiples of solutions are solutions.
@read
Lebl, Notes on Diffy Qs — §1.4 | https://www.jirka.org/diffyqs/

### exact-existence | Exact equations, existence and uniqueness | 75
#### Exact equations
$M(t,y)\,dt+N(t,y)\,dy=0$ is **exact** if there is $F$ with $F_t=M$, $F_y=N$. Then solutions satisfy $F(t,y)=C$. On a rectangle, exactness is equivalent to $M_y=N_t$ — the same test as for conservative vector fields in Calculus III.

#### When do solutions exist, and are they unique?
!thm Picard–Lindelöf (existence and uniqueness) :: If $f$ and $\partial f/\partial y$ are continuous on a rectangle containing $(t_0,y_0)$, then $y'=f(t,y)$, $y(t_0)=y_0$ has a **unique** solution on some interval around $t_0$.

For **linear** equations $y'+p(t)y=g(t)$ the conclusion is stronger: the solution exists on the whole interval where $p$ and $g$ are continuous.

!warn Non-uniqueness :: $y'=y^{1/3}$, $y(0)=0$ has both $y\equiv0$ and $y=\left(\tfrac{2t}{3}\right)^{3/2}$ for $t\ge0$. Here $\partial f/\partial y=\tfrac13y^{-2/3}$ is not continuous at $y=0$.

Uniqueness has a vivid consequence: **solution curves can never cross**. That's what makes phase-plane pictures readable.
@example
Solve $(2ty+3)\,dt+(t^2+4y)\,dy=0$.
@solution
$M_y=2t=N_t$ ✓, so it's exact. $F=\int(2ty+3)\,dt=t^2y+3t+h(y)$; $F_y=t^2+h'(y)=t^2+4y$ ⇒ $h=2y^2$.

Solutions: $t^2y+3t+2y^2=C$.
@practice
? Is $(y\cos t)\,dt+(\sin t+2y)\,dy=0$ exact? Solve it.
= $M_y=\cos t=N_t$. $F=y\sin t+y^2=C$.
? On what interval is the solution of $(t-3)y'+y=\ln t$, $y(1)=2$ guaranteed to exist?
= $p=\frac{1}{t-3}$, $g=\frac{\ln t}{t-3}$ are continuous on $(0,3)$, which contains $t_0=1$.
? Does $y'=\sqrt{y}$, $y(0)=0$ have a unique solution?
= No: $y\equiv0$ and $y=t^2/4$ ($t\ge0$) both work; $\partial f/\partial y$ blows up at $y=0$.
? Explain why two different solutions of $y'=y^2+t$ can never cross.
= $f=y^2+t$ and $f_y=2y$ are continuous everywhere, so through each point passes exactly one solution.
@read
Lebl, Notes on Diffy Qs — §1.2, §1.8 | https://www.jirka.org/diffyqs/

### autonomous | Autonomous equations, equilibria and stability | 60
An **autonomous** equation has the form $y'=f(y)$ — no explicit $t$. Its behavior is captured by a one-dimensional **phase line**.

- **Equilibria** are constants $y^*$ with $f(y^*)=0$.
- Where $f>0$, solutions increase; where $f<0$, they decrease.
- An equilibrium is **stable** (a sink) if nearby solutions approach it, **unstable** (a source) if they move away, and **semi-stable** otherwise.

!thm Linearization test :: If $f'(y^*)<0$, $y^*$ is asymptotically stable; if $f'(y^*)>0$, it is unstable. If $f'(y^*)=0$, look closer.

This is the one-dimensional version of the nonlinear stability analysis at the end of the course.

#### Bifurcations
With a parameter, $y'=f(y;\mu)$, the number or stability of equilibria can change abruptly as $\mu$ crosses a critical value. Example: harvesting a logistic population, $P'=rP(1-P/K)-H$. Above the critical harvest rate $H=rK/4$ the equilibria disappear and the population collapses.
@example
Draw the phase line for $y'=y(y-1)(y-3)$ and classify the equilibria.
@solution
Equilibria $0,1,3$. Sign of $f$: for $y<0$, $(-)(-)(-)<0$; on $(0,1)$, $(+)(-)(-)>0$; on $(1,3)$, $(+)(+)(-)<0$; for $y>3$, positive.

Arrows: down below 0, up on $(0,1)$, down on $(1,3)$, up above 3. So $0$ is unstable, $1$ is **stable**, $3$ is unstable.

Linearization agrees: $f'(y)=3y^2-8y+3$ gives $f'(0)=3>0$, $f'(1)=-2<0$, $f'(3)=6>0$.
@practice
? Classify the equilibria of $y'=y^2-4$.
= $y=-2$: $f'=-4$, stable. $y=2$: $f'=4$, unstable.
? For the logistic equation $P'=P(1-P/10)$, what happens to a solution starting at $P=15$?
= It decreases toward the stable equilibrium $10$.
? Classify $y^*=0$ for $y'=y^2$.
= Semi-stable: solutions below 0 increase toward it, those above move away.
? For $y'=y^2+\mu$, describe how the equilibria change as $\mu$ passes through 0.
= $\mu<0$: two equilibria $\pm\sqrt{-\mu}$ (one stable, one unstable). $\mu=0$: one (semi-stable). $\mu>0$: none. A saddle-node bifurcation.
@read
Lebl, Notes on Diffy Qs — §1.6 | https://www.jirka.org/diffyqs/

## Unit 6: Second-Order Linear Equations

### second-order-homog | Homogeneous equations with constant coefficients | 75
Consider $ay''+by'+cy=0$. The solutions form a **2-dimensional vector space**: if $y_1$, $y_2$ are independent solutions (Wronskian $\ne0$), every solution is $c_1y_1+c_2y_2$.

Try $y=e^{rt}$: you get the **characteristic equation** $ar^2+br+c=0$.

!thm The three cases ::
- Distinct real roots $r_1\ne r_2$: $y=c_1e^{r_1t}+c_2e^{r_2t}$.
- Repeated root $r$: $y=c_1e^{rt}+c_2te^{rt}$.
- Complex roots $\alpha\pm\beta i$: $y=e^{\alpha t}(c_1\cos\beta t+c_2\sin\beta t)$.

The complex case comes from **Euler's formula** $e^{i\theta}=\cos\theta+i\sin\theta$: the real and imaginary parts of $e^{(\alpha+\beta i)t}$ are both real solutions.

!key Reading the roots :: Negative real parts mean decay; positive mean growth. A nonzero imaginary part means oscillation with angular frequency $\beta$. You can predict behavior before solving.

The same idea solves higher-order constant-coefficient equations: each root contributes $e^{rt}$, with extra powers of $t$ for repeated roots.
@example
Solve $y''+2y'+5y=0$, $y(0)=1$, $y'(0)=1$.
@solution
$r^2+2r+5=0$, $r=-1\pm2i$. General solution $y=e^{-t}(c_1\cos2t+c_2\sin2t)$.

$y(0)=c_1=1$. $y'=e^{-t}[(-c_1+2c_2)\cos2t+(-c_2-2c_1)\sin2t]$, so $y'(0)=-1+2c_2=1$ ⇒ $c_2=1$.

$y=e^{-t}(\cos2t+\sin2t)$: a decaying oscillation.
@practice
? Solve $y''-y'-6y=0$.
= $r=3,-2$: $y=c_1e^{3t}+c_2e^{-2t}$.
? Solve $y''+4y'+4y=0$, $y(0)=1$, $y'(0)=0$.
= $r=-2$ (double): $y=(c_1+c_2t)e^{-2t}$; $c_1=1$, $-2+c_2=0$: $y=(1+2t)e^{-2t}$.
? Solve $y''+9y=0$.
= $r=\pm3i$: $y=c_1\cos3t+c_2\sin3t$.
? Find a constant-coefficient equation with solution $te^{-t}$.
= Double root $-1$: $(r+1)^2=r^2+2r+1$, so $y''+2y'+y=0$.
@read
Lebl, Notes on Diffy Qs — §2.1–2.2 | https://www.jirka.org/diffyqs/

### undetermined | Nonhomogeneous equations | 90
For $ay''+by'+cy=g(t)$, the general solution is
$$y=y_h+y_p,$$
the general homogeneous solution plus **any one** particular solution.

#### Undetermined coefficients
When $g$ is a polynomial, exponential, sine/cosine, or a product of these, guess $y_p$ of the same form with unknown coefficients:
- $g=e^{kt}$ → try $Ae^{kt}$;
- $g=$ degree-$n$ polynomial → try a general degree-$n$ polynomial;
- $g=\cos\omega t$ or $\sin\omega t$ → try $A\cos\omega t+B\sin\omega t$.

!warn The resonance rule :: If your guess already solves the homogeneous equation, multiply it by $t$ (or $t^2$ if needed). For $y''-y=e^t$, the guess $Ae^t$ fails; use $Ate^t$.

#### Variation of parameters
Works for any continuous $g$. With $y_1$, $y_2$ independent homogeneous solutions and $W=y_1y_2'-y_1'y_2$, for $y''+py'+qy=g$:
$$y_p=-y_1\int\frac{y_2g}{W}\,dt+y_2\int\frac{y_1g}{W}\,dt.$$
@example
Solve $y''-3y'+2y=4t$.
@solution
Homogeneous: $r=1,2$, so $y_h=c_1e^t+c_2e^{2t}$.

Try $y_p=At+B$: $0-3A+2(At+B)=4t$ ⇒ $2A=4$, $-3A+2B=0$ ⇒ $A=2$, $B=3$.

$y=c_1e^t+c_2e^{2t}+2t+3$.
@practice
? Find a particular solution of $y''+y=e^{2t}$.
= $y_p=Ae^{2t}$: $5A=1$, $y_p=\tfrac15e^{2t}$.
? Find a particular solution of $y''-y=e^t$.
= $e^t$ is homogeneous, so try $Ate^t$: $y_p''-y_p=2Ae^t=e^t$, $A=\tfrac12$. $y_p=\tfrac12te^t$.
? Find a particular solution of $y''+4y=\cos t$.
= $A\cos t+B\sin t$: $3A\cos t+3B\sin t=\cos t$, so $y_p=\tfrac13\cos t$.
? Use variation of parameters to find $y_p$ for $y''+y=\sec t$.
= $y_1=\cos t$, $y_2=\sin t$, $W=1$. $y_p=-\cos t\int\sin t\sec t\,dt+\sin t\int\cos t\sec t\,dt=\cos t\ln|\cos t|+t\sin t$.
@read
Lebl, Notes on Diffy Qs — §2.5 | https://www.jirka.org/diffyqs/

### oscillations | Mechanical vibrations and resonance | 75
A mass $m$ on a spring (constant $k$) with damping $c$ and external force $F(t)$ obeys
$$mx''+cx'+kx=F(t).$$
An RLC circuit, $Lq''+Rq'+q/C=E(t)$, is the same equation in different units.

**Free undamped** ($c=0$, $F=0$): $x=A\cos(\omega_0t-\phi)$ with natural frequency $\omega_0=\sqrt{k/m}$.

**Free damped:** the discriminant $c^2-4mk$ decides the motion.
- $c^2<4mk$: **underdamped** — decaying oscillation.
- $c^2=4mk$: **critically damped** — fastest return without oscillating.
- $c^2>4mk$: **overdamped** — slow, no oscillation.

**Forced, undamped**, $F=F_0\cos\omega t$ with $\omega\ne\omega_0$: the solution is a sum of two oscillations, producing **beats** when $\omega\approx\omega_0$. When $\omega=\omega_0$, the particular solution is $\dfrac{F_0}{2m\omega_0}t\sin\omega_0t$ — amplitude grows without bound: **resonance**.

!key Damped resonance :: With damping, the steady-state amplitude stays bounded but peaks when the forcing frequency is near $\omega_0$ (for light damping). Engineers design structures so that likely forcing frequencies avoid this peak.
@example
A 1 kg mass on a spring with $k=4$ N/m and damping $c=2$ N·s/m is released from $x=1$ at rest. Describe the motion.
@solution
$x''+2x'+4x=0$: $r=-1\pm\sqrt3\,i$. Since $c^2=4<16=4mk$, it's underdamped.

$x=e^{-t}(\cos\sqrt3t+\tfrac{1}{\sqrt3}\sin\sqrt3t)$, using $x(0)=1$ and $x'(0)=-1+\sqrt3c_2=0$.

It oscillates with quasi-frequency $\sqrt3$ inside an envelope that decays like $e^{-t}$.
@practice
? Find the natural frequency and period of $2x''+50x=0$.
= $\omega_0=5$ rad/s, period $2\pi/5$ s.
? For $x''+cx'+9x=0$, which $c$ gives critical damping?
= $c^2=36$: $c=6$.
? Solve $x''+4x=\cos2t$, $x(0)=x'(0)=0$.
= Resonance: $x=\tfrac14t\sin2t$.
? Show $\cos\omega t-\cos\omega_0t=2\sin\frac{(\omega_0-\omega)t}{2}\sin\frac{(\omega_0+\omega)t}{2}$ and explain beats.
= Sum-to-product identity. When $\omega\approx\omega_0$, a fast oscillation is modulated by a slow envelope, so the loudness rises and falls.
@read
Lebl, Notes on Diffy Qs — §2.4, §2.6 | https://www.jirka.org/diffyqs/

## Unit 7: Systems, Transforms and Nonlinear Dynamics

### systems-eigen | Linear systems and eigenvalues | 90
Many interacting quantities lead to a system $\mathbf x'=A\mathbf x$. (Any higher-order equation can also be rewritten as a first-order system: for $y''+py'+qy=0$, set $x_1=y$, $x_2=y'$.)

!thm Eigenvalue method :: If $A\mathbf v=\lambda\mathbf v$, then $\mathbf x(t)=e^{\lambda t}\mathbf v$ solves $\mathbf x'=A\mathbf x$. If $A$ has $n$ independent eigenvectors, the general solution is $\mathbf x=c_1e^{\lambda_1t}\mathbf v_1+\cdots+c_ne^{\lambda_nt}\mathbf v_n$.

This is diagonalization in action: in eigenvector coordinates the system decouples into $n$ separate equations $y_i'=\lambda_iy_i$.

**Complex eigenvalues** $\lambda=\alpha\pm\beta i$ with eigenvector $\mathbf a+i\mathbf b$: the real and imaginary parts of $e^{\lambda t}(\mathbf a+i\mathbf b)$,
$$e^{\alpha t}(\mathbf a\cos\beta t-\mathbf b\sin\beta t),\qquad e^{\alpha t}(\mathbf a\sin\beta t+\mathbf b\cos\beta t),$$
are two real solutions.

**Repeated eigenvalue with one eigenvector:** solutions $e^{\lambda t}\mathbf v$ and $e^{\lambda t}(t\mathbf v+\mathbf w)$, where $(A-\lambda I)\mathbf w=\mathbf v$ (a generalized eigenvector).
@example
Solve $\mathbf x'=\begin{pmatrix}1&1\\4&1\end{pmatrix}\mathbf x$, $\mathbf x(0)=\begin{pmatrix}2\\0\end{pmatrix}$.
@solution
$p(\lambda)=(1-\lambda)^2-4=0$, so $\lambda=3,-1$.

$\lambda=3$: $A-3I=\begin{pmatrix}-2&1\\4&-2\end{pmatrix}$, $\mathbf v_1=(1,2)$. $\lambda=-1$: $A+I=\begin{pmatrix}2&1\\4&2\end{pmatrix}$, $\mathbf v_2=(1,-2)$.

$\mathbf x=c_1e^{3t}(1,2)+c_2e^{-t}(1,-2)$. At $t=0$: $c_1+c_2=2$, $2c_1-2c_2=0$ ⇒ $c_1=c_2=1$.

$\mathbf x(t)=\begin{pmatrix}e^{3t}+e^{-t}\\2e^{3t}-2e^{-t}\end{pmatrix}.$
@practice
? Solve $\mathbf x'=\begin{pmatrix}2&0\\0&-3\end{pmatrix}\mathbf x$.
= $x_1=c_1e^{2t}$, $x_2=c_2e^{-3t}$.
? Write $y''+3y'+2y=0$ as a first-order system and find the eigenvalues.
= $\mathbf x'=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}\mathbf x$; $\lambda^2+3\lambda+2=0$, $\lambda=-1,-2$ — the characteristic roots.
? Find real solutions of $\mathbf x'=\begin{pmatrix}0&1\\-1&0\end{pmatrix}\mathbf x$.
= $\lambda=\pm i$: $\mathbf x=c_1(\cos t,-\sin t)+c_2(\sin t,\cos t)$ — circles.
? Two tanks of 100 L each exchange well-mixed brine at 10 L/min both ways (no inflow or outflow). Write the system for the salt amounts.
= $x_1'=-0.1x_1+0.1x_2$, $x_2'=0.1x_1-0.1x_2$. Eigenvalues $0$ and $-0.2$: the amounts equalize exponentially.
@read
Lebl, Notes on Diffy Qs — §3.3–3.4 | https://www.jirka.org/diffyqs/

### phase-portraits | Phase portraits and stability | 75
For a $2\times2$ system $\mathbf x'=A\mathbf x$, plot solution curves in the $(x_1,x_2)$ **phase plane**. The origin is an equilibrium, and its type depends on the eigenvalues:

- Real, both negative: **stable node** (sink). Both positive: **unstable node** (source).
- Real, opposite signs: **saddle** — unstable; solutions come in along one eigenvector and leave along the other.
- Complex with negative real part: **stable spiral**; positive real part: **unstable spiral**; zero real part: **center** (closed orbits).
- Repeated eigenvalues: proper or improper (degenerate) nodes.

!thm Trace–determinant classification :: With $T=\operatorname{tr}A$ and $D=\det A$: $D<0$ is a saddle; $D>0$ and $T^2>4D$ is a node; $D>0$ and $T^2<4D$ is a spiral (or a center if $T=0$). Stable if $T<0$, unstable if $T>0$.

!key :: The origin is asymptotically stable exactly when **every eigenvalue has negative real part**. This is the condition engineers check for control systems.

To sketch: draw the eigenvector lines (for real eigenvalues), mark arrows by the sign of each eigenvalue, then fill in curves that respect them. Remember that trajectories can't cross.
@example
Classify the origin for $\mathbf x'=\begin{pmatrix}-1&-4\\1&-1\end{pmatrix}\mathbf x$ and find the direction of rotation.
@solution
$T=-2$, $D=1+4=5$, $T^2-4D=4-20<0$: a **stable spiral** (eigenvalues $-1\pm2i$).

At $(1,0)$ the velocity is $(-1,1)$, which points up and to the left — so trajectories turn **counterclockwise** as they spiral inward.
@practice
? Classify the origin for $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.
= Eigenvalues 3, 1: unstable node.
? Classify the origin for $A=\begin{pmatrix}1&2\\3&0\end{pmatrix}$.
= $D=-6<0$: saddle.
? Classify the origin for $A=\begin{pmatrix}0&2\\-8&0\end{pmatrix}$.
= $T=0$, $D=16$: center (eigenvalues $\pm4i$).
? For which $c$ is the origin of $x''+cx'+4x=0$ (as a system) a stable spiral?
= Matrix $\begin{pmatrix}0&1\\-4&-c\end{pmatrix}$: $T=-c$, $D=4$. Need $c>0$ and $c^2<16$: $0<c<4$.
@read
Lebl, Notes on Diffy Qs — §3.5 | https://www.jirka.org/diffyqs/

### matrix-exponential | The matrix exponential | 75
For a scalar equation $x'=ax$ the solution is $e^{at}x_0$. The same formula works for systems once we define
$$e^{At}=I+At+\frac{(At)^2}{2!}+\frac{(At)^3}{3!}+\cdots$$
The series always converges.

!thm Solution of linear systems :: $\mathbf x(t)=e^{At}\mathbf x_0$ is the unique solution of $\mathbf x'=A\mathbf x$, $\mathbf x(0)=\mathbf x_0$. Its columns form a **fundamental matrix**.

Computing it:
- If $A=PDP^{-1}$, then $e^{At}=Pe^{Dt}P^{-1}$, and $e^{Dt}$ is diagonal with entries $e^{\lambda_it}$.
- If $N$ is **nilpotent** ($N^k=0$), the series stops: $e^{Nt}=I+Nt+\cdots+\frac{(Nt)^{k-1}}{(k-1)!}$.
- If $AB=BA$, then $e^{A+B}=e^Ae^B$ (**false** in general without commuting).

**Nonhomogeneous systems** $\mathbf x'=A\mathbf x+\mathbf f(t)$ are solved by the matrix version of the integrating factor (variation of parameters):
$$\mathbf x(t)=e^{At}\mathbf x_0+\int_0^te^{A(t-s)}\mathbf f(s)\,ds.$$
@example
Compute $e^{At}$ for $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$.
@solution
$A=2I+N$ with $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $N^2=0$, and $2I$ commutes with $N$.

$e^{At}=e^{2t}e^{Nt}=e^{2t}(I+Nt)=e^{2t}\begin{pmatrix}1&t\\0&1\end{pmatrix}.$

The $te^{2t}$ entry is the matrix version of the "multiply by $t$" rule for repeated roots.
@practice
? Compute $e^{At}$ for $A=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.
= $\begin{pmatrix}e^t&0\\0&e^{-t}\end{pmatrix}$.
? Compute $e^{At}$ for $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.
= $\begin{pmatrix}\cos t&-\sin t\\\sin t&\cos t\end{pmatrix}$ — rotation by angle $t$.
? Show $\frac{d}{dt}e^{At}=Ae^{At}$ by differentiating the series.
= Termwise: $\frac{d}{dt}\sum\frac{A^kt^k}{k!}=\sum_{k\ge1}\frac{A^kt^{k-1}}{(k-1)!}=A\sum_{j\ge0}\frac{A^jt^j}{j!}$.
? Find $\det e^{At}$ for $A$ with trace $T$.
= $\det e^{At}=e^{Tt}$ (product of $e^{\lambda_it}$), so $e^{At}$ is always invertible.
@read
Lebl, Notes on Diffy Qs — §3.8 | https://www.jirka.org/diffyqs/

### laplace | The Laplace transform | 90
!def Laplace transform :: $\mathcal L\{f\}(s)=F(s)=\displaystyle\int_0^\infty e^{-st}f(t)\,dt$, for $s$ large enough that the integral converges.

The key property turns calculus into algebra:
$$\mathcal L\{f'\}=sF(s)-f(0),\qquad\mathcal L\{f''\}=s^2F(s)-sf(0)-f'(0).$$

Basic transforms: $\mathcal L\{1\}=\frac1s$, $\mathcal L\{t^n\}=\frac{n!}{s^{n+1}}$, $\mathcal L\{e^{at}\}=\frac{1}{s-a}$, $\mathcal L\{\sin bt\}=\frac{b}{s^2+b^2}$, $\mathcal L\{\cos bt\}=\frac{s}{s^2+b^2}$.

!thm Shift theorems :: $\mathcal L\{e^{at}f(t)\}=F(s-a)$, and $\mathcal L\{u(t-c)f(t-c)\}=e^{-cs}F(s)$, where $u$ is the unit step.

**Method for IVPs:** transform the equation, solve the algebraic equation for $Y(s)$, use partial fractions, then invert using the table.

Laplace transforms shine with **discontinuous or impulsive forcing**: switches turned on at time $c$ (step functions) and hammer blows (the Dirac delta, $\mathcal L\{\delta(t-c)\}=e^{-cs}$). The **convolution** theorem $\mathcal L\{f*g\}=FG$ expresses any response as the input convolved with the impulse response.
@example
Solve $y''-3y'+2y=e^{3t}$, $y(0)=0$, $y'(0)=0$.
@solution
Transform: $(s^2-3s+2)Y=\frac{1}{s-3}$, so $Y=\dfrac{1}{(s-1)(s-2)(s-3)}$.

Partial fractions: $Y=\dfrac{1/2}{s-1}-\dfrac{1}{s-2}+\dfrac{1/2}{s-3}$.

Invert: $y=\tfrac12e^t-e^{2t}+\tfrac12e^{3t}$. Check $y(0)=0$ ✓.
@practice
? Compute $\mathcal L\{e^{2t}\sin3t\}$.
= $\frac{3}{(s-2)^2+9}$.
? Find $\mathcal L^{-1}\left\{\frac{s+1}{s^2+4}\right\}$.
= $\cos2t+\tfrac12\sin2t$.
? Solve $y'+y=1$, $y(0)=0$ with Laplace transforms.
= $(s+1)Y=\frac1s$, $Y=\frac1s-\frac{1}{s+1}$, $y=1-e^{-t}$.
? Find $\mathcal L\{u(t-2)\}$.
= $\frac{e^{-2s}}{s}$.
@read
Lebl, Notes on Diffy Qs — Chapter 6 | https://www.jirka.org/diffyqs/

### nonlinear | Nonlinear systems and linearization | 90
Most real systems are nonlinear: $\mathbf x'=\mathbf F(\mathbf x)$. We usually can't solve them, but we can understand them near equilibria.

!thm Linearization :: Near an equilibrium $\mathbf x^*$ ($\mathbf F(\mathbf x^*)=\mathbf 0$), $\mathbf x'\approx J(\mathbf x-\mathbf x^*)$, where $J$ is the Jacobian matrix of $\mathbf F$ at $\mathbf x^*$. If $J$ has no eigenvalue with zero real part (a **hyperbolic** equilibrium), the nonlinear system looks like its linearization near $\mathbf x^*$ — same type and stability (Hartman–Grobman).

Centers are the delicate case: a linear center may become a slow spiral in the nonlinear system.

#### Two famous models
- **Predator–prey (Lotka–Volterra):** $x'=ax-bxy$, $y'=-cy+dxy$. The coexistence equilibrium is a linear center, and in fact orbits are closed: populations cycle.
- **Pendulum:** $\theta''+\frac gL\sin\theta=0$. Equilibria at $\theta=0$ (center — swinging) and $\theta=\pi$ (saddle — balancing upside down). Add friction and $\theta=0$ becomes a stable spiral.

**Nullclines** (curves where $x'=0$ or $y'=0$) cut the plane into regions where the direction of motion is easy to read, and their intersections are the equilibria.

Beyond: **limit cycles** (isolated periodic orbits, e.g. the van der Pol oscillator) and, in three or more dimensions, **chaos** (the Lorenz system).
@example
Find and classify the equilibria of $x'=x(3-x-y)$, $y'=y(2-x-y)$ (competing species).
@solution
Equilibria: $(0,0)$, $(0,2)$, $(3,0)$. (Coexistence would need $x+y=3$ and $x+y=2$ at once — impossible.)

$J=\begin{pmatrix}3-2x-y&-x\\-y&2-x-2y\end{pmatrix}$.

$(0,0)$: $\operatorname{diag}(3,2)$, unstable node. $(0,2)$: $\begin{pmatrix}1&0\\-2&-2\end{pmatrix}$, eigenvalues $1,-2$, saddle. $(3,0)$: $\begin{pmatrix}-3&-3\\0&-1\end{pmatrix}$, eigenvalues $-3,-1$, **stable node**.

Species $x$ wins: almost every solution with $x(0)>0$ approaches $(3,0)$ — competitive exclusion.
@practice
? Linearize $x'=y$, $y'=-\sin x$ at $(0,0)$ and at $(\pi,0)$.
= $J=\begin{pmatrix}0&1\\-\cos x&0\end{pmatrix}$: at $(0,0)$, eigenvalues $\pm i$ (center); at $(\pi,0)$, $\pm1$ (saddle).
? Find the nonzero equilibrium of $x'=x-xy$, $y'=-y+xy$.
= $(1,1)$.
? Linearize the system in the previous problem at $(1,1)$.
= $J=\begin{pmatrix}1-y&-x\\y&-1+x\end{pmatrix}=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$: a linear center ($\pm i$).
? Why can't linearization alone decide the stability of an equilibrium whose linearization is a center?
= Center eigenvalues have zero real part (non-hyperbolic); small nonlinear terms can turn closed orbits into slowly growing or decaying spirals.
@read
Lebl, Notes on Diffy Qs — Chapter 8 | https://www.jirka.org/diffyqs/
3Blue1Brown — Differential equations | https://www.3blue1brown.com/topics/differential-equations

### series-solutions | Power series solutions | 75
Equations with variable coefficients, like Airy's equation $y''-ty=0$ or Legendre's equation, usually have no elementary solutions. Instead we look for **power series** solutions
$$y=\sum_{n=0}^\infty a_nt^n.$$

!thm Existence near an ordinary point :: If $p$ and $q$ are analytic at $t_0$, then every solution of $y''+p(t)y'+q(t)y=0$ is analytic at $t_0$, with radius of convergence at least the distance from $t_0$ to the nearest singularity of $p$ or $q$ (in the complex plane).

**Method:** substitute the series, shift indices so every sum involves $t^n$, and set each coefficient to zero to get a **recurrence relation** for $a_n$. The free constants $a_0=y(0)$ and $a_1=y'(0)$ produce the two independent solutions.

Near a **regular singular point** (e.g. $t=0$ for Bessel's equation $t^2y''+ty'+(t^2-\nu^2)y=0$) use the **Frobenius method**: $y=t^r\sum a_nt^n$, with $r$ determined by the indicial equation. Bessel functions describe vibrating drums and heat flow in cylinders.
@example
Solve $y''+y=0$ by power series and recognize the answer.
@solution
$y''=\sum_{n\ge0}(n+2)(n+1)a_{n+2}t^n$. Then $y''+y=0$ gives $(n+2)(n+1)a_{n+2}+a_n=0$, i.e. $a_{n+2}=-\dfrac{a_n}{(n+2)(n+1)}$.

Even terms: $a_2=-\frac{a_0}{2!}$, $a_4=\frac{a_0}{4!}$, …; odd terms: $a_3=-\frac{a_1}{3!}$, …

$y=a_0\left(1-\frac{t^2}{2!}+\frac{t^4}{4!}-\cdots\right)+a_1\left(t-\frac{t^3}{3!}+\cdots\right)=a_0\cos t+a_1\sin t.$
@practice
? Find the recurrence for $y'=y$ and solve it.
= $(n+1)a_{n+1}=a_n$, so $a_n=a_0/n!$ and $y=a_0e^t$.
? Find the recurrence for Airy's equation $y''=ty$.
= $a_2=0$ and $(n+2)(n+1)a_{n+2}=a_{n-1}$ for $n\ge1$.
? What is the guaranteed radius of convergence for series solutions of $(1+t^2)y''+y=0$ about $t=0$?
= $q=\frac{1}{1+t^2}$ has singularities at $\pm i$, distance 1: radius at least 1.
? Find the first three nonzero terms of the solution of $y''-ty=0$ with $y(0)=1$, $y'(0)=0$.
= $a_0=1$, $a_3=\frac{1}{6}$, $a_6=\frac{a_3}{30}=\frac{1}{180}$: $y=1+\frac{t^3}{6}+\frac{t^6}{180}+\cdots$.
@read
Lebl, Notes on Diffy Qs — Chapter 7 | https://www.jirka.org/diffyqs/
`
});
