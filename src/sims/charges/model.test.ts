import { expect, it } from 'vitest'
import { assemblyEnergy, contour, field, fieldLine, fieldLines, potential, type Charge } from './model'

const dipole: Charge[] = [{ x: -3, y: 0, q: 2 }, { x: 3, y: 0, q: -2 }]

it('follows Coulomb', () => {
  expect(potential([{ x: 0, y: 0, q: 1 }], 100, 0)).toBeCloseTo(8.98755, 4)
  // 1 nC at 1 m gives 8.99 V/m
  expect(field([{ x: 0, y: 0, q: 1 }], 100, 0)[0] * 1000).toBeCloseTo(8.98755, 4)
  expect(assemblyEnergy([{ x: 0, y: 0, q: 1000 }, { x: 100, y: 0, q: 1000 }])).toBeCloseTo(8987.55, 1)
})

it('has a field equal to minus the slope of the potential', () => {
  const h = 1e-4
  const [ex, ey] = field(dipole, 1, 2)
  // V per cm is 0.1 kV/m
  expect(ex).toBeCloseTo((-0.1 * (potential(dipole, 1 + h, 2) - potential(dipole, 1 - h, 2))) / (2 * h), 4)
  expect(ey).toBeCloseTo((-0.1 * (potential(dipole, 1, 2 + h) - potential(dipole, 1, 2 - h))) / (2 * h), 4)
})

it('is zero volts across the middle of a dipole, and falls as 1/r³ far away', () => {
  expect(potential(dipole, 0, 7)).toBeCloseTo(0, 10)
  const far = (r: number) => Math.hypot(...field(dipole, 0, r))
  expect(far(200) / far(400)).toBeCloseTo(8, 1)
})

it('traces lines downhill from plus to minus', () => {
  const { points, end } = fieldLine(dipole, [-3, 0.25], 1, 60)
  expect(end).toBe(1)
  const v = points.slice(0, -1).map(([x, y]) => potential(dipole, x, y))
  v.slice(1).forEach((value, i) => expect(value).toBeLessThan(v[i]))
})

it('keeps flux constant along a line, using the exact dipole line equation', () => {
  // cos(a) - cos(b) is constant on a field line of two opposite charges
  const flux = ([x, y]: readonly [number, number]) => (x + 3) / Math.hypot(x + 3, y) - (x - 3) / Math.hypot(x - 3, y)
  const { points } = fieldLine(dipole, [-3, 0.25], 1, 60)
  for (const p of points.slice(0, -1)) expect(flux(p)).toBeCloseTo(flux(points[0]), 2)
})

it('draws lines in proportion to charge', () => {
  expect(fieldLines([{ x: 0, y: 0, q: 2 }], 6, 30)).toHaveLength(12)
  expect(fieldLines(dipole, 6, 60).length).toBeLessThanOrEqual(14)
  // +3 and -1: every line of the weaker charge comes from the stronger one
  expect(fieldLines([{ x: -3, y: 0, q: 3 }, { x: 3, y: 0, q: -1 }], 6, 60)).toHaveLength(18)
})

it('contours a circle where the potential of one charge has that value', () => {
  const n = 81
  const values = new Float32Array(n * n)
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) values[j * n + i] = potential([{ x: 0, y: 0, q: 1 }], (i - 40) / 4, (j - 40) / 4)
  const cuts = contour(values, n, n, 898.755 / 5)
  expect(cuts.length).toBeGreaterThan(40)
  for (const [x, y] of cuts) expect(Math.hypot(x - 40, y - 40) / 4).toBeCloseTo(5, 1)
})
