/* Semester courses, part 2: Topology, Partial Differential Equations, Numerical Analysis */
LEMMA.addCourse({
id: 'topology', order: 8, symbol: 'T', title: 'Topology', area: 'Geometry & Topology', level: 'Advanced', length: 'Semester', weeks: 14, hours: 7,
short: 'Topological spaces, continuity, connectedness and compactness, then homotopy, the fundamental group and the classification of surfaces.',
description: String.raw`Topology studies the properties of shapes that survive stretching and bending — the mathematics of "nearness" without distance. The first half develops **point-set topology**: open sets, bases, subspaces, products and quotients, continuity and homeomorphism, connectedness, compactness and separation. The second half is an introduction to **algebraic topology**: homotopy, the fundamental group, covering spaces, the fundamental group of the circle (with the Brouwer fixed-point theorem as a payoff), and the classification of surfaces.`,
prereqs: ['proofs-analysis'],
outcomes: ['Work with topologies, bases, subspace, product and quotient topologies', 'Prove continuity and identify homeomorphisms', 'Prove and apply facts about connectedness and compactness', 'Compute fundamental groups of basic spaces', 'Use covering spaces to show $\\pi_1(S^1)\\cong\\mathbb Z$ and prove Brouwer\u2019s theorem in dimension 2', 'Classify closed surfaces using orientability and Euler characteristic'],
resources: [
 { t: 'Morris, Topology Without Tears (free)', u: 'https://www.topologywithouttears.net/', d: 'Gentle free text for the point-set half.' },
 { t: 'Lebl, Basic Analysis — Chapter 7 (metric spaces)', u: 'https://www.jirka.org/ra/', d: 'A bridge from analysis to topology.' }
],
text: String.raw`
## Unit 1: Point-Set Topology

### topological-spaces | Topological spaces | 60
In analysis, open sets were defined using distance. Topology takes the open sets themselves as the basic data.

!def Topology :: A **topology** on a set $X$ is a collection $\mathcal T$ of subsets ("open sets") such that: (1) $\varnothing,X\in\mathcal T$; (2) any union of open sets is open; (3) any **finite** intersection of open sets is open.

Examples:
- **Metric topology:** in a metric space, $U$ is open if it contains a ball around each of its points. ($\mathbb R^n$ with its usual topology.)
- **Discrete topology:** every subset is open. **Indiscrete:** only $\varnothing$ and $X$.
- **Cofinite topology:** open sets are $\varnothing$ and complements of finite sets.

A set is **closed** if its complement is open. Different metrics can give the same topology (Euclidean and taxicab distances on $\mathbb R^2$ do), so topology forgets the exact distances and remembers only nearness.

!key :: Many notions you know — convergence, continuity, compactness — only ever needed open sets. Rephrase them in those terms and they work in any topological space.

!warn :: In general spaces sequences can misbehave. In the indiscrete topology, every sequence converges to every point — limits need not be unique. Separation axioms (later) restore order.
@example
List all topologies on $X=\{a,b\}$.
@solution
Every topology contains $\varnothing$ and $X$. The choices are which of $\{a\},\{b\}$ to include:

- $\{\varnothing,X\}$ (indiscrete);
- $\{\varnothing,\{a\},X\}$;
- $\{\varnothing,\{b\},X\}$;
- $\{\varnothing,\{a\},\{b\},X\}$ (discrete).

All four satisfy the axioms: there are 4 topologies.
@practice
? Is $\{\varnothing,\{1\},\{2\},\{1,2,3\}\}$ a topology on $\{1,2,3\}$?
= No: $\{1\}\cup\{2\}=\{1,2\}$ is missing.
? In the cofinite topology on $\mathbb Z$, is $\mathbb N$ open?
= No: its complement (the non-positive integers) is infinite.
? Show that in any topological space, finite unions of closed sets are closed.
= Complements: $(F_1\cup F_2)^c=F_1^c\cap F_2^c$, a finite intersection of open sets.
? In the discrete topology, which sequences converge?
= Only eventually constant ones: $\{x\}$ is open, so a sequence converging to $x$ must eventually equal $x$.
@read
Morris, Topology Without Tears — Chapter 1 | https://www.topologywithouttears.net/

### bases-subspace | Bases, subspaces, closure and interior | 75
!def Basis :: A collection $\mathcal B$ of open sets is a **basis** if every open set is a union of members of $\mathcal B$. Open intervals form a basis for $\mathbb R$; open balls (or open boxes) for $\mathbb R^n$.

A collection $\mathcal B$ of subsets is a basis for **some** topology iff it covers $X$ and, whenever $x\in B_1\cap B_2$, there is $B_3\in\mathcal B$ with $x\in B_3\subseteq B_1\cap B_2$.

!def Subspace topology :: For $A\subseteq X$, the open sets of $A$ are $U\cap A$ for $U$ open in $X$.

So $[0,1)$ is open as a subset of $[0,1]$, even though it isn't open in $\mathbb R$. "Open" always means "open in a particular space."

Closure, interior and boundary:
- **Interior** $A^\circ$: the largest open set inside $A$.
- **Closure** $\bar A$: the smallest closed set containing $A$. A point $x$ is in $\bar A$ iff every open set containing $x$ meets $A$.
- **Boundary** $\partial A=\bar A\setminus A^\circ$.

$A$ is **dense** if $\bar A=X$: $\mathbb Q$ is dense in $\mathbb R$.
@example
In $\mathbb R$, find the interior, closure and boundary of $A=[0,1)\cup\{2\}$ and of $\mathbb Q$.
@solution
$A$: interior $(0,1)$; closure $[0,1]\cup\{2\}$; boundary $\{0,1,2\}$.

$\mathbb Q$: interior $\varnothing$ (every interval contains irrationals); closure $\mathbb R$ (density); boundary $\mathbb R$.
@practice
? Is $[2,3]$ open in the subspace $X=[0,1]\cup[2,3]$ of $\mathbb R$?
= Yes: $[2,3]=(1.5,4)\cap X$. (It is also closed in $X$.)
? Show that the half-open intervals $[a,b)$ form a basis for a topology on $\mathbb R$.
= They cover $\mathbb R$, and the intersection of two such intervals is again one (or empty).
? Find the closure of $\{1/n:n\in\mathbb N\}$ in $\mathbb R$.
= $\{1/n\}\cup\{0\}$.
? Prove $x\in\bar A$ iff every open $U\ni x$ meets $A$.
= If some open $U\ni x$ misses $A$, then $U^c$ is a closed set containing $A$ but not $x$, so $x\notin\bar A$. Conversely, if $x\notin\bar A$, then $(\bar A)^c$ is open, contains $x$ and misses $A$.
@read
Morris, Topology Without Tears — Chapters 2–3 | https://www.topologywithouttears.net/

### continuity-homeo | Continuous maps and homeomorphisms | 60
!def Continuity :: $f:X\to Y$ is continuous if $f^{-1}(V)$ is open in $X$ for every open $V\subseteq Y$.

For metric spaces this is equivalent to the $\varepsilon$–$\delta$ definition. Equivalent forms: preimages of closed sets are closed; $f(\bar A)\subseteq\overline{f(A)}$; it suffices to check preimages of basis sets.

!def Homeomorphism :: A bijection $f:X\to Y$ such that both $f$ and $f^{-1}$ are continuous. Then $X\cong Y$ — topologically the same space.

Classic homeomorphisms: $(0,1)\cong\mathbb R$; a coffee mug $\cong$ a donut (torus); the sphere minus a point $\cong\mathbb R^2$ (stereographic projection); any two open intervals.

!warn :: A continuous bijection need not be a homeomorphism. $f:[0,2\pi)\to S^1$, $f(t)=(\cos t,\sin t)$ is a continuous bijection, but its inverse tears the circle at $(1,0)$.

**Topological invariants** — properties preserved by homeomorphisms — are how we prove spaces are *different*: connectedness, compactness, number of components, the fundamental group, Euler characteristic.
@example
Show that the open interval $(-1,1)$ is homeomorphic to $\mathbb R$.
@solution
$f(x)=\dfrac{x}{1-x^2}$ is continuous on $(-1,1)$, strictly increasing ($f'=\frac{1+x^2}{(1-x^2)^2}>0$), and tends to $\pm\infty$ at $\pm1$. So it is a bijection onto $\mathbb R$; its inverse is continuous (a continuous strictly monotone function on an interval has a continuous inverse). Alternatively $x\mapsto\tan(\pi x/2)$ works.
@practice
? Is every function from a discrete space continuous?
= Yes: every preimage is open.
? Is the identity map from $(\mathbb R,\text{discrete})$ to $(\mathbb R,\text{usual})$ continuous? A homeomorphism?
= Continuous (everything is open in the domain); not a homeomorphism (its inverse isn't continuous).
? Are $[0,1]$ and $(0,1)$ homeomorphic?
= No: $[0,1]$ is compact and $(0,1)$ isn't.
? Show that $f:X\to Y$ is continuous iff preimages of closed sets are closed.
= $f^{-1}(Y\setminus C)=X\setminus f^{-1}(C)$.
@read
Morris, Topology Without Tears — Chapter 4 | https://www.topologywithouttears.net/

### product-quotient | Product and quotient topologies | 75
#### Products
The **product topology** on $X\times Y$ has basis the "boxes" $U\times V$ with $U,V$ open. It is the coarsest topology making the projections continuous, and $f=(f_1,f_2):Z\to X\times Y$ is continuous iff both components are. $\mathbb R\times\mathbb R$ is $\mathbb R^2$; $S^1\times S^1$ is the **torus**.

#### Quotients
Given a surjection $q:X\to Y$, the **quotient topology** declares $V\subseteq Y$ open iff $q^{-1}(V)$ is open in $X$. Most often $Y=X/\!\sim$ for an equivalence relation, with $q$ sending each point to its class: we **glue** equivalent points.

!thm Universal property :: A map $g:X/\!\sim\ \to Z$ is continuous iff $g\circ q$ is continuous.

Gluing constructions:
- $[0,1]/(0\sim1)\cong S^1$.
- A square with opposite edges glued (same direction) is the **torus**.
- Glue one pair of opposite edges with a twist: the **Möbius band**.
- Both pairs, one twisted: the **Klein bottle** (cannot sit in $\mathbb R^3$ without self-intersection).
- Identify antipodal points of $S^2$: the **real projective plane** $\mathbb{RP}^2$.

Pictures of squares with labelled, arrowed edges are the standard language for surfaces.
@example
Show that $[0,1]/(0\sim1)$ is homeomorphic to the circle $S^1$.
@solution
$g(t)=(\cos2\pi t,\sin2\pi t)$ is continuous from $[0,1]$ onto $S^1$ and identifies exactly $0$ and $1$. So it induces a continuous bijection $\bar g:[0,1]/\!\sim\ \to S^1$.

The quotient is compact (image of the compact $[0,1]$) and $S^1$ is Hausdorff, and a continuous bijection from a compact space to a Hausdorff space is a homeomorphism (see the compactness lesson).
@practice
? What space is $\mathbb R/\mathbb Z$ (with $x\sim x+n$)?
= A circle.
? What do you get by gluing all points of the boundary circle of a closed disk to a single point?
= The sphere $S^2$.
? Is the projection $p:X\times Y\to X$ an open map?
= Yes: the image of a basic box $U\times V$ ($V\neq\varnothing$) is $U$, and images of unions are unions.
? Describe the torus as a product and as a quotient.
= $S^1\times S^1$; and the square $[0,1]^2$ with $(0,y)\sim(1,y)$, $(x,0)\sim(x,1)$.
@read
Morris, Topology Without Tears — Chapters 8 and 11 (products, quotients) | https://www.topologywithouttears.net/

### connectedness | Connectedness | 75
!def Connected :: $X$ is **connected** if it cannot be written as a union of two disjoint nonempty open sets. Equivalently, the only subsets that are both open and closed are $\varnothing$ and $X$.

!thm Intervals are connected :: The connected subsets of $\mathbb R$ are exactly the intervals.

The proof uses the completeness of $\mathbb R$ — the same argument as the intermediate value theorem.

!thm Continuous images :: If $f:X\to Y$ is continuous and $X$ is connected, then $f(X)$ is connected.

With intervals, this **is** the intermediate value theorem.

!def Path-connected :: Any two points can be joined by a continuous path $\gamma:[0,1]\to X$. Path-connected implies connected; the converse fails for the **topologist's sine curve** $\{(x,\sin\frac1x):x>0\}\cup(\{0\}\times[-1,1])$.

**Components:** the maximal connected subsets; they partition $X$ and are invariants.

!key Cut-point arguments :: $\mathbb R\not\cong\mathbb R^2$, because removing a point disconnects $\mathbb R$ but not $\mathbb R^2$. Similarly a circle is not homeomorphic to an interval.
@example
Show that $\mathbb Q$ is not connected.
@solution
$\mathbb Q=\big(\mathbb Q\cap(-\infty,\sqrt2)\big)\cup\big(\mathbb Q\cap(\sqrt2,\infty)\big)$: two disjoint, nonempty sets, each open in the subspace topology. So $\mathbb Q$ is disconnected — in fact its only connected subsets are single points ("totally disconnected").
@practice
? Is $S^1$ homeomorphic to $[0,1]$?
= No: removing an interior point disconnects $[0,1]$, but removing any point leaves $S^1$ connected.
? Show the letters "T" and "O" are not homeomorphic.
= Removing the junction point of T leaves 3 components; removing any point of O leaves 1.
? Prove that a continuous $f:[0,1]\to\mathbb Q$ is constant.
= Its image is connected in $\mathbb Q$, hence a single point.
? Is the union of two overlapping connected sets connected?
= Yes: if they share a point, any separation of the union would separate one of the two sets.
@read
Morris, Topology Without Tears — Chapter 5 | https://www.topologywithouttears.net/

### compactness | Compactness | 75
!def Compact :: $X$ is compact if every open cover of $X$ has a finite subcover.

In metric spaces this is equivalent to **sequential compactness** (every sequence has a convergent subsequence). In $\mathbb R^n$, compact = closed and bounded (Heine–Borel). In general spaces, closed and bounded is meaningless and only the cover definition works.

!thm Basic facts :: (1) Continuous images of compact spaces are compact. (2) Closed subsets of compact spaces are compact. (3) Compact subsets of Hausdorff spaces are closed. (4) **Tychonoff:** products of compact spaces are compact.

!thm Compact-to-Hausdorff :: A continuous bijection from a compact space onto a Hausdorff space is a homeomorphism.

*Proof.* For closed $C\subseteq X$: $C$ is compact, so $f(C)$ is compact, hence closed in the Hausdorff space $Y$. So $f$ maps closed sets to closed sets, which says $f^{-1}$ is continuous. ∎

This is how we verify quotient constructions like $[0,1]/(0\sim1)\cong S^1$ without fuss.

**Extreme value theorem, general form:** a continuous real-valued function on a compact space attains a maximum and minimum.
@example
Show that the closed unit ball in the space $\ell^\infty$ of bounded sequences (sup metric) is closed and bounded but not compact.
@solution
Let $e_n$ be the sequence with 1 in position $n$ and 0 elsewhere. Each $e_n$ is in the unit ball, and $d(e_m,e_n)=1$ for $m\ne n$.

So no subsequence is Cauchy, let alone convergent: the ball is not (sequentially) compact. Heine–Borel is special to finite dimensions.
@practice
? Is $\{(x,y):x^2+y^2\le1,\ y\ge0\}$ compact?
= Yes: closed and bounded in $\mathbb R^2$.
? Is $\mathbb R$ with the cofinite topology compact?
= Yes: any open set covers all but finitely many points; pick one more set for each of those.
? Prove: a continuous $f$ from a compact space to $\mathbb R$ is bounded.
= The cover $\{f^{-1}(-n,n)\}$ has a finite subcover.
? Is $S^1$ compact? Is $S^1\times S^1$?
= Yes (closed and bounded in $\mathbb R^2$); yes (product of compact spaces).
@read
Morris, Topology Without Tears — Chapter 7 | https://www.topologywithouttears.net/

### separation | Separation axioms and metrizability | 60
How well can open sets tell points apart?

- **T₁:** single points are closed.
- **Hausdorff (T₂):** distinct points have disjoint open neighborhoods. Limits of sequences are then unique.
- **Regular:** a point and a disjoint closed set can be separated by open sets.
- **Normal:** two disjoint closed sets can be separated.

Every metric space is normal (hence Hausdorff); compact Hausdorff spaces are normal.

!thm Urysohn's lemma :: In a normal space, for disjoint closed $A,B$ there is a continuous $f:X\to[0,1]$ with $f=0$ on $A$ and $f=1$ on $B$.

!thm Urysohn metrization theorem :: A second-countable (countable basis), regular Hausdorff space is metrizable.

So for most spaces met in practice, there is a metric generating the topology — but the topology is the essential structure.

Non-Hausdorff example: the **line with two origins** ($\mathbb R$ with the point 0 doubled) — every neighborhood of one origin meets every neighborhood of the other.

**Tietze extension:** a continuous real function on a closed subset of a normal space extends to the whole space.
@example
Show that the cofinite topology on an infinite set is T₁ but not Hausdorff.
@solution
T₁: the complement of $\{x\}$ is cofinite, hence open, so $\{x\}$ is closed.

Not Hausdorff: nonempty open sets have finite complements, so two of them cannot be disjoint (their union of complements is finite, but $X$ is infinite). No two points can be separated.
@practice
? Is every metric space Hausdorff?
= Yes: balls of radius $d(x,y)/2$ around $x$ and $y$ are disjoint.
? In a Hausdorff space, show a convergent sequence has a unique limit.
= If $x_n\to x$ and $x_n\to y\ne x$, take disjoint neighborhoods; the sequence is eventually in both — impossible.
? Is the indiscrete topology on a set with 2 or more points T₁?
= No: single points aren't closed.
? Give a T₁ space where sequences can have two limits.
= The cofinite topology on $\mathbb N$: the sequence $1,2,3,\dots$ converges to every point.
@read
Morris, Topology Without Tears — Chapters 6 and 10 | https://www.topologywithouttears.net/

## Unit 2: Algebraic Topology

### homotopy | Homotopy and the fundamental group | 90
!def Homotopy of paths :: Two paths $\alpha,\beta:[0,1]\to X$ with the same endpoints are **homotopic** ($\alpha\simeq\beta$) if there is a continuous $H:[0,1]\times[0,1]\to X$ with $H(s,0)=\alpha(s)$, $H(s,1)=\beta(s)$, and endpoints fixed throughout.

Think of continuously deforming one path into the other.

!def Fundamental group :: Fix a base point $x_0$. $\pi_1(X,x_0)$ is the set of homotopy classes of **loops** at $x_0$, with the operation "traverse $\alpha$, then $\beta$" (concatenation $\alpha\cdot\beta$).

It is a group: the identity is the constant loop, and the inverse of $\alpha$ is $\alpha$ traversed backwards. For path-connected $X$, the group doesn't depend on $x_0$ (up to isomorphism).

!thm Functoriality :: A continuous $f:(X,x_0)\to(Y,y_0)$ induces a homomorphism $f_*:\pi_1(X)\to\pi_1(Y)$, and homeomorphic spaces have isomorphic fundamental groups. More generally, **homotopy equivalent** spaces do.

Examples:
- Convex subsets of $\mathbb R^n$ (and any contractible space): trivial group — **simply connected**.
- $S^n$ for $n\ge2$: trivial.
- $S^1$: $\mathbb Z$ (next lesson). The integer counts how many times the loop winds around.
- $\mathbb R^2\setminus\{0\}\simeq S^1$: $\mathbb Z$.
- Torus: $\mathbb Z\times\mathbb Z$. Figure eight: the free group on two generators (non-abelian!).
@example
Show that every loop in $\mathbb R^n$ is homotopic to the constant loop.
@solution
Given a loop $\alpha$ at $x_0$, define $H(s,t)=(1-t)\alpha(s)+tx_0$ — the **straight-line homotopy**.

$H$ is continuous, $H(s,0)=\alpha(s)$, $H(s,1)=x_0$, and $H(0,t)=H(1,t)=x_0$ since $\alpha(0)=\alpha(1)=x_0$. So $\pi_1(\mathbb R^n)$ is trivial. (The same works in any convex set.)
@practice
? What is $\pi_1$ of a closed disk?
= Trivial (it's convex).
? What is $\pi_1(\mathbb R^3\setminus\{0\})$?
= Trivial: it deformation retracts to $S^2$, which is simply connected.
? Why is the fundamental group of the figure eight non-abelian, intuitively?
= Going around loop $a$ then $b$ is not deformable into $b$ then $a$; the order of traversal is recorded.
? Show $\mathbb R^2\setminus\{0\}$ and $S^1$ have isomorphic fundamental groups.
= $r(x)=x/\|x\|$ is a deformation retraction ($H(x,t)=(1-t)x+t\,x/\|x\|$), so they are homotopy equivalent.
@read
Morris, Topology Without Tears (later chapters) and MIT OCW 18.901 Introduction to Topology | https://ocw.mit.edu/courses/18-901-introduction-to-topology-fall-2004/

### covering-spaces | Covering spaces and the fundamental group of the circle | 90
!def Covering map :: $p:E\to B$ is a covering if every $b\in B$ has an open neighborhood $U$ whose preimage is a disjoint union of open sets, each mapped homeomorphically onto $U$ by $p$.

The key example: $p:\mathbb R\to S^1$, $p(t)=(\cos2\pi t,\sin2\pi t)$ — the real line wrapped infinitely often around the circle, like a helix seen from above.

!thm Path lifting :: For a covering $p$, every path in $B$ starting at $b_0$ lifts uniquely to a path in $E$ starting at any chosen point over $b_0$. Homotopies lift too.

!thm The fundamental group of the circle :: $\pi_1(S^1)\cong\mathbb Z$.

*Proof sketch.* Lift a loop at $(1,0)$ to a path in $\mathbb R$ starting at 0. It ends at an integer $n$, the **degree** (winding number). Homotopic loops have lifts with the same endpoint (homotopy lifting), concatenation adds degrees, and the loop $t\mapsto p(nt)$ realizes each $n$. ∎

!thm Brouwer fixed-point theorem (dimension 2) :: Every continuous $f:D^2\to D^2$ has a fixed point.

*Proof.* If not, send each $x$ along the ray from $f(x)$ through $x$ to the boundary circle. This gives a **retraction** $r:D^2\to S^1$, so $\mathrm{id}_{S^1}=r\circ i$ would factor through $\pi_1(D^2)=0$, forcing $\mathbb Z=0$. Contradiction. ∎

The same circle of ideas proves the **fundamental theorem of algebra** and the **hairy ball theorem** cousin in the plane.
@example
What is the degree of the loop $\gamma(t)=(\cos6\pi t,\sin6\pi t)$, $0\le t\le1$, and what is its lift?
@solution
The lift starting at 0 is $\tilde\gamma(t)=3t$ (since $p(3t)=\gamma(t)$). It ends at 3, so the degree is 3: the loop winds three times counterclockwise.
@practice
? What is $\pi_1$ of the torus?
= $\pi_1(S^1\times S^1)\cong\mathbb Z\times\mathbb Z$ (fundamental groups of products are products).
? Is $p:\mathbb R\to S^1$ a homeomorphism?
= No: it's not injective ($p(t)=p(t+1)$).
? Show there is no retraction of the closed disk onto its boundary circle.
= A retraction $r$ with $r\circ i=\mathrm{id}_{S^1}$ would give $r_*\circ i_*=\mathrm{id}$ on $\mathbb Z$, but $i_*$ maps into $\pi_1(D^2)=0$.
? Give a 2-fold covering of the circle by itself.
= $z\mapsto z^2$ on the unit circle in $\mathbb C$.
@read
MIT OCW 18.901 Introduction to Topology | https://ocw.mit.edu/courses/18-901-introduction-to-topology-fall-2004/

### surfaces | Classification of surfaces and Euler characteristic | 90
A **surface** is a Hausdorff, second-countable space locally homeomorphic to $\mathbb R^2$. Compact connected surfaces (without boundary) are completely classified.

!thm Classification of surfaces :: Every compact connected surface is homeomorphic to exactly one of: the sphere $S^2$; a **connected sum of $g$ tori** ($g\ge1$, "genus $g$"); a connected sum of $k$ **projective planes** ($k\ge1$).

The first two families are **orientable**; the third is not (they contain a Möbius band). The Klein bottle is $\mathbb{RP}^2\#\mathbb{RP}^2$.

!def Euler characteristic :: For a surface divided into $V$ vertices, $E$ edges and $F$ faces, $\chi=V-E+F$ — independent of the subdivision.

Values: $\chi(S^2)=2$; genus-$g$ orientable surface: $\chi=2-2g$ (torus: 0); connected sum of $k$ projective planes: $\chi=2-k$.

!key Two invariants suffice :: Orientability plus Euler characteristic determine a compact connected surface completely.

**Euler's polyhedron formula** $V-E+F=2$ for convex polyhedra is the sphere case. It explains why there are exactly five Platonic solids, and why every map on a sphere has a vertex of degree at most 5 (a key step toward the four color theorem).
@example
A surface is built from a polygon whose edges are glued according to the word $aba^{-1}b^{-1}$. Identify it.
@solution
This is the standard square for the **torus**. Check with Euler characteristic: after gluing, all four corners become one vertex ($V=1$), there are 2 edges ($a$, $b$) and 1 face. $\chi=1-2+1=0$.

Each edge appears once with each orientation, so the surface is orientable. Orientable with $\chi=0$: genus 1, the torus.
@practice
? Verify Euler's formula for a cube.
= $V=8$, $E=12$, $F=6$: $8-12+6=2$.
? What is the Euler characteristic of a genus-3 surface?
= $2-6=-4$.
? A surface has edge word $aabb$. Identify it.
= Each edge appears twice with the same orientation: non-orientable. $V=1$ (check corners), $E=2$, $F=1$: $\chi=0$. Non-orientable with $\chi=0$: the Klein bottle.
? Use $V-E+F=2$ to show a polyhedron with all faces triangles and 12 vertices has 20 faces.
= Each face has 3 edges, each edge 2 faces: $3F=2E$. Then $12-\frac32F+F=2$, so $F=20$ (the icosahedron).
@read
MIT OCW 18.901 Introduction to Topology | https://ocw.mit.edu/courses/18-901-introduction-to-topology-fall-2004/
`
});

