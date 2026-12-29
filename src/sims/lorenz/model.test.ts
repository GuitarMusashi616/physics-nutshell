import { expect, it } from 'vitest'
import { chaosOnset, CLASSIC, distance, lyapunov, settled, steadyPoints, STEP, stepLorenz } from './model'

it('stays put on its steady points', () => {
  for (const p of steadyPoints(CLASSIC)) expect(distance(stepLorenz(p, CLASSIC), p)).toBeLessThan(1e-12)
  expect(steadyPoints(CLASSIC)[0][0]).toBeCloseTo(8.485, 3)
  expect(steadyPoints({ ...CLASSIC, rho: 0.8 })).toEqual([])
})

it('loses its steady state at the known threshold', () => {
  expect(chaosOnset(CLASSIC)).toBeCloseTo(24.74, 2)
})

it('dies to the origin for rho below 1 and settles to a steady point below onset', () => {
  expect(distance(settled({ ...CLASSIC, rho: 0.5 }), [0, 0, 0])).toBeLessThan(1e-4)
  const p = { ...CLASSIC, rho: 12 }
  expect(Math.min(...steadyPoints(p).map((s) => distance(settled(p), s)))).toBeLessThan(1e-4)
})

it('has the published Lyapunov exponent of about 0.906', () => {
  expect(lyapunov(CLASSIC, 400)).toBeCloseTo(0.906, 1)
  expect(lyapunov({ ...CLASSIC, rho: 12 })).toBeLessThan(0)
})

it('shrinks volume at the exact rate -(sigma + 1 + beta)', () => {
  const y = [3, 5, 20]
  const e = 1e-4
  const moved = stepLorenz(y, CLASSIC)
  const [a, b, c] = [0, 1, 2].map((i) => stepLorenz(y.map((v, j) => v + (i === j ? e : 0)), CLASSIC).map((v, j) => (v - moved[j]) / e))
  const volume = a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])
  expect(Math.log(volume) / STEP).toBeCloseTo(-(10 + 1 + 8 / 3), 2)
})
