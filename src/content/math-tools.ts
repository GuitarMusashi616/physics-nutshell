import type { GalaxyContent } from '../data/types'

const r = String.raw

export default {
  functions: {
    hook: r`A glance at the right graph tells you that a car is braking, a reaction is running down or a battery is dying, before you calculate anything.`,
    summary: r`A function gives exactly one output for each allowed input, and its graph shows the whole behaviour at once: where it crosses zero, how steeply it responds, where it levels off. Introductory physics gets by on a handful of families: straight lines, powers, exponentials and sines. Recognizing which family you are looking at tells you how the answer will change when you double the input.`,
    concepts: [
      { title: 'One input, one output', body: r`At any instant a ball has one height, so $h(t)$ is a function. The reverse fails: the ball passes most heights twice, so "the time at height $h$" has two answers until you say whether it is rising or falling.` },
      { title: 'Scaling by powers', body: r`If $y = kx^n$, doubling $x$ multiplies $y$ by $2^n$, whatever $k$ is. A sphere of twice the radius has 4 times the surface and 8 times the volume, which is why large animals struggle to shed heat.` },
      { title: 'Shifts and stretches', body: r`$f(x-a)$ is the same graph moved right by $a$, and $f(2x)$ is the graph squeezed to half its width. Let the shift grow with time, $f(x - vt)$, and you have a shape travelling at speed $v$: a wave.` },
      { title: 'Inverse functions', body: r`An inverse runs the machine backwards. If $T(L)$ gives the period of a pendulum from its length, the inverse gives the length you need for a chosen period. The notation $f^{-1}$ does not mean $1/f$.` },
      { title: 'Straight-line plots', body: r`Eyes judge straightness well and curvature badly. A power law becomes a line of slope $n$ on log-log axes, and an exponential becomes a line when only the vertical axis is logarithmic.` },
    ],
    equations: [
      { tex: r`y = k x^n \;\Rightarrow\; \frac{y_2}{y_1} = \left(\frac{x_2}{x_1}\right)^n`, label: r`For a power law, ratios are all you need; the constant cancels`, vars: r`$k$: constant of proportionality; $n$: the power; $x_1, x_2$: two inputs; $y_1, y_2$: the matching outputs` },
      { tex: r`\log y = n \log x + \log k`, label: r`Taking logs turns a power law into a straight line whose slope is the power`, vars: r`$n$: slope on log-log axes; $\log k$: intercept, where $x = 1$` },
      { tex: r`f^{-1}(f(x)) = x`, label: r`An inverse function undoes the original`, vars: r`$f$: a one-to-one function; $f^{-1}$: its inverse, not its reciprocal` },
    ],
    misconception: r`"It goes up when the other goes up, so they are proportional." Proportional means doubling one doubles the other, so the graph is a straight line through the origin. Braking distance rises with speed, but doubling your speed quadruples it.`,
    quiz: [
      { q: r`The power a cyclist spends against air drag grows as the cube of speed. To ride 10% faster, roughly how much more power is needed against drag?`, choices: ['10%', '21%', '33%', '130%'], answer: 2, why: r`$1.1^3 = 1.331$, so about 33% more. The 21% answer comes from squaring, which gives the drag force; power is force times speed and picks up one more factor.` },
      { q: r`The graph of $y = f(x)$ has its peak at $x = 3$. Where is the peak of $y = f(2x - 4)$?`, choices: [r`$x = 3.5$`, r`$x = 2$`, r`$x = 5$`, r`$x = 10$`], answer: 0, why: r`The peak happens when the input to $f$ equals 3, so solve $2x - 4 = 3$ to get $x = 3.5$. Putting 3 in for $x$ gives 2, which is what $f$ receives there, not where the peak sits.` },
      { q: r`You plot data on log-log axes and get a straight line of slope $-2$. Which relationship fits?`, choices: [r`$y = -2x + c$`, r`$y \propto e^{-2x}$`, r`$y \propto x^{-1/2}$`, r`$y \propto 1/x^2$`], answer: 3, why: r`On log-log axes the slope is the power, so $y \propto x^{-2}$. An exponential would be straight only if the $x$ axis were left linear.` },
    ],
    leadsTo: r`Trigonometry and Exponentials & Logarithms add the two families physics uses most, and Derivatives asks how fast a function changes. Much later, The Wave Function treats a whole function as the state of a particle.`,
  },

  trigonometry: {
    hook: r`Anything that goes round or back and forth, from a Ferris wheel to the voltage at a wall socket, is described by sines and cosines.`,
    summary: r`Walk around a circle of radius 1 and your horizontal and vertical positions are $\cos\theta$ and $\sin\theta$. The right-triangle ratios you learned first are the same thing scaled up to any size. Measure the angle in radians, arc length divided by radius, and the formulas for arcs, small angles and calculus all come out free of conversion factors.`,
    concepts: [
      { title: 'The unit circle', body: r`The point at angle $\theta$ sits at $(\cos\theta, \sin\theta)$. That picture gives you the signs in every quadrant, the values at 0° and 90°, and the fact that both functions repeat every full turn.` },
      { title: 'Radians', body: r`One radian is the angle whose arc is as long as the radius, about 57.3°. A full circle is $2\pi$ radians because the circumference is $2\pi$ radii.` },
      { title: 'Splitting into components', body: r`A 100 N pull at 30° above the horizontal does $100\cos 30° \approx 87$ N of forward pulling and $100 \sin 30° = 50$ N of lifting. Cosine goes with the side touching the angle.` },
      { title: 'Small angles', body: r`For small angles in radians, $\sin\theta \approx \tan\theta \approx \theta$. At 10° (0.1745 rad) the sine is 0.1736, only half a percent off. Pendulums and thin lenses both rely on this.` },
      { title: 'Amplitude, period, phase', body: r`In $A\cos(\omega t + \phi)$, $A$ is how far the swing goes, $\omega$ sets how quickly it repeats and $\phi$ says where in the cycle it started. Sine is cosine started a quarter turn late.` },
    ],
    equations: [
      { tex: r`\sin^2\theta + \cos^2\theta = 1`, label: r`Pythagoras on the unit circle`, vars: r`$\theta$: any angle` },
      { tex: r`s = r\theta`, label: r`Arc length is radius times angle, with the angle in radians`, vars: r`$s$: arc length (m); $r$: radius (m); $\theta$: angle (rad)` },
      { tex: r`x(t) = A\cos(\omega t + \phi), \quad \omega = \frac{2\pi}{T}`, label: r`The general shape of a steady oscillation`, vars: r`$A$: amplitude (same units as $x$); $\omega$: angular frequency (rad/s); $T$: period (s); $\phi$: phase (rad); $t$: time (s)` },
      { tex: r`c^2 = a^2 + b^2 - 2ab\cos C`, label: r`Law of cosines: Pythagoras corrected for a corner that is not square`, vars: r`$a, b, c$: sides of a triangle (m); $C$: angle opposite side $c$` },
    ],
    misconception: r`"$\sin(a+b) = \sin a + \sin b$." Try 90° and 90°: the left side is $\sin 180° = 0$, the right side is 2. Sine is not linear, so doubling an angle doubles its sine only approximately, and only while the angle is small.`,
    quiz: [
      { q: r`The Moon is 384,000 km away and spans about 0.52° in the sky. Roughly how wide is it?`, choices: ['200,000 km', '6,700 km', '3,500 km', '1,700 km'], answer: 2, why: r`Convert first: $0.52° \approx 0.0091$ rad, and $0.0091 \times 384{,}000 \approx 3{,}500$ km. Multiplying by 0.52 directly gives 200,000 km, half the distance to the Moon, which should look wrong at once.` },
      { q: r`A block sits on a ramp tilted at $\theta$ from the horizontal. You cannot remember whether the pull along the slope is $mg\sin\theta$ or $mg\cos\theta$. Which check settles it?`, choices: [r`On level ground nothing pulls it sideways, and $\sin 0 = 0$`, r`On a vertical wall the pull along the wall vanishes, and $\cos 90° = 0$`, r`Cosine is always the component along the surface you are standing on`, r`At 45° the two formulas disagree, so test the block there`], answer: 0, why: r`Test an extreme where you already know the answer: a flat ramp gives zero pull along it, and only sine is zero there. The vertical-wall option has the physics backwards, since there the full weight acts along the wall.` },
      { q: r`A signal is $y = 3\cos(4\pi t)$ with $t$ in seconds. How many complete cycles does it make in one second?`, choices: ['4', '2', '0.5', 'About 12.6'], answer: 1, why: r`One cycle needs the argument to grow by $2\pi$. In one second it grows by $4\pi$, which is two cycles. The number 12.6 is $4\pi$ itself, the angular frequency in radians per second.` },
    ],
    leadsTo: r`Vectors uses it to split arrows into components, and Simple Harmonic Motion and Mechanical Waves are sines through and through. Later, Complex Numbers merges sine and cosine into one exponential, and Fourier Series & Transforms builds any signal out of them.`,
  },

  vectors: {
    hook: r`Walk 3 km east and then 4 km north and your legs have done 7 km, but you are 5 km from home; vectors keep both facts straight.`,
    summary: r`A vector has a size and a direction, and vectors add by placing arrows tip to tail. In practice you choose axes, break each vector into components and add those as ordinary numbers. There are two useful ways to multiply vectors: the dot product measures how much two of them agree in direction, and the cross product measures how much they fail to.`,
    concepts: [
      { title: 'Components', body: r`A velocity of 10 m/s at 37° above the horizontal is about 8 m/s across and 6 m/s up. Tilt your axes and those two numbers change, but the arrow does not.` },
      { title: 'Adding tip to tail', body: r`Sizes only add when the arrows line up. Two 10 N forces can combine to anything from 0 to 20 N, depending on the angle between them.` },
      { title: 'Dot product', body: r`$\vec A\cdot\vec B$ is a number: the length of $A$ times the part of $B$ that lies along it. It is zero for perpendicular vectors, which is why carrying a suitcase along a level floor takes no work against gravity.` },
      { title: 'Cross product', body: r`$\vec A\times\vec B$ is a vector at right angles to both, with a size equal to the area of the parallelogram they span. Curl the fingers of your right hand from $A$ to $B$ and your thumb points along it.` },
      { title: 'Unit vectors', body: r`$\hat x$, $\hat y$ and $\hat z$ have length 1 and carry only direction. Dividing any vector by its own length gives the unit vector pointing the same way.` },
    ],
    equations: [
      { tex: r`|\vec A| = \sqrt{A_x^2 + A_y^2 + A_z^2}`, label: r`The length of a vector from its components`, vars: r`$A_x, A_y, A_z$: components along perpendicular axes, in the units of $\vec A$` },
      { tex: r`\vec A\cdot\vec B = AB\cos\theta = A_xB_x + A_yB_y + A_zB_z`, label: r`Dot product: how much two vectors point the same way`, vars: r`$A, B$: lengths; $\theta$: angle between the vectors` },
      { tex: r`|\vec A\times\vec B| = AB\sin\theta`, label: r`Size of the cross product: largest when the vectors are perpendicular`, vars: r`$\theta$: angle between the vectors, 0 to 180°; direction from the right-hand rule` },
      { tex: r`\vec A\times\vec B = (A_yB_z - A_zB_y,\; A_zB_x - A_xB_z,\; A_xB_y - A_yB_x)`, label: r`Cross product from components`, vars: r`Subscripts $x, y, z$: components along right-handed axes` },
    ],
    misconception: r`"Moving a vector to another place changes it." An arrow is defined by its length and direction only, so you may slide it anywhere to add it. What can depend on position is its effect: the same force applied further along a wrench gives more torque, and the position then enters as a second vector.`,
    quiz: [
      { q: r`Forces of 5 N and 12 N act on the same object at an angle you get to choose. Which size can the total force not have?`, choices: ['7 N', '17 N', '13 N', '6 N'], answer: 3, why: r`The total ranges from $12 - 5 = 7$ N when they oppose to $12 + 5 = 17$ N when they line up. 13 N is the perpendicular case. Nothing can bring it below 7 N.` },
      { q: r`Two nonzero vectors have $\vec A\cdot\vec B = 0$. What is the size of $\vec A\times\vec B$?`, choices: ['Zero as well', r`$AB$, its largest possible value`, r`$AB/2$`, 'It cannot be found without knowing the angle'], answer: 1, why: r`A zero dot product means $\cos\theta = 0$, so the angle is known: 90°. Then $\sin\theta = 1$ and the cross product has its full size $AB$.` },
      { q: r`A plane points due north and flies at 200 km/h through the air while a 50 km/h wind blows from the west. What is its motion over the ground?`, choices: ['250 km/h, due north', '206 km/h, about 14° west of north', '206 km/h, about 14° east of north', '194 km/h, about 14° east of north'], answer: 2, why: r`Wind from the west pushes the plane east. The perpendicular velocities combine to $\sqrt{200^2 + 50^2} \approx 206$ km/h, at $\arctan(50/200) \approx 14°$ east of north.` },
    ],
    leadsTo: r`Kinematics, Newton's Laws and Electric Fields are all written in vectors. Linear Algebra & Eigenvalues stretches the idea to any number of dimensions, and Hilbert Space & Dirac Notation makes a quantum state a vector.`,
  },

  exponentials: {
    hook: r`Cooling coffee, decaying carbon-14, a discharging camera flash and compound interest all trace the same curve.`,
    summary: r`A quantity changes exponentially when its rate of change is proportional to how much of it there is. Equal time steps then multiply it by equal factors, so it has a fixed half-life or doubling time. Logarithms undo exponentials: they answer "how many factors?", turning products into sums and huge ranges into short ones.`,
    concepts: [
      { title: 'Equal steps, equal factors', body: r`A line adds the same amount each step; an exponential multiplies by the same factor. Something with a 10-minute half-life goes 80, 40, 20, 10 at ten-minute intervals and never quite reaches zero.` },
      { title: 'Why the base is e', body: r`Any positive base other than 1 gives an exponential, but $e \approx 2.718$ is the one whose curve has a slope equal to its height. That is why it appears whenever a rate depends on an amount.` },
      { title: 'Time constant', body: r`In $e^{-t/\tau}$, the time $\tau$ is how long it takes to fall to $1/e$, about 37%. After $5\tau$ less than 1% is left. The half-life is a little shorter, $0.693\,\tau$.` },
      { title: 'Logs turn times into plus', body: r`Multiplying numbers adds their logs, since $10^2 \times 10^3 = 10^5$. This is why successive losses in a cable, each a fraction of what is left, can simply be summed in decibels.` },
      { title: 'Log scales', body: r`On a log scale each step is a factor. One pH unit is a factor of 10 in hydrogen-ion concentration, 10 dB is a factor of 10 in sound intensity, and one unit of earthquake magnitude is roughly 32 times the energy.` },
    ],
    equations: [
      { tex: r`\frac{dN}{dt} = -\frac{N}{\tau} \;\Rightarrow\; N(t) = N_0 e^{-t/\tau}`, label: r`A loss rate proportional to the amount gives exponential decay`, vars: r`$N$: amount at time $t$; $N_0$: amount at $t = 0$; $\tau$: time constant (s)` },
      { tex: r`t_{1/2} = \tau\ln 2 \approx 0.693\,\tau`, label: r`Half-life from the time constant`, vars: r`$t_{1/2}$: time to fall by half (s); $\tau$: time constant (s)` },
      { tex: r`\ln(ab) = \ln a + \ln b, \quad \ln(a^p) = p\ln a`, label: r`Logs turn products into sums and powers into multiples`, vars: r`$a, b$: positive pure numbers; $p$: any real number` },
      { tex: r`\log_{10} x = \frac{\ln x}{\ln 10} \approx \frac{\ln x}{2.303}`, label: r`Switching between base 10 and base $e$`, vars: r`$x$: a positive pure number` },
    ],
    misconception: r`"Exponential just means very fast." It means the rate keeps pace with the amount. Savings at 2% a year grow exponentially and take about 35 years to double, while a straight line can beat an exponential for a long time before it finally loses.`,
    quiz: [
      { q: r`Iodine-131 has a half-life of 8 days. What fraction of a sample has decayed after 24 days?`, choices: ['7/8', '1/8', '2/3', 'All of it'], answer: 0, why: r`Three half-lives leave $(1/2)^3 = 1/8$, so 7/8 has decayed. The 1/8 choice answers a different question, how much is left.` },
      { q: r`A solution of pH 3 compared with one of pH 5 has a hydrogen-ion concentration that is`, choices: ['20 times larger', '100 times larger', '100 times smaller', '1.7 times smaller'], answer: 1, why: r`pH is $-\log_{10}$ of the concentration, so two units is a factor of $10^2$. The minus sign means the lower pH has the higher concentration.` },
      { q: r`You plot $\ln N$ against time and get a straight line of slope $-0.20$ per second. How long does $N$ take to halve?`, choices: ['5.0 s', '2.5 s', '0.20 s', '3.5 s'], answer: 3, why: r`The slope is $-1/\tau$, so $\tau = 5.0$ s and the half-life is $5.0 \times \ln 2 \approx 3.5$ s. Answering 5.0 s confuses the time to reach 37% with the time to reach 50%.` },
    ],
    leadsTo: r`Derivatives shows why $e$ is special. Reaction Kinetics, RC, RL & RLC Circuits and The Nucleus & Radioactivity run on decay curves, and Boltzmann Statistics makes $e^{-E/kT}$ the centre of thermal physics.`,
  },

  derivatives: {
    hook: r`A speedometer is a differentiator: it takes where you are and reports how fast that is changing.`,
    summary: r`The derivative is the slope of a graph at a single point: take the change in output over the change in input, and shrink the interval towards zero. A few rules (powers, products, chains) let you differentiate almost any formula. Most laws of physics are statements about derivatives, because they say how things change rather than where they end up.`,
    concepts: [
      { title: 'Slope at a point', body: r`Zoom in on a smooth curve and it looks straight; the derivative is the slope of that line. If you cover 0.3 m in 0.01 s, your speed there is very nearly 30 m/s, and the limit makes "very nearly" exact.` },
      { title: 'The working rules', body: r`Powers: $x^n$ becomes $nx^{n-1}$. Products: differentiate each factor in turn and add. Sine becomes cosine, cosine becomes minus sine, and $e^x$ stays $e^x$.` },
      { title: 'Chain rule', body: r`Rates multiply along a chain. If an oil slick's radius grows at 2 m/s, its area grows at $2\pi r \times 2$ m/s, faster and faster as $r$ increases.` },
      { title: 'Maxima and minima', body: r`At a smooth peak or valley the slope is zero, so setting $f'(x) = 0$ finds the candidates. The sign of the second derivative then says which one you have found.` },
      { title: 'Second derivative', body: r`Differentiate twice and you get the bend of the curve: positive curves up like a bowl, negative curves down like a dome. For position, the second derivative is acceleration.` },
    ],
    equations: [
      { tex: r`f'(x) = \lim_{h\to 0}\frac{f(x+h) - f(x)}{h}`, label: r`The definition: rise over run as the run shrinks to nothing`, vars: r`$h$: a small step in $x$; units of $f'$ are units of $f$ divided by units of $x$` },
      { tex: r`\frac{d}{dx}x^n = nx^{n-1}`, label: r`Power rule`, vars: r`$n$: any constant power` },
      { tex: r`\frac{dy}{dt} = \frac{dy}{dx}\,\frac{dx}{dt}`, label: r`Chain rule: linked rates multiply`, vars: r`$y$ depends on $x$, and $x$ depends on $t$` },
      { tex: r`\frac{d}{dt}\sin\omega t = \omega\cos\omega t`, label: r`Sines turn into cosines, with a factor of the frequency`, vars: r`$\omega$: angular frequency (rad/s); valid only with the angle in radians` },
    ],
    misconception: r`"If the derivative is zero, nothing is happening." It only means the quantity is not changing at that instant. A ball at the top of its flight has zero velocity and is still accelerating downwards at 9.8 m/s², which is why it does not stay there.`,
    quiz: [
      { q: r`A particle's position is $x = t^3 - 6t^2$ (metres and seconds). At what time after $t = 0$ is it momentarily at rest?`, choices: [r`$t = 2$ s`, r`$t = 6$ s`, r`$t = 4$ s`, r`$t = 3$ s`], answer: 2, why: r`$v = 3t^2 - 12t = 3t(t - 4)$, which is zero at $t = 4$ s. At 2 s the acceleration is zero, and at 6 s the position is zero; both are different questions.` },
      { q: r`A spherical balloon is inflated so that its radius grows at a steady rate. When the radius has doubled, how fast is the volume growing compared with before?`, choices: ['At the same rate', 'Twice as fast', 'Eight times as fast', 'Four times as fast'], answer: 3, why: r`$V = \tfrac43\pi r^3$, so $dV/dt = 4\pi r^2\,dr/dt$, which goes as $r^2$. The volume itself is eight times larger, but its rate of growth follows the surface area.` },
      { q: r`A car's position along a road has $dx/dt > 0$ and $d^2x/dt^2 < 0$. What is it doing?`, choices: ['Moving forward and braking', 'Moving forward and speeding up', 'Reversing and slowing down', 'Reversing and speeding up'], answer: 0, why: r`A positive first derivative means moving forward. A negative second derivative means that velocity is falling, so the car is braking. Reversing would need a negative first derivative.` },
    ],
    leadsTo: r`Integrals runs the process backwards, and Kinematics uses both at once. Ordinary Differential Equations solves for functions from their derivatives, which is the form most physical laws take.`,
  },

  integrals: {
    hook: r`If you know how fast the tap was running at every moment, an integral tells you how much water is in the bath.`,
    summary: r`An integral adds up a quantity that varies by cutting it into slices so thin that each is effectively constant. On a graph that is the area under the curve, counted negative below the axis. The fundamental theorem says this sum can be found by running differentiation backwards, which turns an infinite addition into two function values and a subtraction.`,
    concepts: [
      { title: 'Adding thin slices', body: r`Each slice contributes height times width, $f(x)\,dx$. To find the mass of a rod whose density varies, add up density times tiny length from one end to the other.` },
      { title: 'Signed area', body: r`Area below the axis counts as negative. Integrating velocity gives displacement, so an hour out and an hour back at the same speed totals zero.` },
      { title: 'The fundamental theorem', body: r`Accumulating a rate of change gives the total change. If $F' = f$, then the integral of $f$ from $a$ to $b$ is $F(b) - F(a)$, with no slicing needed.` },
      { title: 'The constant of integration', body: r`Knowing your speed for a whole trip says how far you went, but not where you started. That missing fact is the $+C$, and an initial condition fixes it.` },
      { title: 'Substitution', body: r`This is the chain rule in reverse. In $\int 2x\,e^{x^2}dx$, set $u = x^2$ and $du = 2x\,dx$, and the problem becomes $\int e^u\,du$.` },
      { title: 'Averages', body: r`The average of a function is its integral divided by the width of the interval: the height of a rectangle with the same area. Averaging $\sin^2$ over a cycle gives exactly 1/2, a result you will use often.` },
    ],
    equations: [
      { tex: r`\int_a^b f(x)\,dx = \lim_{N\to\infty}\sum_{i=1}^{N} f(x_i)\,\Delta x`, label: r`An integral is a sum of slices in the limit of zero width`, vars: r`$N$: number of slices; $\Delta x = (b-a)/N$: slice width; $x_i$: a point in slice $i$` },
      { tex: r`\int_a^b f(x)\,dx = F(b) - F(a), \quad F' = f`, label: r`The fundamental theorem: total change from a rate`, vars: r`$F$: any antiderivative of $f$; $a, b$: limits` },
      { tex: r`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C \;(n\neq -1), \quad \int\frac{dx}{x} = \ln|x| + C`, label: r`Power rule in reverse, and the one power it misses`, vars: r`$C$: constant set by a known starting value` },
      { tex: r`\bar f = \frac{1}{b-a}\int_a^b f(x)\,dx`, label: r`The average value of a function over an interval`, vars: r`$\bar f$: average, in the units of $f$` },
    ],
    misconception: r`"The integral is the area, so it is always positive." It is the area with a sign. Drive 10 km away and 10 km back and the integral of your velocity is zero, though the odometer has gone up by 20 km. For distance you must integrate the speed, $|v|$.`,
    quiz: [
      { q: r`An object moves along a line with $v = 6 - 2t$ (m/s, with $t$ in seconds). Between $t = 0$ and $t = 6$ s, what are its displacement and the distance it travels?`, choices: ['Both are 18 m', '0 m displacement, 18 m travelled', 'Both are 0 m', '9 m displacement, 18 m travelled'], answer: 1, why: r`The velocity is positive until 3 s and negative after. The two triangles on the graph have area 9 m each: they cancel for displacement and add for distance.` },
      { q: r`A spring pulls back with force $kx$. Stretching it from 0 to $x$ takes work $W$. How much more work does it take to stretch it from $x$ to $2x$?`, choices: [r`$W$`, r`$2W$`, r`$3W$`, r`$4W$`], answer: 2, why: r`The integral of $kx$ is $\tfrac12kx^2$, so reaching $2x$ takes $4W$ in total and the second half accounts for $4W - W = 3W$. The spring is already pulling hard when the second half begins.` },
      { q: r`The area under $1/x$ from 1 to 10 is about 2.3. What is the area from 10 to 100?`, choices: ['About 2.3', 'About 23', 'About 0.23', 'About 4.6'], answer: 0, why: r`The integral is $\ln(100/10) = \ln 10$, the same as before. The interval is ten times wider, but the curve is ten times lower. The total from 1 to 100 is 4.6.` },
    ],
    leadsTo: r`Taylor Series & Approximation comes next, and Work, Energy & Power is an integral of force. Gauss's Law integrates over surfaces, and Multivariable Calculus shows how to do that properly.`,
  },

  'taylor-series': {
    hook: r`The pendulum formula, the thin-lens equation and most back-of-envelope physics come from swapping a hard function for the first term or two of a polynomial.`,
    summary: r`Near any point, a smooth function can be copied by a polynomial that matches its value, its slope, its bend and so on. Each extra term usually extends the range over which the copy is good. In practice you keep the first term that does not vanish and check that the next one is small.`,
    concepts: [
      { title: 'Matching derivatives', body: r`Choose the polynomial whose derivatives all equal those of $f$ at the point $a$. The $n!$ underneath each term is there to cancel what repeated differentiation of $(x-a)^n$ brings down.` },
      { title: 'Linearize first', body: r`Keeping only the slope term replaces the curve by its tangent. $(1+x)^n \approx 1 + nx$ turns "a 1% bigger radius" into "a 3% bigger volume" without a calculator.` },
      { title: 'Small compared with what?', body: r`Series are for small pure numbers. A height of 10 km is not small in itself, but $h/R$ is 0.0016 when $R$ is the radius of the Earth, so gravity up there is almost unchanged.` },
      { title: 'Every valley is a spring', body: r`At the bottom of a smooth energy valley the slope is zero, so the first term that matters is quadratic, exactly like a stretched spring. That is why small vibrations everywhere look like simple harmonic motion.` },
      { title: 'Where a series works', body: r`$1 + x + x^2 + \cdots$ equals $1/(1-x)$ only for $|x| < 1$; at $x = 2$ the sum runs away while the function is $-1$. The series for $e^x$, sine and cosine work for every $x$.` },
    ],
    equations: [
      { tex: r`f(x) = \sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x-a)^n`, label: r`Taylor series: rebuild a function from its derivatives at one point`, vars: r`$a$: the point you expand around; $f^{(n)}$: $n$th derivative; valid within the range of convergence` },
      { tex: r`(1+x)^n \approx 1 + nx \quad (|x|\ll 1,\ |nx| \ll 1)`, label: r`The approximation used most in physics`, vars: r`$x$: a small pure number; $n$: any constant power, including negative and fractional` },
      { tex: r`\sin x \approx x - \frac{x^3}{6}, \quad \cos x \approx 1 - \frac{x^2}{2}`, label: r`Small-angle forms with their first corrections`, vars: r`$x$: angle in radians` },
      { tex: r`e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots`, label: r`The exponential as an infinite polynomial, for any $x$`, vars: r`$n!$: factorial, $3! = 3\times2\times1$` },
    ],
    misconception: r`"More terms always give a better answer." Only inside the range where the series converges. For $\ln(1+x)$ that range ends at $x = 1$, and at $x = 2$ each added term makes the estimate worse.`,
    quiz: [
      { q: r`Gravity weakens as $1/r^2$ from the Earth's centre. If you climb by 1% of the Earth's radius (about 64 km), $g$ falls by roughly`, choices: ['0.01%', '1%', '4%', '2%'], answer: 3, why: r`$(1 + 0.01)^{-2} \approx 1 - 2(0.01)$, a 2% drop. The power multiplies the small change; 0.01% comes from squaring the small change instead.` },
      { q: r`Using $\sin\theta\approx\theta$ gives a small percentage error. If you double the angle, the percentage error becomes about`, choices: ['four times larger', 'twice as large', 'eight times larger', 'no larger'], answer: 0, why: r`The first neglected term is $\theta^3/6$. As a fraction of $\theta$ that is $\theta^2/6$, which grows as the square of the angle. The absolute error grows eightfold.` },
      { q: r`Why does a particle near the bottom of almost any smooth potential valley behave like a mass on a spring?`, choices: ['All forces in nature are made of tiny springs', 'The slope term vanishes at a minimum, leaving a quadratic one', 'Potential energy is zero at the bottom, so only motion matters', 'Higher derivatives of a potential are always zero'], answer: 1, why: r`At a minimum $U' = 0$, so the expansion starts $U_0 + \tfrac12U''(x-x_0)^2$, which is a spring's energy with $k = U''$. The higher terms exist but are negligible for small displacements.` },
    ],
    leadsTo: r`Complex Numbers uses the series for $e^x$ to reach Euler's formula, and Ordinary Differential Equations leans on linearizing. Perturbation Theory carries the same strategy into quantum mechanics.`,
  },

  probability: {
    hook: r`A medical test that is right 99% of the time can still be wrong in most of its positive results, and probability shows you when.`,
    summary: r`A probability is a number from 0 to 1, and the probabilities of all possible outcomes add to 1. From them you get the mean, which is the long-run average, and the standard deviation, which is the typical spread around it. Random fluctuations grow only as the square root of the count, so large collections of random things behave very predictably.`,
    concepts: [
      { title: 'When to add or multiply', body: r`Multiply for "and" when the events are independent: two sixes in a row has chance $\tfrac16\times\tfrac16$. Add for "or" when the events exclude each other: a five or a six has chance $\tfrac16 + \tfrac16$.` },
      { title: 'Expected value', body: r`Weight each outcome by its probability and add. A fair die averages 3.5, which it can never actually show, so the "expected" value need not be one you should expect to see.` },
      { title: 'Spread', body: r`The standard deviation $\sigma$ measures typical distance from the mean. For a bell curve about 68% of results fall within one $\sigma$ and about 95% within two.` },
      { title: 'The square root of N rule', body: r`Toss 100 coins and you get 50 heads, give or take 5. Toss 10,000 and it is 5,000, give or take 50: a larger miss, but a tenfold smaller fraction.` },
      { title: 'Probability density', body: r`For a continuous quantity, the chance of one exact value is zero. The density $p(x)$ gives probability per unit $x$, and you integrate it over a range to get a probability. The density itself may exceed 1.` },
      { title: 'Conditional probability', body: r`$P(A|B)$, the chance of $A$ given $B$, is not the same as $P(B|A)$. Most professional basketball players are tall; most tall people are not professional basketball players.` },
    ],
    equations: [
      { tex: r`\langle x\rangle = \sum_i x_i P_i \quad\text{or}\quad \int x\,p(x)\,dx`, label: r`The mean: outcomes weighted by how likely they are`, vars: r`$x_i$: possible values; $P_i$: their probabilities; $p(x)$: probability density, in units of $1/x$` },
      { tex: r`\sigma^2 = \langle x^2\rangle - \langle x\rangle^2`, label: r`Variance: the mean of the square minus the square of the mean`, vars: r`$\sigma$: standard deviation, in the units of $x$` },
      { tex: r`\int_{-\infty}^{\infty} p(x)\,dx = 1`, label: r`Something must happen, so the total probability is 1`, vars: r`$p(x)$: probability density` },
      { tex: r`P(A|B) = \frac{P(B|A)\,P(A)}{P(B)}`, label: r`Bayes' theorem: turning a conditional probability around`, vars: r`$P(A|B)$: chance of $A$ given that $B$ happened; $P(A)$: chance of $A$ before knowing about $B$` },
    ],
    misconception: r`"After five heads in a row, tails is due." The coin has no memory, and the next toss is still 50-50. Long runs even out because later tosses swamp them, not because anything corrects them.`,
    quiz: [
      { q: r`A disease affects 1 person in 1,000. A test catches every case but also gives a false positive for 1% of healthy people. You are picked at random and test positive. How likely is it that you have the disease?`, choices: ['About 99%', 'About 90%', 'About 9%', 'About 50%'], answer: 2, why: r`Of 1,000 people, 1 is ill and tests positive, while about 10 of the 999 healthy people also test positive. So about 1 positive in 11 is real. The 99% figure describes the test, not you.` },
      { q: r`In 100 coin tosses the number of heads typically misses 50 by about 5. In 10,000 tosses, by how much does it typically miss 5,000?`, choices: ['About 0.5', 'About 50', 'About 5', 'About 500'], answer: 1, why: r`The spread grows as $\sqrt N$. A hundred times more tosses gives ten times the spread, 50. It does not stay fixed, and it does not grow in proportion to $N$ either.` },
      { q: r`A random number between 0 and 1 has probability density $p(x) = 2x$. What is the chance that it is less than 0.5?`, choices: ['1', '1/2', '1/8', '1/4'], answer: 3, why: r`Integrate the density: $\int_0^{0.5}2x\,dx = 0.25$. The value $p(0.5) = 1$ is a density at a point, not a probability. Small numbers are less likely here, so a half would be too much.` },
    ],
    leadsTo: r`Measurement & Uncertainty applies it to data and Monte Carlo Methods puts it to work. Multiplicity & Entropy counts arrangements of atoms, and The Wave Function makes probability density part of the basic law.`,
  },
} satisfies GalaxyContent
