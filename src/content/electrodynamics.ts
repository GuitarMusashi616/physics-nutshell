import type { GalaxyContent } from '../data/types'

const r = String.raw

export default {
  electrostatics: {
    hook: r`Inside a metal car struck by lightning you are safe, and one short argument about fields in conductors shows why.`,
    summary: r`This is the Physics 2 electrostatics you know, restated so that it holds at every point instead of over whole surfaces. The divergence of $\mathbf E$ is set by the charge right there, and its curl is zero. Zero curl means the field comes from a potential, so three unknown components reduce to one unknown function, which obeys Poisson's equation.`,
    concepts: [
      { title: "Gauss's law at a point", body: r`$\nabla\cdot\mathbf E = \rho/\varepsilon_0$: field lines begin on positive charge and end on negative. In empty space the divergence is zero, although the field itself need not be.` },
      { title: 'Potential', body: r`Because $\nabla\times\mathbf E = 0$, the work to move a charge between two points does not depend on the path. Potentials are numbers and simply add, which is easier than adding vectors.` },
      { title: "Poisson's equation", body: r`Combine the two laws and you get $\nabla^2V = -\rho/\varepsilon_0$. Given the charge and suitable boundary conditions, it has exactly one solution.` },
      { title: 'Conductors', body: r`Charges move until the field inside the metal is zero. So a conductor is all at one potential, extra charge sits on its surface, and the field just outside is perpendicular to it.` },
      { title: 'Jump at a surface', body: r`Crossing a layer of charge, the perpendicular part of $\mathbf E$ jumps by $\sigma/\varepsilon_0$. The parallel part and the potential are continuous.` },
      { title: 'Energy in the field', body: r`The work needed to assemble a set of charges equals $\frac12\varepsilon_0E^2$ added up over all space. Fields of $3\times10^6$ V/m, where air breaks down, hold only about 40 J in a cubic metre.` },
    ],
    equations: [
      { tex: r`\nabla\cdot\mathbf E = \frac{\rho}{\varepsilon_0},\qquad \nabla\times\mathbf E = 0`, label: 'Charge is the only source of a static electric field, and that field never swirls', vars: r`$\mathbf E$ electric field (V/m); $\rho$ charge density (C/m³); $\varepsilon_0 = 8.854\times10^{-12}$ F/m` },
      { tex: r`\mathbf E = -\nabla V,\qquad \nabla^2V = -\frac{\rho}{\varepsilon_0}`, label: "Poisson's equation: one function holds the whole field", vars: r`$V$ electric potential (V)` },
      { tex: r`V(\mathbf r) = \frac{1}{4\pi\varepsilon_0}\int\frac{\rho(\mathbf r')}{|\mathbf r - \mathbf r'|}\,d\tau'`, label: 'Add up the potential from every bit of charge', vars: r`$\mathbf r$ where you measure; $\mathbf r'$ location of the charge; $d\tau'$ volume element (m³); assumes $V = 0$ at infinity and charge confined to a finite region` },
      { tex: r`W = \frac{\varepsilon_0}{2}\int_{\text{all space}}E^2\,d\tau`, label: 'Energy stored in the field', vars: r`$W$ energy (J)` },
    ],
    misconception: r`Fields and potentials add, so people assume that energies do too. Energy goes as the square of the field. Bring two charge distributions together and the total contains a cross term, $\varepsilon_0\int\mathbf E_1\cdot\mathbf E_2\,d\tau$, which is their energy of interaction. Doubling every charge makes the energy four times larger, not twice.`,
    quiz: [
      {
        q: r`Inside a certain ball the potential is $V = V_0 - ar^2$, with $a$ a positive constant. What is the charge density there?`,
        choices: [r`Zero, since $V$ is smooth`, r`Uniform, equal to $6\varepsilon_0a$`, r`Proportional to $r$`, r`Uniform, equal to $2\varepsilon_0a$`],
        answer: 1,
        why: r`$\rho = -\varepsilon_0\nabla^2V$, and $\nabla^2r^2 = 2 + 2 + 2 = 6$. This is the inside of a uniformly charged ball. Taking only the second derivative in $r$ gives 2 and misses the other two directions.`,
      },
      {
        q: r`A neutral metal sphere has an off-centre hollow containing a charge $+q$. What does the field outside the sphere look like?`,
        choices: [r`Zero, because the metal shields it`, r`Lopsided, stronger on the side nearer the charge`, r`That of a dipole`, r`That of a charge $+q$ at the centre of the sphere`],
        answer: 3,
        why: r`Charge $-q$ gathers on the wall of the hollow and cancels $q$ within the metal. The $+q$ left over spreads evenly on the outer surface, knowing nothing of where the hollow is. A closed conductor shields its inside from outside charge, but not the reverse unless it is grounded.`,
      },
      {
        q: r`A flat sheet of charge has a field $\sigma/2\varepsilon_0$ on each side, but the field just outside a conductor is $\sigma/\varepsilon_0$. Where does the extra half come from?`,
        choices: [r`All the other charge on the conductor`, r`The metal amplifies the field`, r`A conductor carries $\sigma$ on both faces of its surface`, r`The formula for the sheet is only approximate`],
        answer: 0,
        why: r`Close up, the local patch gives $\sigma/2\varepsilon_0$ both outward and inward. The rest of the charge must supply $\sigma/2\varepsilon_0$ outward, to cancel the field inside. Outside, the two add up to $\sigma/\varepsilon_0$.`,
      },
    ],
    leadsTo: r`Solving Poisson's equation with metal boundaries is the subject of the next topic. The same steps repeated for steady currents give magnetostatics and the vector potential.`,
  },

  'boundary-value': {
    hook: r`Hold a charge near a sheet of metal and it is attracted, although the metal is neutral, and you can find the force by pretending there is a second charge behind a mirror.`,
    summary: r`Usually you do not know where the charge is. You know the voltages on some metal surfaces and must find the potential between them, where $\nabla^2V = 0$. The key fact is uniqueness: if a function satisfies Laplace's equation and matches the boundaries, it is the answer, however you came by it. That licence to guess is what makes the method of images and separation of variables legitimate.`,
    concepts: [
      { title: 'Averages everywhere', body: r`In a region without charge, $V$ at any point equals its average over any sphere around that point that contains no charge. So it has no peaks or dips except on the boundary.` },
      { title: 'Uniqueness', body: r`Suppose two solutions had the same boundary values. Their difference would be zero on the boundary and have no peaks inside, so it is zero everywhere.` },
      { title: 'Image charges', body: r`For a charge $q$ above a grounded plane, put $-q$ the same distance below and remove the metal. The potential on the plane is zero, as needed, so the field above is right. Below it, the picture is fiction.` },
      { title: 'Separation of variables', body: r`Look for products such as $X(x)Y(y)$, then add as many as needed to match the voltages at the edges. Boxes give sines and exponentials, balls give Legendre polynomials.` },
      { title: "Earnshaw's theorem", body: r`Since $V$ has no minimum in empty space, no arrangement of fixed charges can hold another charge in stable balance. Ion traps get round this with changing or magnetic fields.` },
    ],
    equations: [
      { tex: r`\nabla^2V = 0`, label: "Laplace's equation, for regions with no charge", vars: r`$V$ potential (V), with its values (or its slope into the surface) given on the boundary` },
      { tex: r`V = \frac{q}{4\pi\varepsilon_0}\left[\frac{1}{\sqrt{x^2+y^2+(z-d)^2}} - \frac{1}{\sqrt{x^2+y^2+(z+d)^2}}\right]`, label: 'A charge above a grounded plane, solved by one image charge', vars: r`$q$ real charge (C) at height $d$ (m) above the plane $z = 0$; valid only for $z \ge 0$` },
      { tex: r`F = -\frac{1}{4\pi\varepsilon_0}\frac{q^2}{(2d)^2}`, label: 'Force pulling the charge towards the plane', vars: r`$F$ force along $z$ (N); the minus sign means attraction` },
      { tex: r`V(r,\theta) = \sum_{l=0}^{\infty}\left(A_lr^l + \frac{B_l}{r^{l+1}}\right)P_l(\cos\theta)`, label: 'General solution for problems symmetric about an axis', vars: r`$A_l$, $B_l$ constants fixed by the boundaries; $P_l$ Legendre polynomials` },
    ],
    misconception: r`Since the image charge gives the right force, it is tempting to use it for the energy as well. Two real charges $\pm q$ a distance $2d$ apart have energy $-q^2/(4\pi\varepsilon_0\cdot2d)$, but the charge and the plane have half of that. The field exists only in the upper half of space, and as you move $q$ the image moves too, without anyone doing work on it.`,
    quiz: [
      {
        q: r`A charge-free region is enclosed by walls whose potentials range from 0 V to 12 V. What can you say about the potential inside?`,
        choices: [r`It is 6 V everywhere`, r`It could rise above 12 V if the region is large`, r`It lies between 0 V and 12 V at every point`, r`Nothing without knowing the shape`],
        answer: 2,
        why: r`Solutions of Laplace's equation have their largest and smallest values on the boundary. An interior point at 13 V would have to be higher than all its surroundings, yet every point equals the average of its surroundings.`,
      },
      {
        q: r`A charge $q$ sits a distance $d$ above a large grounded metal plane. What is the total charge induced on the plane?`,
        choices: [r`$-q$`, r`$-q/2$`, r`Zero, since the metal was neutral`, r`$-2q$`],
        answer: 0,
        why: r`Every field line leaving $q$ ends on the plane, so by Gauss's law the plane carries $-q$, equal to the image charge. A grounded plane is connected to the Earth, which supplies the charge.`,
      },
      {
        q: r`You find by guesswork a function that satisfies Laplace's equation in a region and has the right values on all its boundaries. What more do you need to do?`,
        choices: [r`Check that no other solution fits better`, r`Derive it by separation of variables`, r`Check that its energy is a minimum`, r`Nothing: it is the only solution`],
        answer: 3,
        why: r`The uniqueness theorem guarantees that there is only one such function. Its energy is indeed the lowest possible, but that follows automatically.`,
      },
    ],
    leadsTo: r`The $1/r^{l+1}$ terms in the last equation, seen from far away, are the multipole expansion. The same boundary methods reappear for dielectrics and, with waves added, in quantum mechanics.`,
  },

  multipoles: {
    hook: r`A water molecule has no net charge, yet its lopsidedness is felt nearby, and that is why water dissolves salt and a microwave oven heats soup.`,
    summary: r`From far away, any clump of charge looks simple. The strongest part of its potential comes from the total charge and falls off as $1/r$. If that is zero, the next part comes from the separation of positive and negative, the dipole moment, falling as $1/r^2$. Then comes the quadrupole at $1/r^3$, and so on. Each step carries finer detail about the shape and fades faster with distance.`,
    concepts: [
      { title: 'Peeling off detail', body: r`Expanding $1/|\mathbf r - \mathbf r'|$ in powers of $r'/r$ gives Legendre polynomials. If you stand ten times farther away than the size of the source, each further term is typically about ten times smaller.` },
      { title: 'Dipole moment', body: r`For charges $\pm q$ separated by $\mathbf d$, $\mathbf p = q\mathbf d$, pointing from minus to plus. Water has $6.2\times10^{-30}$ C m, as if one electron charge were displaced by 0.04 nm.` },
      { title: 'Quadrupole', body: r`Two dipoles back to back, such as $+\,-\,-\,+$ in a row. No net charge, no net dipole, but the field is not zero. Slightly football-shaped nuclei are detected through their quadrupole moments.` },
      { title: 'Choice of origin', body: r`If the total charge is not zero, moving the origin changes the dipole moment. If it is zero, the dipole moment is the same from any origin.` },
      { title: 'Dipoles in a field', body: r`A uniform field twists a dipole into line but does not pull it along. A field that varies in space pulls an aligned dipole towards the stronger region, which is how a charged comb picks up paper.` },
    ],
    equations: [
      { tex: r`V(\mathbf r) = \frac{1}{4\pi\varepsilon_0}\sum_{n=0}^{\infty}\frac{1}{r^{n+1}}\int(r')^nP_n(\cos\alpha)\,\rho(\mathbf r')\,d\tau'`, label: 'The multipole expansion: monopole, dipole, quadrupole and so on', vars: r`$\alpha$ angle between $\mathbf r$ and $\mathbf r'$; $P_n$ Legendre polynomials; valid at points farther from the origin than any of the charge` },
      { tex: r`V_{\text{dip}} = \frac{1}{4\pi\varepsilon_0}\frac{\mathbf p\cdot\hat{\mathbf r}}{r^2},\qquad \mathbf p = \int\mathbf r'\rho(\mathbf r')\,d\tau'`, label: 'Potential of a dipole', vars: r`$\mathbf p$ dipole moment (C m); $r$ distance (m), large compared with the size of the source` },
      { tex: r`\mathbf E_{\text{dip}} = \frac{p}{4\pi\varepsilon_0r^3}\left(2\cos\theta\,\hat{\mathbf r} + \sin\theta\,\hat{\boldsymbol\theta}\right)`, label: 'Field of a dipole, falling as the cube of distance', vars: r`$\theta$ angle from the direction of $\mathbf p$` },
      { tex: r`\boldsymbol\tau = \mathbf p\times\mathbf E,\qquad U = -\mathbf p\cdot\mathbf E`, label: 'A field twists a dipole towards alignment', vars: r`$\boldsymbol\tau$ torque (N m); $U$ energy (J); $\mathbf E$ external field (V/m)` },
    ],
    misconception: r`"Neutral objects have no electric field." Neutral means that the positive and negative charge are equal, not that they sit in the same place. Unless they overlap perfectly, their fields do not quite cancel. The attraction between neutral molecules, which lets water be liquid, is made of these leftovers.`,
    quiz: [
      {
        q: r`Three charges lie in a line: $+q$, $-2q$, $+q$, equally spaced. Far away, how does the potential fall with distance $r$?`,
        choices: [r`As $1/r$`, r`As $1/r^3$`, r`As $1/r^2$`, r`It is zero`],
        answer: 1,
        why: r`The total charge is zero, and by symmetry the two halves have opposite dipole moments that cancel. The first survivor is the quadrupole, with potential $1/r^3$ and field $1/r^4$.`,
      },
      {
        q: r`You double your distance from a small neutral object that has a dipole moment, staying in the same direction. What happens to the electric field?`,
        choices: [r`It falls to $1/2$`, r`It falls to $1/4$`, r`It is zero at both places`, r`It falls to $1/8$`],
        answer: 3,
        why: r`The dipole potential falls as $1/r^2$, and the field, its gradient, falls one power faster, as $1/r^3$. A factor of 4 would be right for a single charge.`,
      },
      {
        q: r`For which arrangement does the dipole moment depend on where you put the origin?`,
        choices: [r`Charges $+3q$ and $-q$ some distance apart`, r`Charges $+q$ and $-q$ some distance apart`, r`Charges $+q$, $-2q$, $+q$ in a line`, r`A water molecule`],
        answer: 0,
        why: r`Shifting the origin by $\mathbf a$ changes $\mathbf p$ by $-Q\mathbf a$, where $Q$ is the total charge. Only the first arrangement has $Q \ne 0$. In that case the dipole term depends on your choice, but the full potential does not.`,
      },
    ],
    leadsTo: r`A material full of tiny dipoles is a dielectric. Oscillating dipoles are the simplest source of radiation, and gravitational waves come from changing mass quadrupoles.`,
  },

  dielectrics: {
    hook: r`Slide a sheet of plastic between the plates of a capacitor and it holds several times more charge at the same voltage, although the plastic does not conduct.`,
    summary: r`An insulator's charges cannot roam, but a field stretches each atom slightly or turns molecules that are already lopsided. The result is a dipole moment per unit volume, the polarization $\mathbf P$. Inside a uniform material the neighbouring ends cancel, leaving a layer of bound charge on the surface that partly opposes the applied field. The displacement $\mathbf D$ is a bookkeeping field that lets you do Gauss's law with only the charge you put there yourself.`,
    concepts: [
      { title: 'Stretching atoms', body: r`A field of $10^6$ V/m shifts the electron cloud of an atom by a tiny fraction of its size, less than a ten-thousandth. With $10^{28}$ atoms or more per cubic metre, the effect adds up.` },
      { title: 'Bound charge', body: r`Line up dipoles head to tail and the inner ends cancel. What is left is at the two faces, $\sigma_b = \mathbf P\cdot\hat{\mathbf n}$, and wherever the polarization is uneven. It is real charge, just not free to travel.` },
      { title: 'The D field', body: r`$\mathbf D = \varepsilon_0\mathbf E + \mathbf P$ has free charge as its only source in Gauss's law. With enough symmetry you can find $\mathbf D$ first and then get $\mathbf E$ from it.` },
      { title: 'Dielectric constant', body: r`In many materials $\mathbf P$ is proportional to $\mathbf E$. The ratio $\varepsilon_r$ is about 1.0006 for air, 2 to 3 for many plastics, and 80 for water at room temperature.` },
      { title: 'Pulled into the gap', body: r`The fringing field at the edge of a charged capacitor draws a dielectric slab inwards. Biologists use the same effect, with uneven electric fields, to sort living cells.` },
    ],
    equations: [
      { tex: r`\sigma_b = \mathbf P\cdot\hat{\mathbf n},\qquad \rho_b = -\nabla\cdot\mathbf P`, label: 'Polarization shows up as charge on the surface and wherever it is uneven', vars: r`$\mathbf P$ dipole moment per volume (C/m²); $\hat{\mathbf n}$ outward unit vector; $\sigma_b$ (C/m²) and $\rho_b$ (C/m³) bound charge densities` },
      { tex: r`\nabla\cdot\mathbf D = \rho_f,\qquad \mathbf D = \varepsilon_0\mathbf E + \mathbf P`, label: "Gauss's law with only the free charge", vars: r`$\mathbf D$ electric displacement (C/m²); $\rho_f$ free charge density (C/m³)` },
      { tex: r`\mathbf D = \varepsilon\mathbf E,\qquad \varepsilon = \varepsilon_0\varepsilon_r = \varepsilon_0(1 + \chi_e)`, label: 'The simple rule for linear materials', vars: r`$\varepsilon$ permittivity (F/m); $\varepsilon_r$ dielectric constant; $\chi_e$ electric susceptibility (both without units)` },
    ],
    misconception: r`Since $\nabla\cdot\mathbf D = \rho_f$, it seems that $\mathbf D$ is just the field of the free charges. But a field is fixed by its divergence and its curl together, and the curl of $\mathbf D$ need not vanish. A bar with permanent polarization has no free charge anywhere, and still $\mathbf D$ is not zero.`,
    quiz: [
      {
        q: r`A charged capacitor is disconnected from its battery. A slab with $\varepsilon_r = 3$ is slipped in to fill the gap. What happens to the stored energy?`,
        choices: [r`It triples`, r`It stays the same, since no charge moved`, r`It falls to one third`, r`It falls to one ninth`],
        answer: 2,
        why: r`The charge $Q$ is fixed and the capacitance triples, so $Q^2/2C$ falls to a third. The missing energy was spent pulling the slab in. With the battery left connected, $V$ would be fixed and the energy would triple instead.`,
      },
      {
        q: r`A small sphere carrying free charge $q$ is embedded in a large block of plastic with $\varepsilon_r = 2.5$. What is the total charge, free plus bound, that a distant point inside the plastic sees?`,
        choices: [r`$0.4q$`, r`$q$`, r`$2.5q$`, r`$0$`],
        answer: 0,
        why: r`Bound charge of the opposite sign, $-q(1 - 1/2.5) = -0.6q$, gathers right at the sphere. The field is therefore 2.5 times weaker than in vacuum. The balancing $+0.6q$ sits on the outer surface of the block.`,
      },
      {
        q: r`A sphere has uniform polarization $\mathbf P$. Where is its bound charge?`,
        choices: [r`Spread uniformly through the volume`, r`At the centre`, r`Evenly over the surface`, r`On the surface, positive on one side and negative on the other`],
        answer: 3,
        why: r`Uniform $\mathbf P$ has zero divergence, so there is none inside. On the surface $\sigma_b = P\cos\theta$, which changes sign halfway round. The total is zero, as it must be for neutral matter.`,
      },
    ],
    leadsTo: r`Magnetic matter follows the same plan with currents in place of charges. How $\varepsilon_r$ varies with frequency is the origin of the refractive index in waves in matter.`,
  },

  magnetostatics: {
    hook: r`An MRI scanner needs a strong field that is even to a few parts per million over a person's head, and working out where to put the current is a magnetostatics problem.`,
    summary: r`Steady currents make steady magnetic fields. The local laws mirror electrostatics with the roles exchanged: $\mathbf B$ has no divergence, because there are no magnetic charges, and its curl is set by the current. Since the divergence is zero you can write $\mathbf B$ as the curl of a vector potential $\mathbf A$. That looks like one more abstraction, but quantum mechanics shows that $\mathbf A$ has effects of its own.`,
    concepts: [
      { title: 'Biot-Savart law', body: r`Each short piece of current makes a field that circles it and falls as the inverse square of distance. Add up the pieces. At the centre of a loop of radius $R$ the total is $\mu_0I/2R$.` },
      { title: "Ampère's law at a point", body: r`$\nabla\times\mathbf B = \mu_0\mathbf J$: the field swirls around current. With high symmetry, the integral form gives the field of a wire or a long solenoid in one line.` },
      { title: 'No magnetic charge', body: r`Cut a bar magnet in half and you get two magnets. Field lines have no beginning and no end, and $\nabla\cdot\mathbf B = 0$ says so. Searches for single poles have found none.` },
      { title: 'Vector potential', body: r`$\mathbf B = \nabla\times\mathbf A$. Around a long wire, $\mathbf A$ runs parallel to the current. You may add the gradient of any function to $\mathbf A$ without changing $\mathbf B$, a freedom called gauge.` },
      { title: 'Magnetic dipole', body: r`A small loop with current $I$ and area $a$ has moment $m = Ia$. From afar its field has the same shape as an electric dipole's. The Earth's field is roughly of this form.` },
    ],
    equations: [
      { tex: r`\mathbf B(\mathbf r) = \frac{\mu_0}{4\pi}\int\frac{\mathbf J(\mathbf r')\times(\mathbf r - \mathbf r')}{|\mathbf r - \mathbf r'|^3}\,d\tau'`, label: 'Biot-Savart law: add up the field of every bit of current', vars: r`$\mathbf B$ magnetic field (T); $\mathbf J$ steady current density (A/m²); $\mu_0 = 1.257\times10^{-6}$ N/A²` },
      { tex: r`\nabla\cdot\mathbf B = 0,\qquad \nabla\times\mathbf B = \mu_0\mathbf J`, label: 'No magnetic charge, and steady currents make the field swirl', vars: r`the second law holds as written for steady currents only` },
      { tex: r`\mathbf B = \nabla\times\mathbf A,\qquad \nabla^2\mathbf A = -\mu_0\mathbf J`, label: "The vector potential obeys three copies of Poisson's equation", vars: r`$\mathbf A$ vector potential (T m); the second equation holds in the Coulomb gauge, $\nabla\cdot\mathbf A = 0$, component by component in Cartesian coordinates` },
      { tex: r`\mathbf F = q(\mathbf E + \mathbf v\times\mathbf B)`, label: 'Lorentz force: what the fields do to a charge', vars: r`$\mathbf F$ force (N); $q$ charge (C); $\mathbf v$ velocity (m/s)` },
    ],
    misconception: r`A scrapyard magnet lifts a car, so surely magnetic forces do work. The force $q\mathbf v\times\mathbf B$ is always perpendicular to the velocity of the charge it acts on, so it can only steer. Trace the energy for a current-carrying loop being lifted and you find that the battery driving the current pays for it.`,
    quiz: [
      {
        q: r`A long straight wire of radius $R$ carries current spread evenly over its cross-section. How does the field at $R/2$ compare with the field at the surface?`,
        choices: [r`Twice as large`, r`Half as large`, r`One quarter as large`, r`The same`],
        answer: 1,
        why: r`A circle of radius $R/2$ encloses a quarter of the current, but it is also half as long: $B = \mu_0(I/4)/(2\pi R/2)$, half the surface value. Inside, the field grows in proportion to $s$; outside it falls as $1/s$.`,
      },
      {
        q: r`Outside a very long solenoid the magnetic field is practically zero. What about the vector potential there?`,
        choices: [r`It is not zero, and it circles the solenoid`, r`It must be zero, because $\mathbf B$ is`, r`It is not zero, and it points along the axis`, r`It is infinite`],
        answer: 0,
        why: r`By Stokes' theorem, the integral of $\mathbf A$ around any loop equals the flux through it, and a loop around the solenoid encloses flux. So $A = \Phi/2\pi s$ there, with zero curl. Electrons passing by do respond to it, in the Aharonov-Bohm effect.`,
      },
      {
        q: r`A charged particle enters a region with a steady magnetic field and no electric field. Which of these cannot change?`,
        choices: [r`Its direction of motion`, r`Its momentum`, r`Its acceleration`, r`Its speed`],
        answer: 3,
        why: r`The force is always perpendicular to the velocity, so it does no work and the kinetic energy is constant. Momentum is a vector, so it changes whenever the direction does.`,
      },
    ],
    leadsTo: r`Currents bound within atoms explain magnetic matter. The freedom to choose $\mathbf A$ becomes a central principle in gauge theory, and $\mathbf A$ is needed for radiation.`,
  },

  'magnetic-matter': {
    hook: r`A strong enough magnet can levitate a living frog, because water is very slightly magnetic, though not in the way iron is.`,
    summary: r`Electrons in atoms act as tiny current loops, both through their orbits and through spin. A field lines some of them up or changes them slightly, giving the material a magnetic moment per unit volume, the magnetization $\mathbf M$. Side by side, the little loops cancel inside and leave a current running round the outside. In most materials the effect is tiny; in iron, neighbouring spins align with one another and the effect is enormous.`,
    concepts: [
      { title: 'Three kinds of response', body: r`Paramagnets such as aluminium are weakly attracted, diamagnets such as water and copper are weakly repelled, and ferromagnets such as iron respond millions of times more strongly and can stay magnetized.` },
      { title: 'Bound currents', body: r`Imagine a floor of small loops, all turning the same way. Neighbouring sides cancel, and the net effect is a current around the edge. A bar magnet has the field of a solenoid for this reason.` },
      { title: 'The H field', body: r`$\mathbf H$ is defined so that only the current in your wires appears in Ampère's law. It is what you control with the knob of a power supply.` },
      { title: 'Domains', body: r`Iron is divided into small regions, each fully magnetized but pointing in different ways. An applied field makes the well-aligned ones grow at the expense of the others.` },
      { title: 'Hysteresis', body: r`Domain walls get stuck. After you switch off the field some magnetization remains, and it takes a reverse field to remove it. Hard disks store bits this way; transformers waste heat on it.` },
      { title: 'Curie temperature', body: r`Above 770 °C iron abruptly stops being a ferromagnet, because thermal agitation defeats the alignment between neighbours.` },
    ],
    equations: [
      { tex: r`\mathbf J_b = \nabla\times\mathbf M,\qquad \mathbf K_b = \mathbf M\times\hat{\mathbf n}`, label: 'Magnetization is equivalent to these currents', vars: r`$\mathbf M$ magnetic moment per volume (A/m); $\mathbf J_b$ bound volume current (A/m²); $\mathbf K_b$ bound surface current (A/m); $\hat{\mathbf n}$ outward unit vector` },
      { tex: r`\nabla\times\mathbf H = \mathbf J_f,\qquad \mathbf H = \frac{\mathbf B}{\mu_0} - \mathbf M`, label: "Ampère's law with only the free current", vars: r`$\mathbf H$ auxiliary field (A/m); $\mathbf J_f$ free current density (A/m²); steady currents` },
      { tex: r`\mathbf B = \mu\mathbf H,\qquad \mu = \mu_0(1 + \chi_m)`, label: 'The simple rule for linear materials', vars: r`$\mu$ permeability (N/A²); $\chi_m$ magnetic susceptibility, about $-9\times10^{-6}$ for water and $+2\times10^{-5}$ for aluminium. Not valid for a permanent magnet` },
    ],
    misconception: r`"Only iron and a few other metals are magnetic." Everything responds to a magnetic field. Wood, glass, water and people are diamagnetic and are pushed gently away from strong fields. The effect is about a hundred million times weaker than in iron, so in daily life it goes unnoticed.`,
    quiz: [
      {
        q: r`A long solenoid carries a fixed current. You slide in a snug core of soft iron with relative permeability 500, staying below saturation. What happens inside, well away from the ends?`,
        choices: [r`$H$ and $B$ both rise 500 times`, r`$H$ rises 500 times and $B$ is unchanged`, r`$H$ is unchanged and $B$ rises 500 times`, r`$H$ falls 500 times and $B$ is unchanged`],
        answer: 2,
        why: r`$H = nI$ depends only on the free current in the windings. $B = \mu H$, and the additional field comes from the aligned moments in the iron.`,
      },
      {
        q: r`A long, thin iron rod is uniformly magnetized along its length. Where do its bound currents flow?`,
        choices: [r`Around its curved side, like the winding of a solenoid`, r`Along its length, from one end to the other`, r`On its two flat ends`, r`Throughout its volume`],
        answer: 0,
        why: r`Uniform $\mathbf M$ has no curl, so there is no volume current. On the side, $\mathbf M\times\hat{\mathbf n}$ runs around the rod. On the ends $\mathbf M$ is parallel to $\hat{\mathbf n}$, so nothing flows there.`,
      },
      {
        q: r`A drop of water is held near a pole of a powerful magnet, where the field is stronger closer to the pole. Which way is it pushed?`,
        choices: [r`Towards the north pole, but away from the south pole`, r`Towards either pole`, r`There is no force, because water is not magnetic`, r`Away from either pole`],
        answer: 3,
        why: r`Water is diamagnetic: its induced moment opposes the field, so it is pushed towards weaker field whichever pole is nearby. This is the force that holds up the frog.`,
      },
    ],
    leadsTo: r`Why iron's spins align at all is a quantum question, answered under magnetism in condensed matter. The Ising model describes the Curie point, and superconductors are perfect diamagnets.`,
  },

  'maxwell-equations': {
    hook: r`Ampère's law needs one small extra term if charge is to be conserved, and with that term in place Maxwell's equations predict that light is an electromagnetic wave.`,
    summary: r`Four equations describe every classical electric and magnetic field. Charges make $\mathbf E$ spread out; nothing makes $\mathbf B$ spread out; a changing $\mathbf B$ makes $\mathbf E$ swirl; and both currents and a changing $\mathbf E$ make $\mathbf B$ swirl. The last piece, Maxwell's addition, is what lets the two fields sustain each other through empty space.`,
    concepts: [
      { title: "Faraday's law", body: r`A changing magnetic field creates an electric field that runs in loops. There is no potential for such a field: a charge can go once round and come back with more energy. Every generator depends on it.` },
      { title: "The flaw in Ampère's law", body: r`The divergence of a curl is always zero, so $\nabla\times\mathbf B = \mu_0\mathbf J$ requires $\nabla\cdot\mathbf J = 0$. That fails wherever charge is building up, as on a capacitor plate.` },
      { title: 'Displacement current', body: r`While a capacitor charges, no charge crosses the gap, but the electric field there grows. The term $\varepsilon_0\,\partial\mathbf E/\partial t$ makes the same magnetic field a current would.` },
      { title: 'Charge is conserved', body: r`Take the divergence of the corrected law and use Gauss's law, and out comes $\nabla\cdot\mathbf J = -\partial\rho/\partial t$. Charge cannot vanish here and appear there. It has to flow.` },
      { title: 'In matter', body: r`Using $\mathbf D$ and $\mathbf H$ you can write the same laws with only free charge and current. You then need to know how the material responds, for example $\mathbf D = \varepsilon\mathbf E$.` },
    ],
    equations: [
      { tex: r`\nabla\cdot\mathbf E = \frac{\rho}{\varepsilon_0}`, label: "Gauss's law: charge makes electric field spread out", vars: r`$\mathbf E$ electric field (V/m); $\rho$ total charge density (C/m³); $\varepsilon_0 = 8.854\times10^{-12}$ F/m` },
      { tex: r`\nabla\cdot\mathbf B = 0`, label: 'There are no magnetic charges', vars: r`$\mathbf B$ magnetic field (T)` },
      { tex: r`\nabla\times\mathbf E = -\frac{\partial\mathbf B}{\partial t}`, label: "Faraday's law: a changing magnetic field makes a swirling electric field", vars: r`$t$ time (s); the minus sign is Lenz's law` },
      { tex: r`\nabla\times\mathbf B = \mu_0\mathbf J + \mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}`, label: 'Ampère-Maxwell law: currents and changing electric fields make a swirling magnetic field', vars: r`$\mathbf J$ total current density (A/m²); $\mu_0 = 1.257\times10^{-6}$ N/A²; $\mu_0\varepsilon_0 = 1/c^2$` },
    ],
    misconception: r`The name "displacement current" suggests charge leaping across the gap of a capacitor. Nothing crosses. The name is a leftover from Maxwell's mechanical picture of space. It is a changing electric field, and it earns the word "current" only because it appears next to $\mathbf J$ and has the same units.`,
    quiz: [
      {
        q: r`A capacitor with round plates is being charged by a steady current $I$. Ignoring edge effects, what is the magnetic field in the gap, level with the rim of the plates?`,
        choices: [r`Zero, because no charge crosses the gap`, r`The same as at that distance from the wire, $\mu_0I/2\pi R$`, r`Half of $\mu_0I/2\pi R$`, r`It grows steadily as the plates charge up`],
        answer: 1,
        why: r`The rate of change of the electric flux between the plates, times $\varepsilon_0$, equals $dQ/dt = I$. So the displacement current through a loop at the rim matches the real current in the wire. It is constant as long as $I$ is.`,
      },
      {
        q: r`If magnetic charges were discovered, which of Maxwell's equations would need new terms?`,
        choices: [r`Gauss's law for $\mathbf E$ and the Ampère-Maxwell law`, r`Only $\nabla\cdot\mathbf B = 0$`, r`All four`, r`$\nabla\cdot\mathbf B = 0$ and Faraday's law`],
        answer: 3,
        why: r`Magnetic charge would be a source for $\nabla\cdot\mathbf B$, and moving magnetic charge would be a current that makes $\mathbf E$ swirl. Changing only the first would let magnetic charge vanish without trace, the same flaw Maxwell repaired for electric charge.`,
      },
      {
        q: r`In a region of empty space there is an electric field whose lines form closed loops. What must be true there?`,
        choices: [r`A magnetic field is changing in or around that region`, r`There is an electric charge at the centre of the loops`, r`There is a steady current along the axis`, r`Such a field is impossible`],
        answer: 0,
        why: r`Integrating $\mathbf E$ round a closed line gives something other than zero, so by Faraday's law the magnetic flux through the loop is changing. Charges alone make field lines that start and stop.`,
      },
    ],
    leadsTo: r`Field energy and momentum follow directly from these equations. So do waves in matter, radiation, and, once you ask how the equations look to a moving observer, special relativity.`,
  },

  'field-energy': {
    hook: r`The power that lights your lamp does not travel inside the copper of the cord but through the space around it.`,
    summary: r`Fields carry energy, and momentum too. The energy sits at a density set by the squares of $\mathbf E$ and $\mathbf B$, and it flows in the direction of $\mathbf E\times\mathbf B$. Poynting's theorem is the account book: whatever energy leaves the fields in a volume has either done work on charges or passed out through the surface. Since fields also have momentum, light pushes on whatever it hits.`,
    concepts: [
      { title: 'Energy density', body: r`In a light wave the electric and magnetic parts are always equal. A field of 1 T holds $4\times10^5$ J in each cubic metre, far more than any electric field that air can stand.` },
      { title: 'Poynting vector', body: r`$\mathbf S$ is power per unit area. In sunlight above the atmosphere it averages about 1360 W/m². For a wire carrying current it points inwards, from the surrounding space into the metal.` },
      { title: 'Local bookkeeping', body: r`Energy cannot disappear in one place and turn up elsewhere. It has to cross the surface in between, and $\mathbf S$ tells you how much does.` },
      { title: 'Momentum and pressure', body: r`Light of intensity $I$ presses on a black surface with $I/c$ and on a mirror with twice that. For sunlight at the Earth that is a few micronewtons per square metre.` },
      { title: 'Rescuing the third law', body: r`Two moving charges can exert magnetic forces on each other that are not equal and opposite. Momentum is still conserved once you count the momentum in their fields.` },
    ],
    equations: [
      { tex: r`u = \frac12\left(\varepsilon_0E^2 + \frac{B^2}{\mu_0}\right)`, label: 'Energy stored per volume', vars: r`$u$ energy density (J/m³); $E$ electric field (V/m); $B$ magnetic field (T)` },
      { tex: r`\mathbf S = \frac{1}{\mu_0}\mathbf E\times\mathbf B`, label: 'Poynting vector: where the energy is going', vars: r`$\mathbf S$ energy crossing unit area per unit time (W/m²)` },
      { tex: r`\frac{dW}{dt} = -\frac{d}{dt}\int_Vu\,d\tau - \oint_{\mathcal S}\mathbf S\cdot d\mathbf a`, label: "Poynting's theorem: work done on charges equals energy lost by the fields minus what escapes", vars: r`$W$ work done on the charges in volume $V$ (J); $\mathcal S$ the surface of $V$; $d\mathbf a$ points outward` },
      { tex: r`\mathbf g = \mu_0\varepsilon_0\mathbf S = \frac{\mathbf S}{c^2},\qquad P = \frac Ic`, label: 'Momentum in the fields, and the pressure of light on a perfect absorber', vars: r`$\mathbf g$ momentum per volume (kg/(m² s)); $I$ average intensity (W/m²), at normal incidence; $P$ radiation pressure (Pa)` },
    ],
    misconception: r`It is natural to think the electrons carry the energy from the power station to your lamp. They drift less than a millimetre per second, and in AC circuits they only jiggle. The energy moves in the fields outside the wires, guided by them, at nearly the speed of light, and it enters the filament from the side.`,
    quiz: [
      {
        q: r`A straight wire with resistance carries a steady current. In which direction does the Poynting vector point at its surface?`,
        choices: [r`Along the wire, with the current`, r`Along the wire, against the current`, r`Straight into the wire`, r`Straight out of the wire`],
        answer: 2,
        why: r`$\mathbf E$ runs along the wire and $\mathbf B$ circles it, so $\mathbf E\times\mathbf B$ points inward. Its total over the surface is exactly $IV$, the power turned into heat.`,
      },
      {
        q: r`A solar sail of area 1 km² faces the Sun near the Earth, where the intensity is 1360 W/m². It is a perfect mirror. What is the force on it?`,
        choices: [r`About 9 N`, r`About 4.5 N`, r`About $1.4\times10^9$ N`, r`Zero, since light has no mass`],
        answer: 0,
        why: r`Reflection turns the momentum around, so the pressure is $2I/c \approx 9\times10^{-6}$ Pa, and over $10^6$ m² that is 9 N. An absorbing sail would get half as much. Light has momentum despite having no mass.`,
      },
      {
        q: r`A charged ball is fixed beside a permanent magnet. Between them $\mathbf E\times\mathbf B$ is not zero. Is energy draining out of the system?`,
        choices: [r`Yes, and the ball slowly loses its charge`, r`Yes, and the magnet slowly weakens`, r`No, because $\mathbf S$ applies only to waves`, r`No, because energy flows round in closed paths, with none building up or leaving`],
        answer: 3,
        why: r`With static fields and no work being done, the flow out of any closed surface is zero. It sounds like mere bookkeeping, but the circulating flow carries angular momentum, which appears as real rotation when the magnet is demagnetized.`,
      },
    ],
    leadsTo: r`Waves in matter use $\mathbf S$ to work out how much light is reflected. Radiation is the part of $\mathbf S$ that escapes to infinity, and the stress and energy of fields are a source of gravity in general relativity.`,
  },

  'waves-in-matter': {
    hook: r`Sunglasses that kill glare, the shine of metal, and the failure of radio to reach a submarine all follow from one question: what does a wave do to the charges in its way?`,
    summary: r`In a transparent material, light drives the bound charges, and their own radiation combines with the original wave to give a new wave that travels at $c/n$. At a boundary the fields on both sides must match, which fixes how much is reflected and how much goes through. In a conductor the wave drives currents, loses energy to them, and dies out within a short distance called the skin depth.`,
    concepts: [
      { title: 'Refractive index', body: r`$n = \sqrt{\varepsilon_r}$ for most transparent materials, with $\varepsilon_r$ taken at the frequency of the light. Water has $\varepsilon_r = 80$ for steady fields but only 1.77 for visible light, because its molecules cannot turn fast enough.` },
      { title: 'Reflection at a surface', body: r`At normal incidence on glass with $n = 1.5$, 4% of the intensity bounces back from each surface. Clean window glass therefore sends back about 8%.` },
      { title: "Brewster's angle", body: r`At one angle, about 53° for water, light with its electric field in the plane of incidence is not reflected at all. Glare off a lake near that angle is polarized horizontally, and polarized sunglasses block it.` },
      { title: 'Skin depth', body: r`In copper a wave shrinks by a factor $e$ in 8.5 mm at 60 Hz but only 2 µm at 1 GHz. So thin foil shields against radio waves, and high-frequency currents run only in a thin layer at the surface of a wire.` },
      { title: 'Dispersion', body: r`Bound electrons behave like driven oscillators, usually with resonances in the ultraviolet. Blue light is closer to resonance, so glass slows it more than red, and a prism spreads the colours.` },
      { title: 'Phase and group velocity', body: r`Wave crests move at $\omega/k$, but a pulse moves at $d\omega/dk$. In a plasma the crests go faster than $c$ while the pulse, which carries the signal, goes slower.` },
    ],
    equations: [
      { tex: r`v = \frac{1}{\sqrt{\varepsilon\mu}} = \frac cn,\qquad n = \sqrt{\frac{\varepsilon\mu}{\varepsilon_0\mu_0}}`, label: 'Speed of light in a linear, transparent material', vars: r`$v$ wave speed (m/s); $n$ refractive index; $\varepsilon$ permittivity (F/m) and $\mu$ permeability (N/A²) at the wave's frequency` },
      { tex: r`R = \left(\frac{n_1 - n_2}{n_1 + n_2}\right)^2,\qquad T = 1 - R`, label: 'Fraction of the intensity reflected and transmitted at normal incidence', vars: r`$n_1$, $n_2$ refractive indices on the two sides; assumes $\mu \approx \mu_0$ and no absorption` },
      { tex: r`d = \sqrt{\frac{2}{\omega\mu\sigma}}`, label: 'Skin depth in a good conductor', vars: r`$d$ depth at which the amplitude has fallen by $1/e$ (m); $\sigma$ conductivity (S/m); $\omega$ angular frequency (rad/s); valid when $\sigma \gg \varepsilon\omega$` },
      { tex: r`v_g = \frac{d\omega}{dk}`, label: 'Group velocity: the speed of a pulse', vars: r`$k$ wavenumber (rad/m)` },
    ],
    misconception: r`Light in glass is often said to go slower because photons are absorbed and re-emitted by one atom after another. If that were so they would come out in random directions and at random times. What actually happens is that all the atoms respond together, and their small waves add to the incoming one to make a single wave whose crests move more slowly.`,
    quiz: [
      {
        q: r`Light passes from air into glass. Which of these stays the same?`,
        choices: [r`Its speed`, r`Its frequency`, r`Its wavelength`, r`Its amplitude`],
        answer: 1,
        why: r`At the boundary the fields on both sides must match at every instant, so they oscillate in step. The speed falls by $n$, and so the wavelength shrinks by $n$ as well.`,
      },
      {
        q: r`A radio signal of 1 MHz gets 0.066 mm into copper before its amplitude falls by $1/e$. What about one of 100 MHz?`,
        choices: [r`0.66 mm`, r`0.066 mm`, r`0.00066 mm`, r`0.0066 mm`],
        answer: 3,
        why: r`Skin depth goes as $1/\sqrt\omega$, so 100 times the frequency gives a tenth of the depth. Submarines use the same rule in reverse, listening at extremely low frequencies that reach deeper into seawater.`,
      },
      {
        q: r`Light strikes a lake at Brewster's angle. You look at the reflection through a polarizer that passes only vertical electric fields. What do you see?`,
        choices: [r`Almost no reflection`, r`The reflection at full brightness`, r`The reflection at half brightness`, r`A brighter reflection than without the polarizer`],
        answer: 0,
        why: r`At this angle the light reflected from a horizontal surface has its electric field entirely horizontal, so a vertical polarizer stops it. Ordinary unpolarized light would come through at half brightness.`,
      },
    ],
    leadsTo: r`Optics takes up polarization, interferometry and light at interfaces in depth. The complex wave number used for skin depth appears again as tunnelling in quantum mechanics.`,
  },

  radiation: {
    hook: r`The sky is blue, antennas work and X-ray tubes glow for one shared reason: an electric charge that accelerates sheds energy as light.`,
    summary: r`Changes in a field travel outward at the speed of light, so what you feel here and now depends on what the source was doing a little while ago. A charge at rest or in steady motion carries its field along with it. Shake it, and a kink runs outward through the field, falling off only as $1/r$. Because the energy flow goes as the square of the field, the total through a large sphere does not shrink with distance, and that energy has left for good.`,
    concepts: [
      { title: 'Retarded time', body: r`Use the state of the source at $t_r = t - |\mathbf r - \mathbf r'|/c$, when the news set out. You see the Sun as it was 8.3 minutes ago, and you feel its fields from then too.` },
      { title: 'Why 1/r matters', body: r`Static fields fall as $1/r^2$ or faster, so $S \propto E^2$ falls as $1/r^4$ and nothing reaches infinity. Radiation fields fall as $1/r$, and $1/r^2$ in $S$ exactly balances the growing area of the sphere.` },
      { title: 'Dipole pattern', body: r`An oscillating dipole sends out most of its power sideways and none along its axis, in the shape of a doughnut. Hold a rod antenna so that it points at the transmitter and you lose the signal.` },
      { title: 'Fourth power of frequency', body: r`Air molecules driven by sunlight reradiate in proportion to $\omega^4$. Violet and blue are scattered several times more strongly than red, so blue comes from all over the sky and sunsets are left red.` },
      { title: 'Larmor formula', body: r`The power radiated goes as acceleration squared. Light electrons bent in a ring lose far more than heavy protons, which is one reason why the LHC uses protons.` },
    ],
    equations: [
      { tex: r`V(\mathbf r,t) = \frac{1}{4\pi\varepsilon_0}\int\frac{\rho(\mathbf r',t_r)}{|\mathbf r - \mathbf r'|}\,d\tau',\qquad t_r = t - \frac{|\mathbf r - \mathbf r'|}{c}`, label: 'Retarded potential: the static formula, with old news', vars: r`$V$ potential in the Lorenz gauge (V); $t_r$ retarded time (s); $\mathbf A$ has the same form with $\mu_0\mathbf J/4\pi$` },
      { tex: r`P = \frac{\mu_0q^2a^2}{6\pi c}`, label: 'Larmor formula: power radiated by an accelerating charge', vars: r`$P$ power (W); $q$ charge (C); $a$ acceleration (m/s²); for speeds far below $c$` },
      { tex: r`\langle P\rangle = \frac{\mu_0p_0^2\omega^4}{12\pi c}`, label: 'Average power from an oscillating electric dipole', vars: r`$p_0$ peak dipole moment (C m); $\omega$ angular frequency (rad/s); for a source much smaller than the wavelength` },
      { tex: r`\langle\mathbf S\rangle = \frac{\mu_0p_0^2\omega^4}{32\pi^2c}\,\frac{\sin^2\theta}{r^2}\,\hat{\mathbf r}`, label: 'Where that power goes', vars: r`$\theta$ angle from the axis of the dipole; $r$ distance (m), many wavelengths away` },
    ],
    misconception: r`"Moving charges radiate." Moving is not enough. A charge drifting at constant velocity through empty space has a field that travels with it, and by relativity there is a frame in which it is simply at rest. Radiation needs acceleration, whether speeding up, slowing down or turning.`,
    quiz: [
      {
        q: r`Roughly how much more strongly do air molecules scatter violet light at 400 nm than red light at 700 nm?`,
        choices: [r`1.75 times`, r`3 times`, r`9 times`, r`81 times`],
        answer: 2,
        why: r`Scattered power goes as $\omega^4$, or $1/\lambda^4$: $(700/400)^4 \approx 9.4$. The sky looks blue and not violet because sunlight contains less violet and our eyes are less sensitive to it.`,
      },
      {
        q: r`You are far from a vertical antenna and move ten times farther away along the ground. How does the electric field of its signal change?`,
        choices: [r`It falls to $1/10$`, r`It falls to $1/100$`, r`It falls to $1/1000$`, r`It does not change, since waves keep their energy`],
        answer: 0,
        why: r`Radiation fields fall as $1/r$, and the intensity as $1/r^2$, so the power through a big sphere is the same at any radius. A static dipole's field would have dropped to $1/1000$.`,
      },
      {
        q: r`Which of these does not radiate?`,
        choices: [r`An electron circling at constant speed in a storage ring`, r`An electron stopping in a metal target`, r`An electron oscillating in an antenna`, r`An electron moving at constant velocity in vacuum`],
        answer: 3,
        why: r`Only acceleration produces radiation. Circling at constant speed is still acceleration, because the direction changes, and it is the source of synchrotron light.`,
      },
    ],
    leadsTo: r`Classical radiation predicts that atoms should collapse in about $10^{-11}$ s, one reason quantum mechanics was needed. Transitions between quantum states and gravitational waves both reuse this framework.`,
  },

  'relativistic-electrodynamics': {
    hook: r`Electrons in a wire drift slower than a snail, and yet the relativity of their motion is enough to run an electric motor.`,
    summary: r`Maxwell's equations never needed correcting for relativity: they were relativistic from the start. Electric and magnetic fields are parts of one object, the field tensor, and which part you see depends on how you are moving. A force that one observer calls magnetic another calls electric. Written with four-vectors, the four equations become two, and it is plain at a glance that they hold in every inertial frame.`,
    concepts: [
      { title: 'Magnetism from relativity', body: r`Run alongside the moving electrons of a neutral wire. In your frame the spacing of the positive ions and of the electrons changes by different factors, so the wire looks charged, and it pulls or pushes electrically on any charge you carry.` },
      { title: 'Fields that mix', body: r`Fly past a charge and you measure a magnetic field that an observer at rest beside it does not. Components along the motion stay the same, and those across it are combined and multiplied by $\gamma$.` },
      { title: 'Four-vectors', body: r`Charge density and current form one, $J^\mu = (c\rho, \mathbf J)$. The two potentials form another, $A^\mu = (V/c, \mathbf A)$. They change between frames in the same way as $(ct, \mathbf r)$.` },
      { title: 'The field tensor', body: r`$\mathbf E$ and $\mathbf B$ have six components in all, just the number in an antisymmetric $4\times4$ tensor. That is why they do not form two separate four-vectors.` },
      { title: 'What all observers share', body: r`$\mathbf E\cdot\mathbf B$ and $E^2 - c^2B^2$ have the same values in every frame. For light both are zero, so light is light for everyone.` },
      { title: 'Field of a fast charge', body: r`The field lines of a charge at high speed bunch up in the plane across its motion, like a pancake. The field ahead and behind is weakened by $1/\gamma^2$.` },
    ],
    equations: [
      { tex: r`\mathbf E'_\parallel = \mathbf E_\parallel,\qquad \mathbf E'_\perp = \gamma\,(\mathbf E + \mathbf v\times\mathbf B)_\perp`, label: 'Electric field seen by a moving observer', vars: r`$\mathbf v$ velocity of the observer's frame (m/s); parallel and perpendicular refer to $\mathbf v$; $\gamma = 1/\sqrt{1 - v^2/c^2}$` },
      { tex: r`\mathbf B'_\parallel = \mathbf B_\parallel,\qquad \mathbf B'_\perp = \gamma\left(\mathbf B - \frac{1}{c^2}\mathbf v\times\mathbf E\right)_\perp`, label: 'Magnetic field seen by a moving observer', vars: r`$\mathbf B$ (T) and $\mathbf E$ (V/m) are the fields in the original frame` },
      { tex: r`\frac{\partial F^{\mu\nu}}{\partial x^\nu} = \mu_0J^\mu`, label: 'Gauss and Ampère-Maxwell in one line', vars: r`$F^{\mu\nu}$ field tensor, with $F^{0i} = E_i/c$ and $F^{12} = B_z$ and so on (Griffiths' convention); $J^\mu = (c\rho, \mathbf J)$; sum over $\nu$` },
    ],
    misconception: r`Special relativity is thought to matter only near the speed of light. The electrons in a wire drift at a fraction of a millimetre per second, giving corrections of about one part in $10^{24}$. But the electric forces that almost cancel in a neutral wire are so gigantic that this tiny imbalance is the magnetic force you can feel.`,
    quiz: [
      {
        q: r`In your frame there is an electric field and no magnetic field. Can another observer find a frame with only a magnetic field?`,
        choices: [r`Yes, by moving fast enough along the field`, r`No, because $E^2 - c^2B^2$ is positive for everyone`, r`Yes, by moving fast enough across the field`, r`No, because no other observer sees any magnetic field either`],
        answer: 1,
        why: r`The combination $E^2 - c^2B^2$ is the same in all frames. If it is positive for you, it cannot be the negative number that a purely magnetic field requires. Observers moving across the field do see some $\mathbf B$, but always along with a larger $\mathbf E$.`,
      },
      {
        q: r`A charge moves parallel to a long, neutral, current-carrying wire and is deflected towards it. How is this described in the frame where the charge is at rest?`,
        choices: [r`The charge is not deflected in that frame`, r`A magnetic force acts, as before`, r`A new force appears that exists only in moving frames`, r`The wire carries net charge and pulls on it electrically`],
        answer: 3,
        why: r`A charge at rest feels no magnetic force, so only an electric one can do the job. Length contraction acts differently on the ions and the electrons, so the wire is not neutral in this frame. Both observers agree that the charge is pulled towards the wire.`,
      },
      {
        q: r`A point charge flies past you at $0.99c$. At a given distance from it, in which direction is its electric field strongest?`,
        choices: [r`At right angles to its motion`, r`Straight ahead of it`, r`Straight behind it`, r`It is equally strong in all directions`],
        answer: 0,
        why: r`The transverse field is multiplied by $\gamma \approx 7$, while along the line of motion it is reduced by $1/\gamma^2$, equally ahead and behind. The passing field is a brief sideways jolt, very like a pulse of light.`,
      },
    ],
    leadsTo: r`This is the model for every later field theory. Classical fields and Noether's theorem, the Dirac equation and Einstein's equation for gravity are all written in the same tensor language.`,
  },
} satisfies GalaxyContent
