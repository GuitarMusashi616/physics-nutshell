import type { GalaxyContent } from '../data/types'

const r = String.raw

export default {
  'atomic-structure': {
    hook: r`A sodium street lamp glows one particular yellow because electrons in an atom may only have certain energies.`,
    summary: r`An atom is a tiny, heavy nucleus of protons and neutrons surrounded by a cloud of electrons that takes up nearly all the space. The number of protons decides which element it is; the outer electrons decide how it behaves. Electrons fill shells and subshells from the lowest energy up, at most two to an orbital, and that filling order is the source of the periodic table.`,
    concepts: [
      { title: 'Mostly empty space', body: r`The nucleus is around 1/100,000 of the atom's width yet holds more than 99.9% of the mass. If the atom were a stadium, the nucleus would be a pea at the centre.` },
      { title: 'Protons, neutrons, isotopes', body: r`Carbon always has 6 protons. Carbon-12 and carbon-14 differ by two neutrons, which changes the mass and the stability of the nucleus but hardly affects the chemistry.` },
      { title: 'Shells and subshells', body: r`Shell $n$ has $n$ subshells: the first has only s, the second s and p, the third s, p and d. The s, p, d and f subshells have room for 2, 6, 10 and 14 electrons. An orbital is a region where the electron is likely to be found, not a track it follows.` },
      { title: 'Filling rules', body: r`Take the lowest energy first; allow at most two electrons per orbital, with opposite spins; and spread out over orbitals of equal energy before pairing up. Nitrogen is $1s^2\,2s^2\,2p^3$ with three unpaired electrons.` },
      { title: 'Light from jumps', body: r`An electron that drops to a lower level gives off a photon carrying exactly the energy difference. Each element therefore has its own set of colours, a fingerprint you can read across a room or a galaxy.` },
      { title: 'Photoelectron spectra', body: r`Hit atoms with energetic photons and measure how much energy it takes to remove each electron. The peaks line up with subshells, and their heights count the electrons in them.` },
    ],
    equations: [
      { tex: r`E = h\nu = \frac{hc}{\lambda}`, label: r`Energy of a photon from its frequency or wavelength`, vars: r`$h = 6.626\times10^{-34}$ J s; $\nu$: frequency (Hz); $c = 2.998\times10^8$ m/s; $\lambda$: wavelength (m)` },
      { tex: r`E_n = -\frac{13.6\ \text{eV}}{n^2}`, label: r`Energy levels of hydrogen; other atoms are not this simple`, vars: r`$n$: 1, 2, 3...; 1 eV = $1.602\times10^{-19}$ J; negative means bound` },
      { tex: r`\bar m = \sum_i f_i m_i`, label: r`The atomic mass in the periodic table is a weighted average over isotopes`, vars: r`$f_i$: fraction of atoms that are isotope $i$; $m_i$: its mass (u)` },
    ],
    misconception: r`"Electrons orbit the nucleus like planets." An orbiting charge would radiate its energy and spiral in within a fraction of a nanosecond. The electron is better described as a standing wave spread around the nucleus, with only certain patterns allowed.`,
    quiz: [
      { q: r`Chlorine has two stable isotopes, of mass close to 35 and 37, and an average atomic mass of 35.45. Roughly what fraction of chlorine atoms are chlorine-35?`, choices: ['One quarter', 'One half', 'Three quarters', 'Nearly all'], answer: 2, why: r`An even mix would average 36. The average is about a quarter of the way from 35 to 37, so about three quarters of the atoms must be the lighter kind.` },
      { q: r`Which electron jump in hydrogen gives off light of the shortest wavelength?`, choices: [r`$n = 2$ to $n = 1$`, r`$n = 6$ to $n = 2$`, r`$n = 3$ to $n = 2$`, r`$n = 6$ to $n = 3$`], answer: 0, why: r`Shortest wavelength means largest energy. From 2 to 1 releases 10.2 eV, while even 6 to 2 releases only 3.0 eV, because the levels crowd together higher up. A bigger change in $n$ is not a bigger change in energy.` },
      { q: r`An iron atom is $[\text{Ar}]\,4s^2\,3d^6$. What is the configuration of the $\text{Fe}^{2+}$ ion?`, choices: [r`$[\text{Ar}]\,4s^2\,3d^4$`, r`$[\text{Ar}]\,4s^1\,3d^5$`, r`$[\text{Ar}]\,4s^2\,3d^6$`, r`$[\text{Ar}]\,3d^6$`], answer: 3, why: r`Transition metals lose their outermost electrons, the 4s ones, first. "Last in, first out" suggests removing from 3d, but once the d electrons are in place the 4s electrons are the easiest to remove.` },
    ],
    leadsTo: r`The Periodic Table turns filling order into chemistry. Spectra & the Bohr Atom and The Hydrogen Atom explain where the energy levels come from.`,
  },

  'periodic-trends': {
    hook: r`Sodium bursts into flame on water and neon reacts with nothing at all, and the difference between them is one proton and one electron.`,
    summary: r`Elements in the same column have the same number of outer electrons and so behave alike. Across a row, each extra proton pulls harder on electrons in the same shell, so atoms shrink and hold their electrons more tightly. Down a column, the outer electrons sit in larger shells behind more inner ones, so atoms grow and lose electrons more easily. Most chemistry follows from those two directions.`,
    concepts: [
      { title: 'Effective nuclear charge', body: r`Inner electrons hide part of the nucleus from the outer ones. Sodium's outer electron feels a charge of roughly +2.5 rather than +11, while chlorine's feel about +6.` },
      { title: 'Atomic size', body: r`Atoms shrink from left to right and grow from top to bottom. Sodium is nearly twice the width of chlorine, even though chlorine has six more electrons.` },
      { title: 'Ionization energy', body: r`This is the cost of removing one electron. It rises across a row and falls down a column, with a huge jump once you start to break into a filled inner shell.` },
      { title: 'Electronegativity', body: r`How strongly an atom pulls on electrons it shares in a bond. Fluorine leads at 3.98 on the Pauling scale; caesium, at the opposite corner, has 0.79.` },
      { title: 'Ion sizes', body: r`Positive ions are smaller than their atoms, and negative ions are larger. Among ions with the same number of electrons, the one with more protons is smaller.` },
      { title: 'Families', body: r`Alkali metals give up one electron, halogens want one more, and noble gases have full outer shells. Knowing a column's outer electrons lets you predict its compounds.` },
    ],
    equations: [
      { tex: r`Z_{\text{eff}} \approx Z - S`, label: r`Nuclear charge as felt by an outer electron`, vars: r`$Z$: number of protons; $S$: shielding by the other electrons, mostly the inner ones` },
      { tex: r`F = \frac{k\,Z_{\text{eff}}\,e^2}{r^2}`, label: r`Rough pull on an outer electron: stronger with more charge, weaker with distance`, vars: r`$k = 8.99\times10^9$ N m²/C²; $e = 1.602\times10^{-19}$ C; $r$: distance from the nucleus (m)` },
      { tex: r`\text{X(g)} \to \text{X}^+\text{(g)} + e^-, \quad \Delta E = IE_1`, label: r`First ionization energy: the cost of removing the outermost electron from a gas atom`, vars: r`$IE_1$: energy per mole (kJ/mol); 496 for sodium, 2081 for neon` },
    ],
    misconception: r`"More electrons make a bigger atom." Across a row the opposite happens. The added electrons go into the same shell and shield each other poorly, while each added proton pulls the whole shell inwards.`,
    quiz: [
      { q: r`$\text{O}^{2-}$, $\text{F}^-$, $\text{Na}^+$ and $\text{Mg}^{2+}$ all have 10 electrons. Which is the largest?`, choices: [r`$\text{Mg}^{2+}$`, r`$\text{O}^{2-}$`, r`$\text{Na}^+$`, 'They are the same size'], answer: 1, why: r`With the same electrons, size is decided by how many protons pull on them. Oxygen has only 8, against 12 for magnesium, so its cloud is the loosest.` },
      { q: r`An element's first five ionization energies are 578, 1817, 2745, 11577 and 14842 kJ/mol. How many outer electrons does it have?`, choices: ['1', '2', '4', '3'], answer: 3, why: r`The first three rise steadily, then the fourth jumps by a factor of 4: that electron comes from a filled inner shell. The element is aluminium.` },
      { q: r`Ionization energy generally rises across a row, yet oxygen's is slightly lower than nitrogen's. Why?`, choices: ["Two electrons share one of oxygen's 2p orbitals and repel", 'Oxygen has fewer protons than nitrogen', "Oxygen's outer electrons are in a higher shell", "Oxygen's nucleus is better shielded by its neutrons"], answer: 0, why: r`Nitrogen has one electron in each 2p orbital. Oxygen's fourth 2p electron must pair up, and the repulsion makes it easier to remove. Neutrons have no charge and shield nothing.` },
    ],
    leadsTo: r`Chemical Bonding uses electronegativity to sort bonds. Spin & Many-Electron Atoms explains shells and shielding from quantum mechanics.`,
  },

  'chemical-bonds': {
    hook: r`Diamond and graphite are both pure carbon; only the way the atoms are bonded makes one the hardest natural material and the other soft enough to write with.`,
    summary: r`Atoms bond because the bonded arrangement has lower energy than the separate atoms. In ionic compounds electrons are transferred, and the resulting ions attract; in covalent ones, electrons are shared between nuclei; in metals, they are shared among all the atoms at once. The difference in electronegativity tells you roughly where a bond lies between equal sharing and full transfer.`,
    concepts: [
      { title: 'Ionic', body: r`Table salt is a lattice in which each ion is surrounded by six of the opposite charge, with no separate NaCl molecules. Strong attraction in every direction gives high melting points, 801 °C in this case.` },
      { title: 'Covalent', body: r`Two nuclei are both attracted to the electrons between them. The bond length is where attraction and repulsion balance, 74 pm for hydrogen.` },
      { title: 'Metallic', body: r`Outer electrons wander through the whole crystal. They carry current and heat, and because no bond is tied to one direction, metals bend rather than shatter.` },
      { title: 'Bond order', body: r`More shared pairs make a shorter, stronger bond. Between carbons, a single bond takes about 350 kJ/mol to break, a double about 610 and a triple about 840.` },
      { title: 'Lewis structures', body: r`Count the outer electrons, connect the atoms, then complete the octets, making multiple bonds if you run short. Hydrogen stops at two electrons; elements from the third row down can appear with more than eight.` },
      { title: 'Resonance', body: r`When two or more Lewis structures fit, the real molecule is a single blend of them. Both bonds in ozone are the same length, between single and double; they do not flip back and forth.` },
    ],
    equations: [
      { tex: r`U = \frac{k\,q_1q_2}{r}`, label: r`Energy of two ions: larger charges and smaller ions bind more tightly`, vars: r`$U$: energy (J), negative for opposite charges; $k = 8.99\times10^9$ N m²/C²; $q_1, q_2$: charges (C); $r$: distance between ion centres (m)` },
      { tex: r`\text{FC} = V - N - \tfrac12B`, label: r`Formal charge, for choosing among Lewis structures: closest to zero is best`, vars: r`$V$: outer electrons of the free atom; $N$: electrons in lone pairs on it; $B$: electrons in its bonds` },
      { tex: r`\text{bond order} = \frac{\text{shared pairs}}{\text{bond positions}}`, label: r`Average bond order when resonance spreads the electrons`, vars: r`For ozone: 3 pairs over 2 positions gives 1.5` },
    ],
    misconception: r`"Breaking bonds releases energy." It always costs energy. When a fuel burns, energy is released because the new bonds, in water and carbon dioxide, are stronger than the ones that had to be broken.`,
    quiz: [
      { q: r`Which of these has the highest melting point?`, choices: ['NaCl', 'KBr', 'MgO', 'NaF'], answer: 2, why: r`Magnesium oxide pairs ions with charges of 2+ and 2-, so the product of charges is four times that of the others, and the ions are small. It melts near 2,850 °C, against 801 °C for NaCl.` },
      { q: r`A white solid melts at 770 °C. It does not conduct electricity as a solid but does when molten. What kind of solid is it?`, choices: ['Ionic', 'Metallic', 'Molecular', 'Covalent network'], answer: 0, why: r`The charges are there but locked in place until the solid melts. A metal would conduct when solid, a molecular solid would melt at a far lower temperature, and network solids such as quartz have no ions to set free.` },
      { q: r`The nitrate ion $\text{NO}_3^-$ is drawn with one double and two single bonds. What do measurements show?`, choices: ['One short bond and two long ones', 'Bonds that switch between long and short', 'Three bonds as long as a normal single bond', 'Three equal bonds, between single and double in length'], answer: 3, why: r`The three resonance structures differ only in where the double bond is drawn, and the ion is one blend of all three. The bond order is $4/3$. Nothing alternates; the drawing is what falls short.` },
    ],
    leadsTo: r`Molecular Shape & Polarity adds the third dimension. Molecular Orbitals explains bonding from quantum mechanics, and Energy Bands is what bonding becomes with $10^{23}$ atoms.`,
  },

  'molecular-geometry': {
    hook: r`Water molecules are bent and carbon dioxide molecules are straight, which is a large part of why one fills oceans and the other fizzes out of your drink.`,
    summary: r`Pairs of outer electrons repel, so they spread as far apart as they can around a central atom, and that sets the shape. Bonds and lone pairs both take up room, but the shape is named after the atoms alone. The shape in turn decides whether the pulls of polar bonds cancel or add up to make the whole molecule polar.`,
    concepts: [
      { title: 'Count electron domains', body: r`Each single, double or triple bond counts once, and so does each lone pair. Two domains go opposite each other, three make a flat triangle, four a tetrahedron at 109.5°.` },
      { title: 'Lone pairs push harder', body: r`They are held by one nucleus, not two, and spread wider. From methane to ammonia to water, the angle closes from 109.5° to 107° to 104.5°.` },
      { title: 'Five and six domains', body: r`Five make a trigonal bipyramid, six an octahedron. Xenon tetrafluoride has six domains, two of them lone pairs on opposite sides, which leaves the four fluorines in a square.` },
      { title: 'Polar or not', body: r`Add the bond dipoles as vectors. In carbon tetrachloride four polar bonds cancel by symmetry; swap one chlorine for hydrogen and they no longer do.` },
      { title: 'Hybrid orbitals', body: r`Mixing one s and three p orbitals gives four equal $sp^3$ orbitals pointing to the corners of a tetrahedron. Two domains need $sp$, three need $sp^2$.` },
      { title: 'Sigma and pi bonds', body: r`The first bond between two atoms lies along the line joining them (sigma); further ones sit above and below it (pi). A pi bond breaks if you twist it, so double bonds do not rotate freely.` },
    ],
    equations: [
      { tex: r`\text{domains} = \text{atoms bonded} + \text{lone pairs}`, label: r`The count that decides the arrangement around a central atom`, vars: r`Lone pairs: those on the central atom only; a double or triple bond still counts as one bonded atom` },
      { tex: r`\vec\mu = \sum_i q_i\vec r_i`, label: r`Dipole moment: how far apart the positive and negative charge sit`, vars: r`$\vec\mu$: dipole moment (C m), often in debye, 1 D = $3.336\times10^{-30}$ C m; $q_i$: charges (C); $\vec r_i$: positions (m)` },
      { tex: r`\cos\theta = -\tfrac13 \;\Rightarrow\; \theta = 109.5°`, label: r`Angle between any two bonds of a perfect tetrahedron`, vars: r`$\theta$: bond angle` },
    ],
    misconception: r`"A molecule with polar bonds must be polar." The bonds in carbon dioxide are strongly polar, but they point in opposite directions along a straight line and cancel exactly. Shape matters as much as the bonds do.`,
    quiz: [
      { q: r`Which of these molecules is nonpolar even though its bonds are polar?`, choices: [r`$\text{NH}_3$`, r`$\text{BF}_3$`, r`$\text{H}_2\text{O}$`, r`$\text{CHCl}_3$`], answer: 1, why: r`Boron has three bonds and no lone pair, so $\text{BF}_3$ is a flat, symmetric triangle and the dipoles cancel. $\text{NH}_3$ has the same number of bonds, but its lone pair pushes it into a lopsided pyramid.` },
      { q: r`Ammonia, $\text{NH}_3$, picks up a proton to become $\text{NH}_4^+$. What happens to the H-N-H angle?`, choices: ['It falls slightly, as there is more crowding', 'It stays the same, with four domains in both', 'It becomes 90°', 'It rises slightly'], answer: 3, why: r`The lone pair turns into a bonding pair, which takes up less room, so the angle opens from 107° to the full 109.5°. The number of domains is indeed still four, but they are now all alike.` },
      { q: r`Sulfur dioxide, $\text{SO}_2$, is bent while carbon dioxide, $\text{CO}_2$, is linear. What accounts for the difference?`, choices: ['A lone pair on the sulfur atom', 'Sulfur is heavier than carbon', 'Sulfur forms only single bonds', 'Lone pairs on the oxygen atoms'], answer: 0, why: r`Sulfur has six outer electrons, two more than carbon, and they stay as a lone pair that takes a third position around it. Both molecules have lone pairs on oxygen, so those cannot explain it.` },
    ],
    leadsTo: r`Intermolecular Forces & States builds on polarity. Molecular Spectroscopy measures shapes from the way molecules turn and vibrate, and Molecular Orbitals explains where this picture breaks down.`,
  },

  'intermolecular-forces': {
    hook: r`By the trend of its relatives, water ought to boil around -80 °C; hydrogen bonds are why there is any liquid water on Earth.`,
    summary: r`Molecules attract each other far more weakly than atoms within them do, and those weak forces decide whether a substance is a gas, a liquid or a solid. All molecules feel dispersion forces, which grow with size; polar ones add dipole attraction, and those with hydrogen bound to N, O or F form hydrogen bonds. Boiling, evaporation and surface tension all measure how hard it is to pull molecules apart.`,
    concepts: [
      { title: 'Dispersion forces', body: r`Electrons slosh, making brief lopsided charges that induce matching ones next door. Larger clouds slosh more easily, which is why chlorine is a gas, bromine a liquid and iodine a solid.` },
      { title: 'Dipole attraction', body: r`Polar molecules line up positive end to negative end. For small molecules of similar mass this raises the boiling point noticeably, by tens of degrees.` },
      { title: 'Hydrogen bonds', body: r`A hydrogen on N, O or F is left almost bare and is drawn to a lone pair on a neighbour. The energy is around 20 kJ/mol, a few percent of the O-H bond within the molecule.` },
      { title: 'Vapour pressure', body: r`Molecules at the surface with enough energy escape, more of them when it is warm. A liquid boils when its vapour pressure equals the pressure around it, so water boils near 70 °C on Everest.` },
      { title: 'Phase diagrams', body: r`A map of pressure against temperature shows which phase is stable. Carbon dioxide's triple point is at 5.1 atm, so at ordinary pressure dry ice goes straight to gas.` },
      { title: 'Ice floats', body: r`Hydrogen bonds hold ice in an open framework, about 8% less dense than liquid water. Squeezing ice therefore favours melting, the reverse of most substances.` },
    ],
    equations: [
      { tex: r`U(r) \propto -\frac1{r^6}`, label: r`Dispersion attraction: very short-ranged`, vars: r`$U$: energy of a pair of molecules (J); $r$: distance between them (m)` },
      { tex: r`\ln\frac{P_2}{P_1} = -\frac{\Delta H_{\text{vap}}}{R}\left(\frac1{T_2} - \frac1{T_1}\right)`, label: r`How vapour pressure climbs with temperature (Clausius-Clapeyron)`, vars: r`$P$: vapour pressure (any unit, same for both); $\Delta H_{\text{vap}}$: enthalpy of vaporization (J/mol), 40,700 for water at 100 °C; $R = 8.314$ J/(mol K); $T$: temperature (K)` },
    ],
    misconception: r`"The bubbles in boiling water are hydrogen and oxygen." They are water vapour. Boiling separates molecules from each other and leaves the O-H bonds intact, since those need more than ten times as much energy to break.`,
    quiz: [
      { q: r`Pentane and neopentane both have the formula $\text{C}_5\text{H}_{12}$. Pentane is a chain and boils at 36 °C; neopentane is nearly a ball and boils at 10 °C. Why the difference?`, choices: ['Pentane is heavier', 'Pentane forms hydrogen bonds', 'Chains touch over a larger area', 'Neopentane has weaker C-H bonds'], answer: 2, why: r`Both are nonpolar with equal masses, so only dispersion forces act. Long molecules lie alongside each other with more contact. C-H bonds neither make hydrogen bonds nor break on boiling.` },
      { q: r`Iodine is a solid at room temperature and chlorine is a gas. What does this show?`, choices: ['Iodine molecules attract each other more strongly', 'The I-I bond is stronger than the Cl-Cl bond', 'Iodine is a polar molecule', 'Iodine atoms are linked in a network'], answer: 0, why: r`Iodine's large electron cloud is easily distorted, so its dispersion forces are strong. The bond within the molecule is actually weaker than chlorine's, 151 against 243 kJ/mol, and it is not broken by melting.` },
      { q: r`Pasta takes longer to cook on a high mountain. What is the best explanation?`, choices: ['The air is colder, so heat leaks from the pan', 'Water needs more energy to boil at altitude', 'There is less oxygen for cooking', 'Water boils at a lower temperature there'], answer: 3, why: r`With less air pressing down, the vapour pressure matches it at a lower temperature, near 90 °C at 3,000 m. Boiling water cannot get any hotter than that, and cooking reactions slow down.` },
    ],
    leadsTo: r`Gases & Solutions applies this to what dissolves in what. Phase Transitions treats boiling and melting in general, and Crystal Structure & Diffraction looks at the solids.`,
  },

  stoichiometry: {
    hook: r`Burning a 50-litre tank of petrol puts about 115 kg of carbon dioxide into the air, three times the weight of the fuel.`,
    summary: r`Atoms are rearranged in a reaction, never made or lost, so a balanced equation is a recipe in numbers of molecules. The mole turns those numbers into amounts you can weigh: one mole of anything contains $6.022\times10^{23}$ particles and has a mass in grams equal to its formula mass. The ingredient that runs out first limits how much product you can make.`,
    concepts: [
      { title: 'The mole', body: r`It is a counting word, like dozen, for exactly $6.02214076\times10^{23}$ items. Eighteen grams of water, about a tablespoon, is one mole.` },
      { title: 'Balancing', body: r`Change only the numbers in front, never the small ones inside a formula. Writing $\text{H}_2\text{O}_2$ to fix the oxygen count changes water into hydrogen peroxide.` },
      { title: 'The route through moles', body: r`Grams to moles, use the ratio from the equation, moles back to grams. Ratios in the equation count particles, so they never apply to grams directly.` },
      { title: 'Limiting reactant', body: r`With 10 slices of bread and 3 of cheese you make 3 sandwiches with two slices each, and bread is left over. Divide moles available by the coefficient; the smallest result decides.` },
      { title: 'Yield', body: r`Real reactions lose material to side reactions and handling. Percent yield compares what you got with the most you could have got.` },
      { title: 'Redox', body: r`Many reactions move electrons: the substance that loses them is oxidized, and the one that gains them is reduced. Rusting, burning, breathing and batteries all belong here.` },
    ],
    equations: [
      { tex: r`n = \frac mM = \frac N{N_A}`, label: r`Moles from mass, or from number of particles`, vars: r`$n$: amount (mol); $m$: mass (g); $M$: molar mass (g/mol); $N$: number of particles; $N_A = 6.022\times10^{23}$ per mol` },
      { tex: r`a\,\text{A} + b\,\text{B}\to c\,\text{C}: \quad \frac{\Delta n_A}{a} = \frac{\Delta n_B}{b} = \frac{\Delta n_C}{c}`, label: r`Amounts used and made follow the coefficients`, vars: r`$\Delta n$: moles used up or produced, as positive amounts; $a, b, c$: coefficients of the balanced equation` },
      { tex: r`\text{percent yield} = \frac{\text{actual yield}}{\text{theoretical yield}}\times100\%`, label: r`How much of the possible product you collected`, vars: r`Theoretical yield: the amount set by the limiting reactant; both yields in the same unit` },
    ],
    misconception: r`"The limiting reactant is the one you have least of." It is the one that runs out first, which depends on the recipe. With 10 g of hydrogen and 40 g of oxygen it is the oxygen that runs out, although there is four times more of it by mass.`,
    quiz: [
      { q: r`For $2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$, you mix 4 g of hydrogen with 4 g of oxygen. How much water can form? (Molar masses: H$_2$ 2, O$_2$ 32, H$_2$O 18 g/mol.)`, choices: ['8 g', '4.5 g', '36 g', '2.25 g'], answer: 1, why: r`There are 2 mol of hydrogen but only 0.125 mol of oxygen, which makes 0.25 mol of water, or 4.5 g. Most of the hydrogen is left over. 36 g is what the hydrogen could make with unlimited oxygen.` },
      { q: r`Methane burns: $\text{CH}_4 + 2\text{O}_2 \to \text{CO}_2 + 2\text{H}_2\text{O}$. What mass of $\text{CO}_2$ comes from 16 g of methane? (C 12, H 1, O 16 g/mol.)`, choices: ['16 g', '12 g', '80 g', '44 g'], answer: 3, why: r`16 g is one mole of methane, which gives one mole of $\text{CO}_2$: $12 + 32 = 44$ g. It is heavier than the fuel because the oxygen came from the air. 80 g is the mass of all the products together.` },
      { q: r`A compound is 40.0% carbon, 6.7% hydrogen and 53.3% oxygen by mass, and its molar mass is 180 g/mol. What is its formula?`, choices: [r`$\text{C}_6\text{H}_{12}\text{O}_6$`, r`$\text{CH}_2\text{O}$`, r`$\text{C}_5\text{H}_8\text{O}_7$`, r`$\text{C}_3\text{H}_6\text{O}_3$`], answer: 0, why: r`100 g holds 3.33 mol C, 6.7 mol H and 3.33 mol O, a ratio of 1:2:1. That unit weighs 30 g/mol, and $180/30 = 6$ of them make the molecule. $\text{CH}_2\text{O}$ is only the simplest ratio.` },
    ],
    leadsTo: r`Gases & Solutions extends mole counting to volumes, and Thermochemistry attaches energy to the recipe. The same accounting returns for electrons in Free Energy & Electrochemistry.`,
  },

  'solutions-gases': {
    hook: r`Divers must rise slowly because nitrogen dissolved in their blood under pressure can come out as bubbles, just as carbon dioxide does from an opened bottle of soda.`,
    summary: r`Gas particles are so far apart that their identity hardly matters: the relation between volume, pressure and temperature depends only on how many moles there are. In a mixture each gas contributes its own share of the pressure. Solutions are counted by concentration, moles per litre, and some of their properties, such as freezing point, also depend mainly on how many particles are dissolved rather than which ones.`,
    concepts: [
      { title: 'Molar volume', body: r`One mole of any gas near ideal conditions fills 22.4 L at 0 °C and 1 atm. That is 2 g of hydrogen or 44 g of carbon dioxide, which is why carbon dioxide sinks in air.` },
      { title: 'Partial pressures', body: r`Each gas pushes as if it were alone. Air is 21% oxygen, so at 1 atm the oxygen supplies 0.21 atm, and on a high mountain the fraction is the same but the total is smaller.` },
      { title: 'Like dissolves like', body: r`Water surrounds ions and polar molecules and pulls them into solution. Oil cannot offer water a comparable attraction, so water molecules prefer each other and the oil is left out.` },
      { title: 'Diluting', body: r`Adding solvent changes the concentration, not the number of dissolved moles. Take 100 mL of 0.5 M up to 500 mL and you have 0.1 M.` },
      { title: "Henry's law", body: r`The amount of gas that dissolves is proportional to its pressure above the liquid. It also falls as the liquid warms, so warm soda goes flat and warm rivers hold less oxygen for fish.` },
      { title: 'Counting particles', body: r`Dissolved particles lower the freezing point and raise the boiling point, whatever they are. Road salt gives two ions per formula unit, and calcium chloride gives three.` },
    ],
    equations: [
      { tex: r`PV = nRT`, label: r`Ideal gas law, in chemists' units`, vars: r`$P$: pressure (atm); $V$: volume (L); $n$: moles; $R = 0.08206$ L atm/(mol K); $T$: temperature (K)` },
      { tex: r`P_A = x_AP_{\text{tot}}, \quad P_{\text{tot}} = \sum_iP_i`, label: r`Dalton's law of partial pressures`, vars: r`$P_A$: partial pressure of gas A; $x_A$: fraction of the moles that are A; $P_{\text{tot}}$: total pressure` },
      { tex: r`M_1V_1 = M_2V_2`, label: r`Dilution keeps the moles of solute fixed`, vars: r`$M$: molarity (mol/L); $V$: volume of solution (L); 1: before, 2: after` },
      { tex: r`\Delta T_f = iK_fm`, label: r`Freezing point drops with the number of dissolved particles`, vars: r`$\Delta T_f$: drop (°C); $i$: particles per formula unit; $K_f = 1.86$ °C kg/mol for water; $m$: moles of solute per kg of solvent; for dilute solutions` },
    ],
    misconception: r`"A heavier gas in the same bottle must have a higher pressure." At equal temperature, heavier molecules move more slowly, and the two effects cancel. Pressure depends on how many moles there are, not how many grams.`,
    quiz: [
      { q: r`A rigid tank holds 1 mol of helium and 3 mol of nitrogen at a total of 4 atm. All the helium leaks out at constant temperature. What is the pressure now?`, choices: ['4 atm', '1 atm', '3 atm', '3.8 atm'], answer: 2, why: r`Nitrogen made up 3/4 of the moles, so it always supplied 3 atm, and it still does. The answer 3.8 atm weights by mass instead of by moles.` },
      { q: r`Which solute, dissolved in 1 kg of water, lowers the freezing point most?`, choices: ['1.0 mol of glucose', '1.0 mol of NaCl', '1.5 mol of sucrose', r`1.0 mol of $\text{CaCl}_2$`], answer: 3, why: r`Count the particles: calcium chloride splits into 3 mol of ions, NaCl into 2, and the sugars do not split. The sucrose weighs by far the most, over 500 g, but mass is not what counts.` },
      { q: r`Under which conditions does nitrogen behave least like an ideal gas?`, choices: ['Low pressure and high temperature', 'High pressure and low temperature', 'Low pressure and low temperature', 'High pressure and high temperature'], answer: 1, why: r`The model ignores the size of the molecules and the attraction between them. Both matter most when molecules are packed close (high pressure) and moving slowly (low temperature).` },
    ],
    leadsTo: r`Reaction Kinetics follows how concentrations change in time, and Acids, Bases & Buffers is about one special solute. Boltzmann Statistics explains why all dilute gases follow the same law.`,
  },

  thermochemistry: {
    hook: r`An instant cold pack chills to near freezing with no power supply, because dissolving the salt inside it soaks up heat.`,
    summary: r`Every reaction breaks some bonds, which costs energy, and forms others, which releases it; the balance is the heat of reaction. At constant pressure that heat equals the change in enthalpy, $\Delta H$, negative when heat is given off. Enthalpy depends only on the starting and finishing states, so you can work out a reaction you cannot measure by adding up ones you can.`,
    concepts: [
      { title: 'Signs and sides', body: r`Take the chemicals as the system. Exothermic, $\Delta H < 0$: they lose energy and the surroundings warm up. Endothermic, $\Delta H > 0$: the beaker feels cold.` },
      { title: 'Calorimetry', body: r`Run the reaction in a known amount of water and read the thermometer. If 100 g of water warms by 10 °C, the reaction gave off about 4.2 kJ.` },
      { title: "Hess's law", body: r`Enthalpy change is the same by any route. Reverse a reaction and the sign flips; double it and the value doubles.` },
      { title: 'Enthalpies of formation', body: r`These are tabulated for making one mole of a compound from its elements in their usual forms, which count as zero. Any reaction's $\Delta H$ is products minus reactants.` },
      { title: 'Estimating from bonds', body: r`Add the energies of the bonds broken and subtract those formed. Table values are averages over many molecules, so expect an estimate, for gases only: often within about 10%, but worse when $\Delta H$ is small.` },
    ],
    equations: [
      { tex: r`q = mc\,\Delta T`, label: r`Heat absorbed by the water in a calorimeter`, vars: r`$q$: heat (J); $m$: mass (g); $c$: specific heat, 4.18 J/(g °C) for water; $\Delta T$: temperature rise (°C)` },
      { tex: r`\Delta H^\circ = \sum n\,\Delta H_f^\circ(\text{products}) - \sum n\,\Delta H_f^\circ(\text{reactants})`, label: r`Reaction enthalpy from tables`, vars: r`$\Delta H_f^\circ$: standard enthalpy of formation (kJ/mol); $n$: coefficient in the balanced equation` },
      { tex: r`\Delta H \approx \sum E(\text{bonds broken}) - \sum E(\text{bonds formed})`, label: r`Estimate from average bond energies, for gas reactions`, vars: r`$E$: bond energy (kJ/mol), always positive` },
    ],
    misconception: r`"Reactions that absorb heat cannot happen by themselves." Ice melts on a warm day and cold packs work the moment you squeeze them. Energy is only half of the story; the spreading out of matter and energy, entropy, can drive a process that takes in heat.`,
    quiz: [
      { q: r`Given $\text{H}_2 + \tfrac12\text{O}_2 \to \text{H}_2\text{O(l)}$ with $\Delta H = -286$ kJ, and $\text{H}_2\text{O(l)} \to \text{H}_2\text{O(g)}$ with $\Delta H = +44$ kJ, what is $\Delta H$ for making a mole of steam from hydrogen and oxygen?`, choices: [r`$-242$ kJ`, r`$-330$ kJ`, r`$+242$ kJ`, r`$-286$ kJ`], answer: 0, why: r`Add the two steps: $-286 + 44 = -242$ kJ. Less heat comes out because some was spent on turning the water to steam. $-330$ would be right if evaporation released heat.` },
      { q: r`A salt dissolves in a cup of water and the thermometer drops from 20 °C to 12 °C. Which is true of the dissolving?`, choices: ['It is exothermic, because the water lost heat', 'It is exothermic, because it happened by itself', r`It has $\Delta H = 0$, as no reaction took place`, 'It is endothermic, taking heat from the water'], answer: 3, why: r`The dissolving salt is the system, and it absorbed energy from the water around it, so $\Delta H > 0$. That the water lost heat is exactly what "endothermic" looks like from outside.` },
      { q: r`Bond energies are 436 kJ/mol for H-H, 243 for Cl-Cl and 431 for H-Cl. Estimate $\Delta H$ for $\text{H}_2 + \text{Cl}_2 \to 2\text{HCl}$.`, choices: [r`$+183$ kJ`, r`$-183$ kJ`, r`$+248$ kJ`, r`$-862$ kJ`], answer: 1, why: r`Broken: $436 + 243 = 679$ kJ. Formed: $2\times431 = 862$ kJ. Broken minus formed is $-183$ kJ. Forgetting that two HCl bonds form gives $+248$, the wrong sign as well as the wrong size.` },
    ],
    leadsTo: r`Chemical Equilibrium uses $\Delta H$ to predict the effect of heating. Free Energy & Electrochemistry combines enthalpy with entropy to say what actually happens, and Free Energy & Potentials generalizes the idea.`,
  },

  kinetics: {
    hook: r`Diamond ought to turn into graphite, and paper ought to burn in air; both sit there for years because being favourable is not the same as being fast.`,
    summary: r`Kinetics is about how fast reactions go and by what route. The rate law says how the rate depends on concentrations, and it has to be found by experiment, because it reflects the slowest step and not the overall equation. Molecules must collide with enough energy to get over a barrier, so heating speeds most reactions up steeply, and a catalyst helps by offering a lower pass.`,
    concepts: [
      { title: 'Rate laws', body: r`If doubling $[\text A]$ quadruples the rate, the reaction is second order in A. If it changes nothing, the reaction is zero order in A, as when a catalyst's surface is already full.` },
      { title: 'First-order decay', body: r`When the rate is proportional to what is left, the half-life stays the same throughout. Radioactive decay and the clearance of many medicines follow this curve.` },
      { title: 'Telling orders apart', body: r`Plot the data three ways. $[\text A]$ against time is straight for zero order, $\ln[\text A]$ for first, and $1/[\text A]$ for second.` },
      { title: 'Activation energy', body: r`Old bonds must stretch before new ones form, so there is an energy hill in between. Near room temperature, a barrier of about 50 kJ/mol makes the rate double for each 10 °C.` },
      { title: 'Mechanisms', body: r`Most reactions run in several simple steps, and the slowest is the bottleneck. A proposed mechanism must add up to the overall reaction and predict the measured rate law.` },
      { title: 'Catalysts', body: r`They open another route with a lower barrier and come out unchanged. Enzymes can speed reactions up by factors of millions or far more.` },
    ],
    equations: [
      { tex: r`\text{rate} = -\frac{d[\text A]}{dt} = k[\text A]^m[\text B]^n`, label: r`Rate law; the powers come from experiment (A has coefficient 1 here)`, vars: r`$[\text A], [\text B]$: concentrations (mol/L); $k$: rate constant, units depend on the orders; $m, n$: orders` },
      { tex: r`[\text A] = [\text A]_0e^{-kt}, \quad t_{1/2} = \frac{\ln2}{k}`, label: r`First-order reaction: exponential decay with a fixed half-life`, vars: r`$[\text A]_0$: starting concentration (mol/L); $k$: rate constant (1/s); $t$: time (s)` },
      { tex: r`\frac1{[\text A]} = \frac1{[\text A]_0} + kt`, label: r`Second-order reaction in one reactant`, vars: r`$k$: rate constant (L/(mol s))` },
      { tex: r`k = A\,e^{-E_a/RT}`, label: r`Arrhenius equation: rates climb steeply with temperature`, vars: r`$A$: frequency factor (same units as $k$); $E_a$: activation energy (J/mol); $R = 8.314$ J/(mol K); $T$: temperature (K)` },
    ],
    misconception: r`"Read the orders off the balanced equation." That works only for a single elementary step. The reaction $2\text{N}_2\text{O}_5 \to 4\text{NO}_2 + \text{O}_2$ turns out to be first order, not second, because of the way it proceeds.`,
    quiz: [
      { q: r`Doubling $[\text A]$ doubles the rate. Doubling both $[\text A]$ and $[\text B]$ makes the rate 8 times larger. What is the order in B?`, choices: ['0', '1', '2', '3'], answer: 2, why: r`Doubling A accounts for a factor of 2, so doubling B gives the remaining factor of 4, which is $2^2$. The overall order is 3.` },
      { q: r`Warming a reaction from 25 °C to 35 °C roughly doubles its rate. What is the main reason?`, choices: ['A larger share of collisions clears the barrier', 'Molecules collide twice as often', 'The activation energy is halved', 'The reaction releases more heat'], answer: 0, why: r`Molecular speeds, and so collision rates, rise by under 2%. The high-energy tail of the distribution grows far more, by the factor $e^{-E_a/RT}$. The barrier itself does not move.` },
      { q: r`You add a catalyst to a reversible reaction in a sealed flask. Compared with the same flask without it, at equilibrium there will be`, choices: ['more product', 'less product', 'more product if the reaction is exothermic', 'the same amount of product, reached sooner'], answer: 3, why: r`Lowering the pass helps traffic in both directions by the same factor. Equilibrium depends on the energies of the two sides, which the catalyst does not change.` },
    ],
    leadsTo: r`Chemical Equilibrium is where forward and reverse rates match. Reaction Rates & Transition States explains the barrier from molecular detail, and Surfaces, Catalysis & Materials shows how catalysts do their work.`,
  },

  equilibrium: {
    hook: r`Haemoglobin loads oxygen in your lungs and lets it go in your muscles, using one reversible reaction that shifts with the supply.`,
    summary: r`Most reactions can run both ways, and in a closed vessel they settle where the forward and reverse rates match. Concentrations then stop changing, though molecules go on reacting. The ratio of products to reactants at that point, each raised to the power of its coefficient, is a constant $K$ that depends only on temperature. Disturb the mixture and it reacts in whichever direction restores that ratio.`,
    concepts: [
      { title: 'Balanced, not stopped', body: r`Think of a busy shop with as many people entering as leaving. Label some atoms with a radioactive isotope at equilibrium and they still spread to both sides.` },
      { title: 'What K tells you', body: r`A large $K$, say $10^{10}$, means nearly all products; a tiny one means hardly any. It says nothing about how long it takes to get there.` },
      { title: 'Q against K', body: r`Put the present concentrations into the same expression and call it $Q$. If $Q < K$ the reaction moves forwards, if $Q > K$ backwards.` },
      { title: "Le Chatelier's principle", body: r`A system at equilibrium shifts so as to partly undo a change. Remove product and more forms; squeeze a gas mixture and it moves to the side with fewer gas molecules.` },
      { title: 'Temperature is special', body: r`Only temperature changes $K$ itself. Treat heat as a product of an exothermic reaction: warming pushes it back. Industry makes ammonia at 400 to 500 °C anyway, accepting less product to get it faster.` },
      { title: 'Solids stay out', body: r`Pure solids and liquids do not appear in $K$, because their concentration cannot change. For a barely soluble salt this leaves just the ions, as in $K_{sp} = [\text{Ag}^+][\text{Cl}^-]$.` },
    ],
    equations: [
      { tex: r`K_c = \frac{[\text C]^c[\text D]^d}{[\text A]^a[\text B]^b}`, label: r`Equilibrium constant for $a\text A + b\text B \rightleftharpoons c\text C + d\text D$`, vars: r`$[\;]$: concentrations at equilibrium, taken relative to 1 mol/L, so $K$ has no units; lower-case letters: coefficients` },
      { tex: r`K_p = K_c(RT)^{\Delta n}`, label: r`Converting between concentrations and gas pressures`, vars: r`$\Delta n$: moles of gas in products minus reactants; $R = 0.08206$ L atm/(mol K) for pressures in atm; $T$: temperature (K)` },
      { tex: r`\ln\frac{K_2}{K_1} = -\frac{\Delta H^\circ}{R}\left(\frac1{T_2} - \frac1{T_1}\right)`, label: r`How $K$ moves with temperature (van 't Hoff)`, vars: r`$\Delta H^\circ$: reaction enthalpy (J/mol), taken as constant; $R = 8.314$ J/(mol K); $T_1, T_2$: temperatures (K)` },
    ],
    misconception: r`"At equilibrium the amounts of reactants and products are equal." The rates are equal, not the amounts. With $K = 10^{10}$ the mixture is almost pure product and is still at equilibrium.`,
    quiz: [
      { q: r`For $\text N_2 + 3\text H_2 \rightleftharpoons 2\text{NH}_3$, $K_c = 0.50$ at some temperature. You mix all three gases at 1.0 mol/L each. What happens first?`, choices: ['Nothing, it is already at equilibrium', 'Ammonia breaks down', 'More ammonia forms', 'Ammonia forms only if a catalyst is present'], answer: 1, why: r`$Q = 1^2/(1\times1^3) = 1$, which is larger than 0.50, so the reaction runs backwards. Equal concentrations have no special meaning here.` },
      { q: r`$\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g)$ is at equilibrium in a closed container of fixed volume. You add more solid $\text{CaCO}_3$, taking up negligible space. What happens to the pressure of $\text{CO}_2$?`, choices: ['It rises', 'It falls', 'It rises, then returns to a lower value', 'It does not change'], answer: 3, why: r`The solids do not appear in the constant, so $K_p = P_{\text{CO}_2}$ and the pressure is fixed by temperature alone. More solid speeds the forward and reverse reactions alike.` },
      { q: r`A reaction releases heat. You raise the temperature. What happens to the equilibrium constant and to the time needed to reach equilibrium?`, choices: [r`$K$ falls, and it is reached sooner`, r`$K$ rises, and it is reached sooner`, r`$K$ falls, and it takes longer`, r`$K$ is unchanged, and it is reached sooner`], answer: 0, why: r`Heating favours the direction that absorbs heat, here the reverse, so $K$ drops. Both reactions still go faster. Making ammonia is a compromise between exactly these two effects.` },
    ],
    leadsTo: r`Acids, Bases & Buffers and Free Energy & Electrochemistry are both applications. Statistical Thermodynamics of Molecules calculates $K$ from the energy levels of the molecules alone.`,
  },

  'acids-bases': {
    hook: r`Your blood is held between pH 7.35 and 7.45, and a drift of a few tenths either way is a medical emergency.`,
    summary: r`An acid gives away a proton and a base takes one. The pH scale measures the hydrogen-ion concentration in powers of ten. A strong acid lets go of essentially all its protons in water, a weak one only of a small share, and that share is set by an equilibrium constant, $K_a$. Mix a weak acid with its partner base and you get a buffer, which soaks up added acid or base with little change in pH.`,
    concepts: [
      { title: 'Conjugate pairs', body: r`Take a proton from an acid and what is left is a base. The stronger the acid, the weaker that base: chloride, left over from HCl, hardly wants the proton back.` },
      { title: 'The pH scale', body: r`Each unit is a factor of ten. Lemon juice at pH 2 has 100,000 times the hydrogen ions of pure water at pH 7.` },
      { title: 'Water does both', body: r`Water molecules trade protons among themselves, so $[\text H^+][\text{OH}^-] = 10^{-14}$ at 25 °C in any dilute solution. Raise one and the other falls.` },
      { title: 'Strong is not concentrated', body: r`Strength is the fraction that splits up; concentration is how much you dissolved. Vinegar is a fairly concentrated solution of a weak acid: at 0.8 M, only about 0.5% is ionized.` },
      { title: 'Buffers', body: r`The weak acid deals with added base, and its partner deals with added acid. A buffer works best within about one pH unit of the acid's $pK_a$, where there is plenty of both.` },
      { title: 'Titration', body: r`Add base until it matches the acid mole for mole, and the pH jumps. Halfway there, half the acid has been converted and the pH equals $pK_a$, a neat way to measure it.` },
    ],
    equations: [
      { tex: r`\text{pH} = -\log_{10}[\text H^+]`, label: r`pH: each unit is a factor of ten`, vars: r`$[\text H^+]$: hydrogen-ion concentration, really $\text H_3\text O^+$ (mol/L)` },
      { tex: r`K_w = [\text H^+][\text{OH}^-] = 1.0\times10^{-14}`, label: r`Ion product of water at 25 °C; it grows with temperature`, vars: r`$[\text{OH}^-]$: hydroxide concentration (mol/L)` },
      { tex: r`K_a = \frac{[\text H^+][\text A^-]}{[\text{HA}]}, \quad pK_a = -\log_{10}K_a`, label: r`Strength of a weak acid`, vars: r`$[\text{HA}]$: intact acid; $[\text A^-]$: its conjugate base (mol/L at equilibrium)` },
      { tex: r`\text{pH} = pK_a + \log_{10}\frac{[\text A^-]}{[\text{HA}]}`, label: r`pH of a buffer (Henderson-Hasselbalch)`, vars: r`Holds when both concentrations are much larger than $[\text H^+]$ and $[\text{OH}^-]$` },
    ],
    misconception: r`"Neutralizing always gives pH 7." Only a strong acid with a strong base does. At the end of a titration of vinegar with sodium hydroxide, the solution contains acetate, a weak base, and its pH is near 9.`,
    quiz: [
      { q: r`You have 50 mL each of 0.1 M hydrochloric acid (strong) and 0.1 M acetic acid (weak). How much sodium hydroxide does each need for complete neutralization?`, choices: ['The hydrochloric acid needs more, as it has a lower pH', 'The acetic acid needs more, as it resists giving up protons', 'They need the same amount', 'The acetic acid needs about 1% as much'], answer: 2, why: r`Both contain 5 mmol of protons to give. As hydroxide removes the free ones, the weak acid keeps splitting until none is left. pH shows what is free now, not what is available in total.` },
      { q: r`Hydrochloric acid at pH 6 is diluted 100 times with pure water. What is the pH afterwards, at 25 °C?`, choices: ['8', 'Just under 7', '4', 'Exactly 6'], answer: 1, why: r`The acid now supplies only $10^{-8}$ mol/L, less than the $10^{-7}$ that water provides by itself. Diluting an acid can approach neutral but never make it a base.` },
      { q: r`A weak acid has $pK_a = 4.8$. You add enough strong base to convert exactly half of it. What is the pH?`, choices: ['4.8', '7.0', '2.4', '9.6'], answer: 0, why: r`With $[\text A^-] = [\text{HA}]$, the logarithm in the buffer equation is zero. The mixture is at its best as a buffer here and well short of the equivalence point.` },
    ],
    leadsTo: r`Free Energy & Electrochemistry links equilibrium constants to energy and voltage. Statistical Thermodynamics of Molecules explains where equilibrium constants come from.`,
  },

  electrochemistry: {
    hook: r`A battery is a chemical reaction split in two, so that the electrons have to go through your phone to get from one half to the other.`,
    summary: r`Free energy, $\Delta G = \Delta H - T\Delta S$, decides which way a reaction goes at constant temperature and pressure: downhill in $G$. If the reaction transfers electrons, you can separate the two halves and collect that free energy as electrical work, and the voltage measures how much there is per unit of charge. As the reactants are used up the voltage falls, and at equilibrium it is zero: the battery is flat.`,
    concepts: [
      { title: 'Two reasons to happen', body: r`A process is helped by releasing heat and by increasing entropy. Temperature sets the exchange rate between them, so ice melts above 0 °C and water freezes below it.` },
      { title: 'Galvanic cells', body: r`Zinc dissolves at one electrode (the anode, where oxidation occurs) and copper plates out at the other (the cathode). Electrons go through the wire, and ions through a salt bridge keep the charge balanced.` },
      { title: 'Standard potentials', body: r`Each half-reaction gets a voltage relative to hydrogen, written as a reduction. Subtract anode from cathode: zinc and copper give $0.34 - (-0.76) = 1.10$ V.` },
      { title: 'Voltage does not scale', body: r`Doubling a half-reaction doubles the electrons and the energy, but not the energy per electron. Potentials are never multiplied by coefficients, which is why a big AA cell and a small AAA both give 1.5 V.` },
      { title: 'Away from standard', body: r`The Nernst equation corrects for concentrations. At 25 °C each factor of 10 in $Q$ shifts the voltage by only $59/n$ millivolts, so a battery holds steady until it is nearly spent.` },
      { title: 'Electrolysis', body: r`Apply a larger voltage the other way and the reaction runs uphill. That is how batteries are recharged, how aluminium is made, and how water is split into hydrogen and oxygen.` },
    ],
    equations: [
      { tex: r`\Delta G = \Delta H - T\,\Delta S`, label: r`Free energy change: negative means the process can go forwards`, vars: r`$\Delta G, \Delta H$: free energy and enthalpy changes (J/mol); $T$: temperature (K); $\Delta S$: entropy change of the system (J/(mol K)); at constant $T$ and $P$` },
      { tex: r`\Delta G^\circ = -RT\ln K`, label: r`Free energy and the equilibrium constant say the same thing`, vars: r`$R = 8.314$ J/(mol K); $K$: equilibrium constant; $^\circ$: all substances in their standard states` },
      { tex: r`\Delta G = -nFE`, label: r`Voltage is free energy per unit of charge moved`, vars: r`$n$: moles of electrons per mole of reaction; $F = 96{,}485$ C/mol; $E$: cell voltage (V)` },
      { tex: r`E = E^\circ - \frac{RT}{nF}\ln Q`, label: r`Nernst equation: voltage under real conditions`, vars: r`$E^\circ$: standard cell voltage (V); $Q$: reaction quotient` },
    ],
    misconception: r`"Spontaneous means it happens quickly." It only means that the direction is downhill. Hydrogen and oxygen can share a balloon for years, with an enormous drop in free energy waiting, until a spark gets them over the barrier.`,
    quiz: [
      { q: r`A reaction has $\Delta H = +60$ kJ/mol and $\Delta S = +200$ J/(mol K), both roughly constant. When does it favour products?`, choices: ['At no temperature', 'At every temperature', 'Below about 300 K', 'Above about 300 K'], answer: 3, why: r`$\Delta G$ changes sign at $T = \Delta H/\Delta S = 60{,}000/200 = 300$ K. Being uphill in enthalpy, it needs a high temperature to give the entropy term enough weight.` },
      { q: r`Standard reduction potentials are $+0.80$ V for $\text{Ag}^+ + e^- \to \text{Ag}$ and $+0.34$ V for $\text{Cu}^{2+} + 2e^- \to \text{Cu}$. What is the standard voltage of a cell made from them?`, choices: ['0.46 V', '1.26 V', '1.14 V', '0.12 V'], answer: 0, why: r`Cathode minus anode is $0.80 - 0.34 = 0.46$ V. Two silver ions are needed per copper atom, but the silver potential is not doubled; doing so gives the tempting 1.26 V.` },
      { q: r`A battery has run completely flat. What is true of the reaction inside it?`, choices: ['All reactants have been used up', 'The electrons have been used up', 'It has reached equilibrium', r`Its standard voltage $E^\circ$ has fallen to zero`], answer: 2, why: r`At $E = 0$, $\Delta G = 0$ and $Q = K$: there is no net push either way. Some reactant always remains. $E^\circ$ is a fixed property at a given temperature, and electrons only pass through.` },
    ],
    leadsTo: r`Free Energy & Potentials develops $G$ and its relatives. Surfaces, Catalysis & Materials looks at electrodes and catalysts in detail, and Current & DC Circuits says what the voltage does once it leaves the battery.`,
  },
} satisfies GalaxyContent
