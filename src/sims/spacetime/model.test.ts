import { expect, it } from 'vitest'
import { alongPath, boost, gamma, interval, properTime, relation, twinPath } from './model'

const O = { t: 0, x: 0 }

it('keeps the interval the same for everyone', () => {
  const [a, b] = [{ t: 1.2, x: -0.7 }, { t: -2.5, x: 3.1 }]
  for (const beta of [-0.95, -0.3, 0, 0.6, 0.99]) expect(interval(boost(a, beta), boost(b, beta))).toBeCloseTo(interval(a, b), 9)
})

it('composes boosts by the velocity addition formula', () => {
  const e = { t: 2, x: 0.4 }
  const both = boost(boost(e, 0.6), 0.5)
  const once = boost(e, (0.6 + 0.5) / (1 + 0.6 * 0.5))
  expect(both.t).toBeCloseTo(once.t, 12)
  expect(both.x).toBeCloseTo(once.x, 12)
})

it('dilates time and contracts length by gamma', () => {
  expect(gamma(0.6)).toBeCloseTo(1.25, 12)
  // A clock at rest at x = 0 ticking at t = 1 is seen at gamma
  expect(boost({ t: 1, x: 0 }, 0.6).t).toBeCloseTo(1.25, 12)
  // The far end of a 1 light-year rod, at the moment t' = 0
  expect(boost({ t: 0.6, x: 1 }, 0.6)).toEqual({ t: expect.closeTo(0, 12), x: expect.closeTo(0.8, 12) })
})

it('can reverse the order of spacelike events only', () => {
  const far = { t: 1, x: 2 }
  const near = { t: 2, x: 1 }
  expect(relation(O, far)).toBe('spacelike')
  expect(relation(O, near)).toBe('timelike')
  expect(relation(O, { t: 1, x: -1 })).toBe('lightlike')
  expect(boost(far, 0.8).t).toBeLessThan(0)
  for (let b = -0.99; b < 1; b += 0.01) expect(boost(near, b).t).toBeGreaterThan(0)
})

it('gives the travelling twin 8 years for 10 at 0.6 c', () => {
  const path = twinPath(0.6, 10)
  expect(properTime(path)).toBeCloseTo(8, 12)
  expect(alongPath(path, 4)).toEqual({ t: 5, x: 3 })
  expect(properTime(path.map((e) => boost(e, 0.7)))).toBeCloseTo(8, 12)
})
