export type Vec = [x: number, y: number, z: number]
export interface Complex { re: number; im: number }
/** Amplitudes of |0> and |1> */
export type Qubit = [Complex, Complex]
export type Axis = 'x' | 'y' | 'z'

export const ZERO: Qubit = [{ re: 1, im: 0 }, { re: 0, im: 0 }]
export const AXES: Record<Axis, Vec> = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }

/** Every one-qubit gate is a turn of the sphere, up to an overall phase that nothing can measure. */
export interface Turn { axis: Vec; angle: number }
const D = Math.SQRT1_2
export const GATES: Record<string, Turn> = {
  X: { axis: AXES.x, angle: Math.PI }, Y: { axis: AXES.y, angle: Math.PI }, Z: { axis: AXES.z, angle: Math.PI },
  H: { axis: [D, 0, D], angle: Math.PI }, S: { axis: AXES.z, angle: Math.PI / 2 }, T: { axis: AXES.z, angle: Math.PI / 4 },
}

const mul = (a: Complex, b: Complex): Complex => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re })
const add = (a: Complex, b: Complex): Complex => ({ re: a.re + b.re, im: a.im + b.im })
export const norm2 = (a: Complex) => a.re * a.re + a.im * a.im

/** exp(-i angle/2 (axis . sigma)) */
export function rotate([a, b]: Qubit, { axis: [x, y, z], angle }: Turn): Qubit {
  const c = Math.cos(angle / 2)
  const s = Math.sin(angle / 2)
  return [
    add(mul({ re: c, im: -s * z }, a), mul({ re: -s * y, im: -s * x }, b)),
    add(mul({ re: s * y, im: -s * x }, a), mul({ re: c, im: s * z }, b)),
  ]
}

/** Where the state sits on the sphere: the average of each spin direction */
export function blochVector([a, b]: Qubit): Vec {
  const cross = mul({ re: a.re, im: -a.im }, b)
  return [2 * cross.re, 2 * cross.im, norm2(a) - norm2(b)]
}

export function fromVector([x, y, z]: Vec): Qubit {
  const r = Math.hypot(x, y, z)
  const theta = Math.acos(Math.min(1, Math.max(-1, z / r)))
  const phi = Math.atan2(y, x)
  return [{ re: Math.cos(theta / 2), im: 0 }, { re: Math.sin(theta / 2) * Math.cos(phi), im: Math.sin(theta / 2) * Math.sin(phi) }]
}

export const angles = (v: Vec) => ({ theta: Math.acos(Math.min(1, Math.max(-1, v[2]))), phi: Math.hypot(v[0], v[1]) < 1e-6 ? 0 : (Math.atan2(v[1], v[0]) + 2 * Math.PI) % (2 * Math.PI) })

/** Born's rule: the chance of the + result when measuring along an axis */
export const chance = (q: Qubit, axis: Axis) => (1 + blochVector(q)['xyz'.indexOf(axis)]) / 2

export function measure(q: Qubit, axis: Axis, rng: () => number = Math.random): { plus: boolean; after: Qubit } {
  const plus = rng() < chance(q, axis)
  return { plus, after: fromVector(AXES[axis].map((v) => (plus ? v : -v)) as Vec) }
}
