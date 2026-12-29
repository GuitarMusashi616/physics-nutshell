import type { GalaxyContent } from '../data/types'

const r = String.raw

export default {
  uncertainty: {
    hook: r`If you measure $g$ as 9.7 m/s², you cannot tell whether you have confirmed the textbook or contradicted it until you know how far off you might be.`,
    summary: r`Every measurement comes with a range, usually written as a best value plus or minus a standard deviation. Random errors scatter your readings and shrink when you average; systematic errors shift every reading the same way and do not. When a result is calculated from several measured quantities, independent uncertainties combine like the sides of a right triangle, so the largest one usually dominates.`,
    concepts: [
      { title: 'Random and systematic', body: r`Reaction time makes a stopwatch reading scatter. A watch that runs 1% slow shifts them all. Repeating the measurement reveals the first kind and tells you nothing about the second.` },
      { title: 'Averaging helps slowly', body: r`The uncertainty of a mean is the scatter divided by $\sqrt N$. Four times as many readings buys a factor of 2, and a hundred times as many buys a factor of 10.` },
      { title: 'Adding in quadrature', body: r`Two independent uncertainties of 3 mm and 4 mm combine to 5 mm, not 7, because it is unlikely that both are at their worst in the same direction at once.` },
      { title: 'Powers multiply', body: r`If you square a quantity, its percentage uncertainty doubles. A 2% uncertainty in the radius of a ball becomes 6% in its volume.` },
      { title: 'Comparing two results', body: r`Divide the difference by its combined uncertainty. Below about 2 is unremarkable. If the uncertainties are honest and Gaussian, a gap above 3 happens by chance only about 0.3% of the time.` },
    ],
    equations: [
      { tex: r`\sigma_{\bar x} = \frac{\sigma_x}{\sqrt N}`, label: 'The mean of many readings is better known than any one of them', vars: r`$\sigma_x$ standard deviation of single readings; $N$ number of independent readings; $\sigma_{\bar x}$ standard deviation of the mean` },
      { tex: r`\delta q = \sqrt{\left(\frac{\partial q}{\partial x}\delta x\right)^2 + \left(\frac{\partial q}{\partial y}\delta y\right)^2}`, label: 'How uncertainties in the inputs feed into a calculated result', vars: r`$q(x,y)$ the calculated quantity; $\delta x$, $\delta y$ small, independent, random uncertainties, in the units of $x$ and $y$` },
      { tex: r`q = \frac{x^a}{y^b}\;\Rightarrow\;\frac{\delta q}{|q|} = \sqrt{\left(a\frac{\delta x}{x}\right)^2 + \left(b\frac{\delta y}{y}\right)^2}`, label: 'For products and powers, work in percentages', vars: r`$a$, $b$ fixed exponents; $\delta x/x$ fractional uncertainty, with no units` },
    ],
    misconception: r`"Take enough readings and you can make the uncertainty as small as you like." Averaging only beats down the random part. A thousand readings from a ruler whose first millimetre has worn away agree beautifully on the wrong answer. At some point the effort is better spent hunting for the systematic error.`,
    quiz: [
      {
        q: r`You find $g = 4\pi^2L/T^2$ from a pendulum, with $L$ known to 1% and $T$ to 2%, independently. What is the uncertainty in $g$?`,
        choices: [r`About 2.2%`, r`About 4.1%`, r`3%`, r`5%`],
        answer: 1,
        why: r`$T$ is squared, so it contributes $2\times 2\% = 4\%$. Combined with 1% in quadrature, $\sqrt{1^2 + 4^2} \approx 4.1\%$. The answer 2.2% forgets the square, and 5% adds the contributions directly.`,
      },
      {
        q: r`After 25 readings the uncertainty of your mean is 0.4 ms. How many readings in total do you need to bring it down to 0.2 ms?`,
        choices: [r`50`, r`250`, r`625`, r`100`],
        answer: 3,
        why: r`Halving the uncertainty takes four times the data, because it falls as $1/\sqrt N$. That makes 100 readings, or 75 more.`,
      },
      {
        q: r`One group reports $9.76 \pm 0.03$ m/s² and another $9.85 \pm 0.04$ m/s², both one standard deviation. How well do they agree?`,
        choices: [r`They differ by 1.8 standard deviations, which is not strong evidence of a conflict`, r`They clearly disagree, because the error bars do not overlap`, r`They disagree at 3 standard deviations`, r`They agree perfectly, since their average is close to 9.81`],
        answer: 0,
        why: r`The difference is 0.09 and its uncertainty is $\sqrt{0.03^2 + 0.04^2} = 0.05$, so the gap is 1.8 standard deviations. One-sigma bars that just miss each other are common between perfectly good measurements.`,
      },
    ],
    leadsTo: r`Fitting models to data uses uncertainties to weigh each point. The $1/\sqrt N$ law returns in Monte Carlo methods, and again in thermal physics, where it explains why the fluctuations of $10^{23}$ particles go unnoticed.`,
  },

  'data-fitting': {
    hook: r`Fitting a curve is how raw readings become a physical constant, and how you find out that your theory is missing something.`,
    summary: r`To fit a model, adjust its parameters until the squared distances between data and model, each measured in units of that point's uncertainty, add up to as little as possible. The minimum value of that sum, $\chi^2$, is also a verdict: for a good model with honest error bars it comes out close to the number of data points minus the number of parameters. The leftover differences, called residuals, show where and how a model fails.`,
    concepts: [
      { title: 'Least squares', body: r`Squaring the misses makes large ones count heavily and gives equations you can solve. It is also the most probable answer if the errors are independent and Gaussian.` },
      { title: 'Chi-squared', body: r`Each good data point should miss by about one error bar and add about 1 to $\chi^2$. With 22 points and a straight line, expect about $22 - 2 = 20$.` },
      { title: 'Read the residuals', body: r`Plot data minus model. Random scatter about zero is what you want. A smile, a slope or a ripple is physics you left out.` },
      { title: 'Linear in the parameters', body: r`$y = a + bx + cx^2$ counts as a linear fit, because $a$, $b$ and $c$ enter linearly. Such fits have one exact solution by matrix algebra; others need a starting guess and a search.` },
      { title: 'Overfitting', body: r`A polynomial of degree 9 passes through any 10 points (with different $x$ values) and predicts nothing useful between them. Extra parameters never raise the best $\chi^2$, so judge by $\chi^2$ per degree of freedom or by data you held back.` },
    ],
    equations: [
      { tex: r`\chi^2 = \sum_{i=1}^{N}\left[\frac{y_i - f(x_i;\,\mathbf a)}{\sigma_i}\right]^2`, label: 'Total misfit, measured in error bars', vars: r`$y_i$ measured value at $x_i$; $f$ the model; $\mathbf a$ its parameters; $\sigma_i$ standard uncertainty of point $i$, same units as $y_i$; $N$ number of points` },
      { tex: r`\frac{\chi^2_{\min}}{\nu} \approx 1,\qquad \nu = N - p`, label: 'What a good fit looks like', vars: r`$\nu$ degrees of freedom; $p$ number of fitted parameters. Typical spread of $\chi^2/\nu$ about 1 is $\sqrt{2/\nu}$` },
      { tex: r`\mathbf a = (X^{T}WX)^{-1}X^{T}W\mathbf y`, label: 'The best parameters of a linear fit, in one step', vars: r`$X$ matrix whose columns are the basis functions evaluated at each $x_i$; $W$ diagonal matrix of weights $1/\sigma_i^2$; $\mathbf y$ the data. The matrix $(X^TWX)^{-1}$ holds the variances and covariances of $\mathbf a$` },
    ],
    misconception: r`A correlation coefficient close to 1 is often taken as proof that a straight line is the right model. It only says that $y$ rises steadily with $x$. Gently curved data can give $R^2 = 0.99$ while the residuals trace out an obvious arch. Look at the residuals before believing the number.`,
    quiz: [
      {
        q: r`A fit gives $\chi^2/\nu = 0.05$ with 30 degrees of freedom. What is the most likely explanation?`,
        choices: [r`The model is exceptionally accurate`, r`The model has too few parameters`, r`The error bars have been overestimated`, r`The data contain a large systematic shift`],
        answer: 2,
        why: r`Points should miss the model by about one error bar. Here they miss by about $\sqrt{0.05} \approx 0.2$ of one, far too close for chance, so the stated error bars are probably four or five times too big. A fit can be too good.`,
      },
      {
        q: r`A straight-line fit gives $\chi^2/\nu \approx 4$, and the residuals are positive at both ends and negative in the middle. What should you try first?`,
        choices: [r`Add a term that allows curvature`, r`Double the error bars so that $\chi^2/\nu$ becomes 1`, r`Remove the points with the largest residuals`, r`Take many more readings and refit the line`],
        answer: 0,
        why: r`A smooth pattern in the residuals means the shape of the model is wrong, not that the points are noisy. Inflating errors or deleting points hides the evidence, and more data would only make the misfit clearer.`,
      },
      {
        q: r`You fit $y = Ae^{-t/\tau}$ by plotting $\ln y$ against $t$. Every $y$ has the same absolute uncertainty. How should the points be weighted in the straight-line fit?`,
        choices: [r`Equally, since the uncertainties in $y$ are equal`, r`Late points should count less, because $\ln y$ is more uncertain when $y$ is small`, r`Late points should count more, because the decay is nearly over`, r`No weighting is needed, since a logarithm removes the errors`],
        answer: 1,
        why: r`Propagating the error gives $\delta(\ln y) = \delta y/y$, which grows as $y$ shrinks. With equal weights, a few noisy points in the tail can drag the slope badly.`,
      },
    ],
    leadsTo: r`Reading spectra in astrophysics, extracting lifetimes in nuclear physics and nearly every experimental paper rest on this. Fitting with many parameters leads on to Monte Carlo methods for exploring them.`,
  },

  'numerical-odes': {
    hook: r`Three stars orbiting each other have no general formula for their motion that you could practically use, but a computer can follow them step by step.`,
    summary: r`If you know the state of a system now and the rule for how it changes, you can take a small step forward in time and repeat. Methods differ in how cleverly they estimate the average rate over the step. Fourth-order Runge-Kutta is the accurate all-rounder, while the leapfrog method is less precise per step but keeps energy in check over very long runs.`,
    concepts: [
      { title: 'State and slope', body: r`Rewrite Newton's second-order law as two first-order ones, for position and velocity. The pair $(x, v)$ is the state, and the forces give its rate of change.` },
      { title: 'Euler steps', body: r`Use the slope at the start of the interval for the whole interval. It is easy to understand but always a little out of date, and halving the step only halves the error.` },
      { title: 'Runge-Kutta', body: r`RK4 samples the slope four times: at the start, twice near the middle and at the end, then blends them. Halving the step cuts the final error by about 16.` },
      { title: 'Leapfrog', body: r`Positions and velocities take turns, each updated from the other's midpoint. The method is reversible in time, and its energy error wobbles instead of growing.` },
      { title: 'Stiffness', body: r`If one part of a problem changes very fast, simple methods need tiny steps to stay stable even after that part has died away. Implicit methods, which solve for the new state, avoid this.` },
      { title: 'Check yourself', body: r`Test on a problem with a known answer, watch conserved quantities, and rerun with half the step. If the result moves noticeably, it was not finished.` },
    ],
    equations: [
      { tex: r`\mathbf y_{n+1} = \mathbf y_n + h\,\mathbf f(\mathbf y_n, t_n)`, label: "Euler's method: follow the current slope", vars: r`$\mathbf y$ the state, such as $(x, v)$; $\mathbf f$ its rate of change; $h$ time step (s); $n$ step number` },
      { tex: r`v_{n+1/2} = v_n + \tfrac h2 a(x_n),\quad x_{n+1} = x_n + h\,v_{n+1/2},\quad v_{n+1} = v_{n+1/2} + \tfrac h2 a(x_{n+1})`, label: 'Leapfrog (velocity Verlet): half kick, drift, half kick', vars: r`$x$ position (m); $v$ velocity (m/s); $a(x)$ acceleration, depending on position only (m/s²)` },
      { tex: r`\text{final error} \propto h^p`, label: 'What the order of a method buys you', vars: r`$p$ the order: 1 for Euler, 2 for leapfrog, 4 for RK4; holds for smooth problems and small enough $h$` },
    ],
    misconception: r`"The smaller the step, the better the answer." Up to a point. A computer keeps about 16 digits, and every step adds a little rounding error. With steps small enough, the rounding from billions of additions outweighs the improvement, and the run also takes forever. A better method usually helps more than a smaller step.`,
    quiz: [
      {
        q: r`You halve the time step in an RK4 calculation of a smooth orbit. By about what factor does the error at a fixed final time shrink?`,
        choices: [r`2`, r`4`, r`8`, r`16`],
        answer: 3,
        why: r`RK4 is fourth order, so the final error scales as $h^4$ and $2^4 = 16$. The error in one step falls by 32, but you take twice as many steps.`,
      },
      {
        q: r`You simulate a frictionless mass on a spring with the plain Euler method, updating position and velocity together. What happens to the amplitude over many cycles?`,
        choices: [r`It stays constant, since there is no friction`, r`It steadily grows`, r`It steadily shrinks`, r`It rises and falls about the true value`],
        answer: 1,
        why: r`Each step moves along the tangent to the circle in phase space, and a tangent always lands outside the circle. The energy is multiplied by $1 + (\omega h)^2$ at every step. The energy gain comes from the method, not the physics.`,
      },
      {
        q: r`You want to follow a planetary system for a hundred million orbits. Why might you prefer leapfrog to RK4 at a similar step size?`,
        choices: [r`Its energy error stays bounded instead of slowly building up`, r`It is more accurate over any single step`, r`It has no error for inverse-square forces`, r`It works without computing the forces`],
        answer: 0,
        why: r`Over one step RK4 is far more accurate, but its tiny energy errors drift in one direction and accumulate. Leapfrog respects the structure of mechanics, so its orbits keep roughly the right size, although the position along the orbit does slip.`,
      },
    ],
    leadsTo: r`The same stepping idea applied to every point of a grid gives you simulations of fields. It is also how the Lorenz system was discovered to be chaotic, and why Hamiltonian mechanics matters to programmers.`,
  },

  'monte-carlo': {
    hook: r`Some sums have more terms than there are atoms in the universe, and yet a few million well-chosen random samples can give you the answer to three digits.`,
    summary: r`Monte Carlo methods answer questions by sampling at random and averaging. The error falls as one over the square root of the number of samples, which is slow, but it does so whether the problem has 2 dimensions or 2 million. When only a small part of the possibilities matters, as in thermal physics, the Metropolis method takes a random walk that visits each state as often as nature would.`,
    concepts: [
      { title: 'Integrate by throwing darts', body: r`Scatter points over a square and count those within the inscribed circle. The fraction tends to $\pi/4$. With 10,000 points you can expect $\pi$ to within about 0.02.` },
      { title: 'The square-root law', body: r`Ten times the precision costs a hundred times the samples. A faster computer does not change that scaling, but reducing the spread of what you average helps directly.` },
      { title: 'Many dimensions', body: r`A grid of 10 points per axis needs $10^{20}$ evaluations in 20 dimensions. Random samples do not care how many axes there are, which is why they win for many-particle problems.` },
      { title: 'Importance sampling', body: r`Sample more often where the function is large and divide by the extra weight. You spend effort where it counts and leave the average unchanged.` },
      { title: 'The Metropolis walk', body: r`Propose a small change. If it lowers the energy, accept it; if it raises the energy by $\Delta E$, accept it with probability $e^{-\Delta E/kT}$. In the long run states appear with Boltzmann probabilities.` },
      { title: 'Neighbours are not new', body: r`Successive states in a random walk are alike, so 1000 steps may be worth only 20 independent samples. Discard the start of the run and estimate the correlation before quoting an error.` },
    ],
    equations: [
      { tex: r`\int f\,dV \approx V\langle f\rangle \pm V\frac{\sigma_f}{\sqrt N}`, label: 'An integral is a volume times an average', vars: r`$V$ volume sampled uniformly; $\langle f\rangle$ mean of $f$ over the samples; $\sigma_f$ standard deviation of $f$; $N$ number of independent samples` },
      { tex: r`P_{\text{accept}} = \min\!\left(1,\; e^{-\Delta E/kT}\right)`, label: 'The Metropolis rule for accepting a proposed move', vars: r`$\Delta E$ energy change of the move (J); $k = 1.381\times 10^{-23}$ J/K; $T$ temperature (K); proposals must be as likely forwards as backwards` },
    ],
    misconception: r`When a Metropolis move is rejected, it feels natural to throw that step away and count only the accepted ones. That gives wrong averages. Staying put is a step too, and the current state must be counted again. That repetition is exactly how low-energy states earn their greater weight.`,
    quiz: [
      {
        q: r`A simulation with $10^4$ independent samples gives an answer good to 1%. How many samples do you need for 0.1%?`,
        choices: [r`$10^5$`, r`$2\times 10^4$`, r`$10^6$`, r`$10^8$`],
        answer: 2,
        why: r`The error goes as $1/\sqrt N$, so ten times less error needs $10^2$ times the samples, or $10^6$. The answer $10^5$ assumes the error falls in proportion to the work.`,
      },
      {
        q: r`In a Metropolis simulation, a proposed move would raise the energy by $2kT$. What should the program do?`,
        choices: [r`Accept it about 14% of the time`, r`Always reject it`, r`Accept it half the time`, r`Reject it until the system has cooled`],
        answer: 0,
        why: r`The acceptance probability is $e^{-2} \approx 0.135$. If uphill moves were always rejected the system would slide to the nearest energy minimum and stick, which describes zero temperature.`,
      },
      {
        q: r`For smooth functions the trapezoid rule has error proportional to $h^2$, and in $d$ dimensions a grid of spacing $h$ needs $N \propto h^{-d}$ points. Above how many dimensions does plain Monte Carlo improve faster with $N$?`,
        choices: [r`1`, r`4`, r`2`, r`10`],
        answer: 1,
        why: r`In terms of $N$ the grid error is $N^{-2/d}$, and Monte Carlo gives $N^{-1/2}$. The two match at $d = 4$, beyond which random sampling improves faster. A gas of 100 atoms has 300 position coordinates.`,
      },
    ],
    leadsTo: r`The Ising model in thermal and statistical physics is the classic place to use Metropolis. Particle physicists simulate their detectors this way, and quantum chemists use it to estimate electronic energies.`,
  },

  'simulating-fields': {
    hook: r`Weather forecasts, crash tests and colliding black holes all rest on one trick: chop space into cells and let each cell talk to its neighbours.`,
    summary: r`A field has a value at every point, which is too many for a computer, so we store it on a grid and replace derivatives by differences between neighbouring points. Steady problems can be solved by relaxation, letting each point settle to the average of its neighbours. Problems that change in time are marched forward in steps, and the step must be short enough or small errors grow until they swamp everything.`,
    concepts: [
      { title: 'Finite differences', body: r`The second derivative at a point is estimated from three values: left plus right minus twice the middle, over $\Delta x^2$. Halving the spacing cuts the error by about 4.` },
      { title: 'Relaxation', body: r`For Laplace's equation, replace each interior value by the mean of its neighbours and repeat. The edges stay fixed and their influence creeps inward until nothing changes.` },
      { title: 'The Courant limit', body: r`In a simple explicit scheme information moves at most one cell per time step. If the real wave covers more than that, the calculation cannot keep up, and it blows up.` },
      { title: 'The price of detail', body: r`Halve the grid spacing in 3D and you have 8 times the cells. For waves you must also halve the time step, so the job takes 16 times longer.` },
      { title: 'Other ways to chop', body: r`Finite elements use triangles or tetrahedra that fit awkward shapes such as an aircraft wing. Spectral methods store wave amplitudes instead of point values and excel when the solution is smooth.` },
    ],
    equations: [
      { tex: r`\frac{\partial^2 u}{\partial x^2} \approx \frac{u_{i+1} - 2u_i + u_{i-1}}{\Delta x^2}`, label: 'Curvature from three neighbouring values', vars: r`$u_i$ field value at grid point $i$; $\Delta x$ grid spacing (m); the error is proportional to $\Delta x^2$` },
      { tex: r`u_{i,j} \leftarrow \tfrac14\left(u_{i+1,j} + u_{i-1,j} + u_{i,j+1} + u_{i,j-1}\right)`, label: "Relaxation for Laplace's equation: become the average of your neighbours", vars: r`$i$, $j$ row and column of an interior point on a square 2D grid` },
      { tex: r`\frac{v\,\Delta t}{\Delta x} \le 1`, label: 'Stability of the standard explicit wave scheme in one dimension', vars: r`$v$ wave speed (m/s); $\Delta t$ time step (s). In $d$ dimensions with equal spacing the limit becomes $1/\sqrt d$` },
      { tex: r`\frac{D\,\Delta t}{\Delta x^2} \le \frac12`, label: 'Stability of the simplest explicit diffusion scheme in one dimension', vars: r`$D$ diffusion constant (m²/s)` },
    ],
    misconception: r`A smooth, colourful picture is easily mistaken for a correct one. A stable scheme on a coarse grid can smear a sharp front or slow a wave down and still look entirely plausible. The evidence that a simulation is right is that the answer stops changing as the grid is refined and matches a case you can solve by hand.`,
    quiz: [
      {
        q: r`You run the simplest explicit diffusion scheme in one dimension, at its stability limit. You halve $\Delta x$ and simulate the same total time. How much more work is it?`,
        choices: [r`2 times`, r`4 times`, r`16 times`, r`8 times`],
        answer: 3,
        why: r`There are twice as many points, and since $\Delta t \le \Delta x^2/2D$ you also need four times as many steps: $2\times 4 = 8$. That cost is why diffusion is often solved with implicit methods, which allow long steps.`,
      },
      {
        q: r`You simulate sound in air ($v = 343$ m/s) along a one-dimensional pipe with grid spacing 1 cm. What is the largest stable time step for the standard explicit scheme?`,
        choices: [r`About 29 µs`, r`About 3.4 ms`, r`About 0.34 µs`, r`Any step, if you accept less accuracy`],
        answer: 0,
        why: r`Sound must not cross more than one cell per step: $0.01/343 = 2.9\times 10^{-5}$ s. Going past the limit does not merely lose accuracy. Errors are multiplied at every step and the solution explodes.`,
      },
      {
        q: r`You double the time step in a heat-flow simulation. After a while neighbouring cells flip between huge positive and huge negative temperatures. What has happened?`,
        choices: [r`The material has begun to boil`, r`The grid is too coarse to show the true solution`, r`The time step is past the stability limit`, r`The computer ran out of digits`],
        answer: 2,
        why: r`Values that alternate from cell to cell and grow are the signature of instability: each cell overshoots the average of its neighbours, and the overshoot is amplified. Real diffusion can only smooth differences. Refining the grid without cutting the time step would make it worse.`,
      },
    ],
    leadsTo: r`Electronic structure calculations in quantum chemistry solve the Schrödinger equation with grids or basis functions, and Laplace's equation in electrodynamics is a good first field to relax yourself.`,
  },

  electronics: {
    hook: r`Between the thing you are measuring and the number on the screen sits a chain of circuits, and each one can quietly change the answer.`,
    summary: r`Most laboratory electronics can be understood with a few ideas. Any network of sources and resistors looks from outside like one voltage and one resistance, so connecting a meter always disturbs it a little. Capacitors make circuits that treat frequencies differently, amplifiers with feedback give a gain set by resistor values alone, and converting to digital form only works if you sample more than twice per cycle of the fastest signal present.`,
    concepts: [
      { title: 'Loading', body: r`A meter draws some current, so it becomes part of the circuit. A good instrument has an input resistance far above that of the circuit it measures, commonly 10 MΩ for a digital voltmeter.` },
      { title: 'Thévenin equivalents', body: r`However complicated a linear circuit is, from two terminals it behaves like a voltage source in series with a resistor. Two measurements, the open voltage and the short-circuit current, give you both.` },
      { title: 'RC filters', body: r`A capacitor passes fast changes and blocks slow ones. Take the output across it and high frequencies are removed; take it across the resistor and low frequencies are. The crossover is at $f_c = 1/(2\pi RC)$.` },
      { title: 'Op-amps and feedback', body: r`An op-amp multiplies the difference between its inputs by something like $10^5$. Feed the output back to the inverting input and it settles so that the inputs are almost equal, with a gain set by the resistors.` },
      { title: 'Decibels', body: r`A logarithmic scale for ratios: 20 dB is a factor of 10 in voltage and 100 in power. A chain of stages then adds up instead of multiplying.` },
      { title: 'Aliasing', body: r`Film a wheel at the wrong rate and it seems to turn backwards. In the same way, a signal sampled too slowly shows up at a false low frequency, and no later processing can tell the difference.` },
    ],
    equations: [
      { tex: r`V_{\text{out}} = V_{\text{in}}\frac{R_2}{R_1 + R_2}`, label: 'Voltage divider: resistors in series share the voltage in proportion', vars: r`$V$ voltages (V); $R_1$, $R_2$ resistances (Ω), with the output taken across $R_2$ and no current drawn from it` },
      { tex: r`\left|\frac{V_{\text{out}}}{V_{\text{in}}}\right| = \frac{1}{\sqrt{1 + (f/f_c)^2}},\qquad f_c = \frac{1}{2\pi RC}`, label: 'How an RC low-pass filter treats each frequency', vars: r`$f$ frequency (Hz); $f_c$ corner frequency (Hz), where the output is 0.71 of the input; $R$ resistance (Ω); $C$ capacitance (F)` },
      { tex: r`\frac{V_{\text{out}}}{V_{\text{in}}} = -\frac{R_f}{R_{\text{in}}}`, label: 'Gain of an inverting amplifier, set by two resistors', vars: r`$R_f$ feedback resistance (Ω); $R_{\text{in}}$ input resistance (Ω); assumes an ideal op-amp well below its bandwidth and supply limits` },
      { tex: r`f_s > 2f_{\max}`, label: 'How fast you must sample to capture a signal', vars: r`$f_s$ sampling rate (samples per second); $f_{\max}$ highest frequency present in the signal (Hz)` },
    ],
    misconception: r`It is often assumed that aliasing can be cleaned up afterwards in software. Record $\cos(2\pi ft)$ at 1000 samples per second and you get the same list of numbers for $f = 900$ Hz as for $f = 100$ Hz. The unwanted frequencies have to be removed by an analogue filter before the converter sees them.`,
    quiz: [
      {
        q: r`Two 1 MΩ resistors in series are connected to an ideal 10 V supply. You measure the voltage across one of them with a meter whose own resistance is 1 MΩ. What does it read?`,
        choices: [r`5.0 V`, r`3.3 V`, r`2.5 V`, r`10 V`],
        answer: 1,
        why: r`The meter in parallel with the resistor makes 0.5 MΩ, so the divider gives $10\times 0.5/1.5 = 3.3$ V. Without the meter it would be 5 V. The measurement changed the thing being measured.`,
      },
      {
        q: r`A pure 900 Hz tone is recorded at 1000 samples per second. What frequency does the recording appear to contain?`,
        choices: [r`900 Hz`, r`500 Hz`, r`100 Hz`, r`Nothing, since the tone is lost`],
        answer: 2,
        why: r`Only frequencies below 500 Hz can be represented, and 900 Hz folds down to $1000 - 900 = 100$ Hz. The tone is not lost, which is worse: it turns up disguised as something else.`,
      },
      {
        q: r`An RC low-pass filter has $R = 1.6$ kΩ and $C = 0.10$ µF. A 1.0 V, 10 kHz sine wave goes in. Roughly what amplitude comes out?`,
        choices: [r`0.1 V`, r`0.7 V`, r`0 V, since it is above the cutoff`, r`1.0 V`],
        answer: 0,
        why: r`The corner is at $1/(2\pi RC) \approx 1$ kHz, so the signal is ten times above it and is reduced to $1/\sqrt{101} \approx 0.1$. A filter's cutoff is a gradual slope, not a wall. The value 0.7 applies right at the corner.`,
      },
    ],
    leadsTo: r`Semiconductors in condensed matter explain what is inside the op-amp. The signals from detectors in particle physics and the readout of quantum computers both pass through chains like this one.`,
  },
} satisfies GalaxyContent
