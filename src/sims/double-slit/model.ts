/** `both` interferes. `watched` is both slits open with the path recorded, which leaves no fringes. */
export type Slits = 'both' | 'one' | 'watched'

export interface Setup {
  /** nm */
  wavelength: number
  /** Slit width and centre-to-centre separation, in µm */
  width: number
  separation: number
  /** Slits to screen, in m */
  distance: number
  slits: Slits
}

const sinc = (x: number) => (Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x)

/** Far-field intensity x mm from the centre. One slit alone gives 1 at its centre, so two give up to 4. */
export function intensity(s: Setup, x: number) {
  const angle = x / 1000 / s.distance
  const phase = (size: number) => (Math.PI * size * 1e-6 * angle) / (s.wavelength * 1e-9)
  const envelope = sinc(phase(s.width)) ** 2
  if (s.slits === 'one') return envelope
  return envelope * (s.slits === 'watched' ? 2 : 4 * Math.cos(phase(s.separation)) ** 2)
}

/** Centre-to-centre spacing of bright fringes, in mm. */
export const fringeSpacing = (s: Setup) => (s.wavelength * s.distance) / s.separation

/** Distance from the centre to the first dark edge of one slit's own pattern, in mm. */
export const envelopeEdge = (s: Setup) => (s.wavelength * s.distance) / s.width

/** Turns uniform random numbers in [0, 1) into landing places between -half and half, in mm. */
export function sampler(s: Setup, half: number, n = 4000): (u: number) => number {
  const total = new Float64Array(n + 1)
  const step = (2 * half) / n
  for (let i = 0; i < n; i++) total[i + 1] = total[i] + intensity(s, -half + (i + 0.5) * step)
  return (u) => {
    const target = u * total[n]
    let lo = 0
    let hi = n
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1
      if (total[mid] <= target) lo = mid
      else hi = mid
    }
    return -half + (lo + (target - total[lo]) / (total[lo + 1] - total[lo])) * step
  }
}

/** Approximate screen colour of a visible wavelength in nm, as 0-255 RGB. */
export function wavelengthColor(nm: number): [number, number, number] {
  const ramp = (a: number, b: number) => Math.min(1, Math.max(0, (nm - a) / (b - a)))
  const r = nm < 440 ? 0.6 * (1 - ramp(400, 440)) : ramp(500, 580)
  const g = nm < 500 ? ramp(440, 490) : 1 - ramp(580, 645)
  const b = 1 - ramp(490, 510)
  const dim = 0.45 + 0.55 * Math.min(ramp(370, 420), 1 - ramp(700, 780))
  return [r, g, b].map((v) => Math.round(255 * dim * v ** 0.8)) as [number, number, number]
}
