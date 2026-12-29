import type { GalaxyContent } from '../data/types'

const r = String.raw

export default {
  'vector-dynamics': {
    hook: r`Newton's law looks simple in $x$ and $y$, but planets, pendulums and turntables are easier in polar coordinates, where the axes themselves turn as you move.`,
    summary: r`$\mathbf F = m\mathbf a$ holds in any inertial frame, and you may describe it with whatever coordinates suit the problem. In Cartesian coordinates it splits into three separate equations. In polar coordinates the unit vectors change direction as the particle moves, so differentiating them produces extra terms. Those terms are ordinary geometry: they are the centripetal and Coriolis pieces of an acceleration seen from the ground.`,
    concepts: [
      { title: 'Unit vectors that turn', body: r`$\hat{\mathbf r}$ always points away from the origin, so it rotates as you go round. Its rate of change is $\dot\phi\,\hat{\boldsymbol\phi}$, sideways and proportional to how fast you turn.` },
      { title: 'Polar acceleration', body: r`Constant $r$ gives the familiar $-r\dot\phi^2$ pointing inward. If $r$ is changing as well, an extra sideways piece $2\dot r\dot\phi$ appears.` },
      { title: 'Equation of motion', body: r`Newton's law becomes a differential equation as soon as you know how the force depends on position, velocity and time. Solving it with the starting position and velocity gives the whole future.` },
      { title: 'Drag', body: r`At small size and low speed, drag grows with $v$; for a baseball it grows with $v^2$. Quadratic drag ties the $x$ and $y$ motions together, so there is no simple formula for the path.` },
      { title: 'Which coordinates?', body: r`Choose the ones that fit the constraint or the force. A bead on a hoop needs one angle, whereas in $x$ and $y$ you would carry two variables and an unknown contact force.` },
    ],
    equations: [
      { tex: r`F_r = m(\ddot r - r\dot\phi^2),\qquad F_\phi = m(r\ddot\phi + 2\dot r\dot\phi)`, label: "Newton's second law in plane polar coordinates", vars: r`$F_r$, $F_\phi$ force components along $\hat{\mathbf r}$ and $\hat{\boldsymbol\phi}$ (N); $r$ distance from the origin (m); $\phi$ angle (rad); dots are time derivatives` },
      { tex: r`\dot{\hat{\mathbf r}} = \dot\phi\,\hat{\boldsymbol\phi},\qquad \dot{\hat{\boldsymbol\phi}} = -\dot\phi\,\hat{\mathbf r}`, label: 'Where the extra terms come from', vars: r`$\hat{\mathbf r}$, $\hat{\boldsymbol\phi}$ unit vectors outward and in the direction of increasing $\phi$` },
      { tex: r`m\dot{\mathbf v} = m\mathbf g - b\mathbf v - c\,v\,\mathbf v`, label: 'A projectile with linear and quadratic drag', vars: r`$b$ linear drag coefficient (kg/s); $c$ quadratic drag coefficient (kg/m); $\mathbf g$ gravitational acceleration (m/s²); $v = |\mathbf v|$ (m/s)` },
    ],
    misconception: r`It is natural to read $F_r = m\ddot r$ straight off from the Cartesian version, and then to add a "centrifugal force" to repair the answer. In an inertial frame there is no such force. The term $-mr\dot\phi^2$ belongs on the acceleration side: even at constant $r$ a circling particle accelerates inward.`,
    quiz: [
      {
        q: r`A bead slides outward at constant speed $\dot r$ along a straight rod that turns at constant rate $\dot\phi$. Which way does its acceleration point?`,
        choices: [r`There is none, since both rates are constant`, r`Inward only`, r`Inward, plus a sideways part in the direction of rotation`, r`Outward, plus a sideways part in the direction of rotation`],
        answer: 2,
        why: r`With $\ddot r = \ddot\phi = 0$ the acceleration is $-r\dot\phi^2\,\hat{\mathbf r} + 2\dot r\dot\phi\,\hat{\boldsymbol\phi}$. The sideways part is needed because the bead must gain speed around the circle as it moves out.`,
      },
      {
        q: r`A particle moves freely, with no force, in a straight line that misses the origin. What is $\ddot r$?`,
        choices: [r`Zero, since there is no force`, r`Positive, since $\ddot r = r\dot\phi^2$`, r`Negative, since it is pulled back to the origin`, r`Positive while it approaches and negative as it recedes`],
        answer: 1,
        why: r`$F_r = 0$ gives $\ddot r = r\dot\phi^2 > 0$. The distance shrinks ever more slowly, reaches a minimum, then grows. Nothing pushes the particle outward. The curvature comes from describing a straight line with $r$.`,
      },
      {
        q: r`A ball is thrown straight up and returns, with quadratic air drag. How does the time going up compare with the time coming down?`,
        choices: [r`Going up is quicker`, r`The two are equal`, r`Coming down is quicker`, r`It depends on the mass of the ball`],
        answer: 0,
        why: r`Going up, drag and gravity both slow the ball. At every height it is therefore faster on the way up than on the way down, because energy has been lost in between. The same distance at higher speed takes less time.`,
      },
    ],
    leadsTo: r`The Lagrangian method produces these polar equations without tracking any unit vectors. Central forces rely on the $\hat{\boldsymbol\phi}$ equation, and rotating frames reinterpret the extra terms as forces.`,
  },

  'conservative-forces': {
    hook: r`Rolling a marble in a bowl and vibrating a molecule are close to the same problem, once you draw the potential energy as a landscape.`,
    summary: r`A force is conservative if it depends only on position and the work it does between two points does not depend on the route. Then it can be written as minus the gradient of a potential energy, and the total energy is constant. A graph of the potential shows, before any equation is solved, where a particle can go, where it turns back, and which resting places are stable.`,
    concepts: [
      { title: 'The curl test', body: r`A position-dependent force is conservative if $\nabla\times\mathbf F = 0$ throughout a region without holes. It is quicker than checking every closed loop, and by Stokes' theorem it amounts to the same thing.` },
      { title: 'Force points downhill', body: r`$\mathbf F = -\nabla U$. A steep landscape means a strong force, and only differences in height matter: adding a constant to $U$ changes nothing.` },
      { title: 'Turning points', body: r`Draw a horizontal line at the total energy $E$. Where it meets the curve the kinetic energy is zero and the particle must turn around. It can never go where $U > E$.` },
      { title: 'Stable or unstable', body: r`Equilibrium is wherever the landscape is level. At the bottom of a valley ($U'' > 0$) a nudge leads to oscillation; on a hilltop ($U'' < 0$) it leads away.` },
      { title: 'Every valley is a spring', body: r`Close to a smooth minimum, $U \approx U_0 + \frac12U''(x_0)(x - x_0)^2$. So small oscillations of almost anything are simple harmonic, with $\omega = \sqrt{U''/m}$.` },
    ],
    equations: [
      { tex: r`\mathbf F = -\nabla U,\qquad U(\mathbf r) = -\int_{\mathbf r_0}^{\mathbf r}\mathbf F\cdot d\mathbf r'`, label: 'Force is the downhill slope of potential energy', vars: r`$\mathbf F$ force (N); $U$ potential energy (J); $\mathbf r_0$ reference point where $U = 0$` },
      { tex: r`\nabla\times\mathbf F = 0`, label: 'The test for a conservative force', vars: r`$\mathbf F(\mathbf r)$ a force that depends on position only` },
      { tex: r`\dot x = \pm\sqrt{\frac2m\,[E - U(x)]}`, label: 'Energy conservation gives the speed at every point', vars: r`$E$ total energy (J); $m$ mass (kg); $\dot x$ velocity (m/s), for motion in one dimension` },
      { tex: r`\omega = \sqrt{\frac{U''(x_0)}{m}}`, label: 'Frequency of small oscillations about a minimum', vars: r`$x_0$ position of the minimum; $U''$ second derivative of $U$ there (N/m); $\omega$ angular frequency (rad/s)` },
    ],
    misconception: r`People sometimes conclude that where the potential energy is zero the force must be zero. The force depends on the slope of $U$, not its value. A ball rolling past the height you chose to call zero still feels gravity, and at the top of a hill the force vanishes although $U$ is large.`,
    quiz: [
      {
        q: r`Which of these forces, in the $xy$ plane, is conservative ($k$ is a constant)?`,
        choices: [r`$\mathbf F = k(-y,\ x)$`, r`$\mathbf F = k(y^2,\ x^2)$`, r`$\mathbf F = k(y,\ 2x)$`, r`$\mathbf F = k(y,\ x)$`],
        answer: 3,
        why: r`The test in two dimensions is $\partial F_y/\partial x = \partial F_x/\partial y$. For $(y, x)$ both equal $k$, and $U = -kxy$. For $(-y, x)$ the two sides are $k$ and $-k$: that force pushes you round in a circle and gives energy on every lap.`,
      },
      {
        q: r`A particle has $U(x) = x^4 - 2x^2$ in joules, with $x$ in metres, and total energy $-0.5$ J. What does its motion look like?`,
        choices: [r`It oscillates in one of two wells and never crosses $x = 0$`, r`It oscillates back and forth across both wells`, r`It rests at $x = 0$`, r`It escapes to infinity`],
        answer: 0,
        why: r`The minima are at $x = \pm1$ with $U = -1$, and there is a hump at $x = 0$ with $U = 0$. An energy of $-0.5$ lies above the valley floors but below the hump, so the particle is trapped on the side where it started.`,
      },
      {
        q: r`The spring-like constant $U''$ at the bottom of a potential well is doubled, with the mass unchanged. What happens to the period of small oscillations?`,
        choices: [r`It halves`, r`It doubles`, r`It falls by a factor of $\sqrt2$`, r`It is unchanged, because small oscillations are always alike`],
        answer: 2,
        why: r`$\omega = \sqrt{U''/m}$ rises by $\sqrt2$, so the period $2\pi/\omega$ falls by the same factor.`,
      },
    ],
    leadsTo: r`The Lagrangian is built from kinetic and potential energy. The landscape picture returns for orbits in central forces, for electrostatics, and for potential wells in quantum mechanics.`,
  },

  'driven-oscillators': {
    hook: r`Push a child on a swing at the right moments and small pushes build a large motion, and the same mathematics tunes a radio.`,
    summary: r`Real oscillators lose energy, so left alone they ring down, either while oscillating or, with enough damping, without ever completing a swing. Driven by a periodic push, they first go through a transient and then settle at the driving frequency, not their own. The response is largest when the two nearly match, and the less damping there is, the taller and narrower the peak.`,
    concepts: [
      { title: 'Three kinds of damping', body: r`Weak damping gives shrinking oscillations. Critical damping returns to rest fastest without overshooting. Beyond that the system creeps back slowly, like a door with too stiff a closer.` },
      { title: 'Transient, then steady', body: r`The starting conditions affect only the part that dies away as $e^{-\beta t}$. What remains has the driver's frequency and an amplitude that does not depend on how you started.` },
      { title: 'Resonance', body: r`With light damping the peak lies close to the natural frequency $\omega_0$. Its height goes as $1/\beta$, so halving the damping doubles the swing.` },
      { title: 'Quality factor', body: r`$Q = \omega_0/2\beta$ compares the peak's position with its width. A good wine glass may have $Q$ of a few thousand and a quartz watch crystal tens of thousands.` },
      { title: 'Phase lag', body: r`Driven slowly, the mass follows the push. At $\omega_0$ it lags by a quarter cycle, so the push lines up with the velocity and feeds in energy best. Driven fast, it moves opposite to the push.` },
      { title: 'Other driving shapes', body: r`Any periodic push is a Fourier sum of sines, and because the equation is linear you can add up the responses. A sharp tap is the limit in which all frequencies are present.` },
    ],
    equations: [
      { tex: r`\ddot x + 2\beta\dot x + \omega_0^2x = f_0\cos\omega t`, label: 'Equation of motion of a damped, driven oscillator', vars: r`$x$ displacement (m); $\beta = b/2m$ damping constant (1/s); $\omega_0 = \sqrt{k/m}$ natural frequency (rad/s); $f_0 = F_0/m$ driving strength (m/s²); $\omega$ driving frequency (rad/s)` },
      { tex: r`A = \frac{f_0}{\sqrt{(\omega_0^2 - \omega^2)^2 + 4\beta^2\omega^2}},\qquad \tan\delta = \frac{2\beta\omega}{\omega_0^2 - \omega^2}`, label: 'Steady amplitude and phase lag at any driving frequency', vars: r`steady motion $x = A\cos(\omega t - \delta)$; $A$ amplitude (m); $\delta$ phase lag, from 0 to $\pi$` },
      { tex: r`x(t) = Ae^{-\beta t}\cos(\omega_1t - \delta),\qquad \omega_1 = \sqrt{\omega_0^2 - \beta^2}`, label: 'Ringing down with no driver, for weak damping', vars: r`valid for $\beta < \omega_0$; here $A$ and $\delta$ are set by the initial conditions` },
      { tex: r`Q = \frac{\omega_0}{2\beta}`, label: 'Sharpness of the resonance', vars: r`dimensionless; the peak in $A^2$ has full width at half maximum of about $2\beta$ when $Q \gg 1$` },
    ],
    misconception: r`"Resonance means the amplitude grows without limit." That is true only with no damping at all, and even then it takes forever. With damping, the amplitude climbs until the energy lost per cycle equals the energy supplied. In real structures something else, such as stretching or breaking, usually changes the equation first.`,
    quiz: [
      {
        q: r`A lightly damped oscillator has a natural frequency of 5 Hz and is driven at 3 Hz for a long time. At what frequency does it end up moving?`,
        choices: [r`5 Hz`, r`3 Hz`, r`4 Hz`, r`Both, with beats at 2 Hz that never stop`],
        answer: 1,
        why: r`Motion at the natural frequency is the transient, which damping removes. Beats at 2 Hz can be seen early on, but they fade, leaving only the driver's 3 Hz.`,
      },
      {
        q: r`You halve the damping of a lightly damped oscillator. What happens to its resonance peak?`,
        choices: [r`The amplitude doubles, and so does the width`, r`The amplitude doubles, and the width stays the same`, r`Only the position of the peak changes`, r`The amplitude doubles, and the width halves`],
        answer: 3,
        why: r`At $\omega = \omega_0$ the amplitude is $f_0/2\beta\omega_0$, and the width of the peak is about $2\beta$. Sensitivity and selectivity improve together, but the oscillator takes twice as long to respond.`,
      },
      {
        q: r`You drive a mass on a spring at a frequency far above its natural frequency. Compared with the push, how does the mass move?`,
        choices: [r`With small amplitude, opposite to the push`, r`With small amplitude, in step with the push`, r`With large amplitude, a quarter cycle behind`, r`It does not move at all`],
        answer: 0,
        why: r`At high frequency the spring hardly matters, so $m\ddot x \approx F$. For a sinusoid $\ddot x = -\omega^2x$, so displacement and force have opposite signs and the amplitude falls as $1/\omega^2$.`,
      },
    ],
    leadsTo: r`Add a second oscillator and you get normal modes. Drive a pendulum hard enough and you meet limit cycles and chaos. The same resonance curve describes light passing through glass and atoms absorbing it.`,
  },

  'calculus-of-variations': {
    hook: r`Of all the slides joining two points, the one that gets you down fastest is not the straight one, and finding it calls for a new kind of calculus.`,
    summary: r`Ordinary calculus finds the point where a function is smallest. The calculus of variations finds the whole path that makes an integral smallest, such as a length, a time or an energy. The idea carries over: at the best path, a tiny change of shape makes no first-order difference. Working that out gives a differential equation for the path, called the Euler-Lagrange equation.`,
    concepts: [
      { title: 'Functionals', body: r`A function takes a number and returns a number. A functional takes an entire curve and returns a number, as "length of this road" does.` },
      { title: 'Stationary paths', body: r`Wiggle the path slightly with the ends held fixed. If the integral does not change to first order, the path is stationary. It may be a minimum, a maximum or neither.` },
      { title: 'Euler-Lagrange equation', body: r`One integration by parts moves the derivative off the wiggle. Since the wiggle is arbitrary, whatever multiplies it must vanish at every point, and that is the equation.` },
      { title: 'Shortcut: a missing variable', body: r`If $y$ itself does not appear in the integrand, only $y'$, then $\partial f/\partial y'$ is constant along the path. In mechanics this becomes a conservation law.` },
      { title: 'The brachistochrone', body: r`The fastest slide is a cycloid, the curve traced by a point on a rolling wheel. It drops steeply at first to gain speed, which more than makes up for the longer route.` },
    ],
    equations: [
      { tex: r`S = \int_{x_1}^{x_2} f(y, y', x)\,dx`, label: 'The quantity to be made stationary', vars: r`$y(x)$ the unknown path with fixed ends; $y' = dy/dx$; $f$ a given function, such as $\sqrt{1 + y'^2}$ for length` },
      { tex: r`\frac{\partial f}{\partial y} - \frac{d}{dx}\frac{\partial f}{\partial y'} = 0`, label: 'Euler-Lagrange equation: the condition the best path obeys', vars: r`partial derivatives treat $y$, $y'$ and $x$ as independent; $d/dx$ follows all of them along the path` },
      { tex: r`f - y'\frac{\partial f}{\partial y'} = \text{const}\quad\text{if}\quad\frac{\partial f}{\partial x} = 0`, label: 'A first integral that saves work when x does not appear explicitly', vars: r`same symbols as above` },
    ],
    misconception: r`"The Euler-Lagrange equation finds the shortest path." It finds stationary paths. On a globe, both ways round the great circle through two cities satisfy it, the 1000 km way and the 39,000 km way. Whether a solution is truly a minimum has to be checked separately.`,
    quiz: [
      {
        q: r`For an integrand $f = \sqrt{1 + y'^2}$, what does the Euler-Lagrange equation say about the path?`,
        choices: [r`The slope $y'$ is constant`, r`The height $y$ is constant`, r`The slope is proportional to $x$`, r`The path is an arc of a circle`],
        answer: 0,
        why: r`$y$ does not appear in $f$, so $\partial f/\partial y' = y'/\sqrt{1 + y'^2}$ is constant, and hence so is $y'$. The shortest path in a plane is a straight line, which is a reassuring check on the method.`,
      },
      {
        q: r`Light goes from a point in air to a point in water by the path of stationary time. Compared with the straight line between the points, what does it do?`,
        choices: [r`It spends more of its length in water`, r`It follows the straight line, which is shortest`, r`It travels further in air and less in water`, r`It curves smoothly in both materials`],
        answer: 2,
        why: r`Light is slower in water, so it pays to cover more of the distance in air and enter the water more steeply. Working out the best crossing point gives Snell's law. Within each uniform material the path is straight.`,
      },
      {
        q: r`A path makes an integral stationary. You change the path by a small amount of size $\epsilon$, keeping the ends fixed. How does the integral change, for small $\epsilon$?`,
        choices: [r`In proportion to $\epsilon$`, r`In proportion to $\epsilon^2$ or a higher power`, r`Not at all`, r`It always increases in proportion to $\epsilon$`],
        answer: 1,
        why: r`Stationary means that the first-order change is zero, just as a smooth curve is flat at its lowest point. That is why a rough guess at the path can give a very good value for the integral.`,
      },
    ],
    leadsTo: r`Set the integrand equal to kinetic minus potential energy and you have Lagrangian mechanics. The variational method in quantum mechanics and geodesics in general relativity use the same idea.`,
  },

  lagrangian: {
    hook: r`Working out a double pendulum with forces means fighting two unknown tensions, while the Lagrangian needs only the energies and never mentions them.`,
    summary: r`Write the kinetic energy minus the potential energy in any coordinates that describe the system, put it into the Euler-Lagrange equation, and out come the equations of motion. Forces of constraint, such as the tension in a rigid rod, do no work and drop out. The path a system takes is one for which the integral of $T - U$ over time is stationary, and any symmetry of the Lagrangian brings a conservation law with it.`,
    concepts: [
      { title: 'Generalized coordinates', body: r`Use the fewest variables that fix the configuration: one angle for a pendulum, two for a double pendulum. They need not be lengths, and each gets its own equation.` },
      { title: 'The recipe', body: r`Write $T$ and $U$ in an inertial frame, express them in your coordinates, form $L = T - U$, and differentiate. The hardest part is usually the velocity.` },
      { title: 'Constraints vanish', body: r`A bead on a wire is pushed sideways by the wire, but that push is always perpendicular to the allowed motion. Choosing a coordinate along the wire removes it from the problem.` },
      { title: 'Generalized momentum', body: r`$p_i = \partial L/\partial\dot q_i$. For a position this is ordinary momentum, for an angle it is angular momentum, and for a charge in a magnetic field it includes a field term.` },
      { title: 'Symmetry and conservation', body: r`If a coordinate does not appear in $L$, its momentum is conserved. No dependence on angle means angular momentum is constant. This is the simplest case of Noether's theorem.` },
      { title: "Hamilton's principle", body: r`The action $S = \int L\,dt$ is stationary for the real motion between fixed endpoints. Newton's laws ask what happens next; this asks which whole history fits.` },
    ],
    equations: [
      { tex: r`L = T - U`, label: 'The Lagrangian', vars: r`$T$ kinetic energy (J); $U$ potential energy (J)` },
      { tex: r`\frac{d}{dt}\frac{\partial L}{\partial\dot q_i} = \frac{\partial L}{\partial q_i}`, label: "Lagrange's equations, one for each coordinate", vars: r`$q_i$ generalized coordinates (m, rad or other); $\dot q_i$ their rates of change; holds for conservative forces and holonomic constraints (ones that can be written as equations between coordinates)` },
      { tex: r`L = \tfrac12ml^2\dot\theta^2 + mgl\cos\theta \;\Rightarrow\; \ddot\theta = -\frac gl\sin\theta`, label: 'A pendulum in two lines', vars: r`$m$ mass (kg); $l$ length (m); $\theta$ angle from straight down (rad); $g$ gravitational acceleration (m/s²); $U = -mgl\cos\theta$` },
    ],
    misconception: r`Since $T + U$ is the conserved energy, $T - U$ looks like a slip of the sign or some odd kind of energy. It is not an energy that anything has, and it is generally not constant during the motion. Its value matters only through the equations it generates. In fact many different Lagrangians give the same motion.`,
    quiz: [
      {
        q: r`A particle moves in a plane under a potential $U(r)$ that depends only on the distance from the origin. $L = \frac12m(\dot r^2 + r^2\dot\phi^2) - U(r)$. What is conserved, and why?`,
        choices: [r`$m\dot r$, because $r$ is a coordinate`, r`$\dot\phi$, because $\phi$ does not appear in $L$`, r`Nothing except the energy`, r`$mr^2\dot\phi$, because $\phi$ does not appear in $L$`],
        answer: 3,
        why: r`$\partial L/\partial\phi = 0$, so $\partial L/\partial\dot\phi = mr^2\dot\phi$ is constant: angular momentum. The angular velocity itself is not constant, and the particle turns faster when it is closer in.`,
      },
      {
        q: r`A bead slides without friction on a hoop fixed in a vertical plane. How many equations of motion does Lagrange's method need?`,
        choices: [r`Two, for $x$ and $y$`, r`Three, for $x$, $y$ and the contact force`, r`One, for the angle around the hoop`, r`None, since the energy is constant`],
        answer: 2,
        why: r`One number fixes where the bead is, so there is one coordinate and one equation. The force from the hoop is perpendicular to the motion, does no work, and never enters.`,
      },
      {
        q: r`For a particle with $L = \frac12m\dot x^2 - U(x)$, what does Lagrange's equation reduce to?`,
        choices: [r`$m\ddot x = -dU/dx$`, r`$m\dot x = -dU/dx$`, r`$m\ddot x = +dU/dx$`, r`$\frac12m\dot x^2 + U = 0$`],
        answer: 0,
        why: r`$\partial L/\partial\dot x = m\dot x$, whose time derivative is $m\ddot x$, and $\partial L/\partial x = -dU/dx$. That is Newton's second law, so the method contains nothing new for one particle, only a better way to handle hard cases.`,
      },
    ],
    leadsTo: r`Central forces, normal modes and Hamiltonian mechanics all begin with a Lagrangian. So do geodesics in general relativity and every quantum field theory.`,
  },

  'central-forces': {
    hook: r`One short equation tells you whether a comet will return, how a planet's orbit is shaped, and how close a spacecraft will come to Jupiter.`,
    summary: r`When a force always points towards a fixed centre, angular momentum is conserved, so the motion stays in a plane and sweeps out equal areas in equal times. That lets you treat the distance $r$ as a one-dimensional problem with an effective potential, in which angular momentum acts like a wall near the centre. For gravity the orbits are ellipses, parabolas and hyperbolas, and the sign of the energy tells you which.`,
    concepts: [
      { title: 'Two bodies become one', body: r`The relative motion of two masses is that of a single particle with reduced mass $\mu = m_1m_2/(m_1 + m_2)$. For the Sun and Earth this is almost Earth's mass; for two equal stars it is half of one.` },
      { title: 'Effective potential', body: r`Add $\ell^2/2\mu r^2$ to the real potential and forget about the angle. The bottom of the resulting valley is a circular orbit, and motion back and forth across it is an elongated one.` },
      { title: 'Kepler orbits', body: r`For an inverse-square attraction the path is a conic section with the centre at one focus. Eccentricity 0 is a circle, between 0 and 1 an ellipse, 1 a parabola, above 1 a hyperbola.` },
      { title: 'Energy sets the size', body: r`An ellipse has $E = -\gamma/2a$, where $a$ is half its long axis. Round or thin, all orbits with the same $a$ have the same energy and the same period.` },
      { title: 'Closed orbits are rare', body: r`Only the inverse-square force and the spring force make every bound orbit close on itself. Add a small extra term and the ellipse slowly turns: general relativity turns Mercury's by 43 arcseconds per century.` },
    ],
    equations: [
      { tex: r`U_{\text{eff}}(r) = U(r) + \frac{\ell^2}{2\mu r^2},\qquad E = \tfrac12\mu\dot r^2 + U_{\text{eff}}(r)`, label: 'Radial motion as a one-dimensional problem', vars: r`$\ell = \mu r^2\dot\phi$ angular momentum (kg m²/s); $\mu$ reduced mass (kg); $r$ separation (m); $E$ total energy in the centre-of-mass frame (J)` },
      { tex: r`r(\phi) = \frac{c}{1 + \epsilon\cos\phi},\qquad c = \frac{\ell^2}{\gamma\mu}`, label: 'Shape of an orbit under an inverse-square attraction', vars: r`$\epsilon$ eccentricity; $\gamma = Gm_1m_2$ for gravity (N m²), so that $U = -\gamma/r$; $\phi$ angle from the closest point` },
      { tex: r`E = \frac{\gamma^2\mu}{2\ell^2}(\epsilon^2 - 1) = -\frac{\gamma}{2a}`, label: 'The sign of the energy decides between bound and free', vars: r`$a$ semi-major axis of a bound orbit (m); the second form applies to ellipses and circles` },
      { tex: r`\tau^2 = \frac{4\pi^2}{G(m_1 + m_2)}\,a^3`, label: "Kepler's third law", vars: r`$\tau$ period (s); $G = 6.674\times10^{-11}$ N m²/kg²` },
    ],
    misconception: r`The term $\ell^2/2\mu r^2$ is called the centrifugal potential, which makes it sound like a real outward force. It is the kinetic energy of the sideways motion, rewritten using the fact that $\ell$ is constant. A planet at its closest point turns outward because it is moving too fast for the pull there to hold it in a circle.`,
    quiz: [
      {
        q: r`A satellite in a low circular orbit fires its engine briefly forward along its motion, gaining a little speed. What is its new orbit?`,
        choices: [r`A larger circle at the new speed`, r`An ellipse whose closest point is where it fired`, r`An ellipse whose farthest point is where it fired`, r`The same circle, travelled faster`],
        answer: 1,
        why: r`Extra speed raises the energy and hence $a$, but the new orbit still passes through the point of firing, where the velocity is perpendicular to the radius. That point becomes the closest one. Making the larger circle takes a second burn at the far side.`,
      },
      {
        q: r`Two comets orbit the Sun with the same semi-major axis. One orbit is nearly circular, the other long and thin. How do their periods compare?`,
        choices: [r`The thin orbit takes longer`, r`The circular orbit takes longer`, r`It depends on the masses of the comets`, r`They are equal`],
        answer: 3,
        why: r`Kepler's third law contains only $a$, and a comet's mass is negligible beside the Sun's. The thin orbit is slow far out and very fast close in, and the two effects balance exactly.`,
      },
      {
        q: r`Why does a planet with nonzero angular momentum never fall into the Sun, treating both as points under Newtonian gravity?`,
        choices: [r`Gravity weakens at very short distances`, r`The outward centrifugal force equals gravity everywhere on the orbit`, r`Near the centre $\ell^2/2\mu r^2$ outgrows $\gamma/r$, so reaching it would take infinite energy`, r`Its total energy is negative`],
        answer: 2,
        why: r`As $r \to 0$, $1/r^2$ beats $1/r$ and the effective potential rises without limit. Exact balance at every point would mean a circular orbit. In general relativity an extra attractive term wins at small $r$, which is why black holes can swallow things.`,
      },
    ],
    leadsTo: r`The hydrogen atom uses the same effective potential with waves in place of orbits. Scattering, galaxies and the Schwarzschild black hole all return to this picture.`,
  },

  'noninertial-frames': {
    hook: r`Hurricanes turn anticlockwise north of the equator and clockwise south of it, because we watch the weather from a rotating planet.`,
    summary: r`Newton's laws hold in frames that do not accelerate. If you insist on using one that does, you can rescue $\mathbf F = m\mathbf a$ by adding inertial forces proportional to mass. In a rotating frame there are two main ones: the centrifugal force, pointing away from the axis, and the Coriolis force, which acts only on moving things and pushes them sideways.`,
    concepts: [
      { title: 'Linear acceleration', body: r`In a car speeding up at $\mathbf A$, everything seems to feel an extra force $-m\mathbf A$. A helium balloon leans forward, because the denser air is pushed to the back.` },
      { title: 'Centrifugal force', body: r`It grows with distance from the axis. Combined with the bulge it has produced, it makes $g$ about 0.5% smaller at the equator than at the poles.` },
      { title: 'Coriolis force', body: r`Walk outward on a merry-go-round and you must gain sideways speed to keep up with the floor. If you do not, you seem to drift. In the northern hemisphere the drift is to the right of the motion.` },
      { title: 'Size matters', body: r`On Earth the Coriolis acceleration is at most $1.5\times10^{-4}\,v$. Over a day it steers winds. In a draining sink it is far too weak to beat the leftover swirl of the water.` },
      { title: 'Foucault pendulum', body: r`At the North Pole a pendulum's plane of swing stays fixed while the Earth turns beneath it once a day. At latitude $\lambda$ the plane seems to turn at $\Omega\sin\lambda$, and at the equator not at all.` },
    ],
    equations: [
      { tex: r`m\ddot{\mathbf r} = \mathbf F + 2m\dot{\mathbf r}\times\boldsymbol\Omega + m(\boldsymbol\Omega\times\mathbf r)\times\boldsymbol\Omega`, label: "Newton's second law in a frame rotating at a steady rate", vars: r`$\mathbf r$, $\dot{\mathbf r}$ position (m) and velocity (m/s) as seen in the rotating frame; $\boldsymbol\Omega$ its angular velocity (rad/s); $\mathbf F$ the real forces (N)` },
      { tex: r`\left(\frac{d\mathbf Q}{dt}\right)_{\!\text{inertial}} = \left(\frac{d\mathbf Q}{dt}\right)_{\!\text{rot}} + \boldsymbol\Omega\times\mathbf Q`, label: 'How rates of change differ between the two frames', vars: r`$\mathbf Q$ any vector` },
      { tex: r`F_{\text{cor}} = 2mv\Omega\sin\lambda`, label: 'Sideways push on something moving horizontally over the Earth', vars: r`horizontal part of the Coriolis force (N); $v$ speed (m/s); $\Omega = 7.292\times10^{-5}$ rad/s; $\lambda$ latitude` },
    ],
    misconception: r`"Coriolis pushes storms to the right, so they should spin clockwise in the north." The air is drawn towards the low pressure at the centre and is deflected to the right as it goes. Missing the centre on the right-hand side makes it circle anticlockwise. Around high pressure, where air flows outward, it does circle clockwise.`,
    quiz: [
      {
        q: r`A stone is dropped from a tall tower at the equator, with no air resistance. Where does it land relative to the point directly below?`,
        choices: [r`Slightly to the east`, r`Slightly to the west, because the Earth turns under it`, r`Exactly below`, r`Slightly to the north`],
        answer: 0,
        why: r`The top of the tower is farther from the axis and moves east faster than the ground, and the stone keeps that speed. For a 100 m tower the shift is about 2 cm. The "west" answer forgets that the stone was already moving with the tower.`,
      },
      {
        q: r`A puck sits at rest relative to a rotating platform. Which inertial forces act on it in the platform's frame?`,
        choices: [r`Only Coriolis`, r`Only centrifugal`, r`Both`, r`Neither`],
        answer: 1,
        why: r`The Coriolis force is $2m\dot{\mathbf r}\times\boldsymbol\Omega$ with the velocity measured in the rotating frame, which is zero here. Friction pointing inward balances the centrifugal force.`,
      },
      {
        q: r`A long-range shell is fired due south from a point in the southern hemisphere. Which way does the Coriolis force push it?`,
        choices: [r`West`, r`Upward only`, r`East`, r`It has no effect on north-south motion`],
        answer: 2,
        why: r`South of the equator the push is to the left of the motion, and left of south is east. In inertial terms, the shell heads for ground nearer the axis that moves east more slowly, and it outruns it.`,
      },
    ],
    leadsTo: r`Rigid bodies are easiest to describe in a frame that turns with them. The idea that gravity itself might be an inertial force is the equivalence principle, the starting point of general relativity.`,
  },

  'rigid-bodies': {
    hook: r`Flip a phone about its middle axis and it always adds a half twist, however carefully you throw it.`,
    summary: r`For a solid object, angular momentum need not point along the axis of rotation. The inertia tensor, a symmetric $3\times3$ matrix, connects the two. Every body has three perpendicular principal axes about which it can spin without wobbling, and they are the eigenvectors of that matrix. Euler's equations describe how the spin moves relative to the body, and they explain wobbling plates, spinning tops and the phone's twist.`,
    concepts: [
      { title: 'Inertia tensor', body: r`Spin a dumbbell about an axis tilted to its bar and its angular momentum tilts away from the axis and sweeps around. That is why an unbalanced wheel shakes: the bearings must supply a constantly turning torque.` },
      { title: 'Principal axes', body: r`Any body, however lumpy, has three perpendicular ones at each point. For a book they run parallel to its edges, through the centre. Symmetry usually lets you spot them.` },
      { title: 'Intermediate axis theorem', body: r`With three different moments of inertia, rotation about the largest and the smallest is stable. About the middle one, a tiny wobble grows until the body flips over.` },
      { title: 'Torque-free precession', body: r`A body with an axis of symmetry wobbles steadily if spun slightly off that axis. The Earth does this, with a period of about 433 days (the Chandler wobble).` },
      { title: 'Tops and gyroscopes', body: r`Gravity's torque on a tilted top is horizontal, so it turns the angular momentum sideways and the top circles instead of falling. The faster it spins, the slower it circles.` },
      { title: 'Euler angles', body: r`Three angles fix any orientation: swing round the vertical, tilt, then spin about the body's own axis.` },
    ],
    equations: [
      { tex: r`\mathbf L = \mathbf I\,\boldsymbol\omega,\qquad I_{xx} = \sum m(y^2 + z^2),\quad I_{xy} = -\sum mxy`, label: 'Angular momentum from angular velocity, through the inertia tensor', vars: r`$\mathbf L$ angular momentum (kg m²/s); $\boldsymbol\omega$ angular velocity (rad/s); $\mathbf I$ inertia tensor (kg m²); the sums run over the masses $m$ at $(x, y, z)$; other elements follow the same pattern` },
      { tex: r`T = \tfrac12\left(\lambda_1\omega_1^2 + \lambda_2\omega_2^2 + \lambda_3\omega_3^2\right)`, label: 'Rotational kinetic energy along principal axes', vars: r`$\lambda_1$, $\lambda_2$, $\lambda_3$ principal moments (kg m²); $\omega_i$ components of $\boldsymbol\omega$ along those axes (rad/s)` },
      { tex: r`\lambda_1\dot\omega_1 = (\lambda_2 - \lambda_3)\,\omega_2\omega_3 + \Gamma_1`, label: "One of Euler's equations; the other two follow by cycling 1, 2, 3", vars: r`$\Gamma_1$ torque along body axis 1 (N m); all components are along axes fixed in the body` },
      { tex: r`\Omega = \frac{MgR}{\lambda_3\omega}`, label: 'Slow precession of a fast top', vars: r`$M$ mass (kg); $R$ distance from the pivot to the centre of mass (m); $\lambda_3$ moment about the spin axis (kg m²); $\omega$ spin rate (rad/s), assumed large` },
    ],
    misconception: r`"With no torque, the axis of spin stays put." It is the angular momentum that stays put. Unless the body spins about a principal axis, the angular velocity points elsewhere and moves around $\mathbf L$. This is why a badly thrown plate or football wobbles with nothing acting on it.`,
    quiz: [
      {
        q: r`A brick has sides 5 cm, 10 cm and 20 cm. Spinning it freely about which axis is unstable?`,
        choices: [r`The one parallel to the 20 cm side`, r`The one parallel to the 5 cm side`, r`All of them are stable without torque`, r`The one parallel to the 10 cm side`],
        answer: 3,
        why: r`The moment about an axis depends on the two other sides squared: $10^2 + 5^2$ about the long axis, $20^2 + 5^2$ about the 10 cm axis, $20^2 + 10^2$ about the 5 cm axis. The 10 cm axis has the middle value, so it is the unstable one.`,
      },
      {
        q: r`A top precesses while spinning rapidly on a rough floor. As friction slows its spin, what happens to the rate at which it circles?`,
        choices: [r`It drops in proportion`, r`It rises`, r`It stays the same, since gravity has not changed`, r`It reverses`],
        answer: 1,
        why: r`$\Omega = MgR/\lambda_3\omega$: the torque is the same, but there is less angular momentum to turn, so it turns faster. You can watch this happen in the last seconds before a top falls.`,
      },
      {
        q: r`For which of these can you be sure that $\mathbf L$ is parallel to $\boldsymbol\omega$ whatever axis through the centre you choose?`,
        choices: [r`A uniform cube`, r`A uniform thin rod`, r`A uniform flat disc`, r`Any body with an axis of symmetry`],
        answer: 0,
        why: r`A cube's three principal moments are equal, so its inertia tensor is a multiple of the identity, exactly as for a sphere. A rod or disc has one moment that differs from the other two, and spinning about a slanted axis tilts $\mathbf L$ away.`,
      },
    ],
    leadsTo: r`Rotating molecules in molecular spectroscopy are quantum rigid bodies. The mathematics of finding principal axes is the same as for normal modes, and spacecraft engineers use Euler's equations daily.`,
  },

  'normal-modes': {
    hook: r`Two coupled pendulums can hand their motion back and forth in a complicated way, yet the whole dance is just two simple rhythms added together.`,
    summary: r`Join oscillators together and the motion can look like a tangle. But there are always special patterns, the normal modes, in which every part moves at the same frequency and in fixed proportion. A system with $n$ coordinates has $n$ of them, and any small motion is a sum of modes. Finding them is an eigenvalue problem: the eigenvalues give the squared frequencies and the eigenvectors give the shapes.`,
    concepts: [
      { title: 'In step and opposed', body: r`Two equal carts joined by three equal springs have two modes. Moving together, the middle spring never stretches and $\omega = \sqrt{k/m}$. Moving oppositely, it works hardest and $\omega = \sqrt{3k/m}$.` },
      { title: 'Mass and spring matrices', body: r`Near equilibrium, $T$ and $U$ are quadratic in velocities and displacements. Their coefficients form two symmetric matrices, and those contain everything about the small motions.` },
      { title: 'Beats and weak coupling', body: r`Start one of two weakly coupled pendulums and it slowly passes all its energy to the other and back. The transfer rate is the difference between the two mode frequencies.` },
      { title: 'Normal coordinates', body: r`Use the amount of each mode as your coordinate and the equations separate completely. $n$ coupled oscillators become $n$ independent ones.` },
      { title: 'Zero-frequency modes', body: r`If the whole system can slide or turn freely, there is no restoring force and $\omega = 0$. Water, with 9 coordinates, has 6 of these and 3 true vibrations.` },
      { title: 'Towards continuous waves', body: r`A long chain of masses and springs has as many modes as masses. Let them become tiny and close together, and the modes turn into the standing waves of a string.` },
    ],
    equations: [
      { tex: r`\mathbf M\ddot{\mathbf q} = -\mathbf K\mathbf q`, label: 'Small oscillations of any coupled system', vars: r`$\mathbf q$ column of displacements from equilibrium; $\mathbf M$ mass matrix (kg); $\mathbf K$ spring matrix, the second derivatives of $U$ (N/m); units given for coordinates that are lengths` },
      { tex: r`(\mathbf K - \omega^2\mathbf M)\,\mathbf a = 0,\qquad \det(\mathbf K - \omega^2\mathbf M) = 0`, label: 'The mode frequencies and shapes', vars: r`$\omega$ mode frequency (rad/s); $\mathbf a$ the shape: relative amplitudes of the coordinates` },
      { tex: r`\omega_1 = \sqrt{\frac km},\qquad \omega_2 = \sqrt{\frac{3k}{m}}`, label: 'Two equal masses joined to each other and to walls by three equal springs', vars: r`$k$ stiffness of each spring (N/m); $m$ each mass (kg); mode 1 in step, mode 2 opposed` },
    ],
    misconception: r`It is easy to think each mode belongs to one of the masses, one frequency per pendulum. A mode belongs to the whole system: all the parts take part at once with the same frequency. Pushing one mass alone excites several modes together, and that is why its motion looks irregular.`,
    quiz: [
      {
        q: r`Two equal carts are joined by three identical springs to each other and to the walls. You replace the middle spring with a much stiffer one. Which mode frequency changes?`,
        choices: [r`Both rise equally`, r`Only the in-step mode`, r`Only the opposed mode`, r`Neither, since the masses are the same`],
        answer: 2,
        why: r`When the carts move together the middle spring keeps its length and does nothing. In the opposed mode it is stretched and squeezed twice as much as either outer one: $\omega_2^2 = (k + 2k_{\text{mid}})/m$.`,
      },
      {
        q: r`Two weakly coupled pendulums have mode frequencies of 1.00 Hz and 1.05 Hz. You start one swinging and leave the other at rest. How long until the first is at rest and the second has all the energy?`,
        choices: [r`20 s`, r`10 s`, r`1 s`, r`40 s`],
        answer: 1,
        why: r`Both modes start in phase at the first pendulum. The motion passes over when they have slipped by half a cycle: $0.5/0.05 = 10$ s. After 20 s it is back where it began.`,
      },
      {
        q: r`A linear molecule such as CO₂ has 9 coordinates in all. How many vibrational modes does it have?`,
        choices: [r`9`, r`6`, r`3`, r`4`],
        answer: 3,
        why: r`Take away 3 for motion of the whole molecule through space and only 2 for rotation, since turning a line of atoms about its own axis moves nothing. That leaves 4: two stretches, and bending in two directions. A bent molecule like water has 3.`,
      },
    ],
    leadsTo: r`Phonons in condensed matter are the normal modes of a crystal, molecular spectroscopy listens to those of molecules, and a quantum field is a collection of modes, each one an oscillator.`,
  },

  hamiltonian: {
    hook: r`This version of mechanics gives no new answers for a falling ball, but it is the one that quantum mechanics and statistical physics are built on.`,
    summary: r`Trade velocities for momenta and describe a system by its positions $q$ and momenta $p$ on an equal footing. A single function, the Hamiltonian, usually the total energy, then generates all the motion through two first-order equations per coordinate. The state is one point in phase space, and its history is a curve that never crosses itself or any other. A cloud of such points flows like a fluid that cannot be compressed.`,
    concepts: [
      { title: 'Phase space', body: r`For one particle on a line, plot $p$ against $x$. An oscillator traces an ellipse; a pendulum with enough energy goes over the top and traces a wave. One point is a full description of the present.` },
      { title: "Hamilton's equations", body: r`The slope of $H$ in the $p$ direction tells you how $q$ changes, and minus the slope in the $q$ direction tells you how $p$ changes. The state moves along contours of $H$, not down them.` },
      { title: 'When H is the energy', body: r`$H = T + U$ if your coordinates are tied to an inertial frame by relations that do not involve time. $H$ is conserved if time does not appear in it explicitly. These are separate questions.` },
      { title: "Liouville's theorem", body: r`Start a small cloud of states. It may stretch into a thin thread, but its volume in phase space never changes. This is what justifies counting states in statistical mechanics.` },
      { title: 'Poisson brackets', body: r`$\{A, B\}$ measures how $B$ generates changes in $A$. For position and momentum it equals 1, and quantum mechanics replaces it by the commutator divided by $i\hbar$.` },
    ],
    equations: [
      { tex: r`H = \sum_i p_i\dot q_i - L,\qquad p_i = \frac{\partial L}{\partial\dot q_i}`, label: 'Building the Hamiltonian from the Lagrangian', vars: r`$H$ Hamiltonian (J), written in terms of $q$ and $p$ only; $L$ Lagrangian (J); $p_i$ generalized momentum (kg m/s for a length, kg m²/s for an angle)` },
      { tex: r`\dot q_i = \frac{\partial H}{\partial p_i},\qquad \dot p_i = -\frac{\partial H}{\partial q_i}`, label: "Hamilton's equations: how the state moves", vars: r`$q_i$ generalized coordinates; two first-order equations for each` },
      { tex: r`\frac{dA}{dt} = \{A, H\} + \frac{\partial A}{\partial t},\quad \{A,B\} = \sum_i\left(\frac{\partial A}{\partial q_i}\frac{\partial B}{\partial p_i} - \frac{\partial A}{\partial p_i}\frac{\partial B}{\partial q_i}\right)`, label: 'How any quantity changes in time', vars: r`$A(q, p, t)$ any quantity; if $\{A, H\} = 0$ and $A$ has no explicit time dependence, it is conserved` },
    ],
    misconception: r`"The Hamiltonian is just another name for total energy." Often it is, but not always. For a bead on a rod forced to spin at a steady rate, $H$ is conserved while the energy $T + U$ is not, because the motor turning the rod does work. The definition is $\sum p\dot q - L$, and equality with the energy has to be checked.`,
    quiz: [
      {
        q: r`Why can two trajectories of an isolated system never cross in phase space?`,
        choices: [r`A point fixes the state completely, so it has only one future and one past`, r`The two would have the same energy`, r`Particles cannot be in the same place at the same time`, r`Trajectories repel one another`],
        answer: 0,
        why: r`Hamilton's equations are first order, so $q$ and $p$ together determine what happens next. In ordinary space paths cross all the time, because at the crossing point the momenta differ.`,
      },
      {
        q: r`For $H = p^2/2m + \frac12kx^2$, what does Hamilton's equation for $\dot p$ give?`,
        choices: [r`$\dot p = p/m$`, r`$\dot p = kx$`, r`$\dot p = -kx$`, r`$\dot p = -\frac12kx^2$`],
        answer: 2,
        why: r`$\dot p = -\partial H/\partial x = -kx$, which is Hooke's law. The other equation, $\dot x = p/m$, recovers the definition of momentum.`,
      },
      {
        q: r`A cloud of identical frictionless oscillators fills a small patch in phase space. You wait and look again. What must be true of the patch?`,
        choices: [r`It has the same shape`, r`It has shrunk towards the origin`, r`It has spread out to cover a larger area`, r`It has the same area, possibly in a different shape`],
        answer: 3,
        why: r`Liouville's theorem protects area, not shape. With friction, which has no place in this Hamiltonian, the patch would shrink towards rest, and that is how attractors arise in nonlinear dynamics.`,
      },
    ],
    leadsTo: r`Quantum mechanics turns $H$ into the operator in the Schrödinger equation. Phase space is the home of the phase plane in nonlinear dynamics and of state counting in statistical physics.`,
  },
} satisfies GalaxyContent
