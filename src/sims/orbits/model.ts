/** Kilometres, seconds, Earth at the origin. */
export const MU = 398600.4418
export const EARTH = 6371

export type Vec = readonly [number, number]
export interface State { r: Vec; v: Vec }

export const circularSpeed = (r: number) => Math.sqrt(MU / r)
export const escapeSpeed = (r: number) => Math.sqrt((2 * MU) / r)

export interface Elements {
  /** Specific energy in MJ/kg (the same number as km²/s²) */
  energy: number
  /** Specific angular momentum in km²/s */
  h: number
  e: number
  periapsis: number
  /** Infinity when unbound */
  apoapsis: number
  period: number
  kind: 'Circle' | 'Ellipse' | 'Parabola' | 'Hyperbola'
}

export function elements({ r, v }: State): Elements {
  const d = Math.hypot(...r)
  const energy = (v[0] ** 2 + v[1] ** 2) / 2 - MU / d
  const h = r[0] * v[1] - r[1] * v[0]
  const e = Math.sqrt(Math.max(0, 1 + (2 * energy * h * h) / MU ** 2))
  // Within 0.1% of escape energy counts as the parabola between the two families
  const scale = energy / (MU / d)
  const bound = scale < -1e-3
  const a = -MU / (2 * energy)
  return {
    energy, h, e,
    periapsis: (h * h) / MU / (1 + e),
    apoapsis: bound ? a * (1 + e) : Infinity,
    period: bound ? 2 * Math.PI * Math.sqrt(a ** 3 / MU) : Infinity,
    kind: !bound ? (scale > 1e-3 ? 'Hyperbola' : 'Parabola') : e < 0.005 ? 'Circle' : 'Ellipse',
  }
}

/** Stumpff functions C and S, which let one formula cover every conic. */
function stumpff(z: number): [number, number] {
  if (z > 1e-6) { const s = Math.sqrt(z); return [(1 - Math.cos(s)) / z, (s - Math.sin(s)) / s ** 3] }
  if (z < -1e-6) { const s = Math.sqrt(-z); return [(Math.cosh(s) - 1) / -z, (Math.sinh(s) - s) / s ** 3] }
  return [1 / 2 - z / 24, 1 / 6 - z / 120]
}

/** Exact two-body motion at universal anomaly chi, and the time it takes to get there. */
export function atAnomaly({ r, v }: State, chi: number): State & { t: number } {
  const k = Math.sqrt(MU)
  const r0 = Math.hypot(...r)
  const radial = (r[0] * v[0] + r[1] * v[1]) / k
  const alpha = 2 / r0 - (v[0] ** 2 + v[1] ** 2) / MU
  const z = alpha * chi * chi
  const [C, S] = stumpff(z)
  const t = (chi ** 3 * S + radial * chi ** 2 * C + r0 * chi * (1 - z * S)) / k
  const d = chi ** 2 * C + radial * chi * (1 - z * S) + r0 * (1 - z * C)
  const f = 1 - (chi ** 2 * C) / r0
  const g = t - (chi ** 3 * S) / k
  const df = ((k * chi) / (d * r0)) * (z * S - 1)
  const dg = 1 - (chi ** 2 * C) / d
  return { t, r: [f * r[0] + g * v[0], f * r[1] + g * v[1]], v: [df * r[0] + dg * v[0], df * r[1] + dg * v[1]] }
}

/** State after `t` seconds. Time grows steadily with chi, so bisection cannot fail. */
export function propagate(s: State, t: number): State {
  if (t <= 0) return s
  let lo = 0
  let hi = 10
  while (atAnomaly(s, hi).t < t) { lo = hi; hi *= 2 }
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (atAnomaly(s, mid).t < t) lo = mid
    else hi = mid
  }
  return atAnomaly(s, (lo + hi) / 2)
}

export interface Path { points: Vec[]; crashes: boolean; duration: number }

/** The path ahead: one full orbit, or until it hits the ground or passes `limit` km. */
export function trace(s: State, limit: number): Path {
  const { period } = elements(s)
  const alpha = 2 / Math.hypot(...s.r) - (s.v[0] ** 2 + s.v[1] ** 2) / MU
  const n = 360
  const step = period < Infinity ? (2 * Math.PI) / Math.sqrt(alpha) / n : Math.sqrt(limit) / 80
  const points: Vec[] = [s.r]
  let duration = 0
  for (let i = 1; i <= (period < Infinity ? n : 4000); i++) {
    const p = atAnomaly(s, i * step)
    const d = Math.hypot(...p.r)
    points.push(p.r)
    duration = p.t
    if (d < EARTH) return { points, crashes: true, duration }
    if (period === Infinity && d > limit) break
  }
  return { points, crashes: false, duration }
}

/** Area in km² of the wedge swept between two times. */
export function sweptArea(s: State, t0: number, t1: number, n = 200) {
  let area = 0
  let a = propagate(s, t0).r
  for (let i = 1; i <= n; i++) {
    const b = propagate(s, t0 + ((t1 - t0) * i) / n).r
    area += (a[0] * b[1] - a[1] * b[0]) / 2
    a = b
  }
  return Math.abs(area)
}

export interface Transfer { dv1: number; dv2: number; time: number }

/** Two-burn Hohmann transfer between circular orbits. Negative burns slow the ship. */
export function hohmann(r1: number, r2: number): Transfer {
  const a = (r1 + r2) / 2
  const speed = (r: number) => Math.sqrt(MU * (2 / r - 1 / a))
  return { dv1: speed(r1) - circularSpeed(r1), dv2: circularSpeed(r2) - speed(r2), time: Math.PI * Math.sqrt(a ** 3 / MU) }
}

export const circlePeriod = (r: number) => 2 * Math.PI * Math.sqrt(r ** 3 / MU)
