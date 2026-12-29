import type { GalaxyContent } from '../data/types'

const r = String.raw

export default {
  'electric-charge': {
    hook: r`A rubbed balloon sticks to the ceiling: a tiny surplus of electrons on a patch of rubber out-pulls the gravity of the entire Earth.`,
    summary: r`Charge comes in two kinds; like charges repel and unlike ones attract, with a force that falls off as the square of the distance. It is never created or destroyed on its own, and it comes in lumps of $e$. Ordinary matter hides its enormous charges by balancing them almost perfectly, so static electricity is the effect of a very slight imbalance.`,
    concepts: [
      { title: 'Conserved and lumpy', body: r`Rubbing moves electrons from one thing to another and makes no new charge. Every free particle ever measured carries a whole-number multiple of $e = 1.602\times10^{-19}$ C.` },
      { title: "Coulomb's law", body: r`Two charges of 1 microcoulomb 10 cm apart push with 0.9 N, the weight of a small apple. Two whole coulombs at 1 m would push with 9 billion newtons.` },
      { title: 'Adding forces', body: r`Each pair acts as if the others were absent, and the forces add as vectors. Most mistakes come from adding sizes and forgetting directions.` },
      { title: 'Conductors and insulators', body: r`In a metal some electrons roam freely, so extra charge spreads out within an instant. On rubber or glass it stays where you put it.` },
      { title: 'Attracting neutral things', body: r`A charged comb pulls the opposite charges in a scrap of paper slightly closer and pushes the like ones away. Closer wins, so the paper is attracted although it is neutral.` },
    ],
    equations: [
      { tex: r`F = k\,\frac{|q_1q_2|}{r^2}, \quad k = \frac{1}{4\pi\varepsilon_0}`, label: r`Coulomb's law: size of the force between two point charges at rest`, vars: r`$F$: force on each (N); $k = 8.988\times10^9$ N m²/C²; $q_1, q_2$: charges (C); $r$: distance (m); $\varepsilon_0 = 8.854\times10^{-12}$ C²/(N m²)` },
      { tex: r`\vec F_{\text{on }1} = \sum_i\vec F_{i\text{ on }1}`, label: r`Superposition: add the separate forces as vectors`, vars: r`$\vec F_{i\text{ on }1}$: force of charge $i$ on charge 1 (N)` },
      { tex: r`q = Ne`, label: r`Net charge is a whole number of elementary charges`, vars: r`$N$: protons minus electrons; $e = 1.602\times10^{-19}$ C` },
    ],
    misconception: r`"Charging something positively means adding protons." Protons are locked in nuclei. In solids it is electrons that move, so a positive object is one that has lost some.`,
    quiz: [
      { q: r`Two small spheres carry charges $+Q$ and $+4Q$. How do the forces on them compare?`, choices: ['The force on each is the same size', r`The force on $+Q$ is 4 times larger`, r`The force on $+4Q$ is 4 times larger`, r`The force on $+4Q$ is 16 times larger`], answer: 0, why: r`Both charges enter the formula as a product, and Newton's third law demands equal and opposite forces. A larger charge makes the push stronger for both.` },
      { q: r`Charges $+q$ and $+4q$ are fixed a distance $d$ apart. Where along the line between them would a third charge feel no force?`, choices: [r`$d/2$ from $+q$`, r`$d/5$ from $+q$`, r`$2d/3$ from $+q$`, r`$d/3$ from $+q$`], answer: 3, why: r`Balance needs $1/x^2 = 4/(d-x)^2$, so $d - x = 2x$ and $x = d/3$. The charge that is 4 times larger must be 2 times further, not 4 times, because of the square.` },
      { q: r`A neutral metal ball hangs from a thread. You bring a positively charged rod near it without touching. What happens?`, choices: ['Nothing, since the ball is neutral', 'It is attracted to the rod', 'It is repelled by the rod', 'It is attracted only if the ball is iron'], answer: 1, why: r`Electrons in the ball shift to the side near the rod, leaving the far side positive. The near charges are closer, so attraction beats repulsion. This has nothing to do with magnetism.` },
    ],
    leadsTo: r`Electric Fields recasts the force as a property of space. Much later, Spectra & the Bohr Atom puts the same force between a proton and an electron and gets the colours of hydrogen.`,
  },

  'electric-field': {
    hook: r`Sharks find fish buried in sand by sensing electric fields weaker than a millionth of a volt per centimetre.`,
    summary: r`A charge changes the space around it, and another charge placed there responds to that change. The electric field at a point is the force per unit charge that a small test charge would feel. It is a vector, fields from several sources add, and drawing field lines shows both direction and strength: the lines crowd together where the field is strong.`,
    concepts: [
      { title: 'Force per charge', body: r`A field of 100 N/C pushes a 2 C charge with 200 N and a $-1$ C charge with 100 N the other way. The field is there whether or not anything feels it.` },
      { title: 'Field lines', body: r`They start on positive charges and end on negative ones, or run off to infinity. They never cross, since the field cannot point two ways at one place.` },
      { title: 'Dipoles', body: r`A positive and a negative charge side by side nearly cancel at a distance, so their field dies as $1/r^3$. In a uniform field a dipole feels a twist but no net force; water in a microwave oven is twisted this way.` },
      { title: 'Inside a conductor', body: r`Free charges move until nothing pushes them, so in a conductor at rest the field inside is zero. A metal box therefore shields its contents, and a car protects you from lightning.` },
      { title: 'Uniform fields', body: r`Between two large, oppositely charged plates the field is nearly the same everywhere. An electron shot across it follows a parabola, like a ball under gravity.` },
    ],
    equations: [
      { tex: r`\vec E = \frac{\vec F}{q}`, label: r`Definition: force per unit of charge`, vars: r`$\vec E$: electric field (N/C, the same as V/m); $\vec F$: force on the test charge (N); $q$: test charge (C), small enough not to disturb the sources` },
      { tex: r`\vec E = \frac{kQ}{r^2}\,\hat r`, label: r`Field of a point charge: outwards if positive`, vars: r`$k = 8.988\times10^9$ N m²/C²; $Q$: source charge (C); $r$: distance (m); $\hat r$: unit vector pointing away from the source` },
      { tex: r`\vec E = \int\frac{k\,dq}{r^2}\,\hat r`, label: r`Field of a spread-out charge: add up the pieces`, vars: r`$dq$: a small piece of charge (C); $r, \hat r$: distance and direction from that piece to the point of interest` },
      { tex: r`\vec\tau = \vec p\times\vec E, \quad p = qd`, label: r`Twist on a dipole in a uniform field`, vars: r`$\vec\tau$: torque (N m); $\vec p$: dipole moment (C m), from the negative to the positive charge; $d$: their separation (m)` },
    ],
    misconception: r`"Charges move along field lines." The lines show the direction of the force, and so of the acceleration, not of the velocity. A charge already moving sideways curves across them, as a thrown ball does not fall straight down.`,
    quiz: [
      { q: r`Equal and opposite charges $+q$ and $-q$ are held a distance apart. What is the electric field at the midpoint?`, choices: ['Zero, since the charges cancel', 'Twice that of one charge, pointing towards the positive one', 'Twice that of one charge, pointing towards the negative one', 'The same as that of one charge alone'], answer: 2, why: r`The field points away from $+q$ and towards $-q$, and at the midpoint those are the same direction, so the two add. They would cancel if the charges were equal and of the same sign.` },
      { q: r`An electron and a proton are released from rest in the same uniform field. How do they start to move?`, choices: ['In opposite directions, the electron accelerating far more', 'In opposite directions with equal accelerations', 'In the same direction, the electron accelerating far more', 'In opposite directions, the electron feeling a far larger force'], answer: 0, why: r`The forces are equal in size and opposite, because the charges are. The electron has 1/1836 of the proton's mass, and so 1836 times the acceleration.` },
      { q: r`A hollow metal box with no charge inside it is placed in a strong electric field. What is the field in the empty space inside?`, choices: ['The same as outside', 'Reversed in direction', 'Weaker, depending on the thickness of the metal', 'Zero'], answer: 3, why: r`Charge on the outer surface rearranges until its field exactly cancels the outside field in the metal and in the cavity. Even thin foil does the job, because the free electrons are so plentiful.` },
    ],
    leadsTo: r`Gauss's Law finds fields by symmetry and Electric Potential replaces the vector by a number. Electrostatics and Classical Fields & Noether's Theorem treat the field as a physical thing in its own right.`,
  },

  'gauss-law': {
    hook: r`Measure the electric field all over the surface of a sealed box and you know exactly how much charge is inside, without opening it.`,
    summary: r`Electric flux counts the field passing out through a surface. Gauss's law says that the total flux out of any closed surface equals the charge inside divided by $\varepsilon_0$, whatever the shape. It is always true, but it gives you the field easily only when symmetry guarantees that the field is constant over a surface you can choose: spheres, long cylinders and wide flat sheets.`,
    concepts: [
      { title: 'Flux', body: r`Only the part of the field at right angles to the surface counts, like rain through a window frame. Tilt the frame edge-on and nothing goes through.` },
      { title: 'Only enclosed charge counts', body: r`An outside charge sends as many lines in as out, so its net flux is zero. It still affects the field on the surface.` },
      { title: 'Using symmetry', body: r`For a charged ball the field must point straight out and depend only on distance. Then the flux is just $E\times4\pi r^2$, and one division gives $E$.` },
      { title: 'Point, line, sheet', body: r`The field falls as $1/r^2$ from a point, as $1/r$ from a long line, and not at all from a wide sheet. The lines spread out sideways in two directions, one or none, which matches the power of $r$.` },
      { title: 'Charge on conductors', body: r`Draw the surface just inside the metal, where $E = 0$: no flux, so no net charge within. Any excess charge sits on the outside surface.` },
    ],
    equations: [
      { tex: r`\oint\vec E\cdot d\vec A = \frac{Q_{\text{enc}}}{\varepsilon_0}`, label: r`Gauss's law: flux out of a closed surface measures the charge inside`, vars: r`$d\vec A$: patch of surface (m²), pointing outwards; $Q_{\text{enc}}$: net charge enclosed (C); $\varepsilon_0 = 8.854\times10^{-12}$ C²/(N m²)` },
      { tex: r`E = \frac{\lambda}{2\pi\varepsilon_0r}`, label: r`Field near a long, straight line of charge`, vars: r`$\lambda$: charge per length (C/m); $r$: distance from the line (m), much less than its length` },
      { tex: r`E = \frac{\sigma}{2\varepsilon_0} \;\text{(sheet)}, \quad E = \frac{\sigma}{\varepsilon_0} \;\text{(at a conductor's surface)}`, label: r`Fields next to flat charge`, vars: r`$\sigma$: charge per area (C/m²); the conductor has field on one side only, hence twice the value` },
    ],
    misconception: r`"Zero flux means zero field." An empty box in a uniform field has lines entering one side and leaving the other. The net flux is zero while the field is not zero anywhere on it.`,
    quiz: [
      { q: r`A point charge sits at the centre of a sphere. You double the sphere's radius. What happens to the total electric flux through it?`, choices: ['It halves', 'It stays the same', 'It doubles', 'It falls to a quarter'], answer: 1, why: r`The enclosed charge has not changed. The field at the surface falls to a quarter while the area grows by four, and the two cancel exactly. That is special to a $1/r^2$ law.` },
      { q: r`Charge is spread uniformly through a solid insulating ball of radius $R$. How does the field at $R/2$ compare with that at the surface?`, choices: ['It is 4 times as strong', 'It is zero', 'It is one eighth as strong', 'It is half as strong'], answer: 3, why: r`A sphere of radius $R/2$ holds 1/8 of the charge, and being twice as close multiplies the field by 4, giving 1/2. Zero would be right for a conductor, whose charge is all on the surface.` },
      { q: r`You are 1 cm from a very large, uniformly charged flat sheet. You move to 2 cm. What happens to the field?`, choices: ['It stays the same', 'It falls to one half', 'It falls to one quarter', 'It falls to one eighth'], answer: 0, why: r`The field lines run parallel and do not spread, so the field stays $\sigma/2\varepsilon_0$. From further away you "see" more of the sheet, which makes up for the distance. It fails only when you are far enough to notice the edges.` },
    ],
    leadsTo: r`Capacitors & Dielectrics applies the flat sheet. Electrostatics rewrites the law as an equation at each point of space, and it is the first of the four in Maxwell's Equations & Light.`,
  },

  'electric-potential': {
    hook: r`A bird can perch on a 100,000-volt line unharmed, because what drives a current is a difference in potential, not the potential itself.`,
    summary: r`Electric potential, measured in volts, is potential energy per unit charge. The field points downhill in potential, and its strength is the steepness of the slope. Because potential is a plain number, contributions from many charges simply add with their signs, which is often far easier than adding field vectors.`,
    concepts: [
      { title: 'Energy per charge', body: r`One volt is one joule per coulomb. Move a coulomb through a 12 V battery and it gains 12 J, whichever route it takes.` },
      { title: 'Field is the slope', body: r`Drop 100 V over 1 cm and the field is 10,000 V/m. Dry air breaks down and sparks at about 3 million V/m, so a 3 mm spark needs roughly 10,000 V.` },
      { title: 'Equipotentials', body: r`These are like contour lines on a map. Moving along one takes no work, and field lines cross them at right angles.` },
      { title: 'Electron-volts', body: r`One eV is the energy an electron gains crossing 1 V, $1.602\times10^{-19}$ J. Chemistry deals in a few eV per bond, X-ray tubes in tens of thousands.` },
      { title: 'Conductors', body: r`A conductor at rest is all at one potential. Charge crowds onto sharp points and makes the field there strong, which is why lightning rods work and high-voltage parts are rounded.` },
    ],
    equations: [
      { tex: r`V_B - V_A = -\int_A^B\vec E\cdot d\vec l`, label: r`Potential difference: work per charge against the field`, vars: r`$V$: potential (V = J/C); $\vec E$: field (V/m); $d\vec l$: step along any path from $A$ to $B$ (m)` },
      { tex: r`U = qV`, label: r`Potential energy of a charge placed at potential $V$`, vars: r`$U$: energy (J); $q$: charge (C), including its sign` },
      { tex: r`V = \sum_i\frac{kq_i}{r_i}`, label: r`Potential of point charges, taking zero to be infinitely far away`, vars: r`$k = 8.988\times10^9$ N m²/C²; $q_i$: charges with their signs (C); $r_i$: distances to the point (m)` },
      { tex: r`E_x = -\frac{\partial V}{\partial x}`, label: r`The field is the downhill slope of the potential`, vars: r`$E_x$: component of the field along $x$ (V/m)` },
    ],
    misconception: r`"Where the potential is zero, the field is zero." Halfway between equal and opposite charges the potential is zero, yet the field there is strong. The field depends on how the potential changes, not on its value.`,
    quiz: [
      { q: r`Two equal positive charges are fixed some distance apart. At the midpoint between them, with zero potential at infinity,`, choices: ['both field and potential are zero', 'the field is zero and the potential is negative', 'the field is zero and the potential is positive', 'the field is not zero and the potential is zero'], answer: 2, why: r`The fields point in opposite directions and cancel. The potentials are positive numbers and add up. With charges of opposite sign it would be the other way round.` },
      { q: r`An electron is released from rest in an electric field. Which way does it go?`, choices: ['Towards higher potential, losing potential energy', 'Towards lower potential, losing potential energy', 'Towards higher potential, gaining potential energy', 'Along an equipotential, keeping its potential energy'], answer: 0, why: r`Anything released from rest moves so that its potential energy falls. With $U = qV$ and $q$ negative, lower energy means higher potential. "Falls to lower voltage" is right only for positive charges.` },
      { q: r`A proton (charge $e$, mass $m$) and an alpha particle (charge $2e$, mass $4m$) are accelerated from rest through the same voltage. How do they compare afterwards?`, choices: ['Same kinetic energy, same speed', 'Alpha has twice the energy and is faster', 'Alpha has 4 times the energy and equal speed', 'Alpha has twice the energy and is slower'], answer: 3, why: r`Energy gained is $qV$, so the alpha gets twice as much. Speed goes as $\sqrt{q/m}$, and its ratio of charge to mass is half the proton's, so it is slower by $1/\sqrt2$.` },
    ],
    leadsTo: r`Capacitors & Dielectrics and Current & DC Circuits are built on voltage. Laplace's Equation & Images solves for potential in harder settings, and the Schrödinger equation takes a potential energy as its input.`,
  },

  capacitors: {
    hook: r`A defibrillator spends seconds charging a capacitor and then empties it through the heart in a few thousandths of a second.`,
    summary: r`A capacitor is two conductors separated by an insulator, carrying equal and opposite charges. Its capacitance is the charge it holds per volt, and depends only on shape, size and the material in the gap. It stores energy in the electric field between the plates. Slipping in an insulator (a dielectric) weakens the field for the same charge and so raises the capacitance.`,
    concepts: [
      { title: 'Charge per volt', body: r`A 1000 microfarad capacitor at 12 V holds 12 mC on one plate and $-12$ mC on the other. The capacitor as a whole stays neutral.` },
      { title: 'Geometry', body: r`Larger plates hold more charge, and a smaller gap means less voltage for the same charge. Plates of 1 m² held 1 mm apart make only 9 nF, so real ones use very thin layers, rolled up.` },
      { title: 'Energy in the field', body: r`The first charge moves across for free and the last against the full voltage, so on average it is $V/2$. That is where the half in $\tfrac12QV$ comes from.` },
      { title: 'Dielectrics', body: r`The insulator's molecules stretch or turn, and their charge partly cancels the field. Water would do this 80-fold, plastics 2 to 3 times, and many also withstand more voltage than air.` },
      { title: 'Series and parallel', body: r`In parallel, capacitances add, as if the plates were joined into bigger ones. In series the reciprocals add and the total is smaller than any one of them, opposite to resistors.` },
    ],
    equations: [
      { tex: r`C = \frac QV`, label: r`Definition of capacitance`, vars: r`$C$: capacitance (F = C/V); $Q$: size of the charge on each plate (C); $V$: voltage between them (V)` },
      { tex: r`C = \frac{\kappa\varepsilon_0A}{d}`, label: r`Parallel plates: large area, small gap`, vars: r`$\kappa$: dielectric constant (1 for vacuum); $\varepsilon_0 = 8.854\times10^{-12}$ F/m; $A$: plate area (m²); $d$: gap (m), much smaller than the plates` },
      { tex: r`U = \tfrac12CV^2 = \frac{Q^2}{2C}`, label: r`Stored energy; choose the form by what stays fixed`, vars: r`$U$: energy (J)` },
      { tex: r`u = \tfrac12\varepsilon_0E^2`, label: r`Energy per volume in an electric field in vacuum`, vars: r`$u$: energy density (J/m³); $E$: field (V/m)` },
    ],
    misconception: r`"A charged capacitor has a net charge." It has $+Q$ and $-Q$, which total zero. Charging it moves electrons from one plate round to the other; what it stores is separation, and so energy.`,
    quiz: [
      { q: r`A capacitor is charged and disconnected from the battery. You then pull the plates to twice the distance. What happens to the voltage and the stored energy?`, choices: ['Both halve', 'Voltage stays the same, energy halves', 'Voltage doubles, energy is unchanged', 'Both double'], answer: 3, why: r`The charge has nowhere to go, so $Q$ is fixed while $C$ halves. Then $V = Q/C$ and $U = Q^2/2C$ both double. The extra energy is the work you did pulling opposite charges apart.` },
      { q: r`A capacitor stays connected to a battery while you slide in a dielectric with $\kappa = 3$. What happens to the charge on it?`, choices: ['It triples', 'It falls to a third', 'It stays the same', 'It becomes 9 times larger'], answer: 0, why: r`The battery holds $V$ fixed while $C$ triples, so $Q = CV$ triples and the battery supplies the difference. The charge would stay the same if the capacitor had been disconnected first.` },
      { q: r`One capacitor connected to a battery stores energy $U$. What total energy is stored by two such capacitors in series across the same battery?`, choices: [r`$2U$`, r`$U/2$`, r`$U$`, r`$U/4$`], answer: 1, why: r`In series the total capacitance is $C/2$, and at the same voltage $\tfrac12CV^2$ is halved. Each capacitor has half the voltage and stores $U/4$, and there are two of them.` },
    ],
    leadsTo: r`RC, RL & RLC Circuits puts capacitors to work in time. Electric Fields in Matter explains $\kappa$, and Field Energy, Momentum & Poynting takes energy stored in fields seriously.`,
  },

  'dc-circuits': {
    hook: r`Electrons in a flashlight's wiring creep along more slowly than a snail, yet the bulb lights the moment you press the switch.`,
    summary: r`Current is the rate at which charge flows past a point. Voltage pushes it and resistance limits it, with $V = IR$ for ordinary conductors. Two bookkeeping rules solve any circuit: what flows into a junction flows out, and the voltage gains and drops around any closed loop add to zero. Energy is delivered at the rate $IV$.`,
    concepts: [
      { title: 'Slow drift, fast signal', body: r`Charge fills the wire already, like water in a full pipe. The electrons drift at a fraction of a millimetre per second, but the field that sets them moving spreads at nearly the speed of light.` },
      { title: 'Resistance', body: r`It grows with length and shrinks with thickness. Ohm's law is a property of some materials, not a law of nature; a diode or a lamp filament does not follow it.` },
      { title: "Kirchhoff's rules", body: r`The junction rule is conservation of charge; the loop rule is conservation of energy. Guess a current's direction, and a negative answer simply means that it flows the other way.` },
      { title: 'Series and parallel', body: r`In series the same current passes through every resistor, and resistances add. In parallel every branch has the same voltage across it, and each new branch gives another route, so the total resistance falls.` },
      { title: 'Power', body: r`At 120 V a 1,200 W kettle draws 10 A. Thin wires carry the same current with more resistance, and so they get hot, which is why fuses exist.` },
      { title: 'Internal resistance', body: r`A real battery acts like an ideal one with a small resistor inside. Draw a large current and part of the voltage is lost there, which is why headlights dim as a car starts.` },
    ],
    equations: [
      { tex: r`I = \frac{dQ}{dt} = nqv_dA`, label: r`Current, and how it arises from drifting charges`, vars: r`$I$: current (A = C/s); $n$: carriers per volume (1/m³); $q$: charge of each (C); $v_d$: drift speed (m/s); $A$: cross-section (m²)` },
      { tex: r`V = IR, \quad R = \frac{\rho L}{A}`, label: r`Ohm's law, and the resistance of a wire`, vars: r`$R$: resistance (ohm); $\rho$: resistivity (ohm m); $L$: length (m)` },
      { tex: r`P = IV = I^2R = \frac{V^2}{R}`, label: r`Power; the last two forms apply to resistors`, vars: r`$P$: power (W); $V$: voltage across the component (V)` },
      { tex: r`R_{\text{series}} = \sum_iR_i, \quad \frac1{R_{\text{parallel}}} = \sum_i\frac1{R_i}`, label: r`Combining resistors`, vars: r`$R_i$: the individual resistances (ohm)` },
    ],
    misconception: r`"Current is used up by the bulb." Exactly as much flows out as flows in. What the bulb takes is energy: each coulomb leaves at a lower potential than it had on arriving.`,
    quiz: [
      { q: r`Two identical bulbs are in series with an ideal battery. You connect a plain wire across one of them. What happens to the other? (Treat bulb resistance as constant.)`, choices: ['It goes out', 'It stays as bright', 'It shines with 4 times the power', 'It shines with twice the power'], answer: 2, why: r`The wire bypasses one bulb, so the other gets the full voltage, twice what it had. Power goes as $V^2$, so it quadruples. The bypassed bulb goes dark.` },
      { q: r`Two bulbs are marked 60 W and 100 W, both rated for 120 V. You connect them in series across 120 V. Which is brighter?`, choices: ['The 100 W bulb', 'The 60 W bulb', 'They are equal, since they carry the same current', 'Neither lights at all'], answer: 1, why: r`The 60 W bulb has the higher resistance ($R = V^2/P$). In series both carry the same current, so $I^2R$ is larger for it. The rating holds only when each bulb gets its full 120 V.` },
      { q: r`You plug more and more appliances into sockets on the same household circuit. What happens?`, choices: ['Total resistance falls and total current rises', 'Total resistance rises and total current falls', 'The current is shared, so each gets less', 'The voltage is divided equally among them'], answer: 0, why: r`Sockets are wired in parallel. Each appliance gets the full voltage and draws its own current, and the supply wires carry the sum, until the breaker trips. The other answers describe a series connection.` },
    ],
    leadsTo: r`Ampère's Law & Field Sources finds the magnetic field of a current. RC, RL & RLC Circuits adds time, and Electrons in Metals explains where resistance comes from.`,
  },

  'magnetic-force': {
    hook: r`The aurora forms rings around the poles because the Earth's magnetic field steers charged particles instead of letting them come straight in.`,
    summary: r`A magnetic field pushes on moving charges, at right angles both to their motion and to the field. Since the push is always sideways, it can turn a charge but never speed it up or slow it down. In a uniform field that makes circles and helices, and the time to go round does not depend on the speed. A current is many moving charges, so wires feel the force too, and that is how motors turn.`,
    concepts: [
      { title: 'Always sideways', body: r`Point the fingers of your right hand along the velocity, curl them towards $\vec B$, and your thumb gives the force on a positive charge. Reverse it for an electron. Motion along the field feels nothing.` },
      { title: 'Circles', body: r`The magnetic force plays the inward role, so $r = mv/|q|B$. A faster particle makes a bigger circle in the same time, and the cyclotron accelerator is built on that fact.` },
      { title: 'No work done', body: r`A force at right angles to the motion does no work. Only an electric field can change a charged particle's kinetic energy; a magnet just redirects it.` },
      { title: 'Velocity selector', body: r`With $\vec E$ and $\vec B$ crossed, the forces cancel only for particles with $v = E/B$. Those go straight on, whatever their charge or mass, into a mass spectrometer.` },
      { title: 'Force on a wire', body: r`A wire carrying 10 A across a 0.5 T field feels 5 N on each metre. In a loop, opposite sides are pushed opposite ways, giving a torque and no net force.` },
    ],
    equations: [
      { tex: r`\vec F = q\left(\vec E + \vec v\times\vec B\right)`, label: r`Lorentz force: everything a charge feels from both fields`, vars: r`$q$: charge with its sign (C); $\vec v$: velocity (m/s); $\vec E$: electric field (V/m); $\vec B$: magnetic field (T)` },
      { tex: r`r = \frac{mv_\perp}{|q|B}, \quad T = \frac{2\pi m}{|q|B}`, label: r`Radius and period of circling in a uniform field`, vars: r`$m$: mass (kg); $v_\perp$: speed at right angles to the field (m/s); $T$: period (s), independent of speed below relativistic speeds` },
      { tex: r`\vec F = I\vec L\times\vec B`, label: r`Force on a straight wire in a uniform field`, vars: r`$I$: current (A); $\vec L$: length of the wire, along the current (m)` },
      { tex: r`\tau = NIAB\sin\theta`, label: r`Torque on a flat coil: the principle of a motor`, vars: r`$\tau$: torque (N m); $N$: number of turns; $A$: area (m²); $\theta$: angle between the field and the coil's axis` },
    ],
    misconception: r`"Magnets pull on electric charges." A charge at rest feels nothing from a steady magnetic field, however strong. A charge moving through it is pushed sideways, not towards either pole.`,
    quiz: [
      { q: r`A proton circles in a uniform magnetic field. An identical proton enters at twice the speed. How does its orbit compare?`, choices: ['Same radius, half the period', 'Twice the radius, twice the period', 'Half the radius, same period', 'Twice the radius, same period'], answer: 3, why: r`$r = mv/qB$ doubles, and a path twice as long at twice the speed takes the same time. A longer period would forget that the faster proton also covers its bigger circle more quickly.` },
      { q: r`An electron moves north through a magnetic field that points straight up. Which way is it pushed?`, choices: ['East', 'Up', 'West', 'South'], answer: 2, why: r`North crossed with up gives east, the direction for a positive charge. The electron is negative, so it is pushed west. The force can never be along the field or along the motion.` },
      { q: r`A charged particle flies through a region with a steady magnetic field and no electric field, and comes out in a different direction. What has happened to its kinetic energy?`, choices: ['It is unchanged', 'It has increased', 'It has decreased', 'It depends on the sign of the charge'], answer: 0, why: r`The force was at right angles to the velocity all along, so it did no work. The momentum has changed, since its direction has, but its size and the speed have not.` },
    ],
    leadsTo: r`Ampère's Law & Field Sources says where magnetic fields come from. Accelerators & Detectors bends particles with them, and Relativistic Electrodynamics shows that electric and magnetic forces are one thing seen from different frames.`,
  },

  'magnetic-sources': {
    hook: r`In 1820 Hans Christian Ørsted saw a compass needle swing beside a wire carrying current, and two separate subjects became one.`,
    summary: r`Magnetic fields are made by moving charge. Around a long straight wire the field runs in circles; wind the wire into a long coil and the circles merge into a strong, uniform field inside. The Biot-Savart law adds up the contribution of every bit of current, and Ampère's law gives the result quickly when there is enough symmetry. Magnetic field lines have no starting or ending points, because there are no magnetic charges.`,
    concepts: [
      { title: 'Circles around a wire', body: r`Point your right thumb along the current and your fingers curl the way the field goes. At 1 cm from a wire carrying 10 A it is 0.2 mT, about four times the Earth's field.` },
      { title: "Ampère's law", body: r`Walk any closed loop, adding up the field along your path, and the total is $\mu_0$ times the current passing through the loop. Currents outside affect the field but not the total.` },
      { title: 'Solenoids', body: r`Inside a long coil the field depends on the current and the number of turns per metre, not on the width. MRI scanners use superconducting ones to reach 1.5 to 3 T.` },
      { title: 'Wires act on each other', body: r`Parallel currents attract, opposite ones repel. Each wire sits in the other's field, and it is worth working out the directions once with your hand.` },
      { title: 'No magnetic charges', body: r`Cut a bar magnet in half and you get two magnets, each with both poles. No isolated pole has ever been found.` },
      { title: 'Permanent magnets', body: r`In iron, the electrons' built-in magnetism lines up across whole regions called domains. A magnet is one in which most domains agree, and strong heating scrambles them.` },
    ],
    equations: [
      { tex: r`d\vec B = \frac{\mu_0}{4\pi}\,\frac{I\,d\vec l\times\hat r}{r^2}`, label: r`Biot-Savart law: the field from a small piece of steady current`, vars: r`$\mu_0 = 1.257\times10^{-6}$ T m/A; $I$: current (A); $d\vec l$: short piece of wire along the current (m); $r, \hat r$: distance (m) and direction from it to the point` },
      { tex: r`\oint\vec B\cdot d\vec l = \mu_0I_{\text{enc}}`, label: r`Ampère's law for steady currents`, vars: r`$I_{\text{enc}}$: net current passing through the loop (A), with sign from the right-hand rule` },
      { tex: r`B = \frac{\mu_0I}{2\pi r}, \quad B = \mu_0nI`, label: r`Fields of a long straight wire, and inside a long solenoid`, vars: r`$r$: distance from the wire (m); $n$: turns per metre (1/m); $B$: field (T)` },
      { tex: r`\frac FL = \frac{\mu_0I_1I_2}{2\pi d}`, label: r`Force per length between long parallel wires`, vars: r`$F/L$: force per metre (N/m); $I_1, I_2$: currents (A); $d$: separation (m)` },
    ],
    misconception: r`"The field near a wire points towards or away from it, like that of a charge." It goes round the wire. A compass held above a current points across the wire, and held below it, the opposite way.`,
    quiz: [
      { q: r`A loose metal spring hangs vertically and a large steady current is passed through it. What does the spring do?`, choices: ['It stretches, since like currents repel', 'It contracts', 'It twists but keeps its length', 'Nothing, as the forces on each turn cancel'], answer: 1, why: r`Neighbouring turns carry current in the same direction, and parallel currents attract. The rule is the reverse of the one for charges.` },
      { q: r`You double both the number of turns and the length of a long solenoid, and keep the current the same. What happens to the field inside?`, choices: ['It doubles', 'It halves', 'It becomes 4 times larger', 'It stays the same'], answer: 3, why: r`Only turns per metre matter, $B = \mu_0nI$, and that has not changed. To strengthen the field you must wind more tightly, add layers or raise the current.` },
      { q: r`A coaxial cable carries current $I$ out along its core and $I$ back along its outer sheath. What is the magnetic field outside the cable?`, choices: ['Zero', r`$\mu_0I/2\pi r$`, r`$\mu_0I/\pi r$`, r`$\mu_0I/4\pi r$`], answer: 0, why: r`A circle around the whole cable encloses $I - I = 0$, and symmetry then makes the field zero everywhere on it. That is why such cables do not disturb their neighbours. The third choice adds the currents as if they ran the same way.` },
    ],
    leadsTo: r`Electromagnetic Induction turns the connection round. Magnetostatics & Vector Potential gives the full theory, and Magnetism in Solids explains why iron is special.`,
  },

  induction: {
    hook: r`Drop a strong magnet down a copper pipe and it drifts down in slow motion, although copper is not magnetic.`,
    summary: r`When the magnetic flux through a loop changes, a voltage appears around it. It does not matter whether the field changes, the loop moves or it turns. The induced current always flows so as to oppose the change that caused it, which is energy conservation at work. Generators, transformers, induction hobs and guitar pickups all depend on this one effect.`,
    concepts: [
      { title: 'Change is what counts', body: r`A strong, steady field through a still loop does nothing. A weak field that changes quickly can produce a large voltage.` },
      { title: "Lenz's law", body: r`Push a north pole towards a loop and the loop becomes a magnet that pushes back. If it helped instead, the magnet would speed up by itself and you would get energy for free.` },
      { title: 'Motional emf', body: r`Slide a rod across a field and the magnetic force drives its charges to the ends. An airliner with a 60 m wingspan at 250 m/s, crossing a vertical field of 50 microtesla, gets about 0.75 V between its wing tips.` },
      { title: 'Eddy currents', body: r`In solid metal the induced currents swirl and heat it. They slow the magnet in the pipe, brake some trains without contact and warm the pan on an induction hob.` },
      { title: 'Generators, transformers', body: r`Spin a coil in a field and you get alternating voltage. Two coils on one iron core trade voltage for current in proportion to their turns, but only when the current is changing.` },
      { title: 'Inductance', body: r`A coil also reacts to changes in its own current, so current in it cannot jump. Open a switch suddenly and the collapsing field can make a spark.` },
    ],
    equations: [
      { tex: r`\Phi_B = \int\vec B\cdot d\vec A`, label: r`Magnetic flux: how much field passes through the loop`, vars: r`$\Phi_B$: flux (Wb = T m²); $\vec B$: field (T); $d\vec A$: patch of the area spanned by the loop (m²)` },
      { tex: r`\mathcal E = -N\frac{d\Phi_B}{dt}`, label: r`Faraday's law; the minus sign is Lenz's law`, vars: r`$\mathcal E$: induced emf (V); $N$: number of turns, each with flux $\Phi_B$` },
      { tex: r`\mathcal E = BLv`, label: r`Voltage across a rod moving through a field`, vars: r`$L$: length of the rod (m); $v$: speed (m/s); rod, velocity and field all at right angles` },
      { tex: r`\mathcal E = -L\frac{dI}{dt}, \quad U = \tfrac12LI^2`, label: r`An inductor resists changes in current and stores energy`, vars: r`$L$: inductance here (H), not length; $I$: current (A); $U$: energy (J)` },
    ],
    misconception: r`"The induced current opposes the magnetic field." It opposes the change in flux. If the field through a loop is weakening, the induced current flows in the direction whose own field props it up.`,
    quiz: [
      { q: r`A wire loop is pulled at steady speed into, across and out of a region of uniform magnetic field wider than the loop. When does current flow?`, choices: ['The whole time it is in the field', 'Only when it is completely inside', 'While entering and leaving, in opposite directions', 'While entering and leaving, in the same direction'], answer: 2, why: r`Current needs changing flux. Fully inside a uniform field, the flux is large but constant. It rises on the way in and falls on the way out, so the currents are opposite.` },
      { q: r`You push the north pole of a magnet towards a loop, then hold it still, then pull it away. What does the loop do to the magnet at each stage?`, choices: ['Repels, does nothing, attracts', 'Attracts, does nothing, repels', 'Repels, repels, repels', 'Repels, attracts, does nothing'], answer: 0, why: r`The loop resists each change: it pushes back on the approach and tries to hold on as the magnet leaves. While the magnet is still, the flux is steady and there is no current.` },
      { q: r`A power company sends the same power down the same line at 10 times the voltage. How does the heat lost in the line change?`, choices: ['It is 10 times larger', 'It is 10 times smaller', 'It is unchanged', 'It is 100 times smaller'], answer: 3, why: r`For the same power, ten times the voltage means a tenth of the current, and the loss is $I^2R$. Using $V^2/R$ goes wrong because $V$ there is the small drop along the line, not the voltage it is run at.` },
    ],
    leadsTo: r`RC, RL & RLC Circuits uses inductors. Maxwell's Equations & Light finds the partner effect, a changing electric field that makes a magnetic one, and Superconductivity gives a magnet that floats and does not drift down.`,
  },

  'ac-circuits': {
    hook: r`Turning the dial of an old radio changes a capacitor until one circuit rings at the frequency of your station and ignores all the others.`,
    summary: r`Capacitors and inductors bring time into circuits. With a resistor, either one makes voltages and currents approach their final values exponentially. Together they pass energy back and forth and oscillate, exactly like a mass on a spring. Driven by an alternating voltage, such a circuit responds most strongly at its own natural frequency.`,
    concepts: [
      { title: 'RC time constant', body: r`A capacitor charging through a resistor gets 63% of the way in one time constant, $RC$, and over 99% in five. With 10 kilo-ohms and 100 microfarads, $RC$ is one second.` },
      { title: 'First instant, long after', body: r`An uncharged capacitor acts like a plain wire at first and like a gap at the end. An inductor does the opposite: it blocks at first and ends as a plain wire.` },
      { title: 'LC oscillation', body: r`Charge plays the part of position, current of velocity, $L$ of mass and $1/C$ of stiffness. Energy moves between the electric and the magnetic field, and resistance is the friction.` },
      { title: 'Reactance', body: r`A capacitor hinders low frequencies and an inductor hinders high ones. A loudspeaker's crossover uses this to send bass and treble to different cones.` },
      { title: 'Phase', body: r`In a capacitor the current peaks a quarter cycle before the voltage, in an inductor a quarter cycle after. Neither uses up energy on average; only resistance does.` },
      { title: 'Resonance', body: r`Where the two reactances are equal they cancel, and only $R$ limits the current. The smaller $R$ is, the taller and narrower the peak.` },
    ],
    equations: [
      { tex: r`V_C(t) = V_0\left(1 - e^{-t/RC}\right)`, label: r`Capacitor charging from zero through a resistor`, vars: r`$V_C$: capacitor voltage (V); $V_0$: battery voltage (V); $R$: resistance (ohm); $C$: capacitance (F); $RC$: time constant (s)` },
      { tex: r`I(t) = \frac{V_0}{R}\left(1 - e^{-Rt/L}\right)`, label: r`Current building up in an inductor; time constant $L/R$`, vars: r`$L$: inductance (H); $I$: current (A)` },
      { tex: r`\omega_0 = \frac1{\sqrt{LC}}`, label: r`Natural frequency, where a series circuit resonates`, vars: r`$\omega_0$: angular frequency (rad/s); divide by $2\pi$ for hertz` },
      { tex: r`Z = \sqrt{R^2 + \left(\omega L - \frac1{\omega C}\right)^2}`, label: r`Impedance of a series RLC circuit: the AC version of resistance`, vars: r`$Z$: ratio of voltage amplitude to current amplitude (ohm); $\omega$: driving angular frequency (rad/s)` },
    ],
    misconception: r`"Voltages around a series AC circuit must add up like ordinary numbers." They do at every instant, but their peaks come at different times. At resonance the peak voltage across the capacitor can be many times that of the source, balanced by an opposite one across the inductor.`,
    quiz: [
      { q: r`A 10 V battery, a switch and a 100 ohm resistor feed a second 100 ohm resistor that has an uncharged capacitor in parallel with it. What current leaves the battery just after the switch closes, and what current long after?`, choices: ['0.05 A, then 0 A', '0.1 A, then 0.05 A', '0.05 A, then 0.1 A', '0.1 A, then 0 A'], answer: 1, why: r`At first the capacitor acts like a wire and shorts out the second resistor, leaving 100 ohms. Once full it carries no current, leaving 200 ohms. The current does not fall to zero, since the second resistor still provides a path.` },
      { q: r`In an LC circuit you replace the capacitor by one with 4 times the capacitance. What happens to the oscillation frequency?`, choices: ['It doubles', 'It falls to a quarter', 'It becomes 4 times higher', 'It halves'], answer: 3, why: r`Frequency goes as $1/\sqrt{LC}$. A larger capacitor is like a softer spring, so the oscillation is slower, by the square root of 4.` },
      { q: r`A small treble speaker would be damaged by strong low notes. What should be wired in series with it?`, choices: ['A capacitor', 'An inductor', 'A resistor', 'A battery'], answer: 0, why: r`A capacitor's reactance, $1/\omega C$, is large at low frequency and small at high, so it holds back the bass. An inductor would do the reverse, and a resistor would quieten everything alike.` },
    ],
    leadsTo: r`Electronics & Signals builds filters and amplifiers from these. Damped & Driven Oscillators is the same mathematics in mechanics, and Building a Quantum Computer uses superconducting circuits that behave like LC oscillators.`,
  },

  'em-waves': {
    hook: r`Two constants measured on a laboratory bench with charges and coils combine to give the speed of light.`,
    summary: r`Four equations hold everything about classical electricity and magnetism. The older laws were inconsistent for changing currents until Maxwell added a term: a changing electric field also makes a magnetic field. With that term added, the two fields can sustain each other and travel through empty space at $1/\sqrt{\mu_0\varepsilon_0}$, which is $3.00\times10^8$ m/s. Light is such a wave, and so are radio, X-rays and the warmth you feel from a fire.`,
    concepts: [
      { title: 'The four equations', body: r`Charges make electric fields. There are no magnetic charges. Changing magnetic fields make electric ones, and currents and changing electric fields make magnetic ones.` },
      { title: 'Displacement current', body: r`Between the plates of a charging capacitor no charge flows, yet there is a magnetic field, just as around the wires. The growing electric field takes over from the current.` },
      { title: 'Shape of the wave', body: r`$\vec E$ and $\vec B$ are at right angles to each other and to the direction of travel, given by $\vec E\times\vec B$. In vacuum they peak together, with $E = cB$.` },
      { title: 'One family, many names', body: r`From radio waves metres long, through visible light at 400 to 700 nm, to gamma rays smaller than an atom, only the wavelength differs. All travel at the same speed in vacuum.` },
      { title: 'Energy and push', body: r`Sunlight brings 1361 W to each square metre above the atmosphere. It also carries momentum, enough to push a sail gently or to bend a comet's dust tail.` },
      { title: 'Polarization', body: r`The direction of $\vec E$ is the polarization. A filter passes only the component along its axis, and crossed filters go dark, which is evidence that light is a transverse wave.` },
    ],
    equations: [
      { tex: r`\oint\vec E\cdot d\vec A = \frac{Q}{\varepsilon_0}, \quad \oint\vec B\cdot d\vec A = 0`, label: r`Gauss's laws: electric field lines start on charge, magnetic ones never start`, vars: r`$Q$: charge enclosed (C); $\varepsilon_0 = 8.854\times10^{-12}$ C²/(N m²); $d\vec A$: patch of a closed surface (m²)` },
      { tex: r`\oint\vec E\cdot d\vec l = -\frac{d\Phi_B}{dt}, \quad \oint\vec B\cdot d\vec l = \mu_0\left(I + \varepsilon_0\frac{d\Phi_E}{dt}\right)`, label: r`Faraday's law, and Ampère's law with Maxwell's extra term`, vars: r`$\Phi_B, \Phi_E$: magnetic and electric flux through the loop (T m², V m); $I$: current through the loop (A); $\mu_0 = 1.257\times10^{-6}$ T m/A` },
      { tex: r`c = \frac1{\sqrt{\mu_0\varepsilon_0}} = f\lambda`, label: r`The speed of light from electric and magnetic constants`, vars: r`$c = 2.998\times10^8$ m/s; $f$: frequency (Hz); $\lambda$: wavelength in vacuum (m)` },
      { tex: r`E_0 = cB_0, \quad \bar I = \tfrac12c\,\varepsilon_0E_0^2`, label: r`Field strengths, and the average intensity they carry`, vars: r`$E_0$: peak electric field (V/m); $B_0$: peak magnetic field (T); $\bar I$: average intensity (W/m²), for a sine wave in vacuum` },
    ],
    misconception: r`"In a light wave the electric field turns into the magnetic field and back, so one peaks when the other is zero." In a travelling wave in vacuum they peak and vanish together. The energy is not swapped between them; it moves forward.`,
    quiz: [
      { q: r`A capacitor is being charged. In the vacuum between its plates, where no charge flows, is there a magnetic field?`, choices: ['No, because there is no current there', 'Yes, because charge jumps across the gap', 'Yes, because the electric field there is changing', 'Yes, but only once it is fully charged'], answer: 2, why: r`This is Maxwell's added term: a changing electric flux produces a magnetic field as a current does. When the capacitor is full the electric field is steady and the magnetic field vanishes.` },
      { q: r`You move to twice the distance from a small lamp. What happens to the amplitude of the electric field of its light?`, choices: ['It halves', 'It falls to a quarter', 'It falls to about 71%', 'It is unchanged'], answer: 0, why: r`Intensity spreads over a sphere and falls to a quarter. Intensity goes as the square of the field, so the field itself falls only to half. That slow $1/r$ fall is what lets radio signals reach so far.` },
      { q: r`A light wave travels straight up. At some point and moment its electric field points east. Which way does its magnetic field point? (East, north and up form a right-handed set.)`, choices: ['Down', 'East', 'South', 'North'], answer: 3, why: r`The wave travels along $\vec E\times\vec B$, and east crossed with north gives up. South would send the wave down, and a field along the direction of travel is not possible in vacuum.` },
    ],
    leadsTo: r`Special Relativity began with a question: speed $c$ relative to what? Blackbody Radiation & the Quantum finds the limits of the wave picture, and Maxwell's Equations takes the full theory further.`,
  },
} satisfies GalaxyContent
