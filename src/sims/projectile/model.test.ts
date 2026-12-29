import { expect, it } from 'vitest'
import { BALLS, bestAngle, dragFactor, fly, sampleAt, WORLDS } from './model'

const g = 9.81

it('matches the textbook range, height and time without air', () => {
  for (const angle of [15, 45, 70]) {
    const a = (angle * Math.PI) / 180
    const f = fly({ speed: 30, angle, g, k: 0 })
    expect(f.range).toBeCloseTo((900 * Math.sin(2 * a)) / g, 6)
    expect(f.time).toBeCloseTo((60 * Math.sin(a)) / g, 6)
    expect(f.peak).toBeCloseTo((900 * Math.sin(a) ** 2) / (2 * g), 2)
    expect(f.impactSpeed).toBeCloseTo(30, 6)
  }
})

it('throws farthest at 45 degrees without air and lower with it', () => {
  expect(bestAngle({ speed: 40, g, k: 0 })).toBeCloseTo(45, 0)
  const k = dragFactor(BALLS.baseball, 0.35, WORLDS.earth.rho)
  const best = bestAngle({ speed: 40, g, k })
  expect(best).toBeLessThan(43)
  expect(best).toBeGreaterThan(35)
})

it('goes six times as far on the Moon', () => {
  const at = (w: number) => fly({ speed: 20, angle: 45, g: w, k: 0 }).range
  expect(at(WORLDS.moon.g) / at(WORLDS.earth.g)).toBeCloseTo(9.81 / 1.62, 6)
})

it('lands at terminal speed when drag is strong', () => {
  const k = 0.5
  const f = fly({ speed: 40, angle: 85, g, k })
  expect(f.impactSpeed).toBeCloseTo(Math.sqrt(g / k), 1)
})

it('loses energy to drag the whole way', () => {
  const { path } = fly({ speed: 40, angle: 50, g, k: 0.006 })
  const energy = path.map(([, , y, vx, vy]) => (vx * vx + vy * vy) / 2 + g * y)
  energy.slice(1).forEach((e, i) => expect(e).toBeLessThan(energy[i]))
})

it('rests where it landed', () => {
  const f = fly({ speed: 20, angle: 45, g, k: 0 })
  expect(sampleAt(f, 1e3)[1]).toBe(f.range)
  expect(sampleAt(f, f.time / 2)[2]).toBeCloseTo(f.peak, 3)
})
