import type { GalaxyContent } from '../data/types'

const t = String.raw

export default {
  equivalence: {
    hook: t`GPS clocks are built to tick slightly slow on the ground, because in orbit they gain 38 microseconds a day, time enough for light to cover 11 km.`,
    summary: t`Gravity accelerates everything equally, whatever it is made of. Einstein took this seriously: inside a small closed box, no experiment can tell whether you are at rest on a planet or being accelerated through empty space, nor whether you are falling freely or floating far from everything. It follows that light bends in a gravitational field and that clocks lower down tick more slowly. Real gravity gives itself away only over a larger region, through tides.`,
    concepts: [
      { title: 'All things fall alike', body: t`The mass that resists acceleration and the mass that feels gravity are equal to about one part in $10^{15}$, tested in orbit by the MICROSCOPE satellite. In Newton's theory this is an unexplained coincidence.` },
      { title: 'Free fall is the natural state', body: t`A falling accelerometer reads zero. One on your desk reads $9.8\ \mathrm{m/s^2}$ upwards. In this view it is the desk that accelerates, pushed up by the ground, and the falling apple that does not.` },
      { title: 'Light bends', body: t`In an accelerating lift a light beam crossing the cabin appears to curve down. By equivalence it must do so in gravity as well. The effect across a room is far smaller than an atom, but the Sun shifts starlight measurably.` },
      { title: 'Clocks and height', body: t`A clock 1 m higher runs faster by about one part in $10^{16}$. In 1960 Pound and Rebka measured this with gamma rays in a 22.5 m tower, and optical clocks now resolve millimetres.` },
      { title: 'Tides are the real thing', body: t`Two balls falling side by side in a wide lift drift together, because each falls towards the centre of the Earth. No choice of falling frame removes that. It is the seed of the idea of curvature.` },
    ],
    equations: [
      { tex: t`\frac{\Delta f}{f} \approx -\frac{gh}{c^2}`, label: 'Gravitational redshift: light climbing a height h loses frequency', vars: t`$f$: frequency (Hz); $g$: gravitational acceleration (m/s$^2$); $h$: height climbed (m), small enough that $g$ is constant; $c$: speed of light (m/s)` },
      { tex: t`\frac{d\tau}{dt} \approx 1+\frac{\Phi}{c^2}-\frac{v^2}{2c^2}`, label: 'Rate of a slow clock in weak gravity, compared with a distant clock at rest', vars: t`$\tau$: time shown by the clock (s); $t$: time of a clock far away (s); $\Phi$: Newtonian potential (J/kg), negative near a mass; $v$: speed (m/s)` },
      { tex: t`\Delta a \approx \frac{2GM}{r^3}\,\Delta r`, label: 'Tidal acceleration between two falling objects, one above the other', vars: t`$\Delta r$: separation (m); $r$: distance from the centre of mass $M$ (kg); side by side, they are drawn together with half this strength` },
    ],
    misconception: t`Astronauts on the space station do not float because there is no gravity up there. At 400 km it is still about 89% as strong as on the ground. They float because they, and everything around them, are falling together.`,
    quiz: [
      {
        q: t`A helium balloon floats on a string in a closed car. The car accelerates forwards. Which way does the balloon lean?`,
        choices: [t`Backwards, like the passengers`, t`Forwards`, t`It stays vertical, because it is weightless`, t`Forwards at first, then backwards`],
        answer: 1,
        why: t`Accelerating forwards is equivalent to extra gravity pointing backwards. "Down" tilts to the rear, denser air collects there, and a balloon goes the opposite way to "down".`,
      },
      {
        q: t`Two identical atomic clocks agree. One spends a year on top of a mountain 3 km high, then they are compared side by side. What do they show?`,
        choices: [t`The mountain clock is behind, because gravity is weaker there`, t`They agree, because identical clocks tick identically`, t`The mountain clock is ahead by about 10 seconds`, t`The mountain clock is ahead by about 10 microseconds`],
        answer: 3,
        why: t`The rate difference is $gh/c^2\approx3.3\times10^{-13}$, and over $3.2\times10^7$ s that adds up to about 10 $\mu$s (rotation of the Earth changes this a little). What counts is the potential, which is higher on the mountain.`,
      },
      {
        q: t`You are in a sealed, freely falling laboratory. Which observation could show you that you are near a planet and not in empty space?`,
        choices: [t`Two balls released at rest a few metres apart slowly change their separation`, t`A ball you release floats beside you`, t`Your bathroom scale reads zero`, t`A clock and a pendulum disagree`],
        answer: 0,
        why: t`Floating and zero weight happen in both cases; that is the equivalence principle. Relative drift comes from gravity differing from place to place, which free fall cannot cancel.`,
      },
    ],
    leadsTo: t`If free fall is the natural motion and gravity shows itself only in how neighbouring paths converge, the right language is that of curved geometry: metrics, then geodesics.`,
  },

  metrics: {
    hook: t`One formula for the distance between neighbouring points tells you everything about a space, including whether it is curved, without ever stepping outside it.`,
    summary: t`A metric is a rule that turns small coordinate differences into real, measurable intervals: lengths along rulers and times on clocks. Coordinates themselves are arbitrary labels, like house numbers. In special relativity the rule is the same everywhere; in general relativity it changes from place to place, and those changes are gravity. Here the signature is $(-,+,+,+)$, as in Hartle and Carroll, so a clock's path has negative $ds^2$.`,
    concepts: [
      { title: 'Intervals, not coordinates', body: t`On a globe, one degree of longitude is 111 km at the equator and nothing at the pole. The metric holds that information. Coordinate differences mean nothing measurable until the metric has converted them.` },
      { title: 'Timelike, null, spacelike', body: t`$ds^2<0$ separates events a clock can visit in turn, and $\sqrt{-ds^2}/c$ is the time it shows. $ds^2=0$ is the path of light. $ds^2>0$ is a distance that a ruler can measure.` },
      { title: 'Curvature from within', body: t`On a sphere the angles of a triangle add up to more than 180°, and a circle has less circumference than $2\pi$ times its radius. Surveyors can find this out without seeing the sphere from space.` },
      { title: 'Locally flat', body: t`Zoom in far enough and any smooth spacetime looks like special relativity. This is the equivalence principle in mathematical form. Curvature shows only in second derivatives of the metric.` },
      { title: 'Curved time does the work', body: t`For slow objects, everyday gravity comes almost entirely from the time part of the metric. The Earth warps clock rates by less than a part in a billion, and that is enough to hold you down.` },
    ],
    equations: [
      { tex: t`ds^2 = g_{\mu\nu}\,dx^\mu dx^\nu`, label: 'The metric turns coordinate steps into measured intervals (sum over repeated indices)', vars: t`$ds^2$: interval (m$^2$); $g_{\mu\nu}$: metric, a symmetric $4\times4$ array with 10 independent entries; $dx^\mu$: coordinate differences, $\mu=0,1,2,3$` },
      { tex: t`ds^2 = -c^2dt^2+dx^2+dy^2+dz^2`, label: 'Flat spacetime, signature (-,+,+,+)', vars: t`$t$: time (s); $x,y,z$: positions (m); $c$: speed of light (m/s)` },
      { tex: t`ds^2 \approx -\left(1+\frac{2\Phi}{c^2}\right)c^2dt^2+\left(1-\frac{2\Phi}{c^2}\right)(dx^2+dy^2+dz^2)`, label: 'Weak, static gravity as geometry', vars: t`$\Phi$: Newtonian potential (J/kg), with $|\Phi|\ll c^2$; near the Earth's surface $\Phi/c^2\approx-7\times10^{-10}$` },
      { tex: t`d\tau = \frac{1}{c}\sqrt{-ds^2}`, label: 'Proper time: what a clock carried along the path records', vars: t`$\tau$: proper time (s), for timelike intervals` },
    ],
    misconception: t`The rubber sheet with a heavy ball is misleading twice over. It uses gravity to explain gravity, and it shows only curved space, whereas it is mostly the curving of time that makes things fall. Nor does spacetime need a higher dimension to curve into; curvature is about measurements made inside it.`,
    quiz: [
      {
        q: t`A surface has the metric $ds^2=dr^2+r^2d\phi^2$, whose entries vary from place to place. Is it curved?`,
        choices: [t`Yes, because $g_{\phi\phi}$ depends on $r$`, t`Yes, because it contains an angle`, t`No, it is a flat plane in polar coordinates`, t`You cannot tell without looking at it from outside`],
        answer: 2,
        why: t`Put $x=r\cos\phi$, $y=r\sin\phi$ and it becomes $dx^2+dy^2$. Varying metric entries may only reflect the choice of coordinates. Real curvature is what no change of coordinates can remove.`,
      },
      {
        q: t`At some point near a massive object $ds^2=-0.81\,c^2dt^2+\dots$ A clock sits there at rest while the coordinate time $t$ advances by 10 s. What does it show?`,
        choices: [t`8.1 s`, t`9.0 s`, t`10 s`, t`11.1 s`],
        answer: 1,
        why: t`$d\tau=\sqrt{0.81}\,dt=0.9\,dt$. Forgetting the square root gives 8.1 s.`,
      },
      {
        q: t`Ants on a large sphere draw a circle by walking a distance $r$ out from a point in every direction. How does its circumference compare with $2\pi r$?`,
        choices: [t`Smaller`, t`Larger`, t`Equal`, t`Smaller or larger, depending on where the centre is`],
        answer: 0,
        why: t`It equals $2\pi R\sin(r/R)$, less than $2\pi r$. Think of the equator drawn from the pole: circumference $4r$, not $6.28r$. On a saddle it would be larger.`,
      },
    ],
    leadsTo: t`With a metric in hand you can ask for the straightest paths, the geodesics, which are how matter and light move. The Einstein equation then says which metric a given distribution of matter produces.`,
  },

  geodesics: {
    hook: t`A thrown ball, the orbiting Moon and a ray of starlight are all doing the same thing: going as straight as they can.`,
    summary: t`In general relativity gravity is not a force that pulls objects off straight lines. Free objects follow geodesics, the straightest paths that curved spacetime allows. For something with mass, that is a path along which its own clock records the most time, compared with nearby paths. The equation for a geodesic contains Christoffel symbols, which are built from the slopes of the metric and take the place of Newton's gravitational field.`,
    concepts: [
      { title: 'Longest time', body: t`Of all nearby paths between two events, the freely falling one has the greatest proper time. It is the twin paradox made into a law: any detour that needs an engine costs you ageing.` },
      { title: 'Straight means no turning', body: t`Walk on a globe always putting one foot directly in front of the other and you trace a great circle. A geodesic does the same in spacetime: it carries its own direction along unchanged.` },
      { title: 'Christoffel symbols', body: t`They tell you how your coordinate directions twist from point to point. They can be non-zero in flat space with curved coordinates and can be made zero at any one point, so they are not themselves a measure of curvature.` },
      { title: 'Symmetry gives constants', body: t`If the metric does not depend on time, a freely moving particle has a conserved energy; if not on an angle, a conserved angular momentum. With those, orbits reduce to a one-dimensional problem.` },
      { title: 'Converging paths', body: t`Two people walking north from the equator side by side meet at the pole, though neither turned. Tides are the spacetime version, and the rate at which neighbouring geodesics converge measures curvature.` },
    ],
    equations: [
      { tex: t`\frac{d^2x^\mu}{d\tau^2}+\Gamma^\mu_{\alpha\beta}\frac{dx^\alpha}{d\tau}\frac{dx^\beta}{d\tau} = 0`, label: 'The geodesic equation: free fall in any coordinates', vars: t`$x^\mu(\tau)$: path; $\tau$: proper time (s), replaced by another parameter for light; $\Gamma^\mu_{\alpha\beta}$: Christoffel symbols` },
      { tex: t`\Gamma^\mu_{\alpha\beta} = \tfrac12g^{\mu\nu}\left(\partial_\alpha g_{\nu\beta}+\partial_\beta g_{\nu\alpha}-\partial_\nu g_{\alpha\beta}\right)`, label: 'Christoffel symbols come from first derivatives of the metric', vars: t`$g^{\mu\nu}$: inverse metric; $\partial_\alpha=\partial/\partial x^\alpha$` },
      { tex: t`\frac{d^2x^i}{dt^2} \approx \frac{c^2}{2}\,\partial_i h_{00} = -\partial_i\Phi, \qquad g_{00}=-1+h_{00},\ \ h_{00}=-\frac{2\Phi}{c^2}`, label: `Slow motion in weak gravity gives back Newton's law`, vars: t`$\Phi$: Newtonian potential (J/kg); $i=1,2,3$: space directions; $x^0=ct$, signature $(-,+,+,+)$` },
    ],
    misconception: t`A geodesic in spacetime is not in general the shortest path. For an object with mass it is the path of longest proper time among nearby ones. And an orbit is not a straight line in space: the curve you see is the shadow of a path that is as straight as possible in spacetime.`,
    quiz: [
      {
        q: t`You hold one clock in your hand and throw an identical one straight up, catching it when it falls back. Which has recorded more time?`,
        choices: [t`The one in your hand, because it did not move`, t`The thrown one`, t`Neither, because they started and ended together`, t`The one in your hand, because it is deeper in the gravitational field`],
        answer: 1,
        why: t`The thrown clock was in free fall between the two events, so it had the longest proper time. Speed slows it, but the gain from being higher up is exactly twice as large. The clock in your hand was being accelerated by your hand.`,
      },
      {
        q: t`A black hole's metric does not change when you shift the angle $\phi$ around its axis. What follows for a freely moving particle?`,
        choices: [t`It must move in a circle`, t`Its speed is constant`, t`Its radius is constant`, t`Its angular momentum about that axis is conserved`],
        answer: 3,
        why: t`A symmetry of the metric gives a conserved quantity along every geodesic, just as in Lagrangian mechanics, where a coordinate missing from the Lagrangian has a constant momentum. The orbit itself may have any shape.`,
      },
      {
        q: t`Spacetime near the Earth is very nearly flat, so why does a tossed ball's path curve so visibly within a second?`,
        choices: [t`In one second it also travels 300,000 km in the time direction, so a slight curvature adds up`, t`Air resistance bends it`, t`Space near the ground is strongly curved even though time is not`, t`The ball is not on a geodesic, because a force acts on it`],
        answer: 0,
        why: t`Measured in metres, the path is $3\times10^8$ m long in time and rises about a metre: a circle with a radius of about a light-year. A fast bullet and a slow ball share that same tiny curvature.`,
      },
    ],
    leadsTo: t`Geodesics say how matter moves in a given spacetime. The Einstein equation supplies the other half, how matter shapes spacetime, and the Schwarzschild solution puts both to work.`,
  },

  'einstein-equation': {
    hook: t`One line, published in November 1915, predicts black holes, gravitational waves and the expansion of the universe.`,
    summary: t`The Einstein equation sets a measure of curvature equal to a measure of what is there: energy, momentum, pressure and stress. It is ten coupled equations for the ten components of the metric, and because gravity itself carries energy, they are non-linear. For weak fields and slow matter they give back Newton's law of gravitation. In empty space the source vanishes, but curvature need not, which is how the Sun can hold the Earth across a vacuum.`,
    concepts: [
      { title: 'Curvature on the left', body: t`The Riemann tensor holds the full curvature, 20 independent numbers at each point. Averaging it gives the Ricci tensor, and a small adjustment gives the Einstein tensor $G_{\mu\nu}$, whose divergence is zero automatically.` },
      { title: 'Matter on the right', body: t`$T_{\mu\nu}$ collects energy density, flow of energy, momentum density and stress. Local conservation, $\nabla^\mu T_{\mu\nu}=0$, then follows from the geometry and does not have to be added by hand.` },
      { title: 'Spacetime is stiff', body: t`The constant $8\pi G/c^4$ is $2\times10^{-43}$ per newton. It takes an enormous amount of energy to bend spacetime noticeably.` },
      { title: 'Pressure gravitates', body: t`For a uniform fluid the pull depends on $\rho+3p/c^2$. In ordinary matter the pressure part is negligible, but in a collapsing star it adds to the very gravity it is trying to resist.` },
      { title: 'The cosmological constant', body: t`The equation allows one more term, $\Lambda g_{\mu\nu}$, which acts like an energy of empty space with negative pressure. Observed acceleration of the expansion fits it, but its size is unexplained.` },
      { title: 'Non-linear', body: t`Two solutions added together are not a solution. Merging black holes therefore have no exact formula, and the first full computer simulations of one succeeded only in 2005.` },
    ],
    equations: [
      { tex: t`G_{\mu\nu}+\Lambda g_{\mu\nu} = \frac{8\pi G}{c^4}\,T_{\mu\nu}, \qquad G_{\mu\nu}=R_{\mu\nu}-\tfrac12R\,g_{\mu\nu}`, label: 'The Einstein equation: curvature is set by energy and momentum', vars: t`$R_{\mu\nu}$, $R$: Ricci tensor and scalar (m$^{-2}$); $\Lambda$: cosmological constant (m$^{-2}$), about $1.1\times10^{-52}$; $T_{\mu\nu}$: stress-energy tensor (J/m$^3$); signature $(-,+,+,+)$` },
      { tex: t`\nabla^2\Phi = 4\pi G\rho`, label: 'The weak-field, slow-motion limit: Newtonian gravity', vars: t`$\Phi$: gravitational potential (J/kg); $\rho$: mass density (kg/m$^3$)` },
      { tex: t`T^{\mu\nu} = \left(\rho+\frac{p}{c^2}\right)u^\mu u^\nu+p\,g^{\mu\nu}`, label: 'Stress-energy of a perfect fluid', vars: t`$\rho$: energy density divided by $c^2$ in the rest frame (kg/m$^3$); $p$: pressure (Pa); $u^\mu$: four-velocity (m/s), with $u^\mu u_\mu=-c^2$` },
    ],
    misconception: t`Mass is not the only thing that gravitates. Light, heat, motion and pressure all count, because the source is the whole stress-energy tensor. For ordinary objects rest mass swamps the rest, which is why Newton's theory works so well.`,
    quiz: [
      {
        q: t`In the empty space just outside the Sun, $T_{\mu\nu}=0$. Ignoring $\Lambda$, what can you say about the curvature there?`,
        choices: [t`Spacetime is flat there`, t`The Ricci tensor is zero, but the Riemann tensor is not`, t`Both the Ricci and the Riemann tensors are zero`, t`The curvature is undefined where there is no matter`],
        answer: 1,
        why: t`The equation fixes only the averaged part of curvature at each point. The rest is determined by matter elsewhere, much as an electric field exists in empty space between charges. It is felt as tides.`,
      },
      {
        q: t`A universe is filled evenly with one substance of positive energy density. Which one makes the expansion speed up?`,
        choices: [t`Cold dust, with $p=0$`, t`Radiation, with $p=\rho c^2/3$`, t`Vacuum energy, with $p=-\rho c^2$`, t`A gas with $p=\rho c^2$`],
        answer: 2,
        why: t`The sign of $\rho+3p/c^2$ decides. For vacuum energy it is $-2\rho$, so gravity becomes repulsive. Radiation gives $+2\rho$ and slows the expansion more than dust does, despite pushing outwards.`,
      },
      {
        q: t`You know the exact spacetime of one black hole. Why can you not get two orbiting black holes by adding two copies of it?`,
        choices: [t`Black holes always repel each other`, t`The speed of light would be exceeded`, t`Two black holes would violate conservation of energy`, t`The field equations are non-linear, because the gravitational field is itself a source of gravity`],
        answer: 3,
        why: t`Superposition works for Maxwell's equations in vacuum because light carries no charge. Gravity acts on everything that has energy, its own field included. For weak fields adding is a good approximation.`,
      },
    ],
    leadsTo: t`The simplest exact solution, around a single spherical mass, is the Schwarzschild spacetime. Small ripples on flat space are gravitational waves, and a uniform universe gives cosmology.`,
  },

  schwarzschild: {
    hook: t`One solution explains a small discrepancy in Mercury's orbit, the bending of starlight, and what lies at the edge of a black hole.`,
    summary: t`Outside any spherical mass that does not rotate, the Einstein equation has exactly one vacuum solution, found by Karl Schwarzschild within weeks of Einstein's paper. Far away it is Newton's gravity. Closer in, clocks slow, orbits precess and light bends. If the mass is small enough to fit inside $r_s=2GM/c^2$, that radius is an event horizon. Nothing special happens to you as you cross it, but from then on the centre lies in your future in the same unavoidable way that tomorrow does.`,
    concepts: [
      { title: 'Two different zeros', body: t`In these coordinates something blows up at $r=r_s$ and at $r=0$. The first is a fault of the coordinates, like longitude at the North Pole, and other coordinates remove it. The second is a true singularity, where curvature grows without limit.` },
      { title: 'Slow clocks, stretched light', body: t`A clock held at radius $r$ runs slow by $\sqrt{1-r_s/r}$ for a distant observer. As it nears the horizon its light arrives ever redder and fainter.` },
      { title: 'Orbits with an extra term', body: t`The effective potential gains a term in $-1/r^3$ that beats the centrifugal barrier close in. Ellipses no longer close; Mercury's turns by an extra 43 arcseconds a century.` },
      { title: 'Special radii', body: t`Stable circular orbits end at $3r_s$. At $1.5r_s$ light itself can circle, unstably. The dark disc in the Event Horizon Telescope images is light that came too near that ring and was captured.` },
      { title: 'Inside', body: t`Past the horizon $r$ behaves as a time and must decrease. The longest anyone could last after crossing is about 15 microseconds per solar mass, which is one minute for our galaxy's central black hole.` },
      { title: 'Rotation', body: t`Real black holes spin, and the Kerr solution describes them. It drags space around with it, and up to 29% of the mass could in principle be extracted as rotational energy.` },
    ],
    equations: [
      { tex: t`ds^2 = -\left(1-\frac{r_s}{r}\right)c^2dt^2+\frac{dr^2}{1-r_s/r}+r^2(d\theta^2+\sin^2\theta\,d\phi^2)`, label: 'The Schwarzschild metric, signature (-,+,+,+)', vars: t`$r_s=2GM/c^2$ (m); $t$: time of a distant clock at rest (s); $r$: defined so that a sphere has area $4\pi r^2$ (m); $\theta,\phi$: angles` },
      { tex: t`\frac{V_{\rm eff}}{m} = -\frac{GM}{r}+\frac{L^2}{2r^2}-\frac{GML^2}{c^2r^3}`, label: 'Effective potential for orbits; the last term is new', vars: t`$V_{\rm eff}/m$ in J/kg; $L$: angular momentum per unit mass (m$^2$/s); $m$: mass of the orbiting body` },
      { tex: t`\Delta\phi = \frac{6\pi GM}{c^2a(1-e^2)}`, label: 'Perihelion advance per orbit (weak field)', vars: t`$\Delta\phi$: angle (rad); $a$: semi-major axis (m); $e$: eccentricity` },
      { tex: t`\delta = \frac{4GM}{c^2b}`, label: 'Deflection of light passing a mass, twice the Newtonian guess', vars: t`$\delta$: angle (rad), 1.75 arcseconds at the Sun's edge; $b$: closest distance (m), for $b\gg r_s$` },
    ],
    misconception: t`The horizon is not a wall, and spacetime does not tear there. A freely falling observer crosses it in finite time on their own watch and, if the hole is large, notices nothing. It is the distant observer who never receives light from the moment of crossing.`,
    quiz: [
      {
        q: t`You watch from far away as a probe with a ticking light falls towards a black hole. What do you see?`,
        choices: [t`It speeds up and vanishes through the horizon with a last bright flash`, t`It stops at the horizon and stays visible there for ever`, t`Its ticks come ever more slowly and its light reddens and fades from view, though you never see it cross`, t`It bounces off the horizon`],
        answer: 2,
        why: t`Light sent closer to the horizon takes ever longer to climb out and arrives more redshifted. In principle you never see the crossing; in practice the image goes dark within milliseconds for a stellar-mass hole. The probe itself crosses without delay.`,
      },
      {
        q: t`A clock is held at rest at $r=\tfrac43r_s$. How fast does it tick compared with a distant one?`,
        choices: [t`At half the rate`, t`At a quarter of the rate`, t`At 75% of the rate`, t`At the same rate, since it is outside the horizon`],
        answer: 0,
        why: t`$\sqrt{1-r_s/r}=\sqrt{1-3/4}=\tfrac12$. A quarter is the answer without the square root.`,
      },
      {
        q: t`You have fallen through the horizon and fire a very powerful rocket. What can it do for you?`,
        choices: [t`Get you out, if it is powerful enough`, t`Hold you at a fixed radius`, t`Let you orbit just inside the horizon`, t`Nothing that prevents you from reaching the singularity`],
        answer: 3,
        why: t`Inside, every path that a clock or light can follow leads to smaller $r$; standing still would mean moving faster than light. Firing the engine can even shorten the time you have left, since free fall maximizes proper time.`,
      },
    ],
    leadsTo: t`Merging black holes send out gravitational waves. Adding quantum theory at the horizon gives Hawking radiation and the information puzzle, among the deepest open questions in physics.`,
  },

  'gravitational-waves': {
    hook: t`In September 2015 two detectors in the United States recorded a fifth of a second of trembling from black holes that had merged over a billion years ago.`,
    summary: t`When masses accelerate in a lopsided way, the change in the geometry of space travels outwards as a wave at the speed of light. As it passes, distances across its path stretch one way while they shrink the other, in alternation. The effect is minute: the first event changed LIGO's 4 km arms by some $10^{-18}$ m. Orbiting pairs lose energy this way, spiral together and finish in a rising "chirp", from which we read their masses and distance.`,
    concepts: [
      { title: 'Two polarizations', body: t`A wave travelling towards you squeezes a ring of free particles into an ellipse, first upright, then lying down. The second polarization does the same at 45°. Nothing moves along the direction of travel.` },
      { title: 'No monopole, no dipole', body: t`Conservation of mass-energy forbids radiation from a pulsating sphere, and conservation of momentum forbids the dipole kind that antennas use. What remains is a changing quadrupole, such as two bodies in orbit.` },
      { title: 'Indirect proof', body: t`The orbit of the Hulse-Taylor binary pulsar, found in 1974, shrinks at the rate predicted for loss by gravitational waves, to about 0.2%. It earned a Nobel Prize in 1993.` },
      { title: 'Reading a chirp', body: t`Frequency and its rate of rise give the chirp mass. That fixes how loud the source really is, so the measured amplitude gives its distance with no need for a distance ladder.` },
      { title: 'A new kind of astronomy', body: t`In 2017 a neutron-star merger was caught in both gravitational waves and light. They arrived 1.7 seconds apart after 130 million years, so the two speeds agree to about one part in $10^{15}$.` },
      { title: 'Other wavelengths', body: t`Networks of pulsars reported evidence in 2023 for a background of waves with periods of years, probably from pairs of supermassive black holes. The space mission LISA, planned for the 2030s, will cover the range in between.` },
    ],
    equations: [
      { tex: t`\Box\,\bar h_{\mu\nu} = -\frac{16\pi G}{c^4}\,T_{\mu\nu}`, label: 'Weak gravity obeys a wave equation with matter as its source (Lorenz gauge)', vars: t`$g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}$ with $|h|\ll1$; $\bar h_{\mu\nu}=h_{\mu\nu}-\tfrac12\eta_{\mu\nu}h$; $\Box=-\partial_t^2/c^2+\nabla^2$, signature $(-,+,+,+)$` },
      { tex: t`h_{ij} \sim \frac{2G}{c^4r}\,\ddot Q_{ij}, \qquad \frac{\Delta L}{L} = \tfrac12h`, label: 'Strain at distance r from a changing quadrupole, and its effect on a length', vars: t`$Q_{ij}$: mass quadrupole moment (kg m$^2$); $r$: distance (m); $h$: strain, dimensionless; $\Delta L/L$: for an arm lined up with the wave` },
      { tex: t`P = \frac{32}{5}\,\frac{G^4}{c^5}\,\frac{m_1^2m_2^2(m_1+m_2)}{a^5}`, label: 'Power radiated by two masses in a circular orbit', vars: t`$P$: power (W); $m_1,m_2$: masses (kg); $a$: separation (m); $1.96\times10^2$ W for the Earth and Sun` },
      { tex: t`\mathcal M = \frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}`, label: 'The chirp mass, the combination that sets how fast the pitch rises', vars: t`$\mathcal M$: chirp mass (kg)` },
    ],
    misconception: t`People ask how light can measure the stretching if the light is stretched too. The answer is that LIGO compares arrival times. Light keeps entering at a steady frequency and travels at $c$, so in the lengthened arm it takes longer, and it comes back out of step with the light from the other arm.`,
    quiz: [
      {
        q: t`Two equal black holes circle each other 40 times a second. What is the main frequency of the gravitational waves?`,
        choices: [t`20 Hz`, t`80 Hz`, t`40 Hz`, t`160 Hz`],
        answer: 1,
        why: t`After half an orbit the pair looks the same again, so the pattern repeats twice per turn. This holds for unequal masses too, because the quadrupole does not change when you swap ends.`,
      },
      {
        q: t`An upgrade lets a detector notice strains half as large as before. How many more events of a given kind should it find, if they are spread evenly through nearby space?`,
        choices: [t`About 8 times as many`, t`About 2 times as many`, t`About 4 times as many`, t`About 1.4 times as many`],
        answer: 0,
        why: t`Detectors sense amplitude, which falls as $1/r$, not power, which falls as $1/r^2$. So the reach doubles, and the volume grows by $2^3=8$.`,
      },
      {
        q: t`Which of these sends out no gravitational waves at all?`,
        choices: [t`Two stars in orbit around each other`, t`A spinning neutron star with a small bump on its equator`, t`Two black holes in a head-on collision`, t`A star swelling and shrinking while staying perfectly spherical`],
        answer: 3,
        why: t`Outside a spherical star the metric is Schwarzschild whatever the star does (Birkhoff's theorem), so nothing changes far away. Even a head-on collision has a changing quadrupole.`,
      },
    ],
    leadsTo: t`Gravitational waves measure the expansion rate independently of the distance ladder, test gravity in its strongest form and may one day reach back to the first instants after the Big Bang.`,
  },

  'relativistic-cosmology': {
    hook: t`The most distant matter whose light has reached us is now 46 billion light-years away, although that light has been travelling for only 13.8 billion years.`,
    summary: t`Assume the universe is the same everywhere and in every direction on large scales, and its geometry is almost fixed: one curvature constant and one function of time, the scale factor. The Einstein equation then becomes two ordinary differential equations. Because matter, radiation and vacuum energy thin out at different rates as space grows, they take turns in control. That gives a radiation era, a matter era in which galaxies formed, and an accelerating era that began about six billion years ago.`,
    concepts: [
      { title: 'The FLRW metric', body: t`Galaxies keep fixed coordinates, and the scale factor $a(t)$ multiplies the distances between them. Space at one moment can be flat, closed like a sphere, or open like a saddle.` },
      { title: 'Three eras', body: t`Radiation density falls as $a^{-4}$ (fewer photons, each redshifted), matter as $a^{-3}$, and vacuum energy not at all. Radiation and matter were equal at redshift 3400, matter and vacuum energy at about 0.3.` },
      { title: 'Horizons', body: t`Light has had only a finite time to travel, so there is a furthest distance we can have seen: the particle horizon. In an accelerating universe there is also an event horizon, beyond which signals sent today will never arrive.` },
      { title: 'Several distances', body: t`How far a galaxy is now, how large it looks and how bright it looks give different numbers in an expanding universe. Beyond a redshift of about 1.6, more distant objects of one size actually look larger again.` },
      { title: 'The flatness problem', body: t`With only matter and radiation, any small departure from flat space grows with time. To be so flat now, the universe must have started out flat to better than one part in $10^{15}$ even at one second. Inflation offers a reason.` },
      { title: 'The far future', body: t`If dark energy is truly constant, expansion becomes exponential and other galaxy groups slip out of reach. If it varies, as some recent data hint, the end could be different.` },
    ],
    equations: [
      { tex: t`ds^2 = -c^2dt^2+a^2(t)\left[\frac{dr^2}{1-kr^2}+r^2(d\theta^2+\sin^2\theta\,d\phi^2)\right]`, label: 'The FLRW metric of a uniform universe, signature (-,+,+,+)', vars: t`$t$: time on clocks moving with the galaxies (s); $a$: scale factor, 1 today; $r$: comoving coordinate (m); $k$: curvature constant (m$^{-2}$), positive, zero or negative` },
      { tex: t`\left(\frac{\dot a}{a}\right)^2 = \frac{8\pi G}{3}\rho-\frac{kc^2}{a^2}+\frac{\Lambda c^2}{3}`, label: 'First Friedmann equation: how fast space expands', vars: t`$\rho$: density of matter and radiation (kg/m$^3$); $\Lambda$: cosmological constant (m$^{-2}$)` },
      { tex: t`\frac{\ddot a}{a} = -\frac{4\pi G}{3}\left(\rho+\frac{3p}{c^2}\right)+\frac{\Lambda c^2}{3}`, label: 'Second Friedmann equation: matter brakes, the cosmological constant accelerates', vars: t`$p$: pressure (Pa) of matter and radiation` },
      { tex: t`a\propto t^{1/2}\ \text{(radiation)}, \qquad a\propto t^{2/3}\ \text{(matter)}, \qquad a\propto e^{Ht}\ (\Lambda)`, label: 'Growth of the scale factor in a flat universe with a single ingredient', vars: t`$H=\sqrt{\Lambda c^2/3}$ is constant (s$^{-1}$) in the last case` },
    ],
    misconception: t`Galaxies beyond a redshift of about 1.5 are now receding from us faster than light, and this breaks no rule. Relativity forbids anything overtaking a light ray in its own neighbourhood. It sets no limit on how fast the space between distant places can grow.`,
    quiz: [
      {
        q: t`In a flat universe with only matter, the age is $\tfrac23\cdot\frac{1}{H_0}$, and $1/H_0\approx14$ billion years. The oldest stars are 12 to 13 billion years old. What does this suggest?`,
        choices: [t`Stars formed before the universe did`, t`Our universe is not flat and matter-only; something such as a cosmological constant makes it older`, t`$H_0$ must really be about 140 km/s/Mpc`, t`The universe must contain much more matter than we think`],
        answer: 1,
        why: t`Two thirds of 14 is only 9.3 billion years. Adding dark energy means the expansion was slower in the past for a given rate today, which gives 13.8. More matter would make the age shorter still, and so would a larger $H_0$.`,
      },
      {
        q: t`How can we see matter that is now 46 billion light-years away in a universe 13.8 billion years old?`,
        choices: [t`Its light travelled faster than $c$ in the early universe`, t`The universe is really 46 billion years old`, t`It was much closer when it sent the light, and expansion has carried it away since`, t`Its light took a short cut through curved space`],
        answer: 2,
        why: t`The matter that sent the microwave background was only about 42 million light-years from here at the time. The light has always moved at $c$ locally, while the distance behind and ahead of it kept growing.`,
      },
      {
        q: t`Compare the universe now with when it was a tenth of its present scale. How did the ratio of radiation density to matter density then compare with today's?`,
        choices: [t`It was 10 times larger`, t`It was the same`, t`It was 10 times smaller`, t`It was 10,000 times larger`],
        answer: 0,
        why: t`Radiation goes as $a^{-4}$ and matter as $a^{-3}$, so the ratio goes as $1/a$. The radiation density itself was 10,000 times larger, but the matter density was 1000 times larger as well.`,
      },
    ],
    leadsTo: t`Inflation, dark energy and the first instant all need physics beyond classical general relativity. They are among the open questions gathered at the end of the map.`,
  },
} satisfies GalaxyContent
