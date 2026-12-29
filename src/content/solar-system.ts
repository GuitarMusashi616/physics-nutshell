import type { GalaxyContent } from '../data/types'

const r = String.raw

export default {
  'night-sky': {
    hook: r`Every calendar, and the reason a school year has seasons in it, comes from three motions you can follow with the naked eye.`,
    summary: r`The Earth spins once a day, circles the Sun once a year and is circled by the Moon about once a month. The spin makes the whole sky appear to turn, the orbit slowly changes which stars are up at night, and the Moon's journey shows us different amounts of its sunlit half. Seasons come from the 23.4° tilt of the Earth's axis, which changes how high the Sun climbs and how long it stays up.`,
    concepts: [
      { title: 'The turning sky', body: r`Stars circle the celestial poles because we are turning. In the northern hemisphere Polaris stays almost fixed, and its height above the horizon is very nearly your latitude.` },
      { title: 'Star days and Sun days', body: r`The Earth turns once relative to the stars in 23 h 56 min. It needs another 4 minutes to face the Sun again because it has moved along its orbit meanwhile, so each star rises 4 minutes earlier every night.` },
      { title: 'Seasons', body: r`When your hemisphere tilts towards the Sun, sunlight arrives more directly and for more hours. The Earth is actually closest to the Sun in early January, in the middle of the northern winter.` },
      { title: 'Phases of the Moon', body: r`Half of the Moon is always lit. What changes over 29.5 days is how much of that half faces us: none at new moon, all of it when the Moon is opposite the Sun.` },
      { title: 'Eclipses', body: r`The Moon's orbit is tilted by about 5°, so it usually passes above or below the line from Sun to Earth. Eclipses happen only when a new or full moon falls near the points where the orbits cross.` },
      { title: 'Wandering planets', body: r`Planets drift eastwards against the stars, but Mars loops backwards for a couple of months about every 26 months. The Earth, on a faster inner track, is overtaking it.` },
    ],
    equations: [
      { tex: r`h_{\text{noon}} = 90° - |\phi - \delta|`, label: r`How high the Sun stands at midday`, vars: r`$h_{\text{noon}}$: angle above the horizon; $\phi$: your latitude, positive north; $\delta$: the Sun's declination, from $+23.4°$ in June to $-23.4°$ in December` },
      { tex: r`\frac{1}{T_{\text{syn}}} = \frac{1}{T_{\text{sid}}} - \frac{1}{T_E}`, label: r`Why the cycle of phases outlasts one orbit of the Moon`, vars: r`$T_{\text{syn}}$: new moon to new moon, 29.5 days; $T_{\text{sid}}$: one orbit relative to the stars, 27.3 days; $T_E$: one year, 365.25 days` },
      { tex: r`\alpha \approx \frac{D}{d}`, label: r`Apparent size of a distant object, for small angles`, vars: r`$\alpha$: angle (rad); $D$: true diameter (m); $d$: distance (m)` },
    ],
    misconception: r`"The phases are the Earth's shadow on the Moon." The shadow reaches the Moon only during a lunar eclipse, a few hours at most. A crescent moon is close to the Sun in our sky, on the opposite side from the Earth's shadow.`,
    quiz: [
      { q: r`From a northern city at sunset, you see the Moon half lit and due south. What phase will it show about a week later?`, choices: ['New', 'Full', 'A thin crescent', 'Half lit again'], answer: 1, why: r`At sunset the Sun is in the west, so a Moon in the south is 90° to the east of it: first quarter, on the way to full. A week is about a quarter of the 29.5-day cycle.` },
      { q: r`While people on Earth admire a full moon, an astronaut on the near side of the Moon looks up at the Earth. What do they see?`, choices: ['A full Earth', 'A half-lit Earth', 'No Earth, as it is below the horizon', 'A dark Earth, with its night side facing them'], answer: 3, why: r`At full moon the Sun is behind the Earth as seen from the Moon, so the Earth's night side faces the astronaut. Phases of the Earth and Moon seen from each other are always opposite.` },
      { q: r`Anchorage lies at latitude 61° north. How high does the Sun get there at midday on the December solstice?`, choices: ['About 6°', 'About 29°', 'About 23°', 'About 52°'], answer: 0, why: r`$90° - (61° + 23.4°) = 5.6°$, just above the horizon. At the equinoxes it reaches 29°, and at the June solstice 52°.` },
    ],
    leadsTo: r`Kepler's Laws explains the planets' motions and Light & Telescopes looks more closely. Starlight & Spectra picks up the stars themselves.`,
  },

  telescopes: {
    hook: r`Light is almost the only thing that reaches us from the stars, so nearly all of astronomy is the craft of squeezing information out of it.`,
    summary: r`A telescope has two main jobs: collecting light and separating fine detail. Collecting power goes as the area of the main mirror or lens, and the finest detail goes as wavelength divided by diameter, so bigger is better twice over. Magnification comes a poor third. Different wavelengths show different things, and many of them never reach the ground, so some telescopes have to go into space.`,
    concepts: [
      { title: 'Light-gathering power', body: r`An 8 m mirror collects over a million times more light than a 7 mm pupil. That, plus long exposures, is what makes faint galaxies visible.` },
      { title: 'Resolving detail', body: r`Diffraction blurs every point of light over an angle of about $\lambda/D$. A 10 cm telescope can in principle split two objects 1.4 arcseconds apart, the width of a coin at a few kilometres.` },
      { title: 'Why mirrors won', body: r`A large lens sags, absorbs light and focuses colours at different points. A mirror can be supported from behind and treats every colour alike, so all the largest telescopes use them.` },
      { title: 'Fighting the atmosphere', body: r`Moving air smears stars to about an arcsecond, which is why they twinkle. Adaptive optics measures the distortion hundreds of times a second and bends a small mirror to undo it.` },
      { title: 'Other wavelengths', body: r`Visible light and much of the radio band reach the ground; X-rays, most ultraviolet and much of the infrared do not. Infrared shows stars forming inside dust, and X-rays show gas at millions of degrees.` },
      { title: 'Linking telescopes', body: r`Combine radio dishes spread over the Earth and you get the sharpness of one dish as wide as their spacing. That is how the first picture of a black hole's shadow was made.` },
    ],
    equations: [
      { tex: r`\text{light collected}\propto D^2`, label: r`Gathering power goes as the area of the opening`, vars: r`$D$: diameter of the main mirror or lens (m)` },
      { tex: r`\theta_{\min}\approx1.22\,\frac{\lambda}{D}`, label: r`Finest detail allowed by diffraction`, vars: r`$\theta_{\min}$: angle (rad), where 1 rad is 206,265 arcseconds; $\lambda$: wavelength (m); $D$: aperture (m)` },
      { tex: r`M = \frac{f_o}{f_e}`, label: r`Magnification of a visual telescope`, vars: r`$f_o$: focal length of the objective (m); $f_e$: focal length of the eyepiece (m)` },
    ],
    misconception: r`"A good telescope is one that magnifies a lot." You can get any magnification by swapping the eyepiece. Beyond the limit set by aperture and air, it only makes a bigger, dimmer blur.`,
    quiz: [
      { q: r`Compared with a 2.5 m telescope, how much light does a 10 m telescope collect in the same time?`, choices: ['4 times as much', '8 times as much', '16 times as much', '64 times as much'], answer: 2, why: r`Area goes as diameter squared, and $4^2 = 16$. The factor 4 is the gain in sharpness instead, assuming the atmosphere can be corrected.` },
      { q: r`A 100 m radio dish observing at a wavelength of 21 cm sees less detail than a 10 cm garden telescope using visible light. Why?`, choices: ['Its ratio of wavelength to diameter is much larger', 'Radio waves travel more slowly than light', 'Radio waves are absorbed by the atmosphere', 'A metal dish reflects less well than glass'], answer: 0, why: r`$\lambda/D$ is about $2\times10^{-3}$ for the dish and $5\times10^{-6}$ for the garden telescope. This wavelength passes easily through the air, and like all light it travels at $c$.` },
      { q: r`With a small telescope you look at Jupiter at the diffraction limit, then switch to an eyepiece of half the focal length. What do you see?`, choices: ['A larger image with finer detail', 'A smaller but brighter image', 'The same image, only brighter', 'A larger, dimmer image with no finer detail'], answer: 3, why: r`Halving $f_e$ doubles the magnification. The aperture has not changed, so neither has the finest detail or the total light, which is now spread over four times the area.` },
    ],
    leadsTo: r`The Sun & Other Stars and Starlight & Spectra read what the light has to say. Interferometry & Coherence explains how separate telescopes can be linked into one.`,
  },

  'keplers-laws': {
    hook: r`Time how long a moon takes to go round a planet, measure how far out it is, and you have weighed the planet.`,
    summary: r`Kepler found three rules in planetary data: orbits are ellipses with the Sun at one focus, a planet sweeps out equal areas in equal times, and the square of the period goes as the cube of the orbit's size. Newton showed that all three follow from an inverse-square force. That made them universal, so they now serve to find the masses of planets, stars and whole galaxies.`,
    concepts: [
      { title: 'Ellipses', body: r`The semi-major axis $a$ is half the longest width and the eccentricity $e$ says how stretched the orbit is. The Earth's orbit, with $e = 0.017$, is nearly a circle; Halley's comet has $e = 0.97$.` },
      { title: 'Equal areas', body: r`A planet moves fastest at its closest point. This is conservation of angular momentum in disguise, because gravity pulls straight towards the Sun and exerts no torque.` },
      { title: 'Period and size', body: r`In years and astronomical units, $T^2 = a^3$ around the Sun. Jupiter at 5.2 AU takes $\sqrt{5.2^3}\approx11.9$ years.` },
      { title: 'Weighing things', body: r`Newton's version of the third law contains the central mass. Stars whirling round the centre of the Milky Way reveal 4 million Suns' worth of mass in a tiny, dark region.` },
      { title: 'Both bodies move', body: r`Planet and star circle their shared centre of mass. Jupiter makes the Sun move at about 12.5 m/s, and spotting such wobbles in other stars gave us the first planets found around Sun-like stars.` },
    ],
    equations: [
      { tex: r`r = \frac{a(1-e^2)}{1 + e\cos\theta}`, label: r`First law: the shape of the orbit`, vars: r`$r$: distance from the Sun (m); $a$: semi-major axis (m); $e$: eccentricity, 0 to 1; $\theta$: angle from the closest point` },
      { tex: r`\frac{dA}{dt} = \frac{L}{2m} = \text{constant}`, label: r`Second law: equal areas in equal times`, vars: r`$A$: area swept out (m²); $L$: orbital angular momentum (kg m²/s); $m$: mass of the planet (kg), much less than the Sun's` },
      { tex: r`T^2 = \frac{4\pi^2}{G(M+m)}\,a^3`, label: r`Third law, in Newton's form`, vars: r`$T$: period (s); $M$: central mass (kg); $m$: orbiting mass (kg), usually negligible; $G = 6.674\times10^{-11}$ N m²/kg²` },
      { tex: r`v^2 = GM\left(\frac2r - \frac1a\right)`, label: r`Speed anywhere on the orbit`, vars: r`$v$: speed (m/s); $r$: current distance from the central body (m)` },
    ],
    misconception: r`"The Sun is at the centre of the ellipse." It sits at one focus, off to the side, and the other focus is empty. If the Sun were at the centre, a planet would be nearest to it twice per orbit instead of once.`,
    quiz: [
      { q: r`An asteroid orbits the Sun with a semi-major axis of 4 AU. How long is its year?`, choices: ['4 years', '16 years', '64 years', '8 years'], answer: 3, why: r`$T^2 = 4^3 = 64$, so $T = 8$ years. It has 4 times further to go than the Earth and moves at half the speed. Stopping at 64 forgets to take the root.` },
      { q: r`Two comets have the same semi-major axis, but one orbit is nearly circular and the other very stretched. Which has the longer period?`, choices: ['Neither, their periods are equal', 'The stretched one, because it goes further out', 'The circular one, because it is never close and fast', 'The heavier one'], answer: 0, why: r`The third law contains $a$ and no eccentricity. The stretched orbit is slow far out but fast near the Sun, and the two effects balance exactly.` },
      { q: r`A planet circles a star of 4 solar masses at 1 AU. How long does one orbit take?`, choices: ['4 years', '2 years', 'Half a year', 'A quarter of a year'], answer: 2, why: r`$T^2\propto a^3/M$, so $T = \sqrt{1/4} = 1/2$ year. The stronger pull requires twice the orbital speed at the same distance.` },
    ],
    leadsTo: r`Spaceflight & Transfer Orbits uses the ellipses as roads. Dark Matter shows up where galaxies break the expected pattern of speeds, and Central Forces & Orbits derives everything here from scratch.`,
  },

  spaceflight: {
    hook: r`The Saturn V weighed nearly 3,000 tonnes on the launch pad and sent fewer than 50 of them to the Moon.`,
    summary: r`Spacecraft coast almost all the time, following ellipses, and fire their engines briefly to switch from one ellipse to another. The cheapest simple route between two circular orbits is a Hohmann transfer: one burn to stretch the orbit, half an ellipse of coasting, and a second burn to stay. The price of a mission is counted in $\Delta v$, the total change in velocity, and the rocket equation turns that into fuel.`,
    concepts: [
      { title: 'Orbit is sideways speed', body: r`Getting above the atmosphere is the easy part. Staying up requires about 7.8 km/s sideways, which is why rockets tip over soon after launch.` },
      { title: 'Burns move the far side', body: r`An engine burn changes your speed here and so your height on the opposite side of the orbit. Speed up and the far side rises; you will still come back through this point.` },
      { title: 'Hohmann transfer', body: r`From the Earth's orbit to that of Mars takes about 8.5 months this way, and the planets line up for it only every 26 months.` },
      { title: 'The tyranny of fuel', body: r`Reaching low orbit costs about 9.4 km/s including losses. With an exhaust speed of 3.5 km/s, about 93% of the rocket on the pad must be propellant, and that is why stages are dropped.` },
      { title: 'Gravity assist', body: r`Swing behind a moving planet and you leave with some of its orbital motion. Relative to the planet your speed is the same before and after; relative to the Sun you have gained, and the planet has lost an immeasurable amount.` },
      { title: 'Slow but efficient engines', body: r`Ion engines push with about the weight of a sheet or two of paper, but their exhaust leaves ten times faster than a chemical rocket's. Over months they achieve large changes on little fuel.` },
    ],
    equations: [
      { tex: r`\Delta v = v_e\ln\frac{m_0}{m_f}`, label: r`Rocket equation: velocity change from fuel, ignoring gravity and drag`, vars: r`$v_e$: exhaust speed (m/s); $m_0$: mass before the burn (kg); $m_f$: mass after (kg)` },
      { tex: r`a_t = \frac{r_1 + r_2}{2}`, label: r`The transfer ellipse touches both circular orbits`, vars: r`$a_t$: its semi-major axis (m); $r_1, r_2$: radii of the starting and target orbits (m)` },
      { tex: r`\Delta v_1 = \sqrt{\frac{GM}{r_1}}\left(\sqrt{\frac{2r_2}{r_1 + r_2}} - 1\right)`, label: r`First burn of a Hohmann transfer`, vars: r`$G$: gravitational constant; $M$: mass of the body being orbited (kg); burn along the direction of motion when $r_2 > r_1$` },
      { tex: r`t = \pi\sqrt{\frac{a_t^3}{GM}}`, label: r`Transfer time: half of the ellipse's period`, vars: r`$t$: time of flight (s)` },
    ],
    misconception: r`"Rockets fly straight at their target with engines running." There is nowhere near enough fuel for that. A flight to Mars is a few minutes of thrust, months of silent coasting along an ellipse, and an aim at where Mars will be.`,
    quiz: [
      { q: r`You and a space station share a circular orbit, with the station some way ahead. You want to catch up over the next few orbits. What should you do first?`, choices: ['Fire your engine to speed up along the orbit', 'Fire away from the Earth', 'Fire against your motion to slow down', 'Wait, since you will drift together'], answer: 2, why: r`Braking drops you onto a smaller orbit with a shorter period, so you gain on the station; you then speed up to rejoin its orbit. Speeding up at the start puts you on a larger orbit with a longer period, and you fall further behind.` },
      { q: r`A craft moves from a low circular orbit to a higher one with two burns, each of which speeds it up along its motion. Compared with its original speed, its final orbital speed is`, choices: ['lower', 'higher, by the sum of the two burns', 'the same', 'higher, but by less than the sum of the two burns'], answer: 0, why: r`Higher circular orbits are slower. Each burn adds speed, but the climb between them costs more than the burns provide. Its total energy is still higher, because of the potential energy gained.` },
      { q: r`A rocket's exhaust leaves at 3 km/s. In deep space it needs a total $\Delta v$ of 9 km/s. About what fraction of the starting mass is left at the end?`, choices: ['1/3', '1/9', '1/6', '1/20'], answer: 3, why: r`$m_f/m_0 = e^{-9/3} = e^{-3}\approx0.05$. The dependence is exponential, so three times the exhaust speed leaves about 5%, not a third.` },
    ],
    leadsTo: r`Asteroids, Comets & Formation describes some of the places to visit. Central Forces & Orbits treats the general problem, and Numerical Integration of Motion handles paths with several bodies pulling at once.`,
  },

  'rocky-worlds': {
    hook: r`Venus and the Earth are nearly twins in size and make-up, yet one has oceans and the other is hot enough to melt lead.`,
    summary: r`Mercury, Venus, Earth and Mars formed from rock and metal close to the Sun. What each became depends mainly on size, which decides how long the inside stays hot and whether gravity can hold an atmosphere, and on distance from the Sun. Atmospheres then change everything: a planet warms until it radiates as much energy as it absorbs, and greenhouse gases make the surface run hotter than that balance alone would give.`,
    concepts: [
      { title: 'Size sets the lifetime', body: r`Heat is stored in volume and lost through surface, so small worlds cool quickly. The Moon and Mercury are largely quiet today, while the Earth still drives volcanoes and moving plates.` },
      { title: 'Energy balance', body: r`A planet absorbs sunlight on its disc and radiates from its whole surface, four times the area. For the Earth the balance comes at 255 K, or -18 °C, as seen from space.` },
      { title: 'Greenhouse effect', body: r`Sunlight gets in as visible light, but the infrared going out is absorbed and re-emitted on the way. That lifts the Earth's surface to 288 K, and Venus's to about 735 K.` },
      { title: 'Holding on to air', body: r`Gas leaks away if its molecules often approach escape speed. As a rule of thumb, a world keeps a gas for billions of years if escape speed is over about six times the molecules' typical speed.` },
      { title: 'Reading the craters', body: r`Impacts mark every surface; volcanoes, water and wind rub the marks out. Many craters mean an old surface, few mean a young one, and rocks brought back from the Moon set the dates.` },
      { title: 'Three fates', body: r`Venus has 92 Earth atmospheres of mostly carbon dioxide. Mars has under 1% of ours, and dry river beds from wetter times. On Earth, oceans helped lock most of the carbon into rock.` },
    ],
    equations: [
      { tex: r`T_{\text{eq}} = \left[\frac{S(1-A)}{4\sigma}\right]^{1/4}`, label: r`Temperature at which a planet radiates what it absorbs, without a greenhouse effect`, vars: r`$S$: sunlight at the planet (W/m²), 1361 for the Earth; $A$: fraction reflected, 0.3 for the Earth; $\sigma = 5.67\times10^{-8}$ W/(m² K⁴)` },
      { tex: r`v_{\text{esc}} = \sqrt{\frac{2GM}{R}} \gtrsim 6\,\sqrt{\frac{3k_BT}{m}}`, label: r`Rule of thumb for keeping a gas for billions of years`, vars: r`$M, R$: mass (kg) and radius (m) of the world; $T$: temperature of the upper atmosphere (K); $m$: mass of a molecule (kg); $k_B = 1.381\times10^{-23}$ J/K` },
      { tex: r`P(z) = P_0e^{-z/H}, \quad H = \frac{k_BT}{mg}`, label: r`Air thins exponentially with height, if the temperature is uniform`, vars: r`$z$: height (m); $P_0$: surface pressure (Pa); $H$: scale height, about 8 km on Earth; $m$: average mass of a molecule (kg); $g$: surface gravity (m/s²)` },
    ],
    misconception: r`"Venus is hot because it is nearer the Sun." Its bright clouds reflect about three quarters of the sunlight, so it absorbs less than the Earth does. The heat comes from its thick carbon dioxide atmosphere, which makes it hotter than Mercury, at half the distance from the Sun.`,
    quiz: [
      { q: r`Two airless planets with the same colour orbit the same star, one 4 times further out. If the inner one averages 400 K, what is the outer one's temperature, roughly?`, choices: ['25 K', '200 K', '100 K', '283 K'], answer: 1, why: r`Sunlight falls by $4^2 = 16$, and temperature goes as the fourth root of the energy absorbed: $16^{1/4} = 2$. Temperature falls only as the square root of distance.` },
      { q: r`The Moon is as far from the Sun as the Earth is. Why has it almost no atmosphere?`, choices: ['Its surface is much hotter than the Earth on average', 'It rotates too slowly to hold air', 'The Earth pulled its atmosphere away', 'Its escape speed is low enough for gas to leak away'], answer: 3, why: r`The Moon's escape speed is 2.4 km/s against our 11.2 km/s, so the fast tail of molecules escapes, and the solar wind strips the rest. Rotation does not hold air on; Venus turns even more slowly.` },
      { q: r`Region A of a planet has ten times as many craters per square kilometre as region B. What is the most likely reason?`, choices: ['Region B has been resurfaced more recently', 'Region A has been hit by a special swarm of asteroids', 'Region A has softer rock', 'Region B has stronger gravity'], answer: 0, why: r`Impacts fall more or less evenly over a planet, so the crater count works as a clock that starts when the surface forms. Lava or erosion in B has reset it.` },
    ],
    leadsTo: r`Giant Planets, Rings & Moons moves outwards. Blackbody Radiation & the Quantum explains the infrared glow, and Molecular Spectroscopy shows why carbon dioxide absorbs it and nitrogen does not.`,
  },

  'giant-planets': {
    hook: r`Some of the best places to look for life beyond the Earth are moons where the Sun is too faint to melt ice.`,
    summary: r`Jupiter and Saturn are mostly hydrogen and helium, squeezed until the hydrogen conducts like a metal; Uranus and Neptune hold more water, ammonia and methane. None has a solid surface to stand on. Their strong tides knead nearby moons and keep some of them warm inside, and close to the planet, tides stop loose material from gathering into a moon at all, which is where rings survive.`,
    concepts: [
      { title: 'Gas and ice giants', body: r`Jupiter has 318 Earth masses, more than twice all the other planets together. Saturn is so spread out that its average density, 0.69 g/cm³, is less than water's.` },
      { title: 'Hot inside', body: r`Jupiter gives off roughly twice the energy it gets from the Sun. It is still leaking the heat of its formation, as it slowly contracts.` },
      { title: 'Weather without ground', body: r`Fast rotation, under 10 hours on Jupiter, pulls the clouds into bands. With no land to break them up, storms last: the Great Red Spot has been watched for well over a century.` },
      { title: 'Tides', body: r`A planet pulls harder on a moon's near side than its far side, stretching it. Io's slightly oval orbit makes the stretch vary, and the flexing powers hundreds of volcanoes.` },
      { title: 'Ocean moons', body: r`Europa and Enceladus have liquid water under their ice, kept warm by tidal flexing. Enceladus sprays its ocean into space, where a spacecraft has flown through and sampled it.` },
      { title: 'Rings', body: r`Saturn's main rings are about 270,000 km across and in most places only some tens of metres thick: countless pieces of water ice, from grains to houses, each on its own orbit.` },
    ],
    equations: [
      { tex: r`\Delta a \approx \frac{2GMr}{d^3}`, label: r`Tidal stretching: how much more the near side is pulled than the centre`, vars: r`$\Delta a$: difference in acceleration (m/s²); $M$: mass of the planet (kg); $r$: radius of the moon (m); $d$: distance between centres (m), much larger than $r$` },
      { tex: r`d_R \approx 2.44\,R\left(\frac{\rho_M}{\rho_m}\right)^{1/3}`, label: r`Roche limit: closer than this, tides beat the self-gravity of a loose, fluid moon`, vars: r`$R$: radius of the planet (m); $\rho_M, \rho_m$: average densities of planet and moon (kg/m³)` },
      { tex: r`M = \frac{4\pi^2a^3}{GT^2}`, label: r`A planet's mass from the orbit of one of its moons`, vars: r`$a$: size of the moon's orbit (m); $T$: its period (s); $G = 6.674\times10^{-11}$ N m²/kg²` },
    ],
    misconception: r`"Saturn's rings are solid discs." James Clerk Maxwell showed in 1859 that a solid ring would be unstable. The inner parts go round faster than the outer parts, exactly as separate satellites should, and stars can be seen through them.`,
    quiz: [
      { q: r`How does the orbital speed of ring particles change from the inner edge of Saturn's rings to the outer edge?`, choices: ['It decreases', 'It increases, as on a spinning disc', 'It is the same everywhere', 'It increases at first, then decreases'], answer: 0, why: r`Each particle is in its own orbit, where $v = \sqrt{GM/r}$. A solid disc would do the opposite, with its rim moving fastest, and measured Doppler shifts rule that out.` },
      { q: r`If a moon's distance from its planet were halved, how much stronger would the tidal stretching be?`, choices: ['2 times', '4 times', '8 times', '16 times'], answer: 2, why: r`Tides depend on the difference in gravity across the moon, which goes as $1/d^3$. Gravity itself, as $1/d^2$, would be 4 times stronger.` },
      { q: r`Io is about the size of our Moon but far more volcanic. Which change would do most to shut its volcanoes down?`, choices: ['Moving Jupiter further from the Sun', 'Making its orbit perfectly circular', 'Making it rotate once per orbit', 'Removing its thin atmosphere'], answer: 1, why: r`On a circular orbit, with the same face always towards Jupiter, the tidal bulge would be large but constant, and nothing would flex. Io already rotates once per orbit; it is the neighbouring moons that keep its orbit oval.` },
    ],
    leadsTo: r`Asteroids, Comets & Formation explains why the giants formed where they did. Inside a Star uses the same balance of gravity and pressure on a grander scale.`,
  },

  'small-bodies': {
    hook: r`The oldest solid things you can hold are meteorites, which date the solar system at 4.57 billion years.`,
    summary: r`A cloud of gas and dust collapsed, spun faster and flattened into a disc, with the Sun at the middle and planets growing in the rest. Close in, only rock and metal could stay solid; beyond the "frost line" ice could too, which gave the giant planets far more to build with. Asteroids and comets are the leftovers, little changed since, and some of them cross our path.`,
    concepts: [
      { title: 'Collapse to a disc', body: r`Angular momentum stops a shrinking cloud from falling straight in, but nothing stops it from falling along the spin axis. The result is a flat disc, and that is why the planets all go round the same way in nearly one plane.` },
      { title: 'The frost line', body: r`Beyond roughly 3 AU it was cold enough for water to freeze. Solid cores there grew large enough to pull in hydrogen and helium before the gas blew away.` },
      { title: 'Asteroid belt', body: r`Jupiter's gravity kept a planet from assembling between it and Mars. What is left adds up to only about 3% of the Moon's mass, with more than a third of that in Ceres alone.` },
      { title: 'Resonances', body: r`An asteroid that circles exactly three times for each Jupiter orbit gets its nudges in the same places every time, and they add up. Those orbits have been swept nearly empty.` },
      { title: 'Comets', body: r`These are dirty ice from the outer solar system. Near the Sun the ice turns to gas, and sunlight and the solar wind blow it into tails that point away from the Sun, whichever way the comet is going.` },
      { title: 'Impacts', body: r`A rock about 10 km wide ended the age of the large dinosaurs 66 million years ago. In 2022 the DART spacecraft hit a small asteroid moon and shortened its orbit by about half an hour, a first test of defence.` },
    ],
    equations: [
      { tex: r`\frac{T_1}{T_2} = \left(\frac{a_1}{a_2}\right)^{3/2}`, label: r`Kepler's third law locates the resonances`, vars: r`$T$: orbital periods; $a$: semi-major axes; for three orbits per Jupiter orbit, $a = 5.20/3^{2/3} = 2.50$ AU` },
      { tex: r`\omega_2 = \omega_1\left(\frac{r_1}{r_2}\right)^2`, label: r`Spin-up of a shrinking cloud that keeps its angular momentum and shape`, vars: r`$\omega$: angular speed (rad/s); $r$: size of the cloud (m)` },
      { tex: r`E = \tfrac12mv^2 = \tfrac{\pi}{12}\rho D^3v^2`, label: r`Energy of an incoming spherical rock`, vars: r`$\rho$: density (kg/m³), about 3000 for stone; $D$: diameter (m); $v$: impact speed (m/s), typically 20,000 for the Earth` },
    ],
    misconception: r`"Flying through the asteroid belt means dodging rocks." Asteroids larger than a kilometre are typically around a million kilometres apart. Spacecraft cross without steering, and have to aim carefully to see one at all.`,
    quiz: [
      { q: r`A comet has swung round the Sun and is heading back out. Which way does its gas tail point?`, choices: ['Back along its path, like smoke from a train', 'Towards the Sun', 'Sideways, along the orbit of the nearest planet', 'Outwards, roughly ahead of it'], answer: 3, why: r`The solar wind pushes the gas away from the Sun, so on the way out the tail leads the comet. In space there is no air to sweep it behind.` },
      { q: r`Two asteroids of the same material hit at the same speed, but one is twice as wide. How much more energy does it bring?`, choices: ['2 times', '8 times', '4 times', '16 times'], answer: 1, why: r`Mass goes as volume, $2^3 = 8$, and the energy follows the mass. A modest error in an asteroid's size is therefore a large error in the danger.` },
      { q: r`Why did the giant planets form in the outer solar system?`, choices: ['Ice stayed solid there, so cores had more to grow from', 'Heavy planets drift outwards over time', 'The Sun spun off heavier material to greater distances', 'There was no hydrogen near the Sun'], answer: 0, why: r`Beyond the frost line solids were several times more plentiful, so cores grew quickly and captured gas. Hydrogen was abundant everywhere in the disc; small, hot inner planets simply could not hold it.` },
    ],
    leadsTo: r`The Sun & Other Stars covers the object at the centre. The Nucleus & Radioactivity explains how the rocks are dated, and Numerical Integration of Motion follows orbits too tangled for a formula.`,
  },

  'sun-and-stars': {
    hook: r`Every second the Sun turns four million tonnes of itself into light, and it has fuel for about five billion years more.`,
    summary: r`A star is a ball of hot gas in which inward gravity is balanced by outward pressure, powered by the fusion of hydrogen into helium at its core. From its distance and brightness you get its luminosity, from its colour its temperature, and from the two together its size. Plot luminosity against temperature and most stars fall on one band, the main sequence, where mass decides everything: massive stars are hot, brilliant and short-lived.`,
    concepts: [
      { title: 'Balance and thermostat', body: r`If the core burns too fast it expands, cools and slows down; if too slowly, it shrinks and heats up. This feedback has kept the Sun burning smoothly for 4.6 billion years.` },
      { title: 'Energy from fusion', body: r`Four hydrogen nuclei weigh 0.7% more than the helium they become, and $E = mc^2$ accounts for the difference. The core is at about 15 million K; the surface at 5,772 K.` },
      { title: 'Distance by parallax', body: r`As the Earth goes round the Sun, near stars shift slightly against far ones. The nearest has a parallax of 0.77 arcseconds, so it is $1/0.77 = 1.3$ parsecs away, or 4.2 light-years.` },
      { title: 'Colour is temperature', body: r`Hot objects glow bluer. Rigel, at about 12,000 K, is blue-white; the Sun, near 5,800 K, is white; Betelgeuse, at about 3,600 K, is orange-red.` },
      { title: 'The HR diagram', body: r`Main-sequence stars run from hot and bright to cool and dim. A star that is cool yet very bright must be enormous, a giant; one that is hot yet dim must be tiny, a white dwarf.` },
      { title: 'Active surface', body: r`Sunspots are cooler patches where magnetic fields choke off convection, and their number rises and falls over about 11 years. Tangled fields can snap and throw out flares and clouds of particles.` },
    ],
    equations: [
      { tex: r`L = 4\pi R^2\sigma T^4`, label: r`Luminosity from size and surface temperature`, vars: r`$L$: luminosity (W), $3.83\times10^{26}$ for the Sun; $R$: radius (m); $\sigma = 5.67\times10^{-8}$ W/(m² K⁴); $T$: surface temperature (K)` },
      { tex: r`F = \frac{L}{4\pi d^2}`, label: r`Brightness fades as the square of distance`, vars: r`$F$: energy received per second per area (W/m²); $d$: distance (m)` },
      { tex: r`d = \frac1p`, label: r`Distance from parallax`, vars: r`$d$: distance in parsecs (1 pc = 3.26 light-years); $p$: parallax angle in arcseconds, half the total yearly shift` },
      { tex: r`L\propto M^{3.5} \;\Rightarrow\; t\propto\frac ML\propto M^{-2.5}`, label: r`Approximate rule for main-sequence stars: heavy means brief`, vars: r`$M$: mass; $t$: lifetime, about 10 billion years for the Sun; the exponent varies with mass` },
    ],
    misconception: r`"The Sun is a ball of fire." Fire is a chemical reaction with oxygen. Burning fuel could keep the Sun shining for only some thousands of years, while fusion releases millions of times more energy per kilogram.`,
    quiz: [
      { q: r`Two stars have the same surface temperature, but one has 10 times the radius of the other. How much more light does it give off?`, choices: ['10 times', '10,000 times', '100 times', '1,000 times'], answer: 2, why: r`At equal temperature each square metre shines equally, and the larger star has $10^2$ times the surface. 1,000 is the ratio of volumes, and 10,000 is what a tenfold temperature would do.` },
      { q: r`Stars A and B look equally bright from Earth, but A's parallax is 0.10 arcseconds and B's is 0.02. Which gives off more light, and by how much?`, choices: ['A, by 5 times', 'B, by 25 times', 'A, by 25 times', 'B, by 5 times'], answer: 1, why: r`A is at 10 pc and B at 50 pc, five times further. To look as bright, B must give off $5^2 = 25$ times more. A larger parallax means a nearer star.` },
      { q: r`A star has 10 times the Sun's mass. Using $L\propto M^{3.5}$, about how long will it last compared with the Sun's 10 billion years?`, choices: ['About 30 million years', 'About 100 billion years', 'About 1 billion years', 'About 10 billion years, like every star'], answer: 0, why: r`It has 10 times the fuel but burns it about 3,000 times faster, so it lasts about 1/300 as long. Having more fuel does not help when the spending rises much more steeply.` },
    ],
    leadsTo: r`Starlight & Spectra, Inside a Star and Lives & Deaths of Stars tell the full story in Astrophysics & Cosmology. Blackbody Radiation & the Quantum explains the link between colour and temperature.`,
  },
} satisfies GalaxyContent
