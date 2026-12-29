import type { GalaxyContent } from '../data/types'

const t = String.raw

export default {
  'stellar-spectra': {
    hook: t`Nobody has ever been to a star, yet from its light alone we can state its temperature, composition, surface gravity and speed.`,
    summary: t`A star's light is close to a blackbody spectrum with dark lines cut into it. The overall colour gives the surface temperature, and together with the luminosity that gives the radius. The lines come from atoms in the outer layers, and their strengths depend mainly on temperature, because temperature decides which level and which ionization state the atoms are in. Cecilia Payne worked this through in 1925 and found that stars are mostly hydrogen, which hardly anyone had expected.`,
    concepts: [
      { title: 'Colour is temperature', body: t`A 3000 K star peaks in the infrared and looks reddish; a 20,000 K star peaks in the ultraviolet and looks blue-white. The Sun, at 5772 K, peaks near 500 nm.` },
      { title: 'Spectral types', body: t`O B A F G K M runs from hot (over 30,000 K) to cool (below 3900 K). The letters began as an alphabetical list of hydrogen line strength and were later shuffled into order of temperature.` },
      { title: 'Two competing effects', body: t`Visible hydrogen lines need atoms already in the $n=2$ level. Too cool and almost none are excited; too hot and they are ionized. The lines are strongest near 9500 K, in A stars such as Vega.` },
      { title: 'More than chemistry', body: t`A shifted line gives motion along the line of sight. High pressure broadens lines, so a dense white dwarf has fat ones and a puffy giant has thin ones. Magnetic fields split them.` },
      { title: 'Magnitudes', body: t`Astronomers use a backwards logarithmic scale: 5 magnitudes fainter means 100 times less light. Absolute magnitude is how bright the star would look from 10 parsecs.` },
    ],
    equations: [
      { tex: t`L = 4\pi R^2\sigma T_e^4`, label: 'Luminosity from size and surface temperature', vars: t`$L$: luminosity (W); $R$: radius (m); $T_e$: effective temperature (K); $\sigma=5.67\times10^{-8}$ W m$^{-2}$ K$^{-4}$` },
      { tex: t`\frac{N_b}{N_a} = \frac{g_b}{g_a}\,e^{-(E_b-E_a)/k_BT}`, label: 'Boltzmann: how many atoms are excited', vars: t`$N$: number of atoms, $g$: number of states and $E$: energy (J) of levels $a$ and $b$; $T$: temperature (K)` },
      { tex: t`\frac{N_{i+1}}{N_i} = \frac{2Z_{i+1}}{n_eZ_i}\left(\frac{2\pi m_ek_BT}{h^2}\right)^{3/2}e^{-\chi_i/k_BT}`, label: 'Saha: how many atoms are ionized', vars: t`$N_i$: number in ionization state $i$; $Z_i$: partition functions; $n_e$: free electron density (m$^{-3}$); $m_e$: electron mass (kg); $\chi_i$: ionization energy (J)` },
      { tex: t`m-M = 5\log_{10}\left(\frac{d}{10\ \mathrm{pc}}\right)`, label: 'Distance from apparent and absolute brightness, ignoring dust', vars: t`$m$, $M$: apparent and absolute magnitude; $d$: distance (parsecs; 1 pc = 3.26 light-years)` },
    ],
    misconception: t`Strong lines of an element do not mean there is a lot of it. The Sun's strongest visible lines come from ionized calcium, although hydrogen atoms outnumber calcium atoms by nearly half a million to one. At 5800 K calcium happens to be in just the right state to absorb visible light, and hydrogen is not.`,
    quiz: [
      {
        q: t`Two stars have the same surface temperature, but one is 100 times more luminous. How do their radii compare?`,
        choices: [t`The luminous one is 100 times larger`, t`The luminous one is 10 times larger`, t`They are the same size`, t`The luminous one is about 3 times larger`],
        answer: 1,
        why: t`At fixed temperature $L\propto R^2$, so $R\propto\sqrt{100}=10$. This is how we know that cool but bright stars must be giants.`,
      },
      {
        q: t`An O star at 35,000 K shows only weak visible hydrogen lines. Why?`,
        choices: [t`It has already burned its hydrogen`, t`Its hydrogen is all in the ground state`, t`Its light is too blue for hydrogen to absorb`, t`Nearly all its hydrogen is ionized, so few atoms have an electron in $n=2$`],
        answer: 3,
        why: t`Its surface is still mostly hydrogen, but a bare proton has no lines. The ground-state answer describes the opposite case, a cool M star.`,
      },
      {
        q: t`A star has apparent magnitude 10 and absolute magnitude 0, with no dust in the way. How far away is it?`,
        choices: [t`1000 pc`, t`100 pc`, t`10,000 pc`, t`10 pc`],
        answer: 0,
        why: t`$m-M=10=5\log_{10}(d/10\ \mathrm{pc})$ gives $d=10^2\times10$ pc. Check: 10 magnitudes is a factor $100^2=10^4$ in light, which is $100^2$ in distance squared.`,
      },
    ],
    leadsTo: t`Plotting luminosity against temperature gives the Hertzsprung-Russell diagram, which stellar structure and evolution set out to explain. Redshifted spectral lines later become the measuring stick for the whole universe.`,
  },

  'stellar-structure': {
    hook: t`The Sun has held its size for billions of years because every layer is balanced between the pull of gravity and the push of hot gas.`,
    summary: t`A star is a ball of gas in which pressure at each depth carries the weight above. That needs a hot centre, a hot centre leaks heat outwards, and the leak is what we see as starlight. Four linked equations describe it: pressure balance, mass added up shell by shell, energy produced, and energy carried outwards by radiation or convection. Given a mass and a composition, they fix nearly everything else about the star.`,
    concepts: [
      { title: 'Hydrostatic equilibrium', body: t`Each thin layer is pushed up by the pressure difference across it and pulled down by gravity. If the balance failed by even a small fraction, the Sun would visibly change size within hours.` },
      { title: 'Conditions at the centre', body: t`Balance requires about $2.5\times10^{16}$ Pa and 15.7 million K at the Sun's core. The density is 150 times that of water, but the matter is so hot that it still behaves as an ideal gas.` },
      { title: 'Virial theorem', body: t`In a star of ordinary gas the thermal energy is half the size of the gravitational energy. So when it loses energy it contracts and gets hotter. Stars have a negative heat capacity.` },
      { title: 'How heat gets out', body: t`Photons are scattered so often that energy takes of order 100,000 years to leak out of the Sun. Where the gas is too opaque, as in the Sun's outer 30%, it boils instead, and convection carries the heat.` },
      { title: 'Mass decides', body: t`Luminosity goes roughly as $M^{3.5}$ for stars like the Sun. A star of ten solar masses shines thousands of times brighter, so despite its bigger fuel supply it dies much sooner.` },
      { title: 'An upper limit', body: t`Light pushes on gas. Above the Eddington luminosity that push beats gravity and the star sheds its outer layers, which is part of why stars far above 100 solar masses are so rare.` },
    ],
    equations: [
      { tex: t`\frac{dP}{dr} = -\frac{GM_r\rho}{r^2}`, label: 'Hydrostatic equilibrium: pressure falls outwards at just the rate needed to hold up the weight', vars: t`$P$: pressure (Pa); $r$: distance from the centre (m); $M_r$: mass inside $r$ (kg); $\rho$: density (kg/m$^3$); $G=6.674\times10^{-11}$ N m$^2$ kg$^{-2}$` },
      { tex: t`\frac{dM_r}{dr} = 4\pi r^2\rho, \qquad \frac{dL_r}{dr} = 4\pi r^2\rho\,\epsilon`, label: 'Mass and luminosity build up shell by shell', vars: t`$L_r$: power flowing out through radius $r$ (W); $\epsilon$: power generated per kilogram (W/kg)` },
      { tex: t`\frac{dT}{dr} = -\frac{3}{4ac}\,\frac{\kappa\rho}{T^3}\,\frac{L_r}{4\pi r^2}`, label: 'Temperature slope needed to push the energy out as radiation', vars: t`$T$: temperature (K); $\kappa$: opacity (m$^2$/kg); $a=4\sigma/c$: radiation constant (J m$^{-3}$ K$^{-4}$)` },
      { tex: t`L_{\rm Edd} = \frac{4\pi GMc}{\kappa} \approx 1.3\times10^{31}\ \mathrm{W}\left(\frac{M}{M_\odot}\right)`, label: 'Eddington limit: the luminosity at which light pressure equals gravity', vars: t`$M$: mass (kg); the number assumes ionized hydrogen, with $\kappa=0.040$ m$^2$/kg from electron scattering; $M_\odot=1.99\times10^{30}$ kg` },
    ],
    misconception: t`Fusion does not make the star hot in the first place; gravity does, by squeezing it. Fusion switches on when the core is hot enough and then replaces the energy that leaks away. Without it the Sun would shrink slowly over tens of millions of years and get hotter inside, not go dark at once.`,
    quiz: [
      {
        q: t`Suppose fusion in the Sun's core ran slightly too fast for a moment. What happens?`,
        choices: [t`The core gets hotter, fusion speeds up further, and the Sun explodes`, t`The core contracts under the extra weight`, t`The core expands and cools, and fusion slows down again`, t`Nothing, because fusion does not depend on temperature`],
        answer: 2,
        why: t`In an ideal gas extra energy raises the pressure, the core expands against gravity, and it cools. That thermostat fails in degenerate matter, where pressure hardly responds to temperature, and there runaways do occur.`,
      },
      {
        q: t`An ordinary-gas star with no energy source radiates away some energy. What happens to its average internal temperature?`,
        choices: [t`It rises`, t`It falls`, t`It stays the same`, t`It falls at first and then returns to its old value`],
        answer: 0,
        why: t`By the virial theorem, contraction releases twice the energy that is radiated, and the other half heats the gas. This is how a collapsing gas cloud reaches fusion temperatures at all.`,
      },
      {
        q: t`Using $L\propto M^{3.5}$ and fuel proportional to mass, how long does a star of 4 solar masses live on the main sequence compared with the Sun?`,
        choices: [t`4 times longer`, t`About a quarter as long`, t`About 1/130 as long`, t`About 1/32 as long`],
        answer: 3,
        why: t`Lifetime goes as $M/L=M^{-2.5}=4^{-2.5}=1/32$, or some 300 million years. $4^{-3.5}\approx1/130$ forgets that the bigger star also has more fuel.`,
      },
    ],
    leadsTo: t`The source of the energy term $\epsilon$ is nuclear fusion, the next topic. Changing the composition of the core step by step turns this static picture into the life story of a star.`,
  },

  'stellar-fusion': {
    hook: t`The oxygen you breathe and the iron in your blood were made inside stars, and the hydrogen in water is mostly left over from the Big Bang.`,
    summary: t`Stars shine by joining light nuclei into heavier, more tightly bound ones. Four hydrogen nuclei weigh 0.7% more than the helium they end up as, and that difference leaves as energy. Protons repel each other, and in the Sun they are far too slow to get over the barrier; they get through it by quantum tunnelling, rarely enough that the fuel lasts for billions of years. Later stages build carbon, oxygen and on up to iron, beyond which fusion costs energy instead of releasing it.`,
    concepts: [
      { title: 'The proton-proton chain', body: t`In the Sun, protons fuse step by step to helium-4. The first step needs a proton to turn into a neutron through the weak force, so an average proton in the core waits billions of years.` },
      { title: 'The Gamow peak', body: t`Few protons have high energy, and slow ones hardly ever tunnel. The product of the two curves is a narrow window, near 6 keV in the Sun, several times the typical thermal energy of 1.35 keV.` },
      { title: 'The CNO cycle', body: t`Stars above about 1.3 solar masses use carbon as a catalyst. The higher charges make this extremely sensitive to temperature, about $T^{17}$ against $T^4$ for the proton-proton chain.` },
      { title: 'Triple alpha', body: t`Two helium nuclei make beryllium-8, which falls apart in $10^{-16}$ s. At 100 million K a third sometimes arrives in time to make carbon-12, helped by an energy level Fred Hoyle predicted before it was found.` },
      { title: 'Iron is the end', body: t`Binding energy per nucleon peaks around iron and nickel. A core of iron has no more energy to give by fusion, which is what sets off a supernova.` },
      { title: 'Beyond iron', body: t`Heavier nuclei grow by capturing neutrons, slowly in ageing giant stars and rapidly in violent events. A neutron-star merger seen in 2017 showed fresh heavy elements in its glow; how much other sources contribute is still debated.` },
    ],
    equations: [
      { tex: t`4\,{}^1\mathrm H \to {}^4\mathrm{He}+2e^++2\nu_e, \qquad Q = 26.7\ \mathrm{MeV}`, label: 'Net effect of hydrogen burning', vars: t`$Q$: total energy released, including annihilation of the positrons; about 2% leaves with the neutrinos $\nu_e$` },
      { tex: t`L = \eta\,\dot M_{\rm H}c^2, \qquad \eta\approx0.007`, label: 'Luminosity from the rate at which hydrogen is consumed', vars: t`$\dot M_{\rm H}$: hydrogen fused per second (kg/s), about $6\times10^{11}$ for the Sun; $\eta$: fraction of mass turned into energy` },
      { tex: t`\text{rate} \propto \int_0^\infty S(E)\,e^{-E/k_BT}\,e^{-\sqrt{E_G/E}}\,dE, \qquad E_G=2\mu c^2(\pi\alpha Z_1Z_2)^2`, label: 'Fusion rate: thermal supply times tunnelling probability', vars: t`$E$: collision energy (J); $S(E)$: slowly varying nuclear factor; $E_G$: Gamow energy (493 keV for two protons); $\mu$: reduced mass (kg); $\alpha\approx1/137$; $Z$: charge numbers` },
    ],
    misconception: t`The Sun is not a slow-motion hydrogen bomb. Averaged over the core it produces a few tens of watts per cubic metre, weight for weight less than your own body. It is bright because it is enormous.`,
    quiz: [
      {
        q: t`At the Sun's core typical thermal energies are about 1 keV, while two protons face a barrier of about 1000 keV. How do they fuse at all?`,
        choices: [t`They tunnel through the barrier, with a low probability`, t`Gravity pushes them over the barrier`, t`Electrons in the core cancel the protons' charge completely`, t`The fastest protons in the thermal distribution pass over the top`],
        answer: 0,
        why: t`The fraction of protons with 1000 keV would be about $e^{-740}$, which is none in the entire Sun. Tunnelling at around 6 keV makes it possible, and electron screening helps by only a few percent.`,
      },
      {
        q: t`About 10% of the Sun's mass of $2\times10^{30}$ kg will be fused, 0.7% of that becomes energy, and the luminosity is $3.8\times10^{26}$ W. Roughly how long can it shine?`,
        choices: [t`10 million years`, t`100 million years`, t`10 billion years`, t`1000 billion years`],
        answer: 2,
        why: t`$0.1\times0.007\times2\times10^{30}\times9\times10^{16}\approx1.3\times10^{44}$ J, and dividing by $L$ gives $3.3\times10^{17}$ s, about 10 billion years. The Sun is 4.6 billion years in.`,
      },
      {
        q: t`Why can a star not go on gaining energy by fusing iron nuclei?`,
        choices: [t`Iron nuclei cannot collide, because they are solid`, t`Iron is among the most tightly bound nuclei, so joining two would absorb energy`, t`There is never any iron in a star`, t`Iron is radioactive and decays before it can fuse`],
        answer: 1,
        why: t`Energy comes out only if the products are more tightly bound per nucleon. Past the iron peak the curve turns down, and this is also why splitting very heavy nuclei releases energy.`,
      },
    ],
    leadsTo: t`Each fuel runs out in turn, and that drives stellar evolution. The neutrinos from these reactions led to the discovery of neutrino oscillations, and the reactions themselves are what fusion reactors try to imitate.`,
  },

  'stellar-evolution': {
    hook: t`The mass a star is born with largely decides whether it will end as a slowly cooling ember, a neutron star or a black hole.`,
    summary: t`A star spends about 90% of its life fusing hydrogen in its core. When that runs out, the core contracts and heats, the outer layers swell, and the star becomes a giant. What happens next depends on whether the core can get hot enough to burn the next fuel before degeneracy pressure stops the squeezing. Stars up to about 8 solar masses leave a white dwarf; heavier ones build an iron core that collapses within a second and usually blows the rest of the star apart.`,
    concepts: [
      { title: 'The main sequence', body: t`On a plot of luminosity against temperature, about 90% of stars lie on one band. It is a sequence of mass, not of age: a star stays near one place on it for most of its life.` },
      { title: 'Becoming a giant', body: t`With hydrogen burning in a shell round a shrinking helium core, the envelope expands enormously and its surface cools. Several billion years from now the Sun will swell past the present orbit of Venus.` },
      { title: 'Quiet endings', body: t`Stars like the Sun make carbon and oxygen, then blow away their envelopes as glowing planetary nebulae. The bare core left behind is a white dwarf about the size of the Earth.` },
      { title: 'Core collapse', body: t`In a massive star the iron core exceeds what electron pressure can hold, near 1.4 solar masses, and falls in at up to a quarter of the speed of light. About 99% of the $3\times10^{46}$ J released leaves as neutrinos.` },
      { title: 'Type Ia supernovae', body: t`These are exploding white dwarfs, set off by a companion star; whether by slow feeding or by merging is still debated. Their peak brightness can be calibrated, so they serve as distance markers.` },
      { title: 'Reading a cluster', body: t`Stars in a cluster form together, and the massive ones leave the main sequence first. The brightest star still on it tells you how old the cluster is.` },
    ],
    equations: [
      { tex: t`t_{\rm MS} \approx 10^{10}\ \mathrm{yr}\left(\frac{M}{M_\odot}\right)^{-2.5}`, label: 'Main-sequence lifetime: heavy stars burn out fast (rough scaling)', vars: t`$t_{\rm MS}$: lifetime; $M$: mass; assumes $L\propto M^{3.5}$, so it underestimates the lives of the most massive stars, which last at least about 3 million years` },
      { tex: t`E_{\rm grav} \approx \frac{3}{5}\,\frac{GM^2}{R}`, label: 'Energy released when a stellar core collapses to a neutron star', vars: t`$M$: core mass (kg); $R$: final radius (m), about $1.2\times10^4$; the $3/5$ is for uniform density` },
      { tex: t`t_{\rm ff} = \sqrt{\frac{3\pi}{32G\rho}}`, label: 'Free-fall time: how fast unsupported matter collapses', vars: t`$\rho$: initial density (kg/m$^3$); $t_{\rm ff}$ in seconds` },
    ],
    misconception: t`A bigger fuel tank does not mean a longer life. A star of 10 solar masses has ten times the fuel but burns it thousands of times faster, so it lasts only some 20 to 30 million years. The stars that last longest are the smallest and dimmest; no red dwarf has yet had time to die of old age.`,
    quiz: [
      {
        q: t`In one star cluster the main sequence still includes hot blue O stars. In another it stops at stars like the Sun. What can you say?`,
        choices: [t`The first cluster is older`, t`The second cluster formed from heavier elements`, t`The first cluster is closer to us`, t`The second cluster is older`],
        answer: 3,
        why: t`O stars last only a few million years, so a cluster that still has them is young. One whose turnoff is at a solar mass is about 10 billion years old.`,
      },
      {
        q: t`As the Sun becomes a red giant, its surface cools from 5800 K to about 3000 K, yet it becomes over 1000 times more luminous. How?`,
        choices: [t`Cooler gas is more transparent, so more light escapes`, t`Its surface area grows by a factor of more than 10,000`, t`Its mass increases as it swells`, t`It switches from fusion to burning chemically`],
        answer: 1,
        why: t`$L\propto R^2T^4$. The temperature factor is $(3000/5800)^4\approx0.07$, so $R^2$ must rise by at least 14,000, a radius some 120 times larger or more.`,
      },
      {
        q: t`Where does most of the energy of a core-collapse supernova come from?`,
        choices: [t`Gravitational energy released as the core falls in`, t`Fusion of the iron core into heavier elements`, t`Fission of uranium in the core`, t`Leftover hydrogen burning in the envelope`],
        answer: 0,
        why: t`Squeezing 1.4 solar masses from thousands of kilometres down to about 12 releases a few times $10^{46}$ J. Fusing iron takes energy in. The visible explosion is only about 1% of the total.`,
      },
    ],
    leadsTo: t`The leftovers have their own physics: white dwarfs and neutron stars held up by quantum pressure, and black holes where nothing holds. Supernovae seed galaxies with heavy elements and measure the expanding universe.`,
  },

  'compact-objects': {
    hook: t`A teaspoon of a neutron star has the mass of a mountain, and part of what keeps the star from collapsing is the rule that no two fermions share a state.`,
    summary: t`When fusion ends, heat can no longer hold a star up for ever. Squeezed matter has another source of pressure: fermions packed together must occupy higher and higher momentum states, even at zero temperature. Electrons support a white dwarf, the mass of a star in the volume of the Earth. If the mass exceeds about 1.4 Suns the electrons become relativistic and the support gives out; the next stop is a neutron star, a city-sized ball held up by neutrons and the short-range repulsion between them.`,
    concepts: [
      { title: 'Degeneracy pressure', body: t`Confine a fermion to a smaller space and its momentum must rise. The pressure depends on density and barely at all on temperature, so a white dwarf can cool for ever without shrinking much.` },
      { title: 'Heavier means smaller', body: t`Add mass to a white dwarf and it contracts: $R\propto M^{-1/3}$. A planet or a pile of sand does the reverse.` },
      { title: 'The Chandrasekhar limit', body: t`Once electrons move near light speed, pressure grows only as $\rho^{4/3}$, exactly as fast as gravity demands. Beyond about 1.4 solar masses no radius gives balance.` },
      { title: 'Neutron stars', body: t`Typically 1.4 solar masses with a radius near 12 km, and denser than an atomic nucleus at the centre. The largest possible mass, somewhere around 2.2 to 2.5 Suns, is uncertain because matter at that density is poorly understood.` },
      { title: 'Pulsars', body: t`A spinning, magnetized neutron star sweeps beams of radio waves past us like a lighthouse. The fastest known turns 716 times a second, and some keep time nearly as well as atomic clocks.` },
    ],
    equations: [
      { tex: t`P = \frac{(3\pi^2)^{2/3}}{5}\,\frac{\hbar^2}{m_e}\,n_e^{5/3}`, label: 'Pressure of cold, non-relativistic electrons: no temperature in sight', vars: t`$P$: pressure (Pa); $n_e$: electron density (m$^{-3}$); $m_e$: electron mass (kg); $\hbar=1.055\times10^{-34}$ J s` },
      { tex: t`M_{\rm Ch} \approx 1.44\left(\frac{2}{\mu_e}\right)^2M_\odot \sim \left(\frac{\hbar c}{G}\right)^{3/2}\frac{1}{m_p^2}`, label: 'The Chandrasekhar mass, built from fundamental constants', vars: t`$\mu_e$: nucleons per electron (2 for carbon and oxygen); $m_p$: proton mass (kg); $G$: gravitational constant; the last form gives only the scale` },
      { tex: t`\frac{P_f}{P_i} = \left(\frac{R_f}{R_i}\right)^2`, label: 'Spin-up in collapse, if angular momentum and mass distribution are kept', vars: t`$P$: rotation period (s) here, not pressure; $R$: radius (m); $i,f$: before and after` },
    ],
    misconception: t`Degeneracy pressure is not the electrons' electrical repulsion, and a white dwarf is not simply "solid". The pressure would be there for uncharged fermions too. It comes from the momentum that packed fermions cannot avoid having.`,
    quiz: [
      {
        q: t`Gas from a companion star piles onto a white dwarf, slowly raising its mass towards 1.4 Suns. What happens to its radius?`,
        choices: [t`It grows in proportion to the mass`, t`It grows as the cube root of the mass`, t`It shrinks, faster and faster near the limit`, t`It stays fixed, because degenerate matter cannot be compressed`],
        answer: 2,
        why: t`More weight needs more pressure, which comes only from higher density. Cube-root growth is the behaviour of ordinary incompressible matter, such as rocky planets.`,
      },
      {
        q: t`A stellar core of radius 5000 km turning once every 1000 s collapses to 10 km. Keeping its angular momentum, about how fast does it spin?`,
        choices: [t`Once every 4 ms`, t`Once every 2 s`, t`Once every 1000 s`, t`Once every 8 microseconds`],
        answer: 0,
        why: t`The radius falls 500 times, so the period falls $500^2=250{,}000$ times: $1000/250{,}000=0.004$ s. Using a single power of 500 gives 2 s.`,
      },
      {
        q: t`A white dwarf cools from 100,000 K to 5000 K over billions of years. What happens to its size?`,
        choices: [t`It collapses, since its pressure has gone`, t`It shrinks to about a twentieth`, t`It swells as it solidifies`, t`It hardly changes`],
        answer: 3,
        why: t`Its support comes from degenerate electrons, whose pressure depends on density and not on heat. A ball of ideal gas would shrink; this is what makes white dwarfs a final state.`,
      },
    ],
    leadsTo: t`Above the largest neutron-star mass nothing known prevents collapse to a black hole. Merging neutron stars are sources of gravitational waves and gold, and the Fermi gas inside them reappears as the electrons in a metal.`,
  },

  'black-holes': {
    hook: t`At the centre of our galaxy, stars whip round an invisible point with the mass of four million Suns.`,
    summary: t`Pack a mass inside its Schwarzschild radius and nothing that falls in, light included, can come back out. The boundary is called the event horizon, and it is a place of no return, not a surface you would hit. From a distance a black hole pulls just as any object of the same mass would. We find them through the stars they swing around, the glowing gas that spirals in, the gravitational waves they make when they merge and, since 2019, images of their shadows.`,
    concepts: [
      { title: 'Schwarzschild radius', body: t`About 3 km for each solar mass. The Earth would have to be squeezed to 9 mm.` },
      { title: 'Two families', body: t`Stellar black holes, a few to over a hundred solar masses, come from collapsed stars and their mergers. Supermassive ones, millions to billions, sit in galaxy centres. How those grew so large so early is an open question.` },
      { title: 'Accretion power', body: t`Gas spiralling in heats by friction and radiates between 6% and about 40% of its rest energy, depending on the spin. Fusion manages 0.7%. Quasars run on this.` },
      { title: 'Last stable orbit', body: t`Around a non-rotating hole, circular orbits closer than three Schwarzschild radii are unstable, and gas there plunges in. Rotation moves this edge inwards for matter orbiting the same way.` },
      { title: 'Tides', body: t`The danger is the difference in pull between your head and feet. At the horizon it falls as $1/M^2$: lethal long before the horizon for a stellar black hole, unnoticeable there for one like M87's.` },
      { title: 'Hawking radiation', body: t`Theory predicts that black holes glow faintly and slowly evaporate. For a solar mass the temperature is only $6\times10^{-8}$ K, far colder than the sky, and it has never been observed.` },
    ],
    equations: [
      { tex: t`r_s = \frac{2GM}{c^2} \approx 3.0\ \mathrm{km}\left(\frac{M}{M_\odot}\right)`, label: 'Schwarzschild radius: size of the horizon of a non-rotating black hole', vars: t`$G$: gravitational constant; $M$: mass (kg); $c$: speed of light (m/s); $M_\odot=1.99\times10^{30}$ kg` },
      { tex: t`L = \eta\,\dot M c^2, \qquad \eta\approx0.06\text{ to }0.4`, label: 'Power from gas falling in through a disc', vars: t`$\dot M$: accretion rate (kg/s); $\eta$: efficiency, highest for a fast-spinning hole` },
      { tex: t`\Delta g \approx \frac{2GMh}{r^3}`, label: 'Tidal stretching: difference in gravity over your height', vars: t`$\Delta g$: difference in acceleration (m/s$^2$); $h$: length of the object (m); $r$: distance from the centre (m)` },
      { tex: t`T_{\rm H} = \frac{\hbar c^3}{8\pi GMk_B}`, label: 'Hawking temperature: smaller holes are hotter (predicted, not observed)', vars: t`$T_{\rm H}$: temperature (K); $k_B$: Boltzmann constant (J/K)` },
    ],
    misconception: t`Black holes do not suck things in. If the Sun were swapped for a black hole of the same mass, the Earth would freeze but keep to its present orbit. Only within a few Schwarzschild radii does gravity behave in a truly unfamiliar way.`,
    quiz: [
      {
        q: t`Compare a black hole with one of twice the mass. How does the average density inside the horizon ($M$ divided by $\tfrac43\pi r_s^3$) change?`,
        choices: [t`It doubles`, t`It falls to a quarter`, t`It stays the same`, t`It falls to a half`],
        answer: 1,
        why: t`$r_s\propto M$, so the density goes as $M/M^3=1/M^2$. For a billion solar masses it is less than that of water, so making a large black hole does not need extreme density.`,
      },
      {
        q: t`You could fall feet first through the horizon of a black hole of 10 solar masses or of 10 billion. Which gives you a chance to cross it in one piece?`,
        choices: [t`The smaller, because its gravity is weaker`, t`Neither, because the horizon is a solid surface`, t`Either, because tidal forces vanish at every horizon`, t`The larger, because tides at its horizon are far gentler`],
        answer: 3,
        why: t`At $r_s$ the tidal difference scales as $M/r_s^3\propto1/M^2$. For 10 solar masses it is about $10^8$ m/s$^2$ per metre; for 10 billion it is about $10^{-10}$ m/s$^2$ per metre.`,
      },
      {
        q: t`A quasar shines with $6\times10^{39}$ W. If the efficiency is 10%, about how much gas is it swallowing? (One solar mass per year at 100% efficiency is about $6\times10^{39}$ W.)`,
        choices: [t`About 10 solar masses a year`, t`About 0.1 solar masses a year`, t`About 1 solar mass a year`, t`About 1000 solar masses a year`],
        answer: 0,
        why: t`Only a tenth of the rest energy comes out as light, so it takes ten times the 100% figure. Multiplying by 0.1 when you should divide gives the tempting wrong answer.`,
      },
    ],
    leadsTo: t`General relativity explains what a horizon really is, in the topic on Schwarzschild black holes. Merging black holes are the main source for gravitational-wave astronomy, and Hawking's result is the best clue we have about quantum gravity.`,
  },

  galaxies: {
    hook: t`The Milky Way is one of at least hundreds of billions of galaxies, a fact nobody knew for certain until 1924.`,
    summary: t`Galaxies are collections of stars, gas and dark matter held together by gravity, from dwarfs with thousands of stars to giants with trillions. Spirals are thin rotating discs that are still making stars; ellipticals are rounder swarms of old stars on orbits pointing every way. Stars take up so little of the space that two galaxies can pass through each other with hardly any stellar collisions. Nearly every large galaxy has a supermassive black hole at its centre, whose mass tracks the properties of the stars around it.`,
    concepts: [
      { title: 'Our own galaxy', body: t`The Milky Way holds 100 to 400 billion stars in a disc about 30 kiloparsecs across. The Sun is 8.2 kpc from the centre and takes some 220 million years to go round.` },
      { title: 'Spiral arms', body: t`Arms are mostly not fixed groups of stars. In the classic picture they are waves of higher density that stars pass through, as cars pass through a slow patch of traffic. Squeezed gas forms bright, short-lived blue stars there.` },
      { title: 'Colour tells history', body: t`Hot blue stars die within millions of years, so a blue galaxy must be forming stars now. A red one stopped long ago. That is why spirals have blue arms and ellipticals look golden.` },
      { title: 'Growth by merging', body: t`Large galaxies are built from smaller ones. Andromeda is approaching us at 110 km/s; recent work gives only about even odds that it merges with the Milky Way in the next 10 billion years.` },
      { title: 'Weighing with motion', body: t`In a spiral, rotation speed gives the mass inside each radius. In an elliptical there is no orderly rotation to use, so the random spread of stellar speeds does the same job.` },
    ],
    equations: [
      { tex: t`M(<r) \approx \frac{v^2r}{G}`, label: 'Mass inside a circular orbit, from its speed', vars: t`$v$: orbital speed (m/s); $r$: orbital radius (m); $G$: gravitational constant; exact for a spherical mass distribution` },
      { tex: t`M \approx \frac{5\sigma^2R}{G}`, label: 'Mass of a round, disordered system from the spread of speeds (virial estimate)', vars: t`$\sigma$: spread of velocities along the line of sight (m/s); $R$: radius (m); the factor depends on how the mass is distributed` },
      { tex: t`v = c\,\frac{\Delta\lambda}{\lambda_0}`, label: 'Doppler shift: how rotation is measured, for speeds well below that of light', vars: t`$\Delta\lambda$: shift of a line; $\lambda_0$: its rest wavelength; $v$: speed along the line of sight (m/s)` },
    ],
    misconception: t`When galaxies collide their stars almost never do. Shrink the Sun to a grain of sand and the nearest star is another grain some 30 km away. What do collide are the vast clouds of gas, and they light up with new stars.`,
    quiz: [
      {
        q: t`The Sun moves at 230 km/s around a circle of radius 8.2 kpc ($2.5\times10^{20}$ m). Roughly what mass lies inside its orbit?`,
        choices: [t`$10^9$ solar masses`, t`$4\times10^6$ solar masses`, t`$10^{11}$ solar masses`, t`$10^{14}$ solar masses`],
        answer: 2,
        why: t`$v^2r/G=(2.3\times10^5)^2(2.5\times10^{20})/6.7\times10^{-11}\approx2\times10^{41}$ kg. The central black hole, at 4 million Suns, is only about 0.004% of that.`,
      },
      {
        q: t`Stars near the centre of a spiral go round many more times than those at the edge. If the arms were fixed lines of stars, what would they look like after ten billion years?`,
        choices: [t`Just as they do now`, t`Wound up into a tight coil with dozens of turns`, t`Straight spokes, like a wheel`, t`Broken up into a set of rings that do not rotate`],
        answer: 1,
        why: t`This "winding problem" is the reason for thinking that arms are patterns moving through the disc. Galaxies have turned dozens of times, but their arms typically wrap round only once or twice.`,
      },
      {
        q: t`A galaxy is red, contains almost no cold gas, and its stars move in random directions. What is the most likely history?`,
        choices: [t`It is a young galaxy that has not begun to form stars`, t`It is a spiral seen face-on`, t`It is an ordinary spiral that happens to be moving away from us fast`, t`It stopped forming stars long ago, probably after mergers scrambled its orbits`],
        answer: 3,
        why: t`Red light means that the short-lived blue stars are gone, and no gas means no new ones. Mergers turn orderly discs into disordered swarms. Redshift can redden a galaxy, but it does not remove its gas or randomize its orbits.`,
      },
    ],
    leadsTo: t`Rotation speeds that refuse to fall at the edges of galaxies are the classic evidence for dark matter. Measuring how fast distant galaxies recede leads to the expanding universe.`,
  },

  'dark-matter': {
    hook: t`About five sixths of the matter in the universe is something we have never detected except through its gravity.`,
    summary: t`Stars and gas at the edges of galaxies orbit so fast that the visible mass could not hold them. Clusters of galaxies, the bending of light, and the pattern of ripples in the cosmic microwave background all point to the same conclusion: there is about five times more matter than atoms can account for. It gives off no light, does not collide much, and clumps under gravity. What it is made of is unknown, and decades of searches for the particles have so far come up empty.`,
    concepts: [
      { title: 'Flat rotation curves', body: t`Beyond the bright disc, orbital speed should fall as $1/\sqrt r$, as it does for planets. Vera Rubin and others found it stays level instead, so unseen mass must keep adding up with distance.` },
      { title: 'Gravitational lensing', body: t`Mass bends light whether or not it shines. The distorted images of background galaxies map where the mass is, and it extends far beyond the stars.` },
      { title: 'The Bullet Cluster', body: t`Two clusters passed through each other. The hot gas, which is most of the ordinary matter, collided and lagged behind, while lensing shows that most of the mass sailed on with the galaxies.` },
      { title: 'It is not ordinary matter', body: t`The amount of deuterium made in the first minutes and the sound waves in the early universe both count atoms, and both give only about 5% of the total energy. Dark matter makes up about 27%.` },
      { title: 'Candidates', body: t`New heavy particles, very light ones called axions, sterile neutrinos and primordial black holes have all been proposed. Detectors deep underground have excluded a wide range of possibilities without a confirmed signal.` },
      { title: 'Or different gravity?', body: t`Modified gravity (MOND) describes single galaxies remarkably well with one extra constant. It struggles with clusters and the microwave background, so most physicists favour matter, but the question is not closed.` },
    ],
    equations: [
      { tex: t`v(r) = \sqrt{\frac{GM(<r)}{r}}`, label: 'Orbital speed measures all the mass inside, seen or unseen', vars: t`$v$: circular speed (m/s); $r$: radius (m); $M(<r)$: mass within $r$ (kg)` },
      { tex: t`v=\text{const} \;\Rightarrow\; M(<r)\propto r, \quad \rho(r)=\frac{v^2}{4\pi Gr^2}`, label: 'What a flat rotation curve implies about a spherical halo', vars: t`$\rho$: total mass density (kg/m$^3$)` },
      { tex: t`\theta_E = \sqrt{\frac{4GM}{c^2}\,\frac{D_{LS}}{D_LD_S}}`, label: 'Einstein ring: angular size of the image made by a compact lens', vars: t`$\theta_E$: angle (rad); $M$: lens mass (kg); $D_L,D_S,D_{LS}$: distances (m) to lens, to source, and between them (angular-diameter distances in cosmology)` },
    ],
    misconception: t`Dark matter is not the same as dark energy, and it is not black in the way soot is. It clumps and pulls galaxies together, while dark energy is spread evenly and speeds up the expansion. And it blocks no light at all; "transparent matter" would be a better name.`,
    quiz: [
      {
        q: t`A galaxy's rotation speed is the same at 10 kpc and at 20 kpc. How does the mass inside 20 kpc compare with that inside 10 kpc?`,
        choices: [t`The same, because the speed is the same`, t`Twice as much`, t`Four times as much`, t`Half as much`],
        answer: 1,
        why: t`$M=v^2r/G$, so at constant speed the mass grows in proportion to radius. If all the mass were in the centre, the speed at 20 kpc would be lower by $\sqrt2$.`,
      },
      {
        q: t`Why is the Bullet Cluster hard to explain by changing the law of gravity while keeping only ordinary matter?`,
        choices: [t`Its galaxies rotate too quickly`, t`It is too far away for Newton's law to apply`, t`It contains no gas at all`, t`The lensing is strongest where most of the ordinary matter is not`],
        answer: 3,
        why: t`Most of the ordinary mass is hot gas, seen in X-rays, in the middle. The lensing peaks sit to either side with the galaxies. A stronger law of gravity would most simply still point at the gas.`,
      },
      {
        q: t`Known neutrinos have mass and do not shine. Why can they not be the main part of dark matter?`,
        choices: [t`They are too light and fast, so they would have smoothed out the seeds of galaxies`, t`They carry electric charge and would be seen`, t`They decay within seconds`, t`They do not feel gravity`],
        answer: 0,
        why: t`Moving near light speed in the early universe, they would stream out of small clumps before galaxies could form. Their mass is also too small to add up to more than about 1% or so of the dark matter.`,
      },
    ],
    leadsTo: t`Dark matter's gravity shaped the patterns in the cosmic microwave background, treated under the early universe. The search for its particle connects to the open questions of the Standard Model.`,
  },

  'expanding-universe': {
    hook: t`In the 1920s galaxies were found to be receding, the distant ones faster, which means the universe had a beginning we can date.`,
    summary: t`On the largest scales the distances between galaxies are all growing by the same factor, described by one function of time, the scale factor $a(t)$. Light stretches along with space on its way to us, so its redshift tells you how much the universe has grown since it left. Matter slows the expansion through gravity. In 1998 two teams measuring supernovae found that it is speeding up instead, an effect labelled dark energy, whose nature is unknown.`,
    concepts: [
      { title: 'Hubble-Lemaître law', body: t`Recession speed is proportional to distance. With $H_0=70$ km/s per megaparsec, a galaxy 100 Mpc away recedes at 7000 km/s. Observers in every galaxy see the same pattern, so there is no centre.` },
      { title: 'Cosmological redshift', body: t`If a line arrives with twice its original wavelength ($z=1$), everything was half as far apart when it was emitted. The redshift records the stretch directly.` },
      { title: 'The distance ladder', body: t`Parallax calibrates pulsating Cepheid stars, Cepheids calibrate type Ia supernovae, and those reach across billions of light-years. Any error low on the ladder is carried upwards.` },
      { title: 'What the universe contains', body: t`About 5% atoms, 27% dark matter and 68% dark energy. The total is very close to the critical density, the equivalent of five or six hydrogen atoms per cubic metre, so space is flat as far as we can measure.` },
      { title: 'The Hubble tension', body: t`Early-universe data give $H_0\approx67.4\pm0.5$; Cepheids and supernovae give about $73\pm1$, in km/s/Mpc. Some other distance indicators fall in between. Whether this is new physics or hidden error is unresolved.` },
      { title: 'Is dark energy constant?', body: t`A cosmological constant fits most data. Combined results from the DESI galaxy survey since 2024 hint that dark energy may be weakening with time, at a level that is interesting but not conclusive.` },
    ],
    equations: [
      { tex: t`v = H_0d`, label: 'The Hubble-Lemaître law', vars: t`$v$: recession speed (km/s); $d$: present distance (Mpc); $H_0\approx70$ km/s/Mpc: present expansion rate; read from redshifts as $v\approx cz$ when $z\ll1$` },
      { tex: t`1+z = \frac{\lambda_{\rm obs}}{\lambda_{\rm emit}} = \frac{a(t_{\rm obs})}{a(t_{\rm emit})}`, label: 'Redshift is the ratio of the size of the universe now to then', vars: t`$z$: redshift; $\lambda$: wavelength (m); $a$: scale factor, usually set to 1 today` },
      { tex: t`H^2 = \left(\frac{\dot a}{a}\right)^2 = \frac{8\pi G}{3}\rho-\frac{kc^2}{a^2}`, label: 'The Friedmann equation: contents and curvature set the expansion rate', vars: t`$\rho$: total mass-energy density as mass (kg/m$^3$), dark energy included; $k$: curvature constant (m$^{-2}$ if $a$ has no units), zero for flat space; $H$ in s$^{-1}$` },
      { tex: t`\rho_c = \frac{3H_0^2}{8\pi G} \approx 9\times10^{-27}\ \mathrm{kg/m^3}`, label: 'Critical density: the value at which space is flat', vars: t`$\rho_c$: critical density, for $H_0\approx70$ km/s/Mpc` },
    ],
    misconception: t`The Big Bang was not an explosion at one spot from which galaxies are flying into empty space. Space itself is what grows, everywhere, and there is no edge or centre in the model. Bound things (atoms, people, the Solar System, galaxies) do not expand with it.`,
    quiz: [
      {
        q: t`An ultraviolet hydrogen line emitted at 122 nm arrives from a distant galaxy at 488 nm. How large were the distances between far-apart galaxies when the light left, compared with now?`,
        choices: [t`A third`, t`Half`, t`A quarter`, t`Four times as large`],
        answer: 2,
        why: t`$1+z=488/122=4$, so the scale factor then was a quarter of today's. The redshift is 3, which is where the tempting answer "a third" comes from.`,
      },
      {
        q: t`Galaxies recede from us in every direction, with speed proportional to distance. What would astronomers in one of those galaxies see?`,
        choices: [t`The same pattern, centred on them`, t`Everything moving in one direction, away from us`, t`Galaxies approaching on one side and receding on the other`, t`No motion, since they move with the expansion`],
        answer: 0,
        why: t`Multiply all distances by a common factor and every point sees every other recede in proportion to distance. A Hubble law is evidence of uniform expansion, not of being at the middle.`,
      },
      {
        q: t`Distant supernovae of known brightness looked fainter in 1998 than expected for a universe slowed by gravity. What was concluded?`,
        choices: [t`The supernovae were closer than thought`, t`The expansion has been slowing even faster than expected`, t`Light loses energy by colliding with dark matter`, t`They are further away than expected, because the expansion has been accelerating`],
        answer: 3,
        why: t`At a given redshift, fainter means more distant. Reaching a greater distance for the same amount of stretching requires slower expansion in the past than a decelerating model has, hence acceleration. Dust and evolution were tested and could not account for it.`,
      },
    ],
    leadsTo: t`Run the expansion backwards and you reach the hot, dense early universe. General relativity later derives the Friedmann equation, and dark energy remains one of the largest open problems in physics.`,
  },

  'early-universe': {
    hook: t`Some of the static on an old analogue television was light released when the universe was 380,000 years old.`,
    summary: t`The young universe was hot, dense and nearly uniform. As it expanded it cooled, and at each stage something froze out: protons and neutrons, then helium in the first minutes, then neutral atoms after 380,000 years. When atoms formed, space became transparent, and the light from that moment still fills the sky, now stretched to microwaves at 2.725 K. Tiny ripples in it are the seeds from which galaxies grew.`,
    concepts: [
      { title: 'Cooling by expansion', body: t`Radiation temperature goes as $1/a$. One second after the start it was about $10^{10}$ K; at one minute about $10^9$ K; at 380,000 years about 3000 K.` },
      { title: 'The first nuclei', body: t`After a few minutes there was about one neutron for every seven protons, and almost all the neutrons ended up in helium-4. The predicted 25% helium by mass matches what is seen. Lithium-7 comes out about three times too high, and why is not settled.` },
      { title: 'Last scattering', body: t`While electrons were free, light could not travel far. When they joined protons to form hydrogen, the fog cleared everywhere at once. The microwave background is that moment, seen from all sides.` },
      { title: 'Ripples', body: t`The temperature varies across the sky by about one part in 100,000. The size of the spots reflects sound waves in the early plasma, and from their pattern we read the age (13.8 billion years), the flatness and the contents of the universe.` },
      { title: 'Inflation', body: t`A brief burst of extremely rapid expansion would explain why space is so flat and uniform, and where the ripples came from. It fits the data well, but it has not been confirmed and has rival explanations.` },
      { title: 'What we do not know', body: t`Why more matter than antimatter was left over, what the dark matter is, and what happened at the very earliest moments, where our theories of gravity and quantum physics no longer work together.` },
    ],
    equations: [
      { tex: t`T(z) = 2.725\ \mathrm K\,(1+z)`, label: 'Temperature of the background radiation at redshift z', vars: t`$T$: temperature (K); $z$: redshift, about 1090 at last scattering` },
      { tex: t`Y = \frac{2(n/p)}{1+n/p} \approx \frac{2/7}{8/7} = 0.25`, label: 'Helium mass fraction if every neutron ends up in helium-4', vars: t`$n/p$: ratio of neutrons to protons when nuclei form, about $1/7$` },
      { tex: t`T \approx 10^{10}\ \mathrm K\left(\frac{t}{1\ \mathrm s}\right)^{-1/2}`, label: 'Temperature against time while radiation dominated (rough; valid for the first ~50,000 years)', vars: t`$t$: time since the start (s); the constant shifts a little as particle types drop out` },
    ],
    misconception: t`The microwave background does not come from the place where the Big Bang happened. It was given off everywhere, including right here. We receive it from all directions because we are looking back to a time, at regions whose light has been on its way for 13.8 billion years.`,
    quiz: [
      {
        q: t`An alien astronomer lives in a galaxy we see at redshift 9, at the time its light left. What background temperature would they measure?`,
        choices: [t`About 27 K`, t`About 2.7 K`, t`About 0.27 K`, t`About 3000 K`],
        answer: 0,
        why: t`$T=2.725\times(1+9)\approx27$ K. The universe was a tenth of its present scale, so wavelengths were a tenth as long and the radiation ten times hotter.`,
      },
      {
        q: t`Suppose nuclei had formed when there was one neutron for every three protons. What fraction of ordinary matter would have become helium?`,
        choices: [t`25%`, t`33%`, t`75%`, t`50%`],
        answer: 3,
        why: t`$Y=2(1/3)/(4/3)=0.5$. By counting: 2 neutrons go with 6 protons; one helium-4 uses 2 of each, giving mass 4 out of 8. Taking the neutron share alone gives 25%, forgetting that each neutron takes a proton with it.`,
      },
      {
        q: t`Ionizing hydrogen takes 13.6 eV, corresponding to a temperature of about 160,000 K. Why did neutral atoms form only once the universe had cooled to 3000 K?`,
        choices: [t`Protons and electrons move too fast to meet above 3000 K`, t`Gravity kept the plasma ionized`, t`There were over a billion photons per atom, so even the rare energetic ones kept ionizing them`, t`No protons existed before that time`],
        answer: 2,
        why: t`With $1.6\times10^9$ photons per nucleon, the high-energy tail of the blackbody spectrum is enough to undo atoms until the average photon has far less than 13.6 eV. Protons had existed since the first fraction of a second.`,
      },
    ],
    leadsTo: t`Relativistic cosmology puts this history on a firm footing in general relativity. Its unanswered questions, from dark matter to the matter surplus, are where cosmology meets particle physics.`,
  },
} satisfies GalaxyContent
