import type { GalaxyContent } from '../data/types'

const r = String.raw

export default {
  'special-relativity': {
    hook: r`GPS satellite clocks run about 7 microseconds a day slow because of their speed, and a navigation system that ignored it would drift by kilometres.`,
    summary: r`Maxwell's equations predict one speed for light without saying relative to what. Einstein took that at face value: the laws of physics, including the speed of light, are the same for every observer moving at constant velocity. The price is that time and distance cannot be the same for everyone. Moving clocks run slow, moving objects are shortened along their motion, and two events that are simultaneous for one observer need not be for another.`,
    concepts: [
      { title: 'Time dilation', body: r`A light pulse bouncing between two mirrors takes a longer, slanted path if the clock is moving. Light speed is fixed, so each tick must take longer. At $0.6c$ a clock runs slow by a factor of 1.25.` },
      { title: 'Length contraction', body: r`A ship measured as 100 m long at rest is 80 m long to someone it passes at $0.6c$. Only the direction of motion is affected.` },
      { title: 'Relativity of simultaneity', body: r`Lightning strikes both ends of a train at once according to someone on the platform. A passenger at the middle of the train, moving towards one strike, concludes that the front one happened first. Both are right.` },
      { title: 'Spacetime interval', body: r`Observers disagree about $\Delta t$ and $\Delta x$ but agree on $(c\Delta t)^2 - \Delta x^2$. It plays the part that distance plays under rotation.` },
      { title: 'Adding velocities', body: r`Fire a probe at $0.5c$ from a ship moving at $0.5c$ and it travels at $0.8c$, not $c$. No combination of speeds below $c$ ever reaches $c$.` },
      { title: 'Muons as proof', body: r`Muons made about 10 km up live 2.2 µs on average, enough for only 660 m at nearly light speed. Many reach the ground, because in our frame their clocks run slow.` },
    ],
    equations: [
      { tex: r`\Delta t = \gamma\,\Delta\tau,\qquad \gamma = \frac{1}{\sqrt{1 - v^2/c^2}}`, label: 'A moving clock is measured to run slow', vars: r`$\Delta\tau$ proper time, measured by one clock present at both events (s); $\Delta t$ time between them in a frame where that clock moves at speed $v$ (m/s); $c = 2.998\times10^8$ m/s` },
      { tex: r`L = \frac{L_0}{\gamma}`, label: 'A moving object is shorter along its motion', vars: r`$L_0$ length in the object's own rest frame (m); $L$ length measured in a frame where it moves (m)` },
      { tex: r`x' = \gamma(x - vt),\qquad t' = \gamma\!\left(t - \frac{vx}{c^2}\right)`, label: 'Lorentz transformation: translating between observers', vars: r`primed frame moves at $+v$ along $x$, with the origins together at $t = t' = 0$; $x$ in m, $t$ in s` },
      { tex: r`u = \frac{u' + v}{1 + u'v/c^2}`, label: 'Speeds do not simply add', vars: r`$u'$ velocity along $x$ in the moving frame; $v$ velocity of that frame; $u$ velocity in the original frame (all m/s)` },
    ],
    misconception: r`Time dilation is often described as something that happens to the fast traveller, who should feel time dragging. Nobody feels anything odd. Your own clock always ticks normally, and each of two passing observers measures the other's clock as slow. That is consistent because they disagree about which distant events are simultaneous.`,
    quiz: [
      {
        q: r`A ship travels to a star 8 light-years away (in Earth's frame) at $0.8c$. How much does the pilot age on the way?`,
        choices: [r`10 years`, r`6 years`, r`8 years`, r`16.7 years`],
        answer: 1,
        why: r`Earth measures $8/0.8 = 10$ years. With $\gamma = 1/0.6$, the pilot's clock advances $10\times 0.6 = 6$ years. For the pilot the distance is contracted to 4.8 light-years, which gives the same 6 years. The answer 16.7 multiplies by $\gamma$ when it should divide.`,
      },
      {
        q: r`A ship moving away from you at $0.9c$ switches on a headlight pointing forward. How fast does the light travel, as measured by you?`,
        choices: [r`$1.9c$`, r`$0.1c$`, r`$0.95c$`, r`$c$`],
        answer: 3,
        why: r`Putting $u' = c$ into the addition formula gives exactly $c$ whatever $v$ is. Motion of the source changes the colour of the light, not its speed.`,
      },
      {
        q: r`In your frame, two events happen at the same moment 300 m apart. What does an observer moving along the line between them say?`,
        choices: [r`They were not simultaneous`, r`They were simultaneous, but closer together`, r`They were simultaneous, because simultaneity is a fact`, r`One of them could have caused the other`],
        answer: 0,
        why: r`With $\Delta t = 0$ and $\Delta x \ne 0$, the transformation gives $\Delta t' = -\gamma v\Delta x/c^2$, which is not zero. The interval is spacelike in every frame, so neither event can have caused the other.`,
      },
    ],
    leadsTo: r`Relativistic energy and momentum come next, where $E = mc^2$ appears. Relativistic electrodynamics shows magnetism as a consequence of all this, and the equivalence principle extends the ideas to gravity.`,
  },

  'relativistic-energy': {
    hook: r`The Sun loses about four million tonnes of mass every second, and that mass is what reaches us as sunlight.`,
    summary: r`At high speed the old formulas $p = mv$ and $\frac12mv^2$ stop being conserved in collisions. The versions that work bring in the factor $\gamma$, and they reveal that an object at rest still has energy $mc^2$. Energy and momentum are parts of a single quantity, and the combination $E^2 - (pc)^2$ is the same for all observers. Mass is not separately conserved: it can turn into other forms of energy and back.`,
    concepts: [
      { title: 'Rest energy', body: r`One gram has $9\times10^{13}$ J of rest energy, comparable to the energy of a 20-kiloton bomb. Usually it stays locked up, because the numbers of protons and neutrons do not change.` },
      { title: 'No reaching light speed', body: r`Kinetic energy is $(\gamma - 1)mc^2$, which grows without limit as $v$ approaches $c$. Protons in the LHC have about 7000 times their rest energy and still lag light by about 3 m/s.` },
      { title: 'Energy, momentum, mass', body: r`Picture a right triangle with sides $pc$ and $mc^2$ and hypotenuse $E$. Slow particles have a tiny $pc$ side; fast ones have $E \approx pc$.` },
      { title: 'Massless particles', body: r`Set $m = 0$ and you get $E = pc$. Light carries momentum despite having no mass, and a massless particle always travels at $c$.` },
      { title: 'Mass of a system', body: r`Heat a sealed pot or compress a spring and its mass goes up by $\Delta E/c^2$. A helium-4 nucleus is about 0.8% lighter than its separate protons and neutrons, which is the energy given up when it formed.` },
      { title: 'Units of eV', body: r`Particle physicists quote masses as energies: 0.511 MeV$/c^2$ for the electron and 938 MeV$/c^2$ for the proton. It saves carrying factors of $c$.` },
    ],
    equations: [
      { tex: r`E = \gamma mc^2 = mc^2 + K`, label: 'Total energy is rest energy plus kinetic energy', vars: r`$E$ total energy (J); $m$ mass, the same for all observers (kg); $K = (\gamma - 1)mc^2$ kinetic energy (J); $\gamma = 1/\sqrt{1 - v^2/c^2}$` },
      { tex: r`\mathbf p = \gamma m\mathbf v`, label: 'The momentum that is conserved at any speed', vars: r`$\mathbf p$ momentum (kg m/s); $\mathbf v$ velocity (m/s)` },
      { tex: r`E^2 = (pc)^2 + (mc^2)^2`, label: 'Links energy, momentum and mass without mentioning speed', vars: r`$p$ magnitude of momentum (kg m/s); $c = 2.998\times10^8$ m/s. It holds for massless particles too` },
    ],
    misconception: r`Older books say that mass increases with speed. Modern usage keeps mass as a fixed property and puts the $\gamma$ into energy and momentum. A fast electron has not gained more "stuff", and it cannot become a black hole by moving quickly, since in its own frame it is simply at rest.`,
    quiz: [
      {
        q: r`A particle's kinetic energy equals its rest energy. How fast is it moving?`,
        choices: [r`$c$`, r`$0.50c$`, r`$0.87c$`, r`$0.71c$`],
        answer: 2,
        why: r`$K = (\gamma - 1)mc^2 = mc^2$ gives $\gamma = 2$, so $v/c = \sqrt{1 - 1/4} = 0.87$. Using $\frac12mv^2 = mc^2$ gives $1.4c$, a sign that the classical formula does not apply here.`,
      },
      {
        q: r`Two identical lumps of clay, each of mass $m$, collide head-on at $0.6c$ and stick together at rest. What is the mass of the combined lump?`,
        choices: [r`$2.5m$`, r`$2m$`, r`$1.6m$`, r`$1.25m$`],
        answer: 0,
        why: r`Each lump has energy $\gamma mc^2 = 1.25mc^2$. The final lump is at rest, so all $2.5mc^2$ is rest energy. The lost kinetic energy shows up as heat, and that heat has mass.`,
      },
      {
        q: r`An electron has total energy 1.30 MeV and rest energy 0.51 MeV. What is $pc$?`,
        choices: [r`0.79 MeV`, r`1.20 MeV`, r`1.40 MeV`, r`1.81 MeV`],
        answer: 1,
        why: r`$pc = \sqrt{1.30^2 - 0.51^2} \approx 1.20$ MeV. Simply subtracting gives 0.79 MeV, which is the kinetic energy. The quantities combine as sides of a right triangle, not along a line.`,
      },
    ],
    leadsTo: r`The Compton effect applies these rules to light striking an electron. Binding energy in the nucleus, collisions in particle accelerators and the field tensor of relativistic electrodynamics all start from here.`,
  },

  blackbody: {
    hook: r`Iron glows red, then orange, then white as it heats, and explaining why it does not blaze with ultraviolet instead took the first quantum idea in physics.`,
    summary: r`Any warm object gives off a smooth spread of radiation that depends mainly on its temperature. Classical physics gave every wave mode in a hot cavity the same average energy, $kT$, and since there are ever more modes at short wavelengths it predicted infinite energy. Planck got the measured curve by assuming that a mode of frequency $f$ can only hold energy in steps of $hf$. When $hf$ is much larger than $kT$ the first step is out of reach, and the mode stays dark.`,
    concepts: [
      { title: 'What a blackbody is', body: r`An ideal absorber, well imitated by a small hole in an oven. Light that enters bounces around until absorbed, so what comes out depends only on the temperature and not on the walls.` },
      { title: 'Hotter means bluer', body: r`The Sun's surface, at about 5800 K, peaks near 500 nm. You, at about 305 K at the skin, peak near 9.5 µm in the infrared, which is what thermal cameras see.` },
      { title: 'Hotter means much brighter', body: r`Radiated power grows as the fourth power of temperature. Double the absolute temperature and an object gives off 16 times as much from the same surface.` },
      { title: 'Ultraviolet catastrophe', body: r`The classical formula fits at long wavelengths and climbs without limit at short ones. It is not slightly wrong; it says every warm object should radiate infinite power.` },
      { title: 'Energy in steps', body: r`Imagine a vending machine whose drinks cost far more than the coins you carry. High-frequency modes have an entry price $hf$ that thermal jostling of size $kT$ can rarely pay.` },
    ],
    equations: [
      { tex: r`u(f,T) = \frac{8\pi hf^3}{c^3}\,\frac{1}{e^{hf/kT} - 1}`, label: "Planck's law: energy per volume at each frequency", vars: r`$u$ energy per volume per frequency interval (J s/m³); $f$ frequency (Hz); $T$ temperature (K); $h = 6.626\times10^{-34}$ J s; $k = 1.381\times10^{-23}$ J/K` },
      { tex: r`\lambda_{\max}T = 2.898\times10^{-3}\ \text{m K}`, label: "Wien's law: the peak wavelength shrinks as temperature rises", vars: r`$\lambda_{\max}$ wavelength at the peak of the spectrum per unit wavelength (m)` },
      { tex: r`\frac{P}{A} = \varepsilon\sigma T^4`, label: 'Stefan-Boltzmann law: total power radiated by each square metre', vars: r`$P$ power (W); $A$ area (m²); $\varepsilon$ emissivity, 1 for a perfect blackbody; $\sigma = 5.670\times10^{-8}$ W/(m² K⁴)` },
    ],
    misconception: r`The word "black" suggests an object that gives off nothing. It refers only to absorption: a blackbody reflects no light. Since good absorbers are also good emitters, a blackbody is the best thermal radiator possible at its temperature. The Sun is a fairly good one.`,
    quiz: [
      {
        q: r`Star A has a surface temperature of 3000 K and star B, of the same size, 6000 K. How do they compare?`,
        choices: [r`B gives off twice the power and peaks at half the wavelength`, r`B gives off 16 times the power and peaks at twice the wavelength`, r`B gives off 4 times the power and peaks at half the wavelength`, r`B gives off 16 times the power and peaks at half the wavelength`],
        answer: 3,
        why: r`Power per area goes as $T^4$, so doubling $T$ gives $2^4 = 16$. The peak wavelength goes as $1/T$, so it halves, moving from the infrared to the visible.`,
      },
      {
        q: r`Why does Planck's assumption remove the ultraviolet catastrophe?`,
        choices: [r`High-frequency modes do not exist in a real cavity`, r`High-frequency modes need so much energy per step that they are hardly ever excited`, r`High-frequency light is absorbed by the walls before it can escape`, r`High-frequency light travels more slowly inside the cavity`],
        answer: 1,
        why: r`The modes are still there, in growing numbers. But their average energy falls roughly as $e^{-hf/kT}$, which beats any growth in their number, so the total stays finite.`,
      },
      {
        q: r`At a given temperature, a mode has $hf$ much smaller than $kT$. What is its average energy, approximately?`,
        choices: [r`$kT$, as classical physics says`, r`Zero`, r`$hf$`, r`$hf\,e^{-hf/kT}$`],
        answer: 0,
        why: r`For small $x$, $e^x - 1 \approx x$, so $hf/(e^{hf/kT} - 1) \approx kT$. The steps are too fine to notice. This is why radio engineers can use the classical formula at room temperature.`,
      },
    ],
    leadsTo: r`Taking Planck's steps seriously for light itself leads to the photoelectric effect. The full derivation belongs to the photon gas in statistical physics, and the cosmic microwave background is a nearly perfect blackbody at 2.725 K.`,
  },

  photons: {
    hook: r`Your skin can sit all evening in front of a warm fire and never tan, while a short time in weak ultraviolet will burn it, because what counts is the energy of each photon.`,
    summary: r`Light delivers its energy in packets, called photons, each with energy $hf$. Shine light on a metal and an electron comes out only if a single photon carries enough energy to free it; brighter light of the same colour frees more electrons but does not make them faster. Photons also carry momentum. When X-rays bounce off electrons, they lose energy and change wavelength exactly as colliding particles should.`,
    concepts: [
      { title: 'One photon, one electron', body: r`An electron in the metal absorbs a whole photon or nothing. It pays the work function $\phi$ to get out and keeps the rest as kinetic energy.` },
      { title: 'Threshold frequency', body: r`For sodium, with $\phi \approx 2.3$ eV, the light must have a wavelength shorter than about 540 nm. Red light, however bright, frees essentially nothing.` },
      { title: 'Stopping voltage', body: r`Apply a reverse voltage until even the fastest electrons turn back. Plot that voltage against frequency and the slope is $h/e$, the same for every metal.` },
      { title: 'Photon momentum', body: r`A photon has $p = h/\lambda$. Sunlight falling on a perfect mirror in space near Earth pushes with about 9 µN per square metre, enough to steer a solar sail.` },
      { title: 'Compton scattering', body: r`An X-ray photon knocks into an almost free electron and leaves with a longer wavelength. The change depends on the angle alone and is at most 0.0049 nm.` },
    ],
    equations: [
      { tex: r`E = hf = \frac{hc}{\lambda}`, label: 'Energy of one photon', vars: r`$f$ frequency (Hz); $\lambda$ wavelength (m); $h = 6.626\times10^{-34}$ J s. A handy form is $hc \approx 1240$ eV nm` },
      { tex: r`K_{\max} = hf - \phi = eV_0`, label: 'The fastest photoelectrons keep what is left after escaping', vars: r`$K_{\max}$ largest kinetic energy (J); $\phi$ work function of the metal (J); $e$ elementary charge (C); $V_0$ stopping voltage (V)` },
      { tex: r`\lambda' - \lambda = \frac{h}{m_ec}(1 - \cos\theta)`, label: 'How much a photon stretches when it bounces off an electron', vars: r`$\lambda$, $\lambda'$ wavelength before and after (m); $\theta$ angle of scattering; $m_e$ electron mass (kg); $h/m_ec = 2.426\times10^{-12}$ m` },
    ],
    misconception: r`"Dim light takes a while to knock electrons out, because energy has to build up." That is what a wave spread over the surface would do, and for very dim light the delay would be long enough to notice. Experiments see electrons at once. In dim light photons are rare, but each one that arrives is as energetic as in bright light.`,
    quiz: [
      {
        q: r`Violet light frees electrons from a metal. You double its intensity and keep its colour. What changes?`,
        choices: [r`The electrons come out with twice the kinetic energy`, r`Nothing changes, since the frequency is the same`, r`Twice as many electrons come out per second, with the same maximum energy`, r`More electrons come out, and each is faster`],
        answer: 2,
        why: r`Double the intensity at the same frequency means twice as many photons of the same energy. Each electron deals with only one photon, so $K_{\max} = hf - \phi$ does not change.`,
      },
      {
        q: r`Light of 400 nm (about 3.1 eV) hits a metal with a work function of 2.1 eV. The wavelength is then changed to 200 nm. What happens to $K_{\max}$?`,
        choices: [r`It rises from 1.0 eV to about 4.1 eV`, r`It doubles, from 1.0 eV to 2.0 eV`, r`It halves`, r`It rises from 3.1 eV to 6.2 eV`],
        answer: 0,
        why: r`The photon energy doubles to 6.2 eV but the exit fee stays at 2.1 eV, leaving 4.1 eV. The kinetic energy grows by more than a factor of 2 because the fee is paid only once.`,
      },
      {
        q: r`Why was the Compton shift discovered with X-rays and not with visible light?`,
        choices: [r`Visible photons carry no momentum`, r`Visible light does not scatter from electrons`, r`Visible light would be shifted to shorter wavelengths instead`, r`The shift is the same size in nanometres, and tiny compared with a visible wavelength`],
        answer: 3,
        why: r`The shift is at most 0.0049 nm for any wavelength. That is several per cent of an X-ray wavelength of 0.07 nm but about one part in 100,000 for green light.`,
      },
    ],
    leadsTo: r`If waves can act like particles, perhaps particles can act like waves: that is matter waves. Photon energies also decode atomic spectra in the Bohr atom, and photons get their full quantum treatment in quantum light.`,
  },

  'matter-waves': {
    hook: r`Electron microscopes can resolve single atoms because a fast electron has a wavelength about a hundred thousand times shorter than that of visible light.`,
    summary: r`De Broglie proposed that everything with momentum has a wavelength $\lambda = h/p$, and electrons fired at crystals do diffract just as X-rays do. Sent through two slits one at a time, electrons arrive as single dots, yet the dots build up into an interference pattern. The wave gives the probability of each landing place. Since a wave with a definite wavelength is spread out and a short pulse contains many wavelengths, position and momentum cannot both be sharply defined.`,
    concepts: [
      { title: 'De Broglie wavelength', body: r`An electron accelerated through 100 V has $\lambda = 0.12$ nm, about the size of an atom. A thrown baseball has about $10^{-34}$ m, which is why it never seems to diffract.` },
      { title: 'One at a time', body: r`With electrons so rare that only one is in the apparatus, the stripes still build up, dot by dot. Each electron's wave passes through both slits.` },
      { title: 'Which-path information', body: r`If anything records which slit the electron used, the stripes vanish. What matters is that the record exists, not whether someone looks at it.` },
      { title: 'Wave packets', body: r`Add waves of slightly different wavelength and they reinforce in one region and cancel elsewhere. The narrower the packet, the wider the range of wavelengths it needs.` },
      { title: 'Uncertainty principle', body: r`An electron confined to a region the size of an atom, 0.1 nm, must have a kinetic energy of the order of 10 eV. This is why atoms do not collapse: squeezing the electron closer costs energy.` },
    ],
    equations: [
      { tex: r`\lambda = \frac hp`, label: 'Every moving object has a wavelength', vars: r`$\lambda$ wavelength (m); $h = 6.626\times10^{-34}$ J s; $p$ momentum (kg m/s)` },
      { tex: r`\Delta x\,\Delta p \ge \frac\hbar2`, label: 'Position and momentum cannot both be sharp', vars: r`$\Delta x$, $\Delta p$ standard deviations (m, kg m/s) along the same axis; $\hbar = h/2\pi = 1.055\times10^{-34}$ J s` },
      { tex: r`\lambda = \frac{h}{\sqrt{2mK}}`, label: 'Wavelength from kinetic energy, for slow particles', vars: r`$m$ mass (kg); $K$ kinetic energy (J), much less than $mc^2$. For electrons, $\lambda \approx 1.23\ \text{nm}/\sqrt{V}$ with $V$ the accelerating voltage in volts` },
    ],
    misconception: r`The uncertainty principle is often explained as clumsiness: looking at an electron gives it a kick. Measurement can disturb things, but that is not the point. A state with a precise position and a precise momentum does not exist, just as no sound can be both an instantaneous click and a pure tone.`,
    quiz: [
      {
        q: r`An electron and a proton have the same kinetic energy, both far below light speed. Which has the longer wavelength?`,
        choices: [r`The proton, because it is heavier`, r`They are equal, because their energies are equal`, r`The electron, because its momentum is smaller`, r`The electron, because its momentum is larger`],
        answer: 2,
        why: r`$p = \sqrt{2mK}$, so at equal energy the lighter particle has less momentum and a wavelength about $\sqrt{1836} \approx 43$ times longer.`,
      },
      {
        q: r`In a two-slit experiment with single electrons, you cover one slit halfway through the run. What happens to the electrons that arrive afterwards?`,
        choices: [r`They still form stripes, at half the brightness`, r`They spread out with no two-slit stripes`, r`They stop arriving`, r`They form stripes twice as far apart`],
        answer: 1,
        why: r`The stripes need both paths to be open for every electron. With one slit you get a single broad patch. Some places that were dark now receive electrons, so closing a path has increased the number arriving there.`,
      },
      {
        q: r`You squeeze an electron into a box one third as wide. Roughly what happens to its minimum kinetic energy?`,
        choices: [r`It goes up 9 times`, r`It goes up 3 times`, r`It stays the same`, r`It drops to one ninth`],
        answer: 0,
        why: r`Momentum spread goes as $1/\Delta x$, so it triples, and kinetic energy goes as $p^2$. The factor of 9 is exact for an ideal box with hard walls.`,
      },
    ],
    leadsTo: r`The Schrödinger equation says how these waves move and change. The wave function in quantum mechanics gives them their precise meaning, and electron diffraction becomes a tool for crystal structure.`,
  },

  'bohr-atom': {
    hook: r`Helium was found in the Sun's spectrum before it was identified on Earth, because every element absorbs and emits its own set of sharp colours.`,
    summary: r`Pass a current through hydrogen gas and it glows at a few exact wavelengths instead of a smooth rainbow. Bohr explained this by allowing the electron only certain orbits, those whose angular momentum is a whole multiple of $\hbar$, and letting it jump between them by emitting or absorbing one photon. The energies come out right for hydrogen. The picture of an electron circling like a planet does not survive, but energy levels and photon jumps do.`,
    concepts: [
      { title: 'Line spectra', body: r`Hydrogen's visible lines are at 656, 486, 434 and 410 nm. The pattern is as particular as a barcode, so you can identify hydrogen in a galaxy a billion light-years away.` },
      { title: 'Allowed orbits', body: r`The orbit radii are $n^2$ times 0.053 nm. One way to see why: a whole number of de Broglie wavelengths must fit around the circle.` },
      { title: 'Energy levels', body: r`Hydrogen's levels are $-13.6$ eV, $-3.40$ eV, $-1.51$ eV and so on, crowding towards zero. Zero is where the electron breaks free.` },
      { title: 'Jumps make photons', body: r`Fall from $n = 3$ to $n = 2$ and the atom sheds 1.89 eV as one red photon of 656 nm. To climb back it must absorb exactly the same energy.` },
      { title: 'Where Bohr fails', body: r`The model gives the wrong angular momentum for the ground state ($\hbar$, when it is really 0), cannot handle helium, and says nothing about how bright each line is.` },
    ],
    equations: [
      { tex: r`E_n = -\frac{m_ee^4}{8\varepsilon_0^2h^2}\,\frac{Z^2}{n^2} = -13.6\ \text{eV}\,\frac{Z^2}{n^2}`, label: 'Allowed energies for a single electron around a nucleus', vars: r`$n = 1, 2, 3, \dots$; $Z$ nuclear charge number (1 for hydrogen); $m_e$ electron mass (kg); $\varepsilon_0 = 8.854\times10^{-12}$ F/m; $e$ elementary charge (C)` },
      { tex: r`\frac1\lambda = R_H\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)`, label: 'Wavelengths of the hydrogen lines', vars: r`$n_2 > n_1$ whole numbers; $R_H = 1.097\times10^7$ m⁻¹; $\lambda$ wavelength (m)` },
      { tex: r`r_n = \frac{n^2a_0}{Z},\qquad a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m_ee^2} = 0.0529\ \text{nm}`, label: 'Size of the orbits, still the natural size of an atom', vars: r`$r_n$ orbit radius (m); $a_0$ Bohr radius` },
    ],
    misconception: r`The planet-like picture is so familiar that it seems to be what an atom looks like. An electron in a hydrogen ground state has no path and no orbital angular momentum; it is a round cloud densest at the nucleus. The Bohr radius survives as the most likely distance from the nucleus, not as the radius of a track.`,
    quiz: [
      {
        q: r`Hydrogen gas at room temperature, with its atoms in the ground state, is hit by photons of 11.0 eV. What happens?`,
        choices: [r`They are absorbed, and the extra energy becomes motion of the electron`, r`They are absorbed, lifting the electron to $n = 2$`, r`They ionize the atoms`, r`They pass through, because no jump matches that energy`],
        answer: 3,
        why: r`From $-13.6$ eV the available jumps are 10.2 eV to $n = 2$ and 12.1 eV to $n = 3$. A photon is absorbed whole or not at all. A passing electron with 11.0 eV could excite the atom, since it can give up just part of its energy.`,
      },
      {
        q: r`How much energy is needed to remove the remaining electron from a He⁺ ion in its ground state?`,
        choices: [r`54.4 eV`, r`27.2 eV`, r`13.6 eV`, r`6.8 eV`],
        answer: 0,
        why: r`Energies go as $Z^2$, so $4\times13.6 = 54.4$ eV. One factor of 2 comes from the doubled charge and another from the orbit being half the size.`,
      },
      {
        q: r`Which jump in hydrogen gives the photon of longest wavelength?`,
        choices: [r`$n = 2$ to $n = 1$`, r`$n = 4$ to $n = 3$`, r`$n = 5$ to $n = 2$`, r`$n = 3$ to $n = 2$`],
        answer: 1,
        why: r`Long wavelength means low energy. The levels crowd together as $n$ grows, so 4 to 3 releases only 0.66 eV (1875 nm), compared with 1.89 eV for 3 to 2 and 10.2 eV for 2 to 1.`,
      },
    ],
    leadsTo: r`The hydrogen atom in quantum mechanics replaces orbits with orbitals. Energy levels and photon jumps are the basis of lasers, of stellar spectra and of molecular spectroscopy.`,
  },

  'schrodinger-intro': {
    hook: r`Fusion in the Sun depends on protons leaking through a barrier that they do not have the energy to climb, and this equation tells you how often that happens.`,
    summary: r`The Schrödinger equation plays the role of Newton's second law for matter waves: give it the forces, as a potential energy, and it tells you how the wave function $\psi$ behaves. The square $|\psi|^2$ is the probability per unit length of finding the particle at each place. When a particle is confined, only waves that fit are allowed, and that alone makes its energy come in steps.`,
    concepts: [
      { title: 'The wave function', body: r`$\psi$ is not a thing you can detect directly. Its square is a probability density: the area under $|\psi|^2$ between two points is the chance of finding the particle there, and the total area must be 1.` },
      { title: 'Particle in a box', body: r`Like a guitar string, the wave must vanish at the walls, so a whole number of half wavelengths fits. An electron in a 1 nm box has a lowest energy of 0.38 eV and the next at 1.5 eV.` },
      { title: 'Zero-point energy', body: r`A confined particle can never be at rest. The lowest allowed wave still has curvature, and curvature of $\psi$ is kinetic energy.` },
      { title: 'Tunnelling', body: r`Inside a barrier the wave does not stop at once but dies away exponentially. If the barrier is thin, some is left at the far side. Scanning tunnelling microscopes use this: 0.1 nm more gap cuts the current about tenfold.` },
      { title: 'Real walls are soft', body: r`In a well of finite depth the wave leaks a little into the walls. Its effective width is larger, so the energies are a bit lower than in an ideal box, and only a limited number of bound states exist.` },
    ],
    equations: [
      { tex: r`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + U(x)\,\psi = E\,\psi`, label: 'Kinetic plus potential energy equals total energy, for a wave', vars: r`$\psi(x)$ wave function (m$^{-1/2}$ in one dimension); $U(x)$ potential energy (J); $E$ total energy (J); $m$ mass (kg); $\hbar = 1.055\times10^{-34}$ J s` },
      { tex: r`\int_{-\infty}^{\infty}|\psi(x)|^2\,dx = 1`, label: 'The particle must be somewhere', vars: r`$|\psi|^2$ probability per unit length (1/m)` },
      { tex: r`E_n = \frac{n^2h^2}{8mL^2}`, label: 'Allowed energies in a box with hard walls', vars: r`$n = 1, 2, 3, \dots$; $L$ width of the box (m); $m$ mass of the particle (kg)` },
      { tex: r`T \approx e^{-2\kappa L},\qquad \kappa = \frac{\sqrt{2m(U_0 - E)}}{\hbar}`, label: 'Chance of tunnelling, up to a factor of order one', vars: r`$T$ transmission probability; $L$ barrier width (m); $U_0$ barrier height (J), greater than $E$; valid when $\kappa L \gg 1$` },
    ],
    misconception: r`Tunnelling is sometimes explained as the particle borrowing energy to get over the wall and paying it back. No such loan is needed. The particle has the same energy on both sides, and what leaks through the barrier is the tail of its wave.`,
    quiz: [
      {
        q: r`An electron is in the $n = 2$ state of a box with hard walls. Where are you least likely to find it, apart from at the walls?`,
        choices: [r`One quarter of the way across`, r`At the centre`, r`It is equally likely everywhere`, r`Three quarters of the way across`],
        answer: 1,
        why: r`Two half wavelengths fit in the box, with a node in the middle where $|\psi|^2 = 0$. The quarter points are the most likely. A classical ball bouncing back and forth would be found with equal chance anywhere.`,
      },
      {
        q: r`The energy of an electron in the ground state of a box is 1 eV. How much energy is needed to lift it from $n = 1$ to $n = 3$?`,
        choices: [r`2 eV`, r`3 eV`, r`8 eV`, r`9 eV`],
        answer: 2,
        why: r`Energies go as $n^2$, so $E_3 = 9$ eV and the difference is $9 - 1 = 8$ eV. The answer 2 eV assumes evenly spaced levels, which is true of a quantum spring but not of a box.`,
      },
      {
        q: r`A thick barrier lets through a fraction $10^{-4}$ of the particles. Roughly what fraction gets through if it is made twice as thick?`,
        choices: [r`$10^{-8}$`, r`$5\times10^{-5}$`, r`$2.5\times10^{-5}$`, r`$10^{-5}$`],
        answer: 0,
        why: r`The dependence on width is exponential. Going through two layers multiplies the two factors: $10^{-4}\times10^{-4}$. This sensitivity is why radioactive half-lives range from microseconds to billions of years.`,
      },
    ],
    leadsTo: r`Quantum mechanics begins by taking the wave function apart carefully, followed by wells, barriers and tunnelling in detail. Alpha decay and stellar fusion both depend on the last formula here.`,
  },

  'many-electron-atoms': {
    hook: r`Neon will not react with anything and sodium, one electron further along, burns in water, and the reason is a rule about how electrons may share an atom.`,
    summary: r`Electrons carry a built-in angular momentum called spin, with only two possible results when measured along any axis. The Pauli exclusion principle says that no two electrons in an atom can have the same complete set of quantum numbers, so they cannot all crowd into the lowest state. They fill it two at a time, level by level, and the chemistry of an element is set mostly by its outermost few.`,
    concepts: [
      { title: 'Four quantum numbers', body: r`$n$ sets the shell, $l$ the orbital's shape, $m_l$ its orientation and $m_s$ the spin direction. Shell $n$ has room for $2n^2$ electrons: 2, 8, 18, 32.` },
      { title: 'Spin', body: r`Stern and Gerlach sent silver atoms through an uneven magnetic field and saw two separate spots, not a smear. Spin has two outcomes, $+\hbar/2$ or $-\hbar/2$, and is not literal rotation.` },
      { title: 'Pauli exclusion', body: r`Without it, every electron of a uranium atom would drop into the 1s state and chemistry would hardly exist. It also keeps solid matter from being squeezed much smaller.` },
      { title: 'Screening', body: r`Inner electrons hide part of the nuclear charge from outer ones. Sodium's outer electron is bound by 5.1 eV, not the 180 eV or so that an unscreened charge of 11 would give at $n = 3$.` },
      { title: 'Why 4s fills before 3d', body: r`In hydrogen, energy depends on $n$ alone. In larger atoms, electrons with low $l$ spend more time near the nucleus, feel more of its charge and are bound more tightly.` },
      { title: 'Characteristic X-rays', body: r`Knock out an inner electron and one from a higher shell falls in, emitting an X-ray whose energy rises roughly as $(Z - 1)^2$. Moseley used this to put the elements in order.` },
    ],
    equations: [
      { tex: r`S_z = m_s\hbar,\qquad m_s = \pm\tfrac12`, label: 'Measuring electron spin along any axis gives one of two values', vars: r`$S_z$ component of spin angular momentum (J s); $\hbar = 1.055\times10^{-34}$ J s` },
      { tex: r`l = 0, 1, \dots, n-1;\qquad m_l = -l, \dots, +l`, label: 'Which orbitals exist in each shell', vars: r`$n$ principal quantum number; $l$ orbital angular momentum number (0, 1, 2, 3 are s, p, d, f); $m_l$ its component along an axis` },
      { tex: r`E \approx -13.6\ \text{eV}\,\frac{Z_{\text{eff}}^2}{n^2}`, label: 'A rough energy for an electron that is partly screened', vars: r`$Z_{\text{eff}}$ effective nuclear charge felt by that electron, between 1 and $Z$ in a neutral atom` },
      { tex: r`E_{K\alpha} \approx 10.2\ \text{eV}\,(Z - 1)^2`, label: "Moseley's law: X-ray energy reveals the atomic number", vars: r`$E_{K\alpha}$ photon energy for the jump from $n = 2$ to $n = 1$ (eV); $Z$ atomic number` },
    ],
    misconception: r`Spin suggests a tiny ball turning on its axis. If the electron were a ball as large as experiments allow, its surface would have to move far faster than light to give the measured spin. Spin is an intrinsic property like charge: it always has the same size and it cannot be slowed down or sped up.`,
    quiz: [
      {
        q: r`How many electrons in one atom can have $n = 3$ and $l = 2$?`,
        choices: [r`2`, r`5`, r`6`, r`10`],
        answer: 3,
        why: r`For $l = 2$ there are $2l + 1 = 5$ orbitals, each holding two electrons of opposite spin. This 3d subshell accounts for the ten columns of transition metals.`,
      },
      {
        q: r`Suppose electrons had no spin but still obeyed the exclusion principle. Which atomic numbers would complete the first two shells?`,
        choices: [r`1 and 5`, r`2 and 10`, r`1 and 4`, r`2 and 8`],
        answer: 0,
        why: r`Each orbital would hold one electron. Shell 1 has one orbital, and shell 2 has four ($1 + 3$), so the closed shells come at 1 and $1 + 4 = 5$. Real atoms double this to 2 and 10.`,
      },
      {
        q: r`Why does potassium's outermost electron go into 4s and not 3d?`,
        choices: [r`The 3d subshell is already full`, r`The 4s level lies below 3d in every atom, including hydrogen`, r`The 4s electron penetrates closer to the nucleus and is less screened`, r`The exclusion principle forbids 3d for $Z = 19$`],
        answer: 2,
        why: r`An s electron has some chance of being found right at the nucleus, inside the screening electrons, and this lowers its energy below 3d. In hydrogen there are no other electrons to do any screening, and 3d is the lower of the two: $-1.51$ eV against $-0.85$ eV.`,
      },
    ],
    leadsTo: r`Quantum mechanics treats spin and identical particles properly. The exclusion principle goes on to explain metals through quantum statistics, and white dwarfs in astrophysics.`,
  },

  'nuclear-intro': {
    hook: r`A smoke detector, a radiocarbon date and a power station all depend on nuclei that are not quite stable.`,
    summary: r`A nucleus is a tight cluster of protons and neutrons, tens of thousands of times smaller than the atom, held together by a strong but short-ranged force that overcomes the protons' electrical repulsion. It weighs less than its parts, and the missing mass is its binding energy. Unstable nuclei change by emitting particles. No one can say when a particular nucleus will go, but each kind has a fixed chance per second, which gives exponential decay.`,
    concepts: [
      { title: 'Size and density', body: r`Radius grows as the cube root of the number of nucleons, so all nuclei have about the same density: $2.3\times10^{17}$ kg/m³. A teaspoon of it would weigh about a billion tonnes.` },
      { title: 'Strong force', body: r`Attractive out to roughly 2 fm and almost nothing beyond. Each nucleon sticks only to its neighbours, while every proton repels every other, so heavy nuclei need extra neutrons.` },
      { title: 'Binding energy curve', body: r`Energy per nucleon rises quickly to about 8.8 MeV near iron and nickel, then sinks slowly to 7.6 MeV at uranium. Joining light nuclei or splitting heavy ones moves towards the peak and releases energy.` },
      { title: 'Alpha, beta, gamma', body: r`Alpha decay throws out a helium nucleus. Beta decay turns a neutron into a proton, or the reverse, creating an electron or positron and a neutrino. Gamma decay is a photon from a nucleus settling down.` },
      { title: 'Half-life', body: r`After one half-life half remain, after two a quarter, after ten about a thousandth. Carbon-14's is about 5700 years, which suits the age of campfires and not of dinosaurs.` },
      { title: 'Decay without memory', body: r`A nucleus that has survived a billion years is no more likely to decay in the next second than one made today. Nuclei do not wear out.` },
    ],
    equations: [
      { tex: r`N(t) = N_0e^{-\lambda t},\qquad t_{1/2} = \frac{\ln 2}{\lambda}`, label: 'Radioactive decay and its half-life', vars: r`$N$ number of undecayed nuclei; $N_0$ number at $t = 0$; $\lambda$ decay constant, the chance per unit time (1/s); $t_{1/2}$ half-life (s)` },
      { tex: r`B = \left[Zm_{\text H} + (A - Z)m_n - m_{\text{atom}}\right]c^2`, label: 'Binding energy from missing mass', vars: r`$Z$ number of protons; $A$ total nucleons; $m_{\text H}$ mass of a hydrogen atom, $m_n$ of a neutron, $m_{\text{atom}}$ of the neutral atom (kg, or u with 1 u $= 931.5$ MeV$/c^2$)` },
      { tex: r`R \approx (1.2\ \text{fm})\,A^{1/3}`, label: 'Nuclear radius grows slowly with nucleon number', vars: r`$R$ radius (1 fm $= 10^{-15}$ m); $A$ number of nucleons` },
      { tex: r`\text{activity} = \lambda N`, label: 'Decays per second in a sample', vars: r`activity in becquerels (1 Bq = 1 decay per second)` },
    ],
    misconception: r`Binding energy sounds like energy stored in the nucleus, ready to be let out. It is the opposite: the energy already given away when the nucleus formed, and the amount you would have to supply to take it apart. Tightly bound iron is the worst fuel there is.`,
    quiz: [
      {
        q: r`A sample has a half-life of 3 hours. What fraction has decayed after 9 hours?`,
        choices: [r`7/8`, r`1/8`, r`All of it, since 9 is more than twice 3`, r`2/3`],
        answer: 0,
        why: r`Three half-lives leave $(1/2)^3 = 1/8$, so $7/8$ has decayed. The answer $1/8$ is what remains, and the question asked what has gone.`,
      },
      {
        q: r`Uranium-238 ($Z = 92$) emits an alpha particle, and the product then undergoes two beta-minus decays. What is left?`,
        choices: [r`Thorium-234 ($Z = 90$)`, r`Uranium-234 ($Z = 92$)`, r`Uranium-238 ($Z = 92$)`, r`Radium-230 ($Z = 88$)`],
        answer: 1,
        why: r`The alpha removes 4 nucleons and 2 protons: $A = 234$, $Z = 90$. Each beta-minus turns a neutron into a proton, raising $Z$ by 1 and leaving $A$ alone, so $Z$ climbs back to 92.`,
      },
      {
        q: r`Two deuterium nuclei, bound by 1.1 MeV per nucleon, fuse to make helium-4, bound by 7.1 MeV per nucleon. About how much energy is released?`,
        choices: [r`6 MeV`, r`12 MeV`, r`28 MeV`, r`24 MeV`],
        answer: 3,
        why: r`Each of the 4 nucleons becomes more tightly bound by about 6 MeV, giving 24 MeV. The figure 28 MeV is the total binding energy of helium and forgets the 4.4 MeV already given up in forming the two deuterons.`,
      },
    ],
    leadsTo: r`Particles and forces looks inside the protons and neutrons. Nuclear models, fission and fusion follow in nuclear and particle physics, and the binding curve explains which elements stars can make.`,
  },

  'particles-intro': {
    hook: r`About 60 billion neutrinos from the Sun cross each square centimetre of you every second, and they are one of only a dozen kinds of matter particle known.`,
    summary: r`Everyday matter needs only three elementary particles: the up quark, the down quark and the electron. A proton is two ups and a down; a neutron is two downs and an up. Add the electron neutrino, then two heavier copies of the whole set, and you have all the matter particles found so far. They act on each other through the strong, electromagnetic and weak forces, each carried by its own particles, and through gravity, which has no confirmed carrier.`,
    concepts: [
      { title: 'Quarks', body: r`Six kinds, with charges of $+\frac23e$ or $-\frac13e$. They are only found bound together: pull two apart and the energy you put in makes new quarks before you can isolate one.` },
      { title: 'Leptons', body: r`The electron, muon and tau, each with a matching neutrino. They ignore the strong force. The muon is like an electron 207 times heavier and lives 2.2 µs.` },
      { title: 'Force carriers', body: r`Photons carry electromagnetism, gluons the strong force, and W and Z bosons the weak force. The W and Z are about 86 and 97 times as heavy as a proton, which is why the weak force has such a tiny range.` },
      { title: 'Antimatter', body: r`Each particle has a partner of equal mass and opposite charge. Meeting, they turn into other particles. Hospitals use the two 511 keV photons from electron-positron annihilation in PET scans.` },
      { title: 'Rules of conservation', body: r`Charge, baryon number and lepton number balance in every reaction seen so far. Baryon number is 1 for a proton, $\frac13$ for a quark, and negative for antiparticles.` },
      { title: 'The Higgs boson', body: r`Found in 2012 at 125 GeV$/c^2$, it is the ripple of a field filling space that gives the W, Z, quarks and charged leptons their masses.` },
    ],
    equations: [
      { tex: r`p = uud,\qquad n = udd`, label: 'What protons and neutrons are made of', vars: r`$u$ up quark, charge $+\frac23e$; $d$ down quark, charge $-\frac13e$; $e = 1.602\times10^{-19}$ C` },
      { tex: r`n \to p + e^- + \bar\nu_e`, label: 'Beta decay: a down quark becomes an up quark through the weak force', vars: r`$\bar\nu_e$ electron antineutrino. Charge: $0 = 1 - 1 + 0$. Lepton number: $0 = 0 + 1 - 1$` },
      { tex: r`R \sim \frac{\hbar}{mc}`, label: 'A heavy carrier means a short-ranged force', vars: r`$R$ approximate range (m); $m$ mass of the carrier (kg); $\hbar = 1.055\times10^{-34}$ J s. For the W boson $R \approx 2.5\times10^{-18}$ m` },
    ],
    misconception: r`"The Higgs field gives everything its mass." It accounts for the masses of elementary particles, but the quarks' own masses add up to only about 1% of a proton's. The rest is the energy of quarks and gluons confined in a small space, through $m = E/c^2$. Most of your weight comes from the strong force.`,
    quiz: [
      {
        q: r`Which of these decays is ruled out by conservation laws?`,
        choices: [r`$n \to p + e^- + \bar\nu_e$`, r`$\mu^- \to e^- + \bar\nu_e + \nu_\mu$`, r`$p \to e^+ + \gamma$`, r`$\pi^0 \to \gamma + \gamma$`],
        answer: 2,
        why: r`Charge balances, but baryon number would go from 1 to 0 and lepton number from 0 to $-1$. Experiments have watched enormous tanks of water for years without seeing a proton decay.`,
      },
      {
        q: r`A particle is made of an up quark and an anti-down quark. What is its charge?`,
        choices: [r`$+\frac13e$`, r`$+1e$`, r`$0$`, r`$-1e$`],
        answer: 1,
        why: r`The anti-down has charge $+\frac13e$, the opposite of the down quark's, so the total is $\frac23 + \frac13 = 1$. This is the positive pion. Forgetting to flip the sign gives $+\frac13e$.`,
      },
      {
        q: r`Why do neutrinos pass through the Earth so easily?`,
        choices: [r`They have no mass`, r`They travel faster than light in rock`, r`They are too small to hit an atom`, r`They feel only the weak force and gravity`],
        answer: 3,
        why: r`With no electric or strong charge, a neutrino must come within about $10^{-18}$ m of a quark or electron to interact. Neutrinos do have small masses, as their changes of type show, and photons, which are massless, are stopped easily.`,
      },
    ],
    leadsTo: r`Quarks and leptons, the Standard Model and neutrinos are explored in nuclear and particle physics. The early universe in astrophysics is where all of these particles once roamed free.`,
  },
} satisfies GalaxyContent
