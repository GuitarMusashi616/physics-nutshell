import { rk4 } from '../../sims-kit/rk4'

export interface Params { sigma: number; rho: number; beta: number }
export const CLASSIC: Params = { sigma: 10, rho: 28, beta: 8 / 3 }
/** Lorenz time units per step */
export const STEP = 0.005

export const stepLorenz = (y: number[], { sigma, rho, beta }: Params, h = STEP) =>
  rk4(y, h, ([a, b, c]) => [sigma * (b - a), a * (rho - c) - b, a * b - beta * c])

/** The two steady points away from the origin. They exist only above rho = 1. */
export const steadyPoints = ({ rho, beta }: Params): number[][] => {
  if (rho <= 1) return []
  const r = Math.sqrt(beta * (rho - 1))
  return [[r, r, rho - 1], [-r, -r, rho - 1]]
}

/** Above this rho the steady points can no longer hold the motion. Needs sigma > beta + 1. */
export const chaosOnset = ({ sigma, beta }: Params) => (sigma > beta + 1 ? (sigma * (sigma + beta + 3)) / (sigma - beta - 1) : Infinity)

export const distance = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])

/** A point that has settled onto the attractor. */
export function settled(p: Params, time = 30) {
  let y = [1, 1.2, p.rho]
  for (let i = 0; i < time / STEP; i++) y = stepLorenz(y, p)
  return y
}

/** Largest Lyapunov exponent: the average rate at which a tiny gap grows, per time unit. */
export function lyapunov(p: Params, time = 100) {
  const d0 = 1e-8
  let a = settled(p)
  let b = [a[0] + d0, a[1], a[2]]
  let sum = 0
  for (let i = 1; i <= time / STEP; i++) {
    a = stepLorenz(a, p)
    b = stepLorenz(b, p)
    if (i % 20) continue
    const d = distance(a, b)
    if (d === 0) return -Infinity
    sum += Math.log(d / d0)
    b = b.map((v, j) => a[j] + ((v - a[j]) * d0) / d)
  }
  return sum / time
}
