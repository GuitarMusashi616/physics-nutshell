import { expect, it } from 'vitest'
import { fluxLinkage, fluxSlope, follow, induce, type Coil } from './model'

const coil: Coil = { turns: 200, radius: 0.03, length: 0.05, resistance: 2 }

it('matches the flux of a dipole through a single thin loop', () => {
  const thin = { ...coil, turns: 1, length: 1e-5 }
  for (const z of [0, 0.02, 0.1]) {
    const exact = (4e-7 * Math.PI * 1.5 * thin.radius ** 2) / (2 * Math.hypot(thin.radius, z) ** 3)
    expect(fluxLinkage(thin, 1.5, z) / exact).toBeCloseTo(1, 5)
  }
})

it('has a slope that is the derivative of the flux', () => {
  const h = 1e-6
  for (const z of [-0.06, 0.01, 0.04]) expect(fluxSlope(coil, 1, z)).toBeCloseTo((fluxLinkage(coil, 1, z + h) - fluxLinkage(coil, 1, z - h)) / (2 * h), 6)
})

it('gives no voltage when still, at the middle, or far away', () => {
  expect(induce(coil, 1, 0.03, 0).emf).toBeCloseTo(0, 12)
  expect(induce(coil, 1, 0, 1).emf).toBeCloseTo(0, 12)
  expect(Math.abs(induce(coil, 1, 2, 1).emf)).toBeLessThan(1e-5)
})

it('always opposes the motion, whichever way it goes', () => {
  for (const z of [-0.05, 0.05]) for (const v of [-0.4, 0.4]) for (const m of [-1, 1]) {
    const { force, current } = induce(coil, m, z, v)
    expect(force * v).toBeLessThan(0)
    // Work done against the push is exactly the heat in the wire
    expect(-force * v).toBeCloseTo(current ** 2 * coil.resistance, 12)
  }
})

it('has the same area under the voltage however fast the magnet moves', () => {
  const area = (speed: number) => {
    const n = 4000
    let sum = 0
    for (let i = 0; i < n; i++) sum += induce(coil, 1, -0.3 + (0.3 * (i + 0.5)) / n, speed).emf * (0.3 / n / speed)
    return sum
  }
  expect(area(0.2)).toBeCloseTo(area(2), 8)
  expect(area(1)).toBeCloseTo(fluxLinkage(coil, 1, -0.3) - fluxLinkage(coil, 1, 0), 7)
})

it('follows a hand without overshoot', () => {
  let [z, v] = [0, 0]
  let most = 0
  for (let i = 0; i < 960; i++) { [z, v] = follow(z, v, 0.1, 1 / 480); most = Math.max(most, z) }
  expect(z).toBeCloseTo(0.1, 6)
  expect(most).toBeLessThan(0.1001)
})
