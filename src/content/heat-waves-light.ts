import type { GalaxyContent } from '../data/types'

const r = String.raw

export default {
  'heat-transfer': {
    hook: r`A metal railing and a wooden bench left out all night are at the same temperature, yet only one of them hurts to touch.`,
    summary: r`Temperature tells you which way energy will flow; heat is the energy that flows because of a temperature difference. How much a substance warms depends on its mass and specific heat, and while it melts or boils it absorbs energy with no change in temperature at all. Heat travels by conduction through matter, by convection in moving fluids, and by radiation, which needs no matter.`,
    concepts: [
      { title: 'Temperature is not heat', body: r`A spark at 1000 °C can land on your hand harmlessly, while a bath at 60 °C will scald you. The spark is hotter, but it holds almost no energy.` },
      { title: 'Specific heat', body: r`Water needs 4186 J to warm 1 kg by 1 K, about nine times what iron needs. That is why coasts have milder weather than inland places.` },
      { title: 'Latent heat', body: r`Boiling 1 kg of water away takes 2.26 MJ, over five times the energy needed to bring it from 0 to 100 °C. Sweat cools you by taking that energy from your skin.` },
      { title: 'Conduction', body: r`Faster-jiggling neighbours pass energy along. Copper conducts a few thousand times better than wood, so it draws heat out of your hand quickly and feels cold.` },
      { title: 'Convection', body: r`Warm fluid is less dense, rises and carries its energy with it. Sea breezes, boiling pans and the outer third of the Sun all work this way.` },
      { title: 'Radiation', body: r`Everything glows, at a rate that goes as the fourth power of absolute temperature. At skin temperature the glow is infrared, and an unclothed person sheds roughly 100 W net to a cool room.` },
    ],
    equations: [
      { tex: r`Q = mc\,\Delta T`, label: r`Heat needed to change the temperature`, vars: r`$Q$: heat (J); $m$: mass (kg); $c$: specific heat (J/(kg K)); $\Delta T$: temperature change (K)` },
      { tex: r`Q = mL`, label: r`Heat needed to change phase, at constant temperature`, vars: r`$L$: latent heat (J/kg); for water, $3.34\times10^5$ to melt and $2.26\times10^6$ to boil` },
      { tex: r`\frac{dQ}{dt} = \frac{kA\,(T_h - T_c)}{d}`, label: r`Steady conduction through a slab`, vars: r`$k$: thermal conductivity (W/(m K)); $A$: area (m²); $d$: thickness (m); $T_h, T_c$: temperatures of the two faces (K)` },
      { tex: r`P = \varepsilon\sigma AT^4`, label: r`Power radiated by a warm surface`, vars: r`$\varepsilon$: emissivity, 0 to 1; $\sigma = 5.67\times10^{-8}$ W/(m² K⁴); $T$: absolute temperature (K)` },
    ],
    misconception: r`"Metal is colder than wood." In the same room they match. Your skin senses how quickly it loses heat, not the temperature of the object, and metal conducts the heat away faster. Above body temperature it goes the other way: metal feels hotter than wood.`,
    quiz: [
      { q: r`Water is boiling gently in an open pan. You turn the heat up to full. What happens to the temperature of the water?`, choices: ['It stays about the same', 'It rises steadily', 'It rises a little, then falls', 'It doubles if the power doubles'], answer: 0, why: r`At its boiling point, added energy goes into turning liquid to steam rather than raising the temperature. Full heat makes the water vanish faster but does not cook pasta any quicker.` },
      { q: r`You mix 1 kg of water at 80 °C with 1 kg of ice at 0 °C in an insulated flask. Melting ice takes 334 kJ/kg and water's specific heat is 4.19 kJ/(kg K). What is the final temperature?`, choices: ['40 °C', '20 °C', 'About 0 °C', 'About 60 °C'], answer: 2, why: r`Cooling the hot water all the way to 0 °C releases $4.19\times80 \approx 335$ kJ, almost exactly what it takes to melt the ice. Averaging to 40 °C forgets the latent heat.` },
      { q: r`An object's absolute temperature rises from 300 K to 600 K. By what factor does the power it radiates increase?`, choices: ['2', '4', '8', '16'], answer: 3, why: r`Radiated power goes as $T^4$, and $2^4 = 16$. The temperatures must be in kelvin: going from 27 °C to 54 °C is not a doubling.` },
    ],
    leadsTo: r`Ideal Gas & Kinetic Theory explains what temperature is on the scale of molecules. The Sun & Other Stars uses the $T^4$ law to size up stars, and Blackbody Radiation & the Quantum asks why objects glow as they do.`,
  },

  'ideal-gas': {
    hook: r`Air presses on every square metre of your window with the weight of about ten tonnes, and it does so entirely through tiny molecules bouncing off the glass.`,
    summary: r`Pressure is the drumbeat of molecules hitting a wall, and absolute temperature measures their average kinetic energy. Put those together for particles that barely interact and you get $PV = nRT$, which combines all the older gas laws. It works well for ordinary gases at everyday conditions and fails when they are squeezed or cooled close to becoming liquid.`,
    concepts: [
      { title: 'Use kelvin', body: r`Pressure and volume are proportional to absolute temperature. Heating a sealed gas from 20 °C to 40 °C raises its pressure by about 7%, not 100%.` },
      { title: 'Pressure from collisions', body: r`Each bounce delivers an impulse to the wall. Faster molecules hit harder and also more often, so pressure goes as the mean square of the speed.` },
      { title: 'Temperature is energy', body: r`The average molecule has translational kinetic energy $\tfrac32k_BT$, whatever its mass. At the same temperature light molecules therefore move faster, which is why the Earth has lost its hydrogen and kept its nitrogen.` },
      { title: 'A spread of speeds', body: r`Collisions keep reshuffling energy, so speeds follow the Maxwell-Boltzmann distribution. In room air most molecules do a few hundred metres per second, with a thin tail of much faster ones.` },
      { title: 'When the model fails', body: r`An ideal gas has molecules with no size and no attraction. Real ones have both, so dense or cold gases depart from the law and eventually condense.` },
    ],
    equations: [
      { tex: r`PV = nRT = Nk_BT`, label: r`Ideal gas law, counted in moles or in molecules`, vars: r`$P$: pressure (Pa); $V$: volume (m³); $n$: moles; $N$: number of molecules; $R = 8.314$ J/(mol K); $k_B = 1.381\times10^{-23}$ J/K; $T$: absolute temperature (K)` },
      { tex: r`\left\langle\tfrac12mv^2\right\rangle = \tfrac32k_BT`, label: r`What temperature measures in a gas`, vars: r`$m$: mass of one molecule (kg); $v$: its speed (m/s); $\langle\;\rangle$: average over molecules` },
      { tex: r`v_{\text{rms}} = \sqrt{\frac{3k_BT}{m}} = \sqrt{\frac{3RT}{M}}`, label: r`Typical molecular speed`, vars: r`$M$: molar mass in kg/mol (0.028 for nitrogen)` },
    ],
    misconception: r`"A gas heats up when compressed because the molecules rub together." Molecules have no friction between them. They speed up by bouncing off the advancing piston, as a tennis ball does off a racket moving towards it.`,
    quiz: [
      { q: r`Helium and argon are mixed in a tank at room temperature. Argon atoms are ten times heavier. Which statement is right?`, choices: ['Argon atoms have more kinetic energy on average', 'Both have the same average speed', 'Helium atoms are about 10 times faster', 'Helium atoms are about 3 times faster'], answer: 3, why: r`Equal temperature means equal average kinetic energy, so speed goes as $1/\sqrt m$ and $\sqrt{10}\approx3.2$. The factor 10 forgets the square root.` },
      { q: r`A gas is sealed in a rigid can at 27 °C. To what temperature must it be heated to double the pressure?`, choices: ['54 °C', '327 °C', '600 °C', '127 °C'], answer: 1, why: r`27 °C is 300 K, and doubling the pressure at fixed volume needs 600 K, which is 327 °C. Doubling the Celsius number would raise the pressure by only 9%.` },
      { q: r`Two identical balloons have the same volume, temperature and pressure. One holds helium, the other nitrogen. Which contains more molecules?`, choices: ['They hold the same number', 'The helium, because its atoms are smaller', 'The nitrogen, because it is heavier', 'The helium, because its atoms move faster'], answer: 0, why: r`$N = PV/k_BT$ does not mention the kind of gas. Molecules are so far apart that their size hardly matters, and helium's higher speed is offset by its smaller mass.` },
    ],
    leadsTo: r`Laws of Thermodynamics tracks the energy as a gas expands. Rocky Worlds & Atmospheres uses molecular speeds to explain which planets keep their air, and Boltzmann Statistics derives the whole picture.`,
  },

  'laws-of-thermo': {
    hook: r`Pump up a bicycle tyre and the pump gets warm: you have raised a gas's temperature without putting it near anything hot.`,
    summary: r`The zeroth law says that things in thermal equilibrium with each other share a temperature, which is why thermometers work. The first law is conservation of energy: a gas's internal energy rises by the heat added minus the work it does. The second law picks a direction, since heat goes from hot to cold on its own and never the reverse. The third says that absolute zero can be approached but not reached.`,
    concepts: [
      { title: 'Internal energy', body: r`For an ideal gas this depends only on temperature. It is a property of the state, like height on a mountain; heat and work are like the different paths by which you got there.` },
      { title: 'Work by a gas', body: r`An expanding gas pushes something and does work equal to the area under its curve on a pressure-volume graph. A cycle that returns to its start does net work equal to the area enclosed.` },
      { title: 'Four standard processes', body: r`Constant pressure, constant volume (no work), constant temperature (for an ideal gas, all the heat becomes work) and adiabatic (no heat). Each sets one term of the accounts to something simple.` },
      { title: 'Adiabatic changes', body: r`With no time or no route for heat to flow, expansion cools a gas and compression heats it. Rising air cools by about 10 °C per kilometre until clouds form.` },
      { title: 'Two heat capacities', body: r`Heating a gas at constant pressure takes more energy than at constant volume, because some goes into pushing the surroundings back. Per mole of ideal gas the difference is exactly $R$.` },
    ],
    equations: [
      { tex: r`\Delta U = Q - W`, label: r`First law: energy in minus energy out`, vars: r`$\Delta U$: change in internal energy (J); $Q$: heat added to the gas (J); $W$: work done by the gas (J). Chemists often write $+W$ for work done on it` },
      { tex: r`W = \int_{V_1}^{V_2}P\,dV`, label: r`Work done by a gas as it expands slowly`, vars: r`$P$: pressure (Pa); $V$: volume (m³); positive when the volume grows` },
      { tex: r`U = \tfrac{f}{2}nRT`, label: r`Internal energy of an ideal gas`, vars: r`$f$: active degrees of freedom, 3 for a single-atom gas and 5 for air near room temperature; $n$: moles; $R = 8.314$ J/(mol K); $T$: temperature (K)` },
      { tex: r`PV^\gamma = \text{constant}, \quad \gamma = \frac{C_P}{C_V}`, label: r`A slow adiabatic change of an ideal gas`, vars: r`$C_P, C_V$: molar heat capacities at constant pressure and volume (J/(mol K)); $\gamma$: 1.40 for air` },
    ],
    misconception: r`"If heat goes in, the temperature must go up." An ideal gas can absorb heat at constant temperature by expanding and doing an equal amount of work. Equally, its temperature can rise with no heat at all, as in the bicycle pump.`,
    quiz: [
      { q: r`An ideal gas absorbs 500 J of heat while expanding at constant temperature. How much work does it do?`, choices: ['0 J', '250 J', '500 J', 'It cannot be found without the pressure'], answer: 2, why: r`Constant temperature means $\Delta U = 0$ for an ideal gas, so $W = Q = 500$ J. The answer 0 J confuses constant temperature with constant volume.` },
      { q: r`An ideal gas in an insulated box fills only one half, with vacuum in the other half. The dividing wall is removed and the gas rushes in to fill the box. What happens to its temperature?`, choices: ['It stays the same', 'It falls, since expanding gases cool', 'It rises, since the gas speeds up', 'It falls to half'], answer: 0, why: r`No heat enters, and the gas pushes against nothing, so it does no work. $\Delta U = 0$ and the temperature is unchanged. Expansion cools a gas only when it does work on something.` },
      { q: r`The same amount of heat is given to two identical samples of ideal gas, one in a rigid box and one under a freely moving piston. Which ends up hotter?`, choices: ['The one under the piston', 'They end up equally hot', 'It depends on which gas it is', 'The one in the rigid box'], answer: 3, why: r`In the rigid box no work is done, so all the heat becomes internal energy. Under the piston, part of it is spent lifting the piston and pushing back the air.` },
    ],
    leadsTo: r`Engines & Entropy turns the second law into numbers. Thermochemistry applies the first law to reactions, and Energy in Thermal Physics starts the more serious treatment.`,
  },

  'entropy-engines': {
    hook: r`A steam power station throws away more than half the heat it produces, and most of that loss is set by nature rather than by poor engineering.`,
    summary: r`A heat engine takes in heat from something hot, turns part of it into work and must dump the rest somewhere colder. The best possible efficiency depends only on the two absolute temperatures. Behind that limit is entropy: a measure of how many microscopic arrangements match what you see. The total entropy of an isolated system never decreases, which is why spilled milk does not climb back into the glass.`,
    concepts: [
      { title: 'Heat engines', body: r`The leftover heat is not optional. To run in a cycle the engine must return to its starting state, and that means getting rid of the entropy that came in with the heat.` },
      { title: 'Carnot limit', body: r`Between 800 K steam and a 300 K river, no engine can beat $1 - 300/800 = 62.5\%$. Real plants manage 35 to 45% with steam alone.` },
      { title: 'Heat pumps and fridges', body: r`Run an engine backwards and work moves heat from cold to hot. A heat pump can deliver 3 or 4 kWh of warmth for 1 kWh of electricity, because it moves heat rather than making it.` },
      { title: 'Entropy of heat flow', body: r`Heat $Q$ leaving a hot body takes away $Q/T_h$ of entropy and gives a cold one $Q/T_c$, which is larger. Every flow down a temperature difference makes new entropy.` },
      { title: 'Counting arrangements', body: r`With 100 molecules in a box, the chance of finding all of them in the left half is $1/2^{100}$, about $10^{-30}$. Nothing forbids it; there are simply vastly more ways to be spread out.` },
    ],
    equations: [
      { tex: r`e = \frac{W}{Q_h} = 1 - \frac{Q_c}{Q_h}`, label: r`Efficiency: work out for heat in`, vars: r`$W$: net work per cycle (J); $Q_h$: heat taken from the hot side (J); $Q_c$: heat dumped to the cold side (J), both as positive sizes` },
      { tex: r`e_{\max} = 1 - \frac{T_c}{T_h}`, label: r`Carnot efficiency: the ceiling for any engine between two temperatures`, vars: r`$T_c, T_h$: absolute temperatures of the cold and hot reservoirs (K)` },
      { tex: r`dS = \frac{\delta Q_{\text{rev}}}{T}, \quad \Delta S_{\text{total}} \ge 0`, label: r`Entropy change, and the second law`, vars: r`$S$: entropy (J/K); $\delta Q_{\text{rev}}$: heat added in a reversible step (J); total: the system plus its surroundings` },
      { tex: r`S = k_B\ln\Omega`, label: r`Entropy counts microscopic arrangements`, vars: r`$\Omega$: number of equally likely arrangements; $k_B = 1.381\times10^{-23}$ J/K` },
    ],
    misconception: r`"Entropy can never decrease, so life and freezers break the second law." Entropy may fall in one place as long as it rises by at least as much elsewhere. A freezer turns water into orderly ice while the coils at the back warm the kitchen by more than enough.`,
    quiz: [
      { q: r`You leave the door of a running fridge open in a closed, insulated kitchen. After an hour the kitchen is`, choices: ['cooler', 'warmer', 'at the same temperature, as the effects cancel', 'cooler near the floor and unchanged on average'], answer: 1, why: r`The fridge takes heat from the air in front and releases the same heat plus its electrical work at the back. The net effect is that of a small electric heater.` },
      { q: r`An inventor claims an engine that runs between 500 K and 300 K, taking in 1000 J of heat and doing 450 J of work per cycle. Is this possible?`, choices: ['Yes, because energy is conserved', 'Yes, with well-made bearings', 'No, the most it could do is 400 J', 'No, the most it could do is 600 J'], answer: 2, why: r`The Carnot limit is $1 - 300/500 = 40\%$, so at most 400 J. The first law allows the claim, but the second does not. 600 J is the smallest amount of heat that must be thrown away.` },
      { q: r`600 J of heat flows from a block at 300 K to one at 200 K, both too large to change temperature noticeably. What is the total change in entropy?`, choices: ['0 J/K', '+5 J/K', '+3 J/K', '+1 J/K'], answer: 3, why: r`The hot block loses $600/300 = 2$ J/K and the cold one gains $600/200 = 3$ J/K, for a net gain of 1 J/K. The energy balances, but the entropy does not. The 3 J/K answer forgets the hot block.` },
    ],
    leadsTo: r`Free Energy & Electrochemistry uses entropy to decide which reactions go. Multiplicity & Entropy does the counting properly, and What Temperature Really Is defines temperature from it.`,
  },

  'mechanical-waves': {
    hook: r`A wave can carry an earthquake's energy across a continent although the ground it passes through only shakes and settles back.`,
    summary: r`A wave is a disturbance that passes from neighbour to neighbour while the material itself only moves back and forth. The medium sets the speed, the source sets the frequency, and the wavelength is whatever fits: $v = f\lambda$. When waves meet they add, and reflections trapped between two ends form standing waves at only certain frequencies, which are the notes of an instrument.`,
    concepts: [
      { title: 'Transverse, longitudinal', body: r`On a string the motion is sideways to the direction of travel; in sound it is along it. A liquid or gas cannot spring back from a sideways shear, so it carries only the second kind through its interior.` },
      { title: 'Who sets what', body: r`Shake a rope faster and the waves get shorter, not quicker. Only changing the rope, by tightening it or swapping it for a lighter one, changes the speed.` },
      { title: 'Superposition', body: r`Overlapping waves simply add, then pass through each other unchanged. Two crests make a double crest, and a crest meeting an equal trough gives a moment of flat rope.` },
      { title: 'Reflection at an end', body: r`A pulse reaching a fixed end comes back upside down; at a free end it returns the right way up. The same rule later explains reflections of light.` },
      { title: 'Standing waves', body: r`A string held at both ends can only fit whole numbers of half wavelengths. That gives frequencies $f_1, 2f_1, 3f_1\ldots$, the first example in physics of allowed values coming from boundary conditions.` },
      { title: 'Energy in a wave', body: r`Power goes as the square of amplitude and, on a string, also as the square of frequency. Double the height of the wave and it delivers four times the power.` },
    ],
    equations: [
      { tex: r`v = f\lambda`, label: r`Speed is frequency times wavelength`, vars: r`$v$: wave speed (m/s); $f$: frequency (Hz); $\lambda$: wavelength (m)` },
      { tex: r`y(x,t) = A\sin(kx - \omega t), \quad k = \frac{2\pi}{\lambda}`, label: r`A sine wave travelling towards $+x$`, vars: r`$A$: amplitude (m); $k$: wave number (rad/m); $\omega = 2\pi f$: angular frequency (rad/s); $v = \omega/k$` },
      { tex: r`v = \sqrt{\frac{F_T}{\mu}}`, label: r`Wave speed on a string: tension against inertia`, vars: r`$F_T$: tension (N); $\mu$: mass per length (kg/m)` },
      { tex: r`f_n = \frac{nv}{2L}, \quad n = 1, 2, 3, \ldots`, label: r`Notes of a string fixed at both ends`, vars: r`$L$: length of the string (m); $n$: number of half wavelengths that fit` },
    ],
    misconception: r`"The wave carries the water along with it." A gull on the swell bobs up and forward, then down and back, ending almost where it began. What travels is energy and the pattern.`,
    quiz: [
      { q: r`You shake the end of a rope twice as often, keeping its tension the same. What happens to the waves?`, choices: ['They travel twice as fast', 'Their wavelength doubles', 'They travel half as fast', 'Their wavelength halves'], answer: 3, why: r`The rope's tension and mass per length fix the speed. With $v = f\lambda$ constant, doubling $f$ halves $\lambda$.` },
      { q: r`To raise the pitch of a guitar string by an octave (twice the frequency) without changing its length, you would have to`, choices: ['make the tension 4 times larger', 'double the tension', 'halve the tension', r`multiply the tension by $\sqrt2$`], answer: 0, why: r`Frequency goes as wave speed, and speed goes as the square root of tension, so doubling the frequency needs four times the tension. In practice, players halve the length of the string instead.` },
      { q: r`A string fixed at both ends vibrates in its third harmonic. How many points between the ends stay still?`, choices: ['0', '1', '2', '3'], answer: 2, why: r`The third harmonic fits three half wavelengths, with nodes at both ends and two more in between. Three is the number of moving loops.` },
    ],
    leadsTo: r`Sound & the Doppler Effect and Interference & Diffraction come next, then Maxwell's Equations & Light finds waves that need no medium. Fourier Series & Transforms builds any shape from standing waves, and Wells, Barriers & Tunnelling traps matter waves in the same way.`,
  },

  sound: {
    hook: r`An ambulance siren drops in pitch as it passes, and the same effect tells astronomers how fast a star is approaching or receding.`,
    summary: r`Sound is a travelling pattern of squeezed and stretched air, moving at about 343 m/s at 20 °C. Loudness is measured in decibels, a logarithmic scale on which 10 dB means ten times the intensity. If source and listener move relative to the air, the wave crests arrive more or less often than they were sent, and the pitch shifts.`,
    concepts: [
      { title: 'Pressure waves', body: r`In ordinary speech, the pressure rises and falls by less than a millionth of an atmosphere. The air at each point shuffles back and forth by a distance far smaller than a hair's width.` },
      { title: 'Speed of sound', body: r`It depends on how stiff the medium is and how dense. Stiffness wins in water (about 1,480 m/s) and steel (about 5,900 m/s), both quicker than air despite being far denser.` },
      { title: 'Decibels', body: r`Add 10 dB for each factor of 10 in intensity. Two identical machines together are only 3 dB louder than one, and people judge it takes about 10 dB to sound "twice as loud".` },
      { title: 'Pipes', body: r`A pipe open at both ends fits whole numbers of half wavelengths. Close one end and only odd numbers of quarter wavelengths fit, so the lowest note falls by an octave.` },
      { title: 'Doppler effect', body: r`A source chasing its own waves bunches them up in front. A 700 Hz siren approaching at 30 m/s sounds like 767 Hz, and like 644 Hz after it has passed.` },
      { title: 'Beats', body: r`Two notes at 440 and 443 Hz drift in and out of step, and you hear the loudness pulse 3 times a second. Tuners listen for the beats to slow down and vanish.` },
    ],
    equations: [
      { tex: r`v = \sqrt{\frac{\gamma RT}{M}}`, label: r`Speed of sound in a gas: temperature matters, pressure does not`, vars: r`$\gamma$: ratio of heat capacities (1.40 for air); $R = 8.314$ J/(mol K); $T$: absolute temperature (K); $M$: molar mass (0.029 kg/mol for air)` },
      { tex: r`\beta = 10\log_{10}\frac{I}{I_0}`, label: r`Sound level in decibels`, vars: r`$\beta$: level (dB); $I$: intensity (W/m²); $I_0 = 10^{-12}$ W/m², near the threshold of hearing` },
      { tex: r`f' = f\,\frac{v + v_o}{v - v_s}`, label: r`Doppler shift for motion along the line between source and listener`, vars: r`$f$: emitted frequency (Hz); $f'$: heard frequency (Hz); $v$: speed of sound (m/s); $v_o, v_s$: speeds of listener and source through the air (m/s), positive when moving towards the other` },
      { tex: r`f_{\text{beat}} = |f_1 - f_2|`, label: r`Beat rate of two close notes`, vars: r`$f_1, f_2$: the two frequencies (Hz)` },
    ],
    misconception: r`"The pitch keeps rising as the siren comes nearer." For a source heading straight at you at constant speed, the pitch is high but steady; what rises is the loudness. The pitch slides down only as it passes, when its direction relative to you changes.`,
    quiz: [
      { q: r`One violin plays at 60 dB at your seat. About how loud are ten equally loud violins playing independently?`, choices: ['600 dB', '70 dB', '63 dB', '160 dB'], answer: 1, why: r`Ten times the intensity adds 10 dB. Decibels are logarithms, so levels do not multiply or add directly. 63 dB would be two violins.` },
      { q: r`You see lightning and hear the thunder 6 seconds later. Roughly how far away was it?`, choices: ['6 km', '12 km', '200 m', '2 km'], answer: 3, why: r`At about 340 m/s, sound covers 6 seconds' worth in 2 km, while light arrives almost at once. The rule of thumb is 3 seconds per kilometre.` },
      { q: r`An organ pipe closed at one end sounds its lowest note at 100 Hz. Which is the next note it can produce?`, choices: ['300 Hz', '200 Hz', '150 Hz', '400 Hz'], answer: 0, why: r`The closed end is a node of air movement and the open end an antinode, so $L$ must be an odd number of quarter wavelengths. The frequencies run 100, 300, 500 Hz. A pipe open at both ends would allow 200 Hz.` },
    ],
    leadsTo: r`Interference & Diffraction uses the same addition of waves for light. Starlight & Spectra reads velocities from Doppler shifts, and Lattice Vibrations & Phonons finds the smallest units of sound in a crystal.`,
  },

  'reflection-refraction': {
    hook: r`A straight straw looks broken in a glass of water, and the reason it does also traps light inside the optical fibres that carry the internet.`,
    summary: r`Light travels in straight lines within one material and changes direction at a boundary. Reflection leaves at the angle it arrived. On entering a slower material the light bends towards the normal, the line perpendicular to the surface; on leaving it bends away. If it tries to leave a slow material at too shallow a slant, no refracted ray is possible and all of it is reflected.`,
    concepts: [
      { title: 'Measure from the normal', body: r`Angles are taken from the perpendicular, not from the surface. A ray skimming along glass has an angle of incidence near 90°, not near zero.` },
      { title: 'Refractive index', body: r`$n$ says how many times slower light is than in a vacuum: 1.33 in water, about 1.5 in glass, 2.42 in diamond. The frequency stays fixed, so the wavelength shrinks by the same factor.` },
      { title: 'Why it bends', body: r`Picture a line of marchers crossing at an angle from tarmac to mud. Those who reach the mud first slow down first, and the whole line swivels.` },
      { title: 'Total internal reflection', body: r`From glass with $n = 1.5$ into air, any ray more than 42° from the normal cannot get out. Fibres use this to pipe light round corners with almost no loss.` },
      { title: 'Dispersion', body: r`Glass slows violet slightly more than red, so a prism fans out the colours. Raindrops do the same, and a rainbow appears about 42° from the point opposite the Sun.` },
    ],
    equations: [
      { tex: r`\theta_r = \theta_i`, label: r`Law of reflection`, vars: r`$\theta_i, \theta_r$: angles of incidence and reflection, from the normal` },
      { tex: r`n = \frac cv`, label: r`Refractive index: how much a material slows light`, vars: r`$c = 2.998\times10^8$ m/s: speed of light in vacuum; $v$: speed in the material (m/s); $n$ has no units` },
      { tex: r`n_1\sin\theta_1 = n_2\sin\theta_2`, label: r`Snell's law of refraction`, vars: r`$n_1, n_2$: indices on the two sides; $\theta_1, \theta_2$: angles from the normal on each side` },
      { tex: r`\sin\theta_c = \frac{n_2}{n_1}`, label: r`Critical angle, beyond which all light is reflected`, vars: r`$\theta_c$: critical angle; requires $n_1 > n_2$, with the light starting in medium 1` },
    ],
    misconception: r`"Light changes colour when it enters water because its wavelength changes." The wavelength does shrink, but the frequency does not, and it is the frequency that sets the colour you see. Every crest that arrives at the surface must also leave it.`,
    quiz: [
      { q: r`You look down at a coin on the bottom of a swimming pool. Compared with its true position, it appears`, choices: ['deeper', 'shallower', 'at its true depth, but larger', 'at its true depth, but further away'], answer: 1, why: r`Rays from the coin bend away from the normal as they leave the water. Your eye traces them back in straight lines to a point above the real coin, at about three quarters of the true depth when viewed from overhead.` },
      { q: r`Light passes from air ($n = 1.00$) into glass ($n = 1.50$) at 30° from the normal. What is its angle in the glass?`, choices: ['About 49°', 'Exactly 20°', 'About 19.5°', '30°'], answer: 2, why: r`$\sin\theta_2 = \sin30°/1.5 = 0.333$, so $\theta_2 \approx 19.5°$. Dividing the angle itself by 1.5 gives 20°, close here but wrong in principle and worse at larger angles. 49° is what you get going from glass to air.` },
      { q: r`For which of these can total internal reflection occur?`, choices: ['Light in water reaching a surface with air', 'Light in air reaching a surface with water', 'Light in air reaching a surface with diamond', 'Light in water reaching a surface with glass'], answer: 0, why: r`It needs light heading from a higher index to a lower one, where the refracted ray bends away from the normal and runs out of room at 90°. In the other three the light enters a slower material and bends towards the normal.` },
    ],
    leadsTo: r`Lenses & Mirrors puts curved surfaces to work. Light at Interfaces works out how much light is reflected and not just where, and Electromagnetic Waves in Matter explains why light slows down at all.`,
  },

  lenses: {
    hook: r`Your eye, a phone camera and a telescope all solve one problem: gathering the light that leaves each point of an object and bringing it back to a point.`,
    summary: r`A converging lens or a concave mirror bends parallel rays to a focus, and its focal length says how strongly. If light really does meet, you get a real image that can fall on a screen; if the rays only seem to come from somewhere, the image is virtual, like your face in a bathroom mirror. One thin-lens equation covers every case, as long as you are careful with signs.`,
    concepts: [
      { title: 'Focal length', body: r`Parallel light, such as sunlight, gathers at distance $f$ from a converging lens. Shorter $f$ means stronger bending, and opticians quote $1/f$ in dioptres: +2 D is a 50 cm lens.` },
      { title: 'Real and virtual images', body: r`A cinema projector makes a real image, with light arriving at the screen. A magnifying glass held close makes a virtual one: upright, enlarged and impossible to catch on paper.` },
      { title: 'Ray diagrams', body: r`Two rays from the tip of the object are enough. One goes in parallel and out through the focus; the other passes straight through the centre of the lens. Where they cross is the tip of the image.` },
      { title: 'Where the object sits', body: r`For a converging lens: beyond $2f$ the image is real and smaller (a camera), between $f$ and $2f$ real and larger (a projector), inside $f$ virtual and larger (a magnifier).` },
      { title: 'Eyes and glasses', body: r`A short-sighted eye focuses distant light in front of the retina, and a diverging lens pushes the focus back. A long-sighted eye needs a converging lens for close work.` },
    ],
    equations: [
      { tex: r`\frac1{d_o} + \frac1{d_i} = \frac1f`, label: r`Thin lens or curved mirror: where the image forms`, vars: r`$d_o$: object distance (m); $d_i$: image distance (m), positive for real images and negative for virtual; $f$: focal length (m), positive if converging` },
      { tex: r`m = \frac{h_i}{h_o} = -\frac{d_i}{d_o}`, label: r`Magnification; negative means upside down`, vars: r`$h_i, h_o$: image and object heights (m)` },
      { tex: r`\frac1f = (n-1)\left(\frac1{R_1} - \frac1{R_2}\right)`, label: r`Lensmaker's equation for a thin lens in air`, vars: r`$n$: refractive index of the lens; $R_1, R_2$: radii of the first and second surfaces (m), positive if the centre of curvature is on the outgoing side` },
      { tex: r`f = \frac R2`, label: r`Focal length of a spherical mirror, for rays near the axis`, vars: r`$R$: radius of curvature (m)` },
    ],
    misconception: r`"Cover half the lens and you lose half the image." Every part of the lens sends light to every point of the image. Covering half leaves the picture whole and makes it dimmer.`,
    quiz: [
      { q: r`An object stands 30 cm from a converging lens with a focal length of 10 cm. Where is the image, and what is it like?`, choices: ['15 cm beyond the lens, inverted, half size', '15 cm beyond the lens, upright, half size', '20 cm beyond the lens, inverted, two thirds size', '7.5 cm beyond the lens, inverted, a quarter size'], answer: 0, why: r`$1/d_i = 1/10 - 1/30 = 1/15$, and $m = -15/30 = -\tfrac12$. The answer 7.5 cm comes from adding the reciprocals. A single lens never makes an upright real image of a real object.` },
      { q: r`You use a glass lens underwater. Compared with its focal length in air, it is now`, choices: ['shorter, because water also bends light', 'unchanged, because the shape is the same', 'zero, because the lens stops working', 'longer, because glass and water have closer indices'], answer: 3, why: r`Bending depends on the ratio of the indices, $1.5/1.33$ instead of $1.5/1$, so the rays turn less and the focus is about four times further away. This is also why you cannot see clearly underwater without goggles.` },
      { q: r`What is the smallest flat mirror, hung at the right height, in which you can see yourself from head to toe?`, choices: ['As tall as you are', 'Half your height', 'A quarter of your height', 'It depends on how far back you stand'], answer: 1, why: r`Light from your feet reaches your eyes by reflecting at half the height of your eyes, and similarly for the top of your head. The two points are half your height apart, and distance cancels out.` },
    ],
    leadsTo: r`Light & Telescopes combines lenses and mirrors to look outwards. Ray Matrices & Optical Systems handles any number of elements at once, and Interference & Diffraction shows why no lens can focus to a perfect point.`,
  },

  interference: {
    hook: r`Shine a laser at two narrow slits and the screen shows dark bands in places that were lit when only one slit was open.`,
    summary: r`When two waves of the same frequency overlap, what matters is how far out of step they are. A path difference of a whole number of wavelengths gives a bright spot, and a half wavelength extra gives darkness. Waves also spread when they pass through an opening, by an angle of about wavelength over width, which sets a limit on how much detail any instrument can see.`,
    concepts: [
      { title: 'Path difference', body: r`Waves that set out in step arrive in step if one has travelled 0, 1, 2... wavelengths further. At a half wavelength extra, crests land on troughs and cancel.` },
      { title: 'Two slits', body: r`Light from slits 0.1 mm apart makes bands about 1 cm apart on a wall 2 m away. Slits closer together give wider bands.` },
      { title: 'Gratings', body: r`Thousands of slits put the bright directions where two slits would, but make them razor sharp. Different wavelengths separate cleanly, and that is how most spectrometers sort light.` },
      { title: 'Diffraction from one slit', body: r`Light from the two halves of a slit cancels at $\sin\theta = \lambda/a$. Narrower slits spread the light more; that is why sound bends round a doorway and light seems not to.` },
      { title: 'Thin films', body: r`Light reflected from the front and back of a soap film interferes, and the colour that survives depends on the thickness. Reflection from a higher index adds an extra half-wave shift.` },
      { title: 'Limit of resolution', body: r`Two stars blur into one if they are closer than about $1.22\lambda/D$. The eye's 3 mm pupil can in principle separate car headlights at about 6 km.` },
    ],
    equations: [
      { tex: r`d\sin\theta = m\lambda, \quad m = 0, \pm1, \pm2, \ldots`, label: r`Bright directions for two slits or a grating`, vars: r`$d$: slit spacing (m); $\theta$: angle from straight ahead; $\lambda$: wavelength (m); $m$: order` },
      { tex: r`\Delta y \approx \frac{\lambda L}{d}`, label: r`Spacing of two-slit fringes on a distant screen`, vars: r`$L$: distance to the screen (m), much larger than $d$; small angles` },
      { tex: r`a\sin\theta = m\lambda, \quad m = \pm1, \pm2, \ldots`, label: r`Dark directions for a single slit`, vars: r`$a$: slit width (m); $m = 0$ is excluded, as the centre is the brightest point` },
      { tex: r`\theta_{\min} \approx 1.22\,\frac{\lambda}{D}`, label: r`Smallest angle a round aperture can resolve`, vars: r`$\theta_{\min}$: angle (rad); $D$: diameter of the aperture (m)` },
    ],
    misconception: r`"In the dark fringes, energy has been destroyed." It has moved. At a bright fringe two equal waves double the amplitude and so quadruple the intensity, twice what the slits would give without interference, and that makes up exactly for the dark places.`,
    quiz: [
      { q: r`In a two-slit experiment you replace red light with blue and change nothing else. The fringes`, choices: ['move further apart', 'stay where they are and turn blue', 'move closer together', 'disappear'], answer: 2, why: r`The spacing is $\lambda L/d$ and blue light has the shorter wavelength, so the pattern shrinks. A path difference of one wavelength is reached at a smaller angle.` },
      { q: r`A single slit is made narrower. What happens to the central bright band on the screen?`, choices: ['It becomes narrower and brighter', 'It becomes wider and dimmer', 'It becomes narrower and dimmer', 'Nothing, since the wavelength is unchanged'], answer: 1, why: r`The first dark points sit at $\sin\theta = \lambda/a$, so a smaller $a$ pushes them outwards. Less light also gets through and it covers more screen. Expecting a narrower band treats light as a stream of straight-line particles.` },
      { q: r`Two slits light a point on the screen where the waves arrive exactly in step, with equal amplitude. If one slit alone gives intensity $I$ there, what do both give?`, choices: [r`$I$`, r`$\sqrt2\,I$`, r`$2I$`, r`$4I$`], answer: 3, why: r`Add amplitudes first, then square: twice the amplitude is four times the intensity. $2I$ is the average over the whole pattern, which is what conservation of energy requires.` },
    ],
    leadsTo: r`Matter Waves & Uncertainty finds the same fringes made by electrons. Interferometry & Coherence measures with them, Diffraction & Fourier Optics generalizes them to any aperture, and Crystal Structure & Diffraction uses X-rays to locate atoms.`,
  },
} satisfies GalaxyContent
