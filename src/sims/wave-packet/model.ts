/** An electron in one dimension. Units: nm, fs, eV. */
export const HBAR = 0.6582119569 // eV fs
/** hbar^2 / 2m for an electron, in eV nm^2 */
export const H2M = 0.0380998212

const N = 2048
/** fs. Any longer and split steps start to feed the shortest waves the grid can hold (phase differences reach 2 pi). */
const DT = 0.025
const LENGTH = 100
export const DX = LENGTH / N
/** Beyond this the wave is soaked up, so it cannot come back round */
const EDGE = 30
export const xAt = (i: number) => (i - N / 2) * DX

export type Scene = 'barrier' | 'double' | 'step' | 'well' | 'harmonic' | 'free'
/** `height` in eV and `width` in nm for the obstacle. For 'harmonic', `height` is the level spacing in eV. */
export interface Setup { scene: Scene; energy: number; sigma: number; height: number; width: number }

/** Stretches of constant potential, left to right. The first starts at x = 0; before it, V = 0. */
export interface Segments { parts: { width: number; V: number }[]; after: number }
const GAP = 1.4
export function segments({ scene, height, width }: Setup): Segments {
  if (scene === 'barrier') return { parts: [{ width, V: height }], after: 0 }
  if (scene === 'well') return { parts: [{ width, V: -height }], after: 0 }
  if (scene === 'double') return { parts: [{ width, V: height }, { width: GAP, V: 0 }, { width, V: height }], after: 0 }
  return { parts: [], after: scene === 'step' ? height : 0 }
}
export const extent = (s: Segments) => s.parts.reduce((w, p) => w + p.width, 0)

/** Potential averaged over the grid cell around x, so that widths need not be whole numbers of cells */
export function potential(setup: Setup, x: number): number {
  if (setup.scene === 'harmonic') return (setup.height ** 2 * x * x) / (4 * H2M)
  const s = segments(setup)
  const overlap = (a: number, b: number) => Math.max(0, Math.min(b, x + DX / 2) - Math.max(a, x - DX / 2)) / DX
  let edge = 0
  let V = 0
  for (const p of s.parts) { V += p.V * overlap(edge, edge + p.width); edge += p.width }
  return V + s.after * overlap(edge, Infinity)
}

/** Exact chance that a plane wave of energy E gets through, by matching the wave across each edge. */
export function transmission(E: number, { parts, after }: Segments): number {
  if (E <= 0 || E <= after) return 0
  const [kL, kR] = [Math.sqrt(E / H2M), Math.sqrt((E - after) / H2M)]
  // Start with e^(ikx) on the far side and carry the wave and its slope back to the left
  let [re, im, dRe, dIm] = [1, 0, 0, kR]
  for (const p of [...parts].reverse()) {
    const q2 = (E - p.V) / H2M
    const q = Math.sqrt(Math.abs(q2)) || 1e-9
    const c = q2 >= 0 ? Math.cos(q * p.width) : Math.cosh(q * p.width)
    const s = q2 >= 0 ? Math.sin(q * p.width) : Math.sinh(q * p.width)
    const back = (f: number, d: number) => [f * c - (d * s) / q, (q2 >= 0 ? f * q * s : -f * q * s) + d * c]
    const [a, b] = [back(re, dRe), back(im, dIm)]
    ;[re, dRe, im, dIm] = [a[0], a[1], b[0], b[1]]
  }
  // Incoming amplitude: (f + f' / (i kL)) / 2
  const inRe = (re + dIm / kL) / 2
  const inIm = (im - dRe / kL) / 2
  return kR / kL / (inRe * inRe + inIm * inIm)
}

/** The spread of wavenumbers in the packet */
export const packetK = ({ energy, sigma }: Setup) => ({ k0: Math.sqrt(energy / H2M), spread: 1 / (2 * sigma) })

/** Plane-wave transmission averaged over the packet's energies: what the simulation should end up with */
export function expectedTransmission(setup: Setup): number {
  const s = segments(setup)
  const { k0, spread } = packetK(setup)
  let sum = 0
  let total = 0
  for (let z = -5; z <= 5; z += 0.02) {
    const k = k0 + z * spread
    const w = Math.exp((-z * z) / 2)
    total += w
    if (k > 0) sum += w * transmission(H2M * k * k, s)
  }
  return sum / total
}

type Phase = [cos: Float64Array, sin: Float64Array]
const phase = (angle: (i: number) => number): Phase => [Float64Array.from({ length: N }, (_, i) => Math.cos(angle(i))), Float64Array.from({ length: N }, (_, i) => Math.sin(angle(i)))]

export interface Packet {
  re: Float64Array
  im: Float64Array
  /** Femtoseconds since launch */
  t: number
  /** Probability soaked up past each edge */
  left: number
  right: number
  /** Phase turned by the potential in half a step, and by motion in a whole one, as [cos, sin] */
  kick: Phase
  drift: Phase
  dt: number
  /** Where the obstacle ends */
  end: number
}

