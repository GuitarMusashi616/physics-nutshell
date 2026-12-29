import type { GalaxyContent } from '../data/types'

const t = String.raw

export default {
  'molecular-orbitals': {
    hook: t`Liquid oxygen clings to a magnet, which the dot diagrams from general chemistry cannot explain and molecular orbitals explain in one line.`,
    summary: t`When atoms approach, their orbitals combine into orbitals that belong to the whole molecule. Two atomic orbitals always give two molecular ones: a bonding combination, lower in energy, where the waves add between the nuclei, and an antibonding one, higher in energy, where they cancel. Fill them from the bottom with two electrons each, following Pauli and Hund, and count. The surplus of bonding over antibonding electrons tells you whether there is a bond and how strong it is.`,
    concepts: [
      { title: 'Combining atomic orbitals', body: t`The usual trial wave function is a weighted sum of atomic orbitals (LCAO). The variational principle picks the weights, so each molecular orbital is the best this family allows, not an exact solution.` },
      { title: 'Bonding and antibonding', body: t`The plus combination builds up density between the nuclei. The minus combination has a node there. Because of overlap, the antibonding level is raised by more than the bonding level is lowered.` },
      { title: 'Bond order', body: t`Half the difference between bonding and antibonding electrons. N$_2$ scores 3 and is among the strongest bonds known, O$_2$ scores 2, and He$_2$ scores 0 and does not form a chemical bond.` },
      { title: 'Why oxygen is magnetic', body: t`The last two electrons of O$_2$ go into a pair of antibonding $\pi^*$ orbitals of equal energy. Hund's rule puts one in each with parallel spins, so the molecule carries a magnetic moment.` },
      { title: 'Unequal partners', body: t`Orbitals mix strongly only if they have similar energy and matching symmetry. In HF the bonding orbital sits mostly on fluorine, whose 2p level lies lower than hydrogen's 1s. That lopsidedness is what we call a polar bond.` },
      { title: 'Delocalized electrons', body: t`In benzene the six $\pi$ electrons occupy orbitals spread round the whole ring, more stable than three separate double bonds. The gap between the highest filled and lowest empty orbital shrinks as such systems grow, giving dyes their colours.` },
    ],
    equations: [
      { tex: t`\psi_\pm = \frac{\phi_A\pm\phi_B}{\sqrt{2(1\pm S)}}, \qquad S=\int\phi_A^*\phi_B\,d^3r`, label: 'Bonding (+) and antibonding (-) combinations of two identical atomic orbitals', vars: t`$\phi_A,\phi_B$: normalized atomic orbitals (m$^{-3/2}$); $S$: overlap integral, between 0 and 1 for two 1s orbitals` },
      { tex: t`E_\pm = \frac{\alpha\pm\beta}{1\pm S}`, label: 'Their energies: the split comes from the coupling between atoms', vars: t`$\alpha$: energy of an electron in one atomic orbital in the molecule (J); $\beta$: coupling (resonance) integral (J), negative at bonding distances` },
      { tex: t`\text{bond order} = \tfrac12\,(N_{\rm bonding}-N_{\rm antibonding})`, label: 'A simple score for bond strength', vars: t`$N$: number of electrons in each kind of orbital` },
    ],
    misconception: t`An antibonding orbital is not just an absence of bonding. An electron there actively weakens the molecule, and by slightly more than a bonding electron strengthens it. That is why two helium atoms, with two of each, repel at short range where you might expect the effects to cancel.`,
    quiz: [
      {
        q: t`Remove one electron from O$_2$ to make O$_2^+$. What happens to the bond?`,
        choices: [t`It gets longer and weaker, since there are fewer electrons to share`, t`It gets shorter and stronger, because the electron came from an antibonding orbital`, t`It is unchanged, because only a non-bonding electron is lost`, t`It breaks, because the ion is positively charged`],
        answer: 1,
        why: t`The highest electrons in O$_2$ are antibonding, so the bond order rises from 2 to 2.5 and the length drops from 121 to 112 pm. Do the same to N$_2$, whose top electrons are bonding, and the bond weakens.`,
      },
      {
        q: t`What does simple molecular orbital theory predict for the ion He$_2^+$?`,
        choices: [t`No bond, because helium is a noble gas`, t`A full single bond`, t`A triple bond`, t`A bond of order one half`],
        answer: 3,
        why: t`Three electrons: two bonding, one antibonding, so $(2-1)/2=\tfrac12$. The ion has indeed been observed, with a bond energy near 2.4 eV. It is neutral He$_2$ that has bond order zero.`,
      },
      {
        q: t`In HF, hydrogen's 1s level lies several eV above fluorine's 2p. Where is an electron in the bonding orbital mostly found?`,
        choices: [t`Nearer the fluorine`, t`Nearer the hydrogen`, t`Equally shared, as in H$_2$`, t`Outside the molecule, beyond both nuclei`],
        answer: 0,
        why: t`The lower-energy atomic orbital contributes most to the bonding combination, and the higher one most to the antibonding combination. Equal sharing requires equal starting energies.`,
      },
    ],
    leadsTo: t`Spectroscopy probes the levels and shapes of these molecules, and electronic-structure methods calculate them properly. Repeat the construction for $10^{23}$ atoms in a row and the levels merge into the energy bands of a solid.`,
  },

  'molecular-spectroscopy': {
    hook: t`We know which gases are in the air of planets orbiting other stars because every molecule absorbs its own set of frequencies.`,
    summary: t`A molecule stores energy in three ways on very different scales: electrons jumping between orbitals (a few eV, visible and ultraviolet), atoms vibrating (about 0.1 eV, infrared) and the whole molecule turning (about 0.001 eV, microwave). The scales separate because nuclei are thousands of times heavier than electrons and move far more slowly. Each kind of motion has its own levels and rules about which jumps light can cause. From the lines you read off bond lengths, bond stiffness and identity.`,
    concepts: [
      { title: 'Separate the motions', body: t`Electrons adjust almost instantly as nuclei move, so you can solve for them with the nuclei held still and use the resulting energy as the potential for the nuclei. This is the Born-Oppenheimer approximation.` },
      { title: 'Rotation gives bond lengths', body: t`A rotating diatomic has a ladder of evenly spaced microwave lines. Carbon monoxide's first is at 115 GHz, which gives a bond length of 113 pm. Radio astronomers use that line to map cold gas in galaxies.` },
      { title: 'Vibration gives stiffness', body: t`A bond is nearly a harmonic oscillator with $\omega=\sqrt{k/\mu}$. Triple bonds are stiffer than single ones, and bonds to light hydrogen vibrate fastest of all.` },
      { title: 'What infrared can see', body: t`To absorb infrared, the vibration must change the molecule's electric dipole. Stretching N$_2$ or O$_2$ does not, so most of the atmosphere is transparent to heat radiation. Bending CO$_2$ does.` },
      { title: 'Raman scattering', body: t`Bounce visible light off a molecule and a little comes back shifted by one vibration. This needs a change in how easily the electron cloud is distorted, so it can see N$_2$ and other modes that infrared misses.` },
      { title: 'Franck-Condon principle', body: t`An electronic jump takes about a femtosecond, too fast for the nuclei to move. If the bond length differs in the new state, the molecule lands in it already vibrating.` },
    ],
    equations: [
      { tex: t`E_J = \frac{\hbar^2}{2I}J(J+1), \qquad I=\mu r_0^2, \qquad \Delta J=\pm1`, label: 'Rotational levels of a rigid diatomic molecule', vars: t`$J=0,1,2,\dots$; $I$: moment of inertia (kg m$^2$); $\mu=m_1m_2/(m_1+m_2)$: reduced mass (kg); $r_0$: bond length (m)` },
      { tex: t`\Delta E_{J\to J+1} = 2B(J+1), \qquad B=\frac{\hbar^2}{2I}`, label: 'Pure rotational absorption lines are spaced evenly by 2B', vars: t`$B$: rotational constant (J), often quoted as a frequency $B/h$` },
      { tex: t`E_v = \left(v+\tfrac12\right)\hbar\omega, \qquad \omega=\sqrt{\frac{k}{\mu}}`, label: 'Vibrational levels in the harmonic approximation', vars: t`$v=0,1,2,\dots$; $k$: bond force constant (N/m); $\omega$: angular frequency (rad/s)` },
    ],
    misconception: t`A molecule does not need a permanent dipole to absorb infrared light. CO$_2$ is straight and symmetric with zero dipole at rest, but when it bends or stretches unevenly a dipole appears and oscillates. Those vibrations are what make it a greenhouse gas.`,
    quiz: [
      {
        q: t`Which of these molecules has no infrared absorption from its vibration?`,
        choices: [t`CO`, t`CO$_2$`, t`N$_2$`, t`H$_2$O`],
        answer: 2,
        why: t`N$_2$ has a single vibration, a symmetric stretch between identical atoms, so its dipole is zero throughout. CO$_2$ has one infrared-silent stretch too, but its bend and its uneven stretch both absorb strongly.`,
      },
      {
        q: t`HCl absorbs near 2890 cm$^{-1}$. The bond in DCl has the same force constant, and its reduced mass is almost twice as large. Where does DCl absorb?`,
        choices: [t`About 2080 cm$^{-1}$`, t`About 2890 cm$^{-1}$`, t`About 1450 cm$^{-1}$`, t`About 4090 cm$^{-1}$`],
        answer: 0,
        why: t`Frequency goes as $1/\sqrt\mu$, so divide by about $\sqrt{1.94}=1.39$. Dividing by 2 forgets the square root; 4090 divides the wrong way.`,
      },
      {
        q: t`You replace $^{12}$C by $^{13}$C in carbon monoxide. The bond length does not change. What happens to the spacing of the rotational lines?`,
        choices: [t`It grows, because a heavier molecule has more rotational energy`, t`It stays the same, because the bond length does`, t`It vanishes, because the dipole vanishes`, t`It shrinks slightly, because the moment of inertia is larger`],
        answer: 3,
        why: t`$B\propto1/I$ and $I=\mu r_0^2$ rises with the reduced mass. The first line moves from 115.3 to 110.2 GHz, enough for astronomers to measure the two isotopes separately.`,
      },
    ],
    leadsTo: t`Levels found by spectroscopy are what you need to calculate equilibrium constants from first principles. Vibrations of a whole crystal become phonons, and the same line-reading identifies gas in stars, galaxies and exoplanets.`,
  },

  'statistical-chemistry': {
    hook: t`From a molecule's mass, shape and spectrum alone you can calculate its entropy and predict how far a reaction will go, without touching a flask.`,
    summary: t`The partition function counts how many states a molecule can effectively reach at a given temperature. Because moving, turning, vibrating and electronic energies nearly add up independently, the count is a product of four factors. From it follow heat capacity, entropy and free energy. An equilibrium constant is then a comparison between the number of accessible states on the product side and on the reactant side, tilted by the energy difference.`,
    concepts: [
      { title: 'A product of factors', body: t`$q=q_{\rm trans}\,q_{\rm rot}\,q_{\rm vib}\,q_{\rm elec}$. For N$_2$ at room temperature in a litre, translation contributes about $10^{29}$, rotation about 50, vibration about 1 and electrons 1.` },
      { title: 'Freezing out', body: t`A motion contributes to the heat capacity only when $k_BT$ is comparable to its level spacing. N$_2$ rotates freely above a few kelvin, but its vibration needs a few thousand.` },
      { title: 'Entropy from states', body: t`Heavier molecules have more closely spaced translational levels and so more entropy. Flexible ones have more than rigid ones. The theory gives argon 154.8 J/(mol K) at 298 K, in agreement with experiment.` },
      { title: 'Symmetry number', body: t`Turning N$_2$ end over end by 180° gives back the same state, so counting all orientations counts each state twice. Divide by 2. For methane the number is 12.` },
      { title: 'Equilibrium as counting', body: t`A dissociation costs energy, but two free fragments have vastly more translational states than one molecule. At high enough temperature the number of states wins, which is why hot gases come apart.` },
    ],
    equations: [
      { tex: t`q = \sum_i g_i\,e^{-\epsilon_i/k_BT}`, label: 'Partition function: effective number of states a molecule can reach', vars: t`$g_i$: degeneracy; $\epsilon_i$: energy (J) of level $i$; $k_B=1.381\times10^{-23}$ J/K; $T$: temperature (K)` },
      { tex: t`q_{\rm trans} = \left(\frac{2\pi mk_BT}{h^2}\right)^{3/2}V, \qquad q_{\rm rot}=\frac{T}{\sigma\,\Theta_{\rm rot}}`, label: 'Translation in a volume V, and rotation of a linear molecule', vars: t`$m$: mass (kg); $V$: volume (m$^3$); $\sigma$: symmetry number; $\Theta_{\rm rot}=\hbar^2/2Ik_B$ (K); $q_{\rm rot}$ holds for $T\gg\Theta_{\rm rot}$` },
      { tex: t`K = \prod_j\left(\frac{q_j}{V}\right)^{\nu_j}e^{-\Delta E_0/k_BT}`, label: 'Equilibrium constant (in number densities) for ideal gases', vars: t`$\nu_j$: stoichiometric coefficient, positive for products; $\Delta E_0$: ground-state energy of products minus reactants per reaction (J); each $q_j$ is measured from its own ground state` },
    ],
    misconception: t`The lowest level is not always the most populated one. A single state of higher energy is always less likely, but higher rotational levels contain more states ($2J+1$ of them). In N$_2$ at room temperature the most populated level is around $J=7$, not $J=0$.`,
    quiz: [
      {
        q: t`N$_2$ has a rotational temperature of 2.9 K and a vibrational temperature of about 3400 K. What is its molar heat capacity at constant volume at 300 K?`,
        choices: [t`$\tfrac32R$`, t`$\tfrac52R$`, t`$\tfrac72R$`, t`$3R$`],
        answer: 1,
        why: t`Translation gives $\tfrac32R$ and the two fully active rotations give $R$. Vibration would add another $R$, making $\tfrac72R$, but it is frozen out at 300 K.`,
      },
      {
        q: t`For H$_2$ + D$_2$ $\rightleftharpoons$ 2HD the energy change is tiny. At high temperature, what does $K=[\mathrm{HD}]^2/[\mathrm H_2][\mathrm D_2]$ approach?`,
        choices: [t`1, because no energy is released`, t`0, because the pure molecules are more symmetric`, t`2, because two molecules are formed`, t`4, because the atoms pair up at random`],
        answer: 3,
        why: t`Random pairing of equal numbers of H and D gives 25% H$_2$, 25% D$_2$ and 50% HD, so $K=0.5^2/(0.25\times0.25)=4$. In the formula this 4 comes from the symmetry numbers.`,
      },
      {
        q: t`Breaking I$_2$ into atoms absorbs energy, yet at high temperature and low pressure nearly all of it is broken. What drives the reaction?`,
        choices: [t`Two free atoms have far more accessible states than one molecule`, t`Bond breaking becomes exothermic at high temperature`, t`Collisions wear the bond out over time`, t`The atoms are lighter, so they have less energy`],
        answer: 0,
        why: t`The Boltzmann factor still favours the molecule, but its penalty shrinks as $T$ rises while the extra translational states of a second free particle count heavily. Low pressure gives those particles more room and helps further.`,
      },
    ],
    leadsTo: t`Transition-state theory applies this counting to the top of a barrier and gets reaction rates. The same reasoning, with ions and photons, explains spectral types of stars and the first atoms in the universe.`,
  },

  'reaction-dynamics': {
    hook: t`A wooden table and the oxygen around it would be more stable as carbon dioxide and water, and only an energy barrier keeps your furniture from getting there.`,
    summary: t`A reaction is a journey across an energy landscape whose coordinates are the positions of the atoms. Reactants and products sit in valleys, and the easiest route between them crosses a mountain pass, the transition state. Transition-state theory assumes that molecules at the pass are in thermal balance with the reactants and counts how often they go over. Because the pass height appears in an exponential, small changes in it make enormous changes in rate.`,
    concepts: [
      { title: 'Energy surface', body: t`Solve for the electrons at every arrangement of the nuclei and you get a surface of energy. A reaction with $N$ atoms has $3N-6$ internal coordinates, so most of the art lies in finding the ones that matter.` },
      { title: 'The transition state', body: t`A saddle point: a minimum in every direction except along the reaction path, where it is a maximum. Molecules pass through in roughly $10^{-13}$ s, about the time of one vibration.` },
      { title: 'The universal frequency', body: t`$k_BT/h$ is about $6\times10^{12}$ per second at room temperature. A reaction with a free-energy barrier of 73 kJ/mol then happens about once per second per molecule.` },
      { title: 'Barrier entropy', body: t`The pass has a width as well as a height. A tight, ordered transition state is a narrow pass that few trajectories find, and the reaction is slower than its energy barrier alone suggests.` },
      { title: 'Isotope effects', body: t`Swap H for D and the barrier's electronic height is unchanged, but the C-D bond starts from a lower zero-point energy. If that bond breaks in the slow step, the rate can fall by up to about 7 at room temperature, and more if tunnelling plays a part.` },
      { title: 'Watching it happen', body: t`Femtosecond laser pulses can start a reaction and photograph it on its way over the pass. Ahmed Zewail won the 1999 Nobel Prize in Chemistry for this.` },
    ],
    equations: [
      { tex: t`k = \kappa\,\frac{k_BT}{h}\,e^{-\Delta G^\ddagger/RT}`, label: 'The Eyring equation: rate from the free-energy height of the pass', vars: t`$k$: rate constant (s$^{-1}$ for a one-molecule step; otherwise multiply by powers of the standard concentration); $\kappa$: transmission factor, near 1; $\Delta G^\ddagger$: activation free energy (J/mol); $R=8.314$ J/(mol K)` },
      { tex: t`\Delta G^\ddagger = \Delta H^\ddagger-T\Delta S^\ddagger`, label: 'Height and width of the pass both count', vars: t`$\Delta H^\ddagger$: activation enthalpy (J/mol); $\Delta S^\ddagger$: activation entropy (J/(mol K))` },
      { tex: t`k = A\,e^{-E_a/RT}`, label: 'The Arrhenius equation, the experimental summary of the same behaviour', vars: t`$A$: pre-exponential factor (same units as $k$); $E_a$: activation energy (J/mol)` },
    ],
    misconception: t`A transition state is not a short-lived compound you could bottle if you were quick. It is the top of a barrier, and any nudge along the path sends it downhill. An intermediate is different: it sits in a small valley of its own and can sometimes be isolated.`,
    quiz: [
      {
        q: t`At 298 K a catalyst lowers the activation free energy by 11.4 kJ/mol. By what factor does the rate rise? ($RT=2.48$ kJ/mol.)`,
        choices: [t`About 5`, t`About 11`, t`About 100`, t`About $10^5$`],
        answer: 2,
        why: t`$e^{11.4/2.48}=e^{4.6}\approx100$. A handy rule: at room temperature each 5.7 kJ/mol is worth a factor of 10. The factor 5 comes from forgetting to take the exponential.`,
      },
      {
        q: t`Replacing a particular C-H with C-D slows a reaction by a factor of 6. What is the best conclusion?`,
        choices: [t`That bond is being broken in the rate-limiting step`, t`Deuterium makes the molecule too heavy to collide often`, t`The reaction does not involve that bond`, t`The C-D bond has a much stiffer force constant`],
        answer: 0,
        why: t`The lower zero-point energy of C-D matters for the rate only if the bond is being lost at the pass. The slight change in total mass alters collision rates by a few percent at most, and the force constant is the same.`,
      },
      {
        q: t`Two single-molecule reactions have the same activation enthalpy. Reaction P goes through a rigid ring-shaped transition state; reaction Q goes through a loose, partly broken one. Which is faster?`,
        choices: [t`P, because an ordered transition state is more efficient`, t`Q, because its activation entropy is higher`, t`They are equally fast, since the barriers match`, t`P at low temperature and Q at high temperature`],
        answer: 1,
        why: t`More accessible states at the pass mean a larger $\Delta S^\ddagger$ and a lower $\Delta G^\ddagger$ at every temperature. With equal enthalpies the ratio of rates is simply $e^{\Delta\Delta S^\ddagger/R}$.`,
      },
    ],
    leadsTo: t`Catalysts work by offering a different pass, the theme of surface chemistry. Computing the height of a pass to useful accuracy is one of the main jobs of electronic-structure theory.`,
  },

  'electronic-structure': {
    hook: t`New battery materials and drug candidates are now routinely screened on a computer before anyone makes them, using approximations to one equation that cannot be solved directly.`,
    summary: t`The Schrödinger equation for the electrons in a molecule is known exactly, but its solution depends on three coordinates per electron and becomes unmanageable at once. Practical methods differ in what they give up. Hartree-Fock lets each electron feel only the average of the others; correlated methods put the missing avoidance back, at steeply rising cost. Density functional theory works with the electron density, a function of just three coordinates, and pushes the difficulty into one unknown term.`,
    concepts: [
      { title: 'The size problem', body: t`Store the wave function of water's 10 electrons on a coarse grid of 10 points per coordinate and you need $10^{30}$ numbers. No computer will ever hold that, so approximation is forced.` },
      { title: 'Hartree-Fock', body: t`Assume one antisymmetrized product of orbitals and find the best one. Each electron moves in the average field of the rest, which depends on the orbitals, so you iterate until nothing changes.` },
      { title: 'Correlation energy', body: t`Real electrons dodge each other moment by moment. In water the energy this saves is only 0.5% of the total, yet it is about as large as the energy holding the molecule together.` },
      { title: 'Density functional theory', body: t`Hohenberg and Kohn proved in 1964 that the ground-state density determines everything about the ground state. Kohn and Sham turned this into equations no harder than Hartree-Fock, exact but for the exchange-correlation term.` },
      { title: 'Basis sets', body: t`Orbitals are built from a finite kit of simple functions, Gaussians on atoms or plane waves in crystals. In Hartree-Fock a bigger kit can only lower the energy, so you can check for convergence.` },
      { title: 'Accuracy against cost', body: t`Chemists aim for 1 kcal/mol (4.2 kJ/mol), since that changes a room-temperature rate by a factor of 5. The method known as CCSD(T) often gets there, but doubling the molecule makes it about 128 times slower.` },
    ],
    equations: [
      { tex: t`\hat H = -\sum_i\frac{\hbar^2\nabla_i^2}{2m_e}-\sum_{i,A}\frac{Z_Ae^2}{4\pi\epsilon_0r_{iA}}+\sum_{i<j}\frac{e^2}{4\pi\epsilon_0r_{ij}}`, label: 'The electronic Hamiltonian; the last term couples every electron to every other', vars: t`$i,j$: electrons; $A$: nuclei, held fixed, with charge number $Z_A$; $r$: distances (m); $m_e$: electron mass (kg); nuclear repulsion adds a constant` },
      { tex: t`\left[-\frac{\hbar^2\nabla^2}{2m_e}+v_{\rm ext}+v_{\rm H}[n]+v_{\rm xc}[n]\right]\phi_i=\epsilon_i\phi_i, \qquad n=\sum_{i\,\rm occ}|\phi_i|^2`, label: 'Kohn-Sham equations: fictitious independent electrons with the true density', vars: t`$n(\mathbf r)$: density (m$^{-3}$); $v_{\rm ext}$: attraction to nuclei, $v_{\rm H}$: average repulsion, $v_{\rm xc}$: exchange-correlation potential (all J); $\phi_i$: orbitals` },
      { tex: t`E_{\rm corr} = E_{\rm exact}-E_{\rm HF} < 0`, label: 'What Hartree-Fock misses, by definition', vars: t`$E_{\rm HF}$: Hartree-Fock energy in a complete basis (J); $E_{\rm exact}$: exact non-relativistic energy (J)` },
    ],
    misconception: t`The gap between the highest filled and lowest empty Kohn-Sham levels is not the true energy gap. Common functionals give silicon about 0.6 eV where experiment gives 1.1 to 1.2 eV. The orbitals belong to a fictitious system designed to get the density and total energy right.`,
    quiz: [
      {
        q: t`Suppose you do a Hartree-Fock calculation with a perfect, infinitely large basis set. How does the energy compare with the exact non-relativistic answer?`,
        choices: [t`It is exact, because the basis is complete`, t`It is lower, because electrons are treated as if independent`, t`It may fall on either side`, t`It is higher, because electrons feel only each other's average`],
        answer: 3,
        why: t`Hartree-Fock is variational, so it lies above the exact energy, and the complete basis removes only the basis error. The remaining gap is, by definition, the correlation energy.`,
      },
      {
        q: t`In a practical density functional calculation of a ground state, where does the unavoidable approximation in principle enter?`,
        choices: [t`In the claim that the density determines the energy`, t`In the exchange-correlation functional`, t`In ignoring the Pauli principle`, t`In treating the nuclei as spread-out charges`],
        answer: 1,
        why: t`The theorem linking density to energy is exact. The functional that carries it out is not known in usable form, so we use models of it. Pauli is respected through the orbitals.`,
      },
      {
        q: t`A method's cost grows as the 7th power of molecule size. A calculation takes 1 hour. How long would a molecule three times larger take?`,
        choices: [t`About 3 months`, t`About 21 hours`, t`About 3 hours`, t`About a century`],
        answer: 0,
        why: t`$3^7=2187$ hours, or 91 days. This is why cheap methods such as density functional theory dominate for large systems, and why linear-scaling variants are sought.`,
      },
    ],
    leadsTo: t`These tools predict catalysts, band structures and spectra. Molecules and solids with strongly correlated electrons remain hard and are a hoped-for use of quantum computers. The line is moving, though: in 2026 the ground-state energy of a standard model of the iron-sulfur cluster that fixes nitrogen, long a showcase for quantum computing, was estimated to chemical accuracy on ordinary computers. How the cluster does its chemistry is still open.`,
  },

  'surfaces-catalysis': {
    hook: t`About half the nitrogen in your body was probably fixed on the surface of an iron catalyst in a fertilizer plant.`,
    summary: t`Atoms at a surface have missing neighbours, so they are ready to bind things that arrive from outside. Molecules that stick can have their bonds loosened, meet partners and leave as something new, while the surface is ready to start again. A good catalyst holds its guests neither too tightly nor too loosely. Because only the outer atoms take part, catalysts are made as particles a few nanometres across, where a large share of the atoms are on the outside.`,
    concepts: [
      { title: 'Two kinds of sticking', body: t`Physisorption is weak van der Waals attraction, some 10 to 40 kJ/mol. Chemisorption forms real bonds, often over 100 kJ/mol, and can pull a molecule apart.` },
      { title: 'Coverage', body: t`Langmuir pictured a fixed number of sites, each holding one molecule. Coverage rises in proportion to pressure at first, then saturates once most sites are taken.` },
      { title: 'The Sabatier principle', body: t`Bind too weakly and nothing stays long enough to react; bind too strongly and products never leave. Plot activity against binding strength and you get a volcano with the best catalysts near the peak.` },
      { title: 'Making ammonia', body: t`The slow step of the Haber-Bosch process is splitting N$_2$ on iron. It feeds a large part of humanity and uses somewhere between 1 and 2% of the world's energy.` },
      { title: 'Mostly surface', body: t`A cube with 10 atoms along each edge has 1000 atoms, and 488 of them are on the outside. Edges and corners, with the fewest neighbours, are often the most active places.` },
      { title: 'Seeing the surface', body: t`Scanning tunnelling microscopes image single atoms, and electron spectroscopies identify what is stuck there. They need ultrahigh vacuum, so carrying results over to a reactor at 200 atmospheres takes care.` },
    ],
    equations: [
      { tex: t`\theta = \frac{Kp}{1+Kp}`, label: 'The Langmuir isotherm: fraction of sites occupied at a given pressure', vars: t`$\theta$: coverage (0 to 1); $K$: adsorption equilibrium constant (Pa$^{-1}$); $p$: gas pressure (Pa); assumes identical sites and no interaction between neighbours` },
      { tex: t`r = k\,\theta_A\theta_B = \frac{k\,K_Ap_A\,K_Bp_B}{(1+K_Ap_A+K_Bp_B)^2}`, label: 'Rate when A and B must both be adsorbed and compete for sites', vars: t`$r$: rate per site (s$^{-1}$); $k$: surface rate constant (s$^{-1}$); $K_A,K_B$ (Pa$^{-1}$); $p_A,p_B$ (Pa)` },
      { tex: t`\Delta G_{\rm ads} = \Delta H_{\rm ads}-T\Delta S_{\rm ads}`, label: 'Sticking releases heat but costs entropy, so it weakens on heating', vars: t`$\Delta H_{\rm ads}$: heat of adsorption (J/mol), usually negative; $\Delta S_{\rm ads}$: entropy change (J/(mol K)), negative because the gas loses freedom` },
    ],
    misconception: t`A catalyst does not shift an equilibrium or make an uphill reaction go. It speeds up forward and reverse by the same factor, so the end point is unchanged. Haber's process still needs high pressure, because heat, required for speed, pushes the equilibrium back towards nitrogen and hydrogen.`,
    quiz: [
      {
        q: t`A surface that follows the Langmuir isotherm is 95% covered. You double the gas pressure. What is the new coverage?`,
        choices: [t`100%`, t`190%`, t`About 97%`, t`95%`],
        answer: 2,
        why: t`95% means $Kp=19$. Doubling gives $38/39=97.4\%$. Near saturation there are few free sites left, so extra pressure achieves little.`,
      },
      {
        q: t`A metal binds nitrogen atoms far more strongly than iron does. How good is it likely to be at making ammonia?`,
        choices: [t`Better, because it splits N$_2$ more easily than iron`, t`Worse, because nitrogen atoms block the sites`, t`The same, because catalysts do not affect energies`, t`Better, but only at low temperature`],
        answer: 1,
        why: t`Splitting N$_2$ would be easy, but adding hydrogen to release NH$_3$ becomes the bottleneck. This is the over-binding side of the volcano.`,
      },
      {
        q: t`In A + B $\to$ product, A and B compete for the same sites. With B's pressure fixed, you keep raising the pressure of A. What happens to the rate?`,
        choices: [t`It rises steadily in proportion`, t`It rises and then levels off at a maximum`, t`It does not change, since B is what limits it`, t`It rises, then falls again`],
        answer: 3,
        why: t`At first more A means more encounters. Eventually A crowds B off the surface, and the denominator, squared, wins. Carbon monoxide poisoning a car's cold catalytic converter is an everyday example.`,
      },
    ],
    leadsTo: t`Crystal structure and energy bands explain which metals bind strongly and why. Designing catalysts for clean hydrogen, for turning CO$_2$ into fuel and for making ammonia at mild conditions is active research.`,
  },
} satisfies GalaxyContent
