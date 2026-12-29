import type { GalaxyContent } from '../data/types'

const r = String.raw

export default {
  'thermal-energy': {
    hook: r`Pump up a bicycle tyre and the pump gets hot, although nobody has heated it, because work and heat are two ways of doing the same thing.`,
    summary: r`The thermal energy of a gas is the energy of its jostling molecules. You can raise it by heating or by doing work, and the first law just adds the two: $\Delta U = Q + W$, with $W$ the work done on the gas. In classical physics each way a molecule can store energy, as long as it is quadratic in a position or a velocity, holds $\frac12kT$ on average, which lets you predict heat capacities by counting.`,
    concepts: [
      { title: 'Whose work is W?', body: r`First-year courses often write $\Delta U = Q - W$, with $W$ the work done by the gas. Here, as in Schroeder, $W$ is the work done on the gas, so its sign flips and the law reads $\Delta U = Q + W$. The physics is the same: a gas that expands and pushes on its surroundings gives up energy.` },
      { title: 'Equipartition', body: r`A helium atom can move in three directions, so it has $f = 3$ and energy $\frac32kT$. Nitrogen can also turn about two axes, giving $f = 5$ at room temperature.` },
      { title: 'Frozen motions', body: r`Nitrogen's vibration should add 2 more, but at 300 K the first vibrational step is far bigger than $kT$, so it stays unused. The missing heat capacity was an early clue to quantum mechanics.` },
      { title: 'Slow and fast squeezes', body: r`Compress slowly in contact with a heat bath and $PV$ is constant. Compress so quickly that no heat escapes and the gas warms, so the pressure climbs more steeply, as $PV^\gamma$.` },
      { title: 'Enthalpy', body: r`At constant pressure, part of the heat goes into pushing back the atmosphere. $H = U + PV$ includes that part, so $\Delta H$ equals the heat added when there is no other work.` },
    ],
    equations: [
      { tex: r`\Delta U = Q + W,\qquad W = -\int_{V_i}^{V_f}P\,dV`, label: 'First law: energy in by heating plus energy in by work', vars: r`$U$ energy of the system (J); $Q$ heat added to it (J); $W$ work done ON the system (J); $P$ pressure (Pa); $V$ volume (m³). The first-year form $\Delta U = Q - W$ uses $W$ for the work done BY the system, so $W$ has switched sign and meaning but the physics is unchanged. The integral holds for slow (quasistatic) changes` },
      { tex: r`U = Nf\cdot\tfrac12kT`, label: 'Equipartition: each active degree of freedom holds its share', vars: r`$N$ number of molecules; $f$ quadratic degrees of freedom per molecule; $k = 1.381\times10^{-23}$ J/K; $T$ temperature (K)` },
      { tex: r`PV^\gamma = \text{const},\qquad \gamma = \frac{f+2}{f}`, label: 'Slow compression with no heat flow (adiabatic), for an ideal gas', vars: r`$\gamma$ adiabatic exponent: $5/3$ for helium, $7/5$ for air` },
      { tex: r`C_V = \frac{Nfk}{2},\qquad C_P = C_V + Nk`, label: 'Heat capacities of an ideal gas', vars: r`$C_V$, $C_P$ heat capacities at constant volume and at constant pressure (J/K)` },
    ],
    misconception: r`"A hot object contains a lot of heat." In physics heat is only the energy on its way from one body to another. What an object contains is energy. Rubbing your hands together raises their temperature with no heat flowing in at all, only work.`,
    quiz: [
      {
        q: r`An ideal gas expands slowly at constant temperature and does 500 J of work on its surroundings. How much heat flows in?`,
        choices: [r`0 J, since the temperature does not change`, r`$-500$ J`, r`500 J`, r`It depends on the type of gas`],
        answer: 2,
        why: r`The energy of an ideal gas depends only on its temperature, so $\Delta U = 0$. The gas does $+500$ J of work, which means the work done on it is $W = -500$ J, and $Q = \Delta U - W = +500$ J. Constant temperature does not mean no heat; here heat flows in to replace the energy spent.`,
      },
      {
        q: r`Air at 300 K is compressed to half its volume so quickly that no heat escapes, but slowly enough to stay close to equilibrium. About how hot does it get?`,
        choices: [r`300 K`, r`600 K`, r`476 K`, r`396 K`],
        answer: 3,
        why: r`$TV^{\gamma-1}$ is constant, so $T = 300\times2^{0.4} = 396$ K. A gas of single atoms, with $\gamma = 5/3$, would reach 476 K, because it has fewer places to put the energy.`,
      },
      {
        q: r`You add the same amount of heat to one mole of helium and one mole of nitrogen, each in a sealed rigid box at room temperature. Which warms up more?`,
        choices: [r`Helium`, r`Nitrogen, because its molecules are heavier`, r`They warm equally, since the number of molecules is the same`, r`Nitrogen, because it has more degrees of freedom`],
        answer: 0,
        why: r`Helium has $C_V = \frac32R$ per mole and nitrogen $\frac52R$, so helium's temperature rises $5/3$ times as much. More degrees of freedom means more places to store energy and a smaller rise. The mass of the molecules does not enter.`,
      },
    ],
    leadsTo: r`Energy accounting tells you what is possible but not which way things go. That takes counting, which begins with multiplicity and entropy.`,
  },

  multiplicity: {
    hook: r`Cream mixes into coffee and never unmixes, although every collision between the molecules would run just as well in reverse.`,
    summary: r`A macrostate, such as "this much energy in this block", can be realized by an enormous number of detailed arrangements, called microstates. If all accessible microstates are equally likely, the system will be found in the macrostate that has the most of them. For everyday amounts of matter the winner has such a lead that anything else is never seen. Entropy is the logarithm of the count, and the second law says no more than that likely things happen.`,
    concepts: [
      { title: 'Macrostates, microstates', body: r`Toss 100 coins. "Fifty heads" is a macrostate with about $10^{29}$ microstates. "All heads" has one. Each particular sequence is equally likely, but fifty heads is what you get, give or take a few.` },
      { title: 'Einstein solid', body: r`Model a solid as $N$ oscillators sharing $q$ equal units of energy. Counting the ways is like arranging $q$ dots and $N - 1$ dividers in a row, a problem you can do by hand.` },
      { title: 'Why heat flows', body: r`Put two solids in contact and count the ways for each split of the energy. With 100 oscillators there is a broad hump; with $10^{23}$ the peak is so sharp that you never see anything else.` },
      { title: 'Entropy', body: r`Multiplicities multiply when you combine systems, so their logarithms add. That makes $S = k\ln\Omega$ behave like volume or energy: twice the stuff, twice the entropy.` },
      { title: 'Free expansion', body: r`Let a gas into an empty space of the same size. No heat flows and no work is done, but each molecule has twice as many places to be, so the entropy rises by $Nk\ln2$.` },
      { title: 'Irreversible', body: r`Any process that creates entropy cannot run backwards by itself. It is not forbidden by mechanics. It is only so improbable that waiting for it is hopeless.` },
    ],
    equations: [
      { tex: r`\Omega(N,q) = \binom{q+N-1}{q} = \frac{(q+N-1)!}{q!\,(N-1)!}`, label: 'Number of ways to share q energy units among N oscillators', vars: r`$\Omega$ multiplicity; $N$ number of oscillators; $q$ number of energy units, each $hf$` },
      { tex: r`S = k\ln\Omega`, label: 'Entropy is the logarithm of the number of arrangements', vars: r`$S$ entropy (J/K); $k = 1.381\times10^{-23}$ J/K` },
      { tex: r`\Delta S = Nk\ln\frac{V_f}{V_i}`, label: 'Entropy change of an ideal gas that changes volume at fixed energy', vars: r`$N$ number of molecules; $V_i$, $V_f$ volumes before and after (m³)` },
      { tex: r`S = Nk\left[\ln\!\left(\frac VN\left(\frac{4\pi mU}{3Nh^2}\right)^{3/2}\right) + \frac52\right]`, label: 'Sackur-Tetrode equation: absolute entropy of a monatomic ideal gas', vars: r`$V$ volume (m³); $U$ energy (J); $m$ mass of an atom (kg); $h = 6.626\times10^{-34}$ J s` },
    ],
    misconception: r`"Entropy is disorder." Disorder is in the eye of the beholder. Entropy is a count. When oil separates from shaken water, or a crystal grows from a salt solution, things look tidier but the total number of arrangements, including those of the surroundings, has gone up. If in doubt, count.`,
    quiz: [
      {
        q: r`Three oscillators share 3 units of energy. How many microstates are there?`,
        choices: [r`9`, r`10`, r`27`, r`6`],
        answer: 1,
        why: r`$\binom{3+3-1}{3} = \binom53 = 10$: three with all the energy in one oscillator, six with a 2-1-0 split, and one with 1-1-1. The answer 27 treats the energy units as if you could tell them apart.`,
      },
      {
        q: r`You toss 10 fair coins. How much more likely is "exactly 5 heads" than "all heads"?`,
        choices: [r`Equally likely, since every sequence has the same chance`, r`5 times`, r`1024 times`, r`252 times`],
        answer: 3,
        why: r`Every sequence does have the same chance, but $\binom{10}{5} = 252$ of them give five heads and only one gives all heads. A macrostate's probability is proportional to its multiplicity.`,
      },
      {
        q: r`System A has $10^{20}$ microstates available and system B has $10^{30}$. What is the multiplicity of the two together, with no exchange of energy?`,
        choices: [r`$10^{50}$`, r`About $10^{30}$`, r`$10^{600}$`, r`$10^{25}$`],
        answer: 0,
        why: r`Each state of A can go with each state of B, so the numbers multiply. The entropies, being logarithms, add: $20 + 30 = 50$ in units of $k\ln10$. Adding the multiplicities would give about $10^{30}$.`,
      },
    ],
    leadsTo: r`How entropy changes as energy is added is the real definition of temperature. The same counting, applied to black holes, gives them an entropy too, one of the open questions at the edge of the map.`,
  },

  temperature: {
    hook: r`There are laboratory systems with a temperature below zero on the kelvin scale, and they are hotter than anything with a positive temperature.`,
    summary: r`Let two objects exchange energy. The total entropy goes up as long as one gains more entropy per joule than the other loses. Exchange stops when both have the same slope of entropy against energy, and that slope is what we call $1/T$. Temperature is therefore a measure of how readily a system gives up energy: a cold object gains a lot of entropy from a joule and holds on to it, and a hot one hardly misses it.`,
    concepts: [
      { title: 'Slope of S against U', body: r`A system with a steep curve gains many new arrangements from a little energy. It is cold, and it takes energy greedily. As it fills up, the curve usually flattens and it becomes hotter.` },
      { title: 'Measuring entropy', body: r`Turn the definition round: at constant volume $dS = dU/T$. Add heat in small steps, divide each by the temperature and add them up. Tables of entropy in chemistry are made like this.` },
      { title: 'Paramagnets', body: r`For $N$ spins in a magnetic field the energy has an upper limit. Entropy peaks when half are up and half down, then falls. Beyond the peak the slope is negative, and so is the temperature.` },
      { title: 'Negative is hotter', body: r`A system at negative temperature gains entropy by losing energy, so it gives energy to anything at a positive temperature. Using $1/T$, the natural order from cold to hot runs smoothly through zero.` },
      { title: 'Pressure and diffusion', body: r`Let volume be exchanged and equal slopes give equal pressure. Let particles be exchanged and they flow towards the lower chemical potential $\mu$, as heat flows to the lower temperature.` },
    ],
    equations: [
      { tex: r`\frac1T = \left(\frac{\partial S}{\partial U}\right)_{N,V}`, label: 'The definition of temperature', vars: r`$T$ temperature (K); $S$ entropy (J/K); $U$ energy (J); number of particles $N$ and volume $V$ held fixed` },
      { tex: r`dU = T\,dS - P\,dV + \mu\,dN`, label: 'Thermodynamic identity: three ways to change the energy', vars: r`$P$ pressure (Pa); $V$ volume (m³); $\mu$ chemical potential (J per particle); $N$ number of particles` },
      { tex: r`dS = \frac{Q}{T}`, label: 'Entropy gained when a little heat flows in slowly', vars: r`$Q$ a small amount of heat (J) entering reversibly, with $T$ almost constant` },
    ],
    misconception: r`"Temperature is the average kinetic energy of the molecules." This works for a classical gas, and as a definition it fails elsewhere. Electrons in a metal keep an average of several eV even near absolute zero, and a set of spins in a field has a temperature without any motion. What two bodies in equilibrium share is $\partial S/\partial U$, not energy per particle.`,
    quiz: [
      {
        q: r`Object A would gain 5 units of entropy for each joule it receives. Object B would lose 2 units for each joule it gives up. They touch. What happens?`,
        choices: [r`Energy flows from A to B, because A has more entropy to spare`, r`Nothing, because both already have entropy`, r`Energy flows from B to A, and A is the colder one`, r`Energy flows from B to A, and A is the hotter one`],
        answer: 2,
        why: r`Moving a joule from B to A raises the total by $5 - 2 = 3$ units. A large $\partial S/\partial U$ means a large $1/T$, so A is colder. As energy moves, the two slopes approach each other until the flow stops.`,
      },
      {
        q: r`100 J of heat flows from a large block at 400 K to a large block at 300 K. How much does the total entropy change?`,
        choices: [r`$+0.083$ J/K`, r`$0$, because the energy is conserved`, r`$+1.0$ J/K`, r`$+0.58$ J/K`],
        answer: 0,
        why: r`The hot block loses $100/400 = 0.25$ J/K and the cold one gains $100/300 = 0.333$ J/K, a net gain of 0.083 J/K. The answer 0.58 adds the two instead of subtracting.`,
      },
      {
        q: r`A set of spins at a temperature of $-10$ K is put in contact with a gas at $+300$ K. Which way does energy flow?`,
        choices: [r`From the gas to the spins`, r`There is no flow, since negative temperatures are not real`, r`It cannot be decided without the sizes of the systems`, r`From the spins to the gas`],
        answer: 3,
        why: r`At negative temperature the spins gain entropy by giving energy away, and the gas gains entropy by receiving it. Both benefit, so energy leaves the spins. In that sense any negative temperature is hotter than every positive one.`,
      },
    ],
    leadsTo: r`Keep the temperature fixed by contact with surroundings and the thing to watch is free energy. The same definition, applied to one small system in a large bath, gives the Boltzmann factor.`,
  },

  'free-energy': {
    hook: r`A cold pack turns icy when you squeeze it, a reaction that runs by itself while soaking up energy, and free energy explains why that is allowed.`,
    summary: r`A system left alone maximizes its entropy. A system in touch with surroundings at a fixed temperature has to consider their entropy as well, and that turns into a rule about the system alone: minimize $F = U - TS$ at fixed volume, or $G = H - TS$ at fixed pressure. There is a competition between lowering energy and raising entropy, and temperature sets the exchange rate. The drop in $G$ is also the most useful work a process can deliver.`,
    concepts: [
      { title: 'Counting the bath', body: r`Give an energy $\Delta U$ to surroundings at temperature $T$ and their entropy rises by $\Delta U/T$. Minimizing $F$ is the second law for the whole, written with the system's variables only.` },
      { title: 'Helmholtz and Gibbs', body: r`Use $F$ when the volume is fixed, as for a gas in a tank. Use $G$ at constant pressure, as for almost everything on a laboratory bench. Both assume a fixed temperature.` },
      { title: 'Temperature as referee', body: r`Ice has lower enthalpy, water higher entropy. Below 0 °C the energy term wins, above it the entropy term does. At 0 °C the two have equal $G$ and coexist.` },
      { title: 'Work and fuel cells', body: r`Making one mole of water from hydrogen and oxygen gas releases 286 kJ, but at most 237 kJ of it can be electrical work. The other 49 kJ must leave as heat, to carry off entropy.` },
      { title: 'Maxwell relations', body: r`Mixed second derivatives do not care about order. Applied to $F$ this gives $(\partial S/\partial V)_T = (\partial P/\partial T)_V$, linking an entropy you cannot see to a pressure you can measure.` },
    ],
    equations: [
      { tex: r`F = U - TS,\qquad G = U + PV - TS = H - TS`, label: 'Helmholtz and Gibbs free energy', vars: r`$U$ energy, $H$ enthalpy (J); $T$ temperature (K); $S$ entropy (J/K); $P$ pressure (Pa); $V$ volume (m³)` },
      { tex: r`\Delta G = \Delta H - T\Delta S \le 0`, label: 'Condition for a change to happen by itself at fixed T and P', vars: r`changes in the system only; equality holds in equilibrium` },
      { tex: r`dG = -S\,dT + V\,dP + \mu\,dN`, label: 'How G responds to temperature, pressure and amount', vars: r`$\mu$ chemical potential (J per particle); $N$ number of particles. For a pure substance $G = N\mu$` },
    ],
    misconception: r`"Things move towards lower energy." A ball rolls down and stays there because friction passes its energy to the surroundings, whose entropy rises. Total energy never falls at all. Ice melting in a warm room gains energy, and salt can dissolve while cooling the water. What falls is the free energy.`,
    quiz: [
      {
        q: r`A process has $\Delta H = +20$ kJ and $\Delta S = +80$ J/K. At which temperatures does it happen by itself at constant pressure?`,
        choices: [r`At no temperature, since it absorbs heat`, r`Above 250 K`, r`Below 250 K`, r`At all temperatures, since entropy increases`],
        answer: 1,
        why: r`$\Delta G = 20000 - 80T$ is negative for $T > 250$ K. At low temperature the energy cost dominates and at high temperature the entropy gain does. Melting is a process of this kind.`,
      },
      {
        q: r`A gas is held in a rigid container surrounded by a heat bath at temperature $T$. Which quantity is smallest at equilibrium?`,
        choices: [r`Its energy $U$`, r`Its entropy $S$`, r`Its Gibbs free energy $G$`, r`Its Helmholtz free energy $F$`],
        answer: 3,
        why: r`With fixed $T$ and $V$, minimizing $F = U - TS$ is the same as maximizing the entropy of gas plus bath. $G$ would be right if the gas could push a piston against constant pressure.`,
      },
      {
        q: r`A fuel cell has $\Delta H = -286$ kJ and $\Delta G = -237$ kJ per mole of hydrogen. What is the largest electrical work it can deliver per mole at constant temperature and pressure?`,
        choices: [r`237 kJ`, r`286 kJ`, r`49 kJ`, r`523 kJ`],
        answer: 0,
        why: r`The gases have more entropy than the water they become. To make up for that loss, at least 49 kJ has to be released as heat. The rest, $-\Delta G$, is available as work.`,
      },
    ],
    leadsTo: r`Comparing the $G$ of ice, water and steam explains phase transitions. The partition function gives $F$ directly from a list of energy levels, and chemists use $\Delta G$ in electrochemistry every day.`,
  },

  boltzmann: {
    hook: r`Why the air thins with altitude, why reactions speed up in the heat and why the Sun's hydrogen lines are as strong as they are all come down to one exponential.`,
    summary: r`Take a small system, a single atom for instance, in contact with a large reservoir at temperature $T$. If the atom borrows energy $E$, the reservoir has fewer arrangements left, by a factor $e^{-E/kT}$. That factor is the relative probability of finding the atom in a state of energy $E$. High states are rarer, and the scale that decides how rare is $kT$, about $1/40$ eV at room temperature.`,
    concepts: [
      { title: 'Where the factor comes from', body: r`It is the reservoir, not the atom, that does the counting. Taking energy $E$ out lowers its entropy by $E/T$, and since $\Omega = e^{S/k}$ its multiplicity shrinks by $e^{-E/kT}$.` },
      { title: 'kT as a yardstick', body: r`States much less than $kT$ above the lowest are about equally occupied. States many $kT$ up are almost empty. Compare any energy gap with $kT$ first.` },
      { title: 'States and levels', body: r`The factor applies to each state. If a level contains several states, multiply by their number. Hydrogen's $n = 2$ level has 4 times as many states as $n = 1$.` },
      { title: 'Thin air', body: r`Lifting a molecule to height $z$ costs $mgz$, so in an atmosphere of uniform temperature the density falls as $e^{-mgz/kT}$. For air this means a drop by $1/e$ in about 8.5 km.` },
      { title: 'Maxwell speeds', body: r`For the speed of a gas molecule, multiply the Boltzmann factor by $v^2$, because more velocity vectors share a larger speed. The typical nitrogen molecule at room temperature goes about 420 m/s, with a long tail of faster ones.` },
    ],
    equations: [
      { tex: r`P(s) = \frac1Z\,e^{-E(s)/kT}`, label: 'Probability of finding a system in one particular state', vars: r`$s$ a single state; $E(s)$ its energy (J); $T$ temperature of the reservoir (K); $Z$ the sum of $e^{-E/kT}$ over all states; $k = 1.381\times10^{-23}$ J/K` },
      { tex: r`\frac{P(\text{level }2)}{P(\text{level }1)} = \frac{g_2}{g_1}\,e^{-(E_2 - E_1)/kT}`, label: 'Relative population of two levels', vars: r`$g_1$, $g_2$ number of states in each level` },
      { tex: r`D(v) = \left(\frac{m}{2\pi kT}\right)^{3/2}4\pi v^2\,e^{-mv^2/2kT}`, label: 'Maxwell distribution of molecular speeds', vars: r`$D(v)\,dv$ probability of a speed between $v$ and $v + dv$; $m$ mass of a molecule (kg); $v$ speed (m/s)` },
    ],
    misconception: r`One might think that heating a system enough will put most of its atoms in the upper state. For two single states the ratio $e^{-\Delta E/kT}$ rises towards 1 and never passes it. At best the two are equally filled. Getting more atoms up than down, as a laser requires, cannot be done by heating.`,
    quiz: [
      {
        q: r`Two single states differ by 0.050 eV. At room temperature, $kT \approx 0.025$ eV. How does the population of the upper compare with the lower?`,
        choices: [r`About 50%`, r`About 37%`, r`About 14%`, r`Almost zero`],
        answer: 2,
        why: r`The gap is $2kT$, so the ratio is $e^{-2} \approx 0.14$. The value 37% belongs to a gap of one $kT$. The dependence is exponential, not a simple ratio of energies.`,
      },
      {
        q: r`At very high temperature ($kT$ much larger than $\epsilon$), what is the average energy of a system with two single states, at 0 and $\epsilon$?`,
        choices: [r`$\epsilon/2$`, r`$\epsilon$`, r`$kT$`, r`$0$`],
        answer: 0,
        why: r`Both states become equally likely, so the average is $(0 + \epsilon)/2$. The equipartition value $kT$ applies to systems whose energy has no upper limit.`,
      },
      {
        q: r`At the Sun's surface (5800 K, $kT = 0.50$ eV), about what fraction of hydrogen atoms is in the $n = 2$ level, 10.2 eV above the ground level? The degeneracy ratio is 4.`,
        choices: [r`About 1 in 20`, r`About 1 in 5000`, r`About 1 in $10^{20}$`, r`About 1 in 200 million`],
        answer: 3,
        why: r`$4e^{-10.2/0.50} = 4e^{-20.4} \approx 5\times10^{-9}$. That is tiny, but with so much hydrogen it is enough to give visible absorption lines. In a hotter star at 9500 K the fraction is thousands of times larger.`,
      },
    ],
    leadsTo: r`Adding up all the Boltzmann factors gives the partition function. The same factor decides moves in Monte Carlo simulation, sets the strength of lines in stellar spectra, and appears in reaction rates.`,
  },

  'partition-function': {
    hook: r`Add up one exponential for each state of a system and that single sum contains its energy, entropy, pressure and heat capacity.`,
    summary: r`The partition function $Z$ is the sum of the Boltzmann factors over all states. It begins life as the number that makes probabilities add to 1, and it can be read as roughly the number of states within reach at temperature $T$. Its derivatives give averages, and its logarithm is the free energy. So the standard programme of statistical physics is: find the energy levels, do the sum, differentiate.`,
    concepts: [
      { title: 'Counting what is in reach', body: r`Near absolute zero only the ground state contributes and $Z = 1$ (if it is a single state with $E = 0$). As $T$ rises, more terms approach 1 and $Z$ grows.` },
      { title: 'Averages by derivative', body: r`Differentiate $\ln Z$ with respect to $\beta = 1/kT$ and each state's energy comes down with its own weight. That is the average energy, with a minus sign.` },
      { title: 'Bridge to thermodynamics', body: r`$F = -kT\ln Z$. Once you have $F$, entropy is minus its slope in $T$ and pressure is minus its slope in $V$.` },
      { title: 'Independent parts multiply', body: r`If energies add, Boltzmann factors multiply, and so do partition functions. For a gas molecule, translation, rotation and vibration can each be handled alone.` },
      { title: 'Identical particles', body: r`For $N$ molecules you cannot tell apart, divide $Z_1^N$ by $N!$ to avoid counting the same arrangement many times. This is a good approximation when the gas is thin enough that no two want the same state.` },
      { title: 'Quantum volume', body: r`Roughly the cube of a molecule's thermal de Broglie wavelength. For nitrogen at room temperature it is about $7\times10^{-33}$ m³, millions of times smaller than the space each molecule has in air.` },
    ],
    equations: [
      { tex: r`Z = \sum_s e^{-\beta E(s)},\qquad \beta = \frac{1}{kT}`, label: 'The partition function: one term for every state', vars: r`$s$ runs over states, not levels; $E(s)$ energy (J); $T$ temperature (K)` },
      { tex: r`\langle E\rangle = -\frac{\partial}{\partial\beta}\ln Z`, label: 'Average energy from a derivative', vars: r`$\langle E\rangle$ average energy (J), with volume and number of particles held fixed` },
      { tex: r`F = -kT\ln Z`, label: 'The link to thermodynamics', vars: r`$F$ Helmholtz free energy (J); then $S = -(\partial F/\partial T)_V$ and $P = -(\partial F/\partial V)_T$` },
      { tex: r`Z = \frac{1}{N!}\left(\frac{V\,Z_{\text{int}}}{v_Q}\right)^{\!N},\qquad v_Q = \left(\frac{h}{\sqrt{2\pi mkT}}\right)^3`, label: 'Ideal gas of identical molecules', vars: r`$V$ volume (m³); $v_Q$ quantum volume (m³); $Z_{\text{int}}$ partition function for rotation and vibration; $m$ mass of a molecule (kg); valid when $V/N \gg v_Q$` },
    ],
    misconception: r`A common slip is to write one term per energy level. The sum is over states. If the first excited level of an atom has three states, $e^{-\beta E}$ must appear three times. Leaving out the degeneracy gives wrong populations, energies and entropies.`,
    quiz: [
      {
        q: r`A system has one state at energy 0 and three states at energy $\epsilon$. What does $Z$ tend to at very high and at very low temperature?`,
        choices: [r`2 and 1`, r`4 and 1`, r`4 and 0`, r`Infinity and 0`],
        answer: 1,
        why: r`$Z = 1 + 3e^{-\epsilon/kT}$. At high temperature all four states count fully, and at low temperature only the ground state does. The answer 2 counts levels when it should count states.`,
      },
      {
        q: r`You add the same constant energy $E_0$ to every state of a system. What changes?`,
        choices: [r`The probability of each state`, r`The heat capacity`, r`The average energy, which rises by $E_0$, but none of the probabilities`, r`Nothing at all, including $Z$`],
        answer: 2,
        why: r`$Z$ is multiplied by $e^{-\beta E_0}$, and so is every Boltzmann factor, so their ratios do not change. The energy shifts by a constant, whose derivative with respect to $T$ is zero.`,
      },
      {
        q: r`Two distinguishable, non-interacting systems have partition functions $Z_A = 3$ and $Z_B = 4$ at some temperature. What is $Z$ for the two together?`,
        choices: [r`12`, r`7`, r`3.5`, r`6, after dividing by $2!$`],
        answer: 0,
        why: r`Every state of A pairs with every state of B and their energies add, so the sum factors into a product. Free energies, being logarithms, add. Dividing by $2!$ applies only to identical particles that can swap places.`,
      },
    ],
    leadsTo: r`When particles do compete for the same states, the shortcut with $N!$ fails and you need quantum statistics. Chemists use partition functions to compute equilibrium constants, and the Ising model is a famous sum of this kind.`,
  },

  'quantum-statistics': {
    hook: r`A dead star can hold itself up against its own gravity without any heat, because electrons refuse to share a state.`,
    summary: r`When a gas is so cold or dense that its particles' wave packets overlap, it matters that identical particles cannot be told apart. Fermions, such as electrons, allow at most one per state; bosons, such as photons and helium-4 atoms, allow any number. At low temperature fermions stack up from the bottom to a sharp level called the Fermi energy, while bosons crowd into the lowest state.`,
    concepts: [
      { title: 'When quantum rules matter', body: r`Compare the volume per particle with the quantum volume. For air at room temperature the ratio is in the millions and classical physics works. For electrons in copper it is far below 1.` },
      { title: 'Fermi-Dirac', body: r`The average number in a state runs from 1 at low energy to 0 at high energy, passing one half at $\epsilon = \mu$. The step is sharp at absolute zero and blurs over a few $kT$ as you warm it.` },
      { title: 'Bose-Einstein', body: r`The formula differs by one sign. For energies near $\mu$ the average number becomes very large. High above $\mu$, both kinds agree with Boltzmann.` },
      { title: 'Degeneracy pressure', body: r`Fermions fill states up to high momentum even at zero temperature, so they push on their container. This holds up white dwarfs, and neutrons do much the same in neutron stars.` },
      { title: 'Electrons in a metal', body: r`In copper the Fermi energy is 7 eV, some 280 times $kT$ at room temperature. Only electrons within about $kT$ of the top can absorb heat, so they add little to the heat capacity.` },
      { title: 'Bose-Einstein condensation', body: r`Below a critical temperature a finite fraction of all the bosons sits in the single lowest state. For a dilute gas of rubidium atoms this was reached in 1995 at below 200 nK.` },
    ],
    equations: [
      { tex: r`\bar n_{\text{FD}} = \frac{1}{e^{(\epsilon-\mu)/kT} + 1},\qquad \bar n_{\text{BE}} = \frac{1}{e^{(\epsilon-\mu)/kT} - 1}`, label: 'Average number of fermions or bosons in one state', vars: r`$\epsilon$ energy of the state (J); $\mu$ chemical potential (J), always below the lowest level for bosons; $T$ temperature (K)` },
      { tex: r`\epsilon_F = \frac{h^2}{8m}\left(\frac{3N}{\pi V}\right)^{2/3}`, label: 'Fermi energy: height of the filled stack at absolute zero', vars: r`$N/V$ number density of spin-1/2 fermions (1/m³); $m$ mass (kg). The average energy per particle is $\frac35\epsilon_F$` },
      { tex: r`kT_c = 0.527\left(\frac{h^2}{2\pi m}\right)\left(\frac NV\right)^{2/3}`, label: 'Temperature at which bosons begin to condense', vars: r`$T_c$ critical temperature (K) for spin-0 bosons of mass $m$ in a box, without interactions` },
    ],
    misconception: r`"At absolute zero everything stops." Fermions cannot all stop, since only one can have each state. The electrons in copper at 0 K average about 4 eV, with the fastest moving at 1.6 million metres per second. Zero temperature means that the energy is as low as the rules allow, not that it is zero.`,
    quiz: [
      {
        q: r`In how many ways can two identical bosons occupy three single-particle states?`,
        choices: [r`3`, r`9`, r`8`, r`6`],
        answer: 3,
        why: r`Three ways with both in the same state and three with them in different states. Two fermions would have only the last 3, and two distinguishable particles would have 9.`,
      },
      {
        q: r`Why do the electrons contribute so little to the heat capacity of a metal at room temperature?`,
        choices: [r`Most of them have no empty state within reach of $kT$`, r`There are very few free electrons`, r`They are too light to hold much energy`, r`They are bound to their atoms and cannot move`],
        answer: 0,
        why: r`An electron deep in the stack finds the states just above it already taken. Only a fraction of about $kT/\epsilon_F$, under 1%, near the top can move up. Copper has roughly one free electron per atom, so their number is not small.`,
      },
      {
        q: r`You squeeze a cold gas of electrons to one eighth of its volume. What happens to its Fermi energy?`,
        choices: [r`It is unchanged, since the temperature is the same`, r`It becomes 8 times larger`, r`It becomes 4 times larger`, r`It becomes half as large`],
        answer: 2,
        why: r`$\epsilon_F \propto (N/V)^{2/3}$, and $8^{2/3} = 4$. Each electron has half the width in every direction, so its momentum doubles and its energy rises by 4. This is the resistance to squeezing that supports a white dwarf.`,
      },
    ],
    leadsTo: r`Photons and sound quanta are bosons, treated next. White dwarfs and neutron stars, electrons in metals and the whole theory of semiconductors stand on the Fermi-Dirac formula.`,
  },

  'photon-phonon-gases': {
    hook: r`The same calculation gives the light of the Sun, the afterglow of the Big Bang and the heat capacity of a diamond.`,
    summary: r`Light in a hot cavity is a gas of photons, bosons that can be created and destroyed freely. Count the wave modes, give each the Bose-Einstein average energy, and Planck's law follows, with a total energy proportional to $T^4$. Vibrations of a crystal can be treated as a gas of sound quanta, or phonons. The difference is that a crystal has a shortest possible wavelength, so its number of modes is limited.`,
    concepts: [
      { title: 'Zero chemical potential', body: r`Photon number is not fixed: the walls emit and absorb as they please. The free energy is lowest when adding one more photon changes nothing, which means $\mu = 0$.` },
      { title: 'Counting modes', body: r`Waves that fit in a box are points on a grid in wave-number space. The number below a given frequency grows as its cube, with 2 polarizations for light and 3 for sound in a solid.` },
      { title: 'Where T⁴ comes from', body: r`The occupied modes reach up to energy of about $kT$, so their number grows as $T^3$, and each holds about $kT$. The product is $T^4$.` },
      { title: 'Debye model', body: r`A crystal of $N$ atoms has exactly $3N$ modes, so Debye cut the count off there. Well below the cutoff only long waves are excited and the heat capacity falls as $T^3$.` },
      { title: 'Debye temperature', body: r`It marks the boundary between quantum and classical behaviour: about 90 K for soft, heavy lead, and around 2000 K for stiff, light diamond. That is why diamond's heat capacity is so low at room temperature.` },
      { title: 'Cosmic background', body: r`Space is filled with a photon gas at 2.725 K, about 410 photons in every cubic centimetre. Photons outnumber atoms in the universe by more than a billion to one.` },
    ],
    equations: [
      { tex: r`\frac UV = \frac{8\pi^5(kT)^4}{15(hc)^3}`, label: 'Energy per volume of thermal radiation', vars: r`$U/V$ energy density (J/m³); $k = 1.381\times10^{-23}$ J/K; $h = 6.626\times10^{-34}$ J s; $c = 2.998\times10^8$ m/s; $T$ temperature (K)` },
      { tex: r`\frac{\text{power}}{\text{area}} = \sigma T^4,\qquad \sigma = \frac{2\pi^5k^4}{15h^3c^2} = 5.67\times10^{-8}\ \frac{\text W}{\text m^2\,\text K^4}`, label: 'Stefan-Boltzmann law, now with its constant explained', vars: r`power given off by a perfect blackbody surface; $\sigma$ Stefan-Boltzmann constant` },
      { tex: r`C_V = \frac{12\pi^4}{5}\,Nk\left(\frac{T}{T_D}\right)^3\qquad(T \ll T_D)`, label: 'Debye law: heat capacity of a cold crystal', vars: r`$C_V$ heat capacity of the lattice (J/K); $N$ number of atoms; $T_D$ Debye temperature (K). For $T \gg T_D$, $C_V \to 3Nk$` },
    ],
    misconception: r`Heating a box of radiation might be expected to work like heating a box of gas: the same number of particles, each with more energy. But photons are not conserved. Double the temperature and there are 8 times as many photons, each with twice the energy on average, so the energy rises 16 times. For a gas of atoms it would only double.`,
    quiz: [
      {
        q: r`A solid crystal without free electrons is cooled from 10 K to 5 K, far below its Debye temperature. What happens to its heat capacity?`,
        choices: [r`It stays at $3Nk$`, r`It falls to $1/8$`, r`It falls to $1/2$`, r`It falls to $1/16$`],
        answer: 1,
        why: r`At low temperature $C_V \propto T^3$, and $(1/2)^3 = 1/8$. The energy content goes as $T^4$ and would fall to $1/16$. The value $3Nk$ holds only when all modes are excited.`,
      },
      {
        q: r`The universe has expanded about 1100 times in length since the cosmic background was released, and its temperature has fallen by the same factor. What has happened to the number of photons in a region that grew along with it?`,
        choices: [r`It has dropped by 1100`, r`It has dropped by $1100^3$`, r`It has grown by 1100`, r`It has stayed about the same`],
        answer: 3,
        why: r`Photon density goes as $T^3$, so it fell by $1100^3$, while the volume grew by $1100^3$. The photons were spread out and stretched, not lost. Each now has 1100 times less energy.`,
      },
      {
        q: r`At room temperature lead has a heat capacity close to $3Nk$ and diamond only about a quarter of it. Why?`,
        choices: [r`Diamond's stiff, light lattice has vibration quanta larger than $kT$`, r`Diamond has fewer atoms per mole`, r`Lead has free electrons, which supply most of its heat capacity`, r`Diamond conducts heat so well that it stores none`],
        answer: 0,
        why: r`Strong bonds and light atoms give high frequencies, so many of diamond's modes are frozen at 300 K. Electrons add only a few per cent in lead at room temperature, and conducting heat well is a separate property from storing it.`,
      },
    ],
    leadsTo: r`Phonons are studied in their own right in condensed matter, where they carry heat and help create superconductivity. The photon gas is the starting point for the early universe.`,
  },

  'phase-transitions': {
    hook: r`Water at 99 °C and at 101 °C differ very little in temperature and enormously in everything else, and nothing in the molecules themselves has changed.`,
    summary: r`At each temperature and pressure the stable phase is the one with the lowest Gibbs free energy per particle. Where two curves cross, a small change tips the balance and the whole substance switches, absorbing or releasing latent heat. Other transitions are gradual: a magnet's strength fades continuously to zero at the Curie point. Near such critical points very different substances behave in the same way.`,
    concepts: [
      { title: 'Lowest G wins', body: r`$G$ falls with temperature at a rate equal to the entropy, so steam's curve drops faster than water's. They cross at 100 °C at normal pressure, and above that steam is lower.` },
      { title: 'Latent heat', body: r`Boiling away a kilogram of water takes 2.26 MJ, over five times what it takes to bring it from 0 to 100 °C. The energy frees molecules from one another and does not raise the temperature.` },
      { title: 'Slope of the boundary', body: r`The denser phase is favoured by pressure and the one with more entropy by temperature. Ice is less dense than water, so its melting line leans the unusual way: squeezing ice lowers its melting point.` },
      { title: 'Critical point', body: r`Follow the boiling curve up to 374 °C and 221 bar and it simply ends. Beyond that, liquid and gas are no longer different things, and you can go round the end from one to the other without boiling.` },
      { title: 'Van der Waals fluid', body: r`Give molecules a size and a weak attraction, and the ideal gas law gains two terms. That crude change already predicts a liquid, a gas and a critical point.` },
      { title: 'Order parameter', body: r`A quantity that is zero on one side of a transition and not on the other, such as magnetization, or the difference in density between liquid and gas. It may jump or grow smoothly from zero.` },
    ],
    equations: [
      { tex: r`G_1(T,P) = G_2(T,P)`, label: 'Two phases coexist where their free energies are equal', vars: r`$G$ Gibbs free energy (J) for the same amount of substance in each phase` },
      { tex: r`\frac{dP}{dT} = \frac{L}{T\,\Delta V}`, label: 'Clausius-Clapeyron relation: slope of a phase boundary', vars: r`$P$ pressure (Pa); $T$ temperature (K); $L$ latent heat (J); $\Delta V$ change in volume (m³), both for the same amount and the same direction of change` },
      { tex: r`\left(P + \frac{aN^2}{V^2}\right)(V - Nb) = NkT`, label: 'Van der Waals equation: an ideal gas with size and stickiness', vars: r`$a$ strength of attraction (J m³); $b$ volume taken up by a molecule (m³); $N$ number of molecules` },
    ],
    misconception: r`It is often said that skates glide because their pressure melts the ice. Pressure does lower the melting point, but only by about 0.0074 °C per atmosphere. Even a few hundred atmospheres under a blade gives only a degree or two, and people skate happily at $-20$ °C. A thin mobile layer that exists on ice anyway, and heat from friction, do most of the job.`,
    quiz: [
      {
        q: r`An electric kettle brings water from 20 °C to boiling in 4 minutes. If it stays on, about how much longer until it boils dry? (Specific heat 4.19 kJ/(kg K), latent heat 2260 kJ/kg.)`,
        choices: [r`About 1 minute`, r`About 4 minutes`, r`About 27 minutes`, r`About 2 hours`],
        answer: 2,
        why: r`Heating takes $4.19\times80 = 335$ kJ/kg and evaporation 2260 kJ/kg, which is 6.7 times more, so about 27 minutes. During that time the thermometer does not move.`,
      },
      {
        q: r`For most substances the solid is denser than the liquid. What does pressure do to their melting point?`,
        choices: [r`It raises it`, r`It lowers it, as for ice`, r`It has no effect`, r`It raises it only above the critical point`],
        answer: 0,
        why: r`Melting then increases both volume and entropy, so $dP/dT = L/T\Delta V$ is positive. Water is an exception because ice takes up more room than the liquid. This is partly why the Earth's inner core is solid though hotter than the liquid around it.`,
      },
      {
        q: r`At the boiling point, how do the Gibbs free energies per molecule of liquid and vapour compare?`,
        choices: [r`The vapour's is higher by the latent heat`, r`The liquid's is higher`, r`They cannot be compared, as the densities differ`, r`They are equal`],
        answer: 3,
        why: r`Equality is what allows them to coexist. The vapour has higher enthalpy, by the latent heat $L$, but also higher entropy, by $L/T$, and in $H - TS$ the two differences cancel.`,
      },
    ],
    leadsTo: r`The Ising model is the simplest system with a phase transition you can compute. The idea of a field that settles into a new value as things cool returns in the Higgs mechanism.`,
  },

  ising: {
    hook: r`A grid of arrows that only look at their nearest neighbours is enough to explain why a magnet loses its magnetism at one sharp temperature.`,
    summary: r`Put a spin that points up or down at every site of a grid and lower the energy a little for each pair of neighbours that agree. At low temperature agreement wins and most spins line up; at high temperature entropy wins and they are scrambled. In two or more dimensions the change happens at a definite critical temperature. Right there, patches of all sizes appear, and the details of the material stop mattering.`,
    concepts: [
      { title: 'Energy against entropy', body: r`Lining up lowers the energy, but there are only two ways to line up perfectly and $2^N$ ways in all. The temperature decides which consideration weighs more.` },
      { title: 'Mean field theory', body: r`Pretend each spin feels only the average of its neighbours. This gives an equation you can solve by graph and predicts a transition, but at too high a temperature, because it leaves out fluctuations.` },
      { title: 'Dimension matters', body: r`In a one-dimensional chain a single break costs a fixed energy and can sit anywhere, so entropy always wins and there is no order above absolute zero. In two dimensions a large flipped patch has a long, costly border.` },
      { title: 'Correlation length', body: r`How far one spin's influence reaches. It is short when it is very hot or very cold and grows without limit at the critical temperature, where a picture of the spins looks alike at every magnification.` },
      { title: 'Universality', body: r`Near its critical point, a fluid follows the same power laws as the three-dimensional Ising model. Only the dimension and the symmetry of the order parameter count.` },
      { title: 'Simulating it', body: r`Pick a spin, work out what flipping would cost, and apply the Metropolis rule. A few dozen lines of code show magnetism appearing on your screen.` },
    ],
    equations: [
      { tex: r`U = -\epsilon\sum_{\langle i,j\rangle}s_is_j`, label: 'Energy: neighbours that agree lower it', vars: r`$s_i = \pm1$ spin at site $i$; $\epsilon > 0$ strength of the coupling (J); the sum takes each pair of nearest neighbours once; no external field` },
      { tex: r`\bar s = \tanh\!\left(\frac{n\epsilon\bar s}{kT}\right),\qquad kT_c = n\epsilon`, label: 'Mean field theory: the average spin must be consistent with itself', vars: r`$\bar s$ average spin, between $-1$ and $1$; $n$ number of nearest neighbours; solutions with $\bar s \ne 0$ exist only below $T_c$` },
      { tex: r`kT_c = \frac{2\epsilon}{\ln(1+\sqrt2)} \approx 2.27\,\epsilon`, label: "Onsager's exact critical temperature for the square grid", vars: r`compare with $4\epsilon$ from mean field theory for the same grid` },
    ],
    misconception: r`Above the critical temperature the total magnetization is zero, so one might picture the spins as independent and random. Neighbours still tend to agree, and just above $T_c$ there are large patches of up and of down. They cancel overall, but the patches make the system extremely sensitive to a small applied field.`,
    quiz: [
      {
        q: r`On a square grid, each pair of neighbours has energy $-\epsilon$ if the two spins agree and $+\epsilon$ if they differ. A spin and its four neighbours all point up. What does it cost to flip the one in the middle?`,
        choices: [r`$4\epsilon$`, r`$8\epsilon$`, r`$2\epsilon$`, r`Nothing, since up and down are equivalent`],
        answer: 1,
        why: r`Each of the four bonds goes from $-\epsilon$ to $+\epsilon$, a change of $2\epsilon$ each, so $8\epsilon$ in total. The answer $4\epsilon$ counts the lost bonds but not the new unfavourable ones. Flipping every spin in the grid would cost nothing.`,
      },
      {
        q: r`Why does mean field theory put the critical temperature of the square grid too high?`,
        choices: [r`It uses the wrong number of neighbours`, r`It leaves out the entropy of the spins`, r`It treats the spins as fermions`, r`It ignores fluctuations, which help to break up the order`],
        answer: 3,
        why: r`Replacing neighbours by their average removes the chance that a local group happens to be flipped. Real fluctuations destroy order at $2.27\epsilon/k$, well below the predicted $4\epsilon/k$. In more dimensions each spin has more neighbours and the approximation gets better.`,
      },
      {
        q: r`A magnet and a fluid are both close to their critical points. Why can the same exponents describe the two?`,
        choices: [r`At large scales the details of the forces drop out, leaving only dimension and symmetry`, r`Both are made of atoms with spin`, r`They have the same critical temperature`, r`It is a coincidence of the materials chosen`],
        answer: 0,
        why: r`When correlations stretch over thousands of atoms, what happens between two particular ones no longer matters. Up and down in the magnet correspond to denser and thinner in the fluid. Critical temperatures do depend on the details and differ widely.`,
      },
    ],
    leadsTo: r`Renormalization explains universality by asking what survives as you zoom out. Magnetism in solids adds realistic spins, and you can write the simulation yourself with Monte Carlo methods.`,
  },
} satisfies GalaxyContent
