import type { GalaxyContent } from '../data/types'

const r = String.raw

export default {
  units: {
    hook: r`In 1999 the Mars Climate Orbiter was lost because one team's software reported thruster impulse in pound-force seconds and another's read it as newton-seconds.`,
    summary: r`Every physical quantity is a number times a unit, and an equation can only be true if both sides have the same dimensions. That makes units a free error check, and sometimes enough to guess a formula outright. Estimation completes the kit: round everything to one digit, multiply, and you will usually land within a factor of a few.`,
    concepts: [
      { title: 'Seven base units', body: r`The SI builds everything from the metre, kilogram, second, ampere, kelvin, mole and candela. A newton is shorthand for kg m/s², and a joule for kg m²/s².` },
      { title: 'Dimensional analysis', body: r`Suppose a pendulum's period depends only on length, $g$ and mass. The only combination with units of seconds is $\sqrt{L/g}$, so mass has to drop out. The method cannot find the pure number in front, here $2\pi$.` },
      { title: 'Converting units', body: r`Multiply by fractions equal to 1 and cancel. $90\ \text{km/h} \times \frac{1000\ \text{m}}{1\ \text{km}}\times\frac{1\ \text{h}}{3600\ \text{s}} = 25$ m/s. Areas and volumes need the factor squared or cubed: 1 m³ is a million cm³.` },
      { title: 'Order-of-magnitude guesses', body: r`A heart beats about once a second for about $2.5\times10^9$ seconds (80 years), so a lifetime holds a few billion beats. Being within a factor of 3 is often enough to choose between ideas.` },
      { title: 'Significant figures', body: r`Digits are a claim about precision. A table measured with a tape as 1.2 m by 0.85 m has an area of 1.0 m², not 1.0200 m².` },
    ],
    equations: [
      { tex: r`[F] = \mathsf{M\,L\,T^{-2}}, \quad [E] = \mathsf{M\,L^2\,T^{-2}}`, label: r`Force and energy written in base dimensions`, vars: r`$[\;]$: "dimensions of"; $\mathsf M$: mass (kg); $\mathsf L$: length (m); $\mathsf T$: time (s)` },
      { tex: r`T = C\sqrt{\frac{L}{g}}`, label: r`What dimensions alone say about a pendulum's period`, vars: r`$T$: period (s); $L$: length (m); $g$: gravitational acceleration (m/s²); $C$: a pure number the method cannot supply` },
    ],
    misconception: r`"If the units work out, the formula is right." Matching units is necessary but not sufficient. $K = mv^2$ has perfectly good units of energy and is still wrong by a factor of 2.`,
    quiz: [
      { q: r`You half-remember the speed of deep-water waves of wavelength $\lambda$. Which formula could be right?`, choices: [r`$v = \sqrt{g/\lambda}$`, r`$v = g\lambda$`, r`$v = \sqrt{g\lambda/2\pi}$`, r`$v = \lambda/g$`], answer: 2, why: r`$g\lambda$ has units of m²/s², so its square root is a speed. $\sqrt{g/\lambda}$ comes out in 1/s. The $2\pi$ is invisible to dimensional analysis but happens to be correct.` },
      { q: r`A tank holds 2 m³ of water. How many litres is that? (1 litre is a cube 10 cm on a side.)`, choices: ['2,000', '20', '200', '2,000,000'], answer: 0, why: r`Ten such cubes fit along each edge of a cubic metre, so it holds $10^3 = 1000$ litres. Answering 20 or 200 converts only one or two of the three dimensions.` },
      { q: r`About how many piano tuners could a city of one million people keep busy? Assume one piano per 50 people, one tuning a year, and 1,000 tunings a year per tuner.`, choices: ['About 2', 'About 200', 'About 2,000', 'About 20'], answer: 3, why: r`$10^6/50 = 20{,}000$ pianos, so 20,000 tunings a year, shared among tuners who each do 1,000. That gives 20. Changing any one guess by a factor of 2 moves the answer by only the same factor.` },
    ],
    leadsTo: r`Kinematics needs it at once. Measurement & Uncertainty turns significant figures into proper error bars, and Tensors & Index Notation makes "both sides must match" into a rule about geometry.`,
  },

  kinematics: {
    hook: r`Double your speed and you need four times the distance to stop, a fact that falls straight out of the equations of motion.`,
    summary: r`Kinematics describes motion without asking what causes it. Velocity is the rate of change of position, acceleration is the rate of change of velocity, and integrating takes you back the other way. When the acceleration is constant this gives a few standard formulas, and in two dimensions the horizontal and vertical motions run independently.`,
    concepts: [
      { title: 'Slopes and areas', body: r`On a position-time graph the slope is velocity; on a velocity-time graph the slope is acceleration and the area is displacement. Reading graphs this way often beats algebra.` },
      { title: 'Constant acceleration', body: r`The familiar formulas hold only while $a$ does not change. They work for a dropped stone, but not for a rocket burning off its fuel or a parachutist nearing terminal speed.` },
      { title: 'Free fall', body: r`Without air, everything near the ground gains about 9.8 m/s of downward speed every second, whatever its mass. A stone falls 4.9 m in the first second and 14.7 m in the next.` },
      { title: 'Projectiles', body: r`Sideways and vertical motion do not affect each other. A ball thrown horizontally and one dropped from the same height land together; the thrown one has simply also moved sideways.` },
      { title: 'Relative velocity', body: r`Velocities depend on who measures them and add as vectors. Walk at 1 m/s towards the back of a train doing 30 m/s and the ground sees you moving forward at 29 m/s.` },
    ],
    equations: [
      { tex: r`\vec v = \frac{d\vec r}{dt}, \quad \vec a = \frac{d\vec v}{dt}`, label: r`Definitions of velocity and acceleration, always true`, vars: r`$\vec r$: position (m); $\vec v$: velocity (m/s); $\vec a$: acceleration (m/s²)` },
      { tex: r`x = x_0 + v_0t + \tfrac12at^2, \quad v = v_0 + at`, label: r`Position and velocity when the acceleration is constant`, vars: r`$x_0, v_0$: position (m) and velocity (m/s) at $t = 0$; $a$: constant acceleration (m/s²)` },
      { tex: r`v^2 = v_0^2 + 2a(x - x_0)`, label: r`Speed after a distance, with time eliminated`, vars: r`Same symbols; constant acceleration only` },
      { tex: r`R = \frac{v_0^2\sin 2\theta}{g}`, label: r`Range of a projectile over level ground, ignoring air`, vars: r`$v_0$: launch speed (m/s); $\theta$: launch angle above the horizontal; $g$: 9.8 m/s²; $R$: range (m)` },
    ],
    misconception: r`"Acceleration points the way you are moving." It points the way your velocity is changing. A car braking while driving north accelerates south, and a ball thrown upwards accelerates downwards for its entire flight, including at the top.`,
    quiz: [
      { q: r`You drop a stone from a bridge, and one second later drop another. Ignoring air, what happens to the gap between them while both are falling?`, choices: ['It stays the same', 'It grows steadily', 'It shrinks', 'It grows, then levels off'], answer: 1, why: r`The first stone is always 9.8 m/s faster than the second, so the gap grows by 9.8 m every second. They have equal accelerations, which keeps the difference in velocity fixed, not the distance.` },
      { q: r`Brakes give a car the same deceleration at any speed. If it stops in 20 m from 50 km/h, how far does it need from 100 km/h?`, choices: ['20 m', '40 m', '80 m', '160 m'], answer: 2, why: r`With the final speed zero, the distance is $v_0^2/2|a|$, so doubling the speed quadruples it. The car takes twice as long to stop and has twice the average speed while doing so.` },
      { q: r`Two balls are launched with the same speed over level ground, one at 30° and one at 60°. Ignoring air, how do the flights compare?`, choices: ['Same range, and the 60° ball stays up longer', 'Same range and the same time in the air', 'The 60° ball goes further and stays up longer', 'The 30° ball goes further and stays up longer'], answer: 0, why: r`$\sin 2\theta$ is the same for 30° and 60°, so the ranges match. Time aloft depends on the vertical launch speed, $v_0\sin\theta$, which is larger at 60°.` },
    ],
    leadsTo: r`Newton's Laws supplies the cause of acceleration. Spaceflight & Transfer Orbits applies it far from the ground, and Special Relativity revises how velocities add when they approach the speed of light.`,
  },

  'newtons-laws': {
    hook: r`A space probe launched in 1977 is still crossing interstellar space at 17 km/s with its engines off, because motion needs no upkeep.`,
    summary: r`Left alone, an object keeps its velocity. A net force changes that velocity at a rate proportional to the force and inversely proportional to the mass. Forces always come in pairs between two objects, equal in size and opposite in direction. Most mechanics problems come down to drawing one object, listing the forces on it and applying $\sum\vec F = m\vec a$.`,
    concepts: [
      { title: 'Inertia', body: r`Zero net force means constant velocity, not zero velocity. A car cruising at a steady 100 km/h on a straight road has balanced forces, exactly like a parked one.` },
      { title: 'Net force and acceleration', body: r`Only the vector sum of the forces matters. Push a 20 kg crate with 50 N against 30 N of friction and it accelerates at $20/20 = 1$ m/s².` },
      { title: 'Action and reaction', body: r`The two forces of a pair act on different objects, so they never cancel each other. The Earth pulls you down with your weight, and you pull the Earth up just as hard.` },
      { title: 'Free-body diagrams', body: r`Draw one object alone and only the forces acting on it, each caused by something you can name. If you cannot say what exerts a force, it probably is not there.` },
      { title: 'Weight and normal force', body: r`Weight is gravity's pull, $mg$. A scale reads the normal force instead, so in a lift accelerating upwards at 2 m/s² a 60 kg person reads $60\times(9.8 + 2) \approx 710$ N rather than 590 N.` },
    ],
    equations: [
      { tex: r`\sum\vec F = m\vec a`, label: r`Net force sets the acceleration (constant mass, inertial frame)`, vars: r`$\sum\vec F$: vector sum of all forces on the object (N); $m$: its mass (kg); $\vec a$: its acceleration (m/s²)` },
      { tex: r`\vec F_{AB} = -\vec F_{BA}`, label: r`Forces come in equal and opposite pairs`, vars: r`$\vec F_{AB}$: force on $A$ from $B$ (N); $\vec F_{BA}$: force on $B$ from $A$ (N)` },
      { tex: r`W = mg`, label: r`Weight: the pull of gravity on a mass`, vars: r`$W$: weight (N); $g$: 9.8 m/s² (equivalently N/kg) near the Earth's surface` },
    ],
    misconception: r`"A moving object must have a force pushing it along." Once a ball leaves your hand, no force of the throw travels with it. Things on Earth slow down because friction and drag act on them, not because a push has run out.`,
    quiz: [
      { q: r`A truck hits a mosquito. How do the forces they exert on each other compare?`, choices: ['The truck exerts the larger force because it is heavier', 'The truck exerts the larger force because it is moving faster', 'The mosquito exerts no force on the truck', 'The two forces are equal in size'], answer: 3, why: r`The forces are a third-law pair, so they are equal. The outcomes differ because the same force gives the mosquito an acceleration larger by the ratio of the masses.` },
      { q: r`A lift is moving upwards but slowing down. How does the tension $T$ in its cable compare with its weight $mg$?`, choices: [r`$T > mg$, because it is moving up`, r`$T < mg$`, r`$T = mg$, because it is not yet at rest`, r`$T = 0$`], answer: 1, why: r`Slowing down while moving up means the acceleration points down, so the net force does too, and the cable pulls with less than the weight. The direction of motion does not decide it; the change in motion does.` },
      { q: r`A 3 kg block and a 1 kg block rest in contact on a frictionless floor. You push the 3 kg block with 12 N so that both move together. What force does the 3 kg block exert on the 1 kg block?`, choices: ['3 N', '12 N', '9 N', '4 N'], answer: 0, why: r`The pair accelerates at $12/4 = 3$ m/s², and the 1 kg block needs 3 N for that. The full 12 N does not pass through; 9 N of it goes into accelerating the first block.` },
    ],
    leadsTo: r`Friction, Tension & Drag adds realistic forces, and Work, Energy & Power gives a shortcut around them. Newtonian Dynamics in Any Coordinates and then Lagrangian Mechanics rebuild the same laws in stronger forms.`,
  },

  'friction-drag': {
    hook: r`Without friction you could not walk, brake or tie a knot, and without drag a raindrop would hit you at over 100 m/s.`,
    summary: r`Friction between dry surfaces opposes sliding. Static friction adjusts itself, up to a limit $\mu_sN$, to prevent slipping; once things slide, kinetic friction is roughly $\mu_kN$ whatever the speed. Drag in a fluid is different, because it grows with speed, so a falling object approaches a terminal velocity. Tension is the pull carried along a rope, the same everywhere in an ideal light one.`,
    concepts: [
      { title: 'Static friction adapts', body: r`It takes whatever value prevents slipping, up to a maximum. Push a heavy box with 50 N and it stays put because friction is exactly 50 N, not because it is at its limit.` },
      { title: 'Kinetic friction', body: r`Once a surface slides, the friction is about $\mu_kN$, usually a bit less than the static maximum. That is why a stuck box lurches when it finally moves, and why tyres that keep gripping stop a car better than locked ones on dry road.` },
      { title: 'Ropes and pulleys', body: r`A light rope over a frictionless pulley has the same tension throughout; the pulley only changes its direction. Hang a load from a movable pulley and two strands share it, so you pull with half the force through twice the distance.` },
      { title: 'Inclines', body: r`On a slope, gravity splits into $mg\sin\theta$ along the surface and $mg\cos\theta$ into it. The normal force is therefore less than the weight, and an object starts to slip when $\tan\theta = \mu_s$.` },
      { title: 'Drag', body: r`For cars, balls and people, drag grows as the square of speed. For tiny, slow things such as dust in air or bacteria in water, it is proportional to speed instead.` },
      { title: 'Terminal velocity', body: r`A falling object speeds up until drag equals its weight, then falls at a steady speed. A skydiver spread out flat levels off near 55 m/s; with a parachute open, near 5 m/s.` },
    ],
    equations: [
      { tex: r`f_s \le \mu_s N, \quad f_k = \mu_k N`, label: r`Static friction has a maximum; kinetic friction is roughly fixed`, vars: r`$f_s, f_k$: static and kinetic friction (N); $\mu_s, \mu_k$: coefficients (no units); $N$: normal force (N)` },
      { tex: r`F_D = \tfrac12\rho C_D A v^2`, label: r`Drag at everyday sizes and speeds`, vars: r`$\rho$: fluid density (kg/m³); $C_D$: drag coefficient (no units, often 0.3 to 1.3); $A$: frontal area (m²); $v$: speed through the fluid (m/s)` },
      { tex: r`v_t = \sqrt{\frac{2mg}{\rho C_D A}}`, label: r`Terminal speed, where drag balances weight`, vars: r`$m$: mass (kg); $g$: 9.8 m/s²; buoyancy neglected` },
    ],
    misconception: r`"Friction always opposes motion." It opposes slipping between surfaces. When you walk, your foot tries to slip backwards, so static friction pushes you forwards; it is the force that drives you, and every car, along the road.`,
    quiz: [
      { q: r`A 10 kg box sits on a level floor with $\mu_s = 0.5$ and $\mu_k = 0.4$. You push horizontally with 30 N. What is the friction force? (Use $g = 10$ m/s².)`, choices: ['50 N', '40 N', '30 N', '0 N'], answer: 2, why: r`The static limit is $0.5\times100 = 50$ N, more than your push, so the box stays put and friction matches you at 30 N. The value $\mu_sN$ is a ceiling, not the force that acts.` },
      { q: r`A car drives round a flat bend without skidding. Which force makes it turn?`, choices: ['Kinetic friction from the road', 'Static friction from the road', 'The force of the engine', 'The outward centrifugal force'], answer: 1, why: r`The patch of tyre touching the road is not sliding, so the grip is static friction, directed towards the inside of the bend. If the tyres start to skid, the friction becomes kinetic and usually smaller.` },
      { q: r`Two balls have the same size and shape, but one is four times heavier. Dropped from a great height through air, how do their terminal speeds compare?`, choices: ['They are equal', 'The heavy one is 4 times faster', 'The heavy one is 16 times faster', 'The heavy one is 2 times faster'], answer: 3, why: r`At terminal speed $v^2 \propto mg$, so four times the weight needs only twice the speed. They would match only in a vacuum, where there is no terminal speed at all.` },
    ],
    leadsTo: r`Circular Motion uses friction to turn cars. Damped & Driven Oscillators studies what drag does to a vibration, and Current & DC Circuits has a cousin of terminal velocity: electrons drifting steadily through a wire.`,
  },

  'circular-motion': {
    hook: r`Astronauts on the space station are falling the whole time; they move sideways fast enough that the ground curves away beneath them.`,
    summary: r`An object going round a circle at steady speed is accelerating, because its direction keeps changing. That acceleration points to the centre and has size $v^2/r$. Something real has to supply the inward force: gravity, tension, friction or a normal force. "Centripetal force" is the name of that job, not an extra force to add to the diagram.`,
    concepts: [
      { title: 'Turning is accelerating', body: r`Speed can stay constant while velocity changes direction. At 20 m/s round a bend of radius 50 m, the acceleration is $400/50 = 8$ m/s², nearly as large as gravity's.` },
      { title: 'What supplies the pull', body: r`For the Moon it is gravity; for a ball on a string, tension; for a car on a flat road, static friction. Find the real forces first, then set their inward sum equal to $mv^2/r$.` },
      { title: 'Letting go', body: r`Cut the string and the ball leaves along the tangent, in the straight line it was following at that moment. It does not fly directly outwards.` },
      { title: 'Vertical loops', body: r`At the top of a loop, gravity already points to the centre. If $v^2/r = g$ it provides all the force needed, and riders feel weightless; any slower and a car without safety wheels would leave the track.` },
      { title: 'Speeding up as well', body: r`If the speed changes too, there is a second part of the acceleration along the path, $dv/dt$, at right angles to the inward part.` },
    ],
    equations: [
      { tex: r`a_c = \frac{v^2}{r} = \omega^2 r`, label: r`Acceleration towards the centre`, vars: r`$v$: speed (m/s); $r$: radius of the circle (m); $\omega$: angular speed (rad/s)` },
      { tex: r`\sum F_{\text{inward}} = \frac{mv^2}{r}`, label: r`The real forces must add up to this towards the centre`, vars: r`$m$: mass (kg); $\sum F_{\text{inward}}$: net force component towards the centre (N)` },
      { tex: r`v = \frac{2\pi r}{T} = \omega r`, label: r`Speed from the time taken to go round`, vars: r`$T$: period (s)` },
    ],
    misconception: r`"You are thrown outwards in a turn." Seen from the roadside, your body tries to carry on in a straight line and the car door comes in to push you round. An outward force appears only if you insist on working in the turning frame of the car.`,
    quiz: [
      { q: r`A car takes a flat bend at the fastest speed its tyres allow. In the rain the friction coefficient halves. By what factor must the top speed drop?`, choices: ['It halves', 'It falls to about 71%', 'It falls to a quarter', 'It does not change if the car is heavy enough'], answer: 1, why: r`$\mu mg = mv^2/r$ gives $v = \sqrt{\mu gr}$, so halving $\mu$ multiplies $v$ by $1/\sqrt2 \approx 0.71$. The mass cancels, so extra weight does not help.` },
      { q: r`You swing a ball on a string in a vertical circle, at the same speed at the top and the bottom. Where is the tension greatest?`, choices: ['At the bottom', 'At the top', 'Halfway up', 'The same everywhere'], answer: 0, why: r`At the bottom the string must supply $mv^2/r$ and also hold up the weight: $T = mv^2/r + mg$. At the top gravity helps, and $T = mv^2/r - mg$.` },
      { q: r`Standing on the equator, you are carried round by the Earth at about 460 m/s on a circle of radius 6,400 km. How large is your acceleration from this motion?`, choices: [r`About 9.8 m/s²`, r`About 0.3 m/s²`, r`About 0.00007 m/s²`, r`About 0.03 m/s²`], answer: 3, why: r`$v^2/r = (460)^2/(6.4\times10^6) \approx 0.033$ m/s². That is 0.3% of $g$, which is why we do not notice it but a sensitive scale does. The value 0.00007 is $v/r$, the angular speed.` },
    ],
    leadsTo: r`Universal Gravitation explains orbits with it, Torque & Rotation extends it to solid bodies, and Magnetic Force makes charges circle. Rotating & Accelerating Frames treats the "outward" force properly.`,
  },

  'work-energy': {
    hook: r`From the height of a roller coaster's first hill you can find its speed anywhere on the track, without knowing the track's shape.`,
    summary: r`Work is force times the distance moved along it, and the net work done on an object equals the change in its kinetic energy. For forces such as gravity and springs, the work depends only on the start and end points, so it can be stored as potential energy. When only such forces do work, kinetic plus potential energy stays constant; friction turns some of it into thermal energy. Power is the rate at which work is done.`,
    concepts: [
      { title: 'Work is transfer', body: r`Only the part of the force along the motion counts. Lifting a 10 kg box 2 m takes about 200 J; carrying it across a level room at steady speed does no work on it at all, whatever your arms say.` },
      { title: 'Kinetic energy', body: r`$\tfrac12mv^2$ goes as the square of speed. A car at 100 km/h carries four times the energy it had at 50 km/h, and the brakes must turn all of it into heat.` },
      { title: 'Potential energy', body: r`Stored energy belongs to a system, such as the Earth and a raised book. Only differences matter, so put the zero wherever is convenient.` },
      { title: 'Conservative or not', body: r`Gravity gives back all the work you do against it, by any route. Friction does not: a longer path loses more, so it has no potential energy.` },
      { title: 'Reading energy graphs', body: r`On a graph of $U(x)$ the force is minus the slope: objects are pushed downhill. Draw a horizontal line at the total energy, and the motion turns round wherever the curve reaches it.` },
      { title: 'Power', body: r`A person climbing stairs briskly works at a few hundred watts; a small car's engine can manage about 75,000. A kilowatt-hour is an energy, 3.6 million joules.` },
    ],
    equations: [
      { tex: r`W = \int\vec F\cdot d\vec r`, label: r`Work: force added up along the path`, vars: r`$W$: work (J); $\vec F$: force (N); $d\vec r$: small displacement (m); for a constant force, $W = Fd\cos\theta$` },
      { tex: r`W_{\text{net}} = \Delta\left(\tfrac12mv^2\right)`, label: r`Work-energy theorem: net work changes the speed`, vars: r`$W_{\text{net}}$: work by all forces (J); $m$: mass (kg); $v$: speed (m/s)` },
      { tex: r`\tfrac12mv_1^2 + U_1 + W_{\text{nc}} = \tfrac12mv_2^2 + U_2`, label: r`Energy accounting between two points`, vars: r`$U$: potential energy (J), $mgh$ near the ground or $\tfrac12kx^2$ for a spring; $W_{\text{nc}}$: work by non-conservative forces, negative for friction on a fixed surface (J)` },
      { tex: r`P = \frac{dW}{dt} = \vec F\cdot\vec v`, label: r`Power: how quickly work is done`, vars: r`$P$: power (W = J/s); $\vec v$: velocity of the point where the force acts (m/s)` },
    ],
    misconception: r`"Holding a heavy box still must be work, because it is tiring." Muscles burn energy by repeatedly contracting, but no energy goes into the box. A shelf holds it up all day and needs no fuel.`,
    quiz: [
      { q: r`Three frictionless slides start at the same height and end at ground level: one straight, one curved, one with a dip in the middle. A child slides down each from rest. Where is the final speed greatest?`, choices: ['The straight one', 'The one with the dip', 'All three are the same', 'It depends on the mass of the child'], answer: 2, why: r`Only gravity does work, and it depends on the height difference alone, so $v = \sqrt{2gh}$ for all three and the mass cancels. The time taken does differ between the slides.` },
      { q: r`A car accelerates from 0 to 10 m/s, then from 10 to 20 m/s. How does the net work needed for the second stage compare with the first?`, choices: ['3 times as much', 'The same', 'Twice as much', '4 times as much'], answer: 0, why: r`The kinetic energies go as 0, 100 and 400, so the stages need 100 and 300 units. The answer 4 compares the total at 20 m/s with the first stage.` },
      { q: r`A 1,000 kg car climbs at a steady 20 m/s up a road that rises 1 m for every 20 m travelled. Ignoring friction and drag, about how much power does this take?`, choices: ['About 200 kW', 'About 10 kW', 'About 1 kW', 'About 0 kW, since the speed is steady'], answer: 1, why: r`The car gains 1 m of height each second, so $P = mg\,v_{\text{up}} \approx 1000\times9.8\times1 \approx 10$ kW. Using 20 m/s as the climbing speed gives 200 kW. Steady speed means no gain in kinetic energy, but the potential energy still rises.` },
    ],
    leadsTo: r`Momentum & Collisions and Universal Gravitation build on it. Laws of Thermodynamics adds heat to the accounts, and Potentials & Conservative Forces and Hamiltonian Mechanics & Phase Space make energy the starting point.`,
  },

  momentum: {
    hook: r`Rockets work in empty space, with nothing to push against, because throwing mass backwards is enough.`,
    summary: r`Momentum is mass times velocity, and a net force is exactly the rate at which momentum changes. Because forces between objects come in equal and opposite pairs, the total momentum of an isolated system cannot change, however violent the collision. Kinetic energy is not protected in the same way: it survives an elastic collision and is partly converted in an inelastic one.`,
    concepts: [
      { title: 'Impulse', body: r`Force times time equals change in momentum. An airbag stretches the stop from a few milliseconds to around a tenth of a second, so the same change comes with a far smaller force.` },
      { title: 'Conservation', body: r`If no outside force acts, the vector sum of momenta stays fixed. A 60 kg skater who throws a 3 kg ball forward at 10 m/s drifts backwards at 0.5 m/s.` },
      { title: 'Elastic collisions', body: r`Kinetic energy is conserved as well as momentum, and in one dimension the objects separate as fast as they approached. When equal masses collide head-on, they swap velocities.` },
      { title: 'Inelastic collisions', body: r`Some kinetic energy goes into heat, sound and bending. The loss is greatest when the objects stick together, but the total momentum is unchanged.` },
      { title: 'Centre of mass', body: r`The mass-weighted average position moves as if all the external force acted there. A firework's fragments fly everywhere, but until one lands (and ignoring air) their centre of mass follows the original parabola.` },
      { title: 'Rockets', body: r`Each kilogram of exhaust carries momentum backwards, and the rocket gains as much forwards. The gain grows only as the logarithm of the mass ratio, so rockets are mostly fuel.` },
    ],
    equations: [
      { tex: r`\vec p = m\vec v, \quad \sum\vec F = \frac{d\vec p}{dt}`, label: r`Net force is the rate of change of momentum`, vars: r`$\vec p$: momentum (kg m/s); $m$: mass (kg); $\vec v$: velocity (m/s)` },
      { tex: r`\vec J = \int\vec F\,dt = \Delta\vec p`, label: r`Impulse: force added up over time`, vars: r`$\vec J$: impulse (N s = kg m/s)` },
      { tex: r`m_1\vec v_1 + m_2\vec v_2 = m_1\vec v_1' + m_2\vec v_2'`, label: r`Total momentum before equals total after (isolated system)`, vars: r`Unprimed: before the collision; primed: after` },
      { tex: r`\Delta v = v_e\ln\frac{m_0}{m_f}`, label: r`Rocket equation, with no gravity or drag`, vars: r`$\Delta v$: gain in speed (m/s); $v_e$: exhaust speed relative to the rocket (m/s); $m_0, m_f$: mass before and after the burn (kg)` },
    ],
    misconception: r`"Momentum is lost when things crash and stop." Two equal lumps of clay that collide head-on and stop had zero total momentum from the start, since momentum has direction. It was the kinetic energy that turned into something else.`,
    quiz: [
      { q: r`A rubber ball and a clay ball have equal mass and hit a door at the same speed. The rubber ball bounces back and the clay sticks. Which pushes the door harder overall, measured by impulse?`, choices: ['The clay, because it stays in contact', 'They are equal, since they had equal momentum', 'It depends on which ball is larger', 'The rubber ball, because its momentum changes more'], answer: 3, why: r`The clay's momentum goes from $mv$ to about 0; the rubber's goes from $mv$ to nearly $-mv$, a change of almost $2mv$. The door receives the opposite of whatever change the ball undergoes.` },
      { q: r`A cart moving at speed $v$ hits an identical cart at rest and they stick. What fraction of the original kinetic energy is converted to other forms?`, choices: ['None', 'One quarter', 'One half', 'Three quarters'], answer: 2, why: r`Momentum gives a final speed of $v/2$. The kinetic energy is then $\tfrac12(2m)(v/2)^2 = \tfrac14mv^2$, half of the original $\tfrac12mv^2$.` },
      { q: r`A light cart and a heavy cart start at rest. The same force pushes each for the same time. Ignoring friction, how do they compare afterwards?`, choices: ['Same momentum, and the light one has more kinetic energy', 'Same momentum and the same kinetic energy', 'Same kinetic energy, and the heavy one has more momentum', 'The heavy one has more of both'], answer: 0, why: r`Equal impulse gives equal momentum. Kinetic energy is $p^2/2m$, so the lighter cart has more; it also travelled further while being pushed, so more work was done on it.` },
    ],
    leadsTo: r`Angular Momentum is its rotating twin. Ideal Gas & Kinetic Theory gets pressure from molecular impulses, Spaceflight & Transfer Orbits uses the rocket equation, and Relativistic Energy & Momentum repairs the formula for high speeds.`,
  },

  rotation: {
    hook: r`Release a full can of soup and an empty one at the top of a ramp and the full one wins, because it matters where the mass sits.`,
    summary: r`Rotation repeats straight-line mechanics with new characters: angle for position, torque for force and moment of inertia for mass. Torque is force times its lever arm, so where you push matters as much as how hard. Moment of inertia weights each bit of mass by the square of its distance from the axis, so the same object can be easy to spin about one axis and stubborn about another.`,
    concepts: [
      { title: 'Torque', body: r`Push a door at its edge and it swings; push equally hard near the hinge and it barely moves. Only the part of the force at right angles to the line from the axis contributes.` },
      { title: 'Moment of inertia', body: r`$I$ adds up $mr^2$, so mass far from the axis dominates. A hoop has $MR^2$ and a solid disc of the same mass and radius only half of that.` },
      { title: 'Shifting the axis', body: r`The moment of inertia is smallest about an axis through the centre of mass. Move to a parallel axis a distance $d$ away and it grows by $Md^2$.` },
      { title: 'Rolling', body: r`Rolling without slipping means $v = \omega R$, and the point touching the ground is momentarily at rest. The energy is shared between moving and spinning, and the split depends only on how the mass is spread.` },
      { title: 'Balance', body: r`An object stays still if both the net force and the net torque are zero. Torque may be taken about any point, so choose one where an unknown force acts and it drops out.` },
    ],
    equations: [
      { tex: r`\vec\tau = \vec r\times\vec F, \quad \tau = rF\sin\theta`, label: r`Torque: a force and the leverage it has`, vars: r`$\tau$: torque (N m); $\vec r$: from the axis to where the force acts (m); $\theta$: angle between $\vec r$ and $\vec F$` },
      { tex: r`\sum\tau = I\alpha`, label: r`Newton's second law for spinning about a fixed axis`, vars: r`$I$: moment of inertia (kg m²); $\alpha$: angular acceleration (rad/s²)` },
      { tex: r`I = \int r_\perp^2\,dm, \quad I = I_{\text{cm}} + Md^2`, label: r`Moment of inertia, and how it grows when the axis moves`, vars: r`$r_\perp$: distance from the axis (m); $I_{\text{cm}}$: value about a parallel axis through the centre of mass; $M$: total mass (kg); $d$: distance between the axes (m)` },
      { tex: r`K = \tfrac12Mv_{\text{cm}}^2 + \tfrac12I_{\text{cm}}\omega^2`, label: r`Kinetic energy of something that moves and spins`, vars: r`$v_{\text{cm}}$: speed of the centre of mass (m/s); $\omega$: angular speed (rad/s)` },
    ],
    misconception: r`"Heavier things roll downhill faster." For rolling without slipping, mass and radius both cancel. A small marble and a huge solid ball tie; a solid ball beats a solid cylinder, which beats a hoop, because of shape alone.`,
    quiz: [
      { q: r`A solid ball, a solid cylinder and a hoop are released together at the top of a ramp and roll without slipping. In what order do they arrive?`, choices: ['Hoop, cylinder, ball', 'All together', 'Ball, cylinder, hoop', 'It depends on their masses'], answer: 2, why: r`The less of the energy that goes into spin, the faster the object moves. $I/MR^2$ is 2/5 for the ball, 1/2 for the cylinder and 1 for the hoop, and the mass cancels.` },
      { q: r`A 30 kg child sits 2 m from the pivot of a seesaw. Where must a 40 kg child sit on the other side to balance it?`, choices: ['2.0 m from the pivot', '1.5 m from the pivot', '2.7 m from the pivot', '1.7 m from the pivot'], answer: 1, why: r`Balance needs equal torques: $30\times2 = 40d$ gives $d = 1.5$ m. The answer 2.7 m puts the heavier child further out, and 1.7 m comes from squaring the distances as if this were moment of inertia.` },
      { q: r`Two identical masses are fixed to the ends of a light rod spinning about its centre. You move both masses to half their distance from the centre. By what factor does the moment of inertia change?`, choices: [r`$1/2$`, r`$2$`, r`It does not change, since the mass is the same`, r`$1/4$`], answer: 3, why: r`Each contributes $mr^2$, and halving $r$ divides that by 4. Mass alone does not fix the moment of inertia; its placement counts twice over.` },
    ],
    leadsTo: r`Angular Momentum comes next. Rotating & Accelerating Frames and Rigid Bodies & the Inertia Tensor handle axes that move, where $I$ becomes a tensor.`,
  },

  'angular-momentum': {
    hook: r`A figure skater speeds up by pulling in their arms, and a collapsing stellar core can end up spinning dozens of times a second for the same reason.`,
    summary: r`Angular momentum measures how much rotation a system has about a chosen point, and external torque is the rate at which it changes. With no external torque it is conserved, so if mass moves inwards the spin must quicken. It is a vector along the axis, which is why a spinning wheel resists being tilted and moves sideways when you try.`,
    concepts: [
      { title: 'Straight lines count too', body: r`A particle moving in a straight line has angular momentum about any point off that line: momentum times the closest distance. That is why running at a playground roundabout and jumping on sets it turning.` },
      { title: 'Conservation', body: r`With no outside torque, $I\omega$ stays fixed. Halve the moment of inertia and the spin rate doubles.` },
      { title: 'Energy is not conserved', body: r`The skater's kinetic energy is $L^2/2I$, so it rises as $I$ falls. The extra comes from the muscles that drag the arms inwards.` },
      { title: 'Precession', body: r`A torque at right angles to the spin turns the axis instead of tipping it over. A leaning top circles slowly for this reason, and the Earth's axis swings round once in about 26,000 years.` },
      { title: 'Orbits', body: r`Gravity pulls along the line to the Sun and so gives no torque about it. A planet's angular momentum is constant, and it moves fastest where it is closest.` },
    ],
    equations: [
      { tex: r`\vec L = \vec r\times\vec p`, label: r`Angular momentum of a particle about a point`, vars: r`$\vec L$: angular momentum (kg m²/s); $\vec r$: position measured from that point (m); $\vec p$: momentum (kg m/s)` },
      { tex: r`L = I\omega`, label: r`For a body spinning about a fixed symmetry axis`, vars: r`$I$: moment of inertia (kg m²); $\omega$: angular speed (rad/s)` },
      { tex: r`\sum\vec\tau_{\text{ext}} = \frac{d\vec L}{dt}`, label: r`External torque changes it; without torque it is conserved`, vars: r`$\vec\tau_{\text{ext}}$: external torque (N m), about the same fixed point or the centre of mass` },
      { tex: r`\Omega = \frac{Mgd}{I\omega}`, label: r`Precession rate of a fast-spinning top`, vars: r`$\Omega$: precession rate (rad/s); $M$: mass (kg); $d$: distance from the pivot to the centre of mass (m); valid when $\Omega \ll \omega$` },
    ],
    misconception: r`"A skater speeds up because pulling in the arms applies a torque." The pull points straight at the axis, so its torque is zero. The spin rises because $L$ must not change while $I$ falls.`,
    quiz: [
      { q: r`A skater pulls in their arms and their moment of inertia falls to half. Ignoring friction, what happens to the rotational kinetic energy?`, choices: ['It doubles', 'It stays the same', 'It halves', 'It quadruples'], answer: 0, why: r`$K = L^2/2I$ with $L$ fixed, so halving $I$ doubles $K$. The angular speed also doubles. Quadrupling would need $I$ to stay the same while $\omega$ doubled.` },
      { q: r`You stand at rest on a frictionless turntable holding a wheel that spins anticlockwise as seen from above. You turn the wheel upside down. What happens to you?`, choices: ['Nothing, since you started at rest', 'You turn clockwise', 'You turn anticlockwise', 'You begin to turn, then stop when the wheel is fully inverted'], answer: 2, why: r`The wheel's angular momentum goes from $+L$ to $-L$. The total must stay $+L$, so you take up $+2L$ and turn the way the wheel was first spinning. You keep turning as long as the wheel stays inverted.` },
      { q: r`A comet's nearest approach to the Sun is 1 AU and its farthest point is 9 AU. How do its speeds at those two points compare?`, choices: ['3 times faster when nearest', 'The same at both', '81 times faster when nearest', '9 times faster when nearest'], answer: 3, why: r`At both points the velocity is perpendicular to the line from the Sun, so $L = mrv$ and $r v$ is the same at each. Nine times closer means nine times faster. The factor 3 would apply to two separate circular orbits.` },
    ],
    leadsTo: r`Kepler's Laws and Asteroids, Comets & Formation rely on it in space. Spectra & the Bohr Atom finds that it comes in lumps, and Angular Momentum & Spin shows that particles carry some without turning at all.`,
  },

  gravitation: {
    hook: r`The force that pulls an apple down also holds the Moon in place; weaken it by the square of the distance and the numbers match.`,
    summary: r`Every mass attracts every other with a force proportional to the product of the masses and inversely proportional to the square of the distance between their centres. A uniform sphere pulls on outside objects as if all its mass sat at its centre. Gravitational potential energy is negative, rising to zero infinitely far away, and an object is bound if its total energy is below zero.`,
    concepts: [
      { title: 'Inverse square', body: r`The Moon is 60 Earth radii away, so gravity there should be $1/60^2$ of ours: 0.0027 m/s². That is exactly the acceleration needed to hold the Moon in its orbit.` },
      { title: 'Where g comes from', body: r`$g = GM/R^2$ at the surface of a planet. Mars has 11% of the Earth's mass but only 53% of its radius, which gives 3.7 m/s² rather than something a ninth as strong as ours.` },
      { title: 'Shell theorem', body: r`Outside a spherical shell, gravity acts as if the mass were at the centre. Inside a hollow shell it cancels completely, everywhere, not only at the middle.` },
      { title: 'Potential energy', body: r`Far from the ground $mgh$ fails and $U = -GMm/r$ takes over. The minus sign says that you must supply energy to pull two masses apart.` },
      { title: 'Escape speed', body: r`Give an object enough kinetic energy to bring the total up to zero and it never comes back. For the Earth that takes 11.2 km/s, whatever the mass or, ignoring air, the direction.` },
      { title: 'Orbits', body: r`For a circular orbit gravity provides exactly $mv^2/r$. Higher orbits are slower: 7.7 km/s for the space station but 3.1 km/s for a geostationary satellite.` },
    ],
    equations: [
      { tex: r`F = \frac{Gm_1m_2}{r^2}`, label: r`Newton's law of gravitation: always attractive`, vars: r`$F$: force on each mass (N); $G = 6.674\times10^{-11}$ N m²/kg²; $m_1, m_2$: masses (kg); $r$: distance between centres (m)` },
      { tex: r`U = -\frac{Gm_1m_2}{r}`, label: r`Gravitational potential energy, zero at infinite distance`, vars: r`$U$: energy of the pair (J)` },
      { tex: r`v_{\text{orb}} = \sqrt{\frac{GM}{r}}, \quad v_{\text{esc}} = \sqrt{\frac{2GM}{r}}`, label: r`Circular orbit speed, and escape speed from the same distance`, vars: r`$M$: mass of the central body (kg), much larger than the orbiting mass; $r$: distance from its centre (m)` },
    ],
    misconception: r`"There is no gravity in space." At the height of the space station gravity is still about 89% as strong as on the ground. Astronauts float because they and the station are falling together.`,
    quiz: [
      { q: r`A planet has twice the mass and twice the radius of the Earth. What is $g$ at its surface?`, choices: ['Half of ours', 'The same as ours', 'Twice ours', 'Four times ours'], answer: 0, why: r`$g \propto M/R^2 = 2/4 = 1/2$. The larger mass is more than offset by standing further from the centre.` },
      { q: r`Suppose the Earth were hollow, a thin shell with the same mass and radius. What would you weigh floating inside, halfway between the centre and the shell?`, choices: ['Half your normal weight', 'Four times your normal weight, being closer to the centre', 'You would be pulled outwards to the nearest wall', 'Nothing'], answer: 3, why: r`Inside a uniform shell the nearby patch pulls harder, but there is more shell on the far side, and with an inverse-square force the two cancel exactly. The half-weight answer belongs to a solid, uniform Earth.` },
      { q: r`A satellite in a circular orbit is moved to a circular orbit of four times the radius. What happens to its speed and period?`, choices: ['Speed doubles, period doubles', 'Speed halves, period becomes 8 times longer', 'Speed halves, period doubles', 'Speed is unchanged, period becomes 4 times longer'], answer: 1, why: r`$v\propto1/\sqrt r$ gives half the speed. The path is 4 times longer at half the speed, so it takes 8 times as long, in agreement with $T^2\propto r^3$.` },
    ],
    leadsTo: r`Kepler's Laws follows directly. Central Forces & Orbits solves the general case, Charge & Coulomb's Law has the same form with two signs, and The Equivalence Principle begins the theory that replaced it.`,
  },

  oscillations: {
    hook: r`Guitar strings, quartz watches, tall buildings in the wind and atoms in a crystal all shake in very nearly the same way.`,
    summary: r`When a force pulls something back in proportion to how far it has moved, the motion is a sine wave in time. Its frequency is set by stiffness and inertia, not by how big the swing is. Energy passes back and forth between kinetic and potential while the total stays fixed. Nearly anything disturbed slightly from a stable resting point behaves this way.`,
    concepts: [
      { title: 'Restoring force', body: r`$F = -kx$: the further you pull it, the harder it pulls back. The minus sign makes it an oscillation; without it, the object would run away.` },
      { title: 'Period ignores amplitude', body: r`A bigger swing covers more distance but gets proportionally more force, and the two cancel exactly. That is what makes a vibrating crystal a good clock.` },
      { title: 'Stiffness against inertia', body: r`$\omega = \sqrt{k/m}$. Quadruple the mass and the period doubles; quadruple the stiffness and it halves.` },
      { title: 'Energy exchange', body: r`At the ends all the energy is stored, in the middle it is all motion. The total, $\tfrac12kA^2$, goes as the square of the amplitude.` },
      { title: 'Pendulum', body: r`For small swings, $T = 2\pi\sqrt{L/g}$ with no mass in it; a 1 m pendulum takes 2.0 s. At a swing of 60° to each side the period is about 7% longer, because $\sin\theta$ falls behind $\theta$.` },
      { title: 'Damping and resonance', body: r`Friction makes the swings die away. Push in time with the natural frequency and they build up instead, which is how you pump a playground swing.` },
    ],
    equations: [
      { tex: r`m\frac{d^2x}{dt^2} = -kx`, label: r`The equation behind all simple harmonic motion`, vars: r`$x$: displacement from equilibrium (m); $m$: mass (kg); $k$: spring constant (N/m)` },
      { tex: r`x(t) = A\cos(\omega t + \phi), \quad \omega = \sqrt{\frac km}`, label: r`Its solution, and the frequency it must have`, vars: r`$A$: amplitude (m); $\omega$: angular frequency (rad/s); $\phi$: phase (rad); period $T = 2\pi/\omega$ (s)` },
      { tex: r`E = \tfrac12mv^2 + \tfrac12kx^2 = \tfrac12kA^2`, label: r`Total energy, constant if there is no friction`, vars: r`$E$: energy (J); $v$: velocity (m/s)` },
      { tex: r`T = 2\pi\sqrt{\frac Lg}`, label: r`Period of a simple pendulum for small swings`, vars: r`$L$: length from pivot to bob (m); $g$: 9.8 m/s²` },
    ],
    misconception: r`"At the turning point the object is at rest, so nothing acts on it." The force and the acceleration are greatest there. They are zero in the middle, just where the object moves fastest.`,
    quiz: [
      { q: r`You double the amplitude of a mass on an ideal spring. What happens to its maximum speed and its period?`, choices: ['Speed doubles, period doubles', 'Speed stays the same, period doubles', 'Speed doubles, period stays the same', 'Speed quadruples, period stays the same'], answer: 2, why: r`The period depends only on $m$ and $k$. The maximum speed is $\omega A$, so it doubles. It is the energy that quadruples.` },
      { q: r`A pendulum and a mass on a spring both have a period of 1 s on Earth. On the Moon, where $g$ is about one sixth as strong, what are their periods?`, choices: ['Both about 2.4 s', 'Pendulum about 2.4 s, spring 1 s', 'Pendulum 1 s, spring about 2.4 s', 'Pendulum about 6 s, spring 1 s'], answer: 1, why: r`A pendulum's period goes as $1/\sqrt g$, and $\sqrt6\approx2.4$. The spring's restoring force has nothing to do with gravity, which only shifts the resting point if the mass hangs.` },
      { q: r`A mass oscillates with amplitude $A$. At what displacement are its kinetic and potential energies equal?`, choices: [r`About $0.71A$`, r`$0.5A$`, r`$0.25A$`, r`$0$, at the midpoint`], answer: 0, why: r`Half the total energy is stored when $\tfrac12kx^2 = \tfrac14kA^2$, so $x = A/\sqrt2$. At $0.5A$ only a quarter of the energy is potential, because it goes as the square.` },
    ],
    leadsTo: r`Mechanical Waves links many oscillators in a row, and Damped & Driven Oscillators adds friction and a push. RC, RL & RLC Circuits oscillate by the same equation, and Quantum Harmonic Oscillator reappears all over modern physics.`,
  },

  fluids: {
    hook: r`A steel ship floats, a steel nail sinks, and the same reasoning tells you how a submarine does both.`,
    summary: r`Pressure is force per area, and in a fluid at rest it increases with depth because of the weight of fluid above. That difference between top and bottom pushes any submerged object upwards with a force equal to the weight of fluid it displaces. When a fluid flows, conservation of mass makes it speed up in narrow sections, and conservation of energy (Bernoulli's equation) makes the pressure drop where the speed rises at the same height.`,
    concepts: [
      { title: 'Pressure with depth', body: r`Every 10 m of water adds about one atmosphere (100 kPa). The shape of the container does not matter, only the vertical depth, so a thin tall pipe can burst a barrel.` },
      { title: 'Buoyancy', body: r`The upward push equals the weight of fluid displaced. A floating object sinks in just far enough to displace its own weight; ice has 92% of the density of water, so about 8% of it shows (nearer 10% in the sea).` },
      { title: 'Pressure is passed on', body: r`Squeeze an enclosed fluid and the extra pressure appears everywhere. In a hydraulic jack a piston with 100 times the area gives 100 times the force, moving 1/100 as far.` },
      { title: 'Continuity', body: r`What flows in must flow out. Halve the diameter of a hose and the water moves four times faster, because the area falls by four.` },
      { title: 'Bernoulli', body: r`Along a streamline, faster flow at the same height goes with lower pressure. The pressure difference is what speeds the fluid up, so it is the cause, not a side effect.` },
      { title: 'Viscosity', body: r`Real fluids rub against themselves, which Bernoulli ignores. In smooth flow through a thin pipe the rate goes as the radius to the fourth power, so a slightly narrowed artery matters a great deal.` },
    ],
    equations: [
      { tex: r`P = P_0 + \rho gh`, label: r`Pressure at depth in a fluid of constant density`, vars: r`$P_0$: pressure at the surface (Pa); $\rho$: fluid density (kg/m³), 1000 for water; $g$: 9.8 m/s²; $h$: depth (m)` },
      { tex: r`F_B = \rho_{\text{fluid}}\,V_{\text{disp}}\,g`, label: r`Buoyant force: the weight of displaced fluid`, vars: r`$V_{\text{disp}}$: volume of fluid pushed aside (m³); $\rho_{\text{fluid}}$: density of the fluid, not of the object (kg/m³)` },
      { tex: r`A_1v_1 = A_2v_2`, label: r`Continuity: incompressible flow speeds up where the pipe narrows`, vars: r`$A$: cross-sectional area (m²); $v$: average flow speed (m/s)` },
      { tex: r`P + \tfrac12\rho v^2 + \rho gy = \text{constant}`, label: r`Bernoulli: energy per volume along a streamline`, vars: r`$y$: height (m); valid for steady, incompressible flow with negligible viscosity` },
    ],
    misconception: r`"Heavy things sink and light things float." Average density decides. A 100,000-tonne ship floats because its hull encloses mostly air, while a one-gram steel bead goes to the bottom.`,
    quiz: [
      { q: r`Ice cubes float in a glass filled to the brim with water. When the ice melts, what happens to the water level?`, choices: ['The glass overflows', 'The level drops', 'It depends on how much ice there is', 'The level stays the same'], answer: 3, why: r`Floating ice displaces its own weight of water, and once melted it is exactly that weight of water, so it fills the space it was displacing. Ice resting on land is different: it adds to sea level when it melts.` },
      { q: r`A steel block and an aluminium block of the same volume are fully submerged in water. Which feels the greater buoyant force?`, choices: ['The aluminium block, because it is lighter', 'They feel the same force', 'The steel block, because it is denser', 'Neither feels any, because both sink'], answer: 1, why: r`Buoyancy depends on the volume of water displaced, which is the same for both. They sink because their weights exceed it, not because it is missing.` },
      { q: r`Water flows through a level pipe that narrows to half its diameter. In the narrow part the water is`, choices: ['faster, and at lower pressure', 'faster, and at higher pressure', 'slower, and at higher pressure', 'the same speed, and at lower pressure'], answer: 0, why: r`Continuity makes it four times faster. To gain that speed it must be pushed from behind harder than from in front, so the pressure ahead, in the narrow part, is lower. It is tempting to think squeezing raises the pressure.` },
    ],
    leadsTo: r`Temperature & Heat brings in convection. Inside a Star balances gravity against pressure in the same way as a diver's depth, and The Lorenz System & Chaos started as a simplified model of a convecting fluid.`,
  },
} satisfies GalaxyContent
