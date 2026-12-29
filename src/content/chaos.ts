import type { GalaxyContent } from '../data/types'

const r = String.raw

export default {
  flows: {
    hook: r`You can predict where a population, a chemical reaction or a falling skydiver will end up without solving its equation, just by looking at a graph.`,
    summary: r`Take an equation of the form $\dot x = f(x)$ and imagine $x$ as a point carried along a line by a current whose velocity at each place is $f(x)$. Where $f$ is positive it drifts right, where negative left, and where $f = 0$ it stays. Those places are the fixed points. If the flow on both sides heads towards one, it is stable; if it heads away, unstable. That picture tells you the long-term fate from every starting value.`,
    concepts: [
      { title: 'Equations as flows', body: r`Plot $f(x)$ and draw arrows on the $x$ axis: right where the curve is above, left where it is below. The arrows are the whole story, with no integration needed.` },
      { title: 'Fixed points', body: r`They are the equilibria. For a skydiver, $\dot v = g - (k/m)v^2$ has one positive fixed point, the terminal speed. Slower divers speed up towards it and faster ones slow down towards it.` },
      { title: 'Slope decides stability', body: r`Near a fixed point, a small displacement changes at the rate $f'(x^*)$ times itself. A negative slope makes it shrink exponentially and a positive one makes it grow.` },
      { title: 'Logistic growth', body: r`$\dot N = rN(1 - N/K)$ has fixed points at 0 (unstable) and at the carrying capacity $K$ (stable). A few rabbits multiply, and an overcrowded island declines.` },
      { title: 'No oscillation on a line', body: r`To turn back, a point would have to pass the same place going the other way, but the flow has only one velocity there. So a first-order system of this kind can only keep moving one way or come to rest.` },
    ],
    equations: [
      { tex: r`\dot x = f(x)`, label: 'A flow on a line: the present value alone sets the rate of change', vars: r`$x$ the state variable; $\dot x = dx/dt$; $f$ any smooth function that does not contain time explicitly` },
      { tex: r`f(x^*) = 0,\qquad \dot\eta \approx f'(x^*)\,\eta`, label: 'Finding fixed points and testing whether they are stable', vars: r`$x^*$ fixed point; $\eta = x - x^*$ small displacement; stable if $f'(x^*) < 0$, unstable if $f'(x^*) > 0$, undecided if zero` },
      { tex: r`\dot N = rN\left(1 - \frac NK\right)`, label: 'Logistic growth: fast at first, then limited', vars: r`$N$ population; $r$ growth rate when uncrowded (1/s or 1/year); $K$ carrying capacity` },
    ],
    misconception: r`"Fixed points are where systems end up." Only the stable ones. A pencil balanced on its tip is at a fixed point too, and you will never find one that way on your desk. Unstable fixed points still matter: in one dimension they are the watersheds between different fates.`,
    quiz: [
      {
        q: r`A system obeys $\dot x = x^2 - 1$ and starts at $x = 0.5$. What happens in the long run?`,
        choices: [r`It approaches $x = 1$, the nearest fixed point`, r`It stays at $0.5$`, r`It grows without limit`, r`It approaches $x = -1$`],
        answer: 3,
        why: r`At $x = 0.5$, $\dot x = -0.75$, so it moves left and stops at $-1$, where the slope $2x$ is negative. The point $+1$ is closer but unstable. Starting anywhere above 1 leads to runaway growth.`,
      },
      {
        q: r`For $\dot N = rN(1 - N/K)$, at what population is the growth rate $\dot N$ greatest?`,
        choices: [r`When $N$ is very small`, r`At $N = K/2$`, r`At $N = K$`, r`It is the same at every $N$`],
        answer: 1,
        why: r`$\dot N$ is an upside-down parabola with zeros at $0$ and $K$, so it peaks halfway. The growth per individual is greatest when $N$ is small, but then there are few individuals to do the growing.`,
      },
      {
        q: r`Can a system obeying $\dot x = f(x)$, with $x$ on a line, overshoot a stable fixed point and swing back?`,
        choices: [r`No, it can only approach from one side`, r`Yes, if the slope of $f$ at the fixed point is steep enough`, r`Yes, if it starts far enough away`, r`Only if $f$ is nonlinear`],
        answer: 0,
        why: r`To cross the fixed point it would have to pass a place where its velocity is zero. A mass on a spring can overshoot because its state needs two numbers, position and velocity, so it lives in a plane.`,
      },
    ],
    leadsTo: r`Change a parameter and fixed points can appear, vanish or swap stability: those are bifurcations. With two variables the line becomes the phase plane, where oscillation is possible.`,
  },

  bifurcations: {
    hook: r`Press gently on the ends of a plastic ruler and it only squashes; press slightly harder and it suddenly bows to one side.`,
    summary: r`As you slowly change a parameter, such as a load, a temperature or a laser's pump power, the behaviour of a system usually changes slowly too. At certain critical values it changes in kind: fixed points are created, destroyed or trade stability. These events are bifurcations. Near them, very different systems follow the same few simple equations, which is why the same shapes keep turning up in physics, biology and engineering.`,
    concepts: [
      { title: 'Saddle-node', body: r`Two fixed points, one stable and one not, move together, merge and vanish. In $\dot x = r + x^2$ this happens as $r$ rises through zero, and a system that was resting there suddenly has to go elsewhere.` },
      { title: 'Transcritical', body: r`Two fixed points pass through each other and swap stability. In a simple laser model, "no light" is stable until the pump reaches threshold, and then "light" takes over.` },
      { title: 'Pitchfork', body: r`One stable state becomes unstable and two mirror-image ones branch off, as with the ruler bowing left or right. It needs a left-right symmetry.` },
      { title: 'Gentle and violent', body: r`In a supercritical pitchfork the new states grow smoothly from zero. In a subcritical one there is nothing nearby, so the system jumps a long way. Engineers fear the second kind.` },
      { title: 'Hysteresis', body: r`After such a jump, turning the parameter back slightly does not undo it. You have to go well past the original threshold before the system drops back.` },
      { title: 'Slowing down as a warning', body: r`Close to the threshold the restoring tendency fades, so recovery from a small disturbance takes longer and longer. Ecologists look for this before a lake or a fishery collapses.` },
    ],
    equations: [
      { tex: r`\dot x = r + x^2`, label: 'Saddle-node: two fixed points for r < 0, none for r > 0', vars: r`$x$ state variable; $r$ control parameter; fixed points at $x^* = \pm\sqrt{-r}$, the negative one stable` },
      { tex: r`\dot x = rx - x^2`, label: 'Transcritical: fixed points at 0 and r swap stability at r = 0', vars: r`$x$ state variable; $r$ control parameter` },
      { tex: r`\dot x = rx - x^3`, label: 'Supercritical pitchfork: two new states grow from zero', vars: r`for $r > 0$ the stable states are $x^* = \pm\sqrt r$` },
      { tex: r`\dot x = rx + x^3 - x^5`, label: 'Subcritical pitchfork, with a higher term that stops the runaway: jumps and hysteresis', vars: r`$x = 0$ loses stability at $r = 0$, but large stable states exist from $r = -\frac14$ upwards` },
    ],
    misconception: r`It is natural to expect that a small change of conditions has a small effect, and to look for a large cause when something collapses. Near a bifurcation the last small step is enough. The cause was the slow drift towards the threshold, which may have shown almost no sign on the way.`,
    quiz: [
      {
        q: r`A system follows $\dot x = r + x^2$ and rests at its stable state while $r$ is slowly raised from $-4$. What happens as $r$ passes zero?`,
        choices: [r`It settles at $x = 0$ and stays`, r`The stable state disappears and $x$ runs away`, r`It splits into two new stable states, one on each side`, r`It begins to oscillate`],
        answer: 1,
        why: r`The states at $\pm\sqrt{-r}$ merge at $r = 0$ and are gone. For $r > 0$, $\dot x$ is positive everywhere. Just past zero, $x$ lingers near the origin for a time of about $\pi/\sqrt r$ before it runs off.`,
      },
      {
        q: r`In a supercritical pitchfork, $\dot x = rx - x^3$, the parameter goes from $r = 0.01$ to $r = 0.04$. How does the size of the stable state change?`,
        choices: [r`It doubles`, r`It quadruples`, r`It stays the same`, r`It grows by 0.03`],
        answer: 0,
        why: r`$x^* = \sqrt r$ goes from 0.1 to 0.2. The square root rises very steeply just past the threshold, and the same law gives the magnetization of a magnet near its critical temperature in the simplest theory.`,
      },
      {
        q: r`A plate suddenly buckles with a large jump when the load reaches 100 N. When the load is eased back to 95 N it stays buckled, and it snaps flat only at 70 N. What does this tell you?`,
        choices: [r`The plate has been permanently damaged by the first jump`, r`The bifurcation is a supercritical pitchfork`, r`The load meter drifts by about 30 N`, r`From 70 N to 100 N, flat and buckled are both stable`],
        answer: 3,
        why: r`That is hysteresis from a subcritical bifurcation. In the overlap region the state depends on history. In a supercritical pitchfork the plate would flatten at the same load at which it buckled.`,
      },
    ],
    leadsTo: r`When the thing that appears is an oscillation, you have a Hopf bifurcation and a limit cycle. A chain of bifurcations leads to chaos in iterated maps, and phase transitions are close relatives.`,
  },

  'phase-plane': {
    hook: r`Foxes and rabbits, a swinging pendulum and a love affair can all be drawn as arrows on a sheet of paper, and the drawing tells you how each one ends.`,
    summary: r`With two variables, the state is a point in a plane and the equations give it a velocity at every place. Trajectories follow these arrows and never cross. Near a fixed point the arrows look like those of a linear system, so the eigenvalues of a $2\times2$ matrix tell you whether nearby states fall in, fly out, spiral or circle. Sketching the fixed points and connecting them gives a map of everything the system can do.`,
    concepts: [
      { title: 'Portraits, not formulas', body: r`For a pendulum, put angle across and angular velocity up. Closed loops near the bottom are swings and wavy lines far from the axis are full rotations. The curve dividing them is called the separatrix.` },
      { title: 'Nodes, spirals, saddles', body: r`Two negative real eigenvalues pull everything straight in, a stable node. A complex pair with negative real part spirals in. One of each sign gives a saddle: in along one line, out along another.` },
      { title: 'Linearization', body: r`Zoom in on a fixed point until curves look straight. The matrix of partial derivatives there, the Jacobian, decides the local picture unless an eigenvalue has zero real part.` },
      { title: 'Nullclines', body: r`Draw the curve where $\dot x = 0$ and the one where $\dot y = 0$. Fixed points lie where they cross, and between them you know which way the arrows point.` },
      { title: 'Basins of attraction', body: r`When two species compete for the same grass, either may win, depending on the starting numbers. The border between the two outcomes is a trajectory that runs into a saddle.` },
    ],
    equations: [
      { tex: r`\dot x = f(x,y),\qquad \dot y = g(x,y)`, label: 'Two coupled equations define an arrow at every point of the plane', vars: r`$x$, $y$ the state variables; $f$, $g$ smooth functions without explicit time` },
      { tex: r`J = \begin{pmatrix}\partial f/\partial x & \partial f/\partial y\\ \partial g/\partial x & \partial g/\partial y\end{pmatrix}_{(x^*,\,y^*)}`, label: 'The Jacobian: the linear system seen close up', vars: r`evaluated at the fixed point $(x^*, y^*)$; small displacements $\mathbf u$ obey $\dot{\mathbf u} \approx J\mathbf u$` },
      { tex: r`\lambda = \frac{\tau \pm \sqrt{\tau^2 - 4\Delta}}{2}`, label: 'Eigenvalues from two numbers, which classify the fixed point', vars: r`$\tau$ trace and $\Delta$ determinant of $J$. $\Delta < 0$: saddle. $\Delta > 0$, $\tau < 0$: stable. $\Delta > 0$, $\tau > 0$: unstable. Spirals if $\tau^2 < 4\Delta$ and $\tau \ne 0$` },
    ],
    misconception: r`A curve in the phase plane can look like the path of an object through space. It is not. For a mass on a spring the plane has position on one axis and velocity on the other, and the ellipse it traces describes motion along a single straight line. Time does not appear on either axis; it shows only in how fast the point moves.`,
    quiz: [
      {
        q: r`At a fixed point the Jacobian has $\tau = -2$ and $\Delta = 5$. What is it?`,
        choices: [r`A stable node`, r`A saddle`, r`A stable spiral`, r`An unstable spiral`],
        answer: 2,
        why: r`$\tau^2 - 4\Delta = 4 - 20 < 0$, so $\lambda = -1 \pm 2i$. The complex part makes it circle and the negative real part draws it in. A saddle would need $\Delta < 0$.`,
      },
      {
        q: r`A fixed point has eigenvalues $-3$ and $+0.1$. You start very near it, at a randomly chosen point. What happens eventually?`,
        choices: [r`It moves away, because of the positive eigenvalue`, r`It falls in, because $-3$ is much larger in size than $0.1$`, r`It circles around the point`, r`It stays where it is`],
        answer: 0,
        why: r`This is a saddle. The part along the $-3$ direction dies out quickly, but any trace of the other direction grows as $e^{0.1t}$ and wins in the end. Stability requires every eigenvalue to have a negative real part.`,
      },
      {
        q: r`Linearizing a nonlinear system at a fixed point gives purely imaginary eigenvalues. What can you conclude about nearby motion?`,
        choices: [r`Nearby orbits are closed loops, as in the linear system`, r`The point is unstable`, r`The point is a saddle`, r`Not enough: neglected terms may make it spiral`],
        answer: 3,
        why: r`A centre is a borderline case, so the smallest nonlinear term can tip it. You need another argument, such as a conserved energy, to show that the loops really close.`,
      },
    ],
    leadsTo: r`Closed loops that attract their neighbours are limit cycles. A third variable gives trajectories room to weave past each other, which makes the Lorenz system and chaos possible.`,
  },

  'limit-cycles': {
    hook: r`Your heart beats at a steady rhythm without being told to, and after being disturbed it goes back to the same beat.`,
    summary: r`Some systems keep themselves oscillating. They take in energy when the swing is small and lose it when the swing is large, so they settle at an amplitude and rhythm of their own whatever the start. In the phase plane this is an isolated closed loop that neighbouring trajectories spiral onto. Such loops can only exist in nonlinear systems, and they are typically born when a parameter passes a Hopf bifurcation.`,
    concepts: [
      { title: 'Isolated loops', body: r`A frictionless pendulum has a closed orbit for every energy, and a push moves it to a different one for good. A limit cycle stands alone, and after a push the system returns to it.` },
      { title: 'Van der Pol oscillator', body: r`First studied in vacuum-tube circuits in the 1920s. Its damping is negative for $|x| < 1$ and positive beyond, so it grows from almost nothing and settles at an amplitude close to 2.` },
      { title: 'Relaxation oscillations', body: r`With strong nonlinearity the motion is a slow build-up followed by a sudden release, over and over. A dripping tap, a squeaking door and a firing nerve all look like this.` },
      { title: 'Hopf bifurcation', body: r`A stable spiral weakens as a parameter is changed, then becomes an unstable one, and a small loop appears around it. This is how a microphone too near its loudspeaker begins to howl.` },
      { title: 'Poincaré-Bendixson', body: r`If a trajectory in the plane is trapped in a bounded region with no fixed points in it, it must approach a closed orbit. So two-variable flows can settle or cycle but can never be chaotic.` },
    ],
    equations: [
      { tex: r`\ddot x + \mu(x^2 - 1)\dot x + x = 0`, label: 'Van der Pol oscillator: friction that changes sign', vars: r`$x$ displacement (scaled, no units); $\mu > 0$ strength of the nonlinear damping; time is scaled so that the small-$\mu$ period is about $2\pi$` },
      { tex: r`\dot\rho = \rho(1 - \rho^2),\qquad \dot\theta = 1`, label: 'The simplest limit cycle, written in polar coordinates', vars: r`$\rho$ distance from the origin; $\theta$ angle (rad); every start except $\rho = 0$ ends on the circle $\rho = 1$` },
      { tex: r`\dot\rho = \mu\rho - \rho^3,\qquad \dot\theta = \omega`, label: 'Supercritical Hopf bifurcation: a cycle grows from zero', vars: r`for $\mu < 0$ the origin attracts; for $\mu > 0$ there is a stable cycle of radius $\sqrt\mu$; $\omega$ angular frequency (rad/s)` },
    ],
    misconception: r`Any repeating motion is easily called a limit cycle. A planet or an ideal pendulum repeats, but nothing draws it back if it is disturbed. It just repeats a slightly different orbit. What defines a limit cycle is that nearby trajectories are not closed: they spiral towards it or away from it.`,
    quiz: [
      {
        q: r`You give a small extra push to a running pendulum clock and to a frictionless pendulum. Both were swinging with the same amplitude. What happens after a long time?`,
        choices: [r`Both return to the old amplitude`, r`Both keep the new amplitude`, r`The clock returns to the old amplitude and the frictionless pendulum keeps the new one`, r`The frictionless pendulum returns to the old amplitude and the clock keeps the new one`],
        answer: 2,
        why: r`The clock has a drive that balances friction at only one amplitude, which makes that swing a limit cycle. The ideal pendulum has a closed orbit at every energy and no reason to prefer the first. The clock's timing, though, may stay shifted.`,
      },
      {
        q: r`Why can a linear system such as $\ddot x + b\dot x + kx = 0$ never have a limit cycle?`,
        choices: [r`Linear systems always decay to zero`, r`Scaling any closed orbit gives another, so none is isolated`, r`Linear systems cannot oscillate`, r`A cycle that attracts its neighbours would violate conservation of energy`],
        answer: 1,
        why: r`Multiply a solution by 1.01 and it is still a solution, right beside the first and just as closed. A system must be nonlinear to prefer a particular amplitude. With $b = 0$ a linear system certainly oscillates.`,
      },
      {
        q: r`A van der Pol oscillator with $\mu = 0.1$ is started at $x = 0.01$, at rest. What does it do?`,
        choices: [r`Its oscillations grow until the amplitude is about 2`, r`It decays to zero, because the start is so small`, r`It oscillates at amplitude 0.01 forever`, r`Its oscillations grow without limit`],
        answer: 0,
        why: r`For small $x$ the damping term is negative and feeds in energy. Once $|x|$ exceeds 1 for part of the cycle, that part removes energy. The two balance at an amplitude near 2.`,
      },
    ],
    leadsTo: r`Give the system a third dimension and the orbit may never close at all: that is the Lorenz system. Lasers are limit-cycle oscillators for light, kept going by a balance of gain and loss.`,
  },

  lorenz: {
    hook: r`Weather forecasts are useful for about ten days and nearly worthless after three weeks, and better computers alone will not change that by much.`,
    summary: r`In 1963 Edward Lorenz studied three simple equations inspired by rising warm air. They contain no randomness, yet the solution never settles and never repeats, and two starting points that differ in the sixth decimal place soon do completely different things. The motion is still not without order: it stays on a butterfly-shaped object, a strange attractor. This combination, fixed rules, bounded motion that never repeats, and extreme sensitivity to the start, is what chaos means.`,
    concepts: [
      { title: 'Sensitive dependence', body: r`Nearby trajectories separate exponentially on average, until they are as far apart as the attractor allows. Every tenfold improvement in your starting data buys the same fixed extra time of forecast.` },
      { title: 'Lyapunov exponent', body: r`The rate $\lambda$ of that separation. For Lorenz's standard values it is about 0.9 per unit of time, so errors grow tenfold in about 2.6 units. A positive one is the mark of chaos.` },
      { title: 'Strange attractor', body: r`Almost every starting point is drawn to the same set of zero volume, and once there they wander over it for ever without repeating. You cannot say where on it the system will be, only that it will be on it.` },
      { title: 'Stretch and fold', body: r`Like kneading dough: stretching pulls neighbours apart, folding keeps the whole within bounds. Two dots of colouring placed side by side soon have nothing to do with each other.` },
      { title: 'Prediction of a kind', body: r`Individual paths are lost quickly, but averages are robust. That is why climate, the statistics of weather, can be studied far beyond the range of any forecast.` },
    ],
    equations: [
      { tex: r`\dot x = \sigma(y - x),\quad \dot y = rx - y - xz,\quad \dot z = xy - bz`, label: 'The Lorenz equations', vars: r`$x$ rate of convection, $y$ and $z$ temperature differences (all scaled, no units); $\sigma$ Prandtl number, $r$ Rayleigh number divided by its critical value, $b$ a shape factor; the classic choice is $\sigma = 10$, $r = 28$, $b = 8/3$` },
      { tex: r`|\delta(t)| \sim |\delta_0|\,e^{\lambda t}`, label: 'Small differences grow exponentially, while they remain small', vars: r`$\delta_0$ initial separation of two trajectories; $\delta(t)$ separation later; $\lambda$ largest Lyapunov exponent (1/time)` },
      { tex: r`t_{\text{horizon}} \sim \frac1\lambda\ln\frac{a}{|\delta_0|}`, label: 'How long a forecast stays useful', vars: r`$a$ the error you are willing to accept; $|\delta_0|$ uncertainty of the starting state` },
    ],
    misconception: r`"Chaotic means random." Nothing in the Lorenz equations is left to chance: start twice from exactly the same numbers with the same program and you get exactly the same path. What is lost is the practical ability to predict, because no measurement is exact and any error, however tiny, grows.`,
    quiz: [
      {
        q: r`For a system with $\lambda = 0.9$ per day, you improve your starting measurements by a factor of 1000. How much longer is your forecast useful?`,
        choices: [r`1000 times longer`, r`About 8 days longer`, r`About 900 days longer`, r`No longer at all`],
        answer: 1,
        why: r`The gain is $\ln(1000)/\lambda = 6.9/0.9 \approx 7.7$ days, whatever it was before. Because errors grow exponentially, better data adds time instead of multiplying it.`,
      },
      {
        q: r`Two runs of the Lorenz equations start $10^{-8}$ apart. After a long time, how do they compare?`,
        choices: [r`They are $10^{-8}$ apart, as at the start`, r`They are infinitely far apart`, r`They have both settled at the same fixed point`, r`They are in unrelated places on the same attractor`],
        answer: 3,
        why: r`Exponential separation stops when the distance reaches the size of the attractor, since both trajectories are confined to it. Their long-term averages agree even though their positions do not.`,
      },
      {
        q: r`Volumes of states in the Lorenz system shrink steadily, yet neighbouring trajectories fly apart. How can both be true?`,
        choices: [r`Volumes shrink strongly in one direction while stretching in another`, r`The equations are only approximate`, r`Volumes shrink at first, then grow again once the trajectories have separated`, r`Rounding errors in the computer push trajectories apart`],
        answer: 0,
        why: r`A small ball of states becomes a long, extremely thin ribbon. Contraction in thickness beats the stretching in length, so the volume tends to zero, while two points along the ribbon move apart.`,
      },
    ],
    leadsTo: r`Slice through the attractor and its layers turn out to be a fractal. Lorenz himself reduced it to an iterated map, the simplest setting in which to understand chaos.`,
  },

  maps: {
    hook: r`Type a number between 0 and 1 into a calculator, work out $4x(1-x)$ again and again, and a formula a child could use will produce numbers that look random.`,
    summary: r`A map takes a number and gives back the next one: this year's insect population determines next year's. The logistic map $x_{n+1} = rx_n(1 - x_n)$ settles to one value when $r$ is small. As $r$ rises it starts to alternate between two values, then four, then eight, and beyond $r \approx 3.57$ it can become chaotic. The doublings come faster and faster in a fixed ratio, and that ratio is the same for a huge range of different systems.`,
    concepts: [
      { title: 'Cobwebs', body: r`Draw the curve and the diagonal $y = x$. Go vertically to the curve and horizontally to the diagonal, and repeat. The staircase or web you get shows at once whether the sequence settles.` },
      { title: 'Slope at the fixed point', body: r`A small error is multiplied by the slope at each step. It dies out only if the slope lies between $-1$ and $1$. A negative slope makes the values land alternately on either side.` },
      { title: 'Period doubling', body: r`For the logistic map the slope at the fixed point reaches $-1$ at $r = 3$. The single value gives way to a cycle of two, which in turn doubles at $r \approx 3.449$, then at 3.544.` },
      { title: "Feigenbaum's constant", body: r`Each interval between doublings is about 4.669 times shorter than the one before. The same number has been measured in heated liquids and electronic circuits.` },
      { title: 'Windows of order', body: r`Inside the chaotic range there are stretches of calm. Near $r = 3.83$ the logistic map settles into a cycle of exactly three values, and then doubles its way back to chaos.` },
    ],
    equations: [
      { tex: r`x_{n+1} = r\,x_n(1 - x_n)`, label: 'The logistic map: growth with a limit, one generation at a time', vars: r`$x_n$ population in generation $n$ as a fraction of the largest possible, 0 to 1; $r$ growth parameter, 0 to 4` },
      { tex: r`x^* = f(x^*),\qquad |f'(x^*)| < 1`, label: 'A fixed point of a map, and the condition for it to be stable', vars: r`$f$ the map; $x^*$ fixed point. For the logistic map $x^* = 1 - 1/r$ and $f'(x^*) = 2 - r$, so it is stable for $1 < r < 3$` },
      { tex: r`\delta = \lim_{n\to\infty}\frac{r_n - r_{n-1}}{r_{n+1} - r_n} = 4.669\dots`, label: 'The universal rate at which doublings crowd together', vars: r`$r_n$ value of $r$ at which a cycle of length $2^n$ first appears` },
    ],
    misconception: r`"A complicated result must have a complicated cause." The logistic map is one line of school algebra, yet it produces steady states, cycles of any length and chaos. Irregular data from an insect population may not need an irregular environment to explain it. The reverse error, seeing chaos in every wobble, is just as common, since real data are noisy too.`,
    quiz: [
      {
        q: r`For $r = 2.5$, where does the logistic map settle, starting from $x_0 = 0.1$?`,
        choices: [r`0.4`, r`0`, r`0.6`, r`It alternates between two values`],
        answer: 2,
        why: r`Setting $x = 2.5x(1 - x)$ gives $x = 1 - 1/2.5 = 0.6$. The slope there is $2 - 2.5 = -0.5$, less than 1 in size, so it is stable. The other fixed point, 0, has slope 2.5 and repels.`,
      },
      {
        q: r`The first doublings of the logistic map come at $r = 3$ and $r \approx 3.449$. Using Feigenbaum's constant, about where should the next one be?`,
        choices: [r`3.54`, r`3.90`, r`3.67`, r`3.45`],
        answer: 0,
        why: r`The gap of 0.449 should shrink by about 4.67 to roughly 0.096, giving $3.449 + 0.096 \approx 3.545$. The true value is 3.544. The ratio is exact only in the limit, but it already works well here.`,
      },
      {
        q: r`A one-dimensional flow $\dot x = f(x)$ can never oscillate, but a one-dimensional map can even be chaotic. Why the difference?`,
        choices: [r`Maps have more variables hidden inside them`, r`Maps are always nonlinear and flows are not`, r`Maps include random rounding`, r`A map jumps, so it can hop over a fixed point without passing through it`],
        answer: 3,
        why: r`A flow must move continuously along the line and cannot cross a point where its velocity is zero. A map lands on the other side in one step, and nothing prevents it from hopping back.`,
      },
    ],
    leadsTo: r`The bifurcation diagram of the logistic map repeats itself at smaller and smaller scales, which leads to fractals. The idea that details do not matter near a limit returns in renormalization.`,
  },

  fractals: {
    hook: r`The west coast of Britain has no definite length: measure it with a shorter ruler and it gets longer, with no sign of settling down.`,
    summary: r`A fractal shows structure at every scale, however far you zoom in. For many fractals you can define a dimension by asking how the number of pieces needed to cover them grows as the pieces shrink, and the answer need not be a whole number. Chaotic systems make fractals naturally: endless stretching and folding turns their attractors into infinitely many thin layers.`,
    concepts: [
      { title: 'Similarity dimension', body: r`Cut a square into pieces 3 times smaller and you get $3^2 = 9$. The Koch curve gives 4 pieces at that scale, so its dimension is $\ln4/\ln3 \approx 1.26$: more than a line, less than a surface.` },
      { title: 'Cantor set', body: r`Remove the middle third of a line, then of each remaining piece, for ever. What is left has zero length and yet as many points as the whole line. Its dimension is about 0.63.` },
      { title: 'Box counting', body: r`Cover an object with boxes of side $\epsilon$ and count them. Plot $\ln N$ against $\ln(1/\epsilon)$, and the slope is the dimension. It works for coastlines, clouds and attractors.` },
      { title: 'Layers in an attractor', body: r`Pastry is rolled and folded into hundreds of layers. The same process repeated without end gives a strange attractor, whose cross-section looks like a Cantor set.` },
      { title: 'Dimension of chaos', body: r`The Lorenz attractor has dimension about 2.06. It is nearly a surface, but a true surface would force trajectories to cross, so it has to be slightly more.` },
      { title: 'Limits in nature', body: r`Real ferns and coastlines repeat over a few powers of ten, then stop. At the scale of atoms, or of the whole object, the pattern ends. A mathematical fractal never does.` },
    ],
    equations: [
      { tex: r`d = \frac{\ln m}{\ln s}`, label: 'Dimension of an exactly self-similar shape', vars: r`$m$ number of copies the shape is made of; $s$ factor by which each copy is smaller than the whole` },
      { tex: r`d = \lim_{\epsilon\to0}\frac{\ln N(\epsilon)}{\ln(1/\epsilon)}`, label: 'Box dimension, for shapes that are not exactly self-similar', vars: r`$N(\epsilon)$ smallest number of boxes of side $\epsilon$ that cover the shape` },
      { tex: r`L(\epsilon) \propto \epsilon^{\,1-d}`, label: 'Measured length of a rough curve grows as the ruler shrinks', vars: r`$\epsilon$ ruler length (m); $L$ measured length; $d$ dimension of the curve, between 1 and 2` },
    ],
    misconception: r`Fractal is often taken to mean "looks the same when magnified". A straight line does that too, and it is not a fractal. Many true fractals, such as coastlines and most strange attractors, repeat only in a statistical sense or not exactly at all. What they share is detail at every scale and, usually, a dimension that is not a whole number.`,
    quiz: [
      {
        q: r`The Sierpinski carpet is made by dividing a square into 9 equal squares, removing the middle one, and repeating for each of those left. What is its dimension?`,
        choices: [r`2`, r`About 1.89`, r`About 1.26`, r`About 2.67`],
        answer: 1,
        why: r`It consists of 8 copies of itself, each 3 times smaller: $\ln8/\ln3 \approx 1.89$. Its area is zero, because each step keeps only $8/9$ of what was there. The value 2.67 comes from dividing 8 by 3.`,
      },
      {
        q: r`You measure a Koch curve ($d \approx 1.26$) first with a ruler of length $\epsilon$ and then with one three times shorter. How does the measured length change?`,
        choices: [r`It grows by a factor of $4/3$`, r`It stays the same`, r`It triples`, r`It quadruples`],
        answer: 0,
        why: r`The shorter ruler fits 4 times as often as before but each step is only $1/3$ as long. This happens again at every further refinement, so the length has no limit. Quadrupling counts the steps and forgets that they are shorter.`,
      },
      {
        q: r`The strange attractor of a three-variable system has dimension 2.06. What does this say about it?`,
        choices: [r`The measurement is wrong, since dimensions are whole numbers`, r`It fills about 6% of the space around it`, r`It has zero volume but more structure than any smooth surface`, r`It consists of 2.06 separate loops`],
        answer: 2,
        why: r`Any set with dimension below 3 has zero volume, and a smooth surface has dimension exactly 2. The extra 0.06 reflects the infinitely many closely packed layers. A dimension is not a percentage of space filled.`,
      },
    ],
    leadsTo: r`Clusters in the Ising model are fractal at the critical temperature, and renormalization is the study of what stays the same as you zoom. Fractal boundaries also turn up in the three-body problem of orbits.`,
  },
} satisfies GalaxyContent
