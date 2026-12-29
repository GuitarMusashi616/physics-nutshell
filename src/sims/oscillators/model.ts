import { rk4 } from '../../sims-kit/rk4'

/** `shape` has unit length. `omega` in rad/s. */
export interface Mode { omega: number; shape: number[] }

/**
 * Normal modes of n equal masses in a line. Each end is tied to a wall by a spring `wall` and
 * neighbours are joined by springs `couple` (N/m). Slowest first.
 */
export function normalModes(n: number, mass: number, wall: number, couple: number): Mode[] {
  const K = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => {
      if (i === j) return ((i === 0 ? wall : couple) + (i === n - 1 ? wall : couple)) / mass
      return Math.abs(i - j) === 1 ? -couple / mass : 0
    }))
  const { values, vectors } = eigen(K)
  return values
    .map((v, i) => {
      const shape = vectors.map((row) => row[i])
      const sign = Math.sign(shape.find((s) => Math.abs(s) > 1e-9)!)
      return { omega: Math.sqrt(Math.max(0, v)), shape: shape.map((s) => s * sign) }
    })
    .sort((a, b) => a.omega - b.omega)
}

/** Jacobi rotations for a symmetric matrix. Eigenvectors are the columns of `vectors`. */
function eigen(input: number[][]) {
  const n = input.length
  const A = input.map((r) => [...r])
  const V = A.map((_, i) => A.map((_, j) => (i === j ? 1 : 0)))
  for (let sweep = 0; sweep < 30; sweep++) {
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(A[p][q]) < 1e-13) continue
      const angle = Math.atan2(2 * A[p][q], A[q][q] - A[p][p]) / 2
      const [c, s] = [Math.cos(angle), Math.sin(angle)]
      for (const M of [A, V]) for (const row of M) [row[p], row[q]] = [c * row[p] - s * row[q], s * row[p] + c * row[q]]
      for (let k = 0; k < n; k++) [A[p][k], A[q][k]] = [c * A[p][k] - s * A[q][k], s * A[p][k] + c * A[q][k]]
    }
  }
  return { values: A.map((r, i) => r[i]), vectors: V }
}

/** How much of each mode is in a set of displacements released from rest. */
export const toModes = (modes: Mode[], x: number[]) => modes.map((m) => m.shape.reduce((sum, s, i) => sum + s * x[i], 0))

/** Displacements at time t. This is exact: the motion is a sum of modes, each at its own frequency. */
export const displacements = (modes: Mode[], amps: number[], t: number) =>
  modes[0].shape.map((_, i) => modes.reduce((sum, m, j) => sum + amps[j] * m.shape[i] * Math.cos(m.omega * t), 0))

/** Mass on a spring whose far end moves as cos(w t): x'' + g x' + w0² x = w0² cos(w t). Amplitude per unit drive. */
export const response = (w: number, w0: number, g: number) => w0 ** 2 / Math.hypot(w0 ** 2 - w ** 2, g * w)

/** How far the mass lags the drive, 0 to pi. */
export const phaseLag = (w: number, w0: number, g: number) => Math.atan2(g * w, w0 ** 2 - w ** 2)

/** State is [x, v, drive phase], so the drive frequency can change without a jump. */
export const stepDriven = (y: number[], h: number, w: number, w0: number, g: number) =>
  rk4(y, h, ([x, v, p]) => [v, w0 ** 2 * (Math.cos(p) - x) - g * v, w])
