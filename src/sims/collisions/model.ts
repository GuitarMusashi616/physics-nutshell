export type Vec = readonly [number, number]
const add = (a: Vec, b: Vec, s = 1): Vec => [a[0] + s * b[0], a[1] + s * b[1]]
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1]

export interface Setup {
  /** Masses in kg, speeds along x in m/s */
  m1: number; m2: number; v1: number; v2: number
  /** Restitution: 1 is elastic, 0 is perfectly inelastic */
  e: number
  /** Sideways offset of the centres as a fraction of the sum of the radii, 0 is head-on */
  offset: number
}

/** Pucks of equal thickness, so area goes with mass. Metres. */
export const radius = (m: number) => 0.42 * Math.sqrt(m / 2)

/** Smooth pucks: the impulse acts along the line of centres `n` (unit, from 1 to 2). */
export function collide(m1: number, m2: number, v1: Vec, v2: Vec, n: Vec, e: number): [Vec, Vec] {
  const closing = dot(add(v1, v2, -1), n)
  if (closing <= 0) return [v1, v2]
  const impulse = ((1 + e) * closing * m1 * m2) / (m1 + m2)
  return [add(v1, n, -impulse / m1), add(v2, n, impulse / m2)]
}

export interface Crash { hits: boolean; normal: Vec; contact: [Vec, Vec]; before: [Vec, Vec]; after: [Vec, Vec] }

/** Puck 1 starts on the left. Time zero is the moment of contact, at the centre of mass. */
export function crash({ m1, m2, v1, v2, e, offset }: Setup): Crash {
  const R = radius(m1) + radius(m2)
  const normal: Vec = [Math.sqrt(1 - offset ** 2), -offset]
  const f = m2 / (m1 + m2)
  const contact: [Vec, Vec] = [[-R * f * normal[0], -R * f * normal[1]], [R * (1 - f) * normal[0], R * (1 - f) * normal[1]]]
  const before: [Vec, Vec] = [[v1, 0], [v2, 0]]
  return { hits: v1 > v2, normal, contact, before, after: collide(m1, m2, before[0], before[1], normal, e) }
}

export const positions = (c: Crash, t: number): [Vec, Vec] => {
  const v = t < 0 ? c.before : c.after
  return [add(c.contact[0], v[0], t), add(c.contact[1], v[1], t)]
}

export const kinetic = (m: number, v: Vec) => (m * dot(v, v)) / 2
export const centreVelocity = ({ m1, m2, v1, v2 }: Setup) => (m1 * v1 + m2 * v2) / (m1 + m2)
