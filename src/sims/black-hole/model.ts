/** Lengths in units of GM/c^2, so the horizon is at 2 and the photon sphere at 3. */
export const HORIZON = 2
export const PHOTON_SPHERE = 3
export const B_CRITICAL = 3 * Math.sqrt(3)
/** GM/c^2 for the Sun, in km */
export const KM_PER_SUN = 1.476625

/** One RK4 step of the light path u'' + u = 3u^2, where u = 1/r and ' is d/d(angle). */
function stepU(u: number, w: number, h: number): [number, number] {
  const f = (x: number) => 3 * x * x - x
  const [a1, b1] = [w, f(u)]
  const [a2, b2] = [w + (h * b1) / 2, f(u + (h * a1) / 2)]
  const [a3, b3] = [w + (h * b2) / 2, f(u + (h * a2) / 2)]
  const [a4, b4] = [w + h * b3, f(u + h * a3)]
  return [u + (h * (a1 + 2 * a2 + 2 * a3 + a4)) / 6, w + (h * (b1 + 2 * b2 + 2 * b3 + b4)) / 6]
}

export interface Ray {
  /** Points to draw. The hole is at the origin and light comes in from the left. */
  points: [x: number, y: number][]
  /** Distant-clock time at each point, in GM/c^3. A flat wavefront starts out with t = x. */
  times: number[]
  captured: boolean
  /** Radians through which the light has turned, if it escaped */
  deflection: number
  closest: number
}

/** Follows light arriving from far away, aimed to miss the centre by b. Drops points further out than `reach`. */
export function traceRay(b: number, reach = 60, h = 0.01): Ray {
  const points: [number, number][] = []
  const times: number[] = []
  let t = 0
  const side = Math.sign(b) || 1
  let u = 0
  let w = 1 / Math.max(1e-9, Math.abs(b))
  let angle = 0
  let max = 0
  while (angle < 60) {
    const [u2, w2] = stepU(u, w, h)
    if (u2 <= 0) {
      const last = angle + (h * u) / (u - u2)
      return { points, times, captured: false, deflection: last - Math.PI, closest: 1 / max }
    }
    u = u2
    w = w2
    angle += h
    max = Math.max(max, u)
    const r = 1 / u
    if (r < reach) {
      const x = -r * Math.cos(angle)
      // Light obeys dt/d(angle) = r^2 / (b (1 - 2/r))
      t = points.length ? t + (h * r * r) / (Math.abs(b) * Math.max(1e-3, 1 - HORIZON / r)) : x
      points.push([x, side * r * Math.sin(angle)])
      times.push(t)
    }
    if (r <= HORIZON) return { points, times, captured: true, deflection: Infinity, closest: HORIZON }
  }
  return { points, times, captured: false, deflection: Infinity, closest: 1 / max }
}

/** Total bend of light that a viewer at distance `r0` sees arriving at `sight` radians from the hole's centre. NaN if that line of sight ends in the hole. */
export function sightline(sight: number, r0: number): number {
  const h = 0.008
  let u = 1 / r0
  let w = (Math.cos(sight) / Math.sin(sight)) * u * Math.sqrt(1 - 2 * u)
  for (let angle = 0; angle < 60; angle += h) {
    const [u2, w2] = stepU(u, w, h)
    // Swept angle, less what a straight line from r0 would sweep
    if (u2 <= 0) return angle + (h * u) / (u - u2) - (Math.PI - sight)
    u = u2
    w = w2
    if (u >= 1 / HORIZON) return NaN
  }
  return NaN
}

/** Angular radius of the black disc seen from r0 */
export const shadowAngle = (r0: number) => Math.asin((B_CRITICAL / r0) * Math.sqrt(1 - 2 / r0))

/** Where the glow of something straight behind the hole piles up into a ring */
export function einsteinAngle(r0: number): number {
  let [lo, hi] = [shadowAngle(r0) * 1.0001, 1.5]
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2
    if (sightline(mid, r0) > mid) lo = mid
    else hi = mid
  }
  return lo
}
