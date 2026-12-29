import type { GalaxyContent } from '../data/types'

const r = String.raw

export default {
  multivariable: {
    hook: r`The pressure in a tyre depends on its volume, its temperature and how much air is in it, and partial derivatives let you ask about one of those at a time.`,
    summary: r`A function of several variables is a landscape instead of a curve. A partial derivative is the slope you feel when you step along one axis and hold the other variables still, and the gradient bundles those slopes into a vector pointing straight uphill. Integrals over areas and volumes work as they did in one dimension, except that in curved coordinates each small patch has a size that depends on where it is.`,
    concepts: [
      { title: 'Partial derivatives', body: r`Vary one input, freeze the rest. For an ideal gas $P = nRT/V$, so $\partial P/\partial T = nR/V$ at fixed volume. In thermodynamics you must say what is held fixed, because a different choice gives a different answer.` },
      { title: 'The gradient', body: r`On a hiking map $\nabla h$ points in the steepest uphill direction, crosses the contour lines at right angles, and has a length equal to the slope in that direction.` },
      { title: 'Total differential', body: r`Small changes add. A cylinder has $V = \pi r^2 h$, so $dV/V = 2\,dr/r + dh/h$: a 1% increase in radius matters twice as much as a 1% increase in height.` },
      { title: 'Volume elements', body: r`A box with sides $dr$, $d\theta$, $d\phi$ is not a cube. In spherical coordinates its edges are $dr$, $r\,d\theta$ and $r\sin\theta\,d\phi$, which is where the factor $r^2\sin\theta$ comes from.` },
      { title: 'Lagrange multipliers', body: r`To find the highest point on a trail, not on the whole mountain, look for where the trail runs parallel to a contour line. There the gradient of height and the gradient of the constraint point along the same line.` },
    ],
    equations: [
      { tex: r`df = \frac{\partial f}{\partial x}dx + \frac{\partial f}{\partial y}dy + \frac{\partial f}{\partial z}dz = \nabla f\cdot d\mathbf r`, label: 'A small step changes f by the sum of the changes along each axis', vars: r`$f$ any smooth function of position; $d\mathbf r = (dx, dy, dz)$ a small displacement (m); $\nabla f$ the gradient (units of $f$ per metre)` },
      { tex: r`d\tau = r^2\sin\theta\,dr\,d\theta\,d\phi`, label: 'The size of a small volume in spherical coordinates', vars: r`$d\tau$ volume element (m³); $r$ distance from the origin (m); $\theta$ angle from the $z$ axis, 0 to $\pi$; $\phi$ angle around the $z$ axis, 0 to $2\pi$` },
      { tex: r`\nabla f = \lambda\,\nabla g \quad\text{on}\quad g(x,y,z) = \text{const}`, label: 'Where f is stationary subject to a constraint', vars: r`$f$ the function to make largest or smallest; $g$ the constraint function; $\lambda$ the Lagrange multiplier, an unknown number you solve for` },
    ],
    misconception: r`It is tempting to swap $dx\,dy$ for $dr\,d\theta$ when moving to polar coordinates. But $dr\,d\theta$ is not even an area. The patch between two nearby angles gets wider as you move outward, so the correct element is $r\,dr\,d\theta$, and leaving out the $r$ gives the centre far too much weight.`,
    quiz: [
      {
        q: r`For $f = x^2 y$ you stand at $(1, 2)$ and step by $dx = +0.1$, $dy = -0.1$. To first order, how much does $f$ change?`,
        choices: [r`$0$, because the two steps cancel`, r`$+0.4$`, r`$+0.3$`, r`$+0.5$`],
        answer: 2,
        why: r`The slopes are $\partial f/\partial x = 2xy = 4$ and $\partial f/\partial y = x^2 = 1$. So $df = 4(0.1) + 1(-0.1) = 0.3$. Equal and opposite steps cancel only if the two slopes are equal.`,
      },
      {
        q: r`A hillside rises 0.10 m for every metre you walk due north, and is level from east to west. How steep is the path if you walk northeast?`,
        choices: [r`About 0.07 m per metre`, r`0.10 m per metre`, r`0.05 m per metre`, r`About 0.14 m per metre`],
        answer: 0,
        why: r`The slope along a direction is the gradient dotted with a unit vector: $0.10\cos 45^\circ \approx 0.07$. No direction can be steeper than the gradient itself, which rules out 0.14.`,
      },
      {
        q: r`Points are scattered evenly through a solid ball. What fraction lie in the outer half of the radius, between $R/2$ and $R$?`,
        choices: [r`1/2`, r`3/4`, r`1/8`, r`7/8`],
        answer: 3,
        why: r`Volume grows as $r^3$, so the inner ball of radius $R/2$ holds only $1/8$ of the points. The $r^2$ in the volume element favours the outer shells. The answer $3/4$ would be right for a flat disc.`,
      },
    ],
    leadsTo: r`Vector calculus puts these derivatives to work on fields. Thermal physics relies on "held fixed" derivatives throughout, and Lagrange multipliers return in classical and statistical mechanics.`,
  },

  'vector-calculus': {
    hook: r`Flowing water, gravity and Maxwell's equations are all described by asking two things at each point: is the field spreading out here, and is it swirling?`,
    summary: r`Divergence measures how much a vector field spreads out from a point, and curl measures how much it circulates around it. Two theorems tie these local quantities to things you can measure from outside: the total divergence in a volume equals the flux through its surface, and the total curl through a surface equals the circulation around its edge. They are the fundamental theorem of calculus in more dimensions.`,
    concepts: [
      { title: 'Divergence', body: r`Imagine a tiny box in the flow. If more leaves than enters, the divergence is positive and there is a source inside. The field $\mathbf F = x\hat{\mathbf x} + y\hat{\mathbf y} + z\hat{\mathbf z}$ has divergence 3 everywhere.` },
      { title: 'Curl', body: r`Drop a tiny paddle wheel into the flow. If it spins, the curl is nonzero, and it points along the axis of spin by the right-hand rule.` },
      { title: 'Divergence theorem', body: r`Add the outflow of all the little boxes filling a volume and the shared walls cancel. Only the outer surface survives. This is what turns the integral form of Gauss's law into a statement at a point.` },
      { title: "Stokes' theorem", body: r`Tile a surface with small loops and the shared edges cancel, leaving the circulation around the rim. Any surface with the same rim gives the same answer.` },
      { title: 'Two zeros to remember', body: r`The curl of a gradient is zero, and the divergence of a curl is zero. That is why a field without curl can be written as the gradient of a potential, and why $\mathbf B$, which has no divergence, can be written as the curl of another field.` },
      { title: 'The Laplacian', body: r`The divergence of a gradient, $\nabla^2 f$, compares the value at a point with the average of its surroundings. Positive means the point sits below its neighbours' average, as at the bottom of a bowl.` },
    ],
    equations: [
      { tex: r`\int_V \nabla\cdot\mathbf F\,d\tau = \oint_S \mathbf F\cdot d\mathbf a`, label: 'Total outflow through a closed surface equals the total source strength inside', vars: r`$\mathbf F$ a vector field; $V$ a volume with closed surface $S$; $d\tau$ volume element (m³); $d\mathbf a$ area element pointing outward (m²)` },
      { tex: r`\int_S (\nabla\times\mathbf F)\cdot d\mathbf a = \oint_C \mathbf F\cdot d\mathbf l`, label: 'Circulation around a loop equals the total curl passing through it', vars: r`$S$ any surface with edge $C$; $d\mathbf l$ a step along the edge (m); the directions of $C$ and $d\mathbf a$ follow the right-hand rule` },
      { tex: r`\nabla\times(\nabla f) = 0,\qquad \nabla\cdot(\nabla\times\mathbf A) = 0`, label: 'Gradients never swirl, and curls never spread', vars: r`$f$ any smooth scalar field; $\mathbf A$ any smooth vector field` },
    ],
    misconception: r`Field lines that bend in circles look as if they must have curl. The magnetic field around a long straight wire circles it with strength proportional to $1/s$, where $s$ is the distance from the wire, yet its curl is zero everywhere outside the wire. A small paddle wheel is carried around without spinning, because the stronger flow on its inner side exactly offsets the turning of the lines. Straight flow, by contrast, can have curl if its speed changes from side to side.`,
    quiz: [
      {
        q: r`A river flows straight downstream everywhere, fastest in the middle and slowest at the banks. What is true of the curl of the velocity?`,
        choices: [r`It is zero everywhere, because the flow lines are straight`, r`It is nonzero on both sides of the middle, with opposite signs`, r`It is nonzero only at the exact middle`, r`It is the same nonzero value across the river`],
        answer: 1,
        why: r`A paddle wheel off centre has faster water on one side and turns. On the other half of the river it turns the opposite way. In the exact middle the flow is symmetric and the curl vanishes.`,
      },
      {
        q: r`A field is $\mathbf F = 2x\,\hat{\mathbf x} - y\,\hat{\mathbf y} + 4z\,\hat{\mathbf z}$. What is its total outward flux through a cube of side 2 placed anywhere?`,
        choices: [r`56`, r`It depends on where the cube is`, r`20`, r`40`],
        answer: 3,
        why: r`The divergence is $2 - 1 + 4 = 5$ at every point, and the volume is $8$, so the flux is $40$. Position does not matter because the divergence is uniform. Getting 56 means the minus sign was dropped.`,
      },
      {
        q: r`A smooth vector field has zero curl at every point in space. What must be true of it?`,
        choices: [r`It is the gradient of some scalar field`, r`Its divergence is zero as well`, r`Its flux through any closed surface is zero`, r`It has the same value everywhere`],
        answer: 0,
        why: r`Zero curl makes line integrals independent of path, so you can define a potential whose gradient is the field. A static electric field is an example, and it certainly has divergence where there is charge.`,
      },
    ],
    leadsTo: r`Everything in electrodynamics is written this way, starting with electrostatics. The curl test for conservative forces appears in classical mechanics, and the Laplacian drives partial differential equations.`,
  },

  'complex-numbers': {
    hook: r`Multiplying by $i$ is a quarter turn, and that one fact turns the trigonometry of AC circuits, light waves and quantum amplitudes into ordinary algebra.`,
    summary: r`A complex number $z = x + iy$ is a point in a plane, or equally an arrow with a length and an angle. Adding complex numbers adds arrows tip to tail; multiplying them multiplies the lengths and adds the angles. Euler's formula writes a pure rotation as $e^{i\theta}$, so anything that oscillates can be treated as the shadow of something turning steadily in a circle.`,
    concepts: [
      { title: 'The complex plane', body: r`Real part across, imaginary part up. The number $1 + i$ has length $\sqrt 2$ and angle $45^\circ$, so it is $\sqrt 2\,e^{i\pi/4}$.` },
      { title: "Euler's formula", body: r`Put $i\theta$ into the Taylor series for $e^x$ and the terms sort themselves into the series for $\cos\theta$ and $i\sin\theta$. The double-angle formulas then follow from squaring $e^{i\theta}$.` },
      { title: 'Phasors', body: r`Write $A\cos(\omega t + \phi)$ as the real part of $Ae^{i\phi}e^{i\omega t}$. Differentiating becomes multiplying by $i\omega$, and adding oscillations of the same frequency becomes adding arrows.` },
      { title: 'Conjugate and modulus', body: r`Flip the sign of $i$ to get $z^*$. The product $z^*z$ is always real and never negative, which is why quantum probabilities are built from it.` },
      { title: 'Roots form a ring', body: r`Every nonzero number has $n$ different $n$th roots, evenly spaced around a circle. The cube roots of 1 sit at $0^\circ$, $120^\circ$ and $240^\circ$.` },
      { title: 'Contour integrals', body: r`For a function that is smooth in the complex sense, the integral around a closed loop is zero except for contributions from the poles inside it. Many hard real integrals become a matter of finding poles.` },
    ],
    equations: [
      { tex: r`e^{i\theta} = \cos\theta + i\sin\theta`, label: 'A complex exponential is a rotation by an angle', vars: r`$\theta$ angle (rad); $i^2 = -1$` },
      { tex: r`|z|^2 = z^*z = x^2 + y^2`, label: 'The squared length of a complex number', vars: r`$z = x + iy$; $z^* = x - iy$ its conjugate; $x$, $y$ real` },
      { tex: r`A\cos(\omega t + \phi) = \operatorname{Re}\!\left[A e^{i\phi}\,e^{i\omega t}\right]`, label: 'An oscillation is the shadow of steady rotation', vars: r`$A$ amplitude; $\omega$ angular frequency (rad/s); $\phi$ phase (rad); $t$ time (s)` },
      { tex: r`\oint f(z)\,dz = 2\pi i\sum_k \operatorname{Res}(f, z_k)`, label: 'A loop integral only feels the poles it encloses', vars: r`$f$ analytic inside and on the loop except at isolated points $z_k$; $\operatorname{Res}$ the residue, the coefficient of $1/(z - z_k)$; the loop runs anticlockwise` },
    ],
    misconception: r`People often find the size of a complex number by squaring it. But $z^2$ still has a direction: $(1+i)^2 = 2i$, while the squared length of $1 + i$ is $2$. To strip out the phase you have to multiply by the conjugate, not by the number itself.`,
    quiz: [
      {
        q: r`What does multiplying $z = 3 + 2i$ by $i$ give, and what has happened to the arrow?`,
        choices: [r`$2 + 3i$: reflected across the $45^\circ$ line`, r`$-3 - 2i$: turned by $180^\circ$`, r`$-2 + 3i$: turned by $90^\circ$ anticlockwise`, r`$3 + 3i$: stretched upward`],
        answer: 2,
        why: r`$i(3 + 2i) = 3i + 2i^2 = -2 + 3i$. Since $i = e^{i\pi/2}$, it adds $90^\circ$ to the angle and leaves the length $\sqrt{13}$ alone. The reflected answer comes from forgetting that $i^2 = -1$.`,
      },
      {
        q: r`Two signals of equal amplitude $A$ and frequency differ in phase by $120^\circ$. What is the amplitude of their sum?`,
        choices: [r`$2A$`, r`$A$`, r`$0$`, r`$\sqrt 2\,A$`],
        answer: 1,
        why: r`Add two arrows of length $A$ with $120^\circ$ between them: the length is $2A\cos 60^\circ = A$. You would need $180^\circ$ for complete cancellation, and $90^\circ$ gives $\sqrt 2\,A$.`,
      },
      {
        q: r`How many complex solutions does $z^4 = -16$ have?`,
        choices: [r`Four, all with modulus 2`, r`None, since a fourth power cannot be negative`, r`Two, namely $\pm 2i$`, r`Four, two of them real`],
        answer: 0,
        why: r`Each solution needs length $2$ and an angle that becomes $180^\circ$ when multiplied by 4 (up to full turns): $45^\circ$, $135^\circ$, $225^\circ$ and $315^\circ$. Note that $(2i)^4 = +16$, so $\pm 2i$ fail.`,
      },
    ],
    leadsTo: r`Complex exponentials solve the oscillator equation in ordinary differential equations, form the building blocks of Fourier transforms, and become unavoidable with the quantum wave function.`,
  },

  'linear-algebra': {
    hook: r`The energy levels of an atom, the natural vibrations of a bridge and the axes a thrown book likes to spin about are all found by solving the same matrix problem.`,
    summary: r`A matrix is a machine that turns vectors into vectors while respecting sums and multiples. Most vectors come out pointing somewhere new, but a few special ones, the eigenvectors, stay on their own line and are only stretched, by a factor called the eigenvalue. If you use those special directions as your axes, a tangled set of coupled equations separates into independent ones.`,
    concepts: [
      { title: 'Matrices as machines', body: r`The columns of a matrix tell you where the basis vectors land. Rotating the plane by $90^\circ$ sends $(1,0)$ to $(0,1)$ and $(0,1)$ to $(-1,0)$, so those are the two columns.` },
      { title: 'Order matters', body: r`Turn a book a quarter turn about a vertical axis, then about a horizontal one. Repeat in the other order and it ends up facing a different way. In general $AB \neq BA$.` },
      { title: 'Determinant', body: r`This is the factor by which a matrix scales area or volume, with a minus sign if it flips handedness. A zero determinant means space has been squashed flat, so the operation cannot be undone.` },
      { title: 'Eigenvectors', body: r`Stretch a rubber sheet along one diagonal. Lines along the diagonals keep their direction and everything else tilts. Those directions are the eigenvectors, and the stretch factors are the eigenvalues.` },
      { title: 'Diagonalizing', body: r`In a basis of eigenvectors the matrix has only its eigenvalues on the diagonal. Applying it 100 times then just raises each eigenvalue to the 100th power.` },
      { title: 'Hermitian matrices', body: r`A matrix equal to its own conjugate transpose has real eigenvalues, and its eigenvectors can be chosen perpendicular. Quantum mechanics represents measurable quantities this way because results must be real.` },
    ],
    equations: [
      { tex: r`M\mathbf v = \lambda\mathbf v`, label: 'An eigenvector is only scaled, never turned off its line', vars: r`$M$ a square matrix; $\mathbf v \neq 0$ an eigenvector; $\lambda$ its eigenvalue` },
      { tex: r`\det(M - \lambda I) = 0`, label: 'The condition that picks out the allowed eigenvalues', vars: r`$I$ the identity matrix; for an $n\times n$ matrix this is a polynomial of degree $n$ in $\lambda$` },
      { tex: r`\operatorname{tr}M = \sum_i\lambda_i,\qquad \det M = \prod_i\lambda_i`, label: 'Two quick checks on any set of eigenvalues', vars: r`$\operatorname{tr}M$ the trace, the sum of the diagonal entries; $\lambda_i$ the eigenvalues, counted with repeats` },
    ],
    misconception: r`"An eigenvector is a vector the matrix leaves unchanged." That is only so when the eigenvalue is 1. An eigenvector may be stretched, shrunk, flipped to point backwards (negative $\lambda$) or sent to zero ($\lambda = 0$). What it keeps is its line, not its length.`,
    quiz: [
      {
        q: r`The matrix $M = \begin{pmatrix}2 & 1\\ 1 & 2\end{pmatrix}$ is applied over and over to the vector $(1, 0)$. Which direction does the result settle towards?`,
        choices: [r`It stays along $(1, 0)$`, r`$(1, -1)$`, r`It keeps turning and never settles`, r`$(1, 1)$`],
        answer: 3,
        why: r`The eigenvectors are $(1,1)$ with $\lambda = 3$ and $(1,-1)$ with $\lambda = 1$. The starting vector is an equal mix of the two, and after $n$ steps the first part is $3^n$ times larger, so it dominates.`,
      },
      {
        q: r`A $2\times 2$ matrix has trace 5 and determinant 6. What are its eigenvalues?`,
        choices: [r`5 and 6`, r`2 and 3`, r`1 and 6`, r`1 and 4`],
        answer: 1,
        why: r`The eigenvalues must add up to 5 and multiply to 6, which gives 2 and 3. The pair 1 and 4 has the right sum but the wrong product, and 1 and 6 the reverse.`,
      },
      {
        q: r`You want to solve $M\mathbf x = \mathbf b$ and find that $\det M = 0$. What can you conclude?`,
        choices: [r`There are no solutions or infinitely many, depending on $\mathbf b$`, r`The only solution is $\mathbf x = 0$`, r`There is exactly one solution, but it is hard to compute`, r`There is never a solution`],
        answer: 0,
        why: r`The matrix flattens space onto a plane, a line or a point. If $\mathbf b$ lies off that flattened image nothing maps to it; if it lies on it, a whole line or more of vectors does.`,
      },
    ],
    leadsTo: r`Normal modes in classical mechanics are an eigenvalue problem, and so are the phase plane in nonlinear dynamics and the whole of Hilbert space in quantum mechanics. Tensors extend the idea of a matrix.`,
  },

  'differential-equations': {
    hook: r`Newton's second law never says where an object is, only how its motion is changing, and solving a differential equation is how you get from the second to the first.`,
    summary: r`An ordinary differential equation relates a function of one variable to its own derivatives, so the unknown is a whole function. A solution of an equation of order $n$ contains $n$ free constants, which are fixed by the starting conditions. For linear equations with constant coefficients, guessing $e^{\lambda t}$ turns calculus into algebra: real roots give growth or decay, and complex roots give oscillation.`,
    concepts: [
      { title: 'Order and starting data', body: r`Newton's law is second order, so it needs two facts: the initial position and the initial velocity. Leave one out and you have a family of motions, not a prediction.` },
      { title: 'Separable equations', body: r`If you can move every $y$ to one side and every $t$ to the other, you can integrate each side alone. $dy/dt = -ky$ becomes $dy/y = -k\,dt$, giving exponential decay.` },
      { title: 'The exponential guess', body: r`Try $y = e^{\lambda t}$ in $a\ddot y + b\dot y + cy = 0$. Each derivative brings down a $\lambda$, and what is left is a quadratic you can solve in one line.` },
      { title: 'Superposition', body: r`If two functions solve a linear homogeneous equation, so does any combination of them. A pendulum at large angles obeys a nonlinear equation, and there this breaks down.` },
      { title: 'Homogeneous plus particular', body: r`With a driving term, find any one solution, then add the general solution of the undriven equation. The first describes the forced response, the second the leftover from how you started.` },
    ],
    equations: [
      { tex: r`\frac{dy}{dt} = -ky \;\Rightarrow\; y = y_0 e^{-kt}`, label: 'A rate proportional to the amount gives exponential decay', vars: r`$y$ the quantity; $y_0$ its value at $t = 0$; $k$ rate constant (1/s); $t$ time (s)` },
      { tex: r`a\ddot y + b\dot y + cy = 0 \;\Rightarrow\; \lambda = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`, label: 'The sign under the root decides between decay and oscillation', vars: r`$a$, $b$, $c$ constants; $\lambda$ exponents in $y = e^{\lambda t}$ (1/s); dots are time derivatives` },
      { tex: r`y(t) = y_h(t) + y_p(t)`, label: 'Every solution of a driven linear equation splits in two', vars: r`$y_h$ general solution with no driving, which contains the free constants; $y_p$ any single solution with the driving included` },
    ],
    misconception: r`A frequent slip is to fix the constants in $y_h$ from the initial conditions and only then add $y_p$. The initial conditions apply to the complete solution. If $y_p(0)$ is not zero, constants chosen too early will give the wrong starting value.`,
    quiz: [
      {
        q: r`Coffee at 80 °C in a 20 °C room cools to 50 °C in 10 minutes, at a rate proportional to its excess over room temperature. What is its temperature after 10 more minutes?`,
        choices: [r`20 °C`, r`31 °C`, r`40 °C`, r`35 °C`],
        answer: 3,
        why: r`The excess fell from 60 to 30 degrees, so it halves every 10 minutes and next becomes 15, giving 35 °C. Getting 31 °C means scaling the temperature itself by $5/8$, when it is the excess that decays exponentially.`,
      },
      {
        q: r`What do the solutions of $\ddot y + 4\dot y + 13y = 0$ look like?`,
        choices: [r`They decay without oscillating`, r`They oscillate at 3 rad/s inside an envelope $e^{-2t}$`, r`They oscillate at $\sqrt{13}$ rad/s with constant amplitude`, r`They oscillate at 3 rad/s and grow as $e^{2t}$`],
        answer: 1,
        why: r`The quadratic $\lambda^2 + 4\lambda + 13 = 0$ gives $\lambda = -2 \pm 3i$. The real part is the decay rate and the imaginary part is the frequency. $\sqrt{13}$ would be the frequency if the damping term were absent.`,
      },
      {
        q: r`Two different functions $y_1$ and $y_2$ both solve $\ddot y + \omega^2 y = F(t)$. What does $y_1 - y_2$ solve?`,
        choices: [r`The same equation, with the same $F(t)$`, r`The equation with $2F(t)$ on the right`, r`The equation with $F$ replaced by zero`, r`Nothing in particular, because the equation is driven`],
        answer: 2,
        why: r`Subtract one equation from the other and the driving term cancels. This is why two solutions of the same driven problem differ only by a solution of the undriven one.`,
      },
    ],
    leadsTo: r`Damped and driven oscillators use every idea here. When formulas run out, numerical integration takes over, and flows and fixed points show how much you can learn without solving anything.`,
  },

  fourier: {
    hook: r`A violin and a flute playing the same note sound different largely because they mix different amounts of the higher harmonics, and Fourier analysis reads off that recipe.`,
    summary: r`Almost any function can be built by adding sines and cosines. If it repeats, only whole-number multiples of one basic frequency are needed, and you have a Fourier series; if it does not repeat, you need a continuous spread of frequencies, and you have a Fourier transform. Finding how much of each wave is present is like finding a component of a vector: multiply by that wave and integrate.`,
    concepts: [
      { title: 'Waves as a basis', body: r`Over one full period, the product of two different harmonics averages to zero. They are perpendicular in the same sense as $\hat{\mathbf x}$ and $\hat{\mathbf y}$, so each coefficient can be found on its own.` },
      { title: 'Fourier series', body: r`A square wave that jumps between $-1$ and $+1$ is $\frac{4}{\pi}\left(\sin x + \frac13\sin 3x + \frac15\sin 5x + \dots\right)$. Each added term sharpens the corners.` },
      { title: 'Smooth means few terms', body: r`Jumps need many high frequencies, and coefficients then fall only as $1/n$. A triangle wave has kinks but no jumps, and its coefficients fall as $1/n^2$.` },
      { title: 'Fourier transform', body: r`Let the period grow without limit and the harmonics crowd together into a continuum. The sum becomes an integral over wavenumber or frequency.` },
      { title: 'Narrow here, wide there', body: r`A short click contains a broad range of frequencies, while a pure tone must last a long time. In terms of standard deviations, $\Delta x\,\Delta k \ge \frac12$, whatever the shape.` },
      { title: 'Derivatives become algebra', body: r`Differentiating $e^{ikx}$ multiplies it by $ik$. A linear differential equation in $x$ therefore becomes an ordinary algebraic equation for each $k$.` },
    ],
    equations: [
      { tex: r`f(x) = \sum_{n=-\infty}^{\infty} c_n e^{in\pi x/l},\qquad c_n = \frac{1}{2l}\int_{-l}^{l} f(x)\,e^{-in\pi x/l}\,dx`, label: 'A repeating function as a sum of harmonics, and how to extract each one', vars: r`$2l$ the period (m, or s for a signal in time); $n$ a whole number; $c_n$ how much of harmonic $n$ is present` },
      { tex: r`f(x) = \int_{-\infty}^{\infty} g(k)\,e^{ikx}\,dk,\qquad g(k) = \frac{1}{2\pi}\int_{-\infty}^{\infty} f(x)\,e^{-ikx}\,dx`, label: 'The same idea for a function that never repeats', vars: r`$k$ wavenumber (rad/m); $g(k)$ the Fourier transform. The $1/2\pi$ is placed as in Boas; many quantum texts put $1/\sqrt{2\pi}$ in each integral` },
      { tex: r`\Delta x\,\Delta k \ge \tfrac12`, label: 'A function and its transform cannot both be narrow', vars: r`$\Delta x$, $\Delta k$ standard deviations of $|f|^2$ and $|g|^2$ (m and rad/m); equality holds for a Gaussian` },
    ],
    misconception: r`A spectrum shows which frequencies are present, so it is easy to read it as also showing when they occur. It does not. A recording of a low note followed by a high one has almost the same magnitude spectrum as the reverse order. The timing is there, but hidden in the phases of the coefficients.`,
    quiz: [
      {
        q: r`A square wave and a triangle wave have the same period and height. Whose high harmonics fade faster, and why?`,
        choices: [r`The triangle's, because it has no jumps`, r`The square's, because it is flat most of the time`, r`Neither; the period alone fixes the harmonics`, r`The square's, because it uses only odd harmonics`],
        answer: 0,
        why: r`A sudden jump needs strong high frequencies, so the square wave's coefficients fall only as $1/n$, while the triangle's fall as $1/n^2$. The period fixes which frequencies are allowed, not how strong they are.`,
      },
      {
        q: r`A laser pulse is made ten times shorter without changing its shape. What happens to the range of frequencies it contains?`,
        choices: [r`It stays the same, since the colour is unchanged`, r`It becomes ten times narrower`, r`It becomes ten times wider`, r`It becomes a hundred times wider`],
        answer: 2,
        why: r`Squeezing a function in time by some factor stretches its transform in frequency by the same factor. Femtosecond pulses are so short that they cover a visible range of colours.`,
      },
      {
        q: r`A signal repeats exactly every 2 ms. Which of these frequencies cannot appear in its Fourier series?`,
        choices: [r`500 Hz`, r`750 Hz`, r`1000 Hz`, r`1500 Hz`],
        answer: 1,
        why: r`The basic frequency is $1/(2\ \text{ms}) = 500$ Hz and only whole multiples of it fit the period. A 750 Hz wave completes one and a half cycles in 2 ms, so it would not repeat when the signal does.`,
      },
    ],
    leadsTo: r`Fourier methods solve partial differential equations, explain the uncertainty principle in matter waves, describe filters in electronics, and turn into images in diffraction and Fourier optics.`,
  },

  'partial-differential-equations': {
    hook: r`Heat soaking through a wall, a ringing drum and an electron spreading through space all obey equations that link change in time to shape in space.`,
    summary: r`When the unknown is a field, depending on both position and time, its governing law contains partial derivatives. Three equations cover much of physics: the wave equation, the diffusion equation and Laplace's equation, and all three contain the Laplacian. The standard method is to look for solutions that are products of one-variable functions, let the boundaries decide which are allowed, and add them up to match the starting state.`,
    concepts: [
      { title: 'The Laplacian compares', body: r`$\nabla^2 u$ measures how far a point falls below the average of its surroundings. In diffusion a cold spot, which has a positive Laplacian, warms up until the difference is gone.` },
      { title: 'Three model equations', body: r`Waves carry a shape along, diffusion smears it out, and Laplace's equation describes the state left when nothing changes any more.` },
      { title: 'Separation of variables', body: r`Try $u(x,t) = X(x)\,T(t)$. If a function of $x$ equals a function of $t$ for all $x$ and $t$, both must be the same constant. One hard equation becomes two easy ones.` },
      { title: 'Boundaries choose', body: r`A string pinned at both ends only fits whole numbers of half waves. That is where discrete frequencies come from, and discrete quantum energies arise in the same way.` },
      { title: 'Diffusion is slow', body: r`The time to diffuse a distance $L$ grows as $L^2/D$. A small molecule in water crosses a 10 µm cell in a fraction of a second but needs days or weeks to go several centimetres.` },
    ],
    equations: [
      { tex: r`\nabla^2 u = \frac{1}{v^2}\frac{\partial^2 u}{\partial t^2}`, label: 'Wave equation: disturbances travel at a fixed speed', vars: r`$u$ the field, such as displacement (m); $v$ wave speed (m/s); $t$ time (s)` },
      { tex: r`\frac{\partial u}{\partial t} = D\,\nabla^2 u`, label: 'Diffusion equation: differences smooth themselves out', vars: r`$u$ temperature (K) or concentration; $D$ diffusion constant or thermal diffusivity (m²/s)` },
      { tex: r`\nabla^2 u = 0`, label: "Laplace's equation: every point is the average of its surroundings", vars: r`$u$ a steady temperature (K), or an electric potential (V) in a region with no charge` },
      { tex: r`u(x,t) = \sum_{n=1}^{\infty} b_n \sin\!\left(\frac{n\pi x}{L}\right) e^{-D(n\pi/L)^2 t}`, label: 'A cooling bar: the finest detail dies away first', vars: r`$L$ length of the bar (m), with both ends held at $u = 0$; $b_n$ the sine coefficients of the starting profile` },
    ],
    misconception: r`Separation of variables seems to assume the answer is a product, which most answers are not. The product is only a building block. Because the equation is linear you can add as many products as you like, and by Fourier's theorem the sum can match any reasonable starting shape.`,
    quiz: [
      {
        q: r`The centre of a 2 cm steak takes 4 minutes to warm through. Roughly how long does a steak 4 cm thick take, cooked the same way?`,
        choices: [r`8 minutes`, r`4 minutes`, r`16 minutes`, r`32 minutes`],
        answer: 2,
        why: r`Diffusion time grows as thickness squared, so doubling the thickness costs a factor of 4. Eight minutes would be right if heat moved inward at a steady speed.`,
      },
      {
        q: r`A square metal plate has one edge held at 100 °C and the other three at 0 °C. Once it is steady, how hot is the exact centre?`,
        choices: [r`25 °C`, r`50 °C`, r`33 °C`, r`0 °C`],
        answer: 0,
        why: r`Imagine four copies of the plate, each with a different edge hot, and add them. The sum has all edges at 100 °C, so it is 100 °C throughout. By symmetry each copy contributes a quarter of that at the centre.`,
      },
      {
        q: r`A bar with ends held at 0 °C starts with equal amounts of the $n = 1$ and $n = 3$ sine shapes. When $n = 1$ has dropped to $1/e$ of its start, what is left of $n = 3$?`,
        choices: [r`$1/e$ of its start`, r`$e^{-3} \approx 5\%$`, r`One third of $1/e$, about 12%`, r`$e^{-9} \approx 0.01\%$`],
        answer: 3,
        why: r`The decay rate is $D(n\pi/L)^2$, which is $3^2 = 9$ times faster for $n = 3$. Short-wavelength detail vanishes almost at once, which is why cooling objects quickly settle into a smooth profile.`,
      },
    ],
    leadsTo: r`Special functions appear as soon as the boundary is a sphere or cylinder. Laplace's equation returns in electrodynamics, and quantum wells and barriers apply the same boundary logic to the Schrödinger equation.`,
  },

  'special-functions': {
    hook: r`Legendre, Bessel and Hermite functions are what sines and cosines turn into when the problem has the shape of a sphere, a cylinder or a spring.`,
    summary: r`Separate the variables of a wave or Laplace equation in curved coordinates and the leftover ordinary equations do not have sines as solutions. Their solutions come up so often that they have names. You can treat them much as you treat sines: they wiggle, they have zeros, they are orthogonal, and a sum of them can represent any reasonable function on that shape.`,
    concepts: [
      { title: 'Shape decides the function', body: r`Flat walls give sines, round pipes and drums give Bessel functions, spheres give Legendre functions, and the quantum oscillator gives Hermite polynomials. The physics may be the same; only the coordinates differ.` },
      { title: 'Legendre polynomials', body: r`Functions of $x = \cos\theta$ that describe variation from pole to pole: $P_0 = 1$, $P_1 = x$, $P_2 = \frac12(3x^2 - 1)$. The last describes a ball that is slightly squashed or stretched.` },
      { title: 'Spherical harmonics', body: r`$Y_l^m(\theta,\phi)$ are the vibration patterns of a sphere's surface. For each $l$ there are $2l + 1$ of them, which is why p, d and f subshells have 3, 5 and 7 orbitals.` },
      { title: 'Bessel functions', body: r`$J_0(x)$ looks like a cosine whose height dies away as $1/\sqrt x$, like ripples from a pebble. Its zeros, at 2.405, 5.520 and so on, set the pitches of a round drum's ring-shaped modes.` },
      { title: 'Gamma function', body: r`$\Gamma(n+1) = n!$ for whole $n$, but it is also defined in between, with $\Gamma(\frac12) = \sqrt\pi$. Gaussian integrals in thermal physics lead straight to it.` },
    ],
    equations: [
      { tex: r`\int_{-1}^{1} P_l(x)\,P_{l'}(x)\,dx = \frac{2}{2l+1}\,\delta_{ll'}`, label: 'Different Legendre polynomials are orthogonal, so coefficients can be picked out one at a time', vars: r`$P_l$ Legendre polynomial of degree $l$; $\delta_{ll'}$ equals 1 if $l = l'$ and 0 otherwise` },
      { tex: r`u(r,\theta) = \sum_{l=0}^{\infty}\left(A_l r^l + \frac{B_l}{r^{l+1}}\right)P_l(\cos\theta)`, label: "Every solution of Laplace's equation with symmetry about an axis", vars: r`$r$ distance from the origin (m); $\theta$ angle from the axis (rad); $A_l$, $B_l$ constants set by the boundaries` },
      { tex: r`r^2\nabla^2 Y_l^m = -l(l+1)\,Y_l^m`, label: 'Spherical harmonics are the eigenfunctions of the angular Laplacian', vars: r`$l = 0, 1, 2, \dots$; $m = -l, \dots, l$; $Y_l^m$ depends only on the angles $\theta$, $\phi$` },
      { tex: r`\Gamma(p) = \int_0^\infty x^{p-1}e^{-x}\,dx,\qquad \Gamma(p+1) = p\,\Gamma(p)`, label: 'The factorial, extended to numbers that are not whole', vars: r`$p > 0$, dimensionless` },
    ],
    misconception: r`Because a guitar string has overtones at 2, 3 and 4 times its lowest frequency, people expect the same of any vibrating object. The zeros of Bessel functions are not evenly spaced, so an ideal round drum has overtones at about 1.59, 2.14 and 2.30 times the lowest. That is a large part of why most drums have no clear pitch.`,
    quiz: [
      {
        q: r`Which Legendre polynomials do you need to write $f(\theta) = \cos^2\theta$?`,
        choices: [r`$P_2$ only`, r`$P_0$ and $P_2$`, r`$P_1$ and $P_2$`, r`All of them, in an endless series`],
        answer: 1,
        why: r`With $x = \cos\theta$, $P_2 = \frac12(3x^2 - 1)$ gives $x^2 = \frac23 P_2 + \frac13 P_0$. The constant part must come from $P_0$, and $P_1$ is odd so it cannot contribute to an even function.`,
      },
      {
        q: r`How many different spherical harmonics $Y_l^m$ are there with $l \le 2$?`,
        choices: [r`3`, r`5`, r`6`, r`9`],
        answer: 3,
        why: r`Each $l$ allows $2l + 1$ values of $m$, so the count is $1 + 3 + 5 = 9$. These match the one s, three p and five d orbitals. Counting only $l = 2$ gives 5.`,
      },
      {
        q: r`You solve for the potential inside an empty hollow sphere and find radial solutions $r^l$ and $r^{-(l+1)}$. What do you do with the second kind?`,
        choices: [r`Keep both, because a second-order equation needs two constants`, r`Keep it only for even $l$`, r`Drop it, because the potential must stay finite at the centre`, r`Drop it, because it does not solve Laplace's equation`],
        answer: 2,
        why: r`Both kinds solve the equation away from the origin, but $r^{-(l+1)}$ blows up at $r = 0$, and there is no charge there to cause that. Outside the sphere the choice reverses, and you drop the growing $r^l$ terms.`,
      },
    ],
    leadsTo: r`Legendre polynomials organize the multipole expansion in electrodynamics. Spherical harmonics give the hydrogen atom its orbitals, and Hermite polynomials belong to the quantum harmonic oscillator.`,
  },

  tensors: {
    hook: r`Push a sheet of plywood at an angle to its grain and it gives in a slightly different direction, and it takes a tensor, not a single number, to relate the push to the response.`,
    summary: r`A scalar has no direction and a vector has one; a second-rank tensor links two directions, such as an applied field and the current it drives in a crystal. In components it looks like a matrix, but what makes it a tensor is how those components change when you rotate or boost your axes. Index notation keeps the bookkeeping short: a repeated index is summed, and any index left over tells you what kind of object you have.`,
    concepts: [
      { title: 'Linking two directions', body: r`In many crystals current does not flow parallel to the electric field. The conductivity then needs nine numbers $\sigma_{ij}$: how much current along $i$ results from a field along $j$.` },
      { title: 'Defined by transformation', body: r`A vector's components change with your axes although the arrow does not. A tensor's components change by one rotation factor per index, so that equations between tensors hold in every set of axes.` },
      { title: 'Summation convention', body: r`An index that appears twice in a term is summed over. $A_iB_i$ is the dot product, and $M_{ij}v_j$ is a matrix acting on a vector.` },
      { title: 'Delta and epsilon', body: r`$\delta_{ij}$ is the identity matrix in index form. $\epsilon_{ijk}$ is $+1$ or $-1$ for even or odd orderings of 123 and zero if an index repeats, so $(\mathbf A\times\mathbf B)_i = \epsilon_{ijk}A_jB_k$.` },
      { title: 'The metric', body: r`$g_{ij}$ turns coordinate differences into real distances. On a globe of radius $R$, $ds^2 = R^2d\theta^2 + R^2\sin^2\theta\,d\phi^2$: a degree of longitude covers less ground near the poles.` },
      { title: 'Upper and lower indices', body: r`In skewed axes, or in spacetime, a vector has two sets of components, $V^\mu$ and $V_\mu$, and the metric converts between them. In ordinary Cartesian axes they are equal, so you may never have noticed.` },
    ],
    equations: [
      { tex: r`J_i = \sigma_{ij}E_j`, label: "Ohm's law when the material has a grain", vars: r`$J_i$ current density (A/m²); $E_j$ electric field (V/m); $\sigma_{ij}$ conductivity tensor (S/m); sum over $j$` },
      { tex: r`T'_{ij} = a_{ik}\,a_{jl}\,T_{kl}`, label: 'The rule that makes a set of numbers a tensor', vars: r`$a_{ik}$ the rotation matrix from old to new axes; $T_{kl}$ old components; $T'_{ij}$ new components; sum over $k$ and $l$` },
      { tex: r`ds^2 = g_{\mu\nu}\,dx^\mu dx^\nu`, label: 'The metric turns coordinate steps into distance', vars: r`$ds$ distance, or spacetime interval (m); $dx^\mu$ small coordinate changes; $g_{\mu\nu}$ metric components` },
      { tex: r`\epsilon_{ijk}\epsilon_{ilm} = \delta_{jl}\delta_{km} - \delta_{jm}\delta_{kl}`, label: 'One identity that proves most vector calculus formulas', vars: r`$\epsilon_{ijk}$ Levi-Civita symbol in three dimensions; $\delta_{ij}$ Kronecker delta` },
    ],
    misconception: r`"A tensor is just a matrix with a grander name." A table of nine numbers is only a tensor if it changes in the right way when the axes are rotated. A $3\times 3$ grid of prices is a matrix, but rotating your laboratory does nothing to it. The inertia tensor, by contrast, describes one physical body whose components are different in different axes.`,
    quiz: [
      {
        q: r`With the summation convention, what kind of object is $A_{ij}B_{jk}C_k$?`,
        choices: [r`A vector`, r`A scalar`, r`A second-rank tensor`, r`A third-rank tensor`],
        answer: 0,
        why: r`Both $j$ and $k$ appear twice, so they are summed away. Only $i$ is left, and one free index means a vector. It is a matrix times a matrix times a column vector.`,
      },
      {
        q: r`In three dimensions, what is $\delta_{ii}$?`,
        choices: [r`1`, r`0`, r`3`, r`9`],
        answer: 2,
        why: r`The repeated index is summed: $\delta_{11} + \delta_{22} + \delta_{33} = 3$, the trace of the identity matrix. The answer 1 treats $i$ as one fixed value and forgets the sum.`,
      },
      {
        q: r`$S_{ij}$ is symmetric ($S_{ij} = S_{ji}$) and $A_{ij}$ is antisymmetric ($A_{ij} = -A_{ji}$). What is $S_{ij}A_{ij}$?`,
        choices: [r`It depends on the choice of axes`, r`The trace of $S$`, r`Twice the sum over $i < j$`, r`Zero`],
        answer: 3,
        why: r`Each pair such as $S_{12}A_{12} + S_{21}A_{21}$ cancels, and the diagonal entries of $A$ are zero. With no free index left, the result is a scalar and cannot depend on the axes. This also shows why $\nabla\times\nabla f = 0$.`,
      },
    ],
    leadsTo: r`The inertia tensor in rigid-body mechanics is the first big use. The field tensor in relativistic electrodynamics and the curved metrics of general relativity are written entirely in this language.`,
  },
} satisfies GalaxyContent
