import { rk4 } from '../../sims-kit/rk4'

/** Gravity in m/s², air density at the surface in kg/m³ */
export const WORLDS = {
  earth: { label: 'Earth', g: 9.81, rho: 1.225 },
  mars: { label: 'Mars', g: 3.71, rho: 0.02 },
  moon: { label: 'Moon', g: 1.62, rho: 0 },
} as const
export type World = keyof typeof WORLDS

/** Mass in kg, radius in m */
export const BALLS = {
  baseball: { label: 'Baseball', mass: 0.145, radius: 0.0366 },
  shot: { label: 'Iron shot', mass: 7.26, radius: 0.06 },
  beach: { label: 'Beach ball', mass: 0.1, radius: 0.18 },
} as const
export type Ball = keyof typeof BALLS

export interface Launch {
  speed: number
  /** Degrees above the horizontal */
  angle: number
  g: number
  /** Drag deceleration is k v², in 1/m */
  k: number
}

/** [t, x, y, vx, vy] in SI units */
export type Sample = [number, number, number, number, number]
export interface Flight { path: Sample[]; range: number; peak: number; time: number; impactSpeed: number }

export const dragFactor = (ball: { mass: number; radius: number }, cd: number, rho: number) =>
  (0.5 * rho * cd * Math.PI * ball.radius ** 2) / ball.mass

/** Fly from the ground until landing, with 500 or fewer equal steps. */
export function fly({ speed, angle, g, k }: Launch): Flight {
  const a = (angle * Math.PI) / 180
  const f = ([, , vx, vy]: number[]) => {
    const drag = k * Math.hypot(vx, vy)
    return [vx, vy, -drag * vx, -g - drag * vy]
  }
  let y = [0, 0, speed * Math.cos(a), speed * Math.sin(a)]
  const h = (2 * y[3]) / g / 500
  let t = 0
  const path: Sample[] = [[0, y[0], y[1], y[2], y[3]]]
  let peak = 0
  for (;;) {
    const next = rk4(y, h, f)
    if (next[1] <= 0) break
    y = next
    t += h
    peak = Math.max(peak, y[1])
    path.push([t, y[0], y[1], y[2], y[3]])
  }
  // Newton's method for the part-step that ends exactly on the ground
  let last = -y[1] / y[3]
  if (y[3] >= 0) last = h
  let land = rk4(y, last, f)
  for (let i = 0; i < 6; i++) {
    last -= land[1] / land[3]
    land = rk4(y, last, f)
  }
  path.push([t + last, land[0], 0, land[2], land[3]])
  return { path, range: land[0], peak, time: t + last, impactSpeed: Math.hypot(land[2], land[3]) }
}

/** The angle in degrees that throws farthest. Range has one maximum, so a ternary search finds it. */
export function bestAngle(l: Omit<Launch, 'angle'>) {
  let lo = 5
  let hi = 85
  while (hi - lo > 0.05) {
    const a = lo + (hi - lo) / 3
    const b = hi - (hi - lo) / 3
    if (fly({ ...l, angle: a }).range < fly({ ...l, angle: b }).range) lo = a
    else hi = b
  }
  return (lo + hi) / 2
}

/** State at time t, interpolated. Stays on the ground after landing. */
export function sampleAt({ path }: Flight, t: number): Sample {
  const i = path.findIndex((s) => s[0] > t)
  if (i === -1) return path[path.length - 1]
  if (i === 0) return path[0]
  const [a, b] = [path[i - 1], path[i]]
  const u = (t - a[0]) / (b[0] - a[0])
  return a.map((v, j) => v + u * (b[j] - v)) as Sample
}
