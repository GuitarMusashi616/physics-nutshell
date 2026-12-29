import type { GalaxyContent } from '../data/types'

const t = String.raw

// Conventions follow Lancaster & Blundell: natural units, signature (+,-,-,-).
export default {
  'dirac-equation': {
    hook: t`Trying to make quantum mechanics agree with relativity, Dirac found an equation that also described something nobody had asked for: antimatter.`,
    summary: t`The Schrödinger equation treats time and space differently, so it cannot be right at high speed; in 1928 Dirac looked for one with only first derivatives in both that still gave $E^2=p^2+m^2$. The price was a wave function with four components and a set of $4\times4$ matrices. Two of the components are the electron's two spin states, so spin comes with the package, and the other two belong to a particle of equal mass and opposite charge, the positron, which was found in 1932. This galaxy uses natural units, $\hbar=c=1$, and the metric signature $(+,-,-,-)$.`,
    concepts: [
      { title: 'Taking a square root', body: t`No ordinary numbers let you write $E^2-p^2-m^2$ as a product of two factors linear in $E$ and $\mathbf p$. Matrices that anticommute do. The gamma matrices are the smallest set that works in four dimensions.` },
      { title: 'Spin for free', body: t`Orbital angular momentum alone is not conserved by the Dirac Hamiltonian, but orbital plus a spin of exactly $\tfrac12$ is. The equation also gives the electron's magnetic moment, $g=2$, which had been put in by hand before.` },
      { title: 'Negative energies', body: t`Solutions with $E=-\sqrt{p^2+m^2}$ cannot be thrown away. Read properly, in field theory, they describe antiparticles with positive energy.` },
      { title: 'Antimatter in use', body: t`A positron meeting an electron at rest usually gives two photons of 511 keV back to back. Hospital PET scanners map metabolism by detecting such pairs.` },
      { title: 'Limits of one particle', body: t`Confine an electron within its Compton wavelength, about 0.4 pm ($\hbar/mc$), and there is enough energy to create new pairs. A theory with a fixed number of particles then breaks down, and fields are needed.` },
    ],
    equations: [
      { tex: t`(i\gamma^\mu\partial_\mu-m)\,\psi = 0`, label: 'The Dirac equation for a free particle', vars: t`$\psi$: four-component spinor; $\gamma^\mu$: four $4\times4$ matrices; $\partial_\mu=\partial/\partial x^\mu$; $m$: mass; $\hbar=c=1$ (restore: $m\to mc/\hbar$)` },
      { tex: t`\{\gamma^\mu,\gamma^\nu\} = \gamma^\mu\gamma^\nu+\gamma^\nu\gamma^\mu = 2g^{\mu\nu}`, label: 'The rule the matrices obey, which gives the right energy-momentum relation', vars: t`$g^{\mu\nu}=\mathrm{diag}(1,-1,-1,-1)$, times the $4\times4$ identity` },
      { tex: t`E^2 = p^2+m^2`, label: 'What every component of a free solution satisfies', vars: t`$E$: energy; $p$: momentum; $m$: mass, all in energy units; in SI, $E^2=p^2c^2+m^2c^4$` },
      { tex: t`\boldsymbol\mu = -g\,\frac{e}{2m}\,\mathbf S, \qquad g=2`, label: `The electron's magnetic moment predicted by Dirac's equation`, vars: t`$\boldsymbol\mu$: magnetic moment; $\mathbf S$: spin; $e>0$: elementary charge; interactions with the field raise $g$ to 2.00232` },
    ],
    misconception: t`Antimatter does not have negative mass or negative energy. Positrons weigh the same as electrons, and annihilation releases $2mc^2$ of positive energy. Antihydrogen has been watched falling downwards at CERN, as expected.`,
    quiz: [
      {
        q: t`Can a single photon of 2 MeV turn into an electron and a positron in empty space?`,
        choices: [t`Yes, since it has more than the 1.022 MeV needed`, t`Yes, but only if its polarization is right`, t`No, energy and momentum cannot both be conserved without another body nearby`, t`No, because photons have no charge`],
        answer: 2,
        why: t`In the frame where the pair has zero total momentum the photon would need zero momentum too, and so zero energy. A nucleus nearby can absorb the momentum, and that is where pair production takes place. Charge is no obstacle, as the pair has none in total.`,
      },
      {
        q: t`Why does the Dirac wave function have four components, when two are enough for the spin of an electron?`,
        choices: [t`Two spin states each for the particle and its antiparticle`, t`One for each dimension of spacetime`, t`Three for space and one for spin`, t`Four possible values of spin`],
        answer: 0,
        why: t`It is a coincidence that the number matches the dimensions of spacetime. In two space dimensions two components are enough, for example. The components of a spinor do not transform like those of a four-vector either.`,
      },
      {
        q: t`An electron and a positron enter the same magnetic field with equal velocity. How do their tracks compare?`,
        choices: [t`Identical`, t`The positron's is straight`, t`They curve the same way, the positron's more tightly`, t`They curve in opposite directions with equal radius`],
        answer: 3,
        why: t`Equal mass and opposite charge give equal radius and opposite curvature. This is how Anderson recognized the positron in a cloud chamber in 1932, using a lead plate to tell which way the particle was going.`,
      },
    ],
    leadsTo: t`Once particles can appear and vanish, the natural object is a field that fills space. The next topics build classical fields and then quantize them, and the Dirac field becomes the field of all electrons.`,
  },

  'classical-fields': {
    hook: t`Every conservation law you have used, from energy to electric charge, follows from a symmetry by one theorem that Emmy Noether proved in 1915 and published in 1918.`,
    summary: t`A field has a value at every point of space, so it is a mechanical system with infinitely many coordinates. Its behaviour follows from an action, the integral of a Lagrangian density over space and time, just as a particle's path does. Demanding that the action be stationary gives the field's wave equation. If the action does not change under some continuous transformation, there is a current that is conserved locally: whatever leaves one region must flow through its boundary.`,
    concepts: [
      { title: 'From springs to a field', body: t`Take a chain of masses and springs and let the spacing shrink to nothing. The list of displacements becomes a function $\phi(x,t)$, and the sum in the Lagrangian becomes an integral.` },
      { title: 'Lagrangian density', body: t`Relativity requires $\mathcal L$ to be a scalar, the same for all observers, and locality requires it to depend on fields at one point only. Those demands leave few options, which makes them a strong guide.` },
      { title: 'Mass as stiffness', body: t`A term $\tfrac12m^2\phi^2$ acts like a spring holding the field to zero at every point. The lowest frequency is then $m$, not 0, and in quantum theory that becomes the rest energy of the particle.` },
      { title: `Noether's theorem`, body: t`Shifts in time give energy, shifts in space give momentum, rotations give angular momentum. A complex field whose phase can be turned freely has a conserved charge.` },
      { title: 'Range of a force', body: t`The static field of a point source of a massive field falls off as $e^{-mr}/r$. With zero mass this is the Coulomb form. The nuclear force reaches about 1.4 fm, and from that Yukawa predicted the pion.` },
    ],
    equations: [
      { tex: t`S = \int\mathcal L(\phi,\partial_\mu\phi)\,d^4x, \qquad \partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}-\frac{\partial\mathcal L}{\partial\phi}=0`, label: 'Stationary action gives the field equation', vars: t`$S$: action (dimensionless when $\hbar=1$); $\mathcal L$: Lagrangian density; $\phi(x)$: field; $\mu=0,1,2,3$` },
      { tex: t`\mathcal L = \tfrac12\partial_\mu\phi\,\partial^\mu\phi-\tfrac12m^2\phi^2 \;\Rightarrow\; (\partial_\mu\partial^\mu+m^2)\phi=0`, label: 'The simplest relativistic field and its wave equation (Klein-Gordon)', vars: t`$\partial_\mu\partial^\mu=\partial_t^2-\nabla^2$ with signature $(+,-,-,-)$; $m$: mass; waves obey $\omega^2=k^2+m^2$` },
      { tex: t`\partial_\mu j^\mu = \frac{\partial\rho}{\partial t}+\nabla\cdot\mathbf j = 0, \qquad Q=\int\rho\,d^3x`, label: 'Each continuous symmetry gives a locally conserved current', vars: t`$j^\mu=(\rho,\mathbf j)$: density and flow of the conserved quantity; $Q$: total, constant in time` },
      { tex: t`j^\mu = i\left(\phi^*\partial^\mu\phi-\phi\,\partial^\mu\phi^*\right)`, label: t`The current for a complex field with symmetry $\phi\to e^{-i\alpha}\phi$`, vars: t`$\phi$: complex field with $\mathcal L=\partial_\mu\phi^*\partial^\mu\phi-m^2\phi^*\phi$; $\alpha$: constant phase` },
    ],
    misconception: t`The $x$ in $\phi(x,t)$ is not the position of anything that moves. It labels which part of the field you are talking about, as a number labels a mass in a chain. What moves is $\phi$. Nor does the field need a material medium; it is itself the physical system.`,
    quiz: [
      {
        q: t`A field's Lagrangian density includes a fixed bump at one place in space, unchanging in time. Which quantities are conserved?`,
        choices: [t`Energy, but not momentum`, t`Momentum, but not energy`, t`Both energy and momentum`, t`Neither`],
        answer: 0,
        why: t`Shifting in time changes nothing, so energy is conserved. Shifting in space moves the wave relative to the bump, so momentum is not: waves can bounce off it. It is the same reasoning as for a ball bouncing off a fixed wall.`,
      },
      {
        q: t`You shake a massive field ($\omega^2=k^2+m^2$) at one point at a frequency below $m$. What happens?`,
        choices: [t`Waves travel outwards more slowly than light`, t`Waves travel outwards at the speed of light`, t`Nothing at all; the field does not respond`, t`The disturbance dies away exponentially with distance`],
        answer: 3,
        why: t`$k^2=\omega^2-m^2$ is negative, so $k$ is imaginary and the field decays without propagating. At $\omega=0$ this gives $e^{-mr}/r$. Radio waves meeting the ionosphere below its plasma frequency behave the same way.`,
      },
      {
        q: t`The particle that carries some force turns out to have twice the mass that was thought. What does that mean for the range of the force?`,
        choices: [t`It doubles`, t`It halves`, t`It does not change, but the force is twice as strong`, t`It falls to a quarter`],
        answer: 1,
        why: t`The field falls as $e^{-mr}/r$, so the range is $1/m$, or $\hbar/mc$ in ordinary units. A massless carrier such as the photon gives infinite range.`,
      },
    ],
    leadsTo: t`Treating each mode of such a field as a quantum oscillator turns waves into particles. Requiring the phase symmetry to hold separately at each point gives gauge theory.`,
  },

  'quantizing-fields': {
    hook: t`Every electron in the universe is exactly like every other because they are all ripples of one and the same field.`,
    summary: t`Break a free field up into its modes, one for each momentum, and each mode is a harmonic oscillator. Quantize them, and the steps of energy come out as $E=\sqrt{p^2+m^2}$, just what a particle of momentum $p$ should have. A state with three quanta in various modes is a state with three particles. So particle number becomes something that can change, identical particles need no explanation, and the vacuum is the state in which every oscillator is in its ground state, still with zero-point motion.`,
    concepts: [
      { title: 'Creation and annihilation', body: t`$a_{\mathbf p}^\dagger$ adds a particle of momentum $\mathbf p$, and $a_{\mathbf p}$ removes one. They are the raising and lowering operators of the oscillator for that mode.` },
      { title: 'Two kinds of statistics', body: t`If the operators commute, quanta can pile up in a mode: bosons. For spin-$\tfrac12$ fields they must anticommute, so $(a^\dagger)^2=0$ and no two can share a state. Pauli's principle becomes a line of algebra.` },
      { title: 'Antiparticles required', body: t`A field that carries charge contains one operator that destroys a particle and another that creates an antiparticle. Without both, measurements at places too far apart for light to connect could influence each other.` },
      { title: 'The vacuum', body: t`It has no particles, but the field in it is not zero in every sense: its average is zero and its spread is not, as for an oscillator in its ground state.` },
      { title: 'Casimir effect', body: t`Two uncharged metal plates change the zero-point energy between them and are drawn together. At a gap of 100 nm the pressure is about 13 Pa for ideal metals. It has been measured to within a few percent.` },
      { title: 'Dropping the infinity', body: t`Adding up $\tfrac12\omega$ over all modes gives infinity. Without gravity only energy differences matter, so we subtract it. With gravity we cannot, and that is the cosmological constant problem.` },
    ],
    equations: [
      { tex: t`\hat H = \int d^3p\;E_{\mathbf p}\,\hat a_{\mathbf p}^\dagger\hat a_{\mathbf p}, \qquad E_{\mathbf p}=\sqrt{\mathbf p^2+m^2}`, label: 'Energy of the free field counts particles (zero-point part subtracted)', vars: t`$\hat a_{\mathbf p}^\dagger\hat a_{\mathbf p}$: number of particles per unit volume of momentum space; $\hbar=c=1$` },
      { tex: t`[\hat a_{\mathbf p},\hat a_{\mathbf q}^\dagger] = \delta^{(3)}(\mathbf p-\mathbf q), \qquad \{\hat c_{\mathbf p},\hat c_{\mathbf q}^\dagger\}=\delta^{(3)}(\mathbf p-\mathbf q)`, label: 'Bosons commute, fermions anticommute', vars: t`$\hat a$: boson and $\hat c$: fermion operators; $\delta^{(3)}$: Dirac delta; other normalizations are common; spin labels left out` },
      { tex: t`\hat\phi(x) = \int\frac{d^3p}{(2\pi)^{3/2}}\,\frac{1}{\sqrt{2E_{\mathbf p}}}\left(\hat a_{\mathbf p}e^{-ip\cdot x}+\hat a_{\mathbf p}^\dagger e^{ip\cdot x}\right)`, label: 'A real scalar field as a sum over modes', vars: t`$p\cdot x=E_{\mathbf p}t-\mathbf p\cdot\mathbf x$, signature $(+,-,-,-)$; $\hat\phi(x)$ both destroys and creates particles at $x$` },
      { tex: t`\frac FA = -\frac{\pi^2\hbar c}{240\,d^4}`, label: 'Casimir pressure between ideal metal plates (SI units)', vars: t`$F/A$: force per area (Pa), negative means attraction; $d$: separation (m)` },
    ],
    misconception: t`The vacuum is often drawn as a froth of particles popping in and out. It is better to say that it is a steady state in which nothing changes with time. Particles appear in it only when something interacts with it; the "popping" describes terms in a calculation, not events you could film.`,
    quiz: [
      {
        q: t`$\hat c^\dagger$ creates an electron in one particular state (momentum and spin). What is $\hat c^\dagger\hat c^\dagger|0\rangle$?`,
        choices: [t`A state with two electrons`, t`$\sqrt2$ times a state with two electrons`, t`Zero`, t`The vacuum`],
        answer: 2,
        why: t`Anticommuting gives $\hat c^\dagger\hat c^\dagger=-\hat c^\dagger\hat c^\dagger$, so the product is zero: not an empty state but no state at all. For photons the answer would be $\sqrt2\,|2\rangle$.`,
      },
      {
        q: t`In field theory, why are any two electrons exactly alike?`,
        choices: [t`They were all made at the same time in the Big Bang`, t`They are excitations of one field and have no features beyond momentum and spin`, t`They exchange properties whenever they meet`, t`Differences exist but are too small to measure`],
        answer: 1,
        why: t`"Two electrons" means that two modes of the electron field each hold one quantum, just as "two steps up" a ladder have no individual identity. An electron made today in a decay is the same as any other.`,
      },
      {
        q: t`For a free scalar field in its vacuum state, what do $\langle\phi\rangle$ and $\langle\phi^2\rangle$ equal at a point?`,
        choices: [t`The first is zero and the second is not`, t`Both are zero`, t`Neither is zero`, t`The first is not zero and the second is`],
        answer: 0,
        why: t`It is a set of oscillators in their ground states: average displacement zero, average square not zero. (The second is in fact infinite unless you average the field over a small region.) A non-zero $\langle\phi\rangle$ is what makes the Higgs field special.`,
      },
    ],
    leadsTo: t`Free fields do nothing interesting. Interactions between them are treated as a perturbation, with Feynman diagrams for keeping track. The same operators describe phonons, magnons and Cooper pairs in solids.`,
  },

  'feynman-diagrams': {
    hook: t`The electron's magnetism has been calculated and measured in agreement to about one part in a trillion, and the calculation is organized by little drawings.`,
    summary: t`When fields interact, exact answers are out of reach, so you expand in powers of the coupling strength. Feynman found that each term can be drawn: lines for particles travelling, dots where they interact. Fixed rules turn each picture into a number, you add the numbers for all pictures with the same incoming and outgoing particles, and the square of the total gives the probability. In quantum electrodynamics each extra photon costs a factor of about $\alpha\approx1/137$, so a few pictures already give great accuracy.`,
    concepts: [
      { title: 'One vertex', body: t`All of electrodynamics is built from a single kind of junction: an electron line with a photon attached. Turned in different directions it means emission, absorption, pair creation or annihilation.` },
      { title: 'Propagators', body: t`An internal line contributes $1/(q^2-m^2)$. It is large when $q^2$ is close to $m^2$, the value for a real particle, which is why unstable particles show up as peaks in cross-sections.` },
      { title: 'Virtual particles', body: t`Internal lines do not obey $E^2=p^2+m^2$. Energy and momentum are conserved at every vertex, but the intermediate line cannot be caught in a detector.` },
      { title: 'Add, then square', body: t`Different diagrams for one process are amplitudes, so they interfere. Leaving one out can make a result wrong in either direction.` },
      { title: 'Loops', body: t`When a line closes on itself, any momentum can run round it, and you must integrate over all of them. Loops make small corrections with real consequences, and they are where infinities first appear.` },
      { title: 'When it fails', body: t`If the coupling is not small, more complicated diagrams matter as much as simple ones. For quarks inside a proton the expansion is useless, and physicists turn to simulations on a lattice.` },
    ],
    equations: [
      { tex: t`\alpha = \frac{e^2}{4\pi\epsilon_0\hbar c} \approx \frac{1}{137.036}`, label: 'The coupling strength of electrodynamics at low energy', vars: t`Dimensionless; $e$: elementary charge (C); in natural (Heaviside-Lorentz) units $\alpha=e^2/4\pi$` },
      { tex: t`\text{scalar line}: \ \frac{i}{q^2-m^2+i\epsilon}, \qquad \text{electron line}: \ \frac{i(\gamma^\mu q_\mu+m)}{q^2-m^2+i\epsilon}`, label: 'Propagators: the factor for an internal line', vars: t`$q$: four-momentum on the line, $q^2=E^2-\mathbf q^2$; $m$: mass; $\epsilon\to0^+$: rule for going round the pole` },
      { tex: t`\sigma(e^+e^-\to\mu^+\mu^-) = \frac{4\pi\alpha^2}{3s}`, label: 'One diagram, one result: muon pairs from electron-positron annihilation', vars: t`$\sigma$: cross-section (multiply by $(\hbar c)^2$ for m$^2$); $\sqrt s$: total energy, far above the muon mass and well below the Z` },
      { tex: t`\frac{g-2}{2} = \frac{\alpha}{2\pi}+\dots \approx 0.00116`, label: `Schwinger's first correction to the electron's magnetic moment (1948)`, vars: t`$g$: gyromagnetic factor of the electron, 2 in Dirac's equation; the dots are higher powers of $\alpha$` },
    ],
    misconception: t`Feynman diagrams are not pictures of paths through space. The lines have no positions, and no one diagram is "what really happened". Each stands for a term in a sum, and only the sum has a physical meaning.`,
    quiz: [
      {
        q: t`Two diagrams contribute to a process, with amplitudes $+3$ and $-2$ in some units. What is the probability proportional to?`,
        choices: [t`13`, t`5`, t`25`, t`1`],
        answer: 3,
        why: t`Add first, then square: $(3-2)^2=1$. Squaring first, $9+4=13$, would be right only for processes with distinguishable outcomes.`,
      },
      {
        q: t`Roughly how does the rate of $e^+e^-\to\mu^+\mu^-\gamma$, with an energetic photon at a wide angle, compare with that of $e^+e^-\to\mu^+\mu^-$?`,
        choices: [t`Smaller, by a factor of the order of $\alpha$`, t`Smaller, by a factor of the order of $\sqrt\alpha$`, t`About equal`, t`Larger, because there are more particles in the final state`],
        answer: 0,
        why: t`The extra photon adds one vertex, so a factor $e$ in the amplitude and $e^2\propto\alpha$ in the rate. (Soft or collinear photons are emitted much more readily, hence the condition.)`,
      },
      {
        q: t`An electron and a positron annihilate into one virtual photon, which becomes a muon pair. What is odd about that photon?`,
        choices: [t`It travels faster than light`, t`It has energy but no momentum in the centre-of-mass frame, which no real photon can have`, t`It violates conservation of energy for a short time`, t`It carries electric charge`],
        answer: 1,
        why: t`$q^2=s>0$, whereas a real photon has $q^2=0$. Energy and momentum are conserved exactly at both vertices. The idea of "borrowing energy" belongs to an older way of organizing the calculation.`,
      },
    ],
    leadsTo: t`The same rules with other vertices describe the weak and strong forces in gauge theory. Making sense of the infinite loops leads to renormalization.`,
  },

  'gauge-theory': {
    hook: t`Insist that a quantum phase may be chosen freely at each point of space and time, and you are forced to invent electromagnetism.`,
    summary: t`The overall phase of a charged field has no meaning. If you ask that it may be changed by different amounts at different places, derivatives spoil the symmetry, unless there is another field that compensates, and that field behaves exactly like the electromagnetic potential. Replace the phase by a rotation among three colours, and the same argument gives eight gluons and the theory of the strong force, quantum chromodynamics. Because gluons carry colour themselves, the force grows weaker at short distances and stronger at long ones.`,
    concepts: [
      { title: 'Comparing phases', body: t`To compare the phase of a field here and there you need a rule for carrying it across. The gauge field is that rule, and its strength is the amount by which you fail to return to your starting phase after a small loop.` },
      { title: 'Why photons are massless', body: t`A mass term $\tfrac12m^2A_\mu A^\mu$ changes when the gauge does, so the symmetry forbids it. The W and Z needed a way round this, the Higgs mechanism.` },
      { title: 'Gluons interact', body: t`Rotations in colour space do not commute, and the extra term this creates makes gluons couple to each other. Photons have no charge and pass through each other almost without effect.` },
      { title: 'Asymptotic freedom', body: t`At high energy the strong coupling falls: $\alpha_s\approx0.118$ at the Z mass, and around 0.3 near 2 GeV. Gross, Politzer and Wilczek showed this in 1973 and shared the 2004 Nobel Prize.` },
      { title: 'Confinement', body: t`At low energy the coupling becomes large and quarks and gluons are never seen alone. Lattice calculations confirm it numerically and give hadron masses to within a few percent or better. A mathematical proof is still missing, and there is a million-dollar prize for a closely related problem.` },
    ],
    equations: [
      { tex: t`\psi\to e^{i\alpha(x)}\psi, \qquad D_\mu=\partial_\mu+iqA_\mu, \qquad A_\mu\to A_\mu-\frac1q\,\partial_\mu\alpha`, label: 'Local phase changes are harmless if the potential shifts to compensate', vars: t`$\psi$: field of charge $q$; $\alpha(x)$: arbitrary function; $A_\mu$: gauge field; $D_\mu$: covariant derivative; the sign in front of $iq$ varies between books` },
      { tex: t`\mathcal L = \bar\psi(i\gamma^\mu D_\mu-m)\psi-\tfrac14F_{\mu\nu}F^{\mu\nu}, \qquad F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu`, label: 'Quantum electrodynamics in one line', vars: t`$\psi$: electron field; $\bar\psi=\psi^\dagger\gamma^0$; $F_{\mu\nu}$: electromagnetic field tensor; $\hbar=c=1$` },
      { tex: t`F^a_{\mu\nu} = \partial_\mu A^a_\nu-\partial_\nu A^a_\mu+g\,f^{abc}A^b_\mu A^c_\nu`, label: 'For colour there is an extra term: gluons feel each other', vars: t`$a=1,\dots,8$: gluon label; $g$: strong coupling (its sign depends on the convention for $D_\mu$); $f^{abc}$: structure constants of $SU(3)$` },
      { tex: t`\alpha_s(Q^2) = \frac{12\pi}{(33-2n_f)\ln(Q^2/\Lambda^2)}`, label: 'Asymptotic freedom, to lowest order', vars: t`$Q$: momentum transfer (GeV), much greater than $\Lambda\sim0.2$ GeV; $n_f$: number of quark types lighter than $Q$` },
    ],
    misconception: t`Gauge symmetry does not turn one physical situation into another, as a rotation does. Configurations related by a gauge transformation are the same situation described twice. It is a redundancy in the description, and asking for it to be local is what fixes the form of the interactions.`,
    quiz: [
      {
        q: t`Two beams of gluons would scatter off each other strongly, while two beams of light hardly do. What is the root of the difference?`,
        choices: [t`Gluons are heavier than photons`, t`Gluons have spin 1 and photons do not`, t`Gluons carry colour, the charge they couple to, while photons carry no electric charge`, t`Gluons move more slowly than light`],
        answer: 2,
        why: t`Both are massless and have spin 1. The non-commuting symmetry of colour puts gluon-gluon vertices into the Lagrangian. Light scatters off light only through loops of charged particles, an extremely weak effect.`,
      },
      {
        q: t`Suppose nature had 20 types of light quark. According to $\alpha_s\propto1/[(33-2n_f)\ln(Q^2/\Lambda^2)]$, what would change?`,
        choices: [t`Nothing, since the number of quarks does not matter`, t`Asymptotic freedom would be lost: the coupling would grow at high energy`, t`The coupling would fall even faster at high energy`, t`Gluons would become massive`],
        answer: 1,
        why: t`$33-2n_f$ becomes negative for $n_f\ge17$. Quark loops screen colour as electron loops screen electric charge, while gluon loops do the opposite, and with six types the gluons win.`,
      },
      {
        q: t`Which term cannot be added to the Lagrangian of electrodynamics without breaking gauge symmetry?`,
        choices: [t`$\tfrac12m_\gamma^2A_\mu A^\mu$`, t`$m\bar\psi\psi$`, t`$F_{\mu\nu}F^{\mu\nu}$`, t`$\bar\psi\gamma^\mu D_\mu\psi$`],
        answer: 0,
        why: t`Under $A_\mu\to A_\mu-\partial_\mu\alpha/q$ it picks up extra pieces. $F_{\mu\nu}$ does not change, and in the other two terms the phases of $\bar\psi$ and $\psi$ cancel.`,
      },
    ],
    leadsTo: t`The weak force is a gauge theory whose carriers are nevertheless heavy, which the Higgs mechanism explains. Running couplings are a first example of renormalization.`,
  },

  higgs: {
    hook: t`If the Higgs field were switched off, electrons would be massless, atoms could not form, and there would be nothing to read this.`,
    summary: t`Unlike the other fundamental fields we know, the Higgs field is not zero in its lowest-energy state: everywhere in space it has the value 246 GeV. The laws are symmetric, but this state is not, as a magnet picks a direction although its equations prefer none. The W and Z bosons, coupled to the field, become massive; the photon corresponds to the part of the symmetry that is left and stays massless. A ripple of the field about its resting value is the Higgs boson, found at CERN in 2012.`,
    concepts: [
      { title: 'The Mexican hat', body: t`The potential has a bump at zero and a circular valley around it. The field rolls to some point in the valley. Moving along the valley costs nothing; climbing its sides does.` },
      { title: 'Goldstone modes', body: t`When a global continuous symmetry is broken, motion along the valley gives a massless particle. Long spin waves in a magnet are a familiar counterpart.` },
      { title: 'Eaten by gauge bosons', body: t`If the symmetry is a gauge symmetry, the would-be massless modes become the third polarization states of the W and Z, which massless vectors do not have. The number of degrees of freedom is unchanged.` },
      { title: 'Fermion masses', body: t`Quarks and charged leptons get mass in proportion to how strongly they couple to the field: $3\times10^{-6}$ for the electron, almost exactly 1 for the top quark. The theory does not explain these numbers.` },
      { title: 'The boson itself', body: t`Its mass is 125 GeV/$c^2$ and it lives for about $10^{-22}$ s. It couples most strongly to heavy particles, and measurements so far agree with that within about 10% for the W, Z and top.` },
      { title: 'A tuned number?', body: t`Quantum corrections should drag the Higgs mass up towards whatever the highest energy scale in physics is. Why it is so light is called the hierarchy problem. Whether it is a real problem is itself debated.` },
    ],
    equations: [
      { tex: t`V(\phi) = -\mu^2\phi^\dagger\phi+\lambda(\phi^\dagger\phi)^2, \qquad \langle\phi^\dagger\phi\rangle=\frac{v^2}{2}=\frac{\mu^2}{2\lambda}`, label: 'A potential whose minimum is not at zero', vars: t`$\phi$: Higgs doublet (GeV); $\mu^2>0$ (GeV$^2$); $\lambda\approx0.13$; $v=246$ GeV; $\hbar=c=1$` },
      { tex: t`m_W = \tfrac12gv, \qquad m_Z=\tfrac12\sqrt{g^2+g'^2}\,v, \qquad m_\gamma=0`, label: 'Masses of the gauge bosons (lowest order)', vars: t`$g\approx0.65$, $g'\approx0.36$: couplings of $SU(2)_L$ and $U(1)_Y$` },
      { tex: t`m_f = \frac{y_fv}{\sqrt2}, \qquad m_H=\sqrt{2\lambda}\,v`, label: 'Masses of fermions and of the Higgs boson', vars: t`$y_f$: Yukawa coupling of fermion $f$, dimensionless; $m_H=125$ GeV` },
    ],
    misconception: t`The Higgs field is not a syrup that slows particles down. Drag would take energy from anything that moves; the Higgs field takes none, and a particle coasts through it for ever. What it gives is rest energy. And it is not the source of most of your mass, which is energy of the strong force.`,
    quiz: [
      {
        q: t`Suppose $v$ were suddenly twice as large, with all couplings unchanged, including the strong force scale. How would the masses of the electron and the proton change?`,
        choices: [t`Both would double`, t`The electron's would double and the proton's would hardly change`, t`Neither would change`, t`The proton's would double and the electron's would hardly change`],
        answer: 1,
        why: t`$m_e=y_ev/\sqrt2$ follows $v$ directly. About 99% of the proton's mass comes from quark and gluon energy, and only its light-quark part would change. Atoms would become half as large.`,
      },
      {
        q: t`The Higgs doublet has 4 real components. After the symmetry breaks, the W$^+$, W$^-$ and Z are massive. How many physical Higgs particles are left?`,
        choices: [t`4`, t`3`, t`0`, t`1`],
        answer: 3,
        why: t`A massless vector has 2 polarization states and a massive one 3, so three components are used up and one remains. Models with more Higgs fields predict more such particles, and searches for them go on.`,
      },
      {
        q: t`A Higgs boson of 125 GeV decays most often to a bottom quark and antiquark. Why not to top quarks (173 GeV each), which couple most strongly?`,
        choices: [t`A pair of real top quarks is heavier than the Higgs boson`, t`Top quarks do not feel the Higgs field`, t`Bottom quarks have more colours`, t`Top quarks carry electric charge`],
        answer: 0,
        why: t`The decay is forbidden by energy conservation. Bottom is the heaviest fermion with $2m<125$ GeV, and it takes about 58% of the decays. The top still matters, through loops, in how the Higgs is made.`,
      },
    ],
    leadsTo: t`Open questions here include whether the Higgs boson couples to itself as predicted, whether there are others like it, and why its mass is so small. The same mechanism makes a photon massive inside a superconductor.`,
  },

  renormalization: {
    hook: t`Water at its critical point and a magnet at its Curie temperature obey the same laws, with the same strange exponents, and renormalization explains why.`,
    summary: t`What a physical system looks like depends on the scale at which you look. Average over fine details and you get a new description with changed parameters; repeat this and the parameters flow. In particle physics this means that couplings such as electric charge vary with energy, and that the infinities in loop diagrams only reflect our ignorance of physics at the shortest distances. In statistical physics, systems that differ in detail flow to the same fixed point and so behave alike.`,
    concepts: [
      { title: 'Taming infinities', body: t`Cut off the loops at some high energy. The bare charge and mass in the equations are not what you measure; express the results in terms of measured values, and the dependence on the cutoff drops out as it is raised.` },
      { title: 'Running charge', body: t`Pairs of virtual particles screen an electric charge, so from closer up it looks larger. $\alpha$ is 1/137 at low energy and about 1/128 at the mass of the Z, as measured.` },
      { title: `Wilson's view`, body: t`Integrate out short-distance detail step by step. Each step gives a new effective theory for the larger scale. Nothing infinite ever appears, and a cutoff is simply where a theory stops being valid.` },
      { title: 'Relevant or irrelevant', body: t`Under such steps some couplings grow, others shrink. Only the few that grow matter for large-scale behaviour. That is why physics is possible without knowing everything down to the smallest scale.` },
      { title: 'Fixed points', body: t`At a critical point fluctuations exist on every scale, and zooming out changes nothing. Slopes at the fixed point give the critical exponents, for example $\nu\approx0.630$ for the three-dimensional Ising model.` },
      { title: 'Effective field theory', body: t`Fermi's theory of beta decay works well at low energy and fails around a few hundred GeV, and that failure pointed to the W. Most physicists now see the Standard Model as an effective theory too.` },
    ],
    equations: [
      { tex: t`\mu\,\frac{dg}{d\mu} = \beta(g)`, label: 'The renormalization group: how a coupling changes with scale', vars: t`$\mu$: energy scale; $g$: any coupling; $\beta>0$: grows with energy (electrodynamics); $\beta<0$: shrinks (the strong force)` },
      { tex: t`\alpha(Q^2) \approx \frac{\alpha}{1-\frac{\alpha}{3\pi}\ln\frac{Q^2}{m_e^2}}`, label: 'Running of the electromagnetic coupling from electron loops alone', vars: t`$Q\gg m_e$: momentum transfer; $\alpha\approx1/137$; other charged particles add further terms` },
      { tex: t`\xi \propto |T-T_c|^{-\nu}`, label: 'The correlation length diverges at a critical point', vars: t`$\xi$: size of correlated regions (m); $T_c$: critical temperature (K); $\nu$: exponent, the same for all systems in a universality class` },
    ],
    misconception: t`Renormalization is sometimes called sweeping infinities under the rug, and its inventors had their doubts as well. In the modern view it is ordinary physics: parameters depend on the scale at which they are measured. The effect has been observed directly, in the change of $\alpha$ and $\alpha_s$ with energy.`,
    quiz: [
      {
        q: t`A magnet has a correlation length of 64 lattice spacings. You replace each $2\times2\times2$ block by a single spin and measure lengths in the new spacing. What is the correlation length, and what does the system look like?`,
        choices: [t`64, just as critical as before`, t`128, closer to criticality`, t`32, further from criticality`, t`8, further from criticality`],
        answer: 2,
        why: t`The physical length has not changed but the ruler is twice as long, so the number halves. Repeating the step drives any system that is not exactly critical away from the critical point. At $T_c$ itself $\xi$ is infinite and stays so.`,
      },
      {
        q: t`Fermi's constant $G_F\approx1.17\times10^{-5}\ \mathrm{GeV}^{-2}$ has dimensions of 1/energy$^2$. How does the strength of the interaction it describes depend on energy $E$?`,
        choices: [t`It grows as $G_FE^2$, so the theory must fail at a few hundred GeV`, t`It is the same at every energy`, t`It falls as $1/E^2$, so the theory gets better at high energy`, t`It grows as $G_FE^2$, but without any limit on validity`],
        answer: 0,
        why: t`The dimensionless strength is $G_FE^2$, which reaches 1 at $E=G_F^{-1/2}\approx300$ GeV. Probability would exceed 1 near there. In fact the W, at 80 GeV, takes over first. Newton's constant has the same dimensions, hence the trouble with quantum gravity.`,
      },
      {
        q: t`Why do a fluid near its critical point and a uniaxial magnet share the same critical exponents?`,
        choices: [t`Their molecules interact by the same force`, t`They have the same critical temperature`, t`It is a coincidence of the measured values`, t`Details such as the type of molecule shrink away under repeated coarse-graining`],
        answer: 3,
        why: t`What remains is the dimension of space and the symmetry of the order parameter: a single number, density or magnetization, that can go up or down. Both flow to the same fixed point, that of the Ising model.`,
      },
    ],
    leadsTo: t`The flow of couplings suggests, but does not prove, that the three forces come together at around $10^{15}$ to $10^{16}$ GeV. It also shows precisely why gravity resists being quantized in the usual way.`,
  },

  beyond: {
    hook: t`Our two best theories, general relativity and quantum field theory, have passed every test so far, and yet they cannot both be complete.`,
    summary: t`Known physics accounts for almost everything ever measured in a laboratory, but not for 95% of the content of the universe. It does not say what dark matter and dark energy are, why matter outlasted antimatter, or why the constants have their values. Quantized gravity works as an approximation at low energy and loses its predictive power near the Planck scale, $10^{19}$ GeV. Black holes and the first moments of the universe are where that matters, and there are several ideas and no experimental verdict.`,
    concepts: [
      { title: 'The Planck scale', body: t`Combine $\hbar$, $G$ and $c$ and you get a length of $1.6\times10^{-35}$ m. Trying to look at anything smaller would take so much energy in so small a space that a black hole would form.` },
      { title: 'Black hole information', body: t`Hawking radiation appears to be thermal, with no record of what fell in, but quantum theory does not lose information. Calculations since 2019 suggest that it does get out in the end; how, in detail, is not agreed.` },
      { title: 'Holography', body: t`A black hole's entropy grows with its area, not its volume. In one worked-out case (AdS/CFT, 1997) a theory with gravity is equivalent to one without it, on the boundary, in one dimension fewer.` },
      { title: 'String theory', body: t`Replace points by tiny vibrating strings and one of the vibrations behaves as a graviton. It needs six or seven extra dimensions and seems to allow an enormous number of possible worlds. No experiment has yet tested it.` },
      { title: 'Other approaches', body: t`Loop quantum gravity quantizes geometry itself, and asymptotic safety looks for a fixed point of gravity at high energy. Table-top experiments may one day show whether gravity can entangle two masses.` },
      { title: 'Puzzles nearer to hand', body: t`The energy of the vacuum is some 120 powers of ten smaller than a naive estimate. Neutrinos have mass and we do not know how. The strong force respects CP symmetry to one part in $10^{10}$ for no known reason.` },
    ],
    equations: [
      { tex: t`\ell_P = \sqrt{\frac{\hbar G}{c^3}} = 1.6\times10^{-35}\ \mathrm m, \qquad E_P=\sqrt{\frac{\hbar c^5}{G}}=1.2\times10^{19}\ \mathrm{GeV}`, label: 'Where quantum effects of gravity should become strong', vars: t`$\hbar=1.055\times10^{-34}$ J s; $G=6.674\times10^{-11}$ N m$^2$ kg$^{-2}$; $c$: speed of light (m/s)` },
      { tex: t`S_{\rm BH} = \frac{k_Bc^3A}{4\hbar G} = \frac{k_BA}{4\ell_P^2}`, label: 'Bekenstein-Hawking entropy: one quarter of the horizon area in Planck units', vars: t`$S_{\rm BH}$: entropy (J/K); $A$: area of the event horizon (m$^2$); $k_B$: Boltzmann constant (J/K)` },
      { tex: t`G E^2/(\hbar c^5) = \left(\frac{E}{E_P}\right)^2`, label: 'Effective strength of quantum gravity at energy E: negligible in laboratories, of order 1 at the Planck scale', vars: t`$E$: energy of the process (J or GeV); at LHC energies the value is about $10^{-30}$` },
    ],
    misconception: t`It is often said that quantum mechanics and general relativity contradict each other so badly that nothing can be calculated. At ordinary energies they combine perfectly well as an effective theory, and its quantum corrections to Newton's law can be worked out. They are just absurdly small. What is missing is a theory that holds at the Planck scale.`,
    quiz: [
      {
        q: t`A black hole doubles its mass. What happens to its entropy? (Radius is proportional to mass.)`,
        choices: [t`It doubles`, t`It rises 4 times`, t`It rises 8 times`, t`It does not change`],
        answer: 1,
        why: t`Entropy goes as area, and so as $M^2$. If it counted states in a volume, as in an ordinary gas of fixed density, you would expect 8. That it does not is the first hint of holography.`,
      },
      {
        q: t`The LHC reaches 13.6 TeV. By about what factor would a collider's energy have to grow to reach the Planck energy directly?`,
        choices: [t`About a thousand`, t`About a million`, t`About a billion ($10^9$)`, t`About a million billion ($10^{15}$)`],
        answer: 3,
        why: t`$1.2\times10^{19}\ \mathrm{GeV}/1.4\times10^4\ \mathrm{GeV}\approx9\times10^{14}$. With LHC magnets the ring would be a few thousand light-years round. So people look for indirect signs, in the early universe and in precision experiments.`,
      },
      {
        q: t`Why can gravity not be made into a fundamental quantum theory by the methods that worked for electrodynamics?`,
        choices: [t`Each order of the calculation needs new constants that must be measured, without end`, t`Gravity is too weak to have quantum effects`, t`Nobody has worked out Feynman rules for gravitons`, t`Gravitons would have to move faster than light`],
        answer: 0,
        why: t`$G$ has dimensions of 1/energy$^2$, so its loop corrections grow with energy and bring in new kinds of infinity at each step. Only a finite number matter at low energy, but near the Planck scale all do. The Feynman rules themselves have been known since the 1960s.`,
      },
    ],
    leadsTo: t`This is the edge of the map. Open questions include what dark matter is, whether dark energy changes with time, how neutrinos get their mass, what happens inside black holes, and whether spacetime itself is made of something simpler.`,
  },
} satisfies GalaxyContent
