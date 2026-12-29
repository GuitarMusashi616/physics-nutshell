import { expect, it } from 'vitest'
import { centreVelocity, crash, kinetic, positions, radius, type Setup } from './model'

const base: Setup = { m1: 2, m2: 3, v1: 4, v2: -1, e: 1, offset: 0 }
const energy = (s: Setup, when: 'before' | 'after') => { const c = crash(s)[when]; return kinetic(s.m1, c[0]) + kinetic(s.m2, c[1]) }

it('always conserves momentum in both directions', () => {
  for (const e of [0, 0.4, 1]) for (const offset of [-0.8, 0, 0.5]) {
    const { before, after } = crash({ ...base, e, offset })
    for (const i of [0, 1]) expect(2 * after[0][i] + 3 * after[1][i]).toBeCloseTo(2 * before[0][i] + 3 * before[1][i], 10)
  }
})

it('conserves kinetic energy only when elastic', () => {
  for (const offset of [0, 0.6]) {
    expect(energy({ ...base, offset }, 'after')).toBeCloseTo(energy({ ...base, offset }, 'before'), 10)
    expect(energy({ ...base, offset, e: 0.5 }, 'after')).toBeLessThan(energy({ ...base, offset }, 'before'))
  }
})

it('swaps velocities for equal masses head-on', () => {
  const { after } = crash({ ...base, m2: 2 })
  expect(after[0][0]).toBeCloseTo(-1)
  expect(after[1][0]).toBeCloseTo(4)
})

it('leaves both at the centre-of-mass velocity when perfectly inelastic', () => {
  const s = { ...base, e: 0 }
  for (const v of crash(s).after) expect(v[0]).toBeCloseTo(centreVelocity(s), 10)
  // Energy lost is the reduced-mass energy
  expect(energy(s, 'before') - energy(s, 'after')).toBeCloseTo((0.5 * (2 * 3) * 25) / 5, 10)
})

it('sends equal masses off at right angles after a glancing elastic hit', () => {
  const { after: [a, b] } = crash({ ...base, m2: 2, v2: 0, offset: 0.5 })
  expect(a[0] * b[0] + a[1] * b[1]).toBeCloseTo(0, 10)
})

it('touches exactly at time zero and never overlaps', () => {
  const s = { ...base, offset: 0.4 }
  const gap = (t: number) => { const [a, b] = positions(crash(s), t); return Math.hypot(a[0] - b[0], a[1] - b[1]) - radius(2) - radius(3) }
  expect(gap(0)).toBeCloseTo(0, 10)
  for (const t of [-1, -0.1, 0.1, 1]) expect(gap(t)).toBeGreaterThan(0)
})

it('reports a miss when the second puck outruns the first', () => {
  expect(crash({ ...base, v1: 1, v2: 2 }).hits).toBe(false)
})
