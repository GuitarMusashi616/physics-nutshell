export type Vec = readonly [number, number]

/** Ripples spread out, so their height falls. Lengths in cm. */
export const rippleHeight = (r: number) => 1 / Math.sqrt(1 + r / 2)

/** Height at distance r from one source at time t, for a source that started at t = 0. */
export const ripple = (r: number, t: number, wavelength: number, speed: number, phase = 0) =>
  r > speed * t ? 0 : rippleHeight(r) * Math.cos((2 * Math.PI * (r - speed * t)) / wavelength - phase)

/** Time-averaged intensity of two overlapping ripples, 1 for a lone ripple of height 1. */
export function intensity(r1: number, r2: number, wavelength: number, phase: number) {
  const [a, b] = [rippleHeight(r1), rippleHeight(r2)]
  return a * a + b * b + 2 * a * b * Math.cos((2 * Math.PI * (r2 - r1)) / wavelength - phase)
}

/** Difference in distance to the two sources, counted in wavelengths and including their starting offset. */
export const pathDifference = (r1: number, r2: number, wavelength: number, phase: number) => (r2 - r1) / wavelength - phase / (2 * Math.PI)

export const waveSpeed = (tension: number, density: number) => Math.sqrt(tension / density)

export type End = 'fixed' | 'free'

/** Frequency of the nth resonance of a string shaken gently at one end. */
export const harmonic = (n: number, speed: number, length: number, end: End) =>
  ((end === 'fixed' ? n : n - 0.5) * speed) / (2 * length)

/** Small loss, as amplitude lost over one length of string. */
export const LOSS = 0.07

type Complex = Vec
const div = ([a, b]: Complex, [c, d]: Complex): Complex => { const m = c * c + d * d; return [(a * c + b * d) / m, (b * c - a * d) / m] }
const expI = ([a, b]: Complex): Complex => [Math.exp(-b) * Math.cos(a), Math.exp(-b) * Math.sin(a)]

/**
 * Steady motion of a string shaken with height 1 at x = 0, at a fraction u along it. The parts are
 * the wave going right and the wave coming back. Height is Re(part e^(i w t)).
 */
export function stringWaves(u: number, frequency: number, speed: number, length: number, end: End): { right: Complex; left: Complex } {
  const kL = (2 * Math.PI * frequency * length) / speed
  const sign = end === 'fixed' ? -1 : 1
  const out = expI([kL, -LOSS])
  const back = expI([-kL, LOSS])
  const total: Complex = [out[0] + sign * back[0], out[1] + sign * back[1]]
  const right = div(expI([kL * (1 - u), -LOSS * (1 - u)]), total)
  const left = div(expI([-kL * (1 - u), LOSS * (1 - u)]), total)
  return { right, left: [sign * left[0], sign * left[1]] }
}

/** Tallest swing anywhere on the string for a drive of height 1. */
export function stringPeak(frequency: number, speed: number, length: number, end: End) {
  let peak = 0
  for (let i = 0; i <= 80; i++) {
    const { right, left } = stringWaves(i / 80, frequency, speed, length, end)
    peak = Math.max(peak, Math.hypot(right[0] + left[0], right[1] + left[1]))
  }
  return peak
}
