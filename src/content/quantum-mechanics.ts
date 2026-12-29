import type { GalaxyContent } from '../data/types'

const t = String.raw

export default {
  'wave-function': {
    hook: t`Transistors, chemical bonds and MRI scans are all calculated from the same object: a complex-valued wave whose squared size gives the odds of finding a particle.`,
    summary: t`In quantum mechanics the full description of a particle is a complex function $\Psi(x,t)$, not a position and a velocity. The Schrödinger equation says exactly how $\Psi$ changes in time, and $|\Psi|^2$ says how likely each measured position is. So the evolution is perfectly predictable while the individual measurement is not. What a measurement does to $\Psi$ is written into the rules as a separate step, and what that step really means is still argued over.`,
    concepts: [
      { title: 'The Born rule', body: t`The probability of finding the particle between $x$ and $x+dx$ is $|\Psi|^2\,dx$. $\Psi$ itself is an amplitude: it can be negative or complex, which is why two contributions can cancel.` },
      { title: 'Normalization', body: t`The particle must be somewhere, so $|\Psi|^2$ integrates to 1 over all space. If it does so at one moment, the Schrödinger equation keeps it that way for ever.` },
      { title: 'Expectation values', body: t`$\langle x\rangle$ is the average of position measurements on many identically prepared particles, not the result you should expect from one. The average roll of a die is 3.5, and no face shows it.` },
      { title: 'Phase', body: t`Multiplying all of $\Psi$ by $e^{i\alpha}$ changes nothing you can measure. A phase difference between two parts of $\Psi$ changes a great deal, because it decides where they reinforce and where they cancel.` },
      { title: 'Momentum lives in the slope', body: t`A wave that wiggles quickly in space carries high momentum: $e^{ikx}$ has $p=\hbar k$. Squeezing $\Psi$ into a small region needs many wavelengths at once, so a sharp position comes with a broad spread of momentum.` },
      { title: 'Measurement', body: t`Find the particle near $x_0$, look again straight away, and you will find it near $x_0$ again. The textbook rule is that $\Psi$ has collapsed to a narrow spike there. Interpretations differ on whether that is a physical event.` },
    ],
    equations: [
      { tex: t`i\hbar\,\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V(x)\,\Psi`, label: 'The Schrödinger equation: energy content sets how the wave changes in time', vars: t`$\Psi$: wave function (m$^{-1/2}$ in one dimension); $\hbar = 1.055\times10^{-34}$ J s; $m$: mass (kg); $V$: potential energy (J)` },
      { tex: t`P(a<x<b) = \int_a^b |\Psi(x,t)|^2\,dx, \qquad \int_{-\infty}^{\infty}|\Psi|^2\,dx = 1`, label: 'Probability is the area under the squared magnitude, and the total is 1', vars: t`$P$: probability; $a,b$: ends of the interval (m)` },
      { tex: t`\langle p\rangle = \int \Psi^*\left(-i\hbar\frac{\partial}{\partial x}\right)\Psi\,dx`, label: 'Average momentum comes from the slope of the wave function', vars: t`$\langle p\rangle$: expectation value of momentum (kg m/s); $\Psi^*$: complex conjugate of $\Psi$` },
      { tex: t`\sigma_x\,\sigma_p \ge \frac{\hbar}{2}`, label: 'No state has both a sharp position and a sharp momentum', vars: t`$\sigma_x$, $\sigma_p$: standard deviations of position (m) and momentum (kg m/s) over many identical preparations` },
    ],
    misconception: t`It is tempting to picture the electron smeared out like fog with density $|\Psi|^2$. Yet every detector that registers an electron registers a whole one, with its full charge, at one place. What is spread out is the amplitude for the possible outcomes.`,
    quiz: [
      {
        q: t`A particle's $|\Psi|^2$ consists of two equal, narrow humps, one at $x=-a$ and one at $x=+a$, with nothing in between. What do you expect?`,
        choices: [t`$\langle x\rangle = 0$, so most measurements find it near 0`, t`$\langle x\rangle = 0$, yet almost no measurement finds it near 0`, t`$\langle x\rangle$ is undefined because there are two humps`, t`$\langle x\rangle = a$ or $-a$, whichever hump it is really in`],
        answer: 1,
        why: t`The expectation value is a weighted average, and by symmetry that is 0. Individual results land where $|\Psi|^2$ is large, near $\pm a$. Average and typical are different things.`,
      },
      {
        q: t`$\psi_1$ and $\psi_2$ are two different normalized, orthogonal states that overlap in space. Starting from $\Psi = (\psi_1+\psi_2)/\sqrt2$, which change can alter the results of measurements?`,
        choices: [t`Multiplying $\Psi$ by $-1$`, t`Multiplying $\Psi$ by $i$`, t`Multiplying $\Psi$ by $e^{0.3i}$`, t`Replacing $\Psi$ by $(\psi_1-\psi_2)/\sqrt2$`],
        answer: 3,
        why: t`The first three multiply the whole state by a number of size 1, which drops out of every probability. The last changes the relative phase, so the cross term $2\,\mathrm{Re}(\psi_1^*\psi_2)$ in $|\Psi|^2$ changes sign.`,
      },
      {
        q: t`A wave function has constant magnitude $A$ over a region 4 nm wide and is zero elsewhere. What is $A$?`,
        choices: [t`$0.5\ \mathrm{nm}^{-1/2}$`, t`$0.25\ \mathrm{nm}^{-1/2}$`, t`$2\ \mathrm{nm}^{-1/2}$`, t`$0.25\ \mathrm{nm}^{-1}$`],
        answer: 0,
        why: t`Normalization requires $A^2\times 4\ \mathrm{nm} = 1$, so $A^2 = 0.25\ \mathrm{nm}^{-1}$ and $A = 0.5\ \mathrm{nm}^{-1/2}$. The value $0.25\ \mathrm{nm}^{-1}$ is the probability density, not the amplitude.`,
      },
    ],
    leadsTo: t`Next you solve for $\Psi$ in actual potentials (wells, barriers, springs), where fixed energies appear on their own. The rules stated here are then rebuilt in the more general language of Hilbert space.`,
  },

  'stationary-states': {
    hook: t`A flash memory cell stores its bit by pushing electrons through an insulating layer that, classically, they have no way to cross.`,
    summary: t`When the potential does not change in time, the Schrödinger equation has special solutions whose probability density never moves, each with one definite energy. Confining the particle allows only certain energies, for the same reason a guitar string allows only certain notes. Where the particle's energy is below the potential the wave does not stop dead; it decays, and if the barrier is thin some of it comes out the other side. Any other motion is a sum of these stationary states, each turning its phase at its own rate.`,
    concepts: [
      { title: 'Stationary states', body: t`A state of definite energy has the form $\psi(x)e^{-iEt/\hbar}$. Its phase rotates, but $|\Psi|^2$ and every expectation value stay fixed. This is why an atom in its ground state does not radiate.` },
      { title: 'The infinite well', body: t`Whole numbers of half-wavelengths must fit between the walls, giving energies in the ratio $1:4:9:\dots$. For an electron in a 1 nm well the lowest is 0.38 eV, and it can never be zero.` },
      { title: 'Finite wells leak', body: t`With walls of finite height, $\psi$ extends a little way into the forbidden region as a decaying exponential. A finite well holds only a limited number of bound states, though in one dimension a well with equal walls always holds at least one.` },
      { title: 'Tunnelling', body: t`Through a barrier 1 eV above the electron's energy, the amplitude falls by a factor $e$ every 0.2 nm. That steepness lets a scanning tunnelling microscope resolve single atoms.` },
      { title: 'Superpositions move', body: t`Add two stationary states and the density sloshes back and forth at frequency $(E_2-E_1)/h$. All quantum motion in a fixed potential is beating of this kind.` },
      { title: 'Bound or free', body: t`States trapped by the potential have discrete energies. States with enough energy to escape form a continuum and are built into travelling wave packets.` },
    ],
    equations: [
      { tex: t`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V\psi = E\psi`, label: 'The time-independent equation: which shapes have a definite energy', vars: t`$\psi$: spatial wave function (m$^{-1/2}$); $E$: energy (J); $V$: potential energy (J); $m$: mass (kg)` },
      { tex: t`E_n = \frac{n^2\pi^2\hbar^2}{2mL^2}, \quad n=1,2,3,\dots`, label: 'Energies in an infinite well: smaller box, larger energies', vars: t`$L$: width of the well (m); $n$: number of half-wavelengths that fit` },
      { tex: t`T \approx 16\,\frac{E}{V_0}\left(1-\frac{E}{V_0}\right)e^{-2\kappa L}, \qquad \kappa=\frac{\sqrt{2m(V_0-E)}}{\hbar}`, label: t`Chance of tunnelling through a rectangular barrier, valid when $\kappa L \gg 1$`, vars: t`$T$: transmission probability; $V_0$: barrier height (J); $L$: barrier width (m); $\kappa$: decay constant (m$^{-1}$)` },
      { tex: t`\Psi(x,t) = \sum_n c_n\,\psi_n(x)\,e^{-iE_nt/\hbar}`, label: 'Any state is a sum of stationary states, each with its own rotating phase', vars: t`$c_n$: complex amplitudes; $|c_n|^2$ is the probability that an energy measurement gives $E_n$` },
    ],
    misconception: t`A tunnelling particle does not wear itself out crossing the barrier. If the potential is the same on both sides, it emerges with the same energy it came in with. What the barrier reduces is the probability of getting through.`,
    quiz: [
      {
        q: t`You double the width of an infinite well. What happens to the ground-state energy of the electron inside?`,
        choices: [t`It halves`, t`It stays the same`, t`It falls to a quarter`, t`It doubles`],
        answer: 2,
        why: t`The wavelength doubles, so the momentum $h/\lambda$ halves and the kinetic energy $p^2/2m$ falls by four. Halving is the answer you get by forgetting that energy goes as momentum squared.`,
      },
      {
        q: t`A thick barrier passes about 1 in $10^4$ of the electrons that hit it. A second barrier is identical but twice as thick. Roughly what fraction gets through that one?`,
        choices: [t`1 in $2\times10^4$`, t`1 in $4\times10^4$`, t`1 in $10^5$`, t`1 in $10^8$`],
        answer: 3,
        why: t`Transmission goes as $e^{-2\kappa L}$, so doubling $L$ squares the exponential factor: about $(10^{-4})^2=10^{-8}$. The prefactor, which is of order 1, shifts this only a little.`,
      },
      {
        q: t`An electron in a fixed potential is in an equal superposition of the two lowest energy states. As time passes, which quantity changes?`,
        choices: [t`The probability of measuring $E_1$`, t`The average position $\langle x\rangle$, in general`, t`The average energy $\langle E\rangle$`, t`The normalization of $\Psi$`],
        answer: 1,
        why: t`The relative phase between the two parts rotates, so the interference term in $|\Psi|^2$ moves and with it $\langle x\rangle$. The probabilities $|c_n|^2$ are constant, so $\langle E\rangle$ is too.`,
      },
    ],
    leadsTo: t`The same method applied to a parabolic well gives the harmonic oscillator, and in three dimensions the hydrogen atom. Tunnelling returns in alpha decay, stellar fusion and Josephson junctions.`,
  },

  'harmonic-oscillator': {
    hook: t`Vibrating molecules, sound in crystals and light itself all follow one energy-level pattern, and this is where it comes from.`,
    summary: t`Near the bottom of almost any smooth valley the potential looks like a parabola, so almost everything that jiggles is a harmonic oscillator to first approximation. Quantum mechanics gives it evenly spaced energies, $\hbar\omega$ apart, with a lowest value of $\tfrac12\hbar\omega$ and not zero. The neat way to solve it uses two operators that step up and down this ladder. In field theory each rung of the ladder will be reinterpreted as one more particle.`,
    concepts: [
      { title: 'Evenly spaced levels', body: t`The gap is $\hbar\omega$ at every rung, where $\omega$ is the classical angular frequency. For the bond in HCl that is about 0.36 eV, some 14 times $k_BT$ at room temperature, so nearly every molecule sits in the lowest state.` },
      { title: 'Zero-point energy', body: t`Sitting still at the bottom would mean exact position and exact momentum together. The best compromise has energy $\tfrac12\hbar\omega$. Helium's zero-point motion is large enough to keep it liquid down to absolute zero at ordinary pressure.` },
      { title: 'Ladder operators', body: t`$\hat a^\dagger$ adds one quantum and $\hat a$ removes one. The ladder must have a bottom rung, so $\hat a|0\rangle=0$, and every level follows from that without solving a differential equation.` },
      { title: 'Wave-function tails', body: t`In the ground state there is about a 16% chance of finding the particle beyond the classical turning points, where its potential energy would exceed its total energy.` },
      { title: 'Coherent states', body: t`A single energy level does not swing at all. The state that looks most like a real pendulum is a particular superposition of many levels: a packet of constant width that oscillates at $\omega$.` },
    ],
    equations: [
      { tex: t`\hat H = \frac{\hat p^2}{2m}+\tfrac12 m\omega^2\hat x^2 = \hbar\omega\left(\hat a^\dagger\hat a+\tfrac12\right)`, label: 'The energy, written as a count of quanta plus a zero-point term', vars: t`$m$: mass (kg); $\omega$: classical angular frequency (rad/s); $\hat a^\dagger,\hat a$: raising and lowering operators` },
      { tex: t`E_n = \left(n+\tfrac12\right)\hbar\omega, \quad n=0,1,2,\dots`, label: 'Equally spaced energy levels that never reach zero', vars: t`$n$: number of quanta; $E_n$: energy (J)` },
      { tex: t`\hat a^\dagger|n\rangle=\sqrt{n+1}\,|n+1\rangle, \qquad \hat a|n\rangle=\sqrt{n}\,|n-1\rangle, \qquad [\hat a,\hat a^\dagger]=1`, label: 'How the ladder operators climb and descend', vars: t`$|n\rangle$: normalized state with $n$ quanta; $[\hat a,\hat a^\dagger]=\hat a\hat a^\dagger-\hat a^\dagger\hat a$` },
      { tex: t`\sigma_x = \sqrt{\frac{\hbar}{2m\omega}}`, label: 'Width of the ground state: heavy, stiff oscillators are the best localized', vars: t`$\sigma_x$: standard deviation of position (m)` },
    ],
    misconception: t`Zero-point energy is not a store you can tap. It is the lowest energy the oscillator is able to have, so there is no lower state for it to fall into. Its effects do show up when the oscillator itself changes, for example when an isotope swap shifts a bond energy.`,
    quiz: [
      {
        q: t`Light can move an ideal, electrically charged harmonic oscillator only one rung at a time. How many different absorption frequencies does a hot sample, with many levels occupied, show?`,
        choices: [t`One`, t`One for each occupied level`, t`Two: one from the ground state and one from the rest`, t`A continuous band`],
        answer: 0,
        why: t`Every rung-to-rung step costs the same $\hbar\omega$, so all the transitions coincide at the classical frequency. Real molecules show slightly different lines because their potential is not exactly parabolic.`,
      },
      {
        q: t`What is $\hat a^\dagger\hat a\,|3\rangle$?`,
        choices: [t`$|3\rangle$`, t`$4\,|3\rangle$`, t`$3\,|3\rangle$`, t`$\sqrt{12}\,|3\rangle$`],
        answer: 2,
        why: t`First $\hat a|3\rangle=\sqrt3\,|2\rangle$, then $\hat a^\dagger|2\rangle=\sqrt3\,|3\rangle$, giving $3|3\rangle$. So $\hat a^\dagger\hat a$ counts quanta. Applying them in the other order gives 4, which is the commutator at work.`,
      },
      {
        q: t`H$_2$ and D$_2$ have practically the same bonding potential, but deuterium is twice as heavy. Which molecule takes more energy to pull apart from its ground state?`,
        choices: [t`H$_2$, because lighter atoms vibrate faster`, t`D$_2$, because its zero-point energy is lower`, t`Neither, because the potential is the same`, t`D$_2$, because heavier atoms are bound by a stiffer spring`],
        answer: 1,
        why: t`$\omega=\sqrt{k/\mu}$ is smaller for D$_2$, so it starts lower in the same well and has further to climb: about 4.56 eV against 4.48 eV. The spring constant comes from the electrons and is unchanged.`,
      },
    ],
    leadsTo: t`Ladder operators are used again for angular momentum, for photons in quantum light, for phonons in crystals, and for every particle in quantum field theory.`,
  },

  formalism: {
    hook: t`Spin, photon polarization and qubits have no wave function in space at all, yet the same quantum rules cover them once those rules are stated in terms of vectors.`,
    summary: t`A quantum state is a vector $|\psi\rangle$ in a complex vector space with an inner product. A measurable quantity is a Hermitian operator on that space; its eigenvalues are the possible results, and the squared component of the state along each eigenvector is the probability of that result. The wave function $\psi(x)$ is just the list of components of $|\psi\rangle$ in the position basis. Choosing another basis, such as momentum or energy, describes the same state in different coordinates.`,
    concepts: [
      { title: 'Kets and bras', body: t`$|\psi\rangle$ is a column vector and $\langle\phi|$ is a row vector with complex-conjugated entries. $\langle\phi|\psi\rangle$ is a complex number that says how much of $\psi$ lies along $\phi$.` },
      { title: 'Observables', body: t`Measured values are real, and Hermitian operators have real eigenvalues and orthogonal eigenvectors. That is why each observable is represented by one. The result of a measurement is always one of the eigenvalues.` },
      { title: 'Choosing a basis', body: t`$\psi(x)=\langle x|\psi\rangle$ and $\phi(p)=\langle p|\psi\rangle$ are two descriptions of one vector, related by a Fourier transform. It is like giving the same arrow in axes that have been rotated.` },
      { title: 'Commutators', body: t`If $\hat A\hat B=\hat B\hat A$, the two quantities share a complete set of eigenvectors and can be known together. If not, a sharp value of one generally costs you spread in the other.` },
      { title: 'Uncertainty is about states', body: t`The Robertson bound limits how narrow two distributions can be for the same prepared state. It holds even if each particle has only one quantity measured, so it is not a statement about clumsy instruments.` },
    ],
    equations: [
      { tex: t`\hat A|a\rangle = a|a\rangle, \qquad P(a)=|\langle a|\psi\rangle|^2`, label: 'Possible results are eigenvalues; probabilities are squared components', vars: t`$\hat A$: Hermitian operator; $a$: eigenvalue, assumed non-degenerate; $|a\rangle$: its normalized eigenvector; $|\psi\rangle$: normalized state` },
      { tex: t`\langle A\rangle = \langle\psi|\hat A|\psi\rangle = \sum_a a\,P(a)`, label: 'The average result over many identical preparations', vars: t`$\langle A\rangle$ has the units of the observable $A$` },
      { tex: t`[\hat x,\hat p] = \hat x\hat p-\hat p\hat x = i\hbar`, label: 'The commutator from which position-momentum uncertainty follows', vars: t`$\hat x$: position operator (m); $\hat p$: momentum operator (kg m/s)` },
      { tex: t`\sigma_A\,\sigma_B \ge \tfrac12\left|\langle[\hat A,\hat B]\rangle\right|`, label: 'Generalized uncertainty: spread is forced by non-commuting observables', vars: t`$\sigma_A,\sigma_B$: standard deviations in the state considered` },
    ],
    misconception: t`Measuring $A$ is not the same as acting on the state with $\hat A$. The vector $\hat A|\psi\rangle$ is a mathematical step used to compute averages. After an ideal measurement with result $a$, the state is the eigenvector $|a\rangle$, not $\hat A|\psi\rangle$.`,
    quiz: [
      {
        q: t`A state is $|\psi\rangle = 0.6\,|a_1\rangle + 0.8i\,|a_2\rangle$, where the $|a_j\rangle$ are orthonormal eigenvectors of $\hat A$. What is the probability of the result $a_2$?`,
        choices: [t`$-0.64$`, t`$0.36$`, t`$0.8$`, t`$0.64$`],
        answer: 3,
        why: t`Take the squared magnitude: $|0.8i|^2 = (0.8i)(-0.8i)=0.64$. Squaring without the complex conjugate gives $-0.64$, which cannot be a probability.`,
      },
      {
        q: t`$\hat A$ has eigenvalues $+1$ and $-1$, and a system is in an equal superposition of the two eigenvectors. You measure $A$ once. What might you read?`,
        choices: [t`$0$, because that is the expectation value`, t`$+1$ or $-1$, each with probability one half`, t`Any value between $-1$ and $+1$`, t`$0$ half the time and $\pm1$ the rest`],
        answer: 1,
        why: t`Single results are always eigenvalues. The expectation value 0 appears only as the average of many runs, and is itself never observed here.`,
      },
      {
        q: t`$\hat A$ and $\hat B$ commute. Which statement follows?`,
        choices: [t`There is a basis of states in which both have definite values`, t`They have the same eigenvalues`, t`Every state has definite values of both`, t`Measuring $A$ always leaves the state unchanged`],
        answer: 0,
        why: t`Commuting Hermitian operators can be diagonalized together, so a shared eigenbasis exists. A general state is a superposition of those basis states and need not have a definite value of either.`,
      },
    ],
    leadsTo: t`Dirac notation is the working language from here on: angular momentum, perturbation theory, entanglement and the whole of quantum information are written in it.`,
  },

  'hydrogen-atom': {
    hook: t`Hydrogen is the one atom we can solve exactly, and its orbitals supply the shapes that explain the periodic table.`,
    summary: t`Put an electron in the $1/r$ attraction of a proton and solve the Schrödinger equation in spherical coordinates. The solutions split into a radial part and a spherical harmonic, labelled by three whole numbers: $n$ for energy, $\ell$ for the size of the orbital angular momentum, $m$ for its component along an axis. The energies come out as $-13.6\ \mathrm{eV}/n^2$, the same as Bohr's, but the orbits are gone. In their place are standing-wave patterns called orbitals.`,
    concepts: [
      { title: 'Three quantum numbers', body: t`$n=1,2,3,\dots$; $\ell=0,\dots,n-1$; $m=-\ell,\dots,\ell$. Each comes from requiring the wave to be single-valued and to stay finite, as whole numbers of loops do on a drum.` },
      { title: 'Energy depends only on n', body: t`States with the same $n$ and different $\ell$ share an energy. This degeneracy is special to a pure $1/r$ potential. Counting spin there are $2n^2$ states per level.` },
      { title: 'Size of the atom', body: t`Shrinking the electron's cloud lowers its potential energy and raises its kinetic energy. The balance sets the Bohr radius, 0.0529 nm, which is the scale of all chemistry.` },
      { title: 'Radial probability', body: t`$|\psi_{1s}|^2$ is largest at the nucleus, but a thin shell there has almost no volume. Multiply by $4\pi r^2$ and the most likely distance is exactly one Bohr radius.` },
      { title: 'Nodes', body: t`An orbital has $n-1$ nodes in all: $\ell$ angular ones, such as the plane through a p orbital, and $n-\ell-1$ spherical ones. More nodes mean more curvature and more kinetic energy.` },
      { title: 'What is left out', body: t`Spin, relativity and the size of the proton shift the levels slightly, by about one part in $10^4$ or less. Perturbation theory handles those corrections.` },
    ],
    equations: [
      { tex: t`E_n = -\frac{m_e}{2\hbar^2}\left(\frac{e^2}{4\pi\epsilon_0}\right)^2\frac{1}{n^2} = -\frac{13.6\ \mathrm{eV}}{n^2}`, label: 'Bound energies of hydrogen', vars: t`$m_e$: electron mass (kg), strictly the reduced mass; $e$: elementary charge (C); $\epsilon_0$: vacuum permittivity (F/m); $n$: principal quantum number` },
      { tex: t`a_0 = \frac{4\pi\epsilon_0\hbar^2}{m_ee^2} = 0.0529\ \mathrm{nm}`, label: 'The Bohr radius, the natural size of an atom', vars: t`$a_0$: Bohr radius (m)` },
      { tex: t`\psi_{100}(r) = \frac{1}{\sqrt{\pi a_0^3}}\,e^{-r/a_0}`, label: 'The ground state: a sphere that fades exponentially', vars: t`$r$: distance from the nucleus (m); $\psi_{100}$ in m$^{-3/2}$` },
      { tex: t`L^2 = \ell(\ell+1)\hbar^2, \qquad L_z = m\hbar`, label: 'Allowed values of orbital angular momentum', vars: t`$L$: magnitude of angular momentum (J s); $L_z$: component along a chosen axis; $\ell, m$: quantum numbers` },
    ],
    misconception: t`Electrons do not circle the nucleus like planets. In the ground state the orbital angular momentum is exactly zero, so nothing is going round at all. What prevents collapse is the kinetic energy cost of squeezing the wave function, not centrifugal force.`,
    quiz: [
      {
        q: t`For hydrogen in its ground state, where is $|\psi|^2$ largest, and what is the most probable distance of the electron from the nucleus?`,
        choices: [t`Largest at $r=a_0$; most probable distance $a_0$`, t`Largest at $r=0$; most probable distance 0`, t`Largest at $r=0$; most probable distance $a_0$`, t`The same everywhere inside $a_0$; most probable distance $a_0/2$`],
        answer: 2,
        why: t`$|\psi|^2$ is probability per unit volume and peaks at the centre. The chance of being at distance $r$ includes the shell volume, $4\pi r^2|\psi|^2$, which vanishes at $r=0$ and peaks at $a_0$.`,
      },
      {
        q: t`He$^+$ is a one-electron ion with $Z=2$, so its energies are $-13.6\,Z^2/n^2$ eV. Ignoring tiny mass corrections, which He$^+$ transition emits the same photon as the $2\to1$ transition of hydrogen?`,
        choices: [t`$4\to2$`, t`$2\to1$`, t`$3\to2$`, t`$4\to1$`],
        answer: 0,
        why: t`With $Z=2$, $Z^2/n^2$ equals 1 for $n=2$ and $1/4$ for $n=4$, the same values as $n=1$ and $n=2$ in hydrogen. The He$^+$ line $2\to1$ has four times the energy.`,
      },
      {
        q: t`In hydrogen the 3s and 3d levels have (very nearly) the same energy. In sodium the 3s level lies far below 3d. Why?`,
        choices: [t`Sodium's nucleus is heavier, so its electrons move more slowly`, t`The 3d orbital of sodium is already full`, t`Electron spin removes the degeneracy in sodium but not in hydrogen`, t`The inner electrons screen the nucleus, and a 3s electron penetrates that screen more than a 3d one`],
        answer: 3,
        why: t`The equality needs an exact $1/r$ potential. In sodium the pull is closer to $+11$ near the nucleus and $+1$ far out, so an s electron, which spends time close in, is bound more tightly.`,
      },
    ],
    leadsTo: t`Spin completes the list of quantum numbers, identical particles explain how atoms fill up, and perturbation theory adds the fine structure seen in real spectra.`,
  },

  spin: {
    hook: t`Hospital MRI works because every hydrogen nucleus in your body carries an angular momentum that never runs down.`,
    summary: t`Angular momentum in quantum mechanics comes in fixed steps, and you can know its total size together with one component, but not two components at once. Besides the orbital kind, particles have an intrinsic angular momentum called spin. An electron has spin $\tfrac12$, so along any axis you care to measure you get $+\hbar/2$ or $-\hbar/2$ and nothing else. It is the simplest quantum system that exists, and also the template for a qubit.`,
    concepts: [
      { title: 'Two answers on any axis', body: t`A Stern-Gerlach magnet splits a beam of silver atoms into two spots, not a smear. Turn the magnet to any other angle and there are still exactly two.` },
      { title: 'Components do not commute', body: t`$[\hat S_x,\hat S_y]=i\hbar\hat S_z$. A state with definite $S_z$ has no definite $S_x$: a measurement along $x$ gives either answer with probability one half, and then the old $S_z$ value is lost.` },
      { title: 'Spinors', body: t`A spin-$\tfrac12$ state is two complex numbers, the amplitudes for up and down. Rotating it by 360° multiplies it by $-1$; it takes 720° to restore it. Neutron interferometers have measured that sign.` },
      { title: 'Spins in a magnetic field', body: t`A spin carries a magnetic moment, so its direction precesses about a field. Electrons do this at 28 GHz per tesla and protons at 42.6 MHz per tesla, which is the frequency an MRI scanner listens to.` },
      { title: 'Adding angular momenta', body: t`Combine $j_1$ and $j_2$ and the total runs from $|j_1-j_2|$ to $j_1+j_2$ in steps of 1. Two spin-$\tfrac12$ particles make a triplet (total 1, three states) and a singlet (total 0, one state).` },
    ],
    equations: [
      { tex: t`\hat S^2|s,m\rangle = s(s+1)\hbar^2|s,m\rangle, \qquad \hat S_z|s,m\rangle = m\hbar|s,m\rangle`, label: 'Total spin and one component can be known together', vars: t`$s$: spin quantum number (0, 1/2, 1, ...); $m=-s,\dots,s$; $\hbar$ in J s` },
      { tex: t`[\hat J_x,\hat J_y] = i\hbar\hat J_z \quad\text{(and cyclic)}`, label: 'The rule that defines any angular momentum, orbital or spin', vars: t`$\hat J_i$: components of angular momentum (J s)` },
      { tex: t`P(+) = \cos^2\frac{\theta}{2}`, label: t`Chance of "up" along an axis tilted by $\theta$ from the axis a spin-$\tfrac12$ was prepared along`, vars: t`$\theta$: angle between the preparation and measurement axes in ordinary space` },
      { tex: t`\omega_L = |\gamma|B`, label: 'Larmor precession rate of a spin in a magnetic field', vars: t`$\omega_L$: angular frequency (rad/s); $\gamma$: gyromagnetic ratio (rad s$^{-1}$ T$^{-1}$); $B$: field (T)` },
    ],
    misconception: t`Spin is not the electron turning on its axis like a small ball. If its charge and mass filled a sphere of the classical electron radius, the equator would have to move at over 100 times the speed of light to give $\hbar/2$, and experiments show any actual size is far smaller still.`,
    quiz: [
      {
        q: t`Spin-$\tfrac12$ atoms are prepared "up" along $z$, then sent through an analyser along $x$. Those that come out "up along $x$" enter a second analyser along $z$. What does it show?`,
        choices: [t`All up, since they were prepared that way`, t`Half up and half down`, t`All down`, t`One single spot midway between up and down`],
        answer: 1,
        why: t`Selecting a definite $S_x$ leaves the spin in an equal superposition of $z$-up and $z$-down. The original $z$ value has been erased, not merely hidden.`,
      },
      {
        q: t`A spin-$\tfrac12$ particle is prepared up along $z$ and measured along an axis tilted by 60°. What is the probability of "up"?`,
        choices: [t`0.25`, t`0.50`, t`0.87`, t`0.75`],
        answer: 3,
        why: t`$\cos^2(60°/2)=\cos^2 30°=0.75$. Using the full angle, $\cos^260°=0.25$, is Malus's law for photon polarization; for spin-$\tfrac12$ the angle is halved, because opposite directions are the orthogonal states.`,
      },
      {
        q: t`A hydrogen electron has $\ell=1$ and spin $\tfrac12$. What total angular momenta $j$ are possible, and how many states are there altogether?`,
        choices: [t`$j=\tfrac32$ and $\tfrac12$; 6 states`, t`$j=\tfrac32$ only; 4 states`, t`$j=\tfrac32$, $1$ and $\tfrac12$; 9 states`, t`$j=1$ and $\tfrac12$; 5 states`],
        answer: 0,
        why: t`$j$ runs from $1-\tfrac12$ to $1+\tfrac12$ in steps of 1. The counts $4+2=6$ match $3\times2$ from the separate $m$ values, a check worth making every time.`,
      },
    ],
    leadsTo: t`Spin decides whether particles are fermions or bosons, gives atoms their fine structure, and becomes the qubit of quantum information. The Dirac equation later shows how it fits together with relativity.`,
  },

  'identical-particles': {
    hook: t`You cannot push your hand through a table, and white dwarf stars do not collapse, because of one minus sign in the wave function of identical particles.`,
    summary: t`Two electrons are not merely similar; nothing in nature tells them apart, so swapping them cannot change any probability. In three dimensions that leaves two options: the joint wave function stays the same under a swap (bosons) or changes sign (fermions). For fermions the sign means two of them can never occupy the same state, which is the Pauli exclusion principle. Atomic shells, the stiffness of matter, lasers and superfluids all trace back to which option a particle takes.`,
    concepts: [
      { title: 'Exchange symmetry', body: t`Labelling the particles 1 and 2 is our bookkeeping, not physics. So the state must be a combination in which the labels are thoroughly mixed: $\psi_a(1)\psi_b(2)\pm\psi_b(1)\psi_a(2)$.` },
      { title: 'Pauli exclusion', body: t`Set $a=b$ in the minus combination and it vanishes. Two fermions in the same state is not a costly arrangement; it is no state at all.` },
      { title: 'Spin and statistics', body: t`Half-integer spin particles (electrons, protons, neutrons) are fermions, and integer spin ones (photons, helium-4 atoms) are bosons. Proving the link takes relativistic field theory.` },
      { title: 'Exchange effect', body: t`Even with no force between them, two bosons are found closer together, and two fermions in the same spin state further apart, than two distinguishable particles would be.` },
      { title: 'Space and spin trade off', body: t`Only the total electron state must be antisymmetric. A spin singlet is antisymmetric, so it pairs with a symmetric spatial state, and the two electrons can share an orbital. A triplet needs an antisymmetric spatial state.` },
    ],
    equations: [
      { tex: t`\psi_\pm(\mathbf r_1,\mathbf r_2) = \frac{1}{\sqrt2}\left[\psi_a(\mathbf r_1)\psi_b(\mathbf r_2)\pm\psi_b(\mathbf r_1)\psi_a(\mathbf r_2)\right]`, label: 'Two identical particles in two different states: plus for bosons, minus for fermions', vars: t`$\psi_a,\psi_b$: orthonormal one-particle states; spin is either included in the label or treated separately` },
      { tex: t`\hat P_{12}\,\Psi(1,2) = \Psi(2,1) = \pm\Psi(1,2)`, label: 'Swapping identical particles gives back the same state, up to a sign', vars: t`$\hat P_{12}$: exchange operator; 1 and 2 stand for all coordinates, including spin` },
      { tex: t`\langle(x_1-x_2)^2\rangle_\pm = \langle(x_1-x_2)^2\rangle_{\rm dist} \mp 2\,|\langle a|\hat x|b\rangle|^2`, label: 'Bosons bunch together and fermions keep apart, compared with distinguishable particles', vars: t`$x_1,x_2$: positions (m); upper sign for a symmetric spatial state; the last term matters only where $\psi_a$ and $\psi_b$ overlap` },
    ],
    misconception: t`Exclusion is not a force, and it is not the electrical repulsion between electrons. It would hold just the same for electrons with no charge. It is a restriction on which joint states exist, and the resistance to squeezing comes from pushing fermions into states of higher kinetic energy.`,
    quiz: [
      {
        q: t`Three non-interacting electrons share an infinite well whose levels are $E_1$, $4E_1$, $9E_1$. What is the lowest total energy?`,
        choices: [t`$3E_1$`, t`$14E_1$`, t`$6E_1$`, t`$9E_1$`],
        answer: 2,
        why: t`Two electrons fit in the lowest level with opposite spins, and the third must go up one: $E_1+E_1+4E_1$. $14E_1$ would be right if spin did not exist, and $3E_1$ if electrons were bosons.`,
      },
      {
        q: t`Helium-4 turns superfluid at 2.17 K. Helium-3, chemically identical, has to be cooled about a thousand times further. What is the main reason?`,
        choices: [t`Helium-4 atoms are heavier, so they move less`, t`Helium-4 atoms are bosons and can share one state; helium-3 atoms are fermions and must first pair up`, t`Helium-3 is radioactive and keeps warming itself`, t`Helium-3 atoms repel each other electrically and helium-4 atoms do not`],
        answer: 1,
        why: t`Count the constituents: helium-4 has 2 protons, 2 neutrons and 2 electrons (even, a boson). Helium-3 has one neutron fewer (odd, a fermion). Its atoms can only condense after forming fragile pairs. Helium-3 is in fact stable.`,
      },
      {
        q: t`Two electrons are in a spin triplet state. What is the probability density for finding both at the same point in space?`,
        choices: [t`Exactly zero, whatever forces act between them`, t`Small but not zero, because they repel`, t`Twice the value for distinguishable particles`, t`It depends on the energy of the state`],
        answer: 0,
        why: t`The triplet is symmetric in spin, so the spatial part is antisymmetric: $\psi(\mathbf r,\mathbf r)=-\psi(\mathbf r,\mathbf r)=0$. This follows from symmetry alone, before any repulsion is considered.`,
      },
    ],
    leadsTo: t`Exchange explains covalent bonds and magnetism in solids, fills the energy bands of metals, and holds up white dwarfs. Joint states of two particles also open the way to entanglement.`,
  },

  symmetries: {
    hook: t`Energy, momentum and angular momentum are conserved because the laws do not care when, where or which way round you do the experiment.`,
    summary: t`A symmetry is a change you can make to a system that leaves its Hamiltonian the same. In quantum mechanics each such change is a unitary operator, and a continuous one is generated by an observable: momentum generates shifts in space, angular momentum generates rotations, the Hamiltonian generates shifts in time. If the generator commutes with the Hamiltonian, its expectation value never changes. Symmetry therefore tells you what is conserved, which levels share an energy and which transitions cannot happen, often before you solve anything.`,
    concepts: [
      { title: 'Generators', body: t`Moving a state by $a$ is done by $e^{-i\hat pa/\hbar}$. For a tiny shift this is $1-i\hat pa/\hbar$, so momentum is, quite literally, the operator that moves things.` },
      { title: 'Conservation', body: t`If $[\hat H,\hat Q]=0$ then $\langle Q\rangle$ is constant, and so is the probability of each value of $Q$. A single commutator replaces a page of equations of motion.` },
      { title: 'Parity', body: t`Reflect every coordinate through the origin. In a symmetric potential the energy states can be chosen even or odd, and integrals of an odd function vanish, which kills many transitions at a stroke.` },
      { title: 'Degeneracy', body: t`If a rotation turns one state into a different one without changing the Hamiltonian, the two must have equal energy. That is why the $2\ell+1$ values of $m$ are degenerate in any central potential.` },
      { title: 'Discrete translations', body: t`A crystal looks the same only after whole lattice steps. Ordinary momentum is then not conserved, but a weaker version, crystal momentum, is.` },
      { title: 'Time reversal', body: t`Running a film backwards is represented by an antiunitary operator. For an odd number of electrons with no magnetic field it guarantees that every level is at least doubly degenerate (Kramers).` },
    ],
    equations: [
      { tex: t`\hat T(a) = e^{-i\hat p a/\hbar}, \qquad \hat T(a)\,\psi(x) = \psi(x-a)`, label: 'Momentum generates translations', vars: t`$a$: distance moved (m); $\hat p$: momentum operator (kg m/s)` },
      { tex: t`\frac{d\langle Q\rangle}{dt} = \frac{i}{\hbar}\langle[\hat H,\hat Q]\rangle + \left\langle\frac{\partial\hat Q}{\partial t}\right\rangle`, label: 'What commutes with the Hamiltonian is conserved', vars: t`$\hat H$: Hamiltonian (J); $\hat Q$: any observable; the last term is zero unless $\hat Q$ depends on time explicitly` },
      { tex: t`\hat\Pi\,\psi(\mathbf r) = \psi(-\mathbf r), \qquad \hat\Pi\,\psi_{n\ell m} = (-1)^\ell\,\psi_{n\ell m}`, label: 'Parity, and its value for states of definite orbital angular momentum', vars: t`$\hat\Pi$: parity operator, eigenvalues $\pm1$; $\ell$: orbital quantum number` },
    ],
    misconception: t`A symmetric Hamiltonian does not force each state to be symmetric. Hydrogen's potential is a perfect sphere, but a p orbital points along an axis. The symmetry shows up in the full set: rotate one p orbital and you get another of the same energy.`,
    quiz: [
      {
        q: t`A hydrogen atom sits in a uniform electric field along $z$. Ignoring spin, which quantity of the electron is still conserved?`,
        choices: [t`$p_z$`, t`$L_x$`, t`$L^2$`, t`$L_z$`],
        answer: 3,
        why: t`Only rotations about the field direction still leave the Hamiltonian unchanged, and they are generated by $L_z$. Tilting the atom about $x$ changes its energy in the field, so $L_x$ and $L^2$ are lost.`,
      },
      {
        q: t`Using parity alone (s states are even, p states are odd, and $z$ is odd), which matrix element can be non-zero?`,
        choices: [t`$\langle 1s|z|1s\rangle$`, t`$\langle 1s|z|2p_z\rangle$`, t`$\langle 1s|z|2s\rangle$`, t`$\langle 2p_z|z|2p_z\rangle$`],
        answer: 1,
        why: t`The integrand must be even overall. Even times odd times odd is even, so $1s$ to $2p_z$ survives. The other three have an odd integrand, whose positive and negative halves cancel.`,
      },
      {
        q: t`An electron moves through a perfect crystal whose potential repeats with period $a$. What can you say about its momentum?`,
        choices: [t`It is conserved exactly, because the crystal is perfect`, t`Nothing about it is conserved, because there is a potential`, t`It is conserved only up to multiples of $h/a$`, t`It must be zero on average`],
        answer: 2,
        why: t`The symmetry is a shift by whole periods, not by any distance, so the lattice can absorb momentum only in lumps of $h/a$. What survives is crystal momentum, the label on energy bands.`,
      },
    ],
    leadsTo: t`Selection rules for light, Bloch's theorem for crystals, the conservation laws of particle physics and Noether's theorem for fields are all this idea in new settings.`,
  },

  'perturbation-theory': {
    hook: t`The 21 cm radio line that maps hydrogen across the galaxy comes from a shift of six millionths of an electronvolt, calculated as a small correction to the textbook atom.`,
    summary: t`Very few quantum problems can be solved exactly, but many are close to one that can. Split the Hamiltonian into a solved part plus a small extra, and expand the energies and states in powers of the extra. The first correction to an energy is simply the average of the extra term in the old state. If several old states share an energy you must first find the right combinations of them, because the smallest disturbance will choose for you.`,
    concepts: [
      { title: 'First order', body: t`Freeze the old wave function and average the perturbation over it. This works because changes in the wave function itself affect the energy only at second order.` },
      { title: 'Second order', body: t`The perturbation mixes in other states, each weighted by its coupling and divided by its energy gap. Nearby states matter most, and mixing pushes the two levels apart.` },
      { title: 'Degenerate levels', body: t`With equal energies the gap in the denominator is zero and the simple formula fails. Diagonalize the perturbation within the degenerate set first; its eigenvalues are the first-order shifts.` },
      { title: 'Fine structure', body: t`Relativistic kinetic energy and spin-orbit coupling split hydrogen's levels by about $\alpha^2\approx 5\times10^{-5}$ of their energy. The two $2p$ levels end up $4.5\times10^{-5}$ eV apart.` },
      { title: 'Zeeman and Stark effects', body: t`A magnetic field splits levels according to $m_j$, which is how astronomers read the field in a sunspot. An electric field shifts most atomic levels only in proportion to its square.` },
      { title: 'Hyperfine structure', body: t`The proton's own magnetism makes parallel spins cost $5.9\times10^{-6}$ eV more than antiparallel ones in the ground state. The flip gives a photon of 1420 MHz, or 21 cm.` },
    ],
    equations: [
      { tex: t`E_n^{(1)} = \langle n^{(0)}|\hat H'|n^{(0)}\rangle`, label: 'First-order shift: average the perturbation in the unperturbed state (non-degenerate)', vars: t`$\hat H'$: perturbation (J); $|n^{(0)}\rangle$: normalized unperturbed state` },
      { tex: t`E_n^{(2)} = \sum_{k\ne n}\frac{|\langle k^{(0)}|\hat H'|n^{(0)}\rangle|^2}{E_n^{(0)}-E_k^{(0)}}`, label: 'Second-order shift: levels that mix repel each other', vars: t`$E^{(0)}$: unperturbed energies (J); needs couplings that are small compared with the gaps` },
      { tex: t`\alpha = \frac{e^2}{4\pi\epsilon_0\hbar c} \approx \frac{1}{137}`, label: 'The fine-structure constant, which sets the size of the corrections', vars: t`Dimensionless; $e$: elementary charge (C); $\epsilon_0$: vacuum permittivity (F/m); $c$: speed of light (m/s)` },
    ],
    misconception: t`A tiny perturbation does not always make a tiny change. The energies move only slightly, but if two states were degenerate, any coupling between them, however weak, selects particular combinations. The states themselves can then change completely.`,
    quiz: [
      {
        q: t`The floor of the left half of an infinite well is raised by a small constant $V_0$. To first order, how do the energy levels move?`,
        choices: [t`All rise by $V_0/2$`, t`All rise by $V_0$`, t`Odd $n$ rise by $V_0$, even $n$ do not move`, t`The ground state rises by $V_0/2$ and higher states by less`],
        answer: 0,
        why: t`Every $|\psi_n|^2$ is symmetric about the middle of the well, so each state has exactly half its probability on the raised side. The average of the perturbation is $V_0/2$ for all $n$.`,
      },
      {
        q: t`A perturbation has zero average in every unperturbed state but does couple the ground state to excited ones. What does it do to the ground-state energy, to second order?`,
        choices: [t`Nothing, since its average is zero`, t`Raises it`, t`Raises or lowers it, depending on the sign of the coupling`, t`Lowers it`],
        answer: 3,
        why: t`Each term is a squared coupling divided by $E_0-E_k$, and that denominator is negative for the ground state. The sign of the coupling disappears on squaring.`,
      },
      {
        q: t`A weak electric field $\mathcal E$ shifts hydrogen's ground state in proportion to $\mathcal E^2$, but splits the $n=2$ level in proportion to $\mathcal E$. Why the difference?`,
        choices: [t`The $n=2$ electron is further out, so it feels a stronger field`, t`At $n=2$, states of opposite parity ($2s$ and $2p$) have essentially equal energy and mix fully`, t`The ground state has no charge distribution for the field to act on`, t`The $n=2$ states have spin and the ground state does not`],
        answer: 1,
        why: t`Degenerate $2s$ and $2p$ combine into lopsided states that carry a dipole moment with no cost in energy, giving a linear shift. The ground state is even and isolated, so the field must first induce a dipole. Both levels have spin.`,
      },
    ],
    leadsTo: t`The variational and WKB methods cover problems with no small parameter, and the time-dependent version explains how atoms absorb and emit light. Feynman diagrams are this same expansion for fields.`,
  },

  'variational-wkb': {
    hook: t`Quantum chemistry programs rest on a simple guarantee: guess any wave function you like, and its energy can never come out below the true ground state.`,
    summary: t`Two approximation methods work where perturbation theory does not. The variational principle turns finding the ground state into a minimization: write a trial wave function with adjustable parameters and lower its energy as far as you can. The WKB method treats a potential that changes slowly over one wavelength, so the particle behaves almost like a free wave with a varying local momentum. It gives quick estimates of energy levels and, above all, of tunnelling rates.`,
    concepts: [
      { title: 'An upper bound', body: t`Any trial state is a mixture of true energy states. Its average energy is a weighted average of their energies, and an average cannot be less than the smallest member.` },
      { title: 'Helium by guesswork', body: t`Let each electron see an adjustable nuclear charge. The minimum comes at $27/16$, not 2, because each electron partly hides the nucleus from the other. The energy is $-77.5$ eV against a measured $-79.0$ eV.` },
      { title: 'Why it works so well', body: t`An error of size $\epsilon$ in the wave function makes an energy error of order $\epsilon^2$. A crude guess can therefore give a surprisingly good energy.` },
      { title: 'Local wavelength', body: t`In a slowly varying potential the wave has $\lambda(x)=h/p(x)$, with $p(x)$ the classical momentum. Its amplitude grows as $1/\sqrt{p}$: the particle is likelier to be found where it moves slowly.` },
      { title: 'Tunnelling estimates', body: t`Where $E<V$ the momentum is imaginary and the wave decays. Adding up the decay across the barrier gives $e^{-2\gamma}$. A modest change in $\gamma$ changes a lifetime by powers of ten.` },
      { title: 'Turning points', body: t`WKB breaks down where $p\to0$, since the wavelength blows up. Matching across those points with Airy functions gives the extra $\tfrac12$ in the quantization rule.` },
    ],
    equations: [
      { tex: t`E_0 \le \frac{\langle\psi|\hat H|\psi\rangle}{\langle\psi|\psi\rangle}`, label: 'The variational principle: every trial energy is at or above the ground state', vars: t`$E_0$: true ground-state energy (J); $\psi$: any trial state; $\hat H$: Hamiltonian (J)` },
      { tex: t`\psi(x) \approx \frac{C}{\sqrt{p(x)}}\,e^{\pm\frac{i}{\hbar}\int p\,dx}, \qquad p(x)=\sqrt{2m[E-V(x)]}`, label: 'The WKB wave: classical momentum sets the local wavelength and height', vars: t`$C$: constant; $p$: local momentum (kg m/s); valid when $V$ changes little over one wavelength` },
      { tex: t`\int_{x_1}^{x_2}p(x)\,dx = \left(n-\tfrac12\right)\pi\hbar, \quad n=1,2,3,\dots`, label: 'WKB energy levels for a smooth well', vars: t`$x_1,x_2$: classical turning points (m), both at sloping sides, not hard walls` },
      { tex: t`T \approx e^{-2\gamma}, \qquad \gamma=\frac1\hbar\int_{x_1}^{x_2}\sqrt{2m[V(x)-E]}\,dx`, label: 'Tunnelling through a barrier of any smooth shape', vars: t`$T$: transmission probability; $x_1,x_2$: edges of the forbidden region (m); valid for $\gamma\gg1$` },
    ],
    misconception: t`A trial function with an excellent energy is not automatically an excellent wave function. Because energy errors are second order, the energy can be accurate to 1% while the wave function is off by 10%, and other quantities computed from it may be poor.`,
    quiz: [
      {
        q: t`A model Hamiltonian has an exact ground-state energy of $-79.0$ eV. A student evaluates a trial function in the same model and reports $-81.2$ eV. What follows?`,
        choices: [t`The trial function is better than the exact one`, t`The trial function has captured extra binding energy`, t`There is a mistake in the calculation`, t`The trial function describes an excited state`],
        answer: 2,
        why: t`No normalizable state can have an average energy below the exact ground state of the same Hamiltonian. A lower number means an arithmetic slip, a numerical error, or a different Hamiltonian by accident.`,
      },
      {
        q: t`A trial state is the true ground state with a 10% amplitude ($\epsilon=0.1$) of one excited state mixed in, at energy $\Delta$ above. How far off is its energy?`,
        choices: [t`About $0.01\,\Delta$`, t`About $0.1\,\Delta$`, t`About $0.2\,\Delta$`, t`Exactly zero`],
        answer: 0,
        why: t`The excited state enters the average with weight $\epsilon^2/(1+\epsilon^2)\approx0.01$. Cross terms vanish because the two energy states are orthogonal.`,
      },
      {
        q: t`In the WKB picture of a highly excited state in a smooth well, where is the particle most likely to be found?`,
        choices: [t`Evenly throughout the well`, t`Near the turning points, where it moves slowly`, t`At the bottom of the well, where the potential energy is least`, t`Wherever the local wavelength is shortest`],
        answer: 1,
        why: t`$|\psi|^2\propto1/p$, so probability piles up where the momentum is small, just as a swinging pendulum spends most of its time near the ends. At the bottom it is moving fastest and the wavelength is shortest.`,
      },
    ],
    leadsTo: t`The variational idea is the engine of molecular orbitals and electronic-structure codes. WKB tunnelling explains why alpha-decay half-lives span microseconds to billions of years.`,
  },

  'time-dependent': {
    hook: t`Atomic clocks, lasers and the colours of a neon sign all come down to how fast a disturbance moves an atom from one energy level to another.`,
    summary: t`A constant Hamiltonian never causes jumps: energy states just turn their phase. Shake the system with an oscillating field and probability flows between states, strongly when the drive frequency matches $\Delta E/\hbar$ and hardly at all otherwise. Drive two levels hard and the population swings back and forth. Couple one level weakly to a crowd of final states and it drains away at a steady rate, given by Fermi's golden rule.`,
    concepts: [
      { title: 'Resonance', body: t`Near $\omega_0=(E_b-E_a)/\hbar$ each cycle of the drive adds to the last. Off resonance the contributions fall out of step and cancel. The longer you drive, the narrower the response, roughly $1/t$.` },
      { title: 'Rabi oscillations', body: t`On resonance a two-level system is driven fully up, then fully down again, and so on. Stopping after half a cycle, a "pi pulse", is how a qubit is flipped.` },
      { title: 'The golden rule', body: t`A transition into a dense set of final states has a constant rate: squared coupling times the number of states available per unit energy. It governs decays and scattering everywhere.` },
      { title: 'Absorption and emission', body: t`Light tuned to the gap can lift an atom up or, equally strongly, bring it down by stimulated emission. Spontaneous emission also happens in the dark, and grows as the cube of the frequency.` },
      { title: 'Selection rules', body: t`For ordinary dipole light in hydrogen, $\Delta\ell=\pm1$ and $\Delta m=0,\pm1$, because the photon carries angular momentum. A 2s atom has no allowed way down and lives about 0.12 s, against 1.6 ns for 2p.` },
      { title: 'Lifetime and line width', body: t`A state that lasts only $\tau$ has its energy smeared by about $\hbar/\tau$. Long-lived states give the sharp lines that make good clocks.` },
    ],
    equations: [
      { tex: t`P_{a\to b}(t) \approx \frac{|V_{ab}|^2}{\hbar^2}\,\frac{\sin^2[(\omega_0-\omega)t/2]}{(\omega_0-\omega)^2}`, label: t`Transition probability under a weak drive $V\cos\omega t$ near resonance (valid while $P\ll1$)`, vars: t`$V_{ab}$: matrix element of the drive amplitude (J); $\omega_0=(E_b-E_a)/\hbar$ and $\omega$: angular frequencies (rad/s); $t$: time (s)` },
      { tex: t`\Gamma_{i\to f} = \frac{2\pi}{\hbar}\,|\langle f|\hat H'|i\rangle|^2\,\rho(E_f)`, label: `Fermi's golden rule for a constant perturbation: rate equals coupling squared times available states`, vars: t`$\Gamma$: rate (s$^{-1}$); $\hat H'$: perturbation (J); $\rho$: density of final states (J$^{-1}$) at $E_f=E_i$` },
      { tex: t`A = \frac{\omega_0^3\,|\mathbf d|^2}{3\pi\epsilon_0\hbar c^3}, \qquad \tau = \frac1A`, label: 'Spontaneous emission rate of an electric-dipole transition with one decay path', vars: t`$A$: Einstein coefficient (s$^{-1}$); $\mathbf d$: dipole matrix element (C m); $\tau$: lifetime (s); $\epsilon_0$: vacuum permittivity (F/m)` },
    ],
    misconception: t`Excited atoms do not decay simply because high energy is unstable. In the Schrödinger equation for the atom alone, an excited state is as stationary as the ground state. Decay happens because the atom is coupled to the electromagnetic field, which is there even in the dark.`,
    quiz: [
      {
        q: t`A two-level atom starts in its ground state and is driven exactly on resonance by a strong laser. After it reaches the excited state with certainty, the laser stays on. Ignoring decay, what happens next?`,
        choices: [t`It stays excited until it decays`, t`It climbs on to a higher level`, t`It settles at 50% excited`, t`The laser drives it back down to the ground state`],
        answer: 3,
        why: t`The drive couples the two states symmetrically, so probability oscillates between them. A 50% steady mixture is what you get when decay or noise washes the oscillation out, and there is no third level at the right energy here.`,
      },
      {
        q: t`Two transitions have the same dipole matrix element, but one has twice the frequency. How do their spontaneous emission rates compare?`,
        choices: [t`The higher frequency is 2 times faster`, t`They are equal`, t`The higher frequency is 8 times faster`, t`The higher frequency is 8 times slower`],
        answer: 2,
        why: t`$A\propto\omega^3$. This is partly why visible transitions take nanoseconds, while spontaneous emission is negligible at microwave frequencies.`,
      },
      {
        q: t`A hydrogen atom is in the 3d state. Which single-photon electric-dipole decay is allowed?`,
        choices: [t`To 2p`, t`To 2s`, t`To 1s`, t`To both 1s and 2s, but not to 2p`],
        answer: 0,
        why: t`The photon must change $\ell$ by exactly 1, and 3d has $\ell=2$, so the final state needs $\ell=1$. The atom then goes on from 2p to 1s, emitting a second photon.`,
      },
    ],
    leadsTo: t`Lasers, molecular spectroscopy, nuclear beta decay and qubit control are direct applications. Scattering theory uses the golden rule with free particles as the final states.`,
  },

  scattering: {
    hook: t`Almost everything we know about nuclei and particles was learned by throwing one thing at another and counting where the pieces went.`,
    summary: t`Send in a plane wave, let it meet a target, and far away you find the original wave plus a spherical wave spreading outwards. The strength of the outgoing wave in each direction is the scattering amplitude, and its square is the differential cross-section: the effective target area for deflecting a particle that way. For a weak potential the amplitude is just the Fourier transform of the potential. For slow particles only the simplest, spherically symmetric wave matters.`,
    concepts: [
      { title: 'Cross-section', body: t`Number scattered per second equals incoming flux times $\sigma$. It has units of area, often barns ($10^{-28}\ \mathrm{m}^2$, about the face of a uranium nucleus).` },
      { title: 'Scattering amplitude', body: t`$f(\theta)$ is a complex length. Since it is squared to get probabilities, waves scattered from different parts of a target interfere, giving diffraction rings as light does.` },
      { title: 'Born approximation', body: t`If the target barely disturbs the wave, $f$ is the Fourier transform of $V$ evaluated at the momentum transfer. Small-angle scattering sees the overall size; large angles see the fine detail.` },
      { title: 'Partial waves', body: t`For a central force each $\ell$ scatters separately and picks up a phase shift $\delta_\ell$. Slow particles with $kR\ll1$ only feel $\ell=0$, so they scatter equally in all directions.` },
      { title: 'Resonances', body: t`When a phase shift passes through $\pi/2$ the cross-section peaks sharply, a sign that the projectile is briefly trapped. The Z boson was mapped out as exactly such a peak.` },
    ],
    equations: [
      { tex: t`\psi \approx A\left[e^{ikz}+f(\theta)\,\frac{e^{ikr}}{r}\right], \qquad \frac{d\sigma}{d\Omega}=|f(\theta)|^2`, label: 'Far away: incoming plane wave plus outgoing spherical wave', vars: t`$k$: wave number (m$^{-1}$); $f$: scattering amplitude (m); $d\sigma/d\Omega$: differential cross-section (m$^2$/sr)` },
      { tex: t`f(\mathbf q) \approx -\frac{m}{2\pi\hbar^2}\int V(\mathbf r)\,e^{-i\mathbf q\cdot\mathbf r}\,d^3r`, label: 'First Born approximation: scattering measures the Fourier transform of the potential', vars: t`$m$: mass (kg), reduced mass for two bodies; $\mathbf q=\mathbf k'-\mathbf k$: change of wave vector (m$^{-1}$); $V$: potential energy (J), assumed weak` },
      { tex: t`\sigma = \frac{4\pi}{k^2}\sum_{\ell=0}^\infty(2\ell+1)\sin^2\delta_\ell`, label: 'Total elastic cross-section from phase shifts', vars: t`$\delta_\ell$: phase shift of partial wave $\ell$ (rad)` },
      { tex: t`\frac{d\sigma}{d\Omega} = \left(\frac{Z_1Z_2e^2}{16\pi\epsilon_0E\,\sin^2(\theta/2)}\right)^2`, label: 'Rutherford scattering from a fixed point charge', vars: t`$Z_1,Z_2$: charge numbers; $e$: elementary charge (C); $E$: kinetic energy (J); $\theta$: scattering angle` },
    ],
    misconception: t`A cross-section is not the physical size of the target. A xenon-135 nucleus has a face of about 1 barn, yet for thermal neutrons its cross-section is about 2.6 million barns. The number describes the interaction, including wave effects and resonances.`,
    quiz: [
      {
        q: t`You want to see structure about 1 fm across inside a proton. Roughly what momentum transfer do you need? ($\hbar c\approx197$ MeV fm.)`,
        choices: [t`200 eV/$c$`, t`200 MeV/$c$`, t`200 keV/$c$`, t`200 GeV/$c$`],
        answer: 1,
        why: t`Structure of size $d$ shows up at $q\sim1/d$, so the momentum is $\hbar/d=197\ \mathrm{MeV}/c$. This is why finer detail needs bigger accelerators.`,
      },
      {
        q: t`A weak repulsive potential $V(r)$ is replaced by the equally weak attractive potential $-V(r)$. In the first Born approximation, how does the angular distribution change?`,
        choices: [t`Forward and backward scattering swap`, t`The total cross-section changes sign`, t`Particles bunch forward instead of spreading out`, t`It does not change`],
        answer: 3,
        why: t`$f$ is proportional to $V$, so it only changes sign, and $|f|^2$ is the same. Telling attraction from repulsion requires higher orders or interference with a known amplitude.`,
      },
      {
        q: t`Very slow neutrons, with a wavelength a thousand times the range of the nuclear force, scatter from a fixed nucleus. What pattern do you expect?`,
        choices: [t`Uniform in all directions`, t`A narrow beam in the forward direction`, t`Several bright diffraction rings`, t`Mostly straight back`],
        answer: 0,
        why: t`With $kR\ll1$ only the $\ell=0$ wave gets close enough to interact, and it has no preferred direction. Forward peaks and rings appear when the wavelength is smaller than the target.`,
      },
    ],
    leadsTo: t`Particle physics is scattering at high energy, and Feynman diagrams are a way to compute the amplitude. X-ray and neutron diffraction apply the Born idea to crystals.`,
  },

  entanglement: {
    hook: t`Experiments on pairs of particles have ruled out the common-sense idea that measurement results are always carried along locally, waiting to be read.`,
    summary: t`Two particles can share a joint state in which neither has a definite state of its own, even though the pair does. Measurements on them then agree in ways that depend on both settings. In 1964 John Bell showed that if results were fixed by local properties carried by each particle, those correlations could not exceed a certain limit. Quantum mechanics predicts more, and experiments, including loophole-free ones since 2015, agree with quantum mechanics.`,
    concepts: [
      { title: 'Entangled states', body: t`The singlet $(|{\uparrow\downarrow}\rangle-|{\downarrow\uparrow}\rangle)/\sqrt2$ cannot be written as one state for each particle. All the information is in the relationship between them.` },
      { title: 'The EPR argument', body: t`Measure one half of a singlet and you know the other's result along that axis at once, however far away. Einstein, Podolsky and Rosen concluded that the result must have been fixed all along, and quantum theory incomplete.` },
      { title: `Bell's inequality`, body: t`Give each particle a hidden list of answers and compare results at several angles. The CHSH combination of correlations can then never exceed 2. Quantum mechanics reaches $2\sqrt2\approx2.83$.` },
      { title: 'The experiments', body: t`Clauser, Aspect and Zeilinger shared the 2022 Nobel Prize for testing this with photons. Later tests closed the detection and distance loopholes together and still found violations.` },
      { title: 'No faster-than-light signal', body: t`Each side alone sees random results, whatever the other side does. The pattern appears only when the two lists are brought together by ordinary communication.` },
      { title: 'What it means is open', body: t`Something in "local, pre-existing results, freely chosen settings" must go. Copenhagen, many-worlds, pilot-wave and other views drop different parts and mostly predict the same data.` },
    ],
    equations: [
      { tex: t`|\Psi^-\rangle = \frac{1}{\sqrt2}\left(|{\uparrow}\rangle|{\downarrow}\rangle-|{\downarrow}\rangle|{\uparrow}\rangle\right)`, label: 'The singlet: opposite results along any shared axis', vars: t`First ket: particle A; second ket: particle B; arrows: spin along a chosen axis` },
      { tex: t`E(\mathbf a,\mathbf b) = -\mathbf a\cdot\mathbf b = -\cos\theta`, label: t`Average product of the two results ($\pm1$ each) for a singlet`, vars: t`$\mathbf a,\mathbf b$: unit vectors along the two measurement axes; $\theta$: angle between them` },
      { tex: t`S = E(a,b)-E(a,b')+E(a',b)+E(a',b'), \qquad |S|\le2`, label: t`The CHSH inequality, obeyed by every local hidden-variable theory; quantum mechanics allows up to $2\sqrt2$`, vars: t`$a,a'$ and $b,b'$: two choices of setting on each side; $E$: correlation between $-1$ and $1$` },
    ],
    misconception: t`Entanglement does not let you send messages faster than light. Whatever Alice does, Bob's own results keep the same 50:50 statistics. He cannot tell from his side whether she has measured anything at all.`,
    quiz: [
      {
        q: t`Which observation cannot be explained by pairs that leave the source carrying matching lists of predetermined answers?`,
        choices: [t`Opposite results every time both sides use the same axis`, t`Random-looking results on each side`, t`A CHSH value of 2.7 with well-separated, freely chosen settings`, t`Correlations that persist over 100 km`],
        answer: 2,
        why: t`Matching lists, like a pair of gloves in two boxes, easily give perfect opposites, local randomness and long distance. They cannot give a CHSH value above 2.`,
      },
      {
        q: t`Which two-qubit state is not entangled?`,
        choices: [t`$(|00\rangle+|01\rangle+|10\rangle+|11\rangle)/2$`, t`$(|00\rangle+|11\rangle)/\sqrt2$`, t`$(|01\rangle-|10\rangle)/\sqrt2$`, t`$(|00\rangle+|01\rangle+|10\rangle-|11\rangle)/2$`],
        answer: 0,
        why: t`It factors into $\tfrac{1}{\sqrt2}(|0\rangle+|1\rangle)$ for each qubit. A state $a|00\rangle+b|01\rangle+c|10\rangle+d|11\rangle$ is a product exactly when $ad=bc$, and the single minus sign in the last option breaks that.`,
      },
      {
        q: t`Alice and Bob share many singlet pairs. Alice may measure her halves along $z$, along $x$, or not at all. What does Bob see when he measures his halves along $z$?`,
        choices: [t`All up if Alice measured along $z$, random otherwise`, t`Half up and half down in every case`, t`Results that turn definite as soon as Alice measures`, t`Half and half only if Alice does not measure`],
        answer: 1,
        why: t`Bob's statistics are 50:50 whatever Alice chooses. The perfect correlation when both use $z$ is visible only after comparing records.`,
      },
    ],
    leadsTo: t`Quantum information treats entanglement as a resource for teleportation, error correction and computing. Decoherence is what happens when a system becomes entangled with its surroundings.`,
  },
} satisfies GalaxyContent
