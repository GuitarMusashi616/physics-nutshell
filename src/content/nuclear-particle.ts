import type { GalaxyContent } from '../data/types'

const t = String.raw

export default {
  'nuclear-models': {
    hook: t`Why lead is stable, uranium is not and nothing much heavier exists in nature comes down to a contest between a few simple energy terms.`,
    summary: t`A nucleus is a tightly packed crowd of protons and neutrons held by a force that is strong but reaches only about as far as the next neighbour. Two rough pictures each explain half of what we see. Treated as a charged liquid drop, the nucleus has a binding energy given by volume, surface and electrical terms. Treated as independent particles filling quantum levels, it has shells, and certain "magic" numbers of protons or neutrons make it unusually stable.`,
    concepts: [
      { title: 'Constant density', body: t`Nuclei have radius $1.2\,A^{1/3}$ fm, so volume grows in step with the number of nucleons. The density is about $2.3\times10^{17}$ kg/m$^3$ in all of them, just as every raindrop has the density of water.` },
      { title: 'The force saturates', body: t`Each nucleon binds only to its neighbours. That is why binding energy per nucleon levels off near 8 MeV instead of growing with size, as it would if every pair attracted.` },
      { title: 'The liquid-drop formula', body: t`Nucleons at the surface have fewer neighbours, protons repel each other, and unequal numbers of protons and neutrons cost energy because of Pauli. Five fitted constants reproduce most nuclear masses to within about 1%.` },
      { title: 'Shells and magic numbers', body: t`At 2, 8, 20, 28, 50, 82 and 126 a shell is full. The higher numbers came out right only in 1949, when Goeppert Mayer and Jensen added a strong coupling between each nucleon's spin and its orbit.` },
      { title: 'Collective motion', body: t`Between closed shells many nuclei are not round. They can rotate and vibrate as a whole, with ladders of energy levels patterned like those of molecules but at vastly higher energies.` },
    ],
    equations: [
      { tex: t`R \approx R_0A^{1/3}, \qquad R_0\approx1.2\ \mathrm{fm}`, label: 'Nuclear radius: constant density', vars: t`$A$: mass number (protons plus neutrons); 1 fm = $10^{-15}$ m` },
      { tex: t`B = a_VA-a_SA^{2/3}-a_C\frac{Z(Z-1)}{A^{1/3}}-a_A\frac{(A-2Z)^2}{A}+\delta`, label: 'Semi-empirical mass formula: volume, surface, Coulomb, asymmetry and pairing', vars: t`$B$: binding energy (MeV); $Z$: proton number; one common fit is $a_V=15.5$, $a_S=16.8$, $a_C=0.72$, $a_A=23$ MeV; $\delta=\pm34A^{-3/4}$ MeV for even-even / odd-odd, 0 for odd $A$` },
      { tex: t`B(Z,A) = \left[Zm({}^1\mathrm H)+(A-Z)m_n-m(Z,A)\right]c^2`, label: 'Binding energy is the missing mass', vars: t`$m({}^1\mathrm H)$, $m(Z,A)$: atomic masses (kg or MeV/$c^2$); $m_n$: neutron mass` },
    ],
    misconception: t`Adding neutrons does not always make a nucleus more stable. They add attraction without electrical repulsion, but neutrons are fermions too: once there are too many, the extra ones sit in high levels and turning into protons lowers the energy. That is beta decay.`,
    quiz: [
      {
        q: t`How does the radius of a nucleus with $A=216$ compare with that of one with $A=27$?`,
        choices: [t`8 times larger`, t`2 times larger`, t`About 2.8 times larger`, t`The same, since nuclear density is constant`],
        answer: 1,
        why: t`$(216/27)^{1/3}=8^{1/3}=2$. The volume is 8 times larger. The value 2.8 is $\sqrt8$, which would apply to a flat disc.`,
      },
      {
        q: t`Light stable nuclei have about as many neutrons as protons, but lead-208 has 126 neutrons and 82 protons. Why?`,
        choices: [t`Neutrons are lighter than protons, so they cost less energy`, t`The strong force acts only between neutrons in heavy nuclei`, t`Heavy nuclei capture stray neutrons and cannot lose them`, t`Repulsion between protons builds up across the whole nucleus, while the strong force does not`],
        answer: 3,
        why: t`Every pair of protons repels, so the Coulomb cost grows as $Z^2$ and pushes the best balance towards neutrons, until the asymmetry term says stop. Neutrons are in fact slightly heavier.`,
      },
      {
        q: t`Oxygen-17 has 8 protons and 9 neutrons, and the ninth neutron sits in a level with $j=\tfrac52$. What spin does the shell model predict for the nucleus?`,
        choices: [t`$\tfrac52$`, t`$\tfrac{17}{2}$`, t`$0$`, t`$\tfrac12$`],
        answer: 0,
        why: t`Eight is magic, so the 16 inner nucleons form closed shells with zero total angular momentum. The lone neutron carries all of it. The measured spin is $\tfrac52$.`,
      },
    ],
    leadsTo: t`The binding curve decides which decays are possible and why fission and fusion both release energy. How neutron-rich matter behaves carries over to neutron stars.`,
  },

  decays: {
    hook: t`Two alpha emitters can differ in energy by a factor of two and in lifetime by a factor of $10^{24}$, and quantum tunnelling explains why.`,
    summary: t`An unstable nucleus moves towards lower mass-energy in one of three main ways. In alpha decay a helium nucleus tunnels out. In beta decay a neutron becomes a proton, or the reverse, through the weak interaction, and an electron or positron leaves together with a neutrino. In gamma decay an excited nucleus emits a photon. Each decay is random, with a fixed probability per second, which gives the exponential law for large numbers.`,
    concepts: [
      { title: 'Alpha: tunnelling', body: t`Inside a heavy nucleus the alpha particle meets a Coulomb barrier of 25 to 30 MeV with only 4 to 9 MeV to spend. Gamow showed in 1928 that the chance of leaking through depends exponentially on that energy.` },
      { title: 'Beta: a third particle', body: t`Electrons from beta decay come out with every energy from zero to a maximum. In 1930 Pauli proposed that an unseen neutral particle carries off the rest. It was detected 26 years later.` },
      { title: 'Three forms of beta', body: t`A nucleus with too many neutrons emits an electron. One with too many protons emits a positron or captures one of its own atomic electrons; capture needs less energy, so it can happen when positron emission cannot.` },
      { title: 'Gamma', body: t`After an alpha or beta decay the daughter is often left excited and drops down in steps, giving sharp lines that identify the isotope. Technetium-99m, with a 6-hour half-life, is used in millions of medical scans a year.` },
      { title: 'Q-value', body: t`Decay happens only if the products weigh less than the parent. The difference, in energy units, is shared out as kinetic energy, mostly to the lightest pieces.` },
    ],
    equations: [
      { tex: t`N(t) = N_0e^{-\lambda t}, \qquad t_{1/2}=\frac{\ln2}{\lambda}`, label: 'Exponential decay from a constant chance per second', vars: t`$N$: nuclei remaining; $\lambda$: decay constant (s$^{-1}$); $t_{1/2}$: half-life (s); activity is $\lambda N$ in becquerels` },
      { tex: t`\log_{10}t_{1/2} \approx \frac{aZ}{\sqrt{Q}}+b`, label: 'Geiger-Nuttall rule for alpha decay', vars: t`$Z$: atomic number of the daughter; $Q$: energy released (MeV); $a\approx1.6$ to $1.7$, $b$: fitted constants` },
      { tex: t`Q_{\beta^-} = (M_P-M_D)c^2, \qquad Q_{\beta^+}=(M_P-M_D-2m_e)c^2, \qquad Q_{\rm EC}\approx(M_P-M_D)c^2`, label: 'Energy available for each kind of beta decay, using atomic masses', vars: t`$M_P,M_D$: atomic masses of parent and daughter; $m_ec^2=0.511$ MeV; the capture formula neglects the electron's small binding energy` },
    ],
    misconception: t`A nucleus does not wear out. One that has survived a thousand half-lives is exactly as likely to decay in the next second as one made a moment ago. The half-life describes a crowd and says nothing about the age or state of any member.`,
    quiz: [
      {
        q: t`If a nucleus at rest decayed into just two particles, a daughter nucleus and an electron, what would the electron energies look like?`,
        choices: [t`Every energy from zero up to a maximum`, t`Two peaks, one for each spin direction`, t`One sharp value`, t`Unpredictable from one sample to the next`],
        answer: 2,
        why: t`With two products, conservation of energy and momentum leaves no freedom. The broad spectrum that is actually seen was the evidence that a third particle, the neutrino, shares the energy.`,
      },
      {
        q: t`A nucleus has an atomic mass 0.6 MeV/$c^2$ greater than that of the neighbour with one proton fewer. How can it decay to that neighbour?`,
        choices: [t`By electron capture only`, t`By positron emission only`, t`By either electron capture or positron emission`, t`By emitting an electron`],
        answer: 0,
        why: t`Positron emission needs an atomic mass difference of at least $2m_ec^2=1.022$ MeV. Capture needs only a little more than zero. Emitting an electron would raise the proton number.`,
      },
      {
        q: t`Uranium-238 emits alphas of 4.2 MeV with a half-life of 4.5 billion years. Another alpha emitter of similar charge releases 6.4 MeV. What half-life would you guess?`,
        choices: [t`About 3 billion years`, t`About 7 billion years`, t`A few hundred million years`, t`Minutes to days`],
        answer: 3,
        why: t`The energy sits in an exponent, so 50% more of it cuts the half-life by some 13 powers of ten. Uranium-230, with 5.9 MeV alphas, has a half-life of 20 days, and thorium-226, with 6.3 MeV, 31 minutes. Scaling in proportion misses this completely.`,
      },
    ],
    leadsTo: t`Beta decay is the everyday face of the weak force, which leads to the Standard Model and to neutrinos. Alpha emission competes with fission in the heaviest nuclei.`,
  },

  'fission-fusion': {
    hook: t`One gram of uranium-235, fully fissioned, gives about as much heat as three tonnes of coal.`,
    summary: t`Binding energy per nucleon is greatest for nuclei around iron. So energy is released by splitting very heavy nuclei or by joining very light ones. In fission a neutron tips a uranium nucleus over its barrier, and the two or three neutrons set free can carry on the chain. In fusion light nuclei must come close enough for the strong force to grab, which takes temperatures of over 100 million kelvin on Earth.`,
    concepts: [
      { title: 'Fission of uranium-235', body: t`Absorbing even a slow neutron gives the nucleus enough energy to stretch, neck and split. About 200 MeV is released, most of it as motion of the two fragments.` },
      { title: 'The chain reaction', body: t`What counts is $k$, the average number of neutrons per fission that cause another. Below 1 the reaction dies out, at 1 it is steady, above 1 it grows.` },
      { title: 'Delayed neutrons', body: t`About 0.65% of the neutrons arrive seconds to a minute late, from decaying fragments. Reactors are run so that they need those late neutrons, which gives control rods time to act.` },
      { title: 'Fusion on Earth', body: t`Deuterium and tritium fuse most readily, giving 17.6 MeV, of which 14.1 goes to a neutron. The plasma must be hot, dense and confined for long enough at the same time.` },
      { title: 'State of the art', body: t`In December 2022 the National Ignition Facility got 3.15 MJ of fusion energy from a pellet hit with 2.05 MJ of laser light, and has since done better. The lasers drew about 300 MJ from the grid, so a power plant is still far off.` },
    ],
    equations: [
      { tex: t`n+{}^{235}\mathrm U \to \text{two fragments}+(2\text{ to }3)\,n+\sim200\ \mathrm{MeV}`, label: 'Fission of uranium-235 by a neutron', vars: t`$n$: neutron; 1 MeV = $1.602\times10^{-13}$ J` },
      { tex: t`N(t) = N_0\,k^{\,t/\tau}`, label: 'Growth or decay of the neutron population', vars: t`$k$: multiplication factor; $\tau$: average time between generations (s), about $10^{-4}$ in a water reactor for prompt neutrons` },
      { tex: t`{}^2\mathrm H+{}^3\mathrm H \to {}^4\mathrm{He}\,(3.5\ \mathrm{MeV})+n\,(14.1\ \mathrm{MeV})`, label: 'The easiest fusion reaction', vars: t`Energies in brackets are kinetic; the helium stays in the plasma and heats it` },
      { tex: t`nT\tau_E \gtrsim 3\times10^{21}\ \mathrm{keV\,s\,m^{-3}}`, label: 'Triple product for a self-heating deuterium-tritium plasma, near 15 keV', vars: t`$n$: ion density (m$^{-3}$); $T$: temperature (keV, 1 keV = 11.6 million K); $\tau_E$: energy confinement time (s)` },
    ],
    misconception: t`A power reactor cannot go off like an atomic bomb. Its fuel is about 3 to 5% uranium-235, far too dilute for an explosive chain reaction. The real dangers are heat from decaying fission products after shutdown, and release of radioactive material, as at Fukushima.`,
    quiz: [
      {
        q: t`A reactor is running at a constant 1000 MW. What is its multiplication factor $k$?`,
        choices: [t`Slightly more than 1, to keep the reaction going`, t`Between 2 and 3, the number of neutrons released`, t`Just below 1, for safety`, t`Exactly 1`],
        answer: 3,
        why: t`Constant power means a constant number of fissions per second, so on average exactly one neutron from each causes the next. The others are absorbed or escape. Any $k$ above 1 makes the power grow.`,
      },
      {
        q: t`Fission of uranium-235 gives 200 MeV from 236 nucleons; fusion of deuterium with tritium gives 17.6 MeV from 5. Which releases more energy per kilogram of fuel?`,
        choices: [t`Fission, by about 11 times`, t`Fusion, by about 4 times`, t`They are about equal`, t`Fusion, by about 50 times`],
        answer: 1,
        why: t`Per nucleon: $200/236=0.85$ MeV against $17.6/5=3.5$ MeV. Comparing the energy per event, 200 against 17.6, ignores how much heavier the uranium is.`,
      },
      {
        q: t`Slow neutrons split uranium-235 easily but not uranium-238. What makes the difference?`,
        choices: [t`Uranium-238 does not absorb neutrons`, t`Uranium-238 has a stronger electrical charge`, t`Adding a neutron to uranium-235 completes a pair, which releases enough extra energy to get over the barrier`, t`Uranium-235 has a lower density`],
        answer: 2,
        why: t`Capture delivers about 6.5 MeV in uranium-235, which becomes even-even uranium-236, and only 4.8 MeV in uranium-238. The barrier is around 6 MeV in both, so uranium-238 needs a fast neutron. Both have 92 protons.`,
      },
    ],
    leadsTo: t`Fusion links back to how stars shine and forward to plasma physics, a field of its own. Reactors are also intense neutrino sources, and those neutrinos turned out to change type on the way.`,
  },

  accelerators: {
    hook: t`To see something smaller than a proton you need a wave shorter than a proton, and that is the main reason for building a ring 27 km round.`,
    summary: t`Accelerators push charged particles with electric fields and steer them with magnetic ones. High energy gives short wavelengths, to resolve fine structure, and supplies the mass for new particles through $E=mc^2$. Smashing two beams head-on makes far better use of energy than hitting a target at rest. Around the collision point sit layers of detectors, each designed to stop or track different particles, and from the debris physicists work backwards to what happened.`,
    concepts: [
      { title: 'Steering limits energy', body: t`The bending radius of a particle grows with its momentum. The LHC needs 1232 superconducting magnets of about 8 tesla to keep protons of 6.8 TeV on their track.` },
      { title: 'Collide, do not shoot', body: t`When a moving particle hits one at rest, most of the energy must stay as motion of the wreckage, to conserve momentum. In a head-on collision the total momentum is zero and all of it is available.` },
      { title: 'Synchrotron radiation', body: t`Charges radiate when bent, in proportion to $(E/m)^4$. Electrons lose about $10^{13}$ times more than protons of the same energy in the same ring, which is why LEP stopped near 209 GeV in total.` },
      { title: 'Luminosity', body: t`Interesting events are rare, so collision rate matters as much as energy. The LHC has over a billion proton collisions a second, and roughly one in a billion or two makes a Higgs boson.` },
      { title: 'Layers of a detector', body: t`Inside to outside: trackers record curved paths of charged particles, one calorimeter stops electrons and photons, a second stops hadrons, and outer chambers catch muons. Neutrinos are inferred from missing momentum.` },
    ],
    equations: [
      { tex: t`p\,[\mathrm{GeV}/c] \approx 0.3\,|q|\,B\,R`, label: 'Momentum of a charged particle from the curve of its track', vars: t`$q$: charge in units of $e$; $B$: field (T); $R$: radius of curvature (m); $p$: momentum perpendicular to the field` },
      { tex: t`\sqrt s = 2E\ \text{(collider)}, \qquad \sqrt s\approx\sqrt{2E\,mc^2}\ \text{(fixed target)}`, label: 'Energy available to make new particles', vars: t`$\sqrt s$: total energy in the centre-of-mass frame; $E$: energy of each beam, much greater than $mc^2$; $m$: mass of the target particle` },
      { tex: t`\Delta E = \frac{q^2}{3\epsilon_0}\,\frac{\beta^3\gamma^4}{R}`, label: 'Energy lost to synchrotron radiation in each turn', vars: t`$\Delta E$ in J; $q$: charge (C); $\gamma=E/mc^2$; $\beta=v/c$; $R$: bending radius (m); $\epsilon_0$: vacuum permittivity (F/m)` },
      { tex: t`\frac{dN}{dt} = \mathcal L\,\sigma`, label: 'Event rate is luminosity times cross-section', vars: t`$\mathcal L$: luminosity (m$^{-2}$ s$^{-1}$; the LHC reaches $2\times10^{38}$); $\sigma$: cross-section (m$^2$)` },
    ],
    misconception: t`The energy of an LHC proton is not large in everyday terms. At 6.8 TeV it carries about a microjoule, much the same as a mosquito in flight. What is remarkable is having it all in one particle, a trillion times smaller than the mosquito.`,
    quiz: [
      {
        q: t`A proton beam hits hydrogen at rest. You raise the beam energy fourfold (it is already highly relativistic). By how much does the energy available for new particles grow?`,
        choices: [t`4 times`, t`2 times`, t`16 times`, t`It does not grow`],
        answer: 1,
        why: t`$\sqrt s\approx\sqrt{2E\,mc^2}$ grows only as $\sqrt E$. A 6.8 TeV beam on a fixed proton gives just 113 GeV, while two such beams colliding give 13,600 GeV.`,
      },
      {
        q: t`A particle leaves a curved track, deposits only a little energy in both calorimeters and is seen again in the outermost chambers. What is it?`,
        choices: [t`An electron`, t`A photon`, t`A muon`, t`A neutron`],
        answer: 2,
        why: t`A curved track means charge, which excludes the photon and the neutron. Electrons stop in the first calorimeter. A muon is heavy enough to radiate little and does not feel the strong force, so it goes right through.`,
      },
      {
        q: t`An electron and a proton of equal energy go round the same ring. Why does the electron lose so much more energy to radiation?`,
        choices: [t`It has a much larger Lorentz factor, because it is about 1800 times lighter`, t`It has a larger charge`, t`It moves in a wider circle`, t`It does not feel the strong force, so nothing holds the energy in`],
        answer: 0,
        why: t`The loss goes as $\gamma^4=(E/mc^2)^4$, a ratio of $1836^4\approx10^{13}$. The charges are equal in size, and in the same ring the radius is too.`,
      },
    ],
    leadsTo: t`Experiments at these machines revealed quarks, the W and Z, and the Higgs boson. The same technology treats tumours and produces the X-rays used to work out protein structures.`,
  },

  'quarks-leptons': {
    hook: t`Everything you can touch is built from just three kinds of matter particle: up quarks, down quarks and electrons.`,
    summary: t`There are six quarks and six leptons, arranged in three generations that repeat the same pattern with heavier masses. Quarks have fractional electric charge and a second kind of charge called colour, and they are never found alone: they come as three together (baryons, such as the proton), as a quark with an antiquark (mesons), or in a few rarer combinations. Leptons, such as the electron and the neutrinos, do not feel the strong force and travel alone.`,
    concepts: [
      { title: 'Charges add up', body: t`Up-type quarks have charge $+\tfrac23$, down-type $-\tfrac13$. So a proton (uud) has $+1$ and a neutron (udd) has 0. Every combination that nature allows has a whole-number charge.` },
      { title: 'Colour', body: t`The $\Delta^{++}$ is three up quarks with parallel spins in one spatial state, which Pauli would forbid. A hidden three-valued label, colour, makes the quarks different. Observable particles are always colour-neutral.` },
      { title: 'Confinement', body: t`The energy of the field between two quarks grows by about 1 GeV per femtometre as they separate. Before you can free one, there is enough energy to create a new pair, and you have two hadrons.` },
      { title: 'Where proton mass comes from', body: t`The quark masses in a proton add up to about 9 MeV out of 938. Nearly all the rest is the energy of moving quarks and gluons held in a small space.` },
      { title: 'Seeing quarks', body: t`In the late 1960s electrons fired at protons at SLAC bounced off at large angles far too often for a smooth ball of charge. There were small hard points inside.` },
      { title: 'Why three generations?', body: t`Muons and taus act just like heavy electrons. Nobody knows why nature repeats itself, nor why the masses range from under an electronvolt for neutrinos to 173 GeV for the top quark.` },
    ],
    equations: [
      { tex: t`\begin{pmatrix}u\\d\end{pmatrix}\begin{pmatrix}c\\s\end{pmatrix}\begin{pmatrix}t\\b\end{pmatrix}\ \begin{matrix}+\frac23\\-\frac13\end{matrix} \qquad \begin{pmatrix}\nu_e\\e\end{pmatrix}\begin{pmatrix}\nu_\mu\\\mu\end{pmatrix}\begin{pmatrix}\nu_\tau\\\tau\end{pmatrix}\ \begin{matrix}0\\-1\end{matrix}`, label: 'Three generations of quarks and leptons, with electric charges', vars: t`Charges in units of $e=1.602\times10^{-19}$ C; each has an antiparticle with opposite charge` },
      { tex: t`R = \frac{\sigma(e^+e^-\to\text{hadrons})}{\sigma(e^+e^-\to\mu^+\mu^-)} \approx 3\sum_qQ_q^2`, label: 'Counting quarks and colours: the factor 3 is the number of colours', vars: t`$\sigma$: cross-section (m$^2$); $Q_q$: quark charges in units of $e$; sum over quarks light enough to be made; holds away from resonances, to lowest order` },
      { tex: t`V(r) \approx -\frac43\,\frac{\alpha_s\hbar c}{r}+\kappa r, \qquad \kappa\approx0.9\ \mathrm{GeV/fm}`, label: 'Model potential between a heavy quark and antiquark', vars: t`$\alpha_s$: strong coupling; $r$: separation (m or fm); $\kappa$: string tension` },
    ],
    misconception: t`Weighing three quarks does not give you a proton. The Higgs field accounts for the small quark masses, but about 99% of the mass of ordinary matter is energy of the strong field and of confined motion. Your weight is mostly $E=mc^2$ read backwards.`,
    quiz: [
      {
        q: t`Which three-quark combination has electric charge $+1$?`,
        choices: [t`uds`, t`dss`, t`udd`, t`uus`],
        answer: 3,
        why: t`$\tfrac23+\tfrac23-\tfrac13=+1$: this is the $\Sigma^+$. The others give 0, $-1$ and 0. Strange has the same charge as down, so it is the proton pattern with one quark swapped.`,
      },
      {
        q: t`You try to pull the quark and antiquark of a meson apart, adding more and more energy. What do you end up with?`,
        choices: [t`Two or more mesons`, t`A free quark and a free antiquark`, t`Two free gluons`, t`A single proton`],
        answer: 0,
        why: t`The stretched field stores enough energy to make a new quark-antiquark pair, and each end is capped. In colliders this happens many times over and shows up as a spray of hadrons, a jet.`,
      },
      {
        q: t`At collision energies high enough for u, d and s quarks but not c, what does the ratio $R=3\sum Q_q^2$ predict?`,
        choices: [t`$\tfrac23$`, t`$2$`, t`$3$`, t`$\tfrac{10}{3}$`],
        answer: 1,
        why: t`$3(\tfrac49+\tfrac19+\tfrac19)=2$, which agrees roughly with experiment. Without colour it would be $\tfrac23$, a clear disagreement. With charm included it rises to $\tfrac{10}{3}$.`,
      },
    ],
    leadsTo: t`Which reactions quarks and leptons may take part in is governed by symmetries and conservation laws. The theory of the colour force is quantum chromodynamics, met under gauge theory.`,
  },

  'particle-symmetries': {
    hook: t`In 1956 almost every physicist assumed that nature could not tell left from right, and within a year an experiment with cold cobalt atoms proved them wrong.`,
    summary: t`Particle reactions obey a list of conservation laws, and each one reflects a symmetry. Some are exact as far as we know: energy, momentum, angular momentum, electric charge, colour. Others hold for some forces and not others: strangeness and parity survive the strong and electromagnetic interactions and are violated by the weak one. So a glance at which laws a reaction breaks tells you which force is at work, and roughly how fast it will go.`,
    concepts: [
      { title: 'Counting rules', body: t`Baryon number (quarks count $\tfrac13$, antiquarks $-\tfrac13$) and lepton number have never been seen to change. The proton, the lightest baryon, therefore has nothing to decay to; its lifetime for some modes exceeds $10^{34}$ years.` },
      { title: 'Speed reveals the force', body: t`Strong decays take about $10^{-23}$ s, electromagnetic ones $10^{-20}$ to $10^{-16}$ s, weak ones typically $10^{-13}$ s or much longer. A slow decay means that a faster route is forbidden.` },
      { title: 'Isospin', body: t`The strong force treats up and down quarks alike, and their masses are nearly equal. So proton and neutron act as two states of one particle, with the same mathematics as spin up and spin down.` },
      { title: 'Parity violation', body: t`Chien-Shiung Wu aligned cobalt-60 nuclei and saw beta electrons leave preferentially opposite to the nuclear spin. In a mirror the preference would be reversed, so the mirror world is not a possible one.` },
      { title: 'CP and matter', body: t`Swapping particles for antiparticles as well as left for right nearly restores the symmetry, but kaons (1964) and later B mesons break even that. Some such difference is needed to explain why matter outlasted antimatter.` },
      { title: 'CPT', body: t`Do all three (charge conjugation, parity, time reversal) and any local relativistic quantum theory must be unchanged. It implies that particle and antiparticle have equal mass, checked for kaons to better than one part in $10^{18}$.` },
    ],
    equations: [
      { tex: t`Q = I_3+\tfrac12(B+S)`, label: 'Gell-Mann-Nishijima relation for hadrons made of u, d and s quarks', vars: t`$Q$: charge in units of $e$; $I_3$: third component of isospin; $B$: baryon number; $S$: strangeness ($-1$ for each s quark)` },
      { tex: t`\Gamma\,\tau = \hbar`, label: 'A short life means a broad mass', vars: t`$\Gamma$: decay width (J, or MeV); $\tau$: mean lifetime (s); $\hbar=6.58\times10^{-22}$ MeV s` },
      { tex: t`n\to p+e^-+\bar\nu_e`, label: 'A weak decay that keeps charge, baryon number and lepton number', vars: t`$n,p$: neutron and proton (baryon number 1 each); $e^-$: lepton number $+1$; $\bar\nu_e$: electron antineutrino, lepton number $-1$` },
    ],
    misconception: t`The discovery of CP violation did not explain why the universe contains matter. The amount found in quarks falls short by many orders of magnitude. Something more is needed, perhaps in neutrinos, and what it is remains an open question.`,
    quiz: [
      {
        q: t`Which of these reactions is allowed by the known conservation laws?`,
        choices: [t`$p\to e^++\pi^0$`, t`$n\to p+e^-$`, t`$\mu^-\to e^-+\bar\nu_e+\nu_\mu$`, t`$\mu^-\to e^-+\gamma$`],
        answer: 2,
        why: t`Ordinary muon decay balances charge, energy and each type of lepton number. The first loses a baryon, the second lacks the antineutrino (so lepton number and angular momentum fail), and the last changes muon type into electron type and has never been seen.`,
      },
      {
        q: t`The $\Lambda$ baryon (uds) decays to a proton and a pion in $2.6\times10^{-10}$ s, some $10^{13}$ times slower than a typical strong decay. Why?`,
        choices: [t`The $\Lambda$ is lighter than the proton`, t`The decay must change a strange quark into an up quark, which only the weak force can do`, t`The products repel each other electrically`, t`The $\Lambda$ has no electric charge, so it cannot feel any force`],
        answer: 1,
        why: t`Strangeness goes from $-1$ to 0, which the strong and electromagnetic forces do not allow, and the $\Lambda$ is too light to decay to any other strange hadrons. In fact the proton and $\pi^-$ attract.`,
      },
      {
        q: t`In Wu's experiment electrons left mainly opposite to the direction of nuclear spin. What would you see in a mirror held parallel to the spin axis?`,
        choices: [t`Exactly the same relation between spin and electrons`, t`The electrons coming out equally in both directions`, t`The spin reversed and the electrons reversed as well`, t`The spin reversed but the electrons still going the same way`],
        answer: 3,
        why: t`Picture a spinning top beside a mirror: the image turns the other way, so its spin points the other way, while motion along the axis looks unchanged. The image shows electrons leaving along the spin, which never happens in reality.`,
      },
    ],
    leadsTo: t`Continuous symmetries applied separately at every point in spacetime give the forces themselves. That is the idea behind the Standard Model and the topic of gauge theory.`,
  },

  'standard-model': {
    hook: t`One theory accounts for every particle-physics measurement made in a laboratory so far, with very few cracks, and yet leaves out gravity and most of the universe.`,
    summary: t`The Standard Model describes matter as quarks and leptons and three forces as the exchange of other particles: photons for electromagnetism, W and Z bosons for the weak force, gluons for the strong. The electromagnetic and weak forces are two aspects of one electroweak interaction, separated at low energy because the Higgs field gives mass to the W and Z but not to the photon. It has about 19 adjustable numbers, more once neutrino masses are included, and it has passed decades of tests.`,
    concepts: [
      { title: 'Force carriers', body: t`Photon and gluons are massless. The W weighs 80.4 GeV/$c^2$ and the Z 91.2, nearly a hundred protons each. The Higgs boson, found in 2012, weighs 125.` },
      { title: 'Why weak is weak', body: t`At its root the weak coupling is about twice the electromagnetic one. The force looks feeble at low energy because its carriers are so heavy that it reaches only about $10^{-18}$ m.` },
      { title: 'Only W changes flavour', body: t`Emitting a W turns an up-type quark into a down-type one or a neutrino into a charged lepton. Photons, gluons, the Z and the Higgs leave the type unchanged to first approximation. All beta decay goes through a W.` },
      { title: 'Quark mixing', body: t`The W mostly links partners in one generation but also crosses between them, with strengths given by the CKM matrix. That is how strange, charm and bottom particles decay.` },
      { title: 'Checked by prediction', body: t`Precision data pointed to the W, the Z, the top quark and the Higgs at about the right mass before each was found.` },
      { title: 'What is missing', body: t`Gravity, dark matter, dark energy, the masses of neutrinos in the original version, and the excess of matter over antimatter. It also gives no reason for its own masses and mixing angles.` },
    ],
    equations: [
      { tex: t`SU(3)_C\times SU(2)_L\times U(1)_Y`, label: 'The symmetry group: colour, weak isospin and hypercharge', vars: t`$SU(3)_C$: strong force, 8 gluons; $SU(2)_L\times U(1)_Y$: electroweak, giving $W^+,W^-,Z$ and the photon` },
      { tex: t`\text{range} \sim \frac{\hbar}{Mc}`, label: 'A heavy carrier means a short reach', vars: t`$M$: mass of the exchanged particle (kg); about $2.5\times10^{-18}$ m for the W; $\hbar=1.055\times10^{-34}$ J s` },
      { tex: t`\frac{G_F}{\sqrt2(\hbar c)^3} = \frac{g^2}{8(M_Wc^2)^2}`, label: `Fermi's weak constant is the coupling divided by the W mass squared`, vars: t`$G_F/(\hbar c)^3=1.166\times10^{-5}$ GeV$^{-2}$; $g\approx0.65$: weak coupling (dimensionless); $M_Wc^2=80.4$ GeV` },
      { tex: t`M_W = M_Z\cos\theta_W`, label: 'Lowest-order link between the W and Z masses', vars: t`$\theta_W$: weak mixing angle, with $\sin^2\theta_W\approx0.223$ in this definition` },
    ],
    misconception: t`"Standard Model" does not mean "final theory". It is known to be incomplete, since it contains no gravity and no dark matter. The puzzle is that experiments keep confirming it so precisely that they give little hint of what should replace it.`,
    quiz: [
      {
        q: t`Suppose the W boson had half its actual mass and the same coupling $g$. How would slow weak processes such as muon decay change? (Rates go as $G_F^2$.)`,
        choices: [t`16 times faster`, t`4 times faster`, t`Twice as slow`, t`No change, since $g$ is the same`],
        answer: 0,
        why: t`$G_F\propto g^2/M_W^2$ becomes 4 times larger, and the rate goes as its square. This is what it means to say that the weak force is weak because its carrier is heavy.`,
      },
      {
        q: t`Which process has to involve a W boson?`,
        choices: [t`$\pi^0\to\gamma\gamma$`, t`$e^+e^-\to\mu^+\mu^-$`, t`Two protons scattering elastically`, t`$\mu^-\to e^-\bar\nu_e\nu_\mu$`],
        answer: 3,
        why: t`A muon turns into its neutrino, a change of type and charge that only a W can bring about. The pion decay is electromagnetic, and electron-positron annihilation can go through a photon or a Z.`,
      },
      {
        q: t`The Z boson decays partly into neutrinos, which escape unseen. Its measured total width equals the visible part plus the amount expected for 3 types of neutrino. What does this tell us?`,
        choices: [t`Neutrinos have no mass`, t`There are exactly three light neutrino types that couple to the Z`, t`There can be no more than three quarks`, t`The Z decays only to neutrinos`],
        answer: 1,
        why: t`Each light type adds a fixed amount to the width and so shortens the Z's life. The measurement gives $2.996\pm0.007$ types. A fourth could still exist if it were heavier than half the Z mass or did not feel the weak force.`,
      },
    ],
    leadsTo: t`Neutrino masses are the first confirmed step beyond the original model. The underlying ideas (gauge symmetry, the Higgs mechanism, renormalization) are developed in the last galaxy.`,
  },

  neutrinos: {
    hook: t`About 60 billion neutrinos from the Sun pass through each square centimetre of you every second, by night as well as by day.`,
    summary: t`Neutrinos have no electric charge or colour, so they interact only through the weak force and gravity, and most of them cross the Earth without noticing it. They come in three flavours, electron, muon and tau, defined by the charged lepton they are produced with. A neutrino made as one flavour can be detected as another after travelling some distance. That is possible only if neutrinos have mass, which the original Standard Model said they did not.`,
    concepts: [
      { title: 'The missing solar neutrinos', body: t`From the 1960s Ray Davis found only a third of the electron neutrinos expected from the Sun. In 2001-2002 the SNO experiment counted all flavours together and found the full number: they had changed on the way.` },
      { title: 'Flavour is not mass', body: t`Each flavour is a superposition of three states of definite mass. These drift out of phase as they travel, so the mixture you detect changes with distance. It is quantum beating over hundreds of kilometres.` },
      { title: 'What we know and do not', body: t`Oscillations give differences between squared masses, so at least one neutrino has 0.05 eV/$c^2$ or more. They do not give the masses themselves, nor yet the order: whether the pair of close masses is lighter or heavier than the third.` },
      { title: 'Limits on the mass', body: t`The KATRIN experiment, studying tritium decay, puts the effective mass below 0.45 eV/$c^2$. Cosmological data suggest that the three together come to less than about 0.1 eV, but this depends on the model used.` },
      { title: 'Its own antiparticle?', body: t`With no charge, a neutrino could be identical to the antineutrino (Majorana). Experiments look for a rare double beta decay with no neutrinos coming out. None has been confirmed.` },
      { title: 'Messengers', body: t`Neutrinos from supernova 1987A reached us hours before its light. IceCube, a cubic kilometre of Antarctic ice, now records neutrinos from distant active galaxies.` },
    ],
    equations: [
      { tex: t`|\nu_\alpha\rangle = \sum_{i=1}^3U_{\alpha i}^*\,|\nu_i\rangle`, label: 'Each flavour is a mixture of mass states', vars: t`$\alpha=e,\mu,\tau$: flavour; $i$: state of definite mass $m_i$; $U$: PMNS mixing matrix, with elements of size up to 1` },
      { tex: t`P(\nu_\alpha\to\nu_\beta) = \sin^2(2\theta)\,\sin^2\left(1.27\,\frac{\Delta m^2L}{E}\right)`, label: 'Chance of a change of flavour, for two flavours in vacuum', vars: t`$\theta$: mixing angle; $\Delta m^2=m_2^2-m_1^2$ in eV$^2/c^4$; $L$: distance (km); $E$: energy (GeV)` },
      { tex: t`\Delta m^2_{21} \approx 7.5\times10^{-5}\ \mathrm{eV^2}, \qquad |\Delta m^2_{31}|\approx2.5\times10^{-3}\ \mathrm{eV^2}`, label: 'The two measured mass splittings (units with c = 1)', vars: t`The sign of $\Delta m^2_{31}$, the mass ordering, is not yet established` },
    ],
    misconception: t`The electron neutrino, muon neutrino and tau neutrino do not each have a definite mass. Flavour states and mass states are two different bases. If each flavour had its own mass, a neutrino would stay the flavour it was born with and there would be no oscillations.`,
    quiz: [
      {
        q: t`Oscillation experiments measure $\Delta m^2$. What can they not tell you by themselves?`,
        choices: [t`Whether at least one neutrino has mass`, t`How strongly the flavours mix`, t`How the change depends on distance and energy`, t`The mass of the lightest neutrino`],
        answer: 3,
        why: t`Add the same amount to all the squared masses and the differences do not change. Beta-decay kinematics and cosmology are sensitive to the absolute scale, and so far they give only upper limits.`,
      },
      {
        q: t`For $\Delta m^2=2.5\times10^{-3}\ \mathrm{eV}^2$ and 0.6 GeV neutrinos, the first oscillation maximum is at about 300 km. Where is it for 1.2 GeV?`,
        choices: [t`About 150 km`, t`About 600 km`, t`About 300 km`, t`About 1200 km`],
        answer: 1,
        why: t`The phase depends on $L/E$, so doubling the energy doubles the distance. That is why long-baseline experiments tune their beam energy to the distance between source and detector.`,
      },
      {
        q: t`SNO measured electron neutrinos through one reaction and all flavours together through another. The first gave a third of the predicted solar flux; the second gave all of it. What does this rule out?`,
        choices: [t`That our model of the Sun's core overestimates the neutrinos produced`, t`That neutrinos change flavour`, t`That neutrinos have mass`, t`That the Sun runs on fusion`],
        answer: 0,
        why: t`The total agrees with the solar model, so nothing is wrong with the Sun. The missing electron neutrinos arrive as muon and tau neutrinos, which earlier detectors could not see.`,
      },
    ],
    leadsTo: t`The ordering of the masses, CP violation among neutrinos and the Majorana question are being pursued by JUNO, Hyper-Kamiokande, DUNE and others. The answers bear on why there is matter at all.`,
  },
} satisfies GalaxyContent
