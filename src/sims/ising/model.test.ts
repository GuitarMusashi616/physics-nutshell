import { expect, it } from 'vitest'
import { createLattice, exactEnergy, exactMagnetisation, measure, sweep, TC } from './model'

const seeded = (s: number) => () => ((s = (s * 48271) % 2147483647) / 2147483647)

function simulate(T: number, field = 0) {
  const rng = seeded(7)
  const l = createLattice(48, 48, 'up')
  for (let i = 0; i < 500; i++) sweep(l, T, field, rng)
  let m = 0
  let e = 0
  for (let i = 0; i < 1500; i++) {
    sweep(l, T, field, rng)
    const now = measure(l, field)
    m += Math.abs(now.m) / 1500
    e += now.e / 1500
  }
  return { m, e }
}

it('has the known critical point', () => {
  expect(TC).toBeCloseTo(2.269185, 6)
  expect(exactEnergy(TC)).toBeCloseTo(-Math.SQRT2, 6)
  expect(exactEnergy(0.3)).toBeCloseTo(-2, 6)
  expect(exactMagnetisation(TC + 0.01)).toBe(0)
  expect(exactMagnetisation(TC - 1e-4)).toBeGreaterThan(0.2)
})

it('agrees with Onsager and Yang below the critical temperature', () => {
  const s = simulate(1.9)
  expect(Math.abs(s.m - exactMagnetisation(1.9))).toBeLessThan(0.01)
  expect(Math.abs(s.e - exactEnergy(1.9))).toBeLessThan(0.01)
})

it('agrees with Onsager above it, where the magnetisation is gone', () => {
  const s = simulate(3)
  expect(s.m).toBeLessThan(0.1)
  expect(Math.abs(s.e - exactEnergy(3))).toBeLessThan(0.01)
})

it('loses its magnetisation in the critical region', () => {
  expect(simulate(2.1).m).toBeGreaterThan(0.8)
  expect(simulate(2.5).m).toBeLessThan(0.4)
})

it('behaves as free spins in a field at high temperature', () => {
  // Mean field to first order in 1/T: m = tanh(h/T) (1 + 4/T)
  expect(simulate(50, 5).m).toBeCloseTo(Math.tanh(0.1) * 1.08, 2)
})