LEMMA.addCourse({
id: 'pde', order: 9, symbol: '∂', title: 'Partial Differential Equations', area: 'Linear Algebra & DE', level: 'Advanced', length: 'Semester', weeks: 14, hours: 7,
short: 'The heat, wave and Laplace equations: characteristics, Fourier series, separation of variables, Sturm–Liouville theory and Fourier transforms.',
description: String.raw`Partial differential equations describe heat flow, vibrations, electrostatics, fluids and quantum mechanics. This course develops the three classical equations — **heat**, **wave** and **Laplace** — with the classical toolkit: first-order equations and characteristics, Fourier series, separation of variables, Sturm–Liouville eigenfunction expansions, the Fourier transform, the heat kernel, maximum principles and energy methods. It draws directly on Calculus III (divergence theorem), linear algebra (eigenvalues, orthogonality) and ODEs.`,
prereqs: ['multivariable', 'linalg-de'],
outcomes: ['Classify second-order linear PDEs and pose well-posed boundary value problems', 'Solve first-order PDEs with characteristics', 'Compute Fourier series and understand their convergence', 'Solve heat, wave and Laplace equations by separation of variables', 'Use Sturm\u2013Liouville theory and Fourier transforms', 'Prove uniqueness with maximum principles and energy methods'],
resources: [
 { t: 'Lebl, Notes on Diffy Qs — Chapters 4–5 (free)', u: 'https://www.jirka.org/diffyqs/', d: 'Fourier series and PDE chapters.' },
 { t: 'MIT 18.303 Linear Partial Differential Equations', u: 'https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/', d: 'Notes and problem sets.' },
 { t: '3Blue1Brown — Differential equations', u: 'https://www.3blue1brown.com/topics/differential-equations', d: 'Visual intuition for the heat equation and Fourier series.' }
],
text: String.raw`
## Unit 1: Foundations

### pde-intro | PDEs: examples, classification and well-posedness | 60
A PDE involves an unknown function of several variables and its partial derivatives. The three great linear equations:
- **Heat (diffusion):** $u_t=k\,\Delta u$ — temperature, concentration, probability densities.
- **Wave:** $u_{tt}=c^2\Delta u$ — strings, sound, light.
- **Laplace:** $\Delta u=0$ — steady states, electrostatics, ideal flow. (With a source, **Poisson's equation** $\Delta u=f$.)

Here $\Delta u=\nabla\cdot\nabla u=u_{xx}+u_{yy}+\cdots$ is the Laplacian from Calculus III.

**Classification** of $Au_{xx}+2Bu_{xy}+Cu_{yy}+(\text{lower order})=0$ by the discriminant $B^2-AC$: **elliptic** if negative (Laplace), **parabolic** if zero (heat), **hyperbolic** if positive (wave). Each class has its own character: elliptic equations smooth everything and need boundary data; hyperbolic equations propagate signals at finite speed; parabolic equations smooth forward in time.

!def Well-posed problem (Hadamard) :: A solution **exists**, is **unique**, and **depends continuously** on the data.

Getting the right auxiliary conditions is part of the problem: initial conditions in time; **Dirichlet** ($u$ given), **Neumann** ($\partial u/\partial n$ given) or **Robin** conditions on the boundary.

**Superposition:** for linear homogeneous equations, sums and multiples of solutions are solutions — the principle behind every series solution in this course.
@example
Classify $u_{xx}+4u_{xy}+3u_{yy}=0$ and $u_{xx}+2u_{xy}+5u_{yy}=0$.
@solution
First: $A=1$, $B=2$, $C=3$: $B^2-AC=4-3=1>0$, hyperbolic.

Second: $A=1$, $B=1$, $C=5$: $1-5=-4<0$, elliptic.
@practice
? Classify $u_t=u_{xx}$ (variables $x,t$).
= $A=1$, $B=0$, $C=0$: discriminant 0, parabolic.
? Verify $u=e^{-k t}\sin x$ solves $u_t=k\,u_{xx}$.
= $u_t=-ke^{-kt}\sin x$ and $ku_{xx}=-ke^{-kt}\sin x$.
? Verify $u=\ln(x^2+y^2)$ is harmonic away from the origin.
= Computed in Calculus III: $u_{xx}+u_{yy}=0$.
? Why does a heat problem on a rod need both an initial condition and boundary conditions?
= The equation is first order in $t$ (one initial condition) and second order in $x$ (two boundary conditions, one at each end).
@read
Lebl, Notes on Diffy Qs — §4.6 and §4.1 | https://www.jirka.org/diffyqs/

### transport | First-order equations and characteristics | 75
The **transport equation** $u_t+cu_x=0$ says $u$ is constant along the lines $x-ct=\text{const}$. So
$$u(x,t)=f(x-ct),$$
a profile moving right at speed $c$ without changing shape.

**Method of characteristics** for $a(x,y)u_x+b(x,y)u_y=0$: the left side is the directional derivative of $u$ along $(a,b)$. Along **characteristic curves** with $\frac{dy}{dx}=\frac ba$, $u$ is constant. Solve the ODE, write its solutions as $\xi(x,y)=C$, and the general solution is $u=F(\xi(x,y))$.

With a right-hand side, $au_x+bu_y=g(x,y,u)$, $u$ satisfies an ODE along each characteristic instead of being constant.

!key Nonlinear waves :: For **Burgers' equation** $u_t+uu_x=0$, the speed depends on $u$. Faster parts overtake slower parts, characteristics cross, and a **shock** forms in finite time — the mathematics of traffic jams and sonic booms.
@example
Solve $u_x+2xu_y=0$ with $u(0,y)=e^{-y^2}$.
@solution
Characteristics: $\frac{dy}{dx}=2x$, so $y-x^2=C$. Hence $u=F(y-x^2)$.

At $x=0$: $F(y)=e^{-y^2}$. So $u(x,y)=e^{-(y-x^2)^2}$.

Check: $u_x=e^{\cdots}\cdot(-2(y-x^2))(-2x)$ and $u_y=e^{\cdots}\cdot(-2(y-x^2))$, so $u_x+2xu_y=0$ ✓.
@practice
? Solve $u_t+3u_x=0$, $u(x,0)=\sin x$.
= $u=\sin(x-3t)$.
? Solve $u_t+3u_x=2$, $u(x,0)=0$.
= Along $x-3t=\xi$, $\frac{du}{dt}=2$, so $u=2t$.
? Find the characteristics of $yu_x-xu_y=0$ and the general solution.
= $\frac{dy}{dx}=-\frac xy$ ⇒ $x^2+y^2=C$: circles. $u=F(x^2+y^2)$.
? For $u_t+uu_x=0$ with $u(x,0)=-x$, find the solution and when it blows up.
= Characteristics $x=\xi-\xi t$ carry $u=-\xi$, so $\xi=x/(1-t)$ and $u=\frac{-x}{1-t}$. All characteristics meet at $t=1$, where $u$ blows up.
@read
MIT 18.303 — Notes on first-order equations | https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/

### fourier-series | Fourier series | 90
On $[-L,L]$ the functions $1,\cos\frac{n\pi x}{L},\sin\frac{n\pi x}{L}$ are **mutually orthogonal** under $\langle f,g\rangle=\int_{-L}^Lfg\,dx$ — an orthogonal basis for a function space, exactly as in linear algebra.

!def Fourier series :: $f(x)\sim\dfrac{a_0}{2}+\sum_{n\ge1}\left(a_n\cos\frac{n\pi x}{L}+b_n\sin\frac{n\pi x}{L}\right)$, with
$$a_n=\frac1L\int_{-L}^Lf(x)\cos\frac{n\pi x}{L}dx,\qquad b_n=\frac1L\int_{-L}^Lf(x)\sin\frac{n\pi x}{L}dx.$$

The coefficients are **projections** onto the basis functions.

!thm Convergence (Dirichlet) :: If $f$ is piecewise smooth on $[-L,L]$, its Fourier series converges at every $x$ to $\frac12(f(x^+)+f(x^-))$ — to $f(x)$ where $f$ is continuous, and to the midpoint of jumps (including at $\pm L$ for the periodic extension).

**Even** functions have cosine series only; **odd** functions have sine series only. A function on $[0,L]$ can be extended evenly or oddly, giving the **cosine** or **sine series** — matched to Neumann or Dirichlet boundary conditions.

Near a jump the partial sums overshoot by about 9% of the jump no matter how many terms are used — the **Gibbs phenomenon**.

!thm Parseval :: $\frac1L\int_{-L}^Lf^2\,dx=\frac{a_0^2}{2}+\sum(a_n^2+b_n^2)$ — the Pythagorean theorem in infinite dimensions.
@example
Find the Fourier series of the square wave $f(x)=-1$ on $(-\pi,0)$, $1$ on $(0,\pi)$.
@solution
$f$ is odd, so $a_n=0$. $b_n=\frac2\pi\int_0^\pi\sin nx\,dx=\frac{2}{n\pi}(1-\cos n\pi)$, which is $\frac{4}{n\pi}$ for odd $n$ and 0 for even $n$.

$$f(x)\sim\frac4\pi\left(\sin x+\frac{\sin3x}{3}+\frac{\sin5x}{5}+\cdots\right).$$

At $x=\pi/2$: $1=\frac4\pi\left(1-\frac13+\frac15-\cdots\right)$, recovering Leibniz's series for $\frac\pi4$.
@practice
? Find the Fourier series of $f(x)=x$ on $(-\pi,\pi)$.
= Odd; $b_n=\frac{2(-1)^{n+1}}{n}$: $x\sim2\sum\frac{(-1)^{n+1}}{n}\sin nx$.
? To what value does the square-wave series converge at $x=0$?
= The midpoint of the jump: 0.
? Find the cosine series of $f(x)=x$ on $[0,\pi]$ (constant term only and $a_n$).
= $a_0=\pi$; $a_n=\frac{2}{\pi n^2}((-1)^n-1)$, i.e. $-\frac{4}{\pi n^2}$ for odd $n$.
? Use Parseval with $f(x)=x$ on $(-\pi,\pi)$ to find $\sum\frac{1}{n^2}$.
= $\frac1\pi\int x^2=\frac{2\pi^2}{3}=\sum\frac{4}{n^2}$, so $\sum\frac{1}{n^2}=\frac{\pi^2}{6}$.
@read
Lebl, Notes on Diffy Qs — §4.2–4.4 | https://www.jirka.org/diffyqs/

## Unit 2: The Three Classical Equations

### heat-separation | The heat equation by separation of variables | 90
Solve $u_t=ku_{xx}$ on $0<x<L$ with $u(0,t)=u(L,t)=0$ and $u(x,0)=f(x)$.

**Separate:** try $u=X(x)T(t)$. Then $\frac{T'}{kT}=\frac{X''}{X}=-\lambda$, a constant (a function of $t$ equal to a function of $x$).

**Eigenvalue problem:** $X''+\lambda X=0$, $X(0)=X(L)=0$ has nonzero solutions only for $\lambda_n=\left(\frac{n\pi}{L}\right)^2$, with $X_n=\sin\frac{n\pi x}{L}$.

**Time:** $T_n=e^{-k\lambda_nt}$.

**Superpose** and match the initial condition with a sine series:
$$u(x,t)=\sum_{n\ge1}b_ne^{-k(n\pi/L)^2t}\sin\frac{n\pi x}{L},\qquad b_n=\frac2L\int_0^Lf(x)\sin\frac{n\pi x}{L}dx.$$

!key What the solution says :: High-frequency modes decay fastest ($e^{-kn^2\ldots}$), so rough initial data instantly becomes smooth and the temperature relaxes to 0. After a while only the first mode is visible.

**Other boundary conditions:** insulated ends ($u_x=0$) give cosine series and a constant steady state equal to the average initial temperature. **Nonhomogeneous** fixed temperatures $u(0)=A$, $u(L)=B$: subtract the steady state $A+(B-A)x/L$ first.
@example
Solve $u_t=u_{xx}$ on $0<x<\pi$, $u=0$ at both ends, $u(x,0)=3\sin x-\sin4x$.
@solution
The initial data is already a sine series: $b_1=3$, $b_4=-1$, others 0. With $k=1$, $L=\pi$: modes decay like $e^{-n^2t}$.

$u(x,t)=3e^{-t}\sin x-e^{-16t}\sin4x$.
@practice
? A rod of length 1 with $k=1$ and ends at 0 starts at $u(x,0)=\sin(2\pi x)$. Find $u(x,t)$.
= $e^{-4\pi^2t}\sin(2\pi x)$.
? With insulated ends on $[0,\pi]$ and $u(x,0)=x$, what is $\lim_{t\to\infty}u$?
= The average initial temperature: $\frac1\pi\int_0^\pi x\,dx=\frac\pi2$.
? Find the steady state of $u_t=u_{xx}$ on $[0,2]$ with $u(0,t)=10$, $u(2,t)=30$.
= $u_{xx}=0$: $u=10+10x$.
? Why can't you solve the heat equation backward in time stably?
= Backwards, the factors $e^{+kn^2t}$ amplify high frequencies without bound; tiny errors explode (ill-posed).
@read
Lebl, Notes on Diffy Qs — §4.6 | https://www.jirka.org/diffyqs/

### wave | The wave equation | 90
#### d'Alembert's solution
On the whole line, $u_{tt}=c^2u_{xx}$ factors as $(\partial_t-c\partial_x)(\partial_t+c\partial_x)u=0$, so the general solution is $u=F(x-ct)+G(x+ct)$: two waves traveling in opposite directions.

!thm d'Alembert's formula :: With $u(x,0)=f(x)$ and $u_t(x,0)=g(x)$:
$$u(x,t)=\frac{f(x-ct)+f(x+ct)}{2}+\frac{1}{2c}\int_{x-ct}^{x+ct}g(s)\,ds.$$

**Finite speed of propagation:** $u(x,t)$ depends only on data in $[x-ct,x+ct]$ (the **domain of dependence**). Unlike heat, waves don't smooth: kinks travel forever.

#### Vibrating string
On $0<x<L$ with fixed ends, separation gives **normal modes**
$$u_n=\left(A_n\cos\frac{n\pi ct}{L}+B_n\sin\frac{n\pi ct}{L}\right)\sin\frac{n\pi x}{L},$$
with frequencies $\frac{nc}{2L}$ — the **harmonics** of a guitar string. $A_n$ come from the sine series of $f$, $B_n$ from that of $g$ divided by $\frac{n\pi c}{L}$.

**Energy** $E=\frac12\int(u_t^2+c^2u_x^2)\,dx$ is conserved for the string with fixed ends.
@example
Solve $u_{tt}=u_{xx}$ on $\mathbb R$ with $u(x,0)=0$, $u_t(x,0)=\cos x$.
@solution
d'Alembert with $c=1$, $f=0$:
$$u=\frac12\int_{x-t}^{x+t}\cos s\,ds=\frac12[\sin(x+t)-\sin(x-t)]=\cos x\sin t.$$
A standing wave.
@practice
? Solve $u_{tt}=4u_{xx}$ on $\mathbb R$, $u(x,0)=e^{-x^2}$, $u_t(x,0)=0$.
= $u=\frac12\left(e^{-(x-2t)^2}+e^{-(x+2t)^2}\right)$: the bump splits in two.
? A string of length $\pi$, $c=1$, fixed ends, starts at rest with $u(x,0)=\sin3x$. Find $u$.
= $u=\cos3t\sin3x$.
? What are the frequencies (in cycles per unit time) of a string of length 1 with $c=2$?
= $\frac{nc}{2L}=n$: $1,2,3,\dots$
? Show that energy is conserved for the string with fixed ends.
= $E'=\int(u_tu_{tt}+c^2u_xu_{xt})dx=\int c^2(u_tu_{xx}+u_xu_{xt})dx=c^2[u_tu_x]_0^L=0$, since $u_t=0$ at fixed ends.
@read
Lebl, Notes on Diffy Qs — §4.7–4.8 | https://www.jirka.org/diffyqs/

### laplace-eq | Laplace's equation on rectangles and disks | 75
Laplace's equation describes **steady states**: equilibrium temperature, electrostatic potential, ideal fluid potential.

**Rectangle** $0<x<a$, $0<y<b$ with $u=f(x)$ on the top edge and $0$ on the others: separation gives
$$u=\sum b_n\frac{\sinh(n\pi y/a)}{\sinh(n\pi b/a)}\sin\frac{n\pi x}{a},$$
with $b_n$ the sine coefficients of $f$. For data on several edges, solve one edge at a time and add (superposition).

**Disk** of radius $a$: in polar coordinates $\Delta u=u_{rr}+\frac1ru_r+\frac{1}{r^2}u_{\theta\theta}$. Bounded solutions are
$$u(r,\theta)=\frac{A_0}{2}+\sum_{n\ge1}\left(\frac ra\right)^n(A_n\cos n\theta+B_n\sin n\theta),$$
where $A_n,B_n$ are the Fourier coefficients of the boundary data $f(\theta)$. Summing the series gives **Poisson's integral formula**.

!thm Mean value property :: A harmonic function's value at the center of any disk equals its average over the circle.

!thm Maximum principle :: A harmonic function on a bounded region attains its maximum and minimum on the boundary. Hence the Dirichlet problem has at most one solution.

These connect to complex analysis: harmonic functions are real parts of analytic functions.
@example
Solve $\Delta u=0$ in the unit disk with $u(1,\theta)=\cos^2\theta$.
@solution
$\cos^2\theta=\frac12+\frac12\cos2\theta$: $A_0/2=\frac12$, $A_2=\frac12$.

$u(r,\theta)=\frac12+\frac12r^2\cos2\theta$. In Cartesian form: $\frac12+\frac12(x^2-y^2)$ — harmonic ✓.
@practice
? Solve $\Delta u=0$ in the unit disk with $u(1,\theta)=\sin3\theta$.
= $u=r^3\sin3\theta$.
? What is the temperature at the center of a disk whose boundary is held at $100$ on the upper half and $0$ on the lower half?
= By the mean value property: the average, 50.
? Can a nonconstant harmonic function on the disk have an interior maximum?
= No (maximum principle).
? Solve $\Delta u=0$ on $[0,\pi]\times[0,1]$ with $u(x,1)=\sin x$ and $u=0$ on the other sides.
= $u=\frac{\sinh y}{\sinh1}\sin x$.
@read
Lebl, Notes on Diffy Qs — §4.9 | https://www.jirka.org/diffyqs/

## Unit 3: Theory and Transforms

### sturm-liouville | Sturm–Liouville problems and eigenfunction expansions | 75
Separation of variables keeps producing eigenvalue problems for ODEs. Sturm–Liouville theory explains why the resulting series always work.

!def Regular Sturm–Liouville problem :: $(p(x)y')'+q(x)y+\lambda r(x)y=0$ on $[a,b]$ with $p,r>0$, and separated boundary conditions $\alpha_1y(a)+\alpha_2y'(a)=0$, $\beta_1y(b)+\beta_2y'(b)=0$.

!thm Sturm–Liouville theorem :: (1) The eigenvalues are real and form an increasing sequence $\lambda_1<\lambda_2<\cdots\to\infty$. (2) Eigenfunctions for different eigenvalues are **orthogonal** with weight $r$: $\int_a^by_my_nr\,dx=0$. (3) The eigenfunctions form a complete basis: any reasonable $f$ expands as $f=\sum c_ny_n$ with $c_n=\dfrac{\int fy_nr}{\int y_n^2r}$.

This is the **spectral theorem** for the symmetric operator $Ly=-\frac1r[(py')'+qy]$ — linear algebra in infinite dimensions.

Examples: $y''+\lambda y=0$ gives Fourier series; Bessel's equation (vibrating drums, heat in cylinders) gives Bessel function expansions; Legendre's equation (potentials in spheres) gives Legendre polynomials.

**Rayleigh quotient** $\lambda_1=\min\dfrac{\int(py'^2-qy^2)}{\int ry^2}$ estimates the lowest frequency — useful when exact solutions aren't available.
@example
Find the eigenvalues and eigenfunctions of $y''+\lambda y=0$, $y(0)=0$, $y'(L)=0$.
@solution
For $\lambda>0$: $y=\sin\sqrt\lambda x$ (from $y(0)=0$). Then $y'(L)=\sqrt\lambda\cos\sqrt\lambda L=0$, so $\sqrt\lambda L=\left(n-\tfrac12\right)\pi$.

$\lambda_n=\left(\frac{(2n-1)\pi}{2L}\right)^2$, $y_n=\sin\frac{(2n-1)\pi x}{2L}$, $n=1,2,\dots$ ($\lambda\le0$ gives only $y=0$.)

This models a rod with one end held at 0 and the other insulated.
@practice
? What are the eigenvalues of $y''+\lambda y=0$, $y'(0)=y'(L)=0$?
= $\lambda_n=(n\pi/L)^2$ for $n=0,1,2,\dots$ (including $\lambda_0=0$, $y_0=1$), $y_n=\cos\frac{n\pi x}{L}$.
? Verify that $\sin x$ and $\sin2x$ are orthogonal on $[0,\pi]$.
= $\int_0^\pi\sin x\sin2x\,dx=\int_0^\pi2\sin^2x\cos x\,dx=\left[\tfrac23\sin^3x\right]_0^\pi=0$.
? Write $y''+\frac1xy'+\lambda y=0$ in Sturm–Liouville form.
= Multiply by $x$: $(xy')'+\lambda xy=0$, with $p=x$, $q=0$, $r=x$.
? Use the Rayleigh quotient with the trial function $y=x(1-x)$ to estimate $\lambda_1$ for $y''+\lambda y=0$, $y(0)=y(1)=0$.
= $\int y'^2=\frac13$, $\int y^2=\frac1{30}$: estimate $10$ (exact $\pi^2\approx9.87$).
@read
Lebl, Notes on Diffy Qs — Chapter 5 | https://www.jirka.org/diffyqs/

### fourier-transform | The Fourier transform | 90
On the whole line there's no period, and Fourier series become the **Fourier transform**:
$$\hat f(\omega)=\int_{-\infty}^\infty f(x)e^{-i\omega x}dx,\qquad f(x)=\frac{1}{2\pi}\int_{-\infty}^\infty\hat f(\omega)e^{i\omega x}d\omega.$$

!thm Key properties :: Derivatives become multiplication: $\widehat{f'}=i\omega\hat f$. Shifts become phases: $\widehat{f(x-a)}=e^{-ia\omega}\hat f$. Convolution becomes multiplication: $\widehat{f*g}=\hat f\hat g$.

The Gaussian is special: $\widehat{e^{-x^2/2}}=\sqrt{2\pi}e^{-\omega^2/2}$ — it is its own transform, up to constants. Narrow functions have wide transforms and vice versa: the mathematical form of the **uncertainty principle**.

**Solving PDEs:** transforming in $x$ turns a PDE into an ODE in $t$ for each $\omega$. For the heat equation $u_t=ku_{xx}$:
$$\hat u_t=-k\omega^2\hat u\ \Rightarrow\ \hat u(\omega,t)=\hat f(\omega)e^{-k\omega^2t}.$$
Inverting a product gives a convolution — the heat kernel in the next lesson.

**Plancherel:** $\int|f|^2=\frac{1}{2\pi}\int|\hat f|^2$. The Fourier transform underlies signal processing, image compression and spectroscopy; the **FFT** computes its discrete version in $O(n\log n)$.
@example
Compute the Fourier transform of $f(x)=e^{-|x|}$.
@solution
$\hat f(\omega)=\int_{-\infty}^0e^{x}e^{-i\omega x}dx+\int_0^\infty e^{-x}e^{-i\omega x}dx=\frac{1}{1-i\omega}+\frac{1}{1+i\omega}=\frac{2}{1+\omega^2}.$
@practice
? Compute the Fourier transform of the box function $f=1$ on $[-1,1]$, $0$ elsewhere.
= $\int_{-1}^1e^{-i\omega x}dx=\frac{2\sin\omega}{\omega}$.
? Use $\widehat{f'}=i\omega\hat f$ to transform $u_t=u_{xx}+u_x$.
= $\hat u_t=(-\omega^2+i\omega)\hat u$.
? If $\hat f(\omega)=\frac{2}{1+\omega^2}$, what is $\int_{-\infty}^\infty\frac{d\omega}{1+\omega^2}$? (Use the inversion formula at $x=0$.)
= $f(0)=1=\frac{1}{2\pi}\int\frac{2}{1+\omega^2}d\omega$, so the integral is $\pi$.
? What happens to $\hat f$ if $f(x)$ is replaced by $f(2x)$?
= $\frac12\hat f(\omega/2)$: compressing $f$ stretches its transform.
@read
MIT 18.303 — Notes on Fourier transforms | https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/

### heat-kernel | The heat kernel and the maximum principle | 75
Inverting $\hat u=\hat fe^{-k\omega^2t}$ gives the solution of the heat equation on $\mathbb R$:
$$u(x,t)=\int_{-\infty}^\infty\Phi(x-y,t)f(y)\,dy,\qquad\Phi(x,t)=\frac{1}{\sqrt{4\pi kt}}e^{-x^2/(4kt)}.$$

$\Phi$ is the **heat kernel** (fundamental solution): the temperature profile from a unit burst of heat at the origin. It is a normal density with variance $2kt$, so heat spreads like $\sqrt t$ — the link between diffusion and **Brownian motion**.

Properties visible in the formula:
- **Instant smoothing:** $u$ is infinitely differentiable for $t>0$ even if $f$ is discontinuous.
- **Infinite speed of propagation:** a point source makes $u>0$ everywhere instantly (unlike the wave equation).
- **Averaging:** $u(x,t)$ is a weighted average of the initial data.

!thm Maximum principle (heat) :: On a rectangle $0\le x\le L$, $0\le t\le T$, a solution of $u_t=ku_{xx}$ attains its maximum on the bottom or the sides — never in the interior or on the top.

Consequences: **uniqueness** (the difference of two solutions with the same data is 0 everywhere) and **stability** (data that differ by $\varepsilon$ give solutions that differ by at most $\varepsilon$) — so the problem is well posed.
@example
Solve $u_t=u_{xx}$ on $\mathbb R$ with $u(x,0)=1$ for $x>0$ and $0$ for $x<0$.
@solution
$u=\int_0^\infty\frac{1}{\sqrt{4\pi t}}e^{-(x-y)^2/(4t)}dy$. Substitute $s=(y-x)/\sqrt{4t}$:
$$u=\frac{1}{\sqrt\pi}\int_{-x/\sqrt{4t}}^\infty e^{-s^2}ds=\frac12\left(1+\operatorname{erf}\frac{x}{2\sqrt t}\right).$$
The jump is instantly smoothed into an error-function profile, which widens like $\sqrt t$.
@practice
? Verify that $\int\Phi(x,t)\,dx=1$ for every $t>0$.
= It's a normal density with mean 0 and variance $2kt$.
? If $f\ge0$ and $f$ is not identically 0, show $u(x,t)>0$ for all $x$ when $t>0$.
= The kernel is strictly positive, so the integral of $\Phi f$ is positive.
? A heat solution on a rod has initial and boundary values all between 0 and 50. What bounds hold inside?
= $0\le u\le50$ everywhere, by the maximum and minimum principles.
? How long does it take heat to spread 10 times as far?
= Spread scales like $\sqrt t$: 100 times as long.
@read
MIT 18.303 Linear Partial Differential Equations | https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/

### energy-methods | Energy methods, uniqueness and Green's identities | 75
Energy methods prove uniqueness and stability without solving anything. They're built on integration by parts and the divergence theorem.

!thm Green's identities :: For smooth $u,v$ on a region $D$ with boundary $\partial D$:
$$\iint_D(u\Delta v+\nabla u\cdot\nabla v)\,dA=\oint_{\partial D}u\frac{\partial v}{\partial n}ds,\qquad\iint_D(u\Delta v-v\Delta u)\,dA=\oint_{\partial D}\left(u\frac{\partial v}{\partial n}-v\frac{\partial u}{\partial n}\right)ds.$$

(Apply the divergence theorem to $u\nabla v$.)

**Uniqueness for Poisson's equation** $\Delta u=f$ with Dirichlet data: if $u_1,u_2$ both solve it, $w=u_1-u_2$ has $\Delta w=0$ and $w=0$ on $\partial D$. The first identity with $u=v=w$ gives $\iint|\nabla w|^2=0$, so $w$ is constant, hence $0$.

**Heat equation:** $E(t)=\int_0^Lu^2\,dx$ satisfies $E'=2\int uu_t=2k\int uu_{xx}=-2k\int u_x^2\le0$ (Dirichlet ends). Energy decreases, giving uniqueness and stability.

**Wave equation:** $E=\frac12\int(u_t^2+c^2u_x^2)$ is conserved — uniqueness again.

!key :: The pattern — multiply by $u$ (or $u_t$), integrate, integrate by parts, use the boundary conditions — is the starting point of modern PDE theory (weak solutions, Sobolev spaces, the finite element method).
@example
Use an energy argument to show the Neumann problem $\Delta u=0$ in $D$, $\frac{\partial u}{\partial n}=0$ on $\partial D$ has only constant solutions.
@solution
Green's first identity with $u=v$: $\iint_D(u\Delta u+|\nabla u|^2)\,dA=\oint u\frac{\partial u}{\partial n}ds$.

$\Delta u=0$ and $\frac{\partial u}{\partial n}=0$, so $\iint|\nabla u|^2=0$. Thus $\nabla u=0$ and $u$ is constant (on a connected region). So the Neumann problem determines $u$ only up to a constant.
@practice
? Show the Neumann problem $\Delta u=f$, $\partial u/\partial n=0$ can only have a solution if $\iint_Df\,dA=0$.
= Divergence theorem: $\iint\Delta u=\oint\frac{\partial u}{\partial n}=0$.
? Prove uniqueness for $u_t=ku_{xx}$ on $[0,L]$ with given $u(x,0)$, $u(0,t)$ and $u(L,t)$.
= The difference $w$ has zero data; $E(t)=\int w^2$ is nonincreasing with $E(0)=0$, so $E\equiv0$.
? For the heat equation with insulated ends, is $\int_0^Lu\,dx$ conserved?
= Yes: its derivative is $k\int u_{xx}=k[u_x]_0^L=0$.
? Show $E(t)=\int u^2$ decays at least like $e^{-2k\pi^2t/L^2}$ for Dirichlet ends (use $\int u_x^2\ge\frac{\pi^2}{L^2}\int u^2$).
= $E'=-2k\int u_x^2\le-\frac{2k\pi^2}{L^2}E$; Grönwall gives the bound.
@read
Lebl, Notes on Diffy Qs — Chapter 4, and MIT 18.303 | https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/
`
});

