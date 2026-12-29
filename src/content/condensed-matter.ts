import type { GalaxyContent } from '../data/types'

const t = String.raw

export default {
  'crystal-structure': {
    hook: t`Salt grains are cubes and snowflakes have six arms because their atoms are stacked in repeating patterns, patterns that X-rays can read off directly.`,
    summary: t`A crystal is one small arrangement of atoms repeated over and over on a regular grid. The grid is the lattice, the thing repeated is the basis, and together they give the structure. Waves with a wavelength close to the atomic spacing scatter from such an array only in particular directions, where contributions from every cell agree. The set of allowed wave-vector changes forms a grid of its own, the reciprocal lattice, which is the natural setting for nearly everything else in solid-state physics.`,
    concepts: [
      { title: 'Lattice plus basis', body: t`Diamond is a face-centred cubic lattice with two carbon atoms at each point. Table salt has the same lattice with one sodium and one chlorine. Different basis, very different solid.` },
      { title: 'Unit cells', body: t`A primitive cell contains exactly one lattice point. The familiar face-centred cube is a larger, more convenient cell with four: 8 corners shared by eight cubes and 6 faces shared by two.` },
      { title: `Bragg's picture`, body: t`Treat the crystal as stacks of partly reflecting planes a distance $d$ apart. Reflections add up when the extra path, $2d\sin\theta$, is a whole number of wavelengths.` },
      { title: 'The reciprocal lattice', body: t`It is the Fourier transform of the lattice. Each point stands for a family of planes: direction gives their orientation, distance from the origin is $2\pi$ over their spacing. Tight spacing in one means wide spacing in the other.` },
      { title: 'Brillouin zone', body: t`The region of reciprocal space closer to the origin than to any other reciprocal lattice point. Waves outside it only repeat what is already described inside, so one zone is all you need.` },
      { title: 'Missing spots', body: t`Atoms within a cell can cancel each other's scattering. For a body-centred cubic lattice every reflection with $h+k+l$ odd vanishes, and such gaps tell you which structure you have.` },
    ],
    equations: [
      { tex: t`n\lambda = 2d\sin\theta`, label: 'Bragg condition for a bright spot', vars: t`$\lambda$: wavelength (m); $d$: spacing of the planes (m); $\theta$: angle between the beam and the planes, not the normal; $n$: whole number` },
      { tex: t`\mathbf k'-\mathbf k = \mathbf G, \qquad e^{i\mathbf G\cdot\mathbf R}=1`, label: 'Laue condition: the crystal changes a wave vector only by a reciprocal lattice vector', vars: t`$\mathbf k,\mathbf k'$: incoming and outgoing wave vectors (m$^{-1}$), of equal length; $\mathbf G$: reciprocal lattice vector; $\mathbf R$: any lattice vector (m)` },
      { tex: t`S_{hkl} = \sum_jf_j\,e^{2\pi i(hx_j+ky_j+lz_j)}, \qquad I_{hkl}\propto|S_{hkl}|^2`, label: 'Structure factor: how atoms in one cell reinforce or cancel', vars: t`$h,k,l$: Miller indices; $f_j$: scattering strength of atom $j$; $x_j,y_j,z_j$: its position as fractions of the cell edges` },
      { tex: t`d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}}`, label: 'Plane spacing in a cubic crystal', vars: t`$a$: edge of the cubic cell (m)` },
    ],
    misconception: t`Lattice points are not atoms. The lattice is a mathematical grid; an atom, a pair or a whole protein is attached to each point. Hence honeycomb graphene is not itself a lattice in this sense: neighbouring sites see their surroundings in different orientations, so it is a triangular lattice with two atoms per point.`,
    quiz: [
      {
        q: t`X-rays of 0.154 nm are used on a crystal whose largest plane spacing is 0.07 nm. How many Bragg reflections appear?`,
        choices: [t`None`, t`One, at 90°`, t`Two or more`, t`It depends on how long you expose the film`],
        answer: 0,
        why: t`$\sin\theta=\lambda/2d=1.1$, which is impossible. The wavelength must be less than twice the spacing. That is why visible light, thousands of times longer, cannot reveal atoms this way.`,
      },
      {
        q: t`You heat a crystal and it expands slightly. How do the diffraction spots move, for a fixed wavelength?`,
        choices: [t`To larger angles`, t`They stay in place but grow dimmer`, t`To smaller angles`, t`They split in two`],
        answer: 2,
        why: t`With $\sin\theta=\lambda/2d$, a larger $d$ means a smaller angle. The spots do also lose intensity as the atoms jiggle more, but their positions shift as well.`,
      },
      {
        q: t`A cubic conventional cell has atoms at the corners and one in the centre, all identical. How many atoms does the cell contain, and which of these reflections is absent?`,
        choices: [t`9 atoms; (200) is absent`, t`2 atoms; (110) is absent`, t`1 atom; none are absent`, t`2 atoms; (100) is absent`],
        answer: 3,
        why: t`$8\times\tfrac18+1=2$. The centre atom at $(\tfrac12,\tfrac12,\tfrac12)$ contributes a factor $(-1)^{h+k+l}$, so (100) cancels while (110) and (200) survive.`,
      },
    ],
    leadsTo: t`Vibrations of this grid are phonons, and electrons moving through it form energy bands. Both are described in terms of the Brillouin zone.`,
  },

  phonons: {
    hook: t`Diamond conducts heat about five times better than copper although it has no free electrons, because its vibrations carry the heat.`,
    summary: t`Atoms in a crystal are tied together by springlike bonds, so a push on one travels as a wave. For long wavelengths this is ordinary sound. When the wavelength shrinks towards the atomic spacing, the graininess of the crystal shows: the frequency levels off and there is a highest possible one. Quantum mechanics makes each mode an oscillator whose energy comes in units of $\hbar\omega$, and one unit is a phonon.`,
    concepts: [
      { title: 'Dispersion relation', body: t`Frequency against wave vector. It starts as a straight line whose slope is the speed of sound and flattens at the zone edge, where neighbouring atoms move in opposite directions and the wave stands still.` },
      { title: 'Acoustic and optical', body: t`With two atoms per cell there are two kinds of motion: both moving together (acoustic), or against each other (optical). If the two carry opposite charge, as in salt, the second kind absorbs infrared light.` },
      { title: 'Counting modes', body: t`$N$ atoms in three dimensions have $3N$ modes in all. With $p$ atoms per cell they form $3p$ branches, 3 of them acoustic. The finite number is what gives solids a limiting heat capacity of $3R$ per mole.` },
      { title: 'Heat capacity at low T', body: t`Only modes with $\hbar\omega\lesssim k_BT$ take part. Their number grows as $T^3$, and so does the heat capacity. Diamond, with a Debye temperature of about 2200 K, is "cold" even at room temperature.` },
      { title: 'Crystal momentum', body: t`A phonon behaves as if it had momentum $\hbar\mathbf q$, but it is defined only up to a reciprocal lattice vector. Collisions that use up such a vector (umklapp) are what limit heat flow in a perfect crystal.` },
    ],
    equations: [
      { tex: t`\omega(k) = 2\sqrt{\frac Km}\left|\sin\frac{ka}{2}\right|`, label: 'Vibrations of a chain of identical atoms', vars: t`$\omega$: angular frequency (rad/s); $K$: spring constant (N/m); $m$: atomic mass (kg); $a$: spacing (m); $k$: wave vector (m$^{-1}$), from $-\pi/a$ to $\pi/a$` },
      { tex: t`v_s = \lim_{k\to0}\frac{\omega}{k} = a\sqrt{\frac Km}`, label: 'Speed of sound from the atomic spring', vars: t`$v_s$: speed (m/s) at long wavelength` },
      { tex: t`C_V \approx \frac{12\pi^4}{5}Nk_B\left(\frac{T}{\Theta_D}\right)^3, \qquad T\ll\Theta_D`, label: 'Debye law for the heat capacity of the lattice at low temperature', vars: t`$C_V$ in J/K; $N$: number of atoms; $\Theta_D$: Debye temperature (K)` },
    ],
    misconception: t`Phonons are not little particles sitting among the atoms. They are steps of excitation of a collective motion in which every atom takes part. Yet they scatter, carry energy and are counted as particles are, and neutron experiments measure their energy and momentum one at a time.`,
    quiz: [
      {
        q: t`A crystal has 3 atoms in its primitive cell. How many phonon branches does it have, and how many are optical?`,
        choices: [t`3 in all, none optical`, t`9 in all, 6 optical`, t`9 in all, 3 optical`, t`6 in all, 3 optical`],
        answer: 1,
        why: t`Three directions for each of three atoms give 9 branches. Exactly 3 are acoustic, since a crystal can be shifted bodily in 3 directions at no cost, which leaves 6 optical.`,
      },
      {
        q: t`At low temperature you double the temperature of an insulating crystal. How does its heat capacity change?`,
        choices: [t`It stays the same, at $3R$ per mole`, t`It doubles`, t`It rises 16 times`, t`It rises 8 times`],
        answer: 3,
        why: t`$C\propto T^3$. The energy itself rises as $T^4$, which is where 16 comes from. The constant $3R$ is the high-temperature limit.`,
      },
      {
        q: t`At the edge of the Brillouin zone, $k=\pi/a$, how does a simple chain of atoms move and what is the group velocity?`,
        choices: [t`Neighbours move in opposite directions; group velocity zero`, t`All atoms move together; group velocity equals the speed of sound`, t`Neighbours move in opposite directions; group velocity is at its maximum`, t`Nothing moves, because the frequency is zero`],
        answer: 0,
        why: t`The wavelength is $2a$, so neighbours are half a cycle apart. The slope $d\omega/dk$ is zero there: Bragg reflection off the lattice turns the travelling wave into a standing one. The frequency is at its highest.`,
      },
    ],
    leadsTo: t`Phonons scatter electrons, which causes electrical resistance, and can also bind electrons into pairs, which causes superconductivity. Changing which frequencies a structure allows is now a way of engineering heat flow.`,
  },

  'free-electrons': {
    hook: t`The fastest electrons in a copper wire move at 1600 km/s, and they would go on doing so at absolute zero.`,
    summary: t`In a metal the outer electrons come loose and roam the whole crystal. Treat them as a gas in a box and ignore everything but the Pauli principle. They then fill momentum states from the bottom up to a sharp edge, the Fermi energy, several electronvolts high. Heat can shift only the few electrons near that edge, which explains a long-standing puzzle: metals conduct well, yet their electrons contribute almost nothing to the heat capacity.`,
    concepts: [
      { title: 'The Fermi sea', body: t`Each momentum state holds two electrons, spin up and spin down. With $10^{29}$ electrons per cubic metre they fill a sphere in $k$-space. Its surface, the Fermi surface, is where all the action is.` },
      { title: 'Fermi energy', body: t`For copper 7.0 eV, equivalent to 82,000 K. Room temperature is tiny by comparison, so the edge is blurred by less than a percent.` },
      { title: 'Heat capacity', body: t`Only a fraction of about $T/T_F$ of the electrons can be excited. Their contribution rises in proportion to $T$ and beats the $T^3$ of the lattice only within a few kelvin of absolute zero.` },
      { title: 'Conduction', body: t`An electric field shifts the whole sphere slightly. The average drift is under a millimetre per second, though individual electrons move at more than a million metres per second. Collisions keep pulling the sphere back.` },
      { title: 'Heat and charge together', body: t`The same electrons carry both, so good electrical conductors conduct heat well. The ratio of the two, divided by temperature, is almost the same for all metals.` },
      { title: 'Where the model fails', body: t`It cannot say why diamond insulates, nor why the Hall effect in some metals suggests positive carriers. Both need the crystal lattice put back in.` },
    ],
    equations: [
      { tex: t`E_F = \frac{\hbar^2}{2m}(3\pi^2n)^{2/3}`, label: 'Fermi energy: the more crowded, the higher the filling', vars: t`$n$: density of free electrons (m$^{-3}$); $m$: electron mass (kg); $E_F$ in J` },
      { tex: t`g(E_F) = \frac{3n}{2E_F}, \qquad C_{\rm el} = \frac{\pi^2}{3}k_B^2T\,g(E_F)`, label: 'Density of states at the Fermi energy, and the electronic heat capacity it gives', vars: t`$g$: states per energy per volume (J$^{-1}$ m$^{-3}$), both spins; $C_{\rm el}$: per volume (J K$^{-1}$ m$^{-3}$)` },
      { tex: t`\sigma = \frac{ne^2\tau}{m}`, label: 'Drude conductivity', vars: t`$\sigma$: conductivity (S/m); $e$: elementary charge (C); $\tau$: mean time between collisions (s), about $2.5\times10^{-14}$ in copper at room temperature` },
      { tex: t`\frac{\kappa}{\sigma T} = \frac{\pi^2}{3}\left(\frac{k_B}{e}\right)^2 = 2.44\times10^{-8}\ \mathrm{W\,\Omega\,K^{-2}}`, label: 'Wiedemann-Franz law: heat and charge are carried by the same electrons', vars: t`$\kappa$: thermal conductivity of the electrons (W m$^{-1}$ K$^{-1}$)` },
    ],
    misconception: t`The light comes on at once when you flip the switch, but not because electrons race along the wire. They drift at less than a millimetre per second. What travels at close to light speed is the electromagnetic field that sets them moving everywhere in the circuit at nearly the same time.`,
    quiz: [
      {
        q: t`One metal has 8 times as many free electrons per volume as another. How do their Fermi energies compare?`,
        choices: [t`8 times higher`, t`2 times higher`, t`4 times higher`, t`The same`],
        answer: 2,
        why: t`$E_F\propto n^{2/3}$ and $8^{2/3}=4$. The factor 2 is the ratio of the Fermi momenta, $n^{1/3}$.`,
      },
      {
        q: t`Why do the free electrons in copper add so little to its heat capacity at room temperature?`,
        choices: [t`There are far fewer of them than atoms`, t`Most have no empty state within reach of $k_BT$`, t`Electrons are too light to hold thermal energy`, t`They are moving too fast to absorb energy from the lattice`],
        answer: 1,
        why: t`Copper has about one free electron per atom, so a classical gas would add $\tfrac32R$ per mole. Pauli allows only those within about $k_BT$ of the edge, under 1%, to respond.`,
      },
      {
        q: t`At a temperature of 1 K, which carries most of the heat capacity of copper, and how does it depend on $T$?`,
        choices: [t`The lattice, as $T^3$`, t`Both equally, and constant`, t`The lattice, as $T$`, t`The electrons, as $T$`],
        answer: 3,
        why: t`As $T\to0$ a linear term always wins over a cubic one. In copper the two are equal near 4 K, and at 1 K the electrons lead by more than ten to one.`,
      },
    ],
    leadsTo: t`Adding the periodic potential of the ions opens gaps in the energies and leads to bands. The degenerate Fermi gas itself is the same physics that supports white dwarfs.`,
  },

  'band-structure': {
    hook: t`Copper and diamond differ in electrical resistance by a factor of more than $10^{20}$, and the reason is whether a set of quantum states happens to be full.`,
    summary: t`In a periodic crystal an electron wave is a plane wave multiplied by a pattern that repeats from cell to cell. Its allowed energies form bands separated by gaps. A completely full band carries no current, because for every electron going one way another goes the opposite way and no rearrangement is possible. So a solid with only full and empty bands is an insulator, or a semiconductor if the gap is small, and one with a partly filled band is a metal.`,
    concepts: [
      { title: `Bloch's theorem`, body: t`A perfect lattice does not scatter electrons at all. Each state has a definite crystal momentum $\hbar\mathbf k$, and resistance comes from vibrations, impurities and other departures from regularity.` },
      { title: 'Where gaps come from', body: t`At the edge of the Brillouin zone an electron wave is Bragg-reflected. The two standing waves that result pile charge either on the ions or between them, so their energies differ. The difference is the gap.` },
      { title: 'Or from atoms upwards', body: t`Bring $N$ atoms together and each atomic level spreads into $N$ closely spaced ones. Stronger overlap between neighbours gives a wider band. Both approaches lead to the same picture.` },
      { title: 'Counting electrons', body: t`Each band holds two electrons per primitive cell. An odd number per cell should therefore give a metal. An even number may give an insulator, or a metal if bands overlap, as in magnesium.` },
      { title: 'Effective mass', body: t`Near a band edge an electron responds to forces as if it had a different mass, set by the curvature of the band. In gallium arsenide it is 0.067 of the usual value, so electrons there are very nimble.` },
      { title: 'Where the picture fails', body: t`Cobalt oxide has an odd number of electrons per cell, so by counting it should be a metal, but it is an insulator, since strong repulsion keeps electrons from sharing sites. Such Mott insulators need more than independent electrons.` },
    ],
    equations: [
      { tex: t`\psi_{n\mathbf k}(\mathbf r) = e^{i\mathbf k\cdot\mathbf r}\,u_{n\mathbf k}(\mathbf r), \qquad u_{n\mathbf k}(\mathbf r+\mathbf R)=u_{n\mathbf k}(\mathbf r)`, label: `Bloch's theorem: a plane wave times a repeating pattern`, vars: t`$n$: band number; $\mathbf k$: crystal wave vector (m$^{-1}$); $\mathbf R$: any lattice vector (m)` },
      { tex: t`E_\pm = E_0\pm|V_G|`, label: 'Nearly free electrons at the zone boundary: a gap of twice the Fourier component', vars: t`$E_0=\hbar^2(G/2)^2/2m$ (J); $V_G$: Fourier component of the lattice potential (J) for reciprocal lattice vector $G$` },
      { tex: t`E(k) = \epsilon_0-2t\cos(ka)`, label: 'Tight-binding band for a chain of atoms, of total width 4t', vars: t`$\epsilon_0$: energy of the atomic level (J); $t$: hopping strength (J); $a$: spacing (m)` },
      { tex: t`\mathbf v = \frac1\hbar\nabla_{\mathbf k}E, \qquad \frac{1}{m^*}=\frac{1}{\hbar^2}\frac{d^2E}{dk^2}`, label: 'Slope gives velocity, curvature gives effective mass', vars: t`$\mathbf v$: velocity (m/s); $m^*$: effective mass (kg), negative near the top of a band` },
    ],
    misconception: t`Insulators are not materials whose electrons are stuck to their atoms. In diamond the valence electrons are spread through the whole crystal in Bloch waves and move fast. There is no net current because every state in the band is taken, so a field cannot tip the balance.`,
    quiz: [
      {
        q: t`A crystal has one atom per primitive cell and each atom gives one valence electron. On the independent-electron picture, what is it?`,
        choices: [t`An insulator, since each atom holds on to its electron`, t`A semiconductor`, t`An insulator, since the band is full`, t`A metal`],
        answer: 3,
        why: t`Two electrons per cell fit in a band, so one per cell fills half of it, and empty states lie right above the filled ones. Sodium is an example. Strong repulsion between electrons can overrule this (Mott insulators).`,
      },
      {
        q: t`In the tight-binding band $E=\epsilon_0-2t\cos ka$ with $t>0$, at which $k$ is the electron's velocity zero?`,
        choices: [t`At $k=0$ and at $k=\pi/a$`, t`Only at $k=0$`, t`At $k=\pi/2a$`, t`Nowhere: electrons in bands always move`],
        answer: 0,
        why: t`$v=(2ta/\hbar)\sin ka$, zero at the bottom and at the top of the band. It is greatest at $k=\pi/2a$. A free electron, by contrast, would go on getting faster as $k$ increased.`,
      },
      {
        q: t`An electron in an otherwise perfect crystal is subject to a constant electric field, with no scattering at all. What happens according to band theory?`,
        choices: [t`It speeds up without limit`, t`It moves at a steady drift velocity`, t`It oscillates back and forth`, t`It does not move`],
        answer: 2,
        why: t`$k$ grows steadily, but the velocity is periodic in $k$, so the electron slows, reverses and repeats: Bloch oscillations. In ordinary metals collisions intervene long before one cycle is complete, giving a steady drift instead. They have been seen in artificial superlattices and cold atoms.`,
      },
    ],
    leadsTo: t`Small gaps that can be tuned with impurities are the basis of semiconductor devices. Bands also have a hidden geometry, which turned out to define topological matter.`,
  },

  semiconductors: {
    hook: t`A modern processor holds tens of billions of switches, each working because one foreign atom among many thousands of silicon atoms changes everything.`,
    summary: t`A semiconductor is an insulator with a gap small enough (1.1 eV in silicon) for a few electrons to be lifted across by heat or light. Each one leaves a hole in the band below, which moves like a positive charge. Replacing one silicon atom in a million with phosphorus or boron raises the number of carriers enormously and lets you choose electrons or holes. Join the two types and you have a diode; add an electrode to control the carriers and you have a transistor.`,
    concepts: [
      { title: 'Holes', body: t`A nearly full band with one electron missing behaves like a single positive particle. It is much easier to follow the one empty seat in a full theatre than all the people shuffling along.` },
      { title: 'Doping', body: t`Phosphorus has one more valence electron than silicon, held by only 45 meV, so at room temperature it is free. Boron has one fewer and creates a hole. The names n-type and p-type refer to the sign of the carriers; the crystal stays neutral.` },
      { title: 'The p-n junction', body: t`Electrons and holes near the border recombine, leaving fixed charges and a built-in field. A voltage one way lowers the barrier and current rises exponentially; the other way almost nothing flows.` },
      { title: 'The field-effect transistor', body: t`A voltage on an insulated gate pulls carriers into a thin channel and switches it on. In steady state almost no current flows into the gate, which is why billions can fit on one chip.` },
      { title: 'Light', body: t`In gallium nitride an electron dropping across the gap emits a photon: an LED. Run the process backwards and you have a solar cell. Silicon's gap is indirect, needing a phonon's help, so it emits light very poorly.` },
    ],
    equations: [
      { tex: t`np = n_i^2 = N_cN_v\,e^{-E_g/k_BT}`, label: 'Law of mass action: more electrons means fewer holes', vars: t`$n,p$: densities of electrons and holes (m$^{-3}$); $n_i$: intrinsic density, about $10^{16}$ m$^{-3}$ in silicon at 300 K; $N_c,N_v$: effective densities of states (m$^{-3}$); $E_g$: gap (J)` },
      { tex: t`I = I_0\left(e^{eV/k_BT}-1\right)`, label: 'Ideal diode: one-way current', vars: t`$I_0$: small reverse saturation current (A); $V$: forward voltage (V); $k_BT/e\approx26$ mV at 300 K` },
      { tex: t`\sigma = e(n\mu_e+p\mu_h)`, label: 'Conductivity from both kinds of carrier', vars: t`$\sigma$ in S/m; $\mu_e,\mu_h$: mobilities (m$^2$ V$^{-1}$ s$^{-1}$), 0.14 and 0.045 in pure silicon` },
      { tex: t`\lambda = \frac{hc}{E_g} \approx \frac{1240\ \mathrm{nm\,eV}}{E_g}`, label: 'Colour of light emitted across the gap', vars: t`$\lambda$: wavelength (nm); $E_g$: gap (eV)` },
    ],
    misconception: t`N-type silicon is not negatively charged. Every extra electron came with a phosphorus nucleus that has one extra proton, so the material as a whole is neutral. What changes is how many mobile carriers it has.`,
    quiz: [
      {
        q: t`Pure silicon at 300 K has $10^{16}$ free electrons per m$^3$. You dope it with $10^{22}$ phosphorus atoms per m$^3$. What is the density of holes?`,
        choices: [t`$10^{16}$ m$^{-3}$, as before`, t`$10^{10}$ m$^{-3}$`, t`$10^{22}$ m$^{-3}$`, t`Zero`],
        answer: 1,
        why: t`$np=n_i^2=10^{32}$ and $n\approx10^{22}$, so $p\approx10^{10}$. The added electrons fill most of the holes that heat creates.`,
      },
      {
        q: t`As the temperature rises, a metal conducts less well while pure silicon conducts better. Why does silicon differ?`,
        choices: [t`Its atoms vibrate less than those of a metal`, t`Heat lowers the resistance of every non-metal by loosening the atoms`, t`Its electrons speed up, and those of a metal do not`, t`The number of its carriers grows exponentially, outweighing the extra scattering`],
        answer: 3,
        why: t`Scattering increases in both. A metal has a fixed number of carriers, so its resistance rises. In silicon the number doubles about every 9 K near room temperature.`,
      },
      {
        q: t`You want an LED that emits blue light at 450 nm. What band gap should the semiconductor have?`,
        choices: [t`About 2.8 eV`, t`About 1.1 eV, as in silicon`, t`About 0.45 eV`, t`About 5.6 eV`],
        answer: 0,
        why: t`$1240/450=2.76$ eV. Making good crystals with such a gap was so hard that blue LEDs came decades after red ones and earned the 2014 Nobel Prize.`,
      },
    ],
    leadsTo: t`Electrons trapped in thin semiconductor layers show the quantum Hall effect, the gateway to topological matter. Semiconductor quantum dots are also candidate qubits.`,
  },

  magnetism: {
    hook: t`A refrigerator magnet is a quantum effect you can hold in your hand: classical physics can be shown to forbid it.`,
    summary: t`Electrons carry magnetic moments from their spin and orbital motion. In most solids these cancel or point at random, but in a few, neighbouring moments line up on their own. The cause is not magnetic at all, since the direct force between moments is far too weak. It is the Pauli principle combined with electrical repulsion: electrons with parallel spins keep apart, which changes their electrostatic energy.`,
    concepts: [
      { title: 'Diamagnetism', body: t`All matter responds weakly against an applied field. The effect is tiny, but in a strong enough magnet it can float a frog.` },
      { title: 'Paramagnetism', body: t`Unpaired spins line up partly with a field and lose their order when it is removed. Heat works against alignment, so the response falls as $1/T$ (Curie's law).` },
      { title: 'Exchange', body: t`The energy difference between parallel and antiparallel neighbours, usually written $J$. In iron it amounts to about 0.1 eV, equivalent to around a thousand kelvin; the magnetic force between the same two atoms is worth less than 1 K.` },
      { title: 'Kinds of order', body: t`Parallel neighbours give a ferromagnet (iron). Alternating ones give an antiferromagnet (chromium, nickel oxide), with no outside field at all. Unequal alternating moments give a ferrimagnet, such as magnetite.` },
      { title: 'Curie temperature', body: t`Above it, thermal motion beats exchange and the spontaneous magnetization vanishes: 1043 K for iron, 627 K for nickel. The Ising model captures the essence of this transition.` },
      { title: 'Domains', body: t`A piece of iron splits into regions magnetized in different directions, which saves energy in the field outside. Magnetizing it means moving the walls between them; a permanent magnet is one in which the walls get stuck.` },
    ],
    equations: [
      { tex: t`\hat H = -J\sum_{\langle ij\rangle}\hat{\mathbf S}_i\cdot\hat{\mathbf S}_j-g\mu_BB\sum_i\hat S_i^z`, label: 'Heisenberg model: exchange between neighbours, plus an applied field', vars: t`$J$: exchange energy (J), positive favours parallel; sum over neighbouring pairs, each counted once; $\hat{\mathbf S}$: spins in units of $\hbar$, taken along the moment; $\mu_B=9.27\times10^{-24}$ J/T; $B$: field (T)` },
      { tex: t`\chi = \frac{C}{T-T_c}, \qquad T>T_c`, label: 'Curie-Weiss law: susceptibility diverges at the ordering temperature', vars: t`$\chi$: susceptibility (dimensionless in SI); $C$: Curie constant (K); $T_c$: Curie temperature (K); $T_c=0$ gives Curie's law` },
      { tex: t`k_BT_c = \frac{zJS(S+1)}{3}`, label: 'Mean-field estimate of the Curie temperature', vars: t`$z$: number of neighbours; $S$: spin of each atom; an overestimate, since it neglects fluctuations; for the convention above` },
    ],
    misconception: t`Iron atoms are not lined up by their magnetic fields acting on each other. That interaction would order them only below about 1 K. The alignment comes from exchange, which is electrostatic energy arranged by the Pauli principle.`,
    quiz: [
      {
        q: t`A sample shows no net magnetization at any temperature, but neutron diffraction reveals extra spots below 525 K, corresponding to a repeat distance twice that of the crystal. What is it?`,
        choices: [t`A diamagnet`, t`A ferromagnet with many domains`, t`A paramagnet`, t`An antiferromagnet`],
        answer: 3,
        why: t`Alternating up and down moments cancel overall but double the size of the repeating unit, which neutrons sense through their own moment. This is how nickel oxide was understood. Domains would not produce spots at new positions.`,
      },
      {
        q: t`An ordinary piece of iron attracts no paper clips, though it is far below its Curie temperature. Why?`,
        choices: [t`Its spins are randomly oriented, atom by atom`, t`Its domains point in different directions`, t`Iron is magnetic only while a current flows`, t`Its exchange interaction has faded with age`],
        answer: 1,
        why: t`Inside each domain, millions of spins or more are aligned. An outside field makes some domains grow at the expense of others. Atom-by-atom randomness describes iron above 1043 K.`,
      },
      {
        q: t`In a dilute paramagnetic salt that obeys Curie's law, you lower the temperature from 300 K to 3 K in the same weak field. What happens to the magnetization?`,
        choices: [t`It rises about 100 times`, t`It falls about 100 times`, t`It does not change`, t`It rises about 10,000 times`],
        answer: 0,
        why: t`$M=\chi H\propto1/T$. It holds so long as the magnetic energy is much less than $k_BT$. At high field and low temperature all the moments line up and the magnetization stops growing.`,
      },
    ],
    leadsTo: t`Magnetic order is a model case of spontaneously broken symmetry, an idea that leads to the Higgs mechanism. Magnetism and superconductivity compete, or conspire, in materials that are still not understood.`,
  },

  superconductivity: {
    hook: t`A current started in a superconducting ring keeps going for years with no battery, and no decay has ever been measured.`,
    summary: t`Below a critical temperature many metals lose all electrical resistance and push magnetic fields out of their interior. In ordinary superconductors, vibrations of the lattice give electrons a weak attraction, and they join into Cooper pairs. The pairs act together as one quantum state with a single phase, and an energy gap protects it from being disturbed. For the copper oxides, which superconduct at much higher temperatures, there is still no agreed explanation.`,
    concepts: [
      { title: 'More than zero resistance', body: t`A perfect conductor would trap whatever field it had when it lost its resistance. A superconductor expels the field when cooled through $T_c$ (the Meissner effect). That makes it a distinct phase of matter, not just an excellent wire.` },
      { title: 'Cooper pairs', body: t`An electron passing by draws the positive ions slightly together, and this lingering distortion attracts another. The pair is loose, often a hundred nanometres or more across, with millions of others in the same space.` },
      { title: 'The energy gap', body: t`Breaking a pair costs at least $2\Delta$, about a millielectronvolt. In BCS theory $2\Delta=3.53\,k_BT_c$. With no low-energy excitations available, there is nothing for a weak disturbance to scatter the current into.` },
      { title: 'One phase for all', body: t`Since the pairs share a single wave function, its phase must match up after going once round a ring. The magnetic flux through the ring therefore comes in units of $h/2e$. The 2 is direct evidence for pairs.` },
      { title: 'Type I and type II', body: t`Type I expels the field completely until superconductivity breaks down. Type II lets it in as thin vortices with one flux quantum each and stays superconducting to much higher fields. All high-field magnets use type II.` },
      { title: 'High temperatures', body: t`Copper oxides reach 133 K at normal pressure, above the 77 K of liquid nitrogen, and in 2026 a sample quenched from high pressure reached 151 K in a metastable state. Hydrides under more than a million atmospheres reach about 250 K, with higher claims awaiting confirmation. Several earlier claims of room-temperature superconductivity have failed or been withdrawn.` },
    ],
    equations: [
      { tex: t`\nabla^2\mathbf B = \frac{\mathbf B}{\lambda_L^2}, \qquad \lambda_L=\sqrt{\frac{m}{\mu_0n_se^2}}`, label: 'London equation: magnetic field dies away inside', vars: t`$\mathbf B$: field (T); $\lambda_L$: penetration depth (m), typically 20 to 200 nm; $n_s$: density of superconducting electrons (m$^{-3}$); $\mu_0$: vacuum permeability; $m,e$: electron mass and charge` },
      { tex: t`\Phi_0 = \frac{h}{2e} = 2.07\times10^{-15}\ \mathrm{Wb}`, label: 'The flux quantum', vars: t`$h$: Planck constant (J s); $e$: elementary charge (C)` },
      { tex: t`k_BT_c \approx 1.13\,\hbar\omega_D\,e^{-1/N(0)V}`, label: 'BCS critical temperature for weak coupling', vars: t`$\omega_D$: Debye frequency (rad/s); $N(0)$: density of states at the Fermi level for one spin; $V$: strength of the attraction` },
      { tex: t`I = I_c\sin\varphi, \qquad \frac{d\varphi}{dt}=\frac{2eV}{\hbar}`, label: 'Josephson effect: current across a thin gap, driven by the phase difference', vars: t`$I_c$: critical current (A); $\varphi$: phase difference (rad); $V$: voltage (V); 1 $\mu$V gives 483.6 MHz` },
    ],
    misconception: t`Cooper pairs are not two electrons orbiting tightly like a small molecule. In a conventional superconductor each pair overlaps with millions of others. Picturing a separate boson for each pair misses that pairing and condensing happen together, at the same temperature.`,
    quiz: [
      {
        q: t`A metal sphere sits in a weak magnetic field while warm. It is then cooled below its transition temperature. What tells you that it is a superconductor and not just a perfect conductor?`,
        choices: [t`Its resistance drops to zero`, t`The field that was passing through it is pushed out`, t`The field inside it is frozen at its old value`, t`It warms up slightly`],
        answer: 1,
        why: t`With zero resistance alone, the flux inside could not change, so it would stay frozen in. Expulsion shows that the final state does not depend on the history, the mark of a true thermodynamic phase.`,
      },
      {
        q: t`Replacing mercury with a heavier isotope lowers its critical temperature slightly, as about $M^{-1/2}$. What does that suggest?`,
        choices: [t`The electrons get heavier`, t`The nuclei take part in carrying the current`, t`Vibrations of the lattice are involved in the pairing`, t`Superconductivity is a magnetic effect`],
        answer: 2,
        why: t`Isotopes have the same electrons and the same bonding but different vibration frequencies, $\omega\propto M^{-1/2}$, and $T_c$ follows $\omega_D$. In the copper oxides the effect is often much weaker, one hint that something else is at work.`,
      },
      {
        q: t`Which observation shows most directly that the carriers in a superconductor have charge $2e$?`,
        choices: [t`Its resistance is zero`, t`It has a critical temperature`, t`It repels a magnet`, t`Flux through a ring comes in units of $h/2e$`],
        answer: 3,
        why: t`The size of the quantum is set by the charge in the phase of the wave function. If single electrons were condensed, the unit would be $h/e$, twice as large. The other facts do not contain the charge.`,
      },
    ],
    leadsTo: t`Superconducting circuits are leading candidates for qubits. A photon inside a superconductor acts as if it had mass, which is the original example of the Higgs mechanism. Some superconductors may also be topological.`,
  },

  'topological-matter': {
    hook: t`A resistance measured in a dirty piece of semiconductor equals $h/e^2$ divided by a whole number, to better than one part in a billion.`,
    summary: t`Some phases of matter are not distinguished by any pattern of symmetry, but by a whole number that describes how the electron states twist through the Brillouin zone. Like the number of holes in a doughnut, it cannot change little by little. So properties tied to it are exact and unaffected by dirt or shape. Where such a material meets an ordinary one the number has to jump, and conducting states appear at the boundary even though the interior is insulating.`,
    concepts: [
      { title: 'Quantum Hall effect', body: t`Electrons in a thin layer, in a strong magnetic field at low temperature, have a Hall resistance of $h/\nu e^2$ with $\nu$ a whole number. It is now used to define the ohm in practice.` },
      { title: 'Whole numbers from geometry', body: t`Going round the Brillouin zone, the quantum states pick up a phase, as an arrow carried round a globe comes back turned. The total is a whole number of turns, the Chern number, and it is equal to $\nu$.` },
      { title: 'Edge states', body: t`In the quantum Hall effect electrons at the edge can move one way only. With no lane going back, an impurity cannot turn them round, so they carry current without loss along the edge.` },
      { title: 'Topological insulators', body: t`Strong spin-orbit coupling can do the job without a magnetic field. The surface of bismuth selenide conducts, with spin locked at right angles to motion. The surface states are protected as long as time-reversal symmetry holds.` },
      { title: 'Fractions', body: t`At $\nu=\tfrac13$ the electrons form a collective state whose excitations carry a third of an electron charge. Here interactions are essential, and the particles are neither bosons nor fermions but anyons.` },
      { title: 'Majorana modes', body: t`Certain superconductors should host states at their ends that are half of an ordinary fermion each. They could store qubits robustly. Experimental claims so far are contested.` },
    ],
    equations: [
      { tex: t`R_{xy} = \frac{h}{\nu e^2} = \frac{25\,812.807\ \Omega}{\nu}`, label: 'Quantized Hall resistance', vars: t`$\nu$: whole number (or certain fractions); $h$: Planck constant (J s); $e$: elementary charge (C)` },
      { tex: t`C = \frac{1}{2\pi}\int_{\rm BZ}\Omega(\mathbf k)\,d^2k \in \mathbb Z, \qquad \sigma_{xy}=C\,\frac{e^2}{h}`, label: 'The Chern number: total Berry curvature of the filled band is a whole number', vars: t`$\Omega$: Berry curvature (m$^2$); BZ: Brillouin zone of a two-dimensional crystal; $\sigma_{xy}$: Hall conductance (S), with a sign that depends on convention` },
      { tex: t`\Omega(\mathbf k) = i\left(\langle\partial_{k_x}u|\partial_{k_y}u\rangle-\langle\partial_{k_y}u|\partial_{k_x}u\rangle\right)`, label: 'Berry curvature: how fast the state turns as you move in k-space', vars: t`$|u_{\mathbf k}\rangle$: the repeating part of the Bloch state; $k_x,k_y$ in m$^{-1}$` },
    ],
    misconception: t`"Topological" does not refer to the shape of the sample. Bending it or drilling a hole changes nothing about the phase. The twisting is in the quantum states as functions of momentum, an abstract space, and the only way to undo it is to close the energy gap (or break a symmetry that protects it).`,
    quiz: [
      {
        q: t`A quantum Hall sample on a plateau with $\nu=2$ is slightly contaminated, but its energy (mobility) gap survives. What happens to its Hall resistance?`,
        choices: [t`It does not change measurably`, t`It rises in proportion to the impurities`, t`It falls to zero`, t`It changes to a nearby fraction`],
        answer: 0,
        why: t`A whole number cannot change gradually, and it can jump only if the gap closes. Some disorder is even needed, since it traps electrons and so gives the plateau its width.`,
      },
      {
        q: t`Why must conducting states appear at the boundary between a topological insulator and ordinary vacuum?`,
        choices: [t`Surfaces are always contaminated, and the dirt conducts`, t`Atoms at the surface have lost their electrons`, t`Air supplies extra charge carriers`, t`The invariant can change only where the gap closes`],
        answer: 3,
        why: t`Somewhere between the two the gap has to go to zero, so there are states available at every energy inside it. Cleaning or rearranging the surface moves them but does not remove them. Ordinary surface states can be removed.`,
      },
      {
        q: t`In a quantum Hall bar, current at the top edge flows only to the right and at the bottom edge only to the left. Why can an impurity at the top edge not cause resistance?`,
        choices: [t`Impurities at an edge are pushed into the interior`, t`That edge has no states going the other way`, t`The electrons move too fast to notice it`, t`The magnetic field cancels the impurity's charge`],
        answer: 1,
        why: t`To turn back, an electron would have to cross the insulating interior to the other edge, and in a wide sample the chance is vanishingly small. In an ordinary wire right-moving and left-moving states share the same place.`,
      },
    ],
    leadsTo: t`Anyons are the basis of proposals for topological quantum computing. The mathematics of Berry phases is close kin to gauge theory, and classifying interacting topological phases is still open research.`,
  },
} satisfies GalaxyContent
