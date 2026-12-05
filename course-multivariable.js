LEMMA.addCourse({
id: 'multivariable', order: 1, symbol: '∇', title: 'Calculus III & Vector Analysis', area: 'Calculus & Analysis', level: 'Intermediate', length: 'Year', weeks: 32, hours: 7,
short: 'Vectors, partial derivatives, multiple integrals, and the great theorems of Green, Stokes and Gauss — then the analysis of maps between Euclidean spaces.',
description: String.raw`A full year that starts exactly where single-variable calculus ends. **Semester 1** is a complete Calculus III course: geometry of space, vector-valued functions, partial derivatives, optimization and multiple integrals. **Semester 2** is vector calculus done properly — line and surface integrals, Green's, Stokes' and the divergence theorem — followed by the analysis that underpins it: the derivative as a linear map, the inverse and implicit function theorems, and a first look at differential forms.`,
prereqs: ['Single-variable calculus (Calculus I & II)'],
outcomes: [
 'Work fluently with vectors, lines, planes and surfaces in three dimensions',
 'Compute and interpret partial derivatives, gradients and directional derivatives',
 'Solve constrained and unconstrained optimization problems, including with Lagrange multipliers',
 'Set up and evaluate double and triple integrals in rectangular, polar, cylindrical and spherical coordinates',
 'Use Green\u2019s, Stokes\u2019 and the divergence theorem to compute circulation and flux',
 'State and apply the inverse and implicit function theorems and read the derivative as a matrix'
],
resources: [
 { t: 'OpenStax Calculus Volume 3', u: 'https://openstax.org/details/books/calculus-volume-3', d: 'Free textbook; chapters 2–6 match Semester 1 and most of Semester 2.' },
 { t: 'MIT 18.02SC Multivariable Calculus', u: 'https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/', d: 'Lectures, recitations and problem sets with solutions.' },
 { t: 'Active Calculus Multivariable', u: 'https://activecalculus.org/multi/', d: 'Free, activity-driven text with many exercises.' },
 { t: 'Paul\u2019s Online Notes — Calculus III', u: 'https://tutorial.math.lamar.edu/Classes/CalcIII/CalcIII.aspx', d: 'Clear notes and worked practice problems.' }
],
text: String.raw`
# Semester 1: Multivariable Calculus
## Unit 1: Vectors and the Geometry of Space

### vectors | Vectors in three dimensions and the dot product | 60
A **vector** in $\mathbb R^3$ is an ordered triple $\mathbf v = \langle v_1, v_2, v_3\rangle$, pictured as an arrow with a length and a direction but no fixed position. Vectors add componentwise and scale by real numbers. Its **length** (norm) is
$$\|\mathbf v\| = \sqrt{v_1^2+v_2^2+v_3^2}.$$
A **unit vector** has length 1; for any nonzero $\mathbf v$, the vector $\mathbf v/\|\mathbf v\|$ is the unit vector in the same direction.

!def Dot product :: $\mathbf u\cdot\mathbf v = u_1v_1+u_2v_2+u_3v_3$. It is a number, not a vector.

!thm Geometric form :: If $\theta\in[0,\pi]$ is the angle between nonzero vectors $\mathbf u$ and $\mathbf v$, then $\mathbf u\cdot\mathbf v = \|\mathbf u\|\,\|\mathbf v\|\cos\theta$.

Consequences you will use constantly:
- $\mathbf u\perp\mathbf v$ (orthogonal) exactly when $\mathbf u\cdot\mathbf v=0$.
- $\mathbf v\cdot\mathbf v = \|\mathbf v\|^2$.
- The **scalar projection** of $\mathbf b$ onto $\mathbf a$ is $\operatorname{comp}_{\mathbf a}\mathbf b = \dfrac{\mathbf a\cdot\mathbf b}{\|\mathbf a\|}$, and the **vector projection** is $\operatorname{proj}_{\mathbf a}\mathbf b = \dfrac{\mathbf a\cdot\mathbf b}{\mathbf a\cdot\mathbf a}\,\mathbf a$.
- Work done by a constant force $\mathbf F$ moving an object along displacement $\mathbf D$ is $W=\mathbf F\cdot\mathbf D$.

!key :: The dot product measures how much two vectors point the same way. Positive: acute angle. Zero: perpendicular. Negative: obtuse.

!warn :: The formula $\cos\theta = \frac{\mathbf u\cdot\mathbf v}{\|\mathbf u\|\|\mathbf v\|}$ needs both vectors nonzero, and gives $\theta$ in $[0,\pi]$ — never a negative angle.
@example
Find the angle between $\mathbf u=\langle 1,2,2\rangle$ and $\mathbf v=\langle 3,0,-4\rangle$, and the vector projection of $\mathbf v$ onto $\mathbf u$.
@solution
$\mathbf u\cdot\mathbf v = 3+0-8=-5$, $\|\mathbf u\|=\sqrt{1+4+4}=3$, $\|\mathbf v\|=\sqrt{9+16}=5$.

So $\cos\theta = -5/15=-1/3$ and $\theta=\arccos(-1/3)\approx 1.911$ rad $\approx 109.5^\circ$ — obtuse, as the negative dot product predicted.

$\operatorname{proj}_{\mathbf u}\mathbf v = \dfrac{-5}{9}\langle1,2,2\rangle = \langle -\tfrac59,-\tfrac{10}9,-\tfrac{10}9\rangle.$
@practice
? Find a unit vector in the direction of $\langle 2,-1,2\rangle$.
= $\|\langle2,-1,2\rangle\|=3$, so the unit vector is $\langle \tfrac23,-\tfrac13,\tfrac23\rangle$.
? For which $c$ are $\langle c, 2, 1\rangle$ and $\langle 3, c, -8\rangle$ orthogonal?
= Dot product $3c+2c-8=5c-8=0$, so $c=8/5$.
? A force $\mathbf F=\langle 4,1,0\rangle$ N moves a box from $(0,0,0)$ to $(3,5,2)$ m. How much work is done?
= $W=\mathbf F\cdot\langle3,5,2\rangle = 12+5+0 = 17$ J.
? Show that $\|\mathbf u+\mathbf v\|^2 = \|\mathbf u\|^2+2\,\mathbf u\cdot\mathbf v+\|\mathbf v\|^2$ and deduce the Pythagorean theorem for orthogonal vectors.
= Expand $(\mathbf u+\mathbf v)\cdot(\mathbf u+\mathbf v)$ using distributivity and symmetry of the dot product. If $\mathbf u\cdot\mathbf v=0$ the middle term vanishes, giving $\|\mathbf u+\mathbf v\|^2=\|\mathbf u\|^2+\|\mathbf v\|^2$.
@read
OpenStax Calculus Vol. 3 — §2.1–2.3 (vectors, the dot product) | https://openstax.org/details/books/calculus-volume-3

### cross-product | The cross product, lines and planes | 75
The **cross product** of two vectors in $\mathbb R^3$ is a *vector*:
$$\mathbf u\times\mathbf v = \begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ u_1&u_2&u_3\\ v_1&v_2&v_3\end{vmatrix} = \langle u_2v_3-u_3v_2,\; u_3v_1-u_1v_3,\; u_1v_2-u_2v_1\rangle.$$

!thm Properties :: $\mathbf u\times\mathbf v$ is orthogonal to both $\mathbf u$ and $\mathbf v$, its direction follows the right-hand rule, and $\|\mathbf u\times\mathbf v\| = \|\mathbf u\|\|\mathbf v\|\sin\theta$ — the area of the parallelogram they span.

The cross product is **anticommutative**: $\mathbf v\times\mathbf u = -\mathbf u\times\mathbf v$, and $\mathbf u\times\mathbf u=\mathbf 0$. The **scalar triple product** $\mathbf a\cdot(\mathbf b\times\mathbf c)$ equals the $3\times3$ determinant of the three vectors; its absolute value is the volume of the parallelepiped they span.

#### Lines
A line through point $P_0=(x_0,y_0,z_0)$ with direction $\mathbf v=\langle a,b,c\rangle$ has vector equation $\mathbf r(t)=\mathbf r_0+t\mathbf v$, i.e. parametric equations $x=x_0+at$, $y=y_0+bt$, $z=z_0+ct$.

#### Planes
A plane through $P_0$ with **normal vector** $\mathbf n=\langle a,b,c\rangle$ consists of points $P$ with $\mathbf n\cdot\overrightarrow{P_0P}=0$:
$$a(x-x_0)+b(y-y_0)+c(z-z_0)=0.$$
To find a normal to a plane through three points, cross two edge vectors.

!thm Distance from a point to a plane :: The distance from $(x_1,y_1,z_1)$ to $ax+by+cz+d=0$ is $\dfrac{|ax_1+by_1+cz_1+d|}{\sqrt{a^2+b^2+c^2}}$.
@example
Find the plane through $P(1,0,2)$, $Q(2,1,0)$, $R(0,3,1)$ and the area of triangle $PQR$.
@solution
$\overrightarrow{PQ}=\langle1,1,-2\rangle$, $\overrightarrow{PR}=\langle-1,3,-1\rangle$.

$\mathbf n=\overrightarrow{PQ}\times\overrightarrow{PR} = \langle (1)(-1)-(-2)(3),\; (-2)(-1)-(1)(-1),\; (1)(3)-(1)(-1)\rangle = \langle 5,3,4\rangle.$

Plane: $5(x-1)+3y+4(z-2)=0$, i.e. $5x+3y+4z=13$. Check $Q$: $10+3+0=13$ ✓; $R$: $0+9+4=13$ ✓.

Area $=\tfrac12\|\mathbf n\| = \tfrac12\sqrt{25+9+16}=\tfrac12\sqrt{50}=\tfrac{5\sqrt2}{2}$.
@practice
? Compute $\langle 1,0,2\rangle\times\langle 0,3,1\rangle$.
= $\langle 0\cdot1-2\cdot3,\; 2\cdot0-1\cdot1,\; 1\cdot3-0\cdot0\rangle = \langle -6,-1,3\rangle$.
? Find parametric equations of the line through $(2,-1,4)$ perpendicular to the plane $x-3y+z=7$.
= Direction is the normal $\langle1,-3,1\rangle$: $x=2+t$, $y=-1-3t$, $z=4+t$.
? Find the distance from $(1,2,3)$ to the plane $2x-y+2z=1$.
= Write as $2x-y+2z-1=0$: $\frac{|2-2+6-1|}{\sqrt{4+1+4}}=\frac{5}{3}$.
? Find the volume of the parallelepiped spanned by $\langle1,0,0\rangle,\langle1,2,0\rangle,\langle1,1,3\rangle$.
= The determinant is upper-triangular-like: $\det = 1\cdot(2\cdot3-0\cdot1) - 0 + 0 = 6$. Volume $6$.
@read
OpenStax Calculus Vol. 3 — §2.4–2.5 (cross product, lines and planes) | https://openstax.org/details/books/calculus-volume-3

### surfaces | Quadric surfaces and cylindrical/spherical coordinates | 60
To picture a surface $F(x,y,z)=0$, look at its **traces** — the curves where it meets planes $x=k$, $y=k$, $z=k$.

The six basic **quadric surfaces** (second-degree equations) are worth recognizing on sight:
- Ellipsoid: $\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$
- Elliptic paraboloid: $z=\frac{x^2}{a^2}+\frac{y^2}{b^2}$
- Hyperbolic paraboloid (saddle): $z=\frac{x^2}{a^2}-\frac{y^2}{b^2}$
- Cone: $z^2=\frac{x^2}{a^2}+\frac{y^2}{b^2}$
- Hyperboloid of one sheet: $\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=1$
- Hyperboloid of two sheets: $-\frac{x^2}{a^2}-\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$

#### Cylindrical coordinates $(r,\theta,z)$
Polar coordinates in the $xy$-plane plus height: $x=r\cos\theta$, $y=r\sin\theta$, $z=z$, with $r^2=x^2+y^2$. Natural for anything with an axis of symmetry.

#### Spherical coordinates $(\rho,\theta,\phi)$
$\rho\ge0$ is distance from the origin, $\theta$ is the usual polar angle, and $\phi\in[0,\pi]$ is the angle down from the positive $z$-axis:
$$x=\rho\sin\phi\cos\theta,\quad y=\rho\sin\phi\sin\theta,\quad z=\rho\cos\phi,\quad \rho^2=x^2+y^2+z^2.$$

!key :: $\rho=c$ is a sphere, $\phi=c$ is a cone (for $0<c<\pi/2$), $\theta=c$ is a half-plane, $r=c$ is a cylinder.
@example
Identify the surface $x^2+y^2 = 4z$ and rewrite it in cylindrical and spherical coordinates.
@solution
Traces $z=k>0$ are circles $x^2+y^2=4k$; traces $x=0$ give parabolas $z=y^2/4$. It is a circular **paraboloid** opening upward.

Cylindrical: $r^2=4z$.

Spherical: $\rho^2\sin^2\phi = 4\rho\cos\phi$, so (for $\rho\neq0$) $\rho\sin^2\phi=4\cos\phi$, i.e. $\rho = 4\cos\phi/\sin^2\phi$.
@practice
? Identify $x^2 - y^2 + z^2 = 1$.
= Hyperboloid of one sheet with axis along the $y$-axis (the negative term marks the axis).
? Convert the point with rectangular coordinates $(1,1,\sqrt2)$ to spherical.
= $\rho=\sqrt{1+1+2}=2$, $\theta=\pi/4$, $\cos\phi=\sqrt2/2$ so $\phi=\pi/4$: $(2,\pi/4,\pi/4)$.
? Describe the solid $\{(\rho,\theta,\phi): \rho\le 2,\ 0\le\phi\le\pi/6\}$.
= An "ice-cream cone": the part of the ball of radius 2 inside the cone making angle $\pi/6$ with the positive $z$-axis.
? Write the sphere $x^2+y^2+z^2=2z$ in spherical coordinates.
= $\rho^2=2\rho\cos\phi$, so $\rho=2\cos\phi$.
@read
OpenStax Calculus Vol. 3 — §2.6–2.7 (quadric surfaces, cylindrical and spherical coordinates) | https://openstax.org/details/books/calculus-volume-3

## Unit 2: Vector-Valued Functions

### vector-functions | Curves in space: derivatives and integrals of vector functions | 60
A **vector-valued function** $\mathbf r(t)=\langle f(t),g(t),h(t)\rangle$ traces a curve in space as $t$ varies. Limits, derivatives and integrals are all computed **componentwise**:
$$\mathbf r'(t)=\langle f'(t),g'(t),h'(t)\rangle,\qquad \int_a^b\mathbf r(t)\,dt = \Big\langle \int_a^b f,\int_a^b g,\int_a^b h\Big\rangle.$$

Geometrically $\mathbf r'(t)$ is a **tangent vector** to the curve at $\mathbf r(t)$ (when nonzero); the **unit tangent** is $\mathbf T(t)=\mathbf r'(t)/\|\mathbf r'(t)\|$.

!thm Product rules :: $(\mathbf u\cdot\mathbf v)'=\mathbf u'\cdot\mathbf v+\mathbf u\cdot\mathbf v'$ and $(\mathbf u\times\mathbf v)'=\mathbf u'\times\mathbf v+\mathbf u\times\mathbf v'$ (order matters in the second).

A useful consequence: if $\|\mathbf r(t)\|$ is constant, then $\mathbf r\cdot\mathbf r$ is constant, so $2\mathbf r\cdot\mathbf r'=0$ — **the derivative is perpendicular to the position**. This is why velocity on a circle is tangent to it.

The **helix** $\mathbf r(t)=\langle\cos t,\sin t, t\rangle$ is the standard example: it circles the $z$-axis while rising steadily.
@example
Find the tangent line to $\mathbf r(t)=\langle t^2, e^t, \ln(1+t)\rangle$ at $t=0$.
@solution
$\mathbf r(0)=\langle0,1,0\rangle$. $\mathbf r'(t)=\langle 2t, e^t, \tfrac{1}{1+t}\rangle$, so $\mathbf r'(0)=\langle0,1,1\rangle$.

Tangent line: $\mathbf L(s)=\langle 0, 1+s, s\rangle$, i.e. $x=0$, $y=1+s$, $z=s$.
@practice
? Compute $\int_0^1 \langle 2t, 3t^2, e^t\rangle\,dt$.
= $\langle 1, 1, e-1\rangle$.
? Find $\mathbf r(t)$ if $\mathbf r'(t)=\langle \cos t, -\sin t, 2t\rangle$ and $\mathbf r(0)=\langle 1,1,0\rangle$.
= Integrate: $\langle \sin t + C_1, \cos t + C_2, t^2 + C_3\rangle$. At $0$: $C_1=1$, $C_2=0$, $C_3=0$. So $\mathbf r(t)=\langle \sin t+1,\cos t, t^2\rangle$.
? Where does the curve $\mathbf r(t)=\langle t, t^2, t^3\rangle$ meet the plane $x+y+z=3$?
= $t+t^2+t^3=3$ has root $t=1$; factor $(t-1)(t^2+2t+3)$, and the quadratic has no real roots. Only at $(1,1,1)$.
? Find the unit tangent $\mathbf T(t)$ for the helix $\langle 3\cos t, 3\sin t, 4t\rangle$.
= $\mathbf r'=\langle -3\sin t,3\cos t,4\rangle$ with length $5$. $\mathbf T=\langle -\tfrac35\sin t,\tfrac35\cos t,\tfrac45\rangle$.
@read
OpenStax Calculus Vol. 3 — §3.1–3.2 | https://openstax.org/details/books/calculus-volume-3

### arc-length-curvature | Arc length, curvature and the TNB frame | 75
The **arc length** of $\mathbf r(t)$ for $a\le t\le b$ is
$$L=\int_a^b \|\mathbf r'(t)\|\,dt.$$
The arc-length function $s(t)=\int_a^t\|\mathbf r'(u)\|\,du$ lets us **reparametrize by arc length**, so that the speed is identically 1.

!def Curvature :: $\kappa = \left\|\dfrac{d\mathbf T}{ds}\right\|$ — how fast the unit tangent turns per unit of distance travelled.

Two working formulas:
$$\kappa(t)=\frac{\|\mathbf T'(t)\|}{\|\mathbf r'(t)\|} = \frac{\|\mathbf r'(t)\times\mathbf r''(t)\|}{\|\mathbf r'(t)\|^3}.$$
For a plane graph $y=f(x)$: $\kappa=\dfrac{|f''(x)|}{(1+f'(x)^2)^{3/2}}$. A circle of radius $R$ has curvature $1/R$ everywhere; a line has curvature 0.

#### The Frenet (TNB) frame
- **Unit normal** $\mathbf N=\mathbf T'/\|\mathbf T'\|$ points toward the center of turning.
- **Binormal** $\mathbf B=\mathbf T\times\mathbf N$ completes a right-handed orthonormal frame.

$\mathbf T$ and $\mathbf N$ span the **osculating plane**, the plane that best fits the curve at a point.
@example
Find the curvature of the helix $\mathbf r(t)=\langle a\cos t, a\sin t, bt\rangle$ ($a>0$).
@solution
$\mathbf r'=\langle -a\sin t, a\cos t, b\rangle$, $\|\mathbf r'\|=\sqrt{a^2+b^2}$.

$\mathbf r''=\langle -a\cos t,-a\sin t,0\rangle$.

$\mathbf r'\times\mathbf r''=\langle ab\sin t, -ab\cos t, a^2\rangle$, with length $a\sqrt{a^2+b^2}$.

$\kappa=\dfrac{a\sqrt{a^2+b^2}}{(a^2+b^2)^{3/2}}=\dfrac{a}{a^2+b^2}$ — constant. When $b=0$ this is $1/a$, the circle.
@practice
? Find the length of $\mathbf r(t)=\langle 2t, t^2, \ln t\rangle$ for $1\le t\le e$.
= $\|\mathbf r'\|=\sqrt{4+4t^2+1/t^2}=\sqrt{(2t+1/t)^2}=2t+1/t$. $L=\int_1^e(2t+1/t)\,dt=e^2-1+1=e^2$.
? Find the curvature of $y=x^2$ at the origin and at $x=1$.
= $\kappa=2/(1+4x^2)^{3/2}$: $\kappa(0)=2$, $\kappa(1)=2/5^{3/2}\approx0.179$.
? Reparametrize $\mathbf r(t)=\langle 3\cos t,3\sin t,4t\rangle$ by arc length from $t=0$.
= Speed is 5, so $s=5t$, $t=s/5$: $\mathbf r(s)=\langle 3\cos(s/5),3\sin(s/5),4s/5\rangle$.
? At which point does $y=e^x$ have maximum curvature?
= $\kappa=e^x/(1+e^{2x})^{3/2}$. Setting the derivative to zero gives $1-2e^{2x}=0$, so $x=-\tfrac12\ln2$, point $(-\tfrac12\ln 2, 1/\sqrt2)$.
@read
OpenStax Calculus Vol. 3 — §3.3 | https://openstax.org/details/books/calculus-volume-3

### motion | Motion in space: velocity, acceleration and their components | 60
If $\mathbf r(t)$ is position, then **velocity** is $\mathbf v=\mathbf r'$, **speed** is $\|\mathbf v\|$, and **acceleration** is $\mathbf a=\mathbf r''$. Newton's second law $\mathbf F=m\mathbf a$ becomes a vector differential equation you can integrate component by component.

!thm Tangential and normal components :: $\mathbf a = a_T\,\mathbf T + a_N\,\mathbf N$, where $a_T = \dfrac{d}{dt}\|\mathbf v\| = \dfrac{\mathbf v\cdot\mathbf a}{\|\mathbf v\|}$ and $a_N = \kappa\|\mathbf v\|^2 = \dfrac{\|\mathbf v\times\mathbf a\|}{\|\mathbf v\|}$.

The tangential part changes the speed; the normal part changes the direction. Driving a curve at constant speed, $a_T=0$ and every bit of acceleration is "sideways" — proportional to curvature and to the *square* of speed, which is why highway ramps are gently curved.

#### Projectile motion
With gravity only, $\mathbf a=\langle 0,-g\rangle$. Launching from the origin with speed $v_0$ at angle $\alpha$:
$$\mathbf r(t)=\langle (v_0\cos\alpha)t,\ (v_0\sin\alpha)t-\tfrac12 gt^2\rangle,$$
with range $\dfrac{v_0^2\sin2\alpha}{g}$, maximized at $\alpha=\pi/4$.
@example
A particle has $\mathbf r(t)=\langle t, t^2, t^3/3\rangle$. Find $a_T$ and $a_N$ at $t=1$.
@solution
$\mathbf v=\langle1,2t,t^2\rangle$, $\mathbf a=\langle0,2,2t\rangle$. At $t=1$: $\mathbf v=\langle1,2,1\rangle$, $\mathbf a=\langle0,2,2\rangle$, $\|\mathbf v\|=\sqrt6$.

$a_T=\dfrac{\mathbf v\cdot\mathbf a}{\|\mathbf v\|}=\dfrac{0+4+2}{\sqrt6}=\sqrt6.$

$\mathbf v\times\mathbf a=\langle 2\cdot2-1\cdot2,\ 1\cdot0-1\cdot2,\ 1\cdot2-2\cdot0\rangle=\langle2,-2,2\rangle$, length $2\sqrt3$. So $a_N=\dfrac{2\sqrt3}{\sqrt6}=\sqrt2$.

Check: $a_T^2+a_N^2=6+2=8=\|\mathbf a\|^2$ ✓.
@practice
? Find velocity, speed and acceleration of $\mathbf r(t)=\langle e^t\cos t, e^t\sin t\rangle$.
= $\mathbf v=e^t\langle\cos t-\sin t,\sin t+\cos t\rangle$, speed $\sqrt2\,e^t$, $\mathbf a=e^t\langle-2\sin t,2\cos t\rangle$.
? A ball is thrown at 20 m/s at $30^\circ$ above horizontal ($g=9.8$). How far does it travel on level ground?
= Range $=v_0^2\sin(60^\circ)/g = 400(0.866)/9.8\approx 35.3$ m.
? Show that if speed is constant then $\mathbf v\perp\mathbf a$.
= $\mathbf v\cdot\mathbf v$ is constant, so differentiating gives $2\mathbf v\cdot\mathbf a=0$.
? A car travels a circle of radius 50 m at 20 m/s. What is $a_N$?
= $a_N=\kappa v^2 = (1/50)(400)=8$ m/s².
@read
OpenStax Calculus Vol. 3 — §3.4 | https://openstax.org/details/books/calculus-volume-3

## Unit 3: Partial Derivatives

### multivar-limits | Functions of several variables, limits and continuity | 60
A function $f(x,y)$ assigns a number to each point of a domain in the plane. Visualize it with its **graph** $z=f(x,y)$ (a surface) or its **level curves** $f(x,y)=k$ — a contour map. For $f(x,y,z)$, the analogous objects are **level surfaces**.

!def Limit :: $\lim_{(x,y)\to(a,b)} f(x,y)=L$ means $f(x,y)$ is as close to $L$ as we like whenever $(x,y)\neq(a,b)$ is close enough to $(a,b)$ — approaching from **every** direction and along every path.

That last clause is the new difficulty. In one variable there are only two directions; in the plane there are infinitely many paths.

!key Two-path test :: If $f$ has different limits along two paths into $(a,b)$, the limit does not exist.

To *prove* a limit exists, squeeze: find $|f(x,y)-L|\le g(x,y)$ with $g\to0$. Polar coordinates help at the origin, since $(x,y)\to(0,0)$ iff $r\to0$ (with the bound independent of $\theta$).

$f$ is **continuous** at $(a,b)$ if $\lim f = f(a,b)$. Polynomials, rational functions (where defined), and compositions of continuous functions are continuous.
@example
Does $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{x^2+y^2}$ exist? What about $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}$?
@solution
First: along $y=0$ the function is $0$; along $y=x$ it is $\frac{x^2}{2x^2}=\frac12$. Different limits, so it **does not exist**.

Second: in polar coordinates $\frac{x^2y}{x^2+y^2}=\frac{r^3\cos^2\theta\sin\theta}{r^2}=r\cos^2\theta\sin\theta$, so $|f|\le r\to0$. The limit **is 0**.
@practice
? Show $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2-y^2}{x^2+y^2}$ does not exist.
= Along $y=0$: $1$. Along $x=0$: $-1$.
? Evaluate $\displaystyle\lim_{(x,y)\to(1,2)}\frac{x^2y+1}{x+y}$.
= Continuous there: $(2+1)/3=1$.
? Show $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy^2}{x^2+y^4}$ does not exist even though every straight-line limit is 0.
= Along $y=mx$: $\frac{m^2x^3}{x^2+m^4x^4}\to0$. Along the parabola $x=y^2$: $\frac{y^4}{2y^4}=\frac12$. Paths disagree.
? Describe the level curves of $f(x,y)=x^2+4y^2$.
= Ellipses $x^2+4y^2=k$ for $k>0$, centered at the origin, twice as wide in $x$ as in $y$.
@read
OpenStax Calculus Vol. 3 — §4.1–4.2 | https://openstax.org/details/books/calculus-volume-3

### partials | Partial derivatives and Clairaut's theorem | 60
The **partial derivative** of $f$ with respect to $x$ holds $y$ fixed:
$$f_x(a,b)=\frac{\partial f}{\partial x}(a,b)=\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}{h}.$$
Geometrically, $f_x(a,b)$ is the slope of the curve cut from the graph by the plane $y=b$. Compute it with ordinary single-variable rules, treating other variables as constants.

**Higher derivatives** stack: $f_{xy}=(f_x)_y=\dfrac{\partial^2 f}{\partial y\,\partial x}$.

!thm Clairaut (equality of mixed partials) :: If $f_{xy}$ and $f_{yx}$ are both continuous near $(a,b)$, then $f_{xy}(a,b)=f_{yx}(a,b)$.

Partial derivatives appear in the great equations of physics, such as the heat equation $u_t = k\,u_{xx}$, the wave equation $u_{tt}=c^2u_{xx}$ and Laplace's equation $u_{xx}+u_{yy}=0$.

!warn :: Having partial derivatives does **not** make a function continuous. $f(x,y)=\frac{xy}{x^2+y^2}$ (with $f(0,0)=0$) has $f_x(0,0)=f_y(0,0)=0$ but isn't continuous at the origin. "Differentiable" needs more — see the next lesson.
@example
Let $f(x,y)=x^3y^2-\sin(xy)$. Find $f_x$, $f_y$, $f_{xy}$ and $f_{yx}$.
@solution
$f_x=3x^2y^2-y\cos(xy)$, $f_y=2x^3y-x\cos(xy)$.

$f_{xy}=\partial_y(3x^2y^2-y\cos(xy))=6x^2y-\cos(xy)+xy\sin(xy)$.

$f_{yx}=\partial_x(2x^3y-x\cos(xy))=6x^2y-\cos(xy)+xy\sin(xy)$. Equal, as Clairaut promises.
@practice
? Find $f_x$ and $f_y$ for $f(x,y)=e^{x^2y}$.
= $f_x=2xy\,e^{x^2y}$, $f_y=x^2e^{x^2y}$.
? Verify that $u(x,t)=e^{-t}\sin x$ satisfies the heat equation $u_t=u_{xx}$.
= $u_t=-e^{-t}\sin x$ and $u_{xx}=-e^{-t}\sin x$.
? Show that $u=\ln(x^2+y^2)$ satisfies Laplace's equation away from the origin.
= $u_x=\frac{2x}{x^2+y^2}$, $u_{xx}=\frac{2(y^2-x^2)}{(x^2+y^2)^2}$; by symmetry $u_{yy}=\frac{2(x^2-y^2)}{(x^2+y^2)^2}$. Sum is 0.
? For $f(x,y,z)=xyz^2$, find $f_{xz}$.
= $f_x=yz^2$, then $f_{xz}=2yz$.
@read
OpenStax Calculus Vol. 3 — §4.3 | https://openstax.org/details/books/calculus-volume-3

### tangent-planes | Tangent planes, linearization and differentiability | 75
If the graph $z=f(x,y)$ is smooth near $(a,b)$, it has a **tangent plane**
$$z = f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b).$$
The right side, $L(x,y)$, is the **linearization** of $f$ at $(a,b)$, and $f\approx L$ nearby.

!def Differentiable :: $f$ is differentiable at $(a,b)$ if $\displaystyle\lim_{(h,k)\to(0,0)}\frac{f(a+h,b+k)-L(a+h,b+k)}{\sqrt{h^2+k^2}}=0$ — the error is small *compared with the distance*.

!thm Sufficient condition :: If $f_x$ and $f_y$ exist near $(a,b)$ and are continuous at $(a,b)$, then $f$ is differentiable there. Differentiable functions are continuous.

The **total differential** $dz=f_x\,dx+f_y\,dy$ estimates the change $\Delta z$ produced by small changes $dx$, $dy$ — the basis of error propagation in science and engineering.

For a level surface $F(x,y,z)=c$, the tangent plane at $P$ has normal vector $\nabla F(P)=\langle F_x,F_y,F_z\rangle$ (proved in the gradient lesson):
$$F_x(P)(x-x_0)+F_y(P)(y-y_0)+F_z(P)(z-z_0)=0.$$
@example
Use a linearization to estimate $\sqrt{(3.02)^2+(3.97)^2}$.
@solution
Let $f(x,y)=\sqrt{x^2+y^2}$ at $(3,4)$: $f=5$, $f_x=x/f=3/5$, $f_y=4/5$.

$L(3.02,3.97)=5+\tfrac35(0.02)+\tfrac45(-0.03)=5+0.012-0.024=4.988.$

(The true value is $\approx 4.98804$.)
@practice
? Find the tangent plane to $z=x^2+y^2$ at $(1,2,5)$.
= $z=5+2(x-1)+4(y-2)$, i.e. $z=2x+4y-5$.
? The radius and height of a cylinder are measured as 10 cm and 25 cm, each with error at most 0.1 cm. Estimate the maximum error in the volume.
= $V=\pi r^2h$, $dV=2\pi rh\,dr+\pi r^2\,dh = \pi(500)(0.1)+\pi(100)(0.1)=60\pi\approx188$ cm³.
? Find the tangent plane to the ellipsoid $x^2+2y^2+3z^2=6$ at $(1,1,1)$.
= $\nabla F=\langle2x,4y,6z\rangle=\langle2,4,6\rangle$: $2(x-1)+4(y-1)+6(z-1)=0$, i.e. $x+2y+3z=6$.
? Linearize $f(x,y)=e^{x}\cos y$ at $(0,0)$.
= $f=1$, $f_x=1$, $f_y=0$: $L=1+x$.
@read
OpenStax Calculus Vol. 3 — §4.4 | https://openstax.org/details/books/calculus-volume-3

### chain-rule-mv | The multivariable chain rule | 75
If $z=f(x,y)$ and $x$, $y$ depend on $t$, then
$$\frac{dz}{dt}=\frac{\partial f}{\partial x}\frac{dx}{dt}+\frac{\partial f}{\partial y}\frac{dy}{dt}.$$
If $x=x(s,t)$ and $y=y(s,t)$, then
$$\frac{\partial z}{\partial s}=\frac{\partial z}{\partial x}\frac{\partial x}{\partial s}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial s},$$
and similarly for $t$.

!key Tree diagrams :: Draw $z$ at the top, its variables below, and their variables below those. Each path from $z$ down to the target variable contributes a product of derivatives; add the paths.

#### Implicit differentiation, revisited
If $F(x,y)=0$ defines $y$ as a function of $x$, differentiating gives $F_x+F_y\,y'=0$, so
$$\frac{dy}{dx}=-\frac{F_x}{F_y}\quad(F_y\neq0).$$
Likewise if $F(x,y,z)=0$ defines $z(x,y)$: $\dfrac{\partial z}{\partial x}=-\dfrac{F_x}{F_z}$, $\dfrac{\partial z}{\partial y}=-\dfrac{F_y}{F_z}$.

In matrix language (Semester 2) the chain rule is simply "the derivative of a composition is the product of the derivative matrices."
@example
Let $z=x^2y$ with $x=s\cos t$, $y=s\sin t$. Find $\partial z/\partial t$.
@solution
$z_x=2xy$, $z_y=x^2$, $x_t=-s\sin t$, $y_t=s\cos t$.

$\dfrac{\partial z}{\partial t}=2xy(-s\sin t)+x^2(s\cos t)$.

Substituting: $2(s\cos t)(s\sin t)(-s\sin t)+s^2\cos^2t\,(s\cos t) = s^3(\cos^3t-2\cos t\sin^2t)$.
@practice
? If $w=xy+yz$ with $x=t$, $y=t^2$, $z=t^3$, find $dw/dt$ at $t=1$.
= $w_x=y$, $w_y=x+z$, $w_z=y$. $dw/dt=y(1)+(x+z)(2t)+y(3t^2)$. At $t=1$: $1+2\cdot2+3=8$.
? Find $dy/dx$ for $x^3+y^3=6xy$.
= $F=x^3+y^3-6xy$: $y'=-\frac{3x^2-6y}{3y^2-6x}=\frac{2y-x^2}{y^2-2x}$.
? Find $\partial z/\partial x$ if $xz+e^{yz}=1$.
= $F_x=z$, $F_z=x+ye^{yz}$, so $z_x=-\frac{z}{x+ye^{yz}}$.
? The radius of a cone grows at 2 cm/s and its height shrinks at 1 cm/s. How fast is the volume changing when $r=6$, $h=10$?
= $V=\frac13\pi r^2h$: $\dot V=\frac23\pi rh\dot r+\frac13\pi r^2\dot h=\frac23\pi(60)(2)-\frac13\pi(36)=80\pi-12\pi=68\pi$ cm³/s.
@read
OpenStax Calculus Vol. 3 — §4.5 | https://openstax.org/details/books/calculus-volume-3

### gradient | Directional derivatives and the gradient | 75
The rate of change of $f$ at $P$ in the direction of a **unit** vector $\mathbf u$ is the **directional derivative**
$$D_{\mathbf u}f(P)=\lim_{h\to0}\frac{f(P+h\mathbf u)-f(P)}{h}.$$

!def Gradient :: $\nabla f = \langle f_x, f_y\rangle$ (or $\langle f_x,f_y,f_z\rangle$ in three variables).

!thm Directional derivative formula :: If $f$ is differentiable, $D_{\mathbf u}f = \nabla f\cdot\mathbf u$.

Because $\nabla f\cdot\mathbf u=\|\nabla f\|\cos\theta$:
- $f$ increases fastest in the direction of $\nabla f$, at rate $\|\nabla f\|$;
- it decreases fastest in the direction of $-\nabla f$;
- it does not change in directions perpendicular to $\nabla f$.

!key :: **The gradient is perpendicular to level sets.** Contour lines run across the gradient; the gradient points uphill. This is why $\nabla F$ is the normal to the surface $F=c$, and why gradient descent follows $-\nabla f$.
@example
For $f(x,y)=x^2y+y^3$, find the directional derivative at $(1,2)$ toward the point $(4,6)$, and the maximum rate of increase there.
@solution
$\nabla f=\langle 2xy, x^2+3y^2\rangle$, so $\nabla f(1,2)=\langle 4, 13\rangle$.

Direction $\langle 3,4\rangle$ has length 5, so $\mathbf u=\langle\tfrac35,\tfrac45\rangle$.

$D_{\mathbf u}f=4\cdot\tfrac35+13\cdot\tfrac45=\tfrac{12+52}{5}=\tfrac{64}{5}$.

Maximum rate $=\|\langle4,13\rangle\|=\sqrt{185}\approx13.6$, in direction $\langle4,13\rangle$.
@practice
? Find $\nabla f$ for $f(x,y,z)=xe^{yz}$.
= $\langle e^{yz}, xze^{yz}, xye^{yz}\rangle$.
? In which direction does $f(x,y)=x^2-y^2$ decrease fastest at $(1,1)$?
= $-\nabla f(1,1)=-\langle2,-2\rangle=\langle-2,2\rangle$, i.e. unit direction $\langle-1,1\rangle/\sqrt2$.
? Temperature is $T=100-x^2-2y^2$. A bug at $(2,1)$ wants to cool down as fast as possible. Which way should it head?
= Along $-\nabla T=-\langle-4,-4\rangle=\langle4,4\rangle$ — directly away from the origin, direction $\langle1,1\rangle/\sqrt2$.
? Find a unit vector tangent to the level curve of $f(x,y)=xy$ through $(2,3)$.
= $\nabla f(2,3)=\langle3,2\rangle$; a perpendicular unit vector is $\langle 2,-3\rangle/\sqrt{13}$.
@read
OpenStax Calculus Vol. 3 — §4.6 | https://openstax.org/details/books/calculus-volume-3

### extrema-mv | Local extrema and the second-derivative test | 75
At an interior local maximum or minimum of a differentiable $f$, the tangent plane is horizontal: $\nabla f=\mathbf 0$. Points where $\nabla f=\mathbf 0$ or $\nabla f$ fails to exist are **critical points**.

Critical points can be maxima, minima or **saddle points** (a max in one direction, a min in another, like $z=x^2-y^2$ at the origin).

!thm Second-derivative test :: At a critical point with continuous second partials, let $D=f_{xx}f_{yy}-f_{xy}^2$.
- $D>0$, $f_{xx}>0$: local minimum.
- $D>0$, $f_{xx}<0$: local maximum.
- $D<0$: saddle point.
- $D=0$: the test is inconclusive.

$D$ is the determinant of the **Hessian matrix** $\begin{pmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{pmatrix}$; Semester 2 explains why in terms of eigenvalues.

#### Absolute extrema on closed, bounded regions
**Extreme Value Theorem:** a continuous function on a closed and bounded set attains an absolute max and min. To find them:
1. Find critical points inside and evaluate $f$ there.
2. Find the extreme values of $f$ on the boundary (parametrize each piece).
3. The largest and smallest of all these values are the answers.
@example
Classify the critical points of $f(x,y)=x^3-3x+y^2-2y$.
@solution
$f_x=3x^2-3=0\Rightarrow x=\pm1$; $f_y=2y-2=0\Rightarrow y=1$. Critical points $(1,1)$ and $(-1,1)$.

$f_{xx}=6x$, $f_{yy}=2$, $f_{xy}=0$, so $D=12x$.

At $(1,1)$: $D=12>0$, $f_{xx}=6>0$ → local minimum, $f=-3$.

At $(-1,1)$: $D=-12<0$ → saddle point.
@practice
? Classify the critical points of $f(x,y)=x^2+xy+y^2-3y$.
= $f_x=2x+y=0$, $f_y=x+2y-3=0$ give $(-1,2)$. $D=4-1=3>0$, $f_{xx}=2>0$: local (indeed global) minimum, value $-3$.
? Classify the origin for $f(x,y)=xy$.
= $D=0\cdot0-1=-1<0$: saddle.
? Find the absolute max and min of $f(x,y)=x^2+y^2-2x$ on the closed disk $x^2+y^2\le4$.
= Interior critical point $(1,0)$: $f=-1$. On the boundary $x^2+y^2=4$: $f=4-2x$ with $x\in[-2,2]$, ranging from $0$ to $8$. Max $8$ at $(-2,0)$, min $-1$ at $(1,0)$.
? Find the point on the plane $x+2y+z=4$ closest to the origin.
= Minimize $x^2+y^2+(4-x-2y)^2$. Setting partials to zero gives $x=\tfrac23$, $y=\tfrac43$, so $z=\tfrac23$. Point $(\tfrac23,\tfrac43,\tfrac23)$, distance $4/\sqrt6$.
@read
OpenStax Calculus Vol. 3 — §4.7 | https://openstax.org/details/books/calculus-volume-3

### lagrange | Lagrange multipliers | 75
To maximize or minimize $f(x,y,z)$ subject to a constraint $g(x,y,z)=k$: at an extremum on the constraint surface, the level surface of $f$ is tangent to the constraint, so their normals are parallel.

!thm Lagrange's method :: If $f$ has an extremum on $g=k$ at $P$ and $\nabla g(P)\neq\mathbf 0$, then $\nabla f(P)=\lambda\nabla g(P)$ for some number $\lambda$.

So solve the system
$$\nabla f=\lambda\nabla g,\qquad g=k,$$
then evaluate $f$ at every solution. On a closed, bounded constraint set, the largest value is the max and the smallest the min.

!key Meaning of λ :: $\lambda$ is the rate at which the optimal value changes as the constraint level $k$ changes — the "shadow price" of the constraint in economics.

With **two constraints** $g=k$ and $h=c$, solve $\nabla f=\lambda\nabla g+\mu\nabla h$ together with both constraints.

!warn :: Solving the system is usually the hard part. Common tricks: divide equations to eliminate $\lambda$; consider separately the cases where a variable is $0$.
@example
Find the extreme values of $f(x,y)=x^2+2y^2$ on the circle $x^2+y^2=1$.
@solution
$\nabla f=\langle 2x,4y\rangle$, $\nabla g=\langle2x,2y\rangle$.

Equations: $2x=2\lambda x$, $4y=2\lambda y$, $x^2+y^2=1$.

From the first, $x=0$ or $\lambda=1$. If $x=0$: $y=\pm1$, $f=2$. If $\lambda=1$: $4y=2y$ so $y=0$, $x=\pm1$, $f=1$.

Maximum $2$ at $(0,\pm1)$; minimum $1$ at $(\pm1,0)$.
@practice
? Maximize $f=xy$ subject to $x+y=10$.
= $y=\lambda$, $x=\lambda$, so $x=y=5$ and $f=25$.
? Find the box of maximum volume with surface area 24 (no constraint on shape beyond being a box).
= Maximize $xyz$ with $2(xy+yz+xz)=24$. By symmetry of the Lagrange equations, $x=y=z$; then $6x^2=24$ gives $x=2$. Volume 8 (a cube).
? Find the extreme values of $f=x+y$ on the circle $x^2+y^2=8$.
= $1=2\lambda x$, $1=2\lambda y$ ⇒ $x=y$ ⇒ $x=y=\pm2$. Max $4$ at $(2,2)$, min $-4$ at $(-2,-2)$.
? Use Lagrange multipliers to find the minimum of $x^2+y^2+z^2$ on the plane $x+2y+3z=14$.
= $2x=\lambda$, $2y=2\lambda$, $2z=3\lambda$ ⇒ $(x,y,z)=\tfrac\lambda2(1,2,3)$. Then $\tfrac\lambda2(14)=14$ so $\lambda=2$: point $(1,2,3)$, minimum $14$.
@read
OpenStax Calculus Vol. 3 — §4.8 | https://openstax.org/details/books/calculus-volume-3

## Unit 4: Multiple Integrals

### double-integrals | Double integrals over rectangles and Fubini's theorem | 75
For $f\ge0$ on a rectangle $R=[a,b]\times[c,d]$, the **double integral** $\iint_R f\,dA$ is the volume under the graph. It is defined as a limit of Riemann sums
$$\iint_R f\,dA=\lim_{m,n\to\infty}\sum_{i=1}^m\sum_{j=1}^n f(x_{ij}^*,y_{ij}^*)\,\Delta A.$$

!thm Fubini's theorem :: If $f$ is continuous on $R$, then
$$\iint_R f\,dA=\int_a^b\!\!\int_c^d f(x,y)\,dy\,dx=\int_c^d\!\!\int_a^b f(x,y)\,dx\,dy.$$

So a double integral becomes two single integrals — **iterated integrals** — evaluated from the inside out. Treat the outer variable as constant during the inner integration.

If $f(x,y)=g(x)h(y)$ factors, then $\iint_R f\,dA=\left(\int_a^b g\right)\left(\int_c^d h\right)$.

The **average value** of $f$ on $R$ is $\frac{1}{\text{Area}(R)}\iint_R f\,dA$.
@example
Evaluate $\displaystyle\iint_R xy^2\,dA$ for $R=[0,2]\times[1,3]$.
@solution
It factors: $\left(\int_0^2x\,dx\right)\left(\int_1^3y^2\,dy\right)=2\cdot\frac{27-1}{3}=\frac{52}{3}$.

Iterated, to check: $\int_0^2\left[\frac{xy^3}{3}\right]_1^3dx=\int_0^2\frac{26x}{3}dx=\frac{26}{3}\cdot2=\frac{52}{3}$ ✓.
@practice
? Evaluate $\int_0^1\int_0^2 (x+y)\,dy\,dx$.
= Inner: $2x+2$. Outer: $\int_0^1(2x+2)dx=3$.
? Evaluate $\iint_R \sin(x+y)\,dA$ on $[0,\pi/2]\times[0,\pi/2]$.
= Inner in $y$: $\cos x - \cos(x+\pi/2)=\cos x+\sin x$. Outer: $\int_0^{\pi/2}(\cos x+\sin x)dx=2$.
? Find the volume under $z=4-x^2$ over $[0,2]\times[0,3]$.
= $\int_0^3\int_0^2(4-x^2)dx\,dy=3\cdot(8-8/3)=16$.
? Find the average value of $f=xy$ on $[0,2]\times[0,4]$.
= Integral $=2\cdot8=16$, area $8$, average $2$.
@read
OpenStax Calculus Vol. 3 — §5.1 | https://openstax.org/details/books/calculus-volume-3

### general-regions | Double integrals over general regions and in polar coordinates | 75
A region is **type I** if it lies between two graphs of $x$: $a\le x\le b$, $g_1(x)\le y\le g_2(x)$. Then
$$\iint_D f\,dA=\int_a^b\int_{g_1(x)}^{g_2(x)}f(x,y)\,dy\,dx.$$
A **type II** region lies between two graphs of $y$; integrate $dx$ first. Always **sketch the region** first. Inner limits may depend on outer variables; outer limits must be constants.

!key Reversing the order :: Some integrals are impossible in one order and easy in the other — e.g. $\int_0^1\int_x^1 e^{y^2}dy\,dx$. Redraw the region and describe it the other way.

#### Polar coordinates
For regions shaped by circles and rays, use $x=r\cos\theta$, $y=r\sin\theta$ and
$$dA = r\,dr\,d\theta.$$
!warn :: Don't forget the factor $r$. It comes from the area of a small polar "rectangle," which is approximately $r\,\Delta r\,\Delta\theta$.
@example
Evaluate $\displaystyle\int_0^1\int_x^1 e^{y^2}\,dy\,dx$.
@solution
The region is $0\le x\le y\le1$: the triangle under $y=1$, above $y=x$. As type II: $0\le y\le1$, $0\le x\le y$.

$\int_0^1\int_0^y e^{y^2}\,dx\,dy=\int_0^1 ye^{y^2}\,dy=\tfrac12\left[e^{y^2}\right]_0^1=\tfrac12(e-1).$
@practice
? Evaluate $\iint_D x\,dA$ where $D$ is bounded by $y=x^2$ and $y=x$.
= $\int_0^1\int_{x^2}^x x\,dy\,dx=\int_0^1(x^2-x^3)dx=\frac13-\frac14=\frac1{12}$.
? Use polar coordinates to evaluate $\iint_D (x^2+y^2)\,dA$ over the disk of radius 2.
= $\int_0^{2\pi}\int_0^2 r^3\,dr\,d\theta=2\pi\cdot4=8\pi$.
? Evaluate $\int_{-\infty}^\infty e^{-x^2}dx$ by squaring it and switching to polar coordinates.
= $I^2=\iint_{\mathbb R^2}e^{-(x^2+y^2)}dA=\int_0^{2\pi}\int_0^\infty e^{-r^2}r\,dr\,d\theta=2\pi\cdot\frac12=\pi$, so $I=\sqrt\pi$.
? Find the area inside $r=1+\cos\theta$.
= $\int_0^{2\pi}\int_0^{1+\cos\theta}r\,dr\,d\theta=\frac12\int_0^{2\pi}(1+\cos\theta)^2d\theta=\frac12(2\pi+\pi)=\frac{3\pi}{2}$.
@read
OpenStax Calculus Vol. 3 — §5.2–5.3 | https://openstax.org/details/books/calculus-volume-3

### triple-integrals | Triple integrals | 75
Triple integrals $\iiint_E f\,dV$ work the same way: for continuous $f$, write $E$ as a stack of simpler descriptions and integrate three times. For a region between two surfaces over a planar region $D$:
$$\iiint_E f\,dV=\iint_D\left[\int_{u_1(x,y)}^{u_2(x,y)}f(x,y,z)\,dz\right]dA.$$

Interpretations:
- $\iiint_E 1\,dV$ is the volume of $E$.
- If $\rho(x,y,z)$ is density, $m=\iiint_E\rho\,dV$ is mass.
- The **center of mass** has coordinates $\bar x=\frac1m\iiint_E x\rho\,dV$, and similarly $\bar y$, $\bar z$.
- The **moment of inertia** about the $z$-axis is $I_z=\iiint_E(x^2+y^2)\rho\,dV$.

!key Setting up :: Sketch $E$, choose the variable you'll integrate first (usually the one whose bounds are simplest surfaces), then project $E$ onto the plane of the other two variables to get $D$.
@example
Find the volume of the tetrahedron bounded by the coordinate planes and $x+2y+z=2$.
@solution
Top surface $z=2-x-2y$. Projection onto the $xy$-plane: $x\ge0$, $y\ge0$, $x+2y\le2$, i.e. $0\le x\le2$, $0\le y\le 1-x/2$.

$V=\int_0^2\int_0^{1-x/2}(2-x-2y)\,dy\,dx.$ Write $s=1-\tfrac x2$, so $2-x=2s$. The inner integral is $\int_0^s(2s-2y)\,dy=2s^2-s^2=s^2$.

So $V=\int_0^2(1-\tfrac x2)^2dx=\left[-\tfrac23(1-\tfrac x2)^3\right]_0^2=\tfrac23$.
@practice
? Evaluate $\iiint_E z\,dV$ for the box $[0,1]\times[0,2]\times[0,3]$.
= $1\cdot2\cdot\frac92=9$.
? Find the volume of the region under $z=x^2+y^2$ above $[0,1]\times[0,1]$.
= $\int_0^1\int_0^1(x^2+y^2)dy\,dx=\frac13+\frac13=\frac23$.
? Find the mass of the unit cube with density $\rho=x+y+z$.
= $\frac12+\frac12+\frac12=\frac32$.
? Write (don't evaluate) $\iiint_E f\,dV$ where $E$ is the solid hemisphere $x^2+y^2+z^2\le1$, $z\ge0$, integrating $z$ first.
= $\int_{-1}^1\int_{-\sqrt{1-x^2}}^{\sqrt{1-x^2}}\int_0^{\sqrt{1-x^2-y^2}}f\,dz\,dy\,dx$.
@read
OpenStax Calculus Vol. 3 — §5.4, §5.6 | https://openstax.org/details/books/calculus-volume-3

### cyl-sph-integrals | Triple integrals in cylindrical and spherical coordinates | 75
Symmetric solids become simple boxes in the right coordinates.

!thm Volume elements :: Cylindrical: $dV=r\,dz\,dr\,d\theta$. Spherical: $dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$.

The spherical factor comes from a small "spherical box" with edges $d\rho$, $\rho\,d\phi$ and $\rho\sin\phi\,d\theta$.

When to use which:
- **Cylindrical** — solids around an axis: cylinders, paraboloids $z=r^2$, cones $z=r$ cut by planes.
- **Spherical** — balls, spherical shells, cones from the origin, anything involving $x^2+y^2+z^2$.
@example
Find the volume of the ice-cream cone above the cone $z=\sqrt{x^2+y^2}$ and inside the sphere $x^2+y^2+z^2=4$.
@solution
In spherical coordinates the cone $z=r$ is $\phi=\pi/4$ and the sphere is $\rho=2$.

$V=\int_0^{2\pi}\int_0^{\pi/4}\int_0^2\rho^2\sin\phi\,d\rho\,d\phi\,d\theta = 2\pi\cdot\left[-\cos\phi\right]_0^{\pi/4}\cdot\frac83 = 2\pi\left(1-\frac{\sqrt2}{2}\right)\frac83 = \frac{8\pi}{3}(2-\sqrt2).$
@practice
? Verify the volume of a ball of radius $R$ using spherical coordinates.
= $\int_0^{2\pi}\int_0^\pi\int_0^R\rho^2\sin\phi\,d\rho\,d\phi\,d\theta=2\pi\cdot2\cdot\frac{R^3}{3}=\frac43\pi R^3$.
? Find the volume of the solid inside $x^2+y^2=1$, above $z=0$ and below $z=4-x^2-y^2$.
= $\int_0^{2\pi}\int_0^1(4-r^2)r\,dr\,d\theta=2\pi(2-\frac14)=\frac{7\pi}{2}$.
? Evaluate $\iiint_B e^{(x^2+y^2+z^2)^{3/2}}dV$ over the unit ball.
= $\int_0^{2\pi}\int_0^\pi\int_0^1e^{\rho^3}\rho^2\sin\phi\,d\rho\,d\phi\,d\theta=4\pi\cdot\frac{e-1}{3}$.
? Find the moment of inertia about the $z$-axis of a solid cylinder of radius $a$, height $h$ and constant density $1$.
= $\int_0^{2\pi}\int_0^a\int_0^h r^2\cdot r\,dz\,dr\,d\theta=2\pi h\frac{a^4}{4}=\frac{\pi a^4h}{2}$ (i.e. $\tfrac12 Ma^2$).
@read
OpenStax Calculus Vol. 3 — §5.5 | https://openstax.org/details/books/calculus-volume-3

### change-of-vars | Change of variables and the Jacobian | 90
Polar, cylindrical and spherical coordinates are special cases of a general principle. Let $T(u,v)=(x(u,v),y(u,v))$ be a one-to-one, continuously differentiable map from a region $S$ onto $R$.

!def Jacobian :: $\dfrac{\partial(x,y)}{\partial(u,v)}=\det\begin{pmatrix}x_u&x_v\\y_u&y_v\end{pmatrix}$.

!thm Change of variables :: $\displaystyle\iint_R f(x,y)\,dA=\iint_S f(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv.$

The absolute Jacobian is the factor by which $T$ stretches small areas. For polar coordinates $\frac{\partial(x,y)}{\partial(r,\theta)}=r$ — exactly the $r$ in $r\,dr\,d\theta$. The three-variable version uses a $3\times3$ determinant; for spherical coordinates its absolute value is $\rho^2\sin\phi$.

!key Choosing a substitution :: Let the region guide you. If $R$ is bounded by lines $x+y=c_1$, $x+y=c_2$, $x-y=c_3$, $x-y=c_4$, put $u=x+y$, $v=x-y$ so the region becomes a rectangle.

Tip: often it's easier to compute $\frac{\partial(u,v)}{\partial(x,y)}$ and use $\frac{\partial(x,y)}{\partial(u,v)}=1\Big/\frac{\partial(u,v)}{\partial(x,y)}$.
@example
Evaluate $\iint_R (x+y)^2\,dA$ where $R$ is the square with vertices $(1,0),(0,1),(-1,0),(0,-1)$.
@solution
$R$ is $|x+y|\le1$, $|x-y|\le1$. Let $u=x+y$, $v=x-y$: $S=[-1,1]\times[-1,1]$.

$\frac{\partial(u,v)}{\partial(x,y)}=\det\begin{pmatrix}1&1\\1&-1\end{pmatrix}=-2$, so $\left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac12$.

$\iint_S u^2\cdot\tfrac12\,du\,dv=\tfrac12\cdot\tfrac23\cdot2=\tfrac23.$
@practice
? Compute the Jacobian of $x=u^2-v^2$, $y=2uv$.
= $\det\begin{pmatrix}2u&-2v\\2v&2u\end{pmatrix}=4(u^2+v^2)$.
? Find the area of the ellipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1$ using $x=au$, $y=bv$.
= Jacobian $ab$; the region becomes the unit disk, so area $=ab\cdot\pi$.
? Evaluate $\iint_R xy\,dA$ where $R$ is bounded by $xy=1$, $xy=4$, $y=x$, $y=4x$ in the first quadrant, using $u=xy$, $v=y/x$.
= $\frac{\partial(u,v)}{\partial(x,y)}=\det\begin{pmatrix}y&x\\-y/x^2&1/x\end{pmatrix}=2y/x=2v$, so $dA=\frac{1}{2v}du\,dv$. Integral $=\int_1^4\int_1^4 \frac{u}{2v}\,du\,dv=\frac{15}{2}\cdot\frac{\ln4}{2}=\frac{15\ln2}{2}$.
? Show that the spherical Jacobian has absolute value $\rho^2\sin\phi$ (outline).
= Expand the $3\times3$ determinant of partials of $(\rho\sin\phi\cos\theta,\rho\sin\phi\sin\theta,\rho\cos\phi)$ with respect to $(\rho,\theta,\phi)$; after using $\sin^2+\cos^2=1$ twice it equals $-\rho^2\sin\phi$.
@read
OpenStax Calculus Vol. 3 — §5.7 | https://openstax.org/details/books/calculus-volume-3

# Semester 2: Vector Calculus and Analysis in ℝⁿ
## Unit 5: Vector Fields and Line Integrals

### vector-fields | Vector fields and flow lines | 60
A **vector field** assigns a vector to every point: $\mathbf F(x,y)=\langle P(x,y),Q(x,y)\rangle$ or $\mathbf F(x,y,z)=\langle P,Q,R\rangle$. Examples are everywhere: wind velocity, electric and gravitational fields, fluid flow.

!def Gradient field :: If $\mathbf F=\nabla f$ for some scalar $f$, then $\mathbf F$ is a **gradient (conservative) field** and $f$ is a **potential function**.

Gravity is the classic example: Newton's field $\mathbf F=-\dfrac{GMm}{\|\mathbf x\|^3}\mathbf x$ is the gradient of $f=\dfrac{GMm}{\|\mathbf x\|}$.

A **flow line** (integral curve) of $\mathbf F$ is a curve $\mathbf r(t)$ with $\mathbf r'(t)=\mathbf F(\mathbf r(t))$ — the path a particle takes if carried by the field. Finding flow lines means solving a system of differential equations.

!key Sketching fields :: Plot a few arrows at grid points. Look for symmetry: radial fields like $\langle x,y\rangle$ point away from the origin; rotational fields like $\langle -y,x\rangle$ circulate around it.
@example
Find the flow lines of $\mathbf F(x,y)=\langle -y, x\rangle$.
@solution
We need $x'=-y$, $y'=x$. Then $x''=-y'=-x$, so $x=A\cos t+B\sin t$, $y=-x'=A\sin t-B\cos t$.

Then $x^2+y^2=A^2+B^2$ is constant: flow lines are **circles** centered at the origin, traversed counterclockwise.
@practice
? Show $\mathbf F=\langle 2xy, x^2\rangle$ is a gradient field.
= $f=x^2y$ has $\nabla f=\langle2xy,x^2\rangle$.
? Find the flow lines of $\mathbf F=\langle x, y\rangle$.
= $x=Ae^t$, $y=Be^t$: rays leaving the origin.
? Describe the field $\mathbf F=\dfrac{\langle x,y\rangle}{x^2+y^2}$.
= Radial, pointing away from the origin, with magnitude $1/r$.
? Is $\langle y, -x\rangle$ the gradient of anything? Guess using mixed partials.
= If $f_x=y$ and $f_y=-x$ then $f_{xy}=1$ but $f_{yx}=-1$ — impossible for a smooth $f$. Not a gradient field.
@read
OpenStax Calculus Vol. 3 — §6.1 | https://openstax.org/details/books/calculus-volume-3

### line-integrals | Line integrals | 75
There are two kinds of integrals along a curve $C$ parametrized by $\mathbf r(t)$, $a\le t\le b$.

!def Scalar line integral :: $\displaystyle\int_C f\,ds=\int_a^b f(\mathbf r(t))\,\|\mathbf r'(t)\|\,dt$ — e.g. the mass of a wire with density $f$.

!def Vector line integral :: $\displaystyle\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt$ — the **work** done by $\mathbf F$ along $C$.

In component form, $\int_C\mathbf F\cdot d\mathbf r=\int_C P\,dx+Q\,dy+R\,dz$.

Key properties:
- The scalar integral $\int_C f\,ds$ doesn't depend on parametrization or direction.
- The vector integral doesn't depend on parametrization but **changes sign** if you reverse direction: $\int_{-C}=-\int_C$.
- Integrals over piecewise curves add: $\int_{C_1+C_2}=\int_{C_1}+\int_{C_2}$.

When $C$ is closed we write $\oint_C\mathbf F\cdot d\mathbf r$ and call it the **circulation** of $\mathbf F$ around $C$.
@example
Find the work done by $\mathbf F=\langle y, x^2\rangle$ along the parabola $y=x^2$ from $(0,0)$ to $(1,1)$.
@solution
Parametrize $\mathbf r(t)=\langle t,t^2\rangle$, $0\le t\le1$, so $\mathbf r'=\langle1,2t\rangle$ and $\mathbf F(\mathbf r(t))=\langle t^2,t^2\rangle$.

$\int_0^1(t^2+2t^3)\,dt=\tfrac13+\tfrac12=\tfrac56.$
@practice
? Evaluate $\int_C xy\,ds$ where $C$ is the quarter circle $x=\cos t$, $y=\sin t$, $0\le t\le\pi/2$.
= $\int_0^{\pi/2}\cos t\sin t\,dt=\frac12$.
? Compute $\oint_C\langle-y,x\rangle\cdot d\mathbf r$ around the unit circle counterclockwise.
= $\mathbf F\cdot\mathbf r'=\sin^2t+\cos^2t=1$; integral $=2\pi$.
? Evaluate $\int_C y\,dx+x\,dy$ along the segment from $(0,0)$ to $(2,3)$.
= $x=2t$, $y=3t$: $\int_0^1(3t\cdot2+2t\cdot3)dt=6$. (Note: $=\big[xy\big]$ from $(0,0)$ to $(2,3)$ — foreshadowing the next lesson.)
? Find the mass of the helix $\langle\cos t,\sin t,t\rangle$, $0\le t\le2\pi$, with density $z$.
= $\|\mathbf r'\|=\sqrt2$; $\int_0^{2\pi}t\sqrt2\,dt=2\sqrt2\pi^2$.
@read
OpenStax Calculus Vol. 3 — §6.2 | https://openstax.org/details/books/calculus-volume-3

### conservative | Conservative fields and the fundamental theorem for line integrals | 75
!thm Fundamental theorem for line integrals :: If $C$ runs from $A$ to $B$ and $f$ is continuously differentiable, then $\displaystyle\int_C\nabla f\cdot d\mathbf r=f(B)-f(A)$.

Consequences for a gradient field $\mathbf F=\nabla f$:
- $\int_C\mathbf F\cdot d\mathbf r$ is **path independent** — it depends only on the endpoints.
- $\oint_C\mathbf F\cdot d\mathbf r=0$ around every closed curve.

In physics this is **conservation of energy**: work done by a conservative force equals the drop in potential energy.

!thm Test for conservative fields :: Let $\mathbf F=\langle P,Q\rangle$ have continuous partials on an **open, simply connected** region. Then $\mathbf F$ is conservative iff $P_y=Q_x$. In 3D: iff $\operatorname{curl}\mathbf F=\mathbf 0$.

!warn :: Simple connectivity matters. $\mathbf F=\dfrac{\langle -y,x\rangle}{x^2+y^2}$ satisfies $P_y=Q_x$ on the punctured plane, yet its circulation around the unit circle is $2\pi\neq0$. The hole at the origin breaks the theorem.

**Finding a potential:** integrate $P$ with respect to $x$ (adding an unknown $g(y)$), then differentiate with respect to $y$ and match $Q$ to find $g$.
@example
Show $\mathbf F=\langle 2xy+e^y,\ x^2+xe^y\rangle$ is conservative, find a potential, and evaluate $\int_C\mathbf F\cdot d\mathbf r$ from $(0,0)$ to $(1,2)$ along any path.
@solution
$P_y=2x+e^y=Q_x$ on all of $\mathbb R^2$ ✓.

$f=\int(2xy+e^y)\,dx=x^2y+xe^y+g(y)$. Then $f_y=x^2+xe^y+g'(y)=Q$ ⇒ $g'=0$.

$f=x^2y+xe^y$, so the integral is $f(1,2)-f(0,0)=2+e^2$.
@practice
? Is $\langle 3x^2y, x^3+2y\rangle$ conservative? If so find $f$.
= $P_y=3x^2=Q_x$. $f=x^3y+y^2$.
? Evaluate $\int_C\langle yz,xz,xy\rangle\cdot d\mathbf r$ from $(1,1,1)$ to $(2,3,4)$.
= Potential $f=xyz$: $24-1=23$.
? Show that $\langle -y,x\rangle$ is not conservative using a closed curve.
= Its circulation around the unit circle is $2\pi\ne0$.
? Compute the work done by $\mathbf F=\frac{-\mathbf x}{\|\mathbf x\|^3}$ moving from distance 1 to distance 2 from the origin.
= $\mathbf F=\nabla(1/\|\mathbf x\|)$. Work $=\tfrac12-1=-\tfrac12$.
@read
OpenStax Calculus Vol. 3 — §6.3 | https://openstax.org/details/books/calculus-volume-3

### greens | Green's theorem | 90
Green's theorem connects a line integral around a closed curve to a double integral over the region inside.

!thm Green's theorem :: Let $C$ be a positively oriented (counterclockwise), piecewise-smooth, simple closed curve bounding a region $D$, and let $P$, $Q$ have continuous partials on an open set containing $D$. Then
$$\oint_C P\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA.$$

Read the integrand $Q_x-P_y$ as **microscopic circulation** (scalar curl): Green's theorem says total circulation around the boundary is the sum of the little circulations inside — interior contributions cancel along shared edges.

!key Area formula :: Choosing $\langle P,Q\rangle$ with $Q_x-P_y=1$ gives
$$\text{Area}(D)=\oint_C x\,dy=-\oint_C y\,dx=\tfrac12\oint_C x\,dy-y\,dx.$$
This is how a **planimeter** measures area by tracing a boundary.

**Regions with holes:** orient each boundary so the region is on your left (outer counterclockwise, inner clockwise) and Green's theorem still holds. This explains the warning in the last lesson: every curve around the origin has the same circulation $2\pi$ for $\frac{\langle-y,x\rangle}{x^2+y^2}$.

**Flux form:** $\oint_C\mathbf F\cdot\mathbf n\,ds=\iint_D(P_x+Q_y)\,dA$ — outward flux equals total divergence.
@example
Evaluate $\oint_C (x^2-y)\,dx+(x+y^2)\,dy$ where $C$ is the circle $x^2+y^2=4$, counterclockwise.
@solution
$Q_x-P_y=1-(-1)=2$. By Green: $\iint_D2\,dA=2\cdot\pi(2)^2=8\pi$.

(Direct parametrization would work too but takes much longer.)
@practice
? Use Green's theorem to evaluate $\oint_C xy\,dx+x^2\,dy$ around the triangle $(0,0)\to(1,0)\to(1,1)\to(0,0)$.
= $Q_x-P_y=2x-x=x$. $\int_0^1\int_0^x x\,dy\,dx=\int_0^1x^2dx=\frac13$.
? Find the area of the ellipse $x=a\cos t$, $y=b\sin t$ using $\tfrac12\oint x\,dy-y\,dx$.
= $\tfrac12\int_0^{2\pi}(ab\cos^2t+ab\sin^2t)dt=\pi ab$.
? Evaluate $\oint_C (e^x\sin y)\,dx+(e^x\cos y)\,dy$ around any simple closed curve.
= $Q_x-P_y=e^x\cos y-e^x\cos y=0$. Answer $0$ (the field is conservative).
? Compute the outward flux of $\mathbf F=\langle x,y\rangle$ across the unit circle using the flux form.
= Divergence $=2$: $2\pi$.
@read
OpenStax Calculus Vol. 3 — §6.4 | https://openstax.org/details/books/calculus-volume-3

## Unit 6: Surfaces, Flux and the Big Theorems

### curl-div | Curl and divergence | 75
Write $\nabla=\left\langle\frac{\partial}{\partial x},\frac{\partial}{\partial y},\frac{\partial}{\partial z}\right\rangle$. For $\mathbf F=\langle P,Q,R\rangle$:

!def Divergence :: $\operatorname{div}\mathbf F=\nabla\cdot\mathbf F=P_x+Q_y+R_z$ — net outflow per unit volume at a point (a source if positive, a sink if negative).

!def Curl :: $\operatorname{curl}\mathbf F=\nabla\times\mathbf F=\langle R_y-Q_z,\ P_z-R_x,\ Q_x-P_y\rangle$ — the axis and twice the angular speed of local rotation.

!thm Two identities :: For smooth $f$ and $\mathbf F$: $\operatorname{curl}(\nabla f)=\mathbf 0$ and $\operatorname{div}(\operatorname{curl}\mathbf F)=0$. (Both follow from Clairaut's theorem.)

So gradient fields are irrotational, and curl fields are incompressible. On simply connected domains the converses hold: $\operatorname{curl}\mathbf F=\mathbf 0$ implies $\mathbf F=\nabla f$.

The **Laplacian** $\nabla^2 f=\operatorname{div}(\nabla f)=f_{xx}+f_{yy}+f_{zz}$ appears in heat, wave and potential equations.

!key Paddle-wheel picture :: Put a tiny paddle wheel in a fluid with velocity $\mathbf F$. It spins fastest when its axis aligns with $\operatorname{curl}\mathbf F$.
@example
Compute the divergence and curl of $\mathbf F=\langle xz,\ xyz,\ -y^2\rangle$.
@solution
$\operatorname{div}\mathbf F=z+xz+0=z(1+x)$.

$\operatorname{curl}\mathbf F=\langle R_y-Q_z,\ P_z-R_x,\ Q_x-P_y\rangle=\langle -2y-xy,\ x-0,\ yz-0\rangle=\langle -y(2+x),\ x,\ yz\rangle.$
@practice
? Compute $\operatorname{curl}\langle -y,x,0\rangle$.
= $\langle0,0,2\rangle$ — rotation about the $z$-axis.
? Is there a field $\mathbf G$ with $\operatorname{curl}\mathbf G=\langle x,y,z\rangle$?
= No: the divergence of a curl is 0, but $\operatorname{div}\langle x,y,z\rangle=3$.
? Show $\mathbf F=\langle y^2z^3, 2xyz^3, 3xy^2z^2\rangle$ is conservative and find a potential.
= Curl is $\mathbf 0$ (check each component). Potential $f=xy^2z^3$.
? Compute the Laplacian of $f=1/\sqrt{x^2+y^2+z^2}$ away from the origin.
= With $\rho=\sqrt{x^2+y^2+z^2}$: $f_{xx}=(3x^2-\rho^2)/\rho^5$, summing the three gives $(3\rho^2-3\rho^2)/\rho^5=0$. It is harmonic.
@read
OpenStax Calculus Vol. 3 — §6.5 | https://openstax.org/details/books/calculus-volume-3

### param-surfaces | Parametric surfaces and surface area | 75
A **parametric surface** is $\mathbf r(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$ for $(u,v)$ in a region $D$. Examples:
- Graph $z=g(x,y)$: $\mathbf r(x,y)=\langle x,y,g(x,y)\rangle$.
- Sphere of radius $a$: $\mathbf r(\phi,\theta)=\langle a\sin\phi\cos\theta,a\sin\phi\sin\theta,a\cos\phi\rangle$.
- Cylinder $x^2+y^2=a^2$: $\mathbf r(\theta,z)=\langle a\cos\theta,a\sin\theta,z\rangle$.

The partial derivatives $\mathbf r_u$, $\mathbf r_v$ are tangent to the surface; $\mathbf r_u\times\mathbf r_v$ is **normal** to it. The surface is **smooth** where this is nonzero.

!thm Surface area :: $A=\displaystyle\iint_D\|\mathbf r_u\times\mathbf r_v\|\,dA$. For a graph $z=g(x,y)$: $A=\displaystyle\iint_D\sqrt{1+g_x^2+g_y^2}\,dA$.

A small parameter rectangle $\Delta u\times\Delta v$ maps to an approximate parallelogram with sides $\mathbf r_u\Delta u$ and $\mathbf r_v\Delta v$, whose area is $\|\mathbf r_u\times\mathbf r_v\|\Delta u\Delta v$.
@example
Find the surface area of a sphere of radius $a$.
@solution
With $\mathbf r(\phi,\theta)$ as above, a computation gives $\|\mathbf r_\phi\times\mathbf r_\theta\|=a^2\sin\phi$.

$A=\int_0^{2\pi}\int_0^\pi a^2\sin\phi\,d\phi\,d\theta=a^2\cdot2\cdot2\pi=4\pi a^2.$
@practice
? Find the area of the part of $z=x^2+y^2$ below $z=1$.
= $\iint\sqrt{1+4r^2}\,r\,dr\,d\theta$ over $r\le1$: $2\pi\cdot\frac{1}{12}(5^{3/2}-1)=\frac{\pi}{6}(5\sqrt5-1)$.
? Parametrize the cone $z=\sqrt{x^2+y^2}$, $0\le z\le2$, and find its lateral area.
= $\mathbf r(r,\theta)=\langle r\cos\theta,r\sin\theta,r\rangle$, $\|\mathbf r_r\times\mathbf r_\theta\|=\sqrt2\,r$. Area $=\int_0^{2\pi}\int_0^2\sqrt2r\,dr\,d\theta=4\sqrt2\pi$.
? Find a normal vector to $\mathbf r(u,v)=\langle u,v,uv\rangle$ at $(1,2,2)$.
= $\mathbf r_u=\langle1,0,v\rangle$, $\mathbf r_v=\langle0,1,u\rangle$; at $u=1,v=2$ the cross product is $\langle -2,-1,1\rangle$.
? Find the area of the part of the plane $x+y+z=1$ in the first octant.
= $g=1-x-y$, $\sqrt{1+1+1}=\sqrt3$ times area of the triangle ($\frac12$): $\frac{\sqrt3}{2}$.
@read
OpenStax Calculus Vol. 3 — §6.6 (first half) | https://openstax.org/details/books/calculus-volume-3

### surface-integrals | Surface integrals and flux | 90
!def Scalar surface integral :: $\displaystyle\iint_S f\,dS=\iint_D f(\mathbf r(u,v))\,\|\mathbf r_u\times\mathbf r_v\|\,dA.$

For a vector field we need an **orientation**: a continuous choice of unit normal $\mathbf n$ on $S$. Closed surfaces are oriented outward by default. (Some surfaces, like the Möbius strip, can't be oriented.)

!def Flux :: $\displaystyle\iint_S\mathbf F\cdot d\mathbf S=\iint_S\mathbf F\cdot\mathbf n\,dS=\iint_D\mathbf F(\mathbf r(u,v))\cdot(\mathbf r_u\times\mathbf r_v)\,dA,$ provided $\mathbf r_u\times\mathbf r_v$ points in the chosen direction (otherwise flip the sign).

Flux measures the rate at which fluid with velocity $\mathbf F$ passes through $S$.

For an upward-oriented graph $z=g(x,y)$ and $\mathbf F=\langle P,Q,R\rangle$:
$$\iint_S\mathbf F\cdot d\mathbf S=\iint_D\left(-Pg_x-Qg_y+R\right)dA.$$
@example
Find the outward flux of $\mathbf F=\langle x,y,z\rangle$ through the sphere of radius $a$.
@solution
On the sphere, the outward unit normal is $\mathbf n=\mathbf x/a$, so $\mathbf F\cdot\mathbf n=\|\mathbf x\|^2/a=a$.

Flux $=\iint_S a\,dS=a\cdot4\pi a^2=4\pi a^3.$
@practice
? Evaluate $\iint_S z\,dS$ over the upper hemisphere of radius 1.
= With $dS=\sin\phi\,d\phi\,d\theta$ and $z=\cos\phi$: $2\pi\int_0^{\pi/2}\cos\phi\sin\phi\,d\phi=\pi$.
? Find the upward flux of $\mathbf F=\langle0,0,z\rangle$ through $z=1-x^2-y^2$, $z\ge0$.
= Integrand $R=1-r^2$: $\int_0^{2\pi}\int_0^1(1-r^2)r\,dr\,d\theta=\frac{\pi}{2}$.
? Find the flux of $\mathbf F=\langle0,0,1\rangle$ through the unit disk in the plane $z=0$, oriented upward. Interpret.
= $\pi$: the "area seen" by a uniform upward flow.
? Compute the flux of $\langle x,y,0\rangle$ outward through the cylinder $x^2+y^2=1$, $0\le z\le3$ (side only).
= On the side $\mathbf n=\langle x,y,0\rangle$, so $\mathbf F\cdot\mathbf n=1$. Flux $=$ lateral area $=6\pi$.
@read
OpenStax Calculus Vol. 3 — §6.6 | https://openstax.org/details/books/calculus-volume-3

### stokes | Stokes' theorem | 90
Stokes' theorem lifts Green's theorem from flat regions to curved surfaces in space.

!thm Stokes' theorem :: Let $S$ be an oriented, piecewise-smooth surface with boundary curve $C$ oriented positively (walking along $C$ with your head along $\mathbf n$, the surface is on your left). If $\mathbf F$ has continuous partials, then
$$\oint_C\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot d\mathbf S.$$

Consequences:
- **Any two surfaces with the same boundary** give the same curl flux. Replace a nasty surface with a flat disk.
- If $\nabla\times\mathbf F=\mathbf 0$ on a simply connected region, every circulation is 0 — so $\mathbf F$ is conservative (this proves the converse from earlier).
- $\mathbf n\cdot(\nabla\times\mathbf F)(P)$ is the circulation per unit area around a tiny loop at $P$ perpendicular to $\mathbf n$ — the precise meaning of curl.

In electromagnetism, Stokes' theorem turns Faraday's law $\nabla\times\mathbf E=-\partial_t\mathbf B$ into "the voltage around a loop equals minus the rate of change of magnetic flux through it."
@example
Use Stokes' theorem to compute $\oint_C\mathbf F\cdot d\mathbf r$ for $\mathbf F=\langle -y^2, x, z^2\rangle$, where $C$ is the intersection of $y+z=2$ with the cylinder $x^2+y^2=1$, oriented counterclockwise seen from above.
@solution
$\nabla\times\mathbf F=\langle 0,0,1+2y\rangle$.

Take $S$ = the part of the plane $z=2-y$ inside the cylinder, upward. For $g=2-y$: $\iint_D(-Pg_x-Qg_y+R)\,dA$ with curl components: $\iint_D(1+2y)\,dA$ over the unit disk.

$=\int_0^{2\pi}\int_0^1(1+2r\sin\theta)r\,dr\,d\theta=\pi+0=\pi.$
@practice
? Verify Stokes for $\mathbf F=\langle -y,x,0\rangle$ on the upper unit hemisphere.
= Line integral around the unit circle: $2\pi$. Curl $=\langle0,0,2\rangle$; by surface independence use the unit disk: $2\cdot\pi=2\pi$ ✓.
? Evaluate $\iint_S(\nabla\times\mathbf F)\cdot d\mathbf S$ where $\mathbf F=\langle xz, yz, xy\rangle$ and $S$ is the part of the sphere $x^2+y^2+z^2=4$ inside $x^2+y^2=1$, above the $xy$-plane, oriented outward.
= Boundary: circle $x^2+y^2=1$ at $z=\sqrt3$. On it $\mathbf r=\langle\cos t,\sin t,\sqrt3\rangle$, $\mathbf F\cdot\mathbf r'=-\sqrt3\cos t\sin t+\sqrt3\sin t\cos t=0$. Answer $0$.
? Why must $\iint_S(\nabla\times\mathbf F)\cdot d\mathbf S=0$ for every closed surface $S$?
= A closed surface has no boundary, so the line integral is empty. (Or: divergence theorem with $\nabla\cdot(\nabla\times\mathbf F)=0$.)
? Compute $\oint_C z\,dx+x\,dy+y\,dz$ where $C$ is the triangle $(1,0,0)\to(0,1,0)\to(0,0,1)\to(1,0,0)$.
= Curl $=\langle1,1,1\rangle$. Surface: plane $x+y+z=1$ with normal $\langle1,1,1\rangle$ (upward, matching orientation). $\iint\langle1,1,1\rangle\cdot\langle1,1,1\rangle\,dA$ over the projected triangle of area $\frac12$: $3\cdot\frac12=\frac32$.
@read
OpenStax Calculus Vol. 3 — §6.7 | https://openstax.org/details/books/calculus-volume-3

### divergence-thm | The divergence theorem | 90
!thm Divergence (Gauss's) theorem :: Let $E$ be a solid region whose boundary surface $S$ is closed, piecewise smooth and oriented outward. If $\mathbf F$ has continuous partials on an open set containing $E$, then
$$\oiint_S\mathbf F\cdot d\mathbf S=\iiint_E\nabla\cdot\mathbf F\,dV.$$

Total outward flux equals the total "source strength" inside. Like Green and Stokes, it relates an integral of a derivative over a region to an integral over its boundary.

Typical uses:
- Compute flux through a closed surface by a (often easy) triple integral.
- Compute flux through an **open** surface by closing it with a simple cap and subtracting the cap's flux.
- **Gauss's law:** for the inverse-square field $\mathbf F=\mathbf x/\|\mathbf x\|^3$, $\nabla\cdot\mathbf F=0$ away from the origin, and the flux through *any* closed surface enclosing the origin is $4\pi$.
- **Continuity equation:** conservation of mass in a fluid with density $\rho$ and velocity $\mathbf v$ is $\partial_t\rho+\nabla\cdot(\rho\mathbf v)=0$.

!warn :: The theorem needs $\mathbf F$ smooth *throughout* $E$. If $E$ contains a singularity (like the origin for inverse-square fields), cut out a small ball and handle it separately.
@example
Find the outward flux of $\mathbf F=\langle x^3, y^3, z^3\rangle$ through the sphere $x^2+y^2+z^2=1$.
@solution
$\nabla\cdot\mathbf F=3(x^2+y^2+z^2)=3\rho^2$.

$\iiint_E3\rho^2\,dV=\int_0^{2\pi}\int_0^\pi\int_0^13\rho^4\sin\phi\,d\rho\,d\phi\,d\theta=2\pi\cdot2\cdot\frac35=\frac{12\pi}{5}.$
@practice
? Find the outward flux of $\langle x,y,z\rangle$ through the boundary of the unit cube $[0,1]^3$.
= Divergence 3, volume 1: flux $3$.
? Use the divergence theorem to compute the flux of $\mathbf F=\langle xy, y^2+e^{xz^2},\sin(xy)\rangle$ out of the region bounded by $z=1-x^2$, $z=0$, $y=0$, $y+z=2$.
= $\nabla\cdot\mathbf F=y+2y=3y$. $\int_{-1}^1\int_0^{1-x^2}\int_0^{2-z}3y\,dy\,dz\,dx=\int_{-1}^1\int_0^{1-x^2}\tfrac32(2-z)^2dz\,dx=\frac{184}{35}$.
? Find the flux of $\langle0,0,z\rangle$ upward through the upper unit hemisphere by closing it with the unit disk.
= Divergence $1$, so total outward flux $=\frac{2\pi}{3}$. On the disk $z=0$ so its flux is 0. Hemisphere flux $=\frac{2\pi}{3}$.
? Show that the volume of $E$ equals $\frac13\oiint_S\langle x,y,z\rangle\cdot d\mathbf S$.
= $\nabla\cdot\langle x,y,z\rangle=3$, so the flux is $3\,\text{Vol}(E)$.
@read
OpenStax Calculus Vol. 3 — §6.8 | https://openstax.org/details/books/calculus-volume-3

## Unit 7: Analysis in Several Variables

### derivative-matrix | The derivative as a linear map | 75
Now we unify every derivative you've seen. A map $\mathbf f:\mathbb R^n\to\mathbb R^m$ is **differentiable** at $\mathbf a$ if there is a linear map $L:\mathbb R^n\to\mathbb R^m$ such that
$$\lim_{\mathbf h\to\mathbf 0}\frac{\|\mathbf f(\mathbf a+\mathbf h)-\mathbf f(\mathbf a)-L\mathbf h\|}{\|\mathbf h\|}=0.$$
That $L$ is **the derivative** $D\mathbf f(\mathbf a)$: the best linear approximation to $\mathbf f$ near $\mathbf a$.

!thm The Jacobian matrix :: If $\mathbf f$ is differentiable, $D\mathbf f(\mathbf a)$ is represented by the $m\times n$ matrix of partial derivatives $\left[\dfrac{\partial f_i}{\partial x_j}(\mathbf a)\right]$.

Special cases:
- $n=m=1$: the ordinary derivative $f'(a)$.
- $f:\mathbb R^n\to\mathbb R$: the $1\times n$ row $\nabla f^{T}$.
- $\mathbf r:\mathbb R\to\mathbb R^3$: the column $\mathbf r'(t)$.

!thm Chain rule :: $D(\mathbf g\circ\mathbf f)(\mathbf a)=D\mathbf g(\mathbf f(\mathbf a))\,D\mathbf f(\mathbf a)$ — a matrix product.

Every tree-diagram chain rule from Semester 1 is one entry of this matrix product. The Jacobian determinant from change of variables is $\det D\mathbf f$, the factor by which the linear approximation scales volume.
@example
Let $\mathbf f(x,y)=(x^2y,\ x+y)$ and $g(u,v)=uv$. Compute $D(g\circ\mathbf f)(1,2)$ with the chain rule.
@solution
$\mathbf f(1,2)=(2,3)$. $D\mathbf f=\begin{pmatrix}2xy&x^2\\1&1\end{pmatrix}=\begin{pmatrix}4&1\\1&1\end{pmatrix}$ at $(1,2)$.

$Dg=\begin{pmatrix}v&u\end{pmatrix}=\begin{pmatrix}3&2\end{pmatrix}$ at $(2,3)$.

$D(g\circ\mathbf f)=\begin{pmatrix}3&2\end{pmatrix}\begin{pmatrix}4&1\\1&1\end{pmatrix}=\begin{pmatrix}14&5\end{pmatrix}.$

Check directly: $g\circ\mathbf f=x^3y+x^2y^2$, with gradient $(3x^2y+2xy^2,\ x^3+2x^2y)=(14,5)$ at $(1,2)$ ✓.
@practice
? Find the Jacobian matrix of $\mathbf f(r,\theta)=(r\cos\theta,r\sin\theta)$ and its determinant.
= $\begin{pmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{pmatrix}$, determinant $r$.
? Find the best affine approximation of $\mathbf f(x,y)=(e^x\cos y, e^x\sin y)$ near $(0,0)$.
= $\mathbf f(0,0)=(1,0)$, $D\mathbf f=\begin{pmatrix}1&0\\0&1\end{pmatrix}$: $\mathbf f\approx(1+x,\ y)$.
? Show that a linear map $\mathbf f(\mathbf x)=A\mathbf x$ has derivative $A$ everywhere.
= $\mathbf f(\mathbf a+\mathbf h)-\mathbf f(\mathbf a)-A\mathbf h=\mathbf 0$ exactly.
? Why does differentiability imply continuity?
= $\|\mathbf f(\mathbf a+\mathbf h)-\mathbf f(\mathbf a)\|\le\|\mathbf f(\mathbf a+\mathbf h)-\mathbf f(\mathbf a)-L\mathbf h\|+\|L\mathbf h\|$; both terms go to 0 as $\mathbf h\to0$ (the first is $o(\|\mathbf h\|)$, the second is at most $\|L\|\|\mathbf h\|$).
@read
MIT 18.02SC — Part B (functions of two variables) | https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/

### inverse-implicit | The inverse and implicit function theorems | 90
When can we solve equations? Locally, the answer is: when the linear approximation can be solved.

!thm Inverse function theorem :: Let $\mathbf f:\mathbb R^n\to\mathbb R^n$ be continuously differentiable near $\mathbf a$ with $\det D\mathbf f(\mathbf a)\neq0$. Then $\mathbf f$ has a continuously differentiable inverse on a neighborhood of $\mathbf f(\mathbf a)$, and $D(\mathbf f^{-1})(\mathbf f(\mathbf a))=[D\mathbf f(\mathbf a)]^{-1}$.

This is why polar coordinates can be inverted locally wherever $r\neq0$ (the Jacobian determinant is $r$) — but not globally, since $\theta$ and $\theta+2\pi$ give the same point.

!thm Implicit function theorem :: Let $F:\mathbb R^{n+m}\to\mathbb R^m$ be continuously differentiable, $F(\mathbf a,\mathbf b)=\mathbf 0$, and suppose the $m\times m$ matrix $D_{\mathbf y}F(\mathbf a,\mathbf b)$ of partials in the last $m$ variables is invertible. Then near $(\mathbf a,\mathbf b)$ the equation $F(\mathbf x,\mathbf y)=\mathbf 0$ defines $\mathbf y=g(\mathbf x)$ smoothly, with $Dg=-[D_{\mathbf y}F]^{-1}D_{\mathbf x}F$.

The one-variable case $F(x,y)=0$ is the familiar $y'=-F_x/F_y$, now with a guarantee that the function $y(x)$ exists. The theorem also explains why level sets $\{F=c\}$ with $\nabla F\neq\mathbf 0$ are smooth surfaces, and why Lagrange multipliers work.
@example
Near which points can $x^2+y^2+z^2=1$ be solved for $z$ as a smooth function of $(x,y)$?
@solution
$F=x^2+y^2+z^2-1$, $F_z=2z$. The theorem applies wherever $z\neq0$: near any point off the equator, $z=\pm\sqrt{1-x^2-y^2}$ locally.

On the equator $z=0$ it fails — indeed near those points each $(x,y)$ inside the circle has two $z$-values, so no single function works.
@practice
? Is $\mathbf f(x,y)=(x+y^2, y+x^2)$ locally invertible near $(0,0)$? Find $D(\mathbf f^{-1})$ at $(0,0)$.
= $D\mathbf f(0,0)=I$, determinant 1: yes, and $D(\mathbf f^{-1})(0,0)=I$.
? Where does $\mathbf f(x,y)=(x^2-y^2,2xy)$ fail to be locally invertible?
= $\det=4(x^2+y^2)$, zero only at the origin. (Near the origin the map is 2-to-1: it's $z\mapsto z^2$ in complex notation.)
? Can $xy+\sin z=0$ be solved for $z$ near $(0,0,0)$? Find $z_x$ there.
= $F_z=\cos z=1\ne0$: yes. $z_x=-F_x/F_z=-y/\cos z=0$ at the origin.
? Explain why the system $x+y+z=0$, $x-y+2z=0$ defines $y$ and $z$ as functions of $x$.
= The matrix of partials in $(y,z)$ is $\begin{pmatrix}1&1\\-1&2\end{pmatrix}$ with determinant $3\ne0$. (Here it's linear, so it holds globally: $z=-\tfrac23x$, $y=-\tfrac13x$.)
@read
OpenStax Calculus Vol. 3 — §4.5 (implicit differentiation) and MIT 18.02SC | https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/

### taylor-mv | Taylor's theorem in several variables and the Hessian | 75
For $f:\mathbb R^n\to\mathbb R$ with continuous second partials, near $\mathbf a$:
$$f(\mathbf a+\mathbf h)=f(\mathbf a)+\nabla f(\mathbf a)\cdot\mathbf h+\tfrac12\,\mathbf h^{T}H(\mathbf a)\,\mathbf h+o(\|\mathbf h\|^2),$$
where the **Hessian** $H=\left[\dfrac{\partial^2f}{\partial x_i\partial x_j}\right]$ is symmetric (by Clairaut).

At a critical point, $\nabla f(\mathbf a)=\mathbf 0$, so the behavior is governed by the **quadratic form** $Q(\mathbf h)=\mathbf h^{T}H\mathbf h$.

!thm Second-derivative test in n variables :: At a critical point $\mathbf a$:
- $H$ **positive definite** (all eigenvalues $>0$) ⇒ strict local minimum;
- $H$ **negative definite** (all eigenvalues $<0$) ⇒ strict local maximum;
- $H$ has eigenvalues of both signs ⇒ saddle point;
- otherwise (a zero eigenvalue, the rest of one sign) the test is inconclusive.

For $n=2$, eigenvalues $\lambda_1,\lambda_2$ satisfy $\lambda_1\lambda_2=\det H=D$ and $\lambda_1+\lambda_2=f_{xx}+f_{yy}$. So $D>0$ means same signs, and $f_{xx}$ tells you which sign — exactly the Semester 1 test.

!key Optimization connection :: Newton's method for optimization uses this expansion: step $\mathbf h=-H^{-1}\nabla f$ jumps to the minimum of the quadratic model.
@example
Find the second-order Taylor polynomial of $f(x,y)=e^x\cos y$ at $(0,0)$.
@solution
$f=1$; $f_x=e^x\cos y=1$, $f_y=-e^x\sin y=0$; $f_{xx}=1$, $f_{xy}=0$, $f_{yy}=-1$.

$T_2=1+x+\tfrac12(x^2-y^2).$
@practice
? Classify the critical point at the origin of $f=x^2+y^2+z^2+xy+yz$.
= $H=\begin{pmatrix}2&1&0\\1&2&1\\0&1&2\end{pmatrix}$, eigenvalues $2,\ 2\pm\sqrt2$ — all positive: local minimum.
? Find the quadratic approximation of $\ln(1+x+2y)$ near $(0,0)$.
= $x+2y-\tfrac12(x+2y)^2$.
? Show $f(x,y)=x^4+y^4$ has a minimum at the origin although the Hessian test is inconclusive.
= $H(0,0)=0$, so the test says nothing; but $f\ge0=f(0,0)$ everywhere.
? A function has Hessian $\begin{pmatrix}1&3\\3&1\end{pmatrix}$ at a critical point. Classify it.
= Eigenvalues $4$ and $-2$: saddle.
@read
Active Calculus Multivariable — §10.7 (optimization) | https://activecalculus.org/multi/

### forms | Differential forms and the generalized Stokes theorem | 90
Green's, Stokes' and the divergence theorem are three faces of one theorem. Differential forms make this visible.

- A **0-form** is a function $f$.
- A **1-form** is $P\,dx+Q\,dy+R\,dz$ — something you integrate along curves.
- A **2-form** is $A\,dy\wedge dz+B\,dz\wedge dx+C\,dx\wedge dy$ — integrated over surfaces.
- A **3-form** is $f\,dx\wedge dy\wedge dz$ — integrated over solids.

The wedge product is anticommutative: $dx\wedge dy=-dy\wedge dx$, so $dx\wedge dx=0$.

!def Exterior derivative :: $d$ takes $k$-forms to $(k+1)$-forms: $df=f_x\,dx+f_y\,dy+f_z\,dz$, and $d(f\,dx_I)=df\wedge dx_I$.

Remarkably, $d$ reproduces the classical operators:
- $d$ of a 0-form is the **gradient**;
- $d$ of a 1-form is the **curl** (as a 2-form);
- $d$ of a 2-form is the **divergence** (as a 3-form);
- $d(d\omega)=0$ always — this single fact contains both $\operatorname{curl}\nabla f=\mathbf 0$ and $\operatorname{div}\operatorname{curl}\mathbf F=0$.

!thm Generalized Stokes theorem :: For an oriented $k$-dimensional manifold $M$ with boundary $\partial M$ and a $(k-1)$-form $\omega$: $\displaystyle\int_M d\omega=\int_{\partial M}\omega.$

With $k=1$ it's the fundamental theorem for line integrals; $k=2$ in the plane is Green; $k=2$ in space is Stokes; $k=3$ is the divergence theorem.
@example
Compute $d\omega$ for $\omega=P\,dx+Q\,dy$ in the plane and recover Green's theorem.
@solution
$d\omega=dP\wedge dx+dQ\wedge dy=(P_x\,dx+P_y\,dy)\wedge dx+(Q_x\,dx+Q_y\,dy)\wedge dy$.

Using $dx\wedge dx=dy\wedge dy=0$ and $dy\wedge dx=-dx\wedge dy$: $d\omega=(Q_x-P_y)\,dx\wedge dy$.

Generalized Stokes: $\oint_{\partial D}P\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dx\,dy$ — Green's theorem.
@practice
? Compute $d(x^2y\,dz)$.
= $d(x^2y)\wedge dz=2xy\,dx\wedge dz+x^2\,dy\wedge dz$.
? Compute $(dx+dy)\wedge(dx-dy)$.
= $-dx\wedge dy+dy\wedge dx=-2\,dx\wedge dy$.
? Verify $d(df)=0$ for $f=xy$ in the plane.
= $df=y\,dx+x\,dy$; $d(df)=dy\wedge dx+dx\wedge dy=0$.
? Which classical theorem is $\int_M d\omega=\int_{\partial M}\omega$ with $M$ a solid in $\mathbb R^3$ and $\omega$ a 2-form?
= The divergence theorem.
@read
OpenStax Calculus Vol. 3 — §6.7–6.8 (Stokes and divergence theorems, the classical cases) | https://openstax.org/details/books/calculus-volume-3

### physics-apps | Applications: fields, fluids and Maxwell's equations | 90
Vector calculus was invented to describe physics. Here the theorems become laws of nature.

#### Maxwell's equations (differential form)
$$\nabla\cdot\mathbf E=\frac{\rho}{\varepsilon_0},\quad\nabla\cdot\mathbf B=0,\quad\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t},\quad\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}.$$
Apply the divergence theorem to the first and you get Gauss's law (flux of $\mathbf E$ through a closed surface = enclosed charge / $\varepsilon_0$). Apply Stokes' theorem to the third and you get Faraday's law of induction.

!key Light from calculus :: In empty space ($\rho=0$, $\mathbf J=\mathbf 0$), take the curl of Faraday's law and use $\nabla\times(\nabla\times\mathbf E)=\nabla(\nabla\cdot\mathbf E)-\nabla^2\mathbf E$. You get the wave equation $\nabla^2\mathbf E=\mu_0\varepsilon_0\,\partial_t^2\mathbf E$ with speed $1/\sqrt{\mu_0\varepsilon_0}$ — the speed of light.

#### Fluids
For a fluid with velocity $\mathbf v$: incompressible means $\nabla\cdot\mathbf v=0$; irrotational means $\nabla\times\mathbf v=\mathbf 0$. Both together on a simply connected region give $\mathbf v=\nabla\phi$ with $\nabla^2\phi=0$ — **potential flow**, governed by Laplace's equation.

#### Heat
Fourier's law says heat flux is $-k\nabla T$. Conservation of energy via the divergence theorem gives the heat equation $\partial_tT=\alpha\nabla^2T$. Steady states are again harmonic functions.

You will meet these equations again in Partial Differential Equations.
@example
Use Gauss's law to find the electric field of a point charge $q$ at the origin, assuming it is radial and depends only on distance.
@solution
Suppose $\mathbf E=E(r)\,\hat{\mathbf r}$. Take $S$ the sphere of radius $r$: flux $=E(r)\cdot4\pi r^2$.

Gauss's law: $E(r)\,4\pi r^2=q/\varepsilon_0$, so $E(r)=\dfrac{q}{4\pi\varepsilon_0r^2}$ — Coulomb's law.
@practice
? Show that $\phi=x^2-y^2$ gives an incompressible, irrotational planar flow.
= $\mathbf v=\nabla\phi=\langle2x,-2y\rangle$: divergence $2-2=0$, and gradients are irrotational.
? Using $\nabla\cdot\mathbf B=0$, show the flux of $\mathbf B$ through any closed surface is zero. What does this say physically?
= Divergence theorem. There are no magnetic monopoles: field lines don't start or end.
? Find the steady temperature $T(r)$ between concentric spheres $r=1$ ($T=100$) and $r=2$ ($T=0$), assuming radial symmetry.
= Radial Laplace: $(r^2T')'=0\Rightarrow T=A+B/r$. Conditions: $A+B=100$, $A+B/2=0$ ⇒ $B=200$, $A=-100$. $T=200/r-100$.
? Derive the continuity equation from conservation of mass.
= Rate of change of mass in $E$ = minus outward mass flux: $\iiint_E\partial_t\rho\,dV=-\oiint_S\rho\mathbf v\cdot d\mathbf S=-\iiint_E\nabla\cdot(\rho\mathbf v)\,dV$. Since $E$ is arbitrary, $\partial_t\rho+\nabla\cdot(\rho\mathbf v)=0$.
@read
MIT 18.02SC — Part C and Part D (line and surface integrals, applications) | https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/
`
});
