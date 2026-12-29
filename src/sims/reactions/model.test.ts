import { expect, it } from 'vitest'
import { equilibrium, equilibriumK, forwardK, quotient, rates, react, reverseK, type Conditions, type Mix } from './model'

const cond: Conditions = { T: 300, Ea: 40, dH: -30 }

it('runs to the equilibrium the algebra predicts, from either side', () => {
  for (const start of [[1, 1, 0], [0, 0, 1], [2, 0.5, 0.3]] as Mix[]) {
    let mix = start
    for (let i = 0; i < 600; i++) mix = react(mix, cond, 0.1)
    equilibrium(start, cond).forEach((v, i) => expect(mix[i]).toBeCloseTo(v, 6))
    expect(quotient(mix)).toBeCloseTo(equilibriumK(cond), 4)
    const r = rates(mix, cond)
    expect(r.forward).toBeCloseTo(r.reverse, 6)
  }
})

it('matches the analytic solution when only the reverse reaction matters', () => {
  // With almost no A or B, C decays as exp(-kr t) at first
  const c = 1e-6
  const mix = react([0, 0, c], cond, 2)
  expect(mix[2] / c).toBeCloseTo(Math.exp(-reverseK(cond) * 2), 5)
})

it('conserves atoms, even when very fast', () => {
  const hot: Conditions = { T: 500, Ea: 25, dH: -30 }
  let mix: Mix = [2, 1, 0.5]
  for (let i = 0; i < 100; i++) mix = react(mix, hot, 0.05)
  expect(mix[0] + mix[2]).toBeCloseTo(2.5, 10)
  expect(mix[1] + mix[2]).toBeCloseTo(1.5, 10)
  expect(Math.min(...mix)).toBeGreaterThan(0)
})

it('follows Arrhenius', () => {
  const slope = Math.log(forwardK({ ...cond, T: 310 }) / forwardK(cond)) / (1 / 310 - 1 / 300)
  expect(slope).toBeCloseTo(-40 / 0.00831446, 3)
})

it('shifts as Le Chatelier says', () => {
  const now = equilibrium([1, 1, 0], cond)
  expect(equilibrium([now[0] + 1, now[1], now[2]], cond)[2]).toBeGreaterThan(now[2])
  expect(equilibrium(now, { ...cond, T: 350 })[2]).toBeLessThan(now[2])
  expect(equilibrium(now, { ...cond, T: 350, dH: 30 })[2]).toBeGreaterThan(now[2])
  // A catalyst changes the speed, not the destination
  expect(equilibrium(now, { ...cond, Ea: 25 })[2]).toBeCloseTo(now[2], 10)
})
