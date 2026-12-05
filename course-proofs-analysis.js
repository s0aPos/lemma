LEMMA.addCourse({
id: 'proofs-analysis', order: 3, symbol: 'ε', title: 'Proofs & Real Analysis', area: 'Calculus & Analysis', level: 'Advanced', length: 'Year', weeks: 32, hours: 8,
short: 'Learn to read and write proofs, then rebuild calculus rigorously: completeness, sequences, continuity, the Riemann integral and uniform convergence.',
description: String.raw`The bridge from computational mathematics to the mathematics of proof. **Semester 1** teaches logic, sets, proof techniques (direct, contrapositive, contradiction, induction), relations, functions, cardinality and the axioms of the real numbers. **Semester 2** is a first course in real analysis: the $\varepsilon$–$N$ and $\varepsilon$–$\delta$ definitions, Bolzano–Weierstrass, compactness, continuity, differentiability, the Riemann integral, and uniform convergence of sequences and series of functions.`,
prereqs: ['Calculus I & II', 'Comfort with algebra; no prior proof experience needed'],
outcomes: [
 'Read, write and critique proofs using direct argument, contrapositive, contradiction and induction',
 'Work precisely with sets, functions, equivalence relations and countable and uncountable sets',
 'Use the completeness axiom and suprema to prove the foundational theorems of calculus',
 'Prove limits with $\\varepsilon$–$N$ and $\\varepsilon$–$\\delta$ arguments',
 'Prove the extreme value, intermediate value and mean value theorems and the fundamental theorem of calculus',
 'Distinguish pointwise from uniform convergence and know what each preserves'
],
resources: [
 { t: 'Book of Proof — Richard Hammack (free)', u: 'https://richardhammack.github.io/BookOfProof/', d: 'Semester 1 companion: logic, sets, proof techniques, functions, cardinality.' },
 { t: 'Basic Analysis — Jiří Lebl (free)', u: 'https://www.jirka.org/ra/', d: 'Semester 2 companion: a complete rigorous first analysis course.' },
 { t: 'MIT 18.100A Real Analysis', u: 'https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/', d: 'Lecture videos and notes for Semester 2.' },
 { t: 'Overleaf (write proofs in LaTeX)', u: 'https://www.overleaf.com/', d: 'Typing proofs cleanly makes gaps easier to see.' }
],
text: String.raw`
# Semester 1: Introduction to Proof
## Unit 1: Logic and Sets

### logic | Statements, connectives and truth tables | 60
A **statement** is a sentence that is either true or false. Compound statements are built with connectives:

- **Negation** $\neg P$ ("not $P$").
- **Conjunction** $P\wedge Q$ ("$P$ and $Q$"), true only when both are true.
- **Disjunction** $P\vee Q$ ("$P$ or $Q$"), *inclusive*: true when at least one is true.
- **Conditional** $P\Rightarrow Q$ ("if $P$ then $Q$"), false **only** when $P$ is true and $Q$ is false.
- **Biconditional** $P\Leftrightarrow Q$ ("$P$ if and only if $Q$").

!warn Vacuous truth :: "If $P$ then $Q$" is true whenever $P$ is false. "If $2+2=5$, then the moon is cheese" is a true statement. This is not a trick; it's what makes "for all $x$, if $x>3$ then $x^2>9$" true without worrying about $x\le3$.

Two statements are **logically equivalent** ($\equiv$) if they have the same truth table. The essential ones:

!thm Equivalences you'll use constantly ::
- **Contrapositive:** $P\Rightarrow Q\ \equiv\ \neg Q\Rightarrow\neg P$.
- **De Morgan:** $\neg(P\wedge Q)\equiv\neg P\vee\neg Q$ and $\neg(P\vee Q)\equiv\neg P\wedge\neg Q$.
- **Negating a conditional:** $\neg(P\Rightarrow Q)\equiv P\wedge\neg Q$.
- **Conditional as disjunction:** $P\Rightarrow Q\equiv\neg P\vee Q$.

The **converse** $Q\Rightarrow P$ is **not** equivalent to $P\Rightarrow Q$. "If $n$ is divisible by 4 then $n$ is even" is true; its converse is false.
@example
Show with a truth table that $P\Rightarrow Q$ is equivalent to $\neg Q\Rightarrow\neg P$ but not to $Q\Rightarrow P$.
@solution
For $(P,Q)=$ (T,T), (T,F), (F,T), (F,F):

- $P\Rightarrow Q$: T, F, T, T.
- $\neg Q\Rightarrow\neg P$: ($\neg Q,\neg P$) = (F,F), (T,F), (F,T), (T,T) give T, F, T, T — **identical**.
- $Q\Rightarrow P$: T, T, F, T — differs in rows 2 and 3.
@practice
? Negate "If it rains, then I bring an umbrella."
= "It rains and I do not bring an umbrella."
? Is $(P\Rightarrow Q)\wedge(Q\Rightarrow R)\Rightarrow(P\Rightarrow R)$ a tautology?
= Yes. If it were false we'd need $P$ true, $R$ false, and both hypotheses true; then $Q$ is true (from the first), so $R$ is true (from the second) — contradiction.
? Write the contrapositive and converse of "If $f$ is differentiable at $a$, then $f$ is continuous at $a$." Which is true?
= Contrapositive: "If $f$ is not continuous at $a$, then $f$ is not differentiable at $a$" (true). Converse: "If $f$ is continuous at $a$, it is differentiable at $a$" (false: $|x|$ at 0).
? Use De Morgan to simplify $\neg(\neg P\vee Q)$.
= $P\wedge\neg Q$.
@read
Hammack, Book of Proof — Chapter 2 | https://richardhammack.github.io/BookOfProof/

### quantifiers | Quantifiers and negation | 60
Mathematics is full of statements about *all* or *some* objects.

- **Universal:** $\forall x\in S,\ P(x)$ — "for every $x$ in $S$, $P(x)$."
- **Existential:** $\exists x\in S,\ P(x)$ — "there is at least one $x$ in $S$ with $P(x)$."

!thm Negating quantifiers :: $\neg(\forall x,\ P(x))\equiv\exists x,\ \neg P(x)$ and $\neg(\exists x,\ P(x))\equiv\forall x,\ \neg P(x)$.

To negate, flip every quantifier and negate the inner statement. To **disprove** a universal statement, one counterexample suffices.

!warn Order matters :: $\forall x\,\exists y\,(y>x)$ ("every number has a bigger one") is true in $\mathbb R$. $\exists y\,\forall x\,(y>x)$ ("some number beats everything") is false. Swapping quantifiers changes meaning.

This will matter enormously in analysis. The definition of $\lim_{n\to\infty}a_n=L$ is
$$\forall\varepsilon>0\ \exists N\ \forall n\ge N,\ |a_n-L|<\varepsilon.$$
Its negation, "$a_n$ does **not** converge to $L$", is
$$\exists\varepsilon>0\ \forall N\ \exists n\ge N,\ |a_n-L|\ge\varepsilon.$$
Being able to produce such negations mechanically is half of learning analysis.
@example
Negate: "For every $\varepsilon>0$ there is $\delta>0$ such that for all $x$, if $|x-a|<\delta$ then $|f(x)-f(a)|<\varepsilon$."
@solution
Flip quantifiers and negate the conditional ($\neg(P\Rightarrow Q)\equiv P\wedge\neg Q$):

"There exists $\varepsilon>0$ such that for every $\delta>0$ there is an $x$ with $|x-a|<\delta$ **and** $|f(x)-f(a)|\ge\varepsilon$."

This is what it means for $f$ to be **discontinuous** at $a$.
@practice
? Negate "Every student passed some exam."
= "Some student failed every exam" ($\exists s\,\forall e$, $s$ did not pass $e$).
? True or false in $\mathbb Z$: $\forall n\,\exists m\,(n+m=0)$? And $\exists m\,\forall n\,(n+m=0)$?
= First true ($m=-n$). Second false.
? Negate "$f$ is bounded": $\exists M\,\forall x,\ |f(x)|\le M$.
= $\forall M\,\exists x,\ |f(x)|>M$.
? Disprove: "For all real $x$, $x^2>x$."
= Counterexample $x=\tfrac12$: $\tfrac14<\tfrac12$.
@read
Hammack, Book of Proof — §2.7–2.10 | https://richardhammack.github.io/BookOfProof/

### sets | Sets and set operations | 60
A **set** is a collection of objects; $x\in A$ means $x$ is an element of $A$. Sets are equal when they have the same elements. Notation: $\mathbb N=\{1,2,3,\dots\}$, $\mathbb Z$, $\mathbb Q$, $\mathbb R$; set-builder notation $\{x\in\mathbb R: x^2<2\}$.

Operations:
- $A\cup B$ (union), $A\cap B$ (intersection), $A\setminus B$ (difference), $A^c$ (complement in a universe $U$).
- $A\times B=\{(a,b):a\in A,b\in B\}$ (Cartesian product).
- $\mathcal P(A)$, the **power set** — the set of all subsets of $A$. If $|A|=n$, then $|\mathcal P(A)|=2^n$.

!key Proving set equality :: To show $A=B$, show $A\subseteq B$ and $B\subseteq A$. To show $A\subseteq B$: "Let $x\in A$. … Therefore $x\in B$."

!thm De Morgan's laws for sets :: $(A\cup B)^c=A^c\cap B^c$ and $(A\cap B)^c=A^c\cup B^c$. These extend to any family: $\left(\bigcup_\alpha A_\alpha\right)^c=\bigcap_\alpha A_\alpha^c$.

Indexed families appear constantly in analysis, e.g. $\bigcap_{n=1}^\infty\left(0,\tfrac1n\right)=\varnothing$ while $\bigcap_{n=1}^\infty\left[0,\tfrac1n\right]=\{0\}$.
@example
Prove $A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$.
@solution
($\subseteq$) Let $x\in A\cap(B\cup C)$. Then $x\in A$, and $x\in B$ or $x\in C$. If $x\in B$, then $x\in A\cap B$; if $x\in C$, then $x\in A\cap C$. Either way $x\in(A\cap B)\cup(A\cap C)$.

($\supseteq$) Let $x\in(A\cap B)\cup(A\cap C)$. In either case $x\in A$, and $x\in B$ or $x\in C$, so $x\in B\cup C$. Hence $x\in A\cap(B\cup C)$. ∎
@practice
? List $\mathcal P(\{1,2\})$.
= $\{\varnothing,\{1\},\{2\},\{1,2\}\}$.
? Compute $\bigcup_{n=1}^\infty[1/n,1]$.
= $(0,1]$.
? Prove $A\setminus B=A\cap B^c$.
= $x\in A\setminus B\iff x\in A$ and $x\notin B\iff x\in A$ and $x\in B^c\iff x\in A\cap B^c$.
? Is $A\times B=B\times A$ in general?
= No: $(1,2)\in\{1\}\times\{2\}$ but not in $\{2\}\times\{1\}$.
@read
Hammack, Book of Proof — Chapter 1 | https://richardhammack.github.io/BookOfProof/

## Unit 2: Proof Techniques

### direct-proof | Direct proof | 75
To prove $P\Rightarrow Q$ directly: **assume $P$**, then use definitions, known results and logic to **deduce $Q$**.

The secret of proofs at this stage is **definitions**. Unpack every term into its definition, and the proof often writes itself.

!def Even and odd :: An integer $n$ is **even** if $n=2k$ for some integer $k$, and **odd** if $n=2k+1$ for some integer $k$.

!def Divisibility :: $a\mid b$ ("$a$ divides $b$") if $b=ak$ for some integer $k$.

#### Anatomy of a good proof
1. State what you assume and what you will show.
2. Unpack the hypotheses with definitions, introducing names for the new objects ("so $n=2k$ for some $k\in\mathbb Z$").
3. Work toward the *definition* of the conclusion.
4. Conclude explicitly, and mark the end (∎).

!warn :: Never start from the conclusion and work "backwards" to something true, unless every step is reversible. Scratch work can go backwards; the written proof goes forwards.

**Proof by cases** splits into exhaustive possibilities (e.g. $n$ even / $n$ odd) and proves the result in each.
@example
Prove: if $a\mid b$ and $b\mid c$, then $a\mid c$.
@solution
Assume $a\mid b$ and $b\mid c$. Then $b=ak$ and $c=b\ell$ for some integers $k,\ell$.

Substituting, $c=(ak)\ell=a(k\ell)$. Since $k\ell$ is an integer, $a\mid c$. ∎
@practice
? Prove that the sum of two odd integers is even.
= $(2k+1)+(2\ell+1)=2(k+\ell+1)$.
? Prove that if $n$ is odd, then $n^2$ is odd.
= $n=2k+1$, $n^2=4k^2+4k+1=2(2k^2+2k)+1$.
? Prove that $n^2+n$ is even for every integer $n$.
= Cases. $n=2k$: $n^2+n=2k(2k+1)$. $n=2k+1$: $n^2+n=(2k+1)(2k+2)=2(2k+1)(k+1)$. (Or: $n(n+1)$ is a product of consecutive integers, one of which is even.)
? Prove: if $a\mid b$ and $a\mid c$, then $a\mid(bx+cy)$ for all integers $x,y$.
= $b=ak$, $c=a\ell$, so $bx+cy=a(kx+\ell y)$.
@read
Hammack, Book of Proof — Chapter 4 | https://richardhammack.github.io/BookOfProof/

### contrapositive-contradiction | Contrapositive and contradiction | 75
#### Contrapositive
Since $P\Rightarrow Q\equiv\neg Q\Rightarrow\neg P$, you may instead **assume $\neg Q$ and prove $\neg P$**. Use it when $\neg Q$ gives you something concrete to work with and $P$ doesn't.

#### Contradiction
To prove $P$, **assume $\neg P$ and derive a contradiction** (something of the form $R\wedge\neg R$). Then $\neg P$ is impossible, so $P$ holds.

!thm Euclid :: There are infinitely many primes.

*Proof.* Suppose not: let $p_1,\dots,p_n$ be all the primes. Consider $N=p_1p_2\cdots p_n+1$. $N>1$, so it has a prime factor $p$, which must be one of the $p_i$. Then $p\mid N$ and $p\mid p_1\cdots p_n$, so $p\mid1$ — impossible. ∎

!thm The square root of 2 is irrational :: There are no integers $a,b$ with $\sqrt2=a/b$.

*Proof.* Suppose $\sqrt2=a/b$ in lowest terms. Then $a^2=2b^2$, so $a^2$ is even and hence $a$ is even (contrapositive of the last lesson's exercise), say $a=2k$. Then $4k^2=2b^2$, so $b^2=2k^2$ and $b$ is even too — contradicting lowest terms. ∎

!key Which to choose? :: Try direct first. If the conclusion is a negative statement ("is irrational," "there is no…," "infinitely many"), contradiction is natural. If the hypothesis is awkward but the negated conclusion is concrete, try contrapositive.
@example
Prove: if $n^2$ is even, then $n$ is even.
@solution
**Contrapositive:** we prove "if $n$ is odd, then $n^2$ is odd."

If $n=2k+1$, then $n^2=4k^2+4k+1=2(2k^2+2k)+1$, which is odd. ∎

(A direct attempt starting from "$n^2=2m$" stalls — we can't take square roots of integers usefully.)
@practice
? Prove by contrapositive: if $xy$ is irrational, then $x$ or $y$ is irrational.
= Contrapositive: if $x$ and $y$ are both rational, $x=a/b$, $y=c/d$, then $xy=ac/(bd)$ is rational.
? Prove that $\sqrt3$ is irrational.
= If $\sqrt3=a/b$ in lowest terms, $a^2=3b^2$, so $3\mid a^2$, hence $3\mid a$ (3 is prime). Write $a=3k$: $3k^2=b^2$, so $3\mid b$. Contradiction.
? Prove there is no largest even integer.
= If $M$ were the largest, $M+2$ is even and larger. Contradiction.
? Prove: if $a+b\ge20$, then $a\ge10$ or $b\ge10$.
= Contrapositive: if $a<10$ and $b<10$ then $a+b<20$.
@read
Hammack, Book of Proof — Chapters 5–6 | https://richardhammack.github.io/BookOfProof/

### induction | Mathematical induction | 75
!thm Principle of induction :: Let $P(n)$ be a statement for each $n\in\mathbb N$. If (1) $P(1)$ is true, and (2) for every $k\ge1$, $P(k)\Rightarrow P(k+1)$, then $P(n)$ is true for all $n\in\mathbb N$.

Think of dominoes: the first falls, and each knocks over the next.

Template:
1. **Base case.** Verify $P(1)$ (or $P(n_0)$ if starting elsewhere).
2. **Inductive step.** "Assume $P(k)$ for some $k\ge1$ (the inductive hypothesis). We show $P(k+1)$." Then **use** the hypothesis.
3. Conclude by induction.

!warn :: The most common error is never using the inductive hypothesis, or proving $P(k+1)$ by assuming it. The second most common: forgetting the base case. "All horses are the same color" fails because the step from $k=1$ to $k=2$ doesn't work.

Induction proves formulas, inequalities, divisibility statements, and facts about recursively defined objects.
@example
Prove $1+2+\cdots+n=\dfrac{n(n+1)}{2}$ for all $n\ge1$.
@solution
**Base:** $n=1$: $1=\frac{1\cdot2}{2}$ ✓.

**Step:** Assume $1+\cdots+k=\frac{k(k+1)}{2}$. Then
$$1+\cdots+k+(k+1)=\frac{k(k+1)}{2}+(k+1)=\frac{(k+1)(k+2)}{2},$$
which is the formula for $n=k+1$. By induction it holds for all $n$. ∎
@practice
? Prove $1+3+5+\cdots+(2n-1)=n^2$.
= Base $1=1$. Step: $k^2+(2k+1)=(k+1)^2$.
? Prove $2^n>n$ for all $n\ge1$.
= Base $2>1$. Step: $2^{k+1}=2\cdot2^k>2k\ge k+1$ for $k\ge1$.
? Prove $3\mid(4^n-1)$ for all $n\ge1$.
= Base $3\mid3$. Step: $4^{k+1}-1=4(4^k-1)+3$, both terms divisible by 3.
? Prove Bernoulli's inequality $(1+x)^n\ge1+nx$ for $x>-1$, $n\ge1$.
= Base equality. Step: $(1+x)^{k+1}\ge(1+kx)(1+x)=1+(k+1)x+kx^2\ge1+(k+1)x$, using $1+x>0$.
@read
Hammack, Book of Proof — Chapter 10 | https://richardhammack.github.io/BookOfProof/

### strong-induction | Strong induction and well-ordering | 60
!thm Strong induction :: If $P(1)$ holds, and for every $k\ge1$, $\big(P(1)\wedge\cdots\wedge P(k)\big)\Rightarrow P(k+1)$, then $P(n)$ holds for all $n$.

You may assume **all** earlier cases, not just the previous one. Use it when $P(k+1)$ depends on cases further back — as with recurrences like Fibonacci, or factorization into smaller pieces.

!thm Well-ordering principle :: Every nonempty subset of $\mathbb N$ has a least element.

Well-ordering, induction and strong induction are logically equivalent. Well-ordering gives "minimal counterexample" proofs: suppose the statement fails, take the **smallest** $n$ where it fails, and derive a contradiction by producing a smaller failure or showing $n$ actually works.

!thm Fundamental theorem of arithmetic (existence) :: Every integer $n\ge2$ is a product of primes.

*Proof by strong induction.* If $n$ is prime, done. Otherwise $n=ab$ with $2\le a,b<n$; by the strong inductive hypothesis, $a$ and $b$ are products of primes, so $n$ is too. ∎
@example
The Fibonacci numbers are $F_1=F_2=1$, $F_{n}=F_{n-1}+F_{n-2}$. Prove $F_n<2^n$ for all $n\ge1$.
@solution
**Base cases:** $F_1=1<2$, $F_2=1<4$. (Two are needed because the step uses two previous terms.)

**Step:** Let $k\ge2$ and assume $F_j<2^j$ for all $j\le k$. Then
$$F_{k+1}=F_k+F_{k-1}<2^k+2^{k-1}<2^k+2^k=2^{k+1}.$$
By strong induction, $F_n<2^n$ for all $n$. ∎
@practice
? Prove that every amount of postage of 12 cents or more can be made with 4- and 5-cent stamps.
= Bases 12, 13, 14, 15 ($4+4+4$, $4+4+5$, $4+5+5$, $5+5+5$). For $n\ge16$, $n-4\ge12$ works by hypothesis; add one 4-cent stamp.
? Prove every positive integer can be written as a sum of distinct powers of 2.
= Strong induction: for $n$, let $2^m$ be the largest power $\le n$. Then $n-2^m<2^m$ has a representation using powers below $2^m$; add $2^m$. (Base: $1=2^0$; also $0$ is the empty sum.)
? Use well-ordering to prove every integer $n\ge2$ has a prime divisor.
= Let $d$ be the least divisor of $n$ greater than 1. If $d=ab$ with $1<a<d$, then $a$ divides $n$ and is smaller — contradiction. So $d$ is prime.
? Why does ordinary induction struggle to prove the fundamental theorem of arithmetic?
= Knowing $k$ is a product of primes says nothing about $k+1$; the factors of $k+1$ are arbitrary smaller numbers.
@read
Hammack, Book of Proof — §10.2–10.3 | https://richardhammack.github.io/BookOfProof/

### number-proofs | Proofs in number theory: division and gcd | 75
Number theory is an ideal training ground: the objects are concrete, and the proofs are short but genuine.

!thm Division algorithm :: For integers $a$ and $b>0$ there are unique integers $q,r$ with $a=bq+r$ and $0\le r<b$.

*Existence* uses well-ordering on the set $\{a-bq\ge0\}$; *uniqueness* comes from subtracting two representations.

!def Greatest common divisor :: $\gcd(a,b)$ is the largest integer dividing both $a$ and $b$ (not both zero).

The **Euclidean algorithm** computes it by repeated division, using $\gcd(a,b)=\gcd(b,r)$.

!thm Bézout's identity :: For integers $a,b$ not both zero, there exist integers $x,y$ with $ax+by=\gcd(a,b)$. In fact $\gcd(a,b)$ is the smallest positive integer of this form.

!thm Euclid's lemma :: If $p$ is prime and $p\mid ab$, then $p\mid a$ or $p\mid b$.

*Proof.* If $p\nmid a$ then $\gcd(p,a)=1$, so $px+ay=1$. Multiply by $b$: $pbx+aby=b$. Both terms on the left are divisible by $p$, so $p\mid b$. ∎

Euclid's lemma is the key to **uniqueness** in the fundamental theorem of arithmetic. Number theory continues in the Number Theory course.
@example
Find $\gcd(252,198)$ and write it as $252x+198y$.
@solution
$252=1\cdot198+54$, $198=3\cdot54+36$, $54=1\cdot36+18$, $36=2\cdot18$. So $\gcd=18$.

Back-substitute: $18=54-36=54-(198-3\cdot54)=4\cdot54-198=4(252-198)-198=4\cdot252-5\cdot198$.

Check: $1008-990=18$ ✓.
@practice
? Find $\gcd(84,30)$.
= $84=2\cdot30+24$, $30=24+6$, $24=4\cdot6$: $6$.
? Prove that if $\gcd(a,b)=1$ and $a\mid bc$, then $a\mid c$.
= $ax+by=1$; multiply by $c$: $acx+bcy=c$. $a$ divides both terms.
? Prove that the product of any three consecutive integers is divisible by 6.
= Among three consecutive integers one is divisible by 3 and at least one is even; since $\gcd(2,3)=1$, 6 divides the product.
? Show that $\gcd(n,n+1)=1$.
= Any common divisor divides $(n+1)-n=1$.
@read
Hammack, Book of Proof — Chapter 4 (divisibility) and Chapter 7 | https://richardhammack.github.io/BookOfProof/

### proof-writing | Writing and reading proofs well | 60
A proof is an argument written for a human reader. Correctness is necessary but not sufficient.

!key Style rules that matter ::
- Write in **complete sentences**. Symbols are words; "$=$" is a verb.
- **Introduce every variable** before use: "Let $\varepsilon>0$." "Choose $N$ such that…"
- **Say what you're doing:** "We prove the contrapositive." "Suppose, for contradiction, …" "We proceed by induction on $n$."
- Don't start a sentence with a symbol. Don't use $\Rightarrow$ as shorthand for "so" in prose.
- **Signpost** the end of cases and the end of the proof.

#### Reading proofs actively
When you read a proof in a textbook:
1. Identify the hypotheses and the conclusion before reading the argument.
2. For each step, ask *why* it is true and *where* each hypothesis is used. If a hypothesis is never used, either the theorem is more general or you've missed something.
3. Try a small example to see the argument in action.
4. Then close the book and reconstruct the proof's main idea in two sentences.

#### Common errors
- **Proof by example** of a universal claim.
- **Circular reasoning** — assuming what you want to prove.
- **Reusing a letter** for two different objects ("$a=2k$ and $b=2k$" wrongly forces $a=b$).
- **Dividing by something that could be zero.**
- Confusing a statement with its **converse**.
@example
Find the error: "Claim: if $a\mid bc$ then $a\mid b$ or $a\mid c$. Proof: Let $bc=ak$. Then $b=ak/c$, so $a$ divides $b$."
@solution
Several problems: $ak/c$ need not be an integer, and $c$ could be 0. The claim itself is **false**: $6\mid 4\cdot9=36$, but $6\nmid4$ and $6\nmid9$. (It is true when $a$ is prime — Euclid's lemma.)
@practice
? What is wrong with: "Proof that $n^2-n+41$ is prime for all $n$: it holds for $n=1,2,\dots,10$"?
= Checking examples doesn't prove a universal claim — and it's false: $n=41$ gives $41^2$.
? Critique: "Let $x$ be odd and $y$ be odd, so $x=2k+1$ and $y=2k+1$."
= The same $k$ forces $x=y$. Use different letters: $y=2\ell+1$.
? Rewrite "$x$ even $\Rightarrow x=2k \Rightarrow x^2=4k^2 \Rightarrow$ even" as proper prose.
= "Suppose $x$ is even, so $x=2k$ for some integer $k$. Then $x^2=4k^2=2(2k^2)$, which is even."
? A "proof" that $1=2$ starts from $a=b$, derives $a^2-ab=a^2-b^2$, factors both sides and divides by $a-b$. What went wrong?
= Since $a=b$, $a-b=0$: the proof divided by zero.
@read
Hammack, Book of Proof — Chapter 4 (§4.4 on writing) | https://richardhammack.github.io/BookOfProof/

## Unit 3: Relations, Functions and Cardinality

### relations | Relations and equivalence relations | 75
A **relation** on a set $A$ is a subset $R\subseteq A\times A$; write $a\sim b$ when $(a,b)\in R$. A relation can be:
- **reflexive:** $a\sim a$ for all $a$;
- **symmetric:** $a\sim b\Rightarrow b\sim a$;
- **transitive:** $a\sim b$ and $b\sim c\Rightarrow a\sim c$.

!def Equivalence relation :: A relation that is reflexive, symmetric and transitive. The **equivalence class** of $a$ is $[a]=\{x\in A: x\sim a\}$.

!thm Partitions :: The equivalence classes of an equivalence relation partition $A$: every element lies in exactly one class. Conversely, every partition comes from an equivalence relation.

Equivalence relations formalize "the same in some respect" and let us build new objects as classes:
- **Congruence mod $n$:** $a\equiv b\pmod n$ iff $n\mid(a-b)$. The classes form $\mathbb Z_n$, central to number theory and algebra.
- **Rational numbers:** fractions $a/b$ and $c/d$ are equivalent iff $ad=bc$.
- **Similar matrices**, **homeomorphic spaces** and **isomorphic groups** are all equivalence relations.
@example
Show congruence mod 5 is an equivalence relation on $\mathbb Z$ and describe its classes.
@solution
Reflexive: $5\mid0=a-a$. Symmetric: if $5\mid(a-b)$, then $5\mid(b-a)$. Transitive: if $5\mid(a-b)$ and $5\mid(b-c)$, then $5\mid(a-b)+(b-c)=a-c$.

Classes: $[0],[1],[2],[3],[4]$, where $[r]=\{\dots,r-5,r,r+5,\dots\}$ — the integers with remainder $r$ on division by 5.
@practice
? Is "$a\le b$" an equivalence relation on $\mathbb R$?
= No: it is not symmetric ($1\le2$ but $2\not\le1$).
? On $\mathbb R$, define $x\sim y$ iff $x-y\in\mathbb Z$. Is it an equivalence relation? Describe the classes.
= Yes. Each class is $\{x+n:n\in\mathbb Z\}$, determined by the fractional part; classes correspond to $[0,1)$ (the circle).
? Find a relation that is symmetric and transitive but not reflexive.
= On $\{1,2\}$, $R=\{(1,1)\}$: $2\not\sim2$.
? How many equivalence relations are there on $\{1,2,3\}$?
= One per partition: 5.
@read
Hammack, Book of Proof — Chapter 11 | https://richardhammack.github.io/BookOfProof/

### functions | Functions: injections, surjections and bijections | 75
A **function** $f:A\to B$ assigns to each $a\in A$ exactly one $f(a)\in B$. $A$ is the **domain**, $B$ the **codomain**, and $f(A)$ the **range** (image).

!def Injective, surjective, bijective :: $f$ is **injective** (one-to-one) if $f(a_1)=f(a_2)\Rightarrow a_1=a_2$; **surjective** (onto) if every $b\in B$ equals $f(a)$ for some $a$; **bijective** if both.

!key Proof templates :: *Injective:* "Suppose $f(a_1)=f(a_2)$. … Therefore $a_1=a_2$." *Surjective:* "Let $b\in B$. Consider $a=\dots$ (found by solving $f(a)=b$). Then $f(a)=b$."

!thm Inverses :: $f:A\to B$ has an inverse $f^{-1}:B\to A$ (with $f^{-1}\circ f=\mathrm{id}_A$ and $f\circ f^{-1}=\mathrm{id}_B$) if and only if $f$ is bijective.

Compositions: if $f$ and $g$ are injective (surjective), so is $g\circ f$. Conversely, if $g\circ f$ is injective then $f$ is injective; if $g\circ f$ is surjective then $g$ is surjective.

**Images and preimages:** for $S\subseteq B$, $f^{-1}(S)=\{a:f(a)\in S\}$ makes sense even when $f$ has no inverse. Preimages behave perfectly with unions, intersections and complements; images only partly. This matters in topology, where continuity is defined by preimages.
@example
Show $f:\mathbb R\to\mathbb R$, $f(x)=3x-7$ is a bijection and find its inverse.
@solution
Injective: $3x_1-7=3x_2-7\Rightarrow x_1=x_2$.

Surjective: given $y$, let $x=\frac{y+7}{3}$; then $f(x)=y$.

So $f$ is bijective, with $f^{-1}(y)=\frac{y+7}{3}$.
@practice
? Is $f:\mathbb R\to\mathbb R$, $f(x)=x^2$ injective? Surjective?
= Neither: $f(1)=f(-1)$, and $-1$ is not in the range.
? Is $f:\mathbb Z\to\mathbb Z$, $f(n)=n+3$ a bijection?
= Yes; its inverse is $n\mapsto n-3$.
? Prove that if $g\circ f$ is injective, then $f$ is injective.
= If $f(a_1)=f(a_2)$, then $g(f(a_1))=g(f(a_2))$, so $a_1=a_2$ by injectivity of $g\circ f$.
? Give $f:\mathbb N\to\mathbb N$ that is injective but not surjective, and one that is surjective but not injective.
= $f(n)=2n$; and $g(n)=\lceil n/2\rceil$.
@read
Hammack, Book of Proof — Chapter 12 | https://richardhammack.github.io/BookOfProof/

### cardinality | Cardinality and countability | 90
Two sets have the **same cardinality**, $|A|=|B|$, if there is a bijection between them. For infinite sets this leads to surprises.

!def Countable :: $A$ is **countably infinite** if $|A|=|\mathbb N|$ — its elements can be listed $a_1,a_2,a_3,\dots$. **Countable** means finite or countably infinite.

- $\mathbb Z$ is countable: list $0,1,-1,2,-2,\dots$
- $\mathbb N\times\mathbb N$ is countable: list pairs by diagonals.
- $\mathbb Q$ is countable (a subset of the image of $\mathbb Z\times\mathbb N$).
- A countable union of countable sets is countable.

!thm Cantor :: $\mathbb R$ is uncountable.

*Proof (diagonal argument).* Suppose $(0,1)$ were listed $x_1,x_2,\dots$ with decimal expansions $x_i=0.d_{i1}d_{i2}d_{i3}\dots$ Define $y=0.e_1e_2e_3\dots$ with $e_i=5$ if $d_{ii}\ne5$ and $e_i=4$ otherwise. Then $y$ differs from each $x_i$ in the $i$th digit (and avoids the $0.4999\ldots=0.5$ ambiguity), so $y$ is not on the list. ∎

!thm Cantor's theorem :: For any set $A$, $|A|<|\mathcal P(A)|$. So there is no largest infinity.

!thm Schröder–Bernstein :: If there are injections $A\to B$ and $B\to A$, then $|A|=|B|$.

Consequence: since $\mathbb Q$ is countable and $\mathbb R$ is not, "most" real numbers are irrational — and the same argument shows most are transcendental.
@example
Show that $(0,1)$ and $\mathbb R$ have the same cardinality.
@solution
$f(x)=\tan\left(\pi x-\tfrac\pi2\right)$ maps $(0,1)$ bijectively onto $\mathbb R$: $\pi x-\frac\pi2$ ranges over $(-\frac\pi2,\frac\pi2)$, on which $\tan$ is a strictly increasing bijection onto $\mathbb R$.
@practice
? Show the set of even natural numbers has the same cardinality as $\mathbb N$.
= $n\mapsto2n$ is a bijection.
? Show $[0,1]$ and $(0,1)$ have the same cardinality.
= Schröder–Bernstein: inclusion $(0,1)\to[0,1]$ and $x\mapsto\frac{x}{2}+\frac14$ from $[0,1]$ into $(0,1)$ are injections.
? Is the set of all finite subsets of $\mathbb N$ countable?
= Yes: it is the union over $n$ of the finite sets $\{S\subseteq\{1,\dots,n\}\}$, a countable union of finite sets.
? Prove that the set of irrational numbers is uncountable.
= If it were countable, $\mathbb R=\mathbb Q\cup(\mathbb R\setminus\mathbb Q)$ would be a union of two countable sets, hence countable — contradiction.
@read
Hammack, Book of Proof — Chapter 14 | https://richardhammack.github.io/BookOfProof/

## Unit 4: The Real Numbers

### ordered-fields | Ordered fields and the completeness axiom | 75
Calculus silently relies on properties of $\mathbb R$ that $\mathbb Q$ lacks. We make them explicit.

$\mathbb R$ is an **ordered field**: it has $+$ and $\times$ with the usual algebraic laws (a **field**), plus an order $<$ compatible with them: if $a<b$ then $a+c<b+c$, and if $a<b$ and $c>0$ then $ac<bc$. $\mathbb Q$ is also an ordered field.

!def Upper bound and supremum :: $S\subseteq\mathbb R$ is **bounded above** if some $M$ satisfies $s\le M$ for all $s\in S$. A **least upper bound** or **supremum** $\sup S$ is an upper bound that is $\le$ every other upper bound.

!thm Completeness axiom :: Every nonempty subset of $\mathbb R$ that is bounded above has a supremum in $\mathbb R$.

This single axiom distinguishes $\mathbb R$ from $\mathbb Q$. The set $\{q\in\mathbb Q: q^2<2\}$ is bounded above in $\mathbb Q$ but has no least upper bound *in* $\mathbb Q$ — the would-be supremum $\sqrt2$ is missing.

!key :: Every major theorem of calculus — IVT, EVT, MVT, convergence of monotone sequences, existence of integrals — ultimately rests on completeness. Remove it (work in $\mathbb Q$) and they all fail.

The **absolute value** and the **triangle inequality** $|a+b|\le|a|+|b|$ (and its cousin $\big||a|-|b|\big|\le|a-b|$) are the workhorses of every estimate to come.
@example
Prove the triangle inequality $|a+b|\le|a|+|b|$.
@solution
We have $-|a|\le a\le|a|$ and $-|b|\le b\le|b|$. Adding: $-(|a|+|b|)\le a+b\le|a|+|b|$.

Since $|x|\le c$ is equivalent to $-c\le x\le c$, this says $|a+b|\le|a|+|b|$. ∎
@practice
? Prove $\big||a|-|b|\big|\le|a-b|$.
= $|a|=|(a-b)+b|\le|a-b|+|b|$, so $|a|-|b|\le|a-b|$. Swap $a,b$ for the other sign.
? Find $\sup\{1-1/n:n\in\mathbb N\}$. Is it a maximum?
= $\sup=1$; not attained, so not a maximum.
? Show that $\mathbb Q$ does not satisfy the completeness axiom.
= $S=\{q\in\mathbb Q:q^2<2\}$ is bounded above but has no rational supremum (it would have to be $\sqrt2$).
? Prove: if $|x-a|<\varepsilon$ for every $\varepsilon>0$, then $x=a$.
= If $x\ne a$, take $\varepsilon=|x-a|>0$; then $|x-a|<|x-a|$, a contradiction.
@read
Lebl, Basic Analysis — §1.1–1.2 | https://www.jirka.org/ra/

### sup-inf | Suprema, infima and the Archimedean property | 75
!thm Approximation property :: If $s=\sup S$, then for every $\varepsilon>0$ there is $x\in S$ with $s-\varepsilon<x\le s$.

*Proof.* Otherwise $s-\varepsilon$ would be an upper bound smaller than $s$. ∎

This is how suprema are used in proofs: "$s$ is an upper bound, and nothing smaller is."

!key Proving s = sup S :: Show (1) $s$ is an upper bound: $x\le s$ for all $x\in S$; and (2) for each $\varepsilon>0$ some $x\in S$ exceeds $s-\varepsilon$.

The **infimum** $\inf S$ is the greatest lower bound; completeness implies every nonempty set bounded below has one, and $\inf S=-\sup(-S)$.

!thm Archimedean property :: For every real $x$ there is $n\in\mathbb N$ with $n>x$. Equivalently, for every $\varepsilon>0$ there is $n$ with $1/n<\varepsilon$.

*Proof.* If $\mathbb N$ were bounded above, let $s=\sup\mathbb N$. Some $n>s-1$, so $n+1>s$ — contradiction. ∎

!thm Density of the rationals :: Between any two real numbers $a<b$ there is a rational number (and an irrational one).

These facts are used in almost every $\varepsilon$ proof that follows: "choose $N$ with $1/N<\varepsilon$" is Archimedes.
@example
Prove $\sup\left\{\frac{n}{n+1}:n\in\mathbb N\right\}=1$.
@solution
Upper bound: $\frac{n}{n+1}<1$ for all $n$.

Least: let $\varepsilon>0$. We need $n$ with $\frac{n}{n+1}>1-\varepsilon$, i.e. $\frac{1}{n+1}<\varepsilon$. By the Archimedean property choose $n$ with $n+1>1/\varepsilon$. ∎
@practice
? Find $\inf\{1/n:n\in\mathbb N\}$ and prove it.
= $0$: it's a lower bound, and for $\varepsilon>0$ Archimedes gives $1/n<\varepsilon$.
? If $A\subseteq B$ are nonempty and bounded above, show $\sup A\le\sup B$.
= $\sup B$ is an upper bound for $A$, so the least upper bound of $A$ is at most it.
? Let $A+B=\{a+b\}$. Show $\sup(A+B)=\sup A+\sup B$.
= Upper bound: $a+b\le\sup A+\sup B$. Given $\varepsilon$, pick $a>\sup A-\varepsilon/2$, $b>\sup B-\varepsilon/2$; then $a+b>\sup A+\sup B-\varepsilon$.
? Prove there is a rational number between $\sqrt2$ and $\sqrt3$.
= Density of $\mathbb Q$; explicitly $1.5$ works since $1.5^2=2.25\in(2,3)$.
@read
Lebl, Basic Analysis — §1.2 | https://www.jirka.org/ra/

# Semester 2: Real Analysis
## Unit 5: Sequences and Series

### seq-limits | Limits of sequences | 75
!def Convergence :: A sequence $(a_n)$ **converges** to $L$ if for every $\varepsilon>0$ there is $N\in\mathbb N$ such that $|a_n-L|<\varepsilon$ for all $n\ge N$. We write $a_n\to L$.

Read it as a game: an opponent names a tolerance $\varepsilon$; you must respond with a point $N$ after which the sequence stays within $\varepsilon$ of $L$. $N$ may depend on $\varepsilon$.

!key Writing an ε–N proof :: (1) Scratch work: simplify $|a_n-L|$ and find how large $n$ must be to make it less than $\varepsilon$. (2) Write the proof forwards: "Let $\varepsilon>0$. Choose $N>\dots$. Then for $n\ge N$, $|a_n-L|\le\dots<\varepsilon$."

!thm Uniqueness :: A sequence has at most one limit.

*Proof.* If $a_n\to L$ and $a_n\to M$ with $L\ne M$, take $\varepsilon=|L-M|/2$. For large $n$, $|L-M|\le|L-a_n|+|a_n-M|<2\varepsilon=|L-M|$. ∎

!thm Convergent sequences are bounded :: The converse is false: $(-1)^n$ is bounded but diverges.
@example
Prove $\dfrac{3n+1}{n+2}\to3$.
@solution
Scratch: $\left|\frac{3n+1}{n+2}-3\right|=\frac{5}{n+2}<\frac5n$. We need $\frac5n<\varepsilon$, i.e. $n>5/\varepsilon$.

Proof: Let $\varepsilon>0$. By the Archimedean property choose $N>5/\varepsilon$. For $n\ge N$,
$$\left|\frac{3n+1}{n+2}-3\right|=\frac{5}{n+2}<\frac5n\le\frac5N<\varepsilon.\ \blacksquare$$
@practice
? Prove $1/n^2\to0$.
= Given $\varepsilon$, choose $N>1/\sqrt\varepsilon$. For $n\ge N$, $1/n^2\le1/N^2<\varepsilon$.
? Prove $(-1)^n$ diverges.
= If it converged to $L$, take $\varepsilon=1$: eventually both $|1-L|<1$ and $|-1-L|<1$, so $2\le|1-L|+|L+1|<2$. Contradiction.
? Prove $\frac{n^2}{n^2+1}\to1$.
= $|a_n-1|=\frac{1}{n^2+1}<\frac1n$; choose $N>1/\varepsilon$.
? Prove: if $a_n\to L$ then $|a_n|\to|L|$. Is the converse true?
= $\big||a_n|-|L|\big|\le|a_n-L|$. Converse false: $(-1)^n$.
@read
Lebl, Basic Analysis — §2.1 | https://www.jirka.org/ra/

### limit-theorems | Limit theorems and the squeeze | 75
Once a few limits are known from the definition, these theorems compute the rest.

!thm Algebra of limits :: If $a_n\to a$ and $b_n\to b$, then $a_n+b_n\to a+b$, $a_nb_n\to ab$, $ca_n\to ca$, and $a_n/b_n\to a/b$ provided $b\ne0$.

*Proof idea for products:* $|a_nb_n-ab|\le|a_n||b_n-b|+|b||a_n-a|$, and $|a_n|$ is bounded.

!thm Order limit theorem :: If $a_n\to a$, $b_n\to b$ and $a_n\le b_n$ for all large $n$, then $a\le b$.

!warn :: Strict inequalities aren't preserved: $1/n>0$ for all $n$, but the limit is $0$.

!thm Squeeze theorem :: If $a_n\le c_n\le b_n$ for large $n$ and $a_n\to L$, $b_n\to L$, then $c_n\to L$.

Standard limits worth knowing (each provable from the definition): $r^n\to0$ for $|r|<1$; $n^{1/n}\to1$; $\frac{n^k}{b^n}\to0$ for $b>1$; $\frac{b^n}{n!}\to0$; $\left(1+\frac1n\right)^n\to e$.

**Subsequences:** if $a_n\to L$, every subsequence $a_{n_k}\to L$. So two subsequences with different limits prove divergence.
@example
Find $\displaystyle\lim\frac{\sin n}{n}$ and $\displaystyle\lim\frac{2n^2-n}{5n^2+3}$, justifying each step.
@solution
$-\frac1n\le\frac{\sin n}{n}\le\frac1n$ and both bounds go to 0, so the limit is $0$ by the squeeze theorem.

$\frac{2n^2-n}{5n^2+3}=\frac{2-1/n}{5+3/n^2}$. Numerator $\to2$, denominator $\to5\ne0$, so the limit is $\frac25$ by the algebra of limits.
@practice
? Find $\lim\frac{3^n+2^n}{3^n}$.
= $1+(2/3)^n\to1$.
? Prove: if $a_n\to0$ and $(b_n)$ is bounded, then $a_nb_n\to0$.
= $|a_nb_n|\le M|a_n|$; given $\varepsilon$, make $|a_n|<\varepsilon/M$.
? Use subsequences to show $\cos(n\pi/2)$ diverges.
= The subsequence $n=4k$ is constantly $1$; the subsequence $n=4k+2$ is constantly $-1$.
? Prove that if $a_n\to a>0$, then $a_n>a/2$ for all large $n$.
= Take $\varepsilon=a/2$: eventually $|a_n-a|<a/2$, so $a_n>a/2$.
@read
Lebl, Basic Analysis — §2.2 | https://www.jirka.org/ra/

### monotone | Monotone sequences and Bolzano–Weierstrass | 75
!thm Monotone convergence theorem :: Every bounded monotone sequence converges. If $(a_n)$ is increasing and bounded above, $a_n\to\sup\{a_n\}$.

*Proof.* Let $s=\sup\{a_n\}$ (completeness). Given $\varepsilon$, some $a_N>s-\varepsilon$. For $n\ge N$, $s-\varepsilon<a_N\le a_n\le s$. ∎

This proves convergence **without knowing the limit in advance** — perfect for recursive sequences. Typical pattern: prove boundedness and monotonicity by induction, then pass to the limit in the recursion to identify $L$.

!thm Every sequence has a monotone subsequence :: (Proved using "peaks": indices $m$ with $a_m\ge a_n$ for all $n>m$.)

!thm Bolzano–Weierstrass :: Every bounded sequence of real numbers has a convergent subsequence.

*Proof.* Take a monotone subsequence; it's bounded, so it converges. ∎

Bolzano–Weierstrass is the seed of **compactness**, which will give us the extreme value theorem and uniform continuity.
@example
Let $a_1=1$ and $a_{n+1}=\sqrt{2+a_n}$. Prove $(a_n)$ converges and find its limit.
@solution
**Bounded by 2** (induction): $a_1=1<2$; if $a_n<2$ then $a_{n+1}<\sqrt4=2$.

**Increasing:** $a_{n+1}>a_n\iff2+a_n>a_n^2\iff(2-a_n)(1+a_n)>0$, true since $0<a_n<2$.

By monotone convergence $a_n\to L$. Passing to the limit, $L=\sqrt{2+L}$, so $L^2-L-2=0$ and $L=2$ (since $L\ge1$).
@practice
? Show $a_n=\sum_{k=1}^n\frac{1}{k^2}$ converges.
= Increasing, and $a_n\le1+\sum_{k=2}^n\frac{1}{k(k-1)}=2-\frac1n<2$.
? Let $a_1=3$, $a_{n+1}=\frac12\left(a_n+\frac{2}{a_n}\right)$. Assuming $a_n\ge\sqrt2$ for all $n$ (AM–GM), show it decreases and find the limit.
= $a_{n+1}-a_n=\frac{2-a_n^2}{2a_n}\le0$. Bounded below by $\sqrt2$, so it converges to $L=\frac12(L+2/L)$: $L=\sqrt2$.
? Give a bounded sequence with subsequences converging to 0, 1 and 2.
= Repeat the pattern $0,1,2,0,1,2,\dots$
? Why does Bolzano–Weierstrass fail in $\mathbb Q$?
= A rational sequence converging to $\sqrt2$ (e.g. decimal truncations) is bounded, but every subsequence converges to $\sqrt2\notin\mathbb Q$, so none converges in $\mathbb Q$.
@read
Lebl, Basic Analysis — §2.1.1 and §2.3 | https://www.jirka.org/ra/

### cauchy | Cauchy sequences and completeness | 75
!def Cauchy sequence :: $(a_n)$ is **Cauchy** if for every $\varepsilon>0$ there is $N$ with $|a_m-a_n|<\varepsilon$ for all $m,n\ge N$.

The terms get close **to each other**, without reference to any limit.

!thm Cauchy criterion :: A sequence of real numbers converges if and only if it is Cauchy.

*Proof sketch.* Convergent ⇒ Cauchy by the triangle inequality. Conversely, a Cauchy sequence is bounded, so by Bolzano–Weierstrass it has a convergent subsequence $a_{n_k}\to L$; the Cauchy property drags the whole sequence to $L$. ∎

This is a second form of completeness: "$\mathbb R$ has no holes" means "every Cauchy sequence has a limit." In $\mathbb Q$ the decimal approximations of $\sqrt2$ are Cauchy but don't converge. This version of completeness generalizes to **metric spaces**, where there is no order and "supremum" makes no sense.

!key Contractive sequences :: If $|a_{n+2}-a_{n+1}|\le c|a_{n+1}-a_n|$ for a fixed $c<1$, then $(a_n)$ is Cauchy (compare with a geometric series). This underlies fixed-point iteration and Newton's method.
@example
Show $a_n=\sum_{k=1}^n\frac{(-1)^{k+1}}{k}$ is Cauchy.
@solution
For $m>n$, $|a_m-a_n|=\left|\frac{1}{n+1}-\frac{1}{n+2}+\cdots\pm\frac1m\right|$. Grouping terms in pairs shows this alternating tail lies between $0$ and its first term, so $|a_m-a_n|\le\frac{1}{n+1}$.

Given $\varepsilon$, choose $N>1/\varepsilon$; then $|a_m-a_n|<\varepsilon$ for $m>n\ge N$. So the alternating harmonic series converges (its sum is $\ln2$).
@practice
? Show directly that $a_n=1/n$ is Cauchy.
= $|1/m-1/n|\le\max(1/m,1/n)\le1/N<\varepsilon$ for $m,n\ge N>1/\varepsilon$.
? Show the harmonic partial sums $H_n=\sum_{k\le n}1/k$ are not Cauchy.
= $H_{2n}-H_n\ge n\cdot\frac{1}{2n}=\frac12$ for every $n$.
? Prove every Cauchy sequence is bounded.
= With $\varepsilon=1$, all $a_n$ with $n\ge N$ lie within 1 of $a_N$; take the max of that bound and $|a_1|,\dots,|a_{N-1}|$.
? Is the sequence with $|a_{n+1}-a_n|<1/n$ necessarily Cauchy?
= No: $H_n$ satisfies it but diverges. Consecutive terms being close is not enough.
@read
Lebl, Basic Analysis — §2.4 | https://www.jirka.org/ra/

### series-real | Series: convergence tests revisited | 75
$\sum a_n$ **converges** if its partial sums $s_n=a_1+\cdots+a_n$ converge. Now we can prove the tests you used in calculus.

!thm Cauchy criterion for series :: $\sum a_n$ converges iff for every $\varepsilon>0$ there is $N$ with $|a_{n+1}+\cdots+a_m|<\varepsilon$ for all $m>n\ge N$.

Consequences:
- **Divergence test:** if $\sum a_n$ converges then $a_n\to0$ (take $m=n+1$).
- **Comparison:** if $0\le a_n\le b_n$ and $\sum b_n$ converges, so does $\sum a_n$ (partial sums are increasing and bounded).
- **Absolute convergence implies convergence:** $|a_{n+1}+\cdots+a_m|\le|a_{n+1}|+\cdots+|a_m|$.
- **Geometric series** $\sum r^n$ converges iff $|r|<1$.
- **Ratio test:** if $\limsup|a_{n+1}/a_n|<1$, the series converges absolutely (compare with a geometric series).
- **Alternating series test:** if $a_n\downarrow0$, then $\sum(-1)^na_n$ converges.

!thm Cauchy condensation :: For decreasing $a_n\ge0$, $\sum a_n$ converges iff $\sum2^ka_{2^k}$ converges. Hence $\sum1/n^p$ converges iff $p>1$.

!warn Rearrangements :: A **conditionally** convergent series can be rearranged to sum to any real number (Riemann's rearrangement theorem). Absolutely convergent series can be rearranged freely. Infinite sums are not just long finite sums.
@example
Prove $\sum\frac{1}{n^2}$ converges using condensation, and show $\sum\frac1n$ diverges the same way.
@solution
$\sum2^k\cdot\frac{1}{(2^k)^2}=\sum2^{-k}$, a convergent geometric series. So $\sum1/n^2$ converges.

$\sum2^k\cdot\frac{1}{2^k}=\sum1$, which diverges. So $\sum1/n$ diverges.
@practice
? Does $\sum\frac{n}{2^n}$ converge?
= Ratio $\frac{n+1}{2n}\to\frac12<1$: yes.
? Does $\sum\frac{1}{n\ln n}$ (from $n=2$) converge?
= Condensation: $\sum2^k\frac{1}{2^k\,k\ln2}=\frac{1}{\ln2}\sum\frac1k$ diverges.
? Prove that if $\sum a_n$ converges absolutely and $(b_n)$ is bounded, then $\sum a_nb_n$ converges.
= $|a_nb_n|\le M|a_n|$; comparison gives absolute convergence.
? Give a series with $a_n\to0$ that diverges.
= $\sum1/n$.
@read
Lebl, Basic Analysis — §2.5–2.6 | https://www.jirka.org/ra/

## Unit 6: Topology of ℝ and Continuity

### topology-R | Open, closed and compact sets | 90
!def Open and closed sets :: $U\subseteq\mathbb R$ is **open** if every $x\in U$ has some $\varepsilon$-neighborhood $(x-\varepsilon,x+\varepsilon)\subseteq U$. $F$ is **closed** if its complement is open — equivalently, $F$ contains the limit of every convergent sequence of its points.

Arbitrary unions and finite intersections of open sets are open; arbitrary intersections and finite unions of closed sets are closed. ($\bigcap_n(-\frac1n,\frac1n)=\{0\}$ shows infinite intersections of open sets need not be open.) Sets can be neither open nor closed, like $[0,1)$; $\varnothing$ and $\mathbb R$ are both.

!def Compact set :: $K\subseteq\mathbb R$ is **compact** if every sequence in $K$ has a subsequence converging to a point of $K$.

!thm Heine–Borel (for ℝ) :: $K\subseteq\mathbb R$ is compact if and only if it is closed and bounded. Equivalently, every open cover of $K$ has a finite subcover.

Why compactness matters: it turns "local" information into "global" conclusions. Each point has a neighborhood where something is nice; compactness lets finitely many neighborhoods cover everything.

Examples: $[a,b]$ is compact. $(0,1)$ is not (the sequence $1/n$ escapes), and neither is $[0,\infty)$ (the sequence $n$ escapes). The **Cantor set** — remove middle thirds forever — is compact, uncountable, and has total length 0.
@example
Show $(0,1]$ is not compact in two ways.
@solution
**Sequences:** $1/n\in(0,1]$, but every subsequence converges to $0\notin(0,1]$.

**Open covers:** the sets $U_n=(1/n,2)$ cover $(0,1]$, but any finite subcollection covers only $(1/N,1]$ for its largest $N$, missing $(0,1/N]$.
@practice
? Is $\{1/n:n\in\mathbb N\}$ closed? Is $\{0\}\cup\{1/n\}$ compact?
= Not closed ($0$ is a limit point not in it). Adding $0$ makes it closed and bounded, so compact.
? Prove that a finite intersection of open sets is open.
= For $x\in U_1\cap\cdots\cap U_k$ choose $\varepsilon_i$ for each set and take $\varepsilon=\min\varepsilon_i>0$.
? Is $\mathbb Q$ open, closed, both or neither in $\mathbb R$?
= Neither: every interval contains irrationals (not open), and irrationals are limits of rationals (not closed).
? Show that a compact set has a maximum.
= It is bounded, so $s=\sup K$ exists; there are $x_n\in K$ with $x_n\to s$, and $K$ is closed, so $s\in K$.
@read
Lebl, Basic Analysis — §7.2 (metric space version) and §2.3 | https://www.jirka.org/ra/

### func-limits | Limits of functions and continuity | 75
!def Limit of a function :: $\displaystyle\lim_{x\to c}f(x)=L$ if for every $\varepsilon>0$ there is $\delta>0$ such that $0<|x-c|<\delta$ (with $x$ in the domain) implies $|f(x)-L|<\varepsilon$.

!def Continuity :: $f$ is continuous at $c$ if for every $\varepsilon>0$ there is $\delta>0$ such that $|x-c|<\delta$ implies $|f(x)-f(c)|<\varepsilon$.

!thm Sequential characterization :: $f$ is continuous at $c$ iff for every sequence $x_n\to c$ in the domain, $f(x_n)\to f(c)$.

This lets us transfer all the sequence theorems: sums, products, quotients and compositions of continuous functions are continuous. It also gives the cleanest way to prove **dis**continuity — find one sequence $x_n\to c$ with $f(x_n)\not\to f(c)$.

!key ε–δ scratch work :: Factor $|f(x)-f(c)|$ as $|x-c|\cdot(\text{something})$, bound the something by first requiring $\delta\le1$, then take $\delta=\min(1,\varepsilon/\text{bound})$.

Famous examples: **Dirichlet's function** ($1$ on $\mathbb Q$, $0$ elsewhere) is discontinuous everywhere. **Thomae's function** ($1/q$ at $p/q$ in lowest terms, $0$ at irrationals) is continuous exactly at the irrationals.
@example
Prove $f(x)=x^2$ is continuous at $c=3$.
@solution
Scratch: $|x^2-9|=|x-3||x+3|$. If $\delta\le1$ then $2<x<4$, so $|x+3|<7$.

Proof: Let $\varepsilon>0$ and $\delta=\min(1,\varepsilon/7)$. If $|x-3|<\delta$, then $|x+3|<7$ and
$$|x^2-9|=|x-3||x+3|<7\delta\le\varepsilon.\ \blacksquare$$
@practice
? Prove $f(x)=2x+1$ is continuous at every $c$.
= $|f(x)-f(c)|=2|x-c|$; take $\delta=\varepsilon/2$.
? Show $f(x)=\sin(1/x)$ (with $f(0)=0$) is discontinuous at 0.
= $x_n=\frac{1}{\pi/2+2\pi n}\to0$ but $f(x_n)=1\not\to0$.
? Prove $f(x)=x\sin(1/x)$ (with $f(0)=0$) is continuous at 0.
= $|f(x)|\le|x|$; take $\delta=\varepsilon$.
? Prove $\lim_{x\to2}\frac1x=\frac12$.
= $|1/x-1/2|=\frac{|x-2|}{2|x|}$. With $\delta\le1$, $|x|>1$, so it's $<|x-2|/2$. Take $\delta=\min(1,2\varepsilon)$.
@read
Lebl, Basic Analysis — §3.1–3.2 | https://www.jirka.org/ra/

### continuity-theorems | The extreme and intermediate value theorems | 75
Two theorems you used constantly in calculus can now be proved — and each relies on completeness.

!thm Extreme value theorem :: A continuous function on a compact set $K$ (e.g. $[a,b]$) is bounded and attains a maximum and a minimum.

*Proof.* Let $s=\sup f(K)$ (possibly $+\infty$ a priori). Choose $x_n\in K$ with $f(x_n)\to s$. By compactness a subsequence $x_{n_k}\to x^*\in K$, and by continuity $f(x_{n_k})\to f(x^*)$. So $s=f(x^*)$ is finite and attained. ∎

!thm Intermediate value theorem :: If $f$ is continuous on $[a,b]$ and $y$ lies strictly between $f(a)$ and $f(b)$, then $f(c)=y$ for some $c\in(a,b)$.

*Proof (for $f(a)<y<f(b)$).* Let $c=\sup\{x\in[a,b]: f(x)<y\}$. If $f(c)<y$, continuity gives points just right of $c$ with $f<y$, contradicting the supremum. If $f(c)>y$, continuity gives a whole interval left of $c$ where $f>y$, so a smaller number would be an upper bound. So $f(c)=y$. ∎

Both fail without their hypotheses: $f(x)=x$ on $(0,1)$ has no maximum (not compact); on $\mathbb Q$, $f(x)=x^2-2$ changes sign without a zero (no completeness).

**Bisection** turns the IVT into an algorithm for finding roots.

More generally: continuous functions map compact sets to compact sets and intervals (connected sets) to intervals.
@example
Prove that every polynomial of odd degree has a real root.
@solution
WLOG $p(x)=x^n+\cdots$ with $n$ odd and leading coefficient 1. Then $p(x)/x^n\to1$ as $x\to\pm\infty$, so $p(x)\to+\infty$ as $x\to\infty$ and $p(x)\to-\infty$ as $x\to-\infty$ (since $n$ is odd).

Choose $a<0<b$ with $p(a)<0<p(b)$. By the IVT, $p(c)=0$ for some $c\in(a,b)$. ∎
@practice
? Show $x^5-3x+1=0$ has a root in $(0,1)$.
= $p(0)=1>0$, $p(1)=-1<0$; apply the IVT.
? Prove that a continuous $f:[0,1]\to[0,1]$ has a fixed point.
= $g(x)=f(x)-x$ has $g(0)\ge0\ge g(1)$; IVT gives $g(c)=0$.
? Give a continuous function on $(0,1)$ that is unbounded.
= $1/x$.
? Prove that if $f$ is continuous on $[a,b]$ and $f(x)>0$ for all $x$, then there is $m>0$ with $f\ge m$.
= EVT: $f$ attains its minimum $m=f(x^*)>0$.
@read
Lebl, Basic Analysis — §3.3 | https://www.jirka.org/ra/

### uniform-continuity | Uniform continuity | 75
In the definition of continuity, $\delta$ may depend on both $\varepsilon$ **and the point** $c$. Sometimes one $\delta$ works everywhere.

!def Uniform continuity :: $f$ is uniformly continuous on $A$ if for every $\varepsilon>0$ there is $\delta>0$ such that for **all** $x,y\in A$, $|x-y|<\delta$ implies $|f(x)-f(y)|<\varepsilon$.

Examples: $f(x)=x^2$ is uniformly continuous on $[0,1]$ but not on $\mathbb R$ (it gets steeper and steeper). $f(x)=1/x$ is continuous but not uniformly continuous on $(0,1)$.

!thm Heine–Cantor :: A continuous function on a compact set is uniformly continuous.

*Proof (contradiction).* If not, there is $\varepsilon>0$ and points $x_n,y_n$ with $|x_n-y_n|<1/n$ but $|f(x_n)-f(y_n)|\ge\varepsilon$. By compactness, $x_{n_k}\to c$, hence $y_{n_k}\to c$ too, and continuity forces $f(x_{n_k})-f(y_{n_k})\to0$. Contradiction. ∎

**Lipschitz** functions ($|f(x)-f(y)|\le K|x-y|$) are uniformly continuous with $\delta=\varepsilon/K$. By the mean value theorem, a function with bounded derivative is Lipschitz.

Uniform continuity is exactly what's needed to prove that continuous functions are Riemann integrable.
@example
Prove $f(x)=\sqrt x$ is uniformly continuous on $[0,\infty)$, though not Lipschitz.
@solution
Claim: $|\sqrt x-\sqrt y|\le\sqrt{|x-y|}$. (For $x\ge y$: $(\sqrt y+\sqrt{x-y})^2=x+2\sqrt{y(x-y)}\ge x$, so $\sqrt x\le\sqrt y+\sqrt{x-y}$.)

So given $\varepsilon$, $\delta=\varepsilon^2$ works for all $x,y$.

Not Lipschitz: $\frac{|\sqrt x-0|}{|x-0|}=\frac{1}{\sqrt x}\to\infty$ as $x\to0^+$.
@practice
? Show $f(x)=3x-2$ is uniformly continuous on $\mathbb R$.
= $\delta=\varepsilon/3$ works everywhere.
? Show $f(x)=x^2$ is not uniformly continuous on $\mathbb R$.
= With $x_n=n+\frac1n$, $y_n=n$: $|x_n-y_n|\to0$ but $x_n^2-y_n^2=2+\frac{1}{n^2}>2$.
? Is $\sin x$ uniformly continuous on $\mathbb R$?
= Yes: $|\sin x-\sin y|\le|x-y|$ (MVT), so it's Lipschitz.
? Prove a uniformly continuous function maps Cauchy sequences to Cauchy sequences.
= Given $\varepsilon$, take $\delta$ from uniform continuity and $N$ so $|x_m-x_n|<\delta$ for $m,n\ge N$; then $|f(x_m)-f(x_n)|<\varepsilon$.
@read
Lebl, Basic Analysis — §3.4 | https://www.jirka.org/ra/

## Unit 7: Differentiation and Integration

### derivative-rigor | The derivative and the mean value theorem | 75
!def Derivative :: $f'(c)=\displaystyle\lim_{x\to c}\frac{f(x)-f(c)}{x-c}$, when the limit exists.

!thm Differentiable ⇒ continuous :: $f(x)-f(c)=\frac{f(x)-f(c)}{x-c}(x-c)\to f'(c)\cdot0=0$.

The usual rules (sum, product, quotient, chain) follow from limit laws. The chain rule needs a little care when $g(x)=g(c)$ for $x$ near $c$.

!thm Interior extremum (Fermat) :: If $f$ has a local max or min at an interior point $c$ and is differentiable there, then $f'(c)=0$.

!thm Rolle's theorem :: If $f$ is continuous on $[a,b]$, differentiable on $(a,b)$, and $f(a)=f(b)$, then $f'(c)=0$ for some $c\in(a,b)$.

*Proof.* By the EVT, $f$ has a max and a min on $[a,b]$. If both occur at endpoints, $f$ is constant. Otherwise one occurs at an interior point, where Fermat gives $f'=0$. ∎

!thm Mean value theorem :: Under the same hypotheses without $f(a)=f(b)$, there is $c\in(a,b)$ with $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.

*Proof.* Apply Rolle to $f$ minus its secant line. ∎

Consequences: $f'=0$ on an interval ⇒ $f$ is constant; $f'>0$ ⇒ $f$ is strictly increasing; $|f'|\le K$ ⇒ $f$ is $K$-Lipschitz. **Darboux's theorem:** derivatives satisfy the intermediate value property, even when they aren't continuous.
@example
Use the MVT to prove $|\sin a-\sin b|\le|a-b|$ for all real $a,b$.
@solution
If $a=b$ it's trivial. Otherwise by the MVT, $\frac{\sin a-\sin b}{a-b}=\cos c$ for some $c$ between them.

So $|\sin a-\sin b|=|\cos c||a-b|\le|a-b|$. ∎
@practice
? Prove $e^x\ge1+x$ for all $x$.
= For $x>0$, MVT gives $e^x-1=e^cx\ge x$. For $x<0$, $e^x-1=e^cx$ with $e^c<1$ and $x<0$, so $e^cx>x$.
? Show $f(x)=x|x|$ is differentiable at 0 and find $f'(0)$.
= $\frac{f(h)-f(0)}{h}=|h|\to0$, so $f'(0)=0$.
? Prove that if $f'(x)=f(x)$ for all $x$ then $f(x)=Ce^x$.
= $(f(x)e^{-x})'=f'e^{-x}-fe^{-x}=0$, so $f(x)e^{-x}$ is constant.
? Give a function that is differentiable everywhere but whose derivative is not continuous.
= $f(x)=x^2\sin(1/x)$, $f(0)=0$: $f'(0)=0$, but $f'(x)=2x\sin(1/x)-\cos(1/x)$ has no limit at 0.
@read
Lebl, Basic Analysis — §4.1–4.2 | https://www.jirka.org/ra/

### taylor-rigor | Taylor's theorem with remainder | 60
!thm Taylor's theorem (Lagrange remainder) :: Suppose $f$ has $n+1$ derivatives on an interval containing $a$ and $x$. Then
$$f(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k+\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}$$
for some $\xi$ between $a$ and $x$.

The case $n=0$ is the mean value theorem. The proof applies Rolle's theorem repeatedly to a cleverly built auxiliary function.

Uses:
- **Error bounds** for approximations: if $|f^{(n+1)}|\le M$, the error is at most $\frac{M|x-a|^{n+1}}{(n+1)!}$.
- **Proving series converge to their functions:** for $e^x$, $\sin x$, $\cos x$, the remainder $\to0$ for every $x$.
- **Second-derivative test**, rigorously.

!warn Smooth ≠ analytic :: $f(x)=e^{-1/x^2}$ ($f(0)=0$) has *every* derivative equal to 0 at the origin, so its Taylor series is identically 0 — yet $f(x)>0$ for $x\ne0$. A function can be infinitely differentiable without equaling its Taylor series.
@example
Estimate $e$ with error less than $10^{-4}$ using Taylor polynomials at 0.
@solution
With $f=e^x$, $a=0$, $x=1$: the remainder is $\frac{e^\xi}{(n+1)!}<\frac{3}{(n+1)!}$.

$\frac{3}{8!}=\frac{3}{40320}<10^{-4}$, so $n=7$ suffices:
$e\approx1+1+\frac12+\frac16+\frac1{24}+\frac1{120}+\frac1{720}+\frac1{5040}\approx2.71825$. (True value $2.71828\ldots$)
@practice
? Bound the error of $\sin x\approx x-x^3/6$ for $|x|\le0.5$.
= The next nonzero term gives the bound: $|R|\le\frac{|x|^5}{5!}\le\frac{0.5^5}{120}\approx2.6\times10^{-4}$ (using the $n=4$ remainder, since the $x^4$ coefficient is 0).
? Prove that the Taylor series of $e^x$ converges to $e^x$ for every $x$.
= $|R_n|\le\frac{e^{|x|}|x|^{n+1}}{(n+1)!}\to0$, since factorials beat powers.
? Use Taylor's theorem to prove: if $f'(c)=0$ and $f''(c)>0$ (with $f''$ continuous), then $c$ is a strict local min.
= $f(x)=f(c)+\tfrac12f''(\xi)(x-c)^2$ and $f''(\xi)>0$ for $x$ near $c$ by continuity.
? What is the degree-2 Taylor polynomial of $\ln(1+x)$ at 0?
= $x-\frac{x^2}{2}$.
@read
Lebl, Basic Analysis — §4.3 | https://www.jirka.org/ra/

### riemann-integral | The Riemann integral | 90
We define the integral of a bounded function $f$ on $[a,b]$ using partitions $P:a=x_0<x_1<\cdots<x_n=b$. On each subinterval let $m_i=\inf f$ and $M_i=\sup f$.

$$L(P,f)=\sum m_i\,\Delta x_i\quad\text{(lower sum)},\qquad U(P,f)=\sum M_i\,\Delta x_i\quad\text{(upper sum)}.$$

Refining a partition raises lower sums and lowers upper sums, and every lower sum is $\le$ every upper sum.

!def Riemann integrable :: $f$ is integrable if $\sup_PL(P,f)=\inf_PU(P,f)$; this common value is $\int_a^bf$.

!thm Riemann's criterion :: $f$ is integrable iff for every $\varepsilon>0$ there is a partition $P$ with $U(P,f)-L(P,f)<\varepsilon$.

This criterion is how integrability is proved in practice.
- **Monotone functions** are integrable: with $n$ equal pieces, $U-L=\frac{(b-a)(f(b)-f(a))}{n}$.
- **Continuous functions** are integrable: uniform continuity makes $M_i-m_i<\varepsilon$ on fine partitions.
- **Dirichlet's function** is not: every $L=0$ and every $U=b-a$.

Integrable functions form a vector space, the integral is linear and monotone, and $\left|\int f\right|\le\int|f|$.
@example
Prove $f(x)=x$ is integrable on $[0,1]$ and $\int_0^1x\,dx=\frac12$ directly from the definition.
@solution
With $n$ equal pieces, $m_i=\frac{i-1}{n}$ and $M_i=\frac in$.

$L=\sum_{i=1}^n\frac{i-1}{n}\cdot\frac1n=\frac{n(n-1)}{2n^2}$, $U=\frac{n(n+1)}{2n^2}$.

$U-L=\frac1n\to0$, so $f$ is integrable, and since $L\le\int\le U$ with both $\to\frac12$, the integral is $\frac12$.
@practice
? Compute $U-L$ for $f(x)=x^2$ on $[0,1]$ with $n$ equal pieces.
= Increasing, so $U-L=\frac{(1-0)(1-0)}{n}=\frac1n$.
? Show that changing a function's value at one point doesn't change the integral.
= The difference is nonzero on one point; place it in a subinterval of width $<\varepsilon/(2|c|)$, so upper and lower sums of the difference are within $\varepsilon$ of 0.
? Is the step function equal to 0 on $[0,1)$ and 1 on $[1,2]$ integrable on $[0,2]$?
= Yes: monotone (or: only one discontinuity). Integral 1.
? Prove $\int_a^bf\ge0$ if $f\ge0$ is integrable.
= Every lower sum is $\ge0$, so the supremum is too.
@read
Lebl, Basic Analysis — §5.1–5.2 | https://www.jirka.org/ra/

### ftc-rigor | The fundamental theorem of calculus | 75
!thm FTC, part 1 :: If $f$ is integrable on $[a,b]$ and $F(x)=\int_a^xf$, then $F$ is (Lipschitz) continuous; and if $f$ is continuous at $c$, then $F'(c)=f(c)$.

*Proof sketch.* $\left|\frac{F(c+h)-F(c)}{h}-f(c)\right|=\left|\frac1h\int_c^{c+h}(f(t)-f(c))\,dt\right|\le\sup_{|t-c|\le|h|}|f(t)-f(c)|\to0$. ∎

!thm FTC, part 2 :: If $f$ is integrable on $[a,b]$ and $F'=f$ on $[a,b]$, then $\int_a^bf=F(b)-F(a)$.

*Proof.* For any partition, the MVT gives $F(x_i)-F(x_{i-1})=f(c_i)\Delta x_i$ with $m_i\le f(c_i)\le M_i$. Summing, $L(P,f)\le F(b)-F(a)\le U(P,f)$ for every $P$. ∎

Notice part 2 needs $f$ to be integrable — a derivative need not be.

From the FTC come integration by parts and substitution, with rigorous hypotheses.

!thm Lebesgue's criterion (statement) :: A bounded function on $[a,b]$ is Riemann integrable iff its set of discontinuities has **measure zero** (can be covered by intervals of arbitrarily small total length).

So Thomae's function, discontinuous at every rational, is integrable (with integral 0). The limitations of the Riemann integral motivate the Lebesgue integral of graduate analysis.
@example
Let $F(x)=\int_0^{x^2}\cos(t^3)\,dt$. Find $F'(x)$, citing the theorems used.
@solution
Let $G(u)=\int_0^u\cos(t^3)\,dt$. Since $\cos(t^3)$ is continuous, FTC part 1 gives $G'(u)=\cos(u^3)$.

$F(x)=G(x^2)$, so by the chain rule $F'(x)=\cos(x^6)\cdot2x$.
@practice
? Find $\frac{d}{dx}\int_x^1e^{-t^2}dt$.
= $-e^{-x^2}$.
? Let $f=0$ on $[0,1)$ and $1$ on $[1,2]$. Find $F(x)=\int_0^xf$. Where is $F$ differentiable?
= $F=0$ on $[0,1]$ and $x-1$ on $[1,2]$. Differentiable except at $x=1$ (where $f$ jumps).
? Prove: if $f$ is continuous, $f\ge0$ and $\int_a^bf=0$, then $f\equiv0$ on $[a,b]$.
= If $f(c)>0$, continuity gives $f>f(c)/2$ on an interval of length $\ell>0$, so $\int f\ge\ell f(c)/2>0$.
? Why does FTC part 2 require $f$ integrable?
= There are differentiable $F$ whose derivative is unbounded (e.g. $x^2\sin(1/x^2)$), so $F'$ isn't Riemann integrable and $\int F'$ is undefined.
@read
Lebl, Basic Analysis — §5.3 | https://www.jirka.org/ra/

## Unit 8: Sequences and Series of Functions

### pointwise-uniform | Pointwise and uniform convergence | 75
!def Pointwise convergence :: $f_n\to f$ pointwise on $A$ if $f_n(x)\to f(x)$ for each $x\in A$ — so $N$ may depend on $\varepsilon$ **and** $x$.

!def Uniform convergence :: $f_n\to f$ uniformly on $A$ if for every $\varepsilon>0$ there is $N$ with $|f_n(x)-f(x)|<\varepsilon$ for all $n\ge N$ and **all** $x\in A$. Equivalently, $\sup_{x\in A}|f_n(x)-f(x)|\to0$.

Uniform convergence means the whole graph of $f_n$ eventually lies in an $\varepsilon$-band around $f$.

!key Testing for uniform convergence :: (1) Find the pointwise limit $f$. (2) Compute (or bound) $M_n=\sup_x|f_n(x)-f(x)|$, often with calculus. (3) Uniform iff $M_n\to0$.

The classic example: $f_n(x)=x^n$ on $[0,1]$ converges pointwise to $0$ for $x<1$ and $1$ at $x=1$ — a **discontinuous** limit of continuous functions. The convergence is not uniform: $\sup_{[0,1)}x^n=1$ for every $n$. On $[0,b]$ with $b<1$, it is uniform.

!thm Cauchy criterion for uniform convergence :: $(f_n)$ converges uniformly iff for every $\varepsilon$ there is $N$ with $|f_m(x)-f_n(x)|<\varepsilon$ for all $m,n\ge N$ and all $x$.
@example
Does $f_n(x)=\dfrac{nx}{1+n^2x^2}$ converge uniformly on $[0,1]$?
@solution
Pointwise: $f_n(0)=0$, and for $x>0$, $f_n(x)\le\frac{nx}{n^2x^2}=\frac{1}{nx}\to0$. So $f=0$.

Sup: $f_n'(x)=0$ when $n^2x^2=1$, i.e. $x=1/n$, where $f_n=\frac12$.

$M_n=\frac12\not\to0$: **not uniform**. (A bump of height $\frac12$ slides toward 0.)
@practice
? Does $f_n(x)=\frac{x}{n}$ converge uniformly on $[0,1]$? On $\mathbb R$?
= On $[0,1]$: $\sup=1/n\to0$, yes. On $\mathbb R$: $\sup=\infty$, no.
? Does $f_n(x)=\frac{\sin(nx)}{n}$ converge uniformly on $\mathbb R$?
= $|f_n|\le1/n$: yes, to 0.
? Find the pointwise limit of $f_n(x)=x^n(1-x)$ on $[0,1]$ and decide whether it's uniform.
= Limit 0. Max at $x=\frac{n}{n+1}$: $\left(\frac{n}{n+1}\right)^n\frac{1}{n+1}\le\frac{1}{n+1}\to0$. Uniform.
? Show $f_n(x)=\frac{1}{1+nx}$ does not converge uniformly on $(0,1)$.
= Pointwise limit 0 on $(0,1)$, but $f_n(1/n)=\frac12$ for every $n$.
@read
Lebl, Basic Analysis — §6.1 | https://www.jirka.org/ra/

### uniform-consequences | What uniform convergence preserves | 75
!thm Continuity :: If $f_n\to f$ uniformly and each $f_n$ is continuous, then $f$ is continuous.

*Proof (the ε/3 argument).* $|f(x)-f(c)|\le|f(x)-f_N(x)|+|f_N(x)-f_N(c)|+|f_N(c)-f(c)|$. Choose $N$ so the outer terms are $<\varepsilon/3$ everywhere, then $\delta$ from continuity of $f_N$ for the middle term. ∎

!thm Integration :: If $f_n\to f$ uniformly on $[a,b]$ and each $f_n$ is integrable, then $f$ is integrable and $\int_a^bf_n\to\int_a^bf$.

Proof of the limit: $\left|\int f_n-\int f\right|\le(b-a)\sup|f_n-f|\to0$.

!warn Pointwise isn't enough :: Let $f_n=n$ on $(0,1/n)$ and $0$ elsewhere on $[0,1]$. Then $f_n\to0$ pointwise but $\int_0^1f_n=1$ for all $n$.

!thm Differentiation :: Uniform convergence of $f_n$ alone does **not** let you differentiate the limit ($\frac{\sin(n^2x)}{n}\to0$ uniformly, but the derivatives blow up). What works: if $f_n'$ converge **uniformly** and $f_n(x_0)$ converges for one point, then $f_n$ converges uniformly to a differentiable $f$ with $f'=\lim f_n'$.

These theorems justify the manipulations of power series and Fourier series. More dramatic: there are continuous functions that are differentiable **nowhere** (Weierstrass), built as uniform limits of smooth functions.
@example
Show that $\displaystyle\lim_{n\to\infty}\int_0^1\frac{x^n}{1+x}\,dx=0$ cleanly.
@solution
Convergence of $\frac{x^n}{1+x}$ to $0$ is not uniform on $[0,1]$ (the endpoint value is $\tfrac12$), so estimate directly:
$$0\le\int_0^1\frac{x^n}{1+x}\,dx\le\int_0^1x^n\,dx=\frac{1}{n+1}\to0.$$
(Alternatively split at $1-\delta$: uniform convergence on $[0,1-\delta]$ plus a small integral over $[1-\delta,1]$.)
@practice
? Can a sequence of continuous functions converge uniformly to a discontinuous function?
= No — the uniform limit of continuous functions is continuous.
? Compute $\lim_{n\to\infty}\int_0^2 e^{-nx^2}\,dx$ by bounding.
= For any $\delta>0$: $\int_0^\delta\le\delta$ and $\int_\delta^2\le2e^{-n\delta^2}\to0$. So the limit is $0$.
? Show $\sum_{n=1}^\infty\frac{\sin(nx)}{n^2}$ defines a continuous function.
= Partial sums are continuous and converge uniformly ($|$terms$|\le1/n^2$, M-test — next lesson), so the sum is continuous.
? Explain why $f_n(x)=x^n$ on $[0,1]$ illustrates the continuity theorem.
= Each $f_n$ is continuous but the pointwise limit is not; so the convergence cannot be uniform.
@read
Lebl, Basic Analysis — §6.2 | https://www.jirka.org/ra/

### power-series-rigor | Power series and the Weierstrass M-test | 75
!thm Weierstrass M-test :: If $|f_n(x)|\le M_n$ for all $x\in A$ and $\sum M_n$ converges, then $\sum f_n$ converges uniformly (and absolutely) on $A$.

*Proof.* The Cauchy criterion: $\left|\sum_{k=n+1}^mf_k(x)\right|\le\sum_{k=n+1}^mM_k$, which is small independent of $x$. ∎

#### Power series
$\sum a_n(x-c)^n$ has a **radius of convergence** $R=1\big/\limsup|a_n|^{1/n}$ (Cauchy–Hadamard). It converges absolutely for $|x-c|<R$ and diverges for $|x-c|>R$; anything can happen at the endpoints.

!thm Power series are as nice as possible inside their radius :: On every closed interval $[c-r,c+r]$ with $r<R$, the series converges uniformly (M-test with $M_n=|a_n|r^n$). Hence the sum is continuous, may be integrated term by term, and may be **differentiated term by term** — the differentiated series has the same radius.

So $f(x)=\sum a_n(x-c)^n$ is infinitely differentiable on $(c-R,c+R)$ with $a_n=f^{(n)}(c)/n!$: a convergent power series **is** its own Taylor series.

Example: from $\frac{1}{1-x}=\sum x^n$ ($|x|<1$), integrate to get $-\ln(1-x)=\sum\frac{x^{n+1}}{n+1}$, and substitute $-x^2$ then integrate to get $\arctan x=\sum\frac{(-1)^nx^{2n+1}}{2n+1}$. **Abel's theorem** justifies plugging in the endpoint $x=1$: $\frac\pi4=1-\frac13+\frac15-\cdots$.
@example
Find the radius of convergence of $\sum\frac{n!}{n^n}x^n$.
@solution
Use the ratio form: $\frac{a_{n+1}}{a_n}=\frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^n}{n!}=\left(\frac{n}{n+1}\right)^n\to\frac1e$.

So $R=e$.
@practice
? Find the radius of convergence of $\sum\frac{x^n}{n2^n}$.
= $|a_n|^{1/n}\to\frac12$: $R=2$.
? Show $\sum\frac{x^n}{n^2}$ converges uniformly on $[-1,1]$.
= M-test with $M_n=1/n^2$.
? Differentiate $\sum x^n$ term by term to find $\sum nx^{n-1}$ for $|x|<1$.
= $\frac{1}{(1-x)^2}$.
? Does $\sum x^n$ converge uniformly on $(-1,1)$?
= No: partial sums $s_n$ satisfy $\sup_{(-1,1)}|s_n(x)-\frac{1}{1-x}|=\infty$. It is uniform on each $[-r,r]$ with $r<1$.
@read
Lebl, Basic Analysis — §2.6 and §6.2 | https://www.jirka.org/ra/

### metric-spaces | Metric spaces: the next step | 90
Almost everything this year used only one property of $\mathbb R$: a notion of **distance**. Abstracting it opens the door to higher analysis and topology.

!def Metric space :: A set $X$ with a function $d:X\times X\to[0,\infty)$ such that $d(x,y)=0\iff x=y$; $d(x,y)=d(y,x)$; and $d(x,z)\le d(x,y)+d(y,z)$ (the triangle inequality).

Examples:
- $\mathbb R^n$ with the Euclidean distance (or the taxicab or max distances).
- $C[a,b]$ with $d(f,g)=\sup|f-g|$ — convergence in this metric **is** uniform convergence.
- Any set with the discrete metric ($d=1$ for distinct points).

Every definition transfers: convergent and Cauchy sequences, open and closed sets, continuity ($\varepsilon$–$\delta$ with $d$ in place of $|\cdot|$), compactness.

!def Complete metric space :: Every Cauchy sequence converges. $\mathbb R^n$ is complete; $\mathbb Q$ is not; $C[a,b]$ with the sup metric is complete (by the Cauchy criterion for uniform convergence).

!thm Banach fixed point theorem :: If $X$ is complete and $T:X\to X$ is a contraction ($d(Tx,Ty)\le c\,d(x,y)$ with $c<1$), then $T$ has a unique fixed point, and iterating $T$ from any start converges to it.

Applied to the integral operator $(Ty)(t)=y_0+\int_{t_0}^tf(s,y(s))\,ds$ on $C[t_0-h,t_0+h]$, this proves the **Picard–Lindelöf existence and uniqueness theorem** for ODEs — linking this course to Differential Equations. Continue with Topology to see what remains when even the metric is removed.
@example
Show that $T(x)=\frac12\cos x$ has a unique fixed point in $\mathbb R$.
@solution
By the MVT, $|T(x)-T(y)|=\frac12|\sin\xi||x-y|\le\frac12|x-y|$. So $T$ is a contraction on the complete space $\mathbb R$.

By Banach's theorem there is a unique $x^*$ with $x^*=\frac12\cos x^*$, and iterating $x_{n+1}=\frac12\cos x_n$ converges to it ($x^*\approx0.4502$).
@practice
? Verify that $d(x,y)=|x-y|$ satisfies the triangle inequality on $\mathbb R$.
= $|x-z|=|(x-y)+(y-z)|\le|x-y|+|y-z|$.
? In $C[0,1]$ with the sup metric, find $d(x,x^2)$.
= $\max(x-x^2)=\frac14$ at $x=\frac12$.
? Is $(0,1)$ with $d=|x-y|$ complete?
= No: $1/n$ is Cauchy with no limit in $(0,1)$.
? Is $T(x)=x+1/x$ a contraction on $[1,\infty)$? Does it have a fixed point?
= $|T(x)-T(y)|=|x-y|\,|1-\frac{1}{xy}|<|x-y|$, but there's no uniform $c<1$; and $x+1/x=x$ has no solution. Banach's theorem needs a strict contraction constant.
@read
Lebl, Basic Analysis — Chapter 7 | https://www.jirka.org/ra/
`
});