/** Starts well to the left, or at a turning point of the harmonic well */
export function createPacket(setup: Setup, dt = DT): Packet {
  const { k0 } = packetK(setup)
  const bound = setup.scene === 'harmonic'
  const x0 = bound ? -Math.sqrt((4 * H2M * setup.energy) / setup.height ** 2) : -(4 + 3 * setup.sigma)
  const p: Packet = {
    re: new Float64Array(N), im: new Float64Array(N), t: 0, left: 0, right: 0,
    kick: phase((i) => (-potential(setup, xAt(i)) * dt) / (2 * HBAR)),
    drift: phase((i) => {
      const k = ((2 * Math.PI) / LENGTH) * (i < N / 2 ? i : i - N)
      return (-H2M * k * k * dt) / HBAR
    }),
    dt, end: extent(segments(setup)),
  }
  const norm = (2 * Math.PI * setup.sigma ** 2) ** -0.25
  for (let i = 0; i < N; i++) {
    const x = xAt(i)
    const g = norm * Math.exp(-((x - x0) ** 2) / (4 * setup.sigma ** 2))
    p.re[i] = g * Math.cos(bound ? 0 : k0 * x)
    p.im[i] = g * Math.sin(bound ? 0 : k0 * x)
  }
  return p
}

const cosT = Float64Array.from({ length: N / 2 }, (_, i) => Math.cos((2 * Math.PI * i) / N))
const sinT = Float64Array.from({ length: N / 2 }, (_, i) => Math.sin((2 * Math.PI * i) / N))

/** In-place radix-2 FFT. The inverse includes the 1/N. */
export function fft(re: Float64Array, im: Float64Array, inverse = false) {
  for (let i = 1, j = 0; i < N; i++) {
    let bit = N >> 1
    for (; j & bit; bit >>= 1) j ^= bit
    j ^= bit
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]] }
  }
  for (let size = 2; size <= N; size *= 2) {
    const half = size / 2
    const stride = N / size
    for (let start = 0; start < N; start += size) {
      for (let k = 0; k < half; k++) {
        const c = cosT[k * stride]
        const s = inverse ? sinT[k * stride] : -sinT[k * stride]
        const a = start + k
        const b = a + half
        const xr = re[b] * c - im[b] * s
        const xi = re[b] * s + im[b] * c
        re[b] = re[a] - xr
        im[b] = im[a] - xi
        re[a] += xr
        im[a] += xi
      }
    }
  }
  if (inverse) for (let i = 0; i < N; i++) { re[i] /= N; im[i] /= N }
}

function turn(re: Float64Array, im: Float64Array, [cos, sin]: Phase) {
  for (let i = 0; i < N; i++) {
    const r = re[i] * cos[i] - im[i] * sin[i]
    im[i] = re[i] * sin[i] + im[i] * cos[i]
    re[i] = r
  }
}

/** Split-step Fourier: half a kick from V, a full drift, half a kick. Each part only turns phases, so probability is kept. */
export function step(p: Packet) {
  const { re, im } = p
  turn(re, im, p.kick)
  fft(re, im)
  turn(re, im, p.drift)
  fft(re, im, true)
  turn(re, im, p.kick)
  p.t += p.dt
  soakUp(p)
}

function soakUp(p: Packet) {
  for (let i = 0; i < N; i++) {
    const over = Math.abs(xAt(i)) - EDGE
    if (over <= 0) continue
    const keep = Math.exp(-0.03 * over * p.dt)
    const lost = (p.re[i] ** 2 + p.im[i] ** 2) * (1 - keep * keep) * DX
    if (i < N / 2) p.left += lost
    else p.right += lost
    p.re[i] *= keep
    p.im[i] *= keep
  }
}

/** Probability of finding the particle before, inside and past the obstacle. They add up to 1. */
export function shares(p: Packet) {
  let [before, inside, past] = [p.left, 0, p.right]
  let mean = 0
  for (let i = 0; i < N; i++) {
    const x = xAt(i)
    const q = (p.re[i] ** 2 + p.im[i] ** 2) * DX
    mean += q * x
    if (x < 0) before += q
    else if (x > p.end) past += q
    else inside += q
  }
  return { before, inside, past, mean }
}

/** Chance per unit wavenumber (nm) of each wavenumber (1/nm), over -kMax to kMax */
export function wavenumbers(p: Packet, kMax: number): [k: number, density: number][] {
  const re = p.re.slice()
  const im = p.im.slice()
  fft(re, im)
  const dk = (2 * Math.PI) / LENGTH
  const reach = Math.floor(kMax / dk)
  return Array.from({ length: 2 * reach + 1 }, (_, j) => {
    const i = (j - reach + N) % N
    return [(j - reach) * dk, ((re[i] ** 2 + im[i] ** 2) * DX * DX) / (2 * Math.PI)]
  })
}

/** A random position to find the particle at, or null if it has left the picture */
export function look(p: Packet, rng: () => number = Math.random): number | null {
  let left = rng()
  for (let i = 0; i < N; i++) {
    left -= (p.re[i] ** 2 + p.im[i] ** 2) * DX
    if (left <= 0) return xAt(i)
  }
  return null
}
