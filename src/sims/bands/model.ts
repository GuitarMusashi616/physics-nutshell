/**
 * Kronig-Penney chain: square wells `WELL` nm wide and `depth` eV deep, separated by gaps of `gap` nm.
 * Energies are measured in eV from the bottom of the wells, lengths in nm.
 */
const H2M = 0.0380998212 // hbar^2 / 2m for an electron, eV nm^2
export const WELL = 0.35
/** k_B x 300 K, in eV */
export const ROOM = 0.02585

export interface Chain { depth: number; gap: number }
export const spacing = (c: Chain) => WELL + c.gap

/** cos(ka) for a Bloch wave of energy E. Outside [-1, 1] no such wave exists: that is a band gap. */
export function blochCos(E: number, { depth, gap }: Chain): number {
  const q = Math.sqrt(Math.max(E, 1e-9) / H2M)
  const d = (depth - E) / H2M
  const p = Math.sqrt(Math.abs(d)) || 1e-6
  if (d >= 0) return Math.cos(q * WELL) * Math.cosh(p * gap) + ((p * p - q * q) / (2 * p * q)) * Math.sin(q * WELL) * Math.sinh(p * gap)
  return Math.cos(q * WELL) * Math.cos(p * gap) - ((p * p + q * q) / (2 * p * q)) * Math.sin(q * WELL) * Math.sin(p * gap)
}

function bisect(f: (E: number) => number, lo: number, hi: number): number {
  // Trust the end further from zero: where bands touch, the other end can round to the wrong side
  const [a, b] = [f(lo), f(hi)]
  const s = Math.abs(a) > Math.abs(b) ? Math.sign(a) : -Math.sign(b)
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2
    if (f(mid) * s > 0) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

/** Energy inside each of the lowest `count` bands where cos(ka) = 0. The sign change survives however thin the band. */
function middles(c: Chain, count: number): number[] {
  const out: number[] = []
  const step = 0.03
  for (let E = step; out.length < count; E += step) {
    if (blochCos(E, c) * blochCos(E + step, c) <= 0) out.push(bisect((e) => blochCos(e, c), E, E + step))
  }
  return out
}

/** Where |cos(ka)| is largest between two band middles. This lies in the gap. */
function gapCentre(c: Chain, lo: number, hi: number): number {
  for (let i = 0; i < 60; i++) {
    const [a, b] = [lo + (hi - lo) * 0.382, lo + (hi - lo) * 0.618]
    if (Math.abs(blochCos(a, c)) > Math.abs(blochCos(b, c))) hi = b
    else lo = a
  }
  return (lo + hi) / 2
}

export interface Band {
  bottom: number
  top: number
  /** Energy at phase ka, from 0 to pi */
  at: (ka: number) => number
}

export function bands(c: Chain, count: number): Band[] {
  const mid = middles(c, count + 1)
  const walls = [1e-6, ...mid.slice(1).map((m, i) => gapCentre(c, mid[i], m))]
  return Array.from({ length: count }, (_, n) => {
    const at = (ka: number) => {
      const target = Math.cos(ka)
      // Odd bands run downhill as ka grows, so which wall holds the answer alternates
      const lower = n % 2 === 0 ? target > 0 : target < 0
      return Math.abs(target) < 1e-12 ? mid[n] : bisect((E) => blochCos(E, c) - target, lower ? walls[n] : mid[n], lower ? mid[n] : walls[n + 1])
    }
    const [a, b] = [at(0), at(Math.PI)]
    return { bottom: Math.min(a, b), top: Math.max(a, b), at }
  })
}

/** Allowed values of ka in a ring of N atoms, from -pi up to pi */
export const ringPhases = (N: number) => Array.from({ length: N }, (_, j) => (2 * Math.PI * (j - Math.floor((N - 1) / 2))) / N)

/** Level energies of one well on its own */
export function atomLevels(depth: number): number[] {
  // sqrt(depth - E) = sqrt(E) tan(q w / 2) for even states, and -sqrt(E) cot(q w / 2) for odd ones
  const f = (E: number) => Math.sqrt(E / H2M) * WELL - 2 * Math.acos(Math.sqrt(E / depth))
  const out: number[] = []
  for (let n = 0; ; n++) {
    const g = (E: number) => f(E) - n * Math.PI
    if (g(depth) < 0) return out
    out.push(bisect(g, 1e-9, depth))
  }
}

export type Kind = 'metal' | 'semiconductor' | 'insulator'
export interface Filling {
  kind: Kind
  /** Between the last full and the first empty state */
  gap: number
  /** Highest filled energy */
  top: number
}

/** Two electrons, spin up and down, fit in each state. A band has one state per atom. */
export function fill(b: Band[], electrons: number): Filling {
  const full = Math.floor(electrons / 2)
  if (electrons % 2) return { kind: 'metal', gap: 0, top: b[full].at(Math.PI / 2) }
  const gap = b[full].bottom - b[full - 1].top
  return { kind: gap < 0.05 ? 'metal' : gap < 3 ? 'semiconductor' : 'insulator', gap, top: b[full - 1].top }
}
