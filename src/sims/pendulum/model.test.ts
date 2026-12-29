import { expect, it } from 'vitest'
import { bobGap, doubleEnergy, exactPeriod, G, singleEnergy, smallPeriod, STEP, stepDouble, stepSingle } from './model'

const run = (y: number[], seconds: number, step: (y: number[], l: number) => number[]) => {
  for (let i = 0; i < Math.round(seconds / STEP); i++) y = step(y, 1)
  return y
}

it('swings like simple harmonic motion when the angle is small', () => {
  const [a] = run([0.01, 0], 1.5, stepSingle)
  expect(a).toBeCloseTo(0.01 * Math.cos(Math.sqrt(G) * 1.5), 6)
})

it('takes the exact elliptic-integral period at large angles', () => {
  // Known ratio for a 90 degree release
  expect(exactPeriod(1, Math.PI / 2) / smallPeriod(1)).toBeCloseTo(1.18034, 5)
  const A = 2.5
  let y = [A, 0]
  let t = 0
  while (y[0] > 0) { y = stepSingle(y, 1); t += STEP }
  t -= y[0] / y[1]
  expect(4 * t).toBeCloseTo(exactPeriod(1, A), 4)
})

it('keeps energy to a few parts in a million', () => {
  const one = [2.8, 0]
  expect(singleEnergy(run(one, 30, stepSingle), 1) / singleEnergy(one, 1)).toBeCloseTo(1, 6)
  const two = [2.2, 2.4, 0, 0]
  expect(doubleEnergy(run(two, 30, stepDouble), 1) / doubleEnergy(two, 1)).toBeCloseTo(1, 5)
})

it('has the known normal modes when the double pendulum barely moves', () => {
  for (const sign of [1, -1]) {
    const w = Math.sqrt(G * (2 - sign * Math.SQRT2))
    const [a, b] = run([1e-4, sign * Math.SQRT2 * 1e-4, 0, 0], 1.2, stepDouble)
    expect(a * 1e4).toBeCloseTo(Math.cos(w * 1.2), 3)
    expect(b / a).toBeCloseTo(sign * Math.SQRT2, 3)
  }
})

it('separates twins exponentially from a high start, but not from a low one', () => {
  const grown = (angle: number) => {
    const d = 1e-6
    const start = bobGap([angle, angle, 0, 0], [angle, angle + d, 0, 0], 1)
    return bobGap(run([angle, angle, 0, 0], 12, stepDouble), run([angle, angle + d, 0, 0], 12, stepDouble), 1) / start
  }
  expect(grown(2.3)).toBeGreaterThan(1e4)
  expect(grown(0.15)).toBeLessThan(50)
})
