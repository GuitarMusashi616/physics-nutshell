import type { GalaxyContent } from '../data/types'

const t = String.raw

export default {
  'light-at-interfaces': {
    hook: t`A bare camera lens with ten glass surfaces would throw away a third of its light, and the fix comes straight from the boundary conditions on the electric and magnetic fields.`,
    summary: t`When light meets a surface, part reflects and part refracts. Snell's law gives the angles; Maxwell's boundary conditions give the amounts. How much reflects depends on the angle, on the two indices, and on whether the electric field lies in the plane of incidence (p) or perpendicular to it (s). Going from glass to air beyond a critical angle, all of the light reflects, although a field still reaches slightly past the surface.`,
    concepts: [
      { title: 'Fresnel coefficients', body: t`Matching the fields on both sides gives the reflected and transmitted amplitudes separately for s and p light. Square the reflected amplitude to get the reflected power fraction $R$.` },
      { title: 'Normal incidence', body: t`Head-on, $R$ depends only on the index mismatch. Air to glass ($n=1.5$) reflects 4% per surface. Diamond ($n=2.4$) reflects 17%, part of why it glitters.` },
      { title: `Brewster's angle`, body: t`At one angle, 56° for glass, p-polarized light is not reflected at all, because the reflected ray would have to leave along the line in which the surface electrons are shaking. Glare near this angle is almost purely s-polarized.` },
      { title: 'Total internal reflection', body: t`Inside glass, rays striking an air surface at more than 42° from the normal cannot refract out. Optical fibres carry light through glass for kilometres on this principle.` },
      { title: 'The evanescent wave', body: t`Beyond a totally reflecting surface the field fades exponentially over a fraction of a wavelength. Bring a second piece of glass that close and light leaks across the gap, the optical twin of quantum tunnelling.` },
    ],
    equations: [
      { tex: t`n_1\sin\theta_1 = n_2\sin\theta_2, \qquad \sin\theta_c = \frac{n_2}{n_1}\ (n_1>n_2)`, label: `Snell's law and the critical angle for total internal reflection`, vars: t`$n_1,n_2$: refractive indices on the incoming and outgoing sides; $\theta$: angles from the normal` },
      { tex: t`r_s = \frac{n_1\cos\theta_1-n_2\cos\theta_2}{n_1\cos\theta_1+n_2\cos\theta_2}, \qquad r_p = \frac{n_2\cos\theta_1-n_1\cos\theta_2}{n_2\cos\theta_1+n_1\cos\theta_2}`, label: 'Fresnel reflection amplitudes for the two polarizations, non-magnetic media', vars: t`$r_s,r_p$: reflected over incident electric-field amplitude, in Hecht's sign convention for $r_p$; $R=|r|^2$` },
      { tex: t`R_{\perp\,\rm incidence} = \left(\frac{n_1-n_2}{n_1+n_2}\right)^2`, label: 'Fraction of power reflected head-on', vars: t`$R$: reflectance, between 0 and 1` },
      { tex: t`\tan\theta_B = \frac{n_2}{n_1}`, label: `Brewster's angle, where p-polarized light is not reflected`, vars: t`$\theta_B$: angle of incidence, measured from the normal` },
    ],
    misconception: t`Total internal reflection does not mean there is nothing on the far side. An evanescent field is present there, and it carries no net power away only as long as nothing comes close enough to disturb it. Fingerprint readers and some microscopes work by disturbing it.`,
    quiz: [
      {
        q: t`An old camera lens has 10 uncoated air-glass surfaces with $n=1.5$, each reflecting 4%. Roughly how much of the incoming light goes straight through all of them?`,
        choices: [t`96%`, t`90%`, t`66%`, t`4%`],
        answer: 2,
        why: t`Each surface passes 96% of what reaches it, so the fraction is $0.96^{10}\approx0.66$. Antireflection coatings cut the loss at each surface well below 1%.`,
      },
      {
        q: t`Light inside glass ($n=1.50$) strikes the surface at 50° from the normal. With air outside, it is totally reflected. A drop of water ($n=1.33$) lands on the outside. What happens at that spot?`,
        choices: [t`Some light escapes into the water, because the critical angle has risen to about 62°`, t`Reflection stays total, because 50° is still beyond the critical angle`, t`Reflection stays total, but the light changes colour`, t`All the light escapes, because water is transparent`],
        answer: 0,
        why: t`$\sin\theta_c=1.33/1.50$ gives 62°, so 50° is now below critical and most of the light refracts out. Car rain sensors watch for that drop in reflection.`,
      },
      {
        q: t`Low sun glints off a lake. Which way should the transmission axis of polarized sunglasses point to cut the glare best?`,
        choices: [t`Horizontally, to match the water surface`, t`At 45°, to block both polarizations equally`, t`It makes no difference, since sunlight is unpolarized`, t`Vertically`],
        answer: 3,
        why: t`Near Brewster's angle the reflected light is mostly s-polarized, with its field parallel to the water, so horizontal. A vertical axis blocks it. Sunlight arrives unpolarized, but the reflection polarizes it.`,
      },
    ],
    leadsTo: t`The s and p difference is the starting point for polarization. Reflection amplitudes, signs included, set the behaviour of thin films, interferometers and laser mirrors.`,
  },

  'ray-matrices': {
    hook: t`Zoom lenses, telescopes and laser cavities can each be boiled down to one two-by-two matrix.`,
    summary: t`Close to the axis of an optical system a ray is described by two numbers: its height and its angle. Free space, a lens or a curved mirror changes those two numbers linearly, so each is a $2\times2$ matrix. Multiply the matrices in order and you have the whole system. The entries of the product tell you where the image is, how big it is, and whether light bouncing between two mirrors stays trapped.`,
    concepts: [
      { title: 'The paraxial ray', body: t`Write a ray as $(y,\theta)$. For small angles $\sin\theta\approx\theta$, and everything becomes linear. At 10° the error is about half a percent; correcting what is left over is the subject of aberrations.` },
      { title: 'Two building blocks', body: t`Travelling a distance $d$ changes the height by $d\theta$ and leaves the angle alone. A thin lens leaves the height alone and bends the ray by $-y/f$. Many systems need nothing else.` },
      { title: 'Order matters', body: t`The first element the light meets stands next to the ray vector, so it goes on the right of the product. A lens followed by a gap is not the same system as a gap followed by a lens.` },
      { title: 'Reading the matrix', body: t`If $B=0$, the output height does not depend on the starting angle, so all rays from a point meet again: an image, with magnification $A$. If $C=0$, parallel light goes out parallel, as in a telescope set for distant viewing.` },
      { title: 'Stable cavities', body: t`A round trip between two mirrors is a matrix applied over and over. If the ray stays near the axis for ever, the cavity can host a laser beam; if not, the light walks off the mirrors.` },
    ],
    equations: [
      { tex: t`\begin{pmatrix}y_2\\\theta_2\end{pmatrix} = \begin{pmatrix}A&B\\C&D\end{pmatrix}\begin{pmatrix}y_1\\\theta_1\end{pmatrix}`, label: 'Any paraxial system maps input height and angle to output height and angle', vars: t`$y$: height above the axis (m); $\theta$: angle to the axis (rad); $AD-BC=1$ when the input and output media are the same` },
      { tex: t`M_{\rm space}=\begin{pmatrix}1&d\\0&1\end{pmatrix}, \qquad M_{\rm lens}=\begin{pmatrix}1&0\\-1/f&1\end{pmatrix}`, label: 'Free travel changes height; a thin lens changes angle', vars: t`$d$: distance (m); $f$: focal length (m), positive for a converging lens` },
      { tex: t`\frac1f = \frac1{f_1}+\frac1{f_2}-\frac{d}{f_1f_2}`, label: 'Effective focal length of two thin lenses in air', vars: t`$f_1,f_2$: focal lengths (m); $d$: their separation (m)` },
      { tex: t`0 \le \left(1-\frac{L}{R_1}\right)\left(1-\frac{L}{R_2}\right) \le 1`, label: 'Condition for a two-mirror cavity to hold light', vars: t`$L$: mirror separation (m); $R_1,R_2$: radii of curvature (m), positive for concave mirrors` },
    ],
    misconception: t`It feels natural to write the matrices left to right in the order light meets them. That gives the wrong system. For light passing element 1, then 2, then 3, the product is $M_3M_2M_1$, because $M_1$ has to act on the ray first.`,
    quiz: [
      {
        q: t`Light travels a distance $d$ and then passes through a thin lens of focal length $f$. Which matrix describes the whole trip?`,
        choices: [t`$\begin{pmatrix}1-d/f&d\\-1/f&1\end{pmatrix}$`, t`$\begin{pmatrix}1&d\\-1/f&1-d/f\end{pmatrix}$`, t`$\begin{pmatrix}1&d\\-1/f&1\end{pmatrix}$`, t`$\begin{pmatrix}1&-1/f\\d&1-d/f\end{pmatrix}$`],
        answer: 1,
        why: t`It is $M_{\rm lens}M_{\rm space}$. Check with a horizontal ray, $\theta_1=0$: its height stays $y_1$ and it leaves at angle $-y_1/f$, which matches the first column. The first option is the lens followed by the gap.`,
      },
      {
        q: t`A collimated laser beam 2 mm wide enters a 50 mm lens and then a 200 mm lens placed 250 mm further on. What comes out?`,
        choices: [t`A collimated beam 8 mm wide`, t`A collimated beam 0.5 mm wide`, t`A beam converging to a focus 200 mm on`, t`A diverging beam 8 mm wide at the lens`],
        answer: 0,
        why: t`The separation equals $f_1+f_2$, so $C=0$ and parallel light stays parallel. The width scales by $f_2/f_1=4$. Run it backwards and the beam shrinks by 4.`,
      },
      {
        q: t`Two concave mirrors, each with a 1.0 m radius of curvature, face each other. At which separation can a ray near the axis not stay trapped?`,
        choices: [t`0.5 m`, t`0.9 m`, t`1.5 m`, t`2.5 m`],
        answer: 3,
        why: t`The stability product is $(1-L/R)^2$, which exceeds 1 once $L>2R=2.0$ m. At 2.5 m it is 2.25, so each round trip throws the ray further out.`,
      },
    ],
    leadsTo: t`The same matrices, applied to a complex beam parameter instead of a ray, propagate the Gaussian beams of lasers. The structure returns in particle accelerators, where magnets play the part of lenses.`,
  },

  polarization: {
    hook: t`Every LCD screen makes its picture by twisting the direction in which light vibrates.`,
    summary: t`Light is a transverse wave, so its electric field has two independent directions to oscillate in. Their relative size and timing set the polarization: in step gives a tilted line, a quarter cycle out of step with equal sizes gives a circle. Two complex numbers hold all of this, and polarizers and wave plates act on them as $2\times2$ matrices. The mathematics is the same as for a quantum two-state system, which is no accident.`,
    concepts: [
      { title: 'Jones vectors', body: t`Write the two field amplitudes as a column of complex numbers. $(1,1)/\sqrt2$ is linear light at 45°; $(1,\pm i)/\sqrt2$ is circular. Which sign is called right-handed depends on the book.` },
      { title: 'Polarizers project', body: t`An ideal polarizer keeps the field component along its axis and absorbs or deflects the rest. What emerges is polarized along the new axis, whatever came in.` },
      { title: 'Birefringence', body: t`In crystals such as calcite the index depends on polarization direction, so one component falls behind the other. Stretched plastic does this too, which is why stressed rulers show colours between crossed polarizers.` },
      { title: 'Wave plates', body: t`A half-wave plate reflects the direction of linear light about its fast axis, turning it by twice the angle between them. A quarter-wave plate at 45° converts linear light to circular and back.` },
      { title: 'Unpolarized light', body: t`Sunlight has a polarization that changes at random within femtoseconds. No single Jones vector describes it, so partly polarized light needs averages, given by the four Stokes parameters.` },
    ],
    equations: [
      { tex: t`I = I_0\cos^2\theta`, label: `Malus's law: what a polarizer passes when the incoming light is linearly polarized`, vars: t`$I_0$: incoming intensity (W/m$^2$); $\theta$: angle between the light's polarization and the polarizer axis; unpolarized light passes $I_0/2$` },
      { tex: t`\mathbf E = \mathrm{Re}\left[\begin{pmatrix}E_x\\E_y\,e^{i\delta}\end{pmatrix}e^{i(kz-\omega t)}\right]`, label: 'Two transverse components and their phase difference fix the polarization', vars: t`$E_x,E_y$: real amplitudes (V/m); $\delta$: relative phase (rad); $k$: wave number (m$^{-1}$); $\omega$: angular frequency (rad/s)` },
      { tex: t`\Delta\phi = \frac{2\pi}{\lambda}\,|n_o-n_e|\,d`, label: 'Phase lag built up in a birefringent plate', vars: t`$n_o,n_e$: the two refractive indices; $d$: thickness (m); $\lambda$: vacuum wavelength (m); $\pi/2$ makes a quarter-wave plate` },
    ],
    misconception: t`A polarizer is not a sieve that lets through the waves that were already lined up. Put a third polarizer at 45° between two crossed ones and light appears where there was none. Each polarizer passes a component of the field and leaves it pointing in a new direction.`,
    quiz: [
      {
        q: t`Unpolarized light of intensity $I_0$ passes through three ideal polarizers with axes at 0°, 45° and 90°. What comes out?`,
        choices: [t`Nothing`, t`$I_0/8$`, t`$I_0/4$`, t`$I_0/3$`],
        answer: 1,
        why: t`The first passes $I_0/2$. Each later one is 45° from the light reaching it, passing $\cos^2 45°=\tfrac12$. So $\tfrac12\cdot\tfrac12\cdot\tfrac12=\tfrac18$. $I_0/4$ comes from forgetting the first loss.`,
      },
      {
        q: t`Linearly polarized light enters a half-wave plate with its field 20° from the fast axis. What leaves?`,
        choices: [t`Circularly polarized light`, t`Linear light at half the intensity`, t`Linear light, turned by 20° onto the fast axis`, t`Linear light, its plane turned by 40°`],
        answer: 3,
        why: t`The plate flips the sign of the component along one axis, so the field is mirrored from $+20°$ to $-20°$, a turn of 40°. An ideal wave plate absorbs nothing.`,
      },
      {
        q: t`A beam keeps the same brightness however you rotate a polarizer in front of it. How can you tell whether it is circularly polarized or unpolarized?`,
        choices: [t`Put a quarter-wave plate before the rotating polarizer`, t`Use two polarizers instead of one`, t`Measure its total intensity`, t`Put a half-wave plate before the rotating polarizer`],
        answer: 0,
        why: t`A quarter-wave plate turns circular light into linear light, which the polarizer can then extinguish. Unpolarized light stays unpolarized. A half-wave plate only swaps the handedness of the circle.`,
      },
    ],
    leadsTo: t`A photon's polarization is a ready-made qubit, and most tests of Bell's theorem use it. In astronomy, polarization maps magnetic fields and is searched for traces of inflation.`,
  },

  interferometry: {
    hook: t`LIGO noticed two black holes merging because one 4 km arm changed length relative to the other by a few thousandths of the width of a proton.`,
    summary: t`Split a beam, send the halves along different paths and recombine them: the brightness depends on the path difference measured in wavelengths, which makes light a ruler with nanometre marks. It only works if the two waves keep a steady phase relation, a property called coherence. Light with a broad spectrum loses step after a short path difference, and light from a wide source loses step between nearby points. Both limits can be turned round and used as measurements.`,
    concepts: [
      { title: 'The Michelson layout', body: t`A half-silvered mirror sends light down two arms and back. Moving one end mirror by half a wavelength changes the round trip by a whole one, and the pattern shifts by one fringe.` },
      { title: 'Coherence length', body: t`A spread of wavelengths $\Delta\lambda$ stays in step only over about $\lambda^2/\Delta\lambda$. For white light that is around a micrometre; for a stabilized laser it can be many kilometres.` },
      { title: 'Spatial coherence', body: t`Light from a source of angular size $\theta$ is in step across a width of about $\lambda/\theta$. Michelson used this in 1920 to measure the diameter of Betelgeuse, far too small to see directly.` },
      { title: 'Fringe visibility', body: t`The contrast between bright and dark fringes runs from 1 to 0. For two equal beams it equals the size of the degree of coherence, so contrast is what you actually measure.` },
      { title: 'Many beams', body: t`Between two highly reflecting mirrors (a Fabry-Perot cavity) hundreds of beams add up. They all agree only at very exact wavelengths, so the transmission peaks become extremely narrow.` },
    ],
    equations: [
      { tex: t`I = I_1+I_2+2\sqrt{I_1I_2}\,|\gamma|\cos\delta`, label: 'Two partly coherent beams: intensities add, plus an interference term', vars: t`$I_1,I_2$: separate intensities (W/m$^2$); $\gamma$: degree of coherence ($|\gamma|$ from 0 to 1); $\delta$: phase difference (rad)` },
      { tex: t`N = \frac{2\,\Delta L}{\lambda}`, label: 'Fringes that pass when one Michelson mirror moves', vars: t`$N$: number of fringes; $\Delta L$: mirror displacement (m); $\lambda$: wavelength (m)` },
      { tex: t`L_c \approx \frac{\lambda^2}{\Delta\lambda}`, label: 'Coherence length: a broad spectrum gives a short memory', vars: t`$L_c$: coherence length (m), up to a factor of order 1 set by the line shape; $\Delta\lambda$: spectral width (m)` },
      { tex: t`T = \frac{1}{1+F\sin^2(\delta/2)}, \qquad F=\frac{4R}{(1-R)^2}`, label: 'Transmission of a lossless Fabry-Perot cavity', vars: t`$R$: reflectance of each mirror; $\delta$: phase gained in one round trip (rad); $F$: coefficient of finesse` },
    ],
    misconception: t`At a dark fringe light energy has not been destroyed. Interference moves energy around: when the output port of a Michelson interferometer goes dark, the light goes back towards the source. LIGO is operated with its output close to dark for just this reason.`,
    quiz: [
      {
        q: t`In a Michelson interferometer using 633 nm light, one mirror moves back by 1.0 $\mu$m. About how many fringes pass?`,
        choices: [t`0.6`, t`1.6`, t`3.2`, t`6.3`],
        answer: 2,
        why: t`The path changes by twice the mirror movement: $2.0\ \mu\mathrm m/0.633\ \mu\mathrm m\approx3.2$. Forgetting the return trip gives 1.6.`,
      },
      {
        q: t`An LED emits at 600 nm with a spectral width of 20 nm. How large can the path difference become before the fringes fade?`,
        choices: [t`About 20 nm`, t`About 18 mm`, t`About 600 nm`, t`About 18 $\mu$m`],
        answer: 3,
        why: t`$\lambda^2/\Delta\lambda = (600\ \mathrm{nm})^2/20\ \mathrm{nm}=18{,}000$ nm, or 30 wavelengths. Medical OCT scanners use such short coherence on purpose, to pick out one depth in tissue.`,
      },
      {
        q: t`Two telescopes combine starlight, and you increase their separation until the fringes vanish. For star X that takes 3 m, for star Y 30 m, at the same wavelength. What do you conclude?`,
        choices: [t`Y is brighter than X`, t`Y has a smaller angular diameter than X`, t`Y is ten times closer than X`, t`Y is hotter than X`],
        answer: 1,
        why: t`Fringes vanish at a separation of about $\lambda/\theta$, so ten times the separation means a tenth of the angular size. That might be a smaller star or a more distant one; the fringes alone cannot say which.`,
      },
    ],
    leadsTo: t`Diffraction is interference from a continuous spread of sources, handled by Fourier optics. Laser cavities are Fabry-Perot interferometers, and gravitational-wave detectors are giant Michelsons.`,
  },

  'fourier-optics': {
    hook: t`A simple lens computes a two-dimensional Fourier transform at the speed of light, with no power supply.`,
    summary: t`Far beyond an opening, the pattern of light is the Fourier transform of the opening. Fine detail in the object sends light out at large angles; coarse shape stays near the axis. A lens collects those angles and lays the transform out in its focal plane, where you can block or shift parts of it and so edit the image. Since any lens is finite, the largest angles are lost, and with them the finest detail: that is the diffraction limit.`,
    concepts: [
      { title: 'Angles are frequencies', body: t`A grating with period $d$ sends light to $\sin\theta=\lambda/d$. So each direction leaving an object stands for one spatial frequency, and any picture is a sum of gratings.` },
      { title: 'Small means spread out', body: t`Halve the width of a slit and its diffraction pattern doubles in width. It is the same mathematics as position and momentum uncertainty: narrow in one space, wide in the other.` },
      { title: 'Near and far field', body: t`The simple transform holds beyond roughly $a^2/\lambda$. For a 1 mm hole in green light that is about 2 m. Closer in, the pattern is the more intricate Fresnel kind.` },
      { title: 'Editing the transform', body: t`A stop on the axis in the focal plane of a lens removes the smooth parts of an image and leaves edges and fine detail bright (dark-field imaging). Phase contrast, which makes living cells visible, won a Nobel Prize for shifting the phase of the central spot instead.` },
      { title: 'The resolution limit', body: t`A telescope blurs each star into a disc of angular radius $1.22\lambda/D$. A microscope cannot separate lines closer than about $\lambda/2\mathrm{NA}$, roughly 200 nm for visible light, unless it uses special tricks.` },
    ],
    equations: [
      { tex: t`E(\theta_x,\theta_y) \propto \iint \mathcal A(x,y)\,e^{-i\frac{2\pi}{\lambda}(x\theta_x+y\theta_y)}\,dx\,dy`, label: 'The far-field amplitude is the Fourier transform of the aperture (small angles)', vars: t`$\mathcal A$: field just after the aperture (V/m); $x,y$: position in the aperture (m); $\theta_x,\theta_y$: direction (rad); valid for distances $z\gg a^2/\lambda$` },
      { tex: t`I(\theta) = I_0\left(\frac{\sin\beta}{\beta}\right)^2, \qquad \beta=\frac{\pi a\sin\theta}{\lambda}`, label: 'Single slit: a bright centre with zeros where the slit width spans whole wavelengths', vars: t`$a$: slit width (m); $\lambda$: wavelength (m); $I_0$: central intensity; first zero at $\sin\theta=\lambda/a$` },
      { tex: t`\theta_{\min} = 1.22\,\frac{\lambda}{D}`, label: 'The Rayleigh criterion for a round aperture', vars: t`$\theta_{\min}$: smallest resolvable angle (rad); $D$: aperture diameter (m)` },
    ],
    misconception: t`More magnification does not reveal more detail once diffraction is the limit; it only enlarges the blur. The missing detail went out at angles the lens never caught, so what helps is a wider aperture or a shorter wavelength.`,
    quiz: [
      {
        q: t`You halve the width of a slit lit by a uniform laser beam. How does the far-field pattern change?`,
        choices: [t`Twice as wide, with the centre a quarter as bright`, t`Half as wide, with the centre half as bright`, t`Twice as wide, with the centre half as bright`, t`Half as wide, with the centre twice as bright`],
        answer: 0,
        why: t`The central amplitude is the sum over the slit, so it halves and its square is a quarter. Total power through the slit also halves, which fits: a quarter the height times twice the width.`,
      },
      {
        q: t`Hubble has a 2.4 m mirror and observes at 0.5 $\mu$m. The Webb telescope has a 6.5 m mirror and observes at 2 $\mu$m. Which gives the finer diffraction limit?`,
        choices: [t`Webb, because its mirror is larger`, t`Webb, because infrared passes through dust`, t`Hubble, because its wavelength advantage outweighs its smaller mirror`, t`They are the same, since both are in space`],
        answer: 2,
        why: t`Compare $\lambda/D$: $0.5/2.4=0.21$ against $2/6.5=0.31$. Webb's strength is seeing faint, redshifted and dusty objects, and it matches or beats Hubble only when wavelengths are comparable.`,
      },
      {
        q: t`In the focal plane of a lens imaging a slide, you block the centre, so that only high spatial frequencies get past. The slide shows a grey square on a clear background. What does the final image look like?`,
        choices: [t`Unchanged but dimmer`, t`Bright edges on a dark background`, t`A blurred square with soft edges`, t`Completely dark`],
        answer: 1,
        why: t`The centre of the transform carries the smooth, slowly varying parts of the picture. The high frequencies that pass are concentrated at sharp edges. Blocking everything except the centre is what would give a blur.`,
      },
    ],
    leadsTo: t`X-ray crystallography is this in three dimensions, with the crystal as the aperture. The same transform gives the Born approximation in quantum scattering and the images made by radio telescope arrays.`,
  },

  lasers: {
    hook: t`Fibre internet, eye surgery and barcode scanners depend on getting more atoms into an excited state than are left in the lower one.`,
    summary: t`An excited atom struck by a photon of the right frequency emits a second photon in the same state as the first. If more atoms are in the upper level than the lower, light passing through grows instead of fading. Put that medium between two mirrors and the light builds up, pass after pass, until gain equals loss. Out comes a beam that is narrow in both direction and frequency.`,
    concepts: [
      { title: 'Stimulated emission', body: t`Einstein showed in 1917 that atoms in thermal balance with light require it. It is as likely, atom for atom, as absorption, so which one wins depends only on how many atoms are in each level.` },
      { title: 'Population inversion', body: t`In thermal equilibrium the lower level always has more atoms per state. Pumping must reverse that. With only two levels, light alone can at best equalize them.` },
      { title: 'Three and four levels', body: t`Pump to a high level that quickly drops to a long-lived one. In a four-level laser the lower laser level also empties fast, so even a few excited atoms count as an inversion.` },
      { title: 'Cavity and threshold', body: t`Lasing starts when the gain in one round trip makes up for what the mirrors and medium lose. Above threshold, extra pump power goes mostly into the beam.` },
      { title: 'Cavity modes', body: t`Only waves that fit a whole number of half-wavelengths between the mirrors survive. For a 30 cm cavity the allowed frequencies are 500 MHz apart, a very fine comb compared with light's $5\times10^{14}$ Hz.` },
      { title: 'Gaussian beams', body: t`The basic beam has a bell-shaped profile with a narrowest point, the waist. A tighter waist must spread faster. A pointer beam with a 1 mm waist would be over 100 km across at the Moon.` },
    ],
    equations: [
      { tex: t`B_{12} = B_{21}, \qquad \frac{A_{21}}{B_{21}} = \frac{\hbar\omega^3}{\pi^2c^3}`, label: 'Absorption and stimulated emission are equally strong; spontaneous emission gains with frequency', vars: t`$A_{21}$: spontaneous rate (s$^{-1}$); $B$: coefficients for a spectral energy density per unit angular frequency; levels of equal degeneracy; $\omega$ in rad/s` },
      { tex: t`R_1R_2\,e^{2(g-\alpha)L} = 1`, label: 'Threshold: one round trip returns the light at full strength', vars: t`$R_1,R_2$: mirror reflectances; $g$: gain and $\alpha$: loss per length (m$^{-1}$); $L$: cavity length filled by the medium (m)` },
      { tex: t`\Delta\nu = \frac{c}{2nL}`, label: 'Frequency spacing of the cavity modes', vars: t`$\Delta\nu$: spacing (Hz); $n$: refractive index inside; $c$: speed of light (m/s)` },
      { tex: t`\theta = \frac{\lambda}{\pi w_0}, \qquad z_R = \frac{\pi w_0^2}{\lambda}`, label: 'A Gaussian beam: narrower waist, wider spread, shorter focus', vars: t`$w_0$: waist radius (m); $\theta$: half-angle of divergence (rad); $z_R$: Rayleigh range (m), over which the beam stays narrow` },
    ],
    misconception: t`Laser beams are not perfectly parallel, and no better mirror could make them so. A beam of finite width must diffract. What sets a laser apart is that it spreads by only the minimum that its width allows.`,
    quiz: [
      {
        q: t`You shine ever more intense resonant light, steadily, on atoms with just two (non-degenerate) levels. How large can the excited fraction become?`,
        choices: [t`It approaches 100%`, t`It approaches 50%`, t`It passes 50% once the light is bright enough`, t`It stays near zero, because emission cancels absorption`],
        answer: 1,
        why: t`Light drives atoms up and down at equal rates per atom, so the populations level out at half and half, and spontaneous emission keeps the excited share just below that. Inversion needs at least a third level. (A short, precisely timed pulse can do more, but that is not steady pumping.)`,
      },
      {
        q: t`A helium-neon laser has a cavity 30 cm long and amplifies over a band about 1500 MHz wide. Roughly how many longitudinal modes can lase?`,
        choices: [t`1`, t`30`, t`300`, t`3`],
        answer: 3,
        why: t`The spacing is $c/2L=3\times10^8/0.6=500$ MHz, so about 3 fit in the gain band. Shortening the cavity to about 10 cm spreads the modes out until only one remains.`,
      },
      {
        q: t`You focus the same laser to a waist half as wide. How does the length over which it stays tightly focused change?`,
        choices: [t`It halves`, t`It doubles`, t`It drops to a quarter`, t`It does not change`],
        answer: 2,
        why: t`$z_R\propto w_0^2$. The beam spreads twice as fast from a start half as wide. That trade-off limits laser cutting of thick plate and the depth of focus of microscopes.`,
      },
    ],
    leadsTo: t`Stable lasers make possible optical clocks, atom cooling, trapped-ion quantum computers and gravitational-wave detection. Asking what the light itself is, photon by photon, leads to quantum light.`,
  },

  'quantum-light': {
    hook: t`Gravitational-wave detectors now inject specially prepared "squeezed" vacuum, because the quantum jitter of empty space had become a limit on how far they could hear.`,
    summary: t`Each mode of the electromagnetic field behaves as a harmonic oscillator, and its rungs are photon numbers. Laser light is not a stream with a fixed number of photons but a coherent state, in which the count fluctuates at random around an average. Other states are possible: exactly one photon, pairs that are entangled, or light whose noise has been pushed out of one property into another. These do things that no classical wave can.`,
    concepts: [
      { title: 'A mode is an oscillator', body: t`The electric field plays the part of position and the magnetic field that of momentum. The energy is $\hbar\omega(n+\tfrac12)$, with $n$ the number of photons. The $\tfrac12$ means that even the dark has field fluctuations.` },
      { title: 'Coherent states', body: t`An ideal laser gives Poisson statistics: an average of $\bar n$ with a spread of $\sqrt{\bar n}$. This shot noise is why dim photographs are grainy.` },
      { title: 'Antibunching', body: t`A single atom cannot emit two photons at once, since it must be re-excited in between. Finding fewer coincidences than chance on two detectors is proof of light with no classical description.` },
      { title: 'Squeezing', body: t`The uncertainty principle limits the product of the noise in two field components, not each one. Squeezed light is quieter than vacuum in one component and noisier in the other.` },
      { title: 'Two-photon interference', body: t`Send identical photons into the two sides of a 50:50 beam splitter and they always leave together. The two ways of leaving separately cancel (Hong, Ou and Mandel, 1987).` },
    ],
    equations: [
      { tex: t`\hat H = \sum_k\hbar\omega_k\left(\hat a_k^\dagger\hat a_k+\tfrac12\right)`, label: 'The field is a set of independent oscillators; photons are their quanta', vars: t`$k$: mode label (direction, frequency, polarization); $\omega_k$: angular frequency (rad/s); $\hat a_k^\dagger,\hat a_k$: add or remove one photon` },
      { tex: t`P(n) = e^{-\bar n}\,\frac{\bar n^{\,n}}{n!}, \qquad \Delta n=\sqrt{\bar n}`, label: 'Photon counts in ideal laser light follow Poisson statistics', vars: t`$\bar n$: mean photon number; $\Delta n$: standard deviation` },
      { tex: t`g^{(2)}(0) = \frac{\langle\hat a^\dagger\hat a^\dagger\hat a\,\hat a\rangle}{\langle\hat a^\dagger\hat a\rangle^2}`, label: 'Tendency of photons to arrive together, compared with chance', vars: t`1 for a laser, 2 for thermal light, 0 for a single photon; no classical wave can give less than 1` },
      { tex: t`\Delta X_1\,\Delta X_2 \ge \tfrac14`, label: 'Uncertainty for the two quadratures of a field mode', vars: t`$X_1=(\hat a+\hat a^\dagger)/2$, $X_2=(\hat a-\hat a^\dagger)/2i$, dimensionless; vacuum and laser light have $\Delta X=\tfrac12$ in both` },
    ],
    misconception: t`A laser dimmed until it sends one photon at a time on average is not a single-photon source. With an average of 0.1 per pulse, most pulses are empty and about 5% of the others contain two or more. The photons still arrive at random.`,
    quiz: [
      {
        q: t`Two identical photons arrive at the same moment on opposite sides of a 50:50 beam splitter, with a detector at each output. How often do both detectors click?`,
        choices: [t`Half the time`, t`A quarter of the time`, t`Every time`, t`Never`],
        answer: 3,
        why: t`Both transmitted and both reflected lead to the same outcome, one photon each side, with opposite amplitudes, so they cancel. Independent classical particles would give half the time.`,
      },
      {
        q: t`A laser pulse contains 1 photon on average. What is the chance that a perfect detector sees nothing?`,
        choices: [t`About 37%`, t`0%`, t`50%`, t`About 10%`],
        answer: 0,
        why: t`$P(0)=e^{-1}\approx0.37$. An average of 1 does not mean exactly 1. A true single-photon state would give 0%.`,
      },
      {
        q: t`You measure a light level by counting photons from a laser. If you raise the power 100-fold, what happens to the shot noise as a fraction of the signal?`,
        choices: [t`It stays the same`, t`It falls 100 times`, t`It falls 10 times`, t`It rises 10 times`],
        answer: 2,
        why: t`The noise grows as $\sqrt{\bar n}$, so the fraction is $1/\sqrt{\bar n}$. The absolute noise does rise 10 times, but the signal rises 100 times.`,
      },
    ],
    leadsTo: t`Single and entangled photons carry quantum keys and link quantum computers. Squeezing returns in quantum sensing, and the oscillator-per-mode picture is the model for every quantum field.`,
  },
} satisfies GalaxyContent