LEMMA.addCourse({
id: 'numerical-analysis', order: 10, symbol: '≈', title: 'Numerical Analysis', area: 'Probability & Applied', level: 'Intermediate', length: 'Semester', weeks: 14, hours: 7,
short: 'How computers actually do mathematics: floating point, root finding, linear solvers, conditioning, interpolation, quadrature and ODE solvers.',
description: String.raw`Most equations in science can't be solved in closed form, so we compute. Numerical analysis asks how to compute **accurately, stably and fast** — and how to know how wrong the answer is. Topics: floating-point arithmetic and error, root finding (bisection, Newton, secant), LU factorization and pivoting, norms and condition numbers, iterative linear solvers, polynomial interpolation, numerical integration, Runge–Kutta methods, stiffness, and least squares in practice. Try every algorithm in Python, MATLAB/Octave or Julia as you go.`,
prereqs: ['linalg-de'],
outcomes: ['Explain floating-point error, cancellation and stability', 'Analyze convergence rates of bisection, fixed-point iteration and Newton\u2019s method', 'Solve linear systems with LU and pivoting, and interpret condition numbers', 'Construct interpolating polynomials and quadrature rules with error bounds', 'Choose and analyze ODE solvers, including for stiff problems', 'Solve least-squares problems stably with QR and the SVD'],
resources: [
 { t: 'MIT 18.330 Introduction to Numerical Analysis', u: 'https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/', d: 'Notes and assignments.' },
 { t: 'MIT 18.06SC Linear Algebra', u: 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/', d: 'Background for LU, QR and SVD.' }
],
text: String.raw`
## Unit 1: Error and Equations

### floating-point | Floating point and error | 60
Computers store real numbers in **floating point**: $\pm(1.b_1b_2\dots b_{52})_2\times2^e$ in IEEE double precision. Consequences:

- Only finitely many numbers are representable; others are **rounded**.
- **Machine epsilon** $\varepsilon_{\text{mach}}=2^{-52}\approx2.2\times10^{-16}$: the relative rounding error of each operation is at most about $\varepsilon_{\text{mach}}/2$. Doubles carry about 16 significant digits.
- $0.1$ is not exactly representable, so $0.1+0.2\ne0.3$ in floating point.

!def Absolute and relative error :: For approximation $\hat x$ of $x$: absolute error $|\hat x-x|$; relative error $|\hat x-x|/|x|$. Relative error counts correct significant digits.

!warn Catastrophic cancellation :: Subtracting nearly equal numbers destroys relative accuracy. $\sqrt{x+1}-\sqrt x$ for large $x$ loses most of its digits; rewrite it as $\dfrac{1}{\sqrt{x+1}+\sqrt x}$.

Two kinds of error accompany every algorithm: **rounding error** (finite precision) and **truncation error** (stopping an infinite process, like a series or a limit). Shrinking a step size reduces truncation but can amplify rounding — e.g. the difference quotient $\frac{f(x+h)-f(x)}{h}$ is most accurate near $h\approx\sqrt{\varepsilon_{\text{mach}}}\approx10^{-8}$, not at the smallest $h$.

!key Stability :: An algorithm is **backward stable** if its computed answer is the exact answer to a slightly perturbed problem. Combined with a well-conditioned problem, that guarantees an accurate answer.
@example
Compute the smaller root of $x^2-10^8x+1=0$ accurately.
@solution
The quadratic formula gives $x=\frac{10^8-\sqrt{10^{16}-4}}{2}$: subtracting two numbers that agree to about 16 digits — catastrophic cancellation, possibly returning 0.

Instead compute the large root $x_1=\frac{10^8+\sqrt{10^{16}-4}}{2}\approx10^8$ (no cancellation) and use $x_1x_2=1$: $x_2=1/x_1\approx10^{-8}$, accurate to full precision.
@practice
? Why might $\frac{1-\cos x}{x^2}$ be inaccurate for $x=10^{-8}$? Rewrite it.
= $\cos x\approx1$, so $1-\cos x$ cancels to 0. Use $\frac{2\sin^2(x/2)}{x^2}$, which gives about $\frac12$.
? What is the relative error of $3.14$ as an approximation of $\pi$?
= $|3.14-\pi|/\pi\approx5.1\times10^{-4}$.
? Explain why $\sum_{n=1}^{10^{8}}\frac1n$ computed in single precision stalls.
= Once the partial sum is large, adding $1/n$ smaller than the sum's rounding unit changes nothing. Summing from smallest to largest helps.
? Estimate the best step $h$ for the forward difference in double precision.
= Truncation $\sim h|f''|/2$, rounding $\sim\varepsilon|f|/h$; balancing gives $h\sim\sqrt{\varepsilon}\approx10^{-8}$.
@read
MIT 18.330 — Lecture notes on floating point | https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/

### root-finding | Root finding: bisection, fixed points and Newton | 75
**Bisection:** if $f(a)f(b)<0$, halve the interval toward the sign change. The error halves each step — reliable but slow (**linear** convergence, one bit per step).

**Fixed-point iteration** $x_{n+1}=g(x_n)$ converges to a fixed point $x^*$ if $|g'(x^*)|<1$, with error shrinking by roughly $|g'(x^*)|$ each step (Banach fixed-point theorem).

!thm Newton's method :: $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$. If $f(x^*)=0$, $f'(x^*)\ne0$ and $f''$ is continuous, then for $x_0$ close enough, $|x_{n+1}-x^*|\approx\dfrac{|f''(x^*)|}{2|f'(x^*)|}|x_n-x^*|^2$.

**Quadratic convergence:** the number of correct digits roughly **doubles** each step.

Caveats: needs $f'$; can diverge or cycle from a bad start; only linear at multiple roots.

**Secant method:** replace $f'$ with a difference quotient through the last two iterates — no derivative needed, convergence order $\frac{1+\sqrt5}{2}\approx1.618$.

In practice, robust solvers (like Brent's method) combine bisection's safety with fast interpolation. For systems $\mathbf F(\mathbf x)=\mathbf 0$, Newton uses the Jacobian: $J(\mathbf x_n)\Delta=-\mathbf F(\mathbf x_n)$.
@example
Use Newton's method to compute $\sqrt2$ from $x_0=1$.
@solution
$f=x^2-2$: $x_{n+1}=x_n-\frac{x_n^2-2}{2x_n}=\frac12\left(x_n+\frac{2}{x_n}\right)$.

$x_1=1.5$, $x_2=1.41\overline{6}$, $x_3=1.414215686\ldots$, $x_4=1.41421356237469\ldots$

Errors: $8.6\times10^{-2}$, $2.5\times10^{-3}$, $2.1\times10^{-6}$, $1.6\times10^{-12}$ — digits double each step.
@practice
? How many bisection steps reduce an initial interval of length 1 below $10^{-6}$?
= $2^{-n}<10^{-6}$: $n=20$.
? Does $x_{n+1}=\cos x_n$ converge? At what rate?
= Yes, to $x^*\approx0.739$, linearly with ratio $|\sin x^*|\approx0.67$.
? Write Newton's iteration for $f(x)=x^3-a$.
= $x_{n+1}=\frac{2x_n^3+a}{3x_n^2}=\frac13\left(2x_n+\frac{a}{x_n^2}\right)$.
? Why does Newton converge only linearly for $f(x)=(x-1)^2$?
= The root is double ($f'(1)=0$); the iteration becomes $x_{n+1}-1=\frac12(x_n-1)$.
@read
MIT 18.330 — Root finding | https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/

## Unit 2: Numerical Linear Algebra

### linear-systems-num | Solving linear systems: LU and pivoting | 75
Gaussian elimination, recorded, is a factorization:
$$A=LU,$$
with $L$ unit lower triangular (holding the multipliers) and $U$ upper triangular. Then $A\mathbf x=\mathbf b$ is solved by **forward substitution** $L\mathbf y=\mathbf b$ and **back substitution** $U\mathbf x=\mathbf y$.

**Cost:** factoring takes about $\frac23n^3$ flops; each solve afterward only $2n^2$. Factor once, solve for many right-hand sides. Never compute $A^{-1}$ to solve a system — it's slower and less accurate.

!warn Pivoting is essential :: Without row exchanges, a tiny pivot can produce huge multipliers and wreck accuracy. For $A=\begin{pmatrix}10^{-20}&1\\1&1\end{pmatrix}$, naive elimination in floating point gives a badly wrong answer.

**Partial pivoting** swaps in the largest available entry of each column, giving $PA=LU$. It is backward stable in practice and is what library solvers (LAPACK, NumPy's solve) use.

Special structure pays: **Cholesky** $A=R^TR$ for symmetric positive definite matrices (half the cost, no pivoting needed); banded and **sparse** matrices from PDEs need only $O(n)$ storage and work per band.
@example
Find the LU factorization of $A=\begin{pmatrix}2&1&1\\4&3&3\\8&7&9\end{pmatrix}$.
@solution
$R_2-2R_1$, $R_3-4R_1$: $\begin{pmatrix}2&1&1\\0&1&1\\0&3&5\end{pmatrix}$. Then $R_3-3R_2$: $U=\begin{pmatrix}2&1&1\\0&1&1\\0&0&2\end{pmatrix}$.

Multipliers go in $L=\begin{pmatrix}1&0&0\\2&1&0\\4&3&1\end{pmatrix}$. Check: $LU=A$ ✓.
@practice
? Solve $L\mathbf y=\mathbf b$ for $L=\begin{pmatrix}1&0\\3&1\end{pmatrix}$, $\mathbf b=(2,7)$.
= $y_1=2$, $y_2=7-6=1$.
? Roughly how much longer does LU take for $n=2000$ than for $n=1000$?
= Cost $\propto n^3$: about 8 times.
? With partial pivoting, which row is the first pivot for $\begin{pmatrix}1&2\\5&1\end{pmatrix}$?
= Row 2 (the entry 5 is larger).
? Find the Cholesky factor of $\begin{pmatrix}4&2\\2&5\end{pmatrix}$.
= $R=\begin{pmatrix}2&1\\0&2\end{pmatrix}$, since $R^TR=\begin{pmatrix}4&2\\2&5\end{pmatrix}$.
@read
MIT 18.06SC — Lecture 4 (factorization into A = LU) | https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/

### conditioning | Norms and condition numbers | 60
**Vector norms:** $\|\mathbf x\|_1=\sum|x_i|$, $\|\mathbf x\|_2=\sqrt{\sum x_i^2}$, $\|\mathbf x\|_\infty=\max|x_i|$.

The induced **matrix norm** $\|A\|=\max_{\mathbf x\ne0}\frac{\|A\mathbf x\|}{\|\mathbf x\|}$ measures the largest stretching. $\|A\|_2=\sigma_{\max}$; $\|A\|_\infty$ is the largest absolute row sum.

!def Condition number :: $\kappa(A)=\|A\|\,\|A^{-1}\|$. In the 2-norm, $\kappa(A)=\sigma_{\max}/\sigma_{\min}$.

!thm Sensitivity of linear systems :: If $A\mathbf x=\mathbf b$ and $A(\mathbf x+\delta\mathbf x)=\mathbf b+\delta\mathbf b$, then $\dfrac{\|\delta\mathbf x\|}{\|\mathbf x\|}\le\kappa(A)\dfrac{\|\delta\mathbf b\|}{\|\mathbf b\|}$.

**Rule of thumb:** you lose about $\log_{10}\kappa(A)$ digits of accuracy. With $\kappa=10^{10}$ in double precision, expect about 6 correct digits from even a perfect (backward stable) algorithm.

!key Conditioning vs stability :: **Conditioning** is a property of the *problem* (how sensitive the answer is to data). **Stability** is a property of the *algorithm*. Accuracy ≈ conditioning × backward error. A good algorithm can't rescue an ill-conditioned problem.

Notoriously ill-conditioned: the **Hilbert matrix** $H_{ij}=\frac{1}{i+j-1}$ ($\kappa(H_{10})\approx10^{13}$), and the normal equations $A^TA$, whose condition number is $\kappa(A)^2$ — the reason to solve least squares with QR instead.
@example
Find $\kappa_\infty$ of $A=\begin{pmatrix}1&1\\1&1.0001\end{pmatrix}$ and interpret.
@solution
$A^{-1}=\frac{1}{0.0001}\begin{pmatrix}1.0001&-1\\-1&1\end{pmatrix}=\begin{pmatrix}10001&-10000\\-10000&10000\end{pmatrix}$.

$\|A\|_\infty=2.0001$, $\|A^{-1}\|_\infty=20001$, so $\kappa\approx4\times10^4$. Relative changes in $\mathbf b$ can be magnified 40,000-fold: the two rows are nearly parallel lines whose intersection is very sensitive.
@practice
? Compute $\|(3,-4,1)\|_1$, $\|\cdot\|_2$, $\|\cdot\|_\infty$.
= $8$, $\sqrt{26}$, $4$.
? What is $\kappa_2$ of an orthogonal matrix?
= 1 — perfectly conditioned.
? Find $\kappa_2$ of $\operatorname{diag}(100,0.01)$.
= $100/0.01=10^4$.
? Why is solving $A^TA\mathbf x=A^T\mathbf b$ risky when $\kappa(A)=10^8$?
= $\kappa(A^TA)=10^{16}$, so all double-precision digits can be lost.
@read
MIT 18.330 — Conditioning and stability | https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/

### iterative | Iterative methods for large systems | 75
For huge sparse systems (millions of unknowns from discretized PDEs), factoring is too expensive. Iterative methods improve a guess using only matrix–vector products.

**Splitting methods.** Write $A=M-N$ with $M$ easy to invert and iterate $M\mathbf x_{k+1}=N\mathbf x_k+\mathbf b$.
- **Jacobi:** $M=D$ (the diagonal).
- **Gauss–Seidel:** $M=D+L$ (use new values as soon as they're computed).

!thm Convergence :: The splitting iteration converges for every start iff the spectral radius $\rho(M^{-1}N)<1$. Both Jacobi and Gauss–Seidel converge if $A$ is **strictly diagonally dominant**; Gauss–Seidel also converges for symmetric positive definite $A$.

The error shrinks by about $\rho$ per step, so $\rho$ close to 1 means slow convergence — typical for fine PDE grids.

**Krylov methods** search the space $\operatorname{span}\{\mathbf b,A\mathbf b,A^2\mathbf b,\dots\}$:
- **Conjugate gradient (CG)** for symmetric positive definite $A$: minimizes the error in the $A$-norm over the Krylov space; converges in at most $n$ steps exactly, and much faster when $\kappa$ is small (error roughly $\left(\frac{\sqrt\kappa-1}{\sqrt\kappa+1}\right)^k$).
- **GMRES** for general matrices.

**Preconditioning** — solving $P^{-1}A\mathbf x=P^{-1}\mathbf b$ with $P\approx A$ but easy to invert — is often what makes large problems solvable at all.
@example
Do two Jacobi steps for $4x+y=9$, $x+3y=5$ from $(0,0)$. (The exact solution is $(2,1)$.)
@solution
Jacobi: $x_{k+1}=\frac{9-y_k}{4}$, $y_{k+1}=\frac{5-x_k}{3}$.

Step 1: $(2.25,1.667)$. Step 2: $x=\frac{9-1.667}{4}=1.833$, $y=\frac{5-2.25}{3}=0.917$.

Converging toward $(2,1)$; the matrix is diagonally dominant, so convergence is guaranteed.
@practice
? Is $\begin{pmatrix}5&2&1\\1&4&1\\2&1&6\end{pmatrix}$ strictly diagonally dominant?
= Yes: $5>3$, $4>2$, $6>3$.
? Do one Gauss–Seidel step for the example above from $(0,0)$.
= $x=9/4=2.25$, then $y=(5-2.25)/3\approx0.917$ — already closer than Jacobi's first step.
? Why are iterative methods preferred for sparse $A$ with $n=10^6$?
= LU fill-in can destroy sparsity and cost far more memory and time; matrix–vector products cost only $O(\text{nonzeros})$.
? If $\rho=0.99$, roughly how many iterations reduce the error by $10^{-6}$?
= $0.99^k=10^{-6}$: $k\approx1375$.
@read
MIT 18.330 — Iterative methods | https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/

## Unit 3: Approximation and Differential Equations

### interpolation | Polynomial interpolation | 75
Given points $(x_0,y_0),\dots,(x_n,y_n)$ with distinct $x_i$, there is a **unique** polynomial of degree $\le n$ through them.

**Lagrange form:** $p(x)=\sum_iy_i\ell_i(x)$ with $\ell_i(x)=\prod_{j\ne i}\frac{x-x_j}{x_i-x_j}$.

**Newton form** with divided differences: $p(x)=f[x_0]+f[x_0,x_1](x-x_0)+f[x_0,x_1,x_2](x-x_0)(x-x_1)+\cdots$ — easy to extend when adding points.

!thm Interpolation error :: If $f$ has $n+1$ continuous derivatives, $f(x)-p(x)=\dfrac{f^{(n+1)}(\xi)}{(n+1)!}\prod_{i=0}^n(x-x_i)$ for some $\xi$ in the span of the points.

!warn Runge's phenomenon :: With **equally spaced** points, high-degree interpolation of $f(x)=\frac{1}{1+25x^2}$ on $[-1,1]$ oscillates wildly near the endpoints and gets *worse* as $n$ grows.

Remedies:
- **Chebyshev points** $x_i=\cos\frac{(2i+1)\pi}{2n+2}$ cluster near the endpoints and minimize $\max|\prod(x-x_i)|$; interpolation then converges rapidly for smooth $f$.
- **Piecewise polynomials** — especially **cubic splines**, which match values and are $C^2$ — are used in graphics, CAD and data fitting.
@example
Find the polynomial through $(0,1)$, $(1,3)$, $(2,7)$.
@solution
Divided differences: $f[0,1]=2$, $f[1,2]=4$, $f[0,1,2]=\frac{4-2}{2}=1$.

Newton form: $p(x)=1+2x+1\cdot x(x-1)=x^2+x+1$. Check: $p(2)=7$ ✓.
@practice
? Write the Lagrange basis polynomial $\ell_0$ for nodes $0,1,2$.
= $\ell_0=\frac{(x-1)(x-2)}{2}$.
? Bound the error of linear interpolation of $\sin x$ between $0$ and $0.1$.
= $|f''|\le1$ and $\max|x(x-0.1)|=0.0025$: error $\le\frac{0.0025}{2}=1.25\times10^{-3}$.
? Why is interpolation by one high-degree polynomial through 50 equally spaced data points a bad idea?
= Runge-type oscillations and severe ill-conditioning; use splines or Chebyshev nodes.
? How many conditions determine a natural cubic spline through $n+1$ points?
= $4n$ coefficients; $2n$ interpolation, $2(n-1)$ smoothness ($C^1$, $C^2$) and 2 end conditions ($S''=0$).
@read
MIT 18.330 — Interpolation | https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/

### quadrature | Numerical integration | 75
Approximate $\int_a^bf$ by a weighted sum $\sum w_if(x_i)$.

**Newton–Cotes rules** integrate an interpolating polynomial. With $n$ subintervals of width $h$ (composite rules):
- **Trapezoid:** $T_n=h\left[\tfrac12f_0+f_1+\cdots+f_{n-1}+\tfrac12f_n\right]$, error $-\frac{(b-a)h^2}{12}f''(\xi)$.
- **Simpson** ($n$ even): $S_n=\frac h3[f_0+4f_1+2f_2+4f_3+\cdots+4f_{n-1}+f_n]$, error $-\frac{(b-a)h^4}{180}f^{(4)}(\xi)$.

Halving $h$ divides the trapezoid error by 4 and Simpson's by 16.

!key Richardson extrapolation :: Since $T_h\approx I+Ch^2$, the combination $\frac{4T_{h/2}-T_h}{3}$ cancels the $h^2$ term — this *is* Simpson's rule. Repeating gives **Romberg integration**.

**Gaussian quadrature** chooses nodes and weights optimally: $n$ points integrate polynomials of degree $2n-1$ exactly. The nodes are roots of Legendre polynomials. E.g. 2-point Gauss on $[-1,1]$: $f\left(-\frac{1}{\sqrt3}\right)+f\left(\frac{1}{\sqrt3}\right)$.

**Adaptive quadrature** refines only where the integrand is difficult. For **periodic** smooth integrands over a full period, the plain trapezoid rule converges exponentially fast — a pleasant surprise explained by Fourier series.
@example
Approximate $\int_0^1e^{x}dx$ with $T_2$ and $S_2$. (Exact: $e-1\approx1.718282$.)
@solution
$h=0.5$: $f_0=1$, $f_1=e^{0.5}\approx1.648721$, $f_2=e\approx2.718282$.

$T_2=0.5[0.5+1.648721+1.359141]=1.753931$ (error $3.6\times10^{-2}$).

$S_2=\frac{0.5}{3}[1+4(1.648721)+2.718282]=1.718861$ (error $5.8\times10^{-4}$).
@practice
? Apply the 2-point Gauss rule to $\int_{-1}^1x^2dx$.
= $\frac13+\frac13=\frac23$ — exact.
? If $T_{10}$ has error $10^{-3}$, about what is the error of $T_{20}$?
= $2.5\times10^{-4}$ (quartered).
? Show Simpson's rule is exact for cubics on one panel $[-1,1]$ (with $h=1$).
= $\frac13[f(-1)+4f(0)+f(1)]$ gives $\frac23$ for $x^2$ and $0$ for $x^3$ and $x$ — matching the exact integrals.
? How many trapezoid subintervals guarantee error $<10^{-6}$ for $\int_0^1\sin x\,dx$?
= $\frac{h^2}{12}\cdot1<10^{-6}$: $h<0.00346$, so $n\ge289$.
@read
MIT 18.330 — Numerical integration | https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/

### ode-solvers | ODE solvers: Euler and Runge–Kutta | 75
To solve $y'=f(t,y)$, $y(t_0)=y_0$ numerically, step forward with step size $h$.

**Euler:** $y_{n+1}=y_n+hf(t_n,y_n)$. Local error $O(h^2)$ per step, global error $O(h)$ — **first order**.

**Heun / improved Euler** (RK2): predict with Euler, then average the slopes at both ends. Global error $O(h^2)$.

!thm Classical fourth-order Runge–Kutta (RK4) ::
$k_1=f(t_n,y_n)$, $k_2=f(t_n+\tfrac h2,y_n+\tfrac h2k_1)$, $k_3=f(t_n+\tfrac h2,y_n+\tfrac h2k_2)$, $k_4=f(t_n+h,y_n+hk_3)$; then $y_{n+1}=y_n+\tfrac h6(k_1+2k_2+2k_3+k_4)$. Global error $O(h^4)$.

Halving $h$ reduces RK4's error about 16-fold — the workhorse of scientific computing for non-stiff problems.

**Adaptive step size:** embedded pairs (like Dormand–Prince, behind MATLAB's ode45 and SciPy's RK45) estimate the local error at each step and adjust $h$ automatically.

**Multistep methods** (Adams–Bashforth/Moulton) reuse previous slopes for efficiency.

!key Order checks :: Run with $h$ and $h/2$. If the error ratio is about $2^p$, the method has order $p$ — the standard way to test your code.
@example
Take one Euler step and one RK4 step of size $h=0.1$ for $y'=y$, $y(0)=1$. (Exact $e^{0.1}=1.105171$.)
@solution
Euler: $y_1=1+0.1(1)=1.1$ (error $5.2\times10^{-3}$).

RK4: $k_1=1$, $k_2=1.05$, $k_3=1.0525$, $k_4=1.10525$. $y_1=1+\frac{0.1}{6}(1+2.1+2.105+1.10525)=1.1051708$ (error about $8\times10^{-8}$).
@practice
? With Euler's method, $h=0.1$ gives error $0.05$ at $t=1$. Predict the error with $h=0.05$.
= First order: about $0.025$.
? Write $y''+y=0$ as a first-order system suitable for RK4.
= $y_1'=y_2$, $y_2'=-y_1$.
? How many function evaluations does RK4 use per step?
= Four.
? Errors of a method at $h=0.1$ and $0.05$ are $3.2\times10^{-5}$ and $2\times10^{-6}$. What's the order?
= Ratio 16 $=2^4$: fourth order.
@read
MIT 18.330 — ODE solvers | https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/

### stiffness | Stability and stiff equations | 75
Apply a method to the **test equation** $y'=\lambda y$ ($\operatorname{Re}\lambda<0$, so the true solution decays). Euler gives $y_{n+1}=(1+h\lambda)y_n$, which decays only if $|1+h\lambda|<1$. For real $\lambda<0$ that requires
$$h<\frac{2}{|\lambda|}.$$
Violate it and the numerical solution **explodes**, however accurate the method is supposed to be.

!def Stiffness :: A problem is stiff when it contains very fast decaying components (large $|\lambda|$) alongside the slow behavior of interest. Explicit methods are then forced to use tiny steps for stability, not accuracy.

Stiff problems are everywhere: chemical kinetics, circuits, and the method of lines for the heat equation (eigenvalues up to $\sim-4k/\Delta x^2$, giving the famous restriction $\Delta t\le\frac{\Delta x^2}{2k}$).

**Implicit methods** fix this. **Backward Euler**: $y_{n+1}=y_n+hf(t_{n+1},y_{n+1})$, i.e. $y_{n+1}=\frac{y_n}{1-h\lambda}$ for the test equation, which decays for **every** $h>0$ (**A-stable**). The price: solve an equation (often a linear system, via Newton) each step.

**Trapezoidal rule / Crank–Nicolson** is second-order and A-stable; **BDF** methods (MATLAB's ode15s) are the standard stiff solvers.

!key :: If an explicit solver takes absurdly many steps on a problem whose solution looks smooth, suspect stiffness and switch to an implicit solver.
@example
For $y'=-1000y$, $y(0)=1$, compare Euler and backward Euler with $h=0.01$.
@solution
$h\lambda=-10$.

Euler: $y_{n+1}=(1-10)y_n=-9y_n$, so $y_n=(-9)^n$ — explodes, while the true solution is essentially 0 after $t=0.01$.

Backward Euler: $y_{n+1}=\frac{y_n}{1+10}$, so $y_n=11^{-n}\to0$ — qualitatively correct.
@practice
? What is the largest stable Euler step for $y'=-50y$?
= $h<2/50=0.04$.
? Is backward Euler stable for $y'=\lambda y$ with $\lambda=-10^6$ and $h=1$?
= Yes: $|1/(1+10^6)|<1$.
? For the heat equation with $k=1$ and $\Delta x=0.01$, what time step does explicit Euler require?
= $\Delta t\le\frac{10^{-4}}{2}=5\times10^{-5}$.
? Why isn't backward Euler used for everything?
= Each step requires solving a (possibly nonlinear) system — more expensive per step; for non-stiff problems explicit methods are cheaper.
@read
MIT 18.330 — Stiff equations | https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/

### least-squares-num | Least squares, QR and the SVD in practice | 75
Data fitting means solving overdetermined $A\mathbf x\approx\mathbf b$ in the least-squares sense. Three ways, in order of increasing robustness:

1. **Normal equations** $A^TA\mathbf x=A^T\mathbf b$ via Cholesky — fastest, but squares the condition number. Fine when $A$ is well-conditioned.
2. **QR factorization** $A=QR$ ($Q$ with orthonormal columns): solve $R\mathbf x=Q^T\mathbf b$. Computed stably with **Householder reflections** (not classical Gram–Schmidt, which loses orthogonality). This is the default (NumPy's lstsq uses an SVD-based LAPACK routine; MATLAB's backslash uses QR).
3. **SVD** $A=U\Sigma V^T$: $\mathbf x=V\Sigma^+U^T\mathbf b$, where $\Sigma^+$ inverts the nonzero singular values. Most expensive, but handles **rank-deficient** and nearly rank-deficient problems.

!key Truncation and regularization :: When small singular values amplify noise, discard them (**truncated SVD**) or add a penalty: **ridge regression / Tikhonov** minimizes $\|A\mathbf x-\mathbf b\|^2+\alpha\|\mathbf x\|^2$, giving $(A^TA+\alpha I)\mathbf x=A^T\mathbf b$, which damps the unstable directions.

The **pseudoinverse** $A^+=V\Sigma^+U^T$ gives the minimum-norm least-squares solution and generalizes $A^{-1}$ to every matrix.

**Principal component analysis** is the SVD of a centered data matrix; **low-rank approximation** (Eckart–Young) compresses images and powers recommender systems.
@example
Fit $y=c_0+c_1x$ to $(0,1)$, $(1,2)$, $(2,2)$ by least squares.
@solution
$A=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix}$, $\mathbf b=(1,2,2)$. $A^TA=\begin{pmatrix}3&3\\3&5\end{pmatrix}$, $A^T\mathbf b=(5,6)$.

Solving: $3c_0+3c_1=5$, $3c_0+5c_1=6$ ⇒ $c_1=\frac12$, $c_0=\frac76$. Best line $y=\frac76+\frac12x$. (QR gives the same answer with better numerical behavior on harder problems.)
@practice
? Why does classical Gram–Schmidt lose accuracy for nearly dependent columns?
= Subtracting nearly equal projections causes cancellation, so the computed $Q$ is far from orthogonal; Householder (or modified Gram–Schmidt) fixes this.
? Find the pseudoinverse of $A=\begin{pmatrix}2&0\\0&0\end{pmatrix}$.
= $\begin{pmatrix}\tfrac12&0\\0&0\end{pmatrix}$.
? If $\kappa(A)=10^6$, what is $\kappa(A^TA)$?
= $10^{12}$.
? What does the ridge parameter $\alpha$ trade off?
= Data fit versus solution size/stability: larger $\alpha$ gives a smaller, more stable but more biased solution.
@read
MIT 18.06SC — Lectures 16–17 and 29 | https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/
`
});
