import { expect, it } from 'vitest'
import { createPacket, DX, expectedTransmission, H2M, HBAR, segments, shares, step, transmission, wavenumbers, xAt, type Setup } from './model'

const base: Setup = { scene: 'barrier', energy: 1, sigma: 2, height: 1.3, width: 0.5 }
const run = (setup: Setup, time: number, dt = 0.025) => {
  const p = createPacket(setup, dt)
  for (let i = 0; i < Math.round(time / dt); i++) step(p)
  return p
}
const total = (p: ReturnType<typeof run>) => { const s = shares(p); return s.before + s.inside + s.past }

it('keeps the total probability at 1', () => {
  expect(total(createPacket(base))).toBeCloseTo(1, 9)
  expect(total(run(base, 40))).toBeCloseTo(1, 9)
})

it('matches the textbook tunnelling formula', () => {
  const [E, V, w] = [0.7, 1.5, 0.6]
  const kappa = Math.sqrt((V - E) / H2M)
  const exact = 1 / (1 + (V * V * Math.sinh(kappa * w) ** 2) / (4 * E * (V - E)))
  expect(transmission(E, { parts: [{ width: w, V }], after: 0 })).toBeCloseTo(exact, 12)
  // Over a step up: 4 k1 k2 / (k1 + k2)^2
  const [k1, k2] = [Math.sqrt(2), Math.sqrt(0.5)]
  expect(transmission(2, { parts: [], after: 1.5 })).toBeCloseTo((4 * k1 * k2) / (k1 + k2) ** 2, 12)
  expect(transmission(1, { parts: [], after: 1.5 })).toBe(0)
})

it('lets a wave straight through when half-wavelengths fit in the well', () => {
  const width = 1
  const V = -2
  const E = H2M * (4 * Math.PI) ** 2 + V
  expect(transmission(E, { parts: [{ width, V }], after: 0 })).toBeCloseTo(1, 9)
})

it('transmits as much as theory says', () => {
  for (const setup of [base, { ...base, scene: 'step', height: 0.6 }, { ...base, scene: 'well', height: 2, width: 0.8 }, { ...base, scene: 'double', height: 1.5, width: 0.3 }] as Setup[]) {
    expect(shares(run(setup, 75)).past, setup.scene).toBeCloseTo(expectedTransmission(setup), 1.7)
  }
})

it('moves and spreads freely as theory says', () => {
  const setup: Setup = { ...base, scene: 'free' }
  const p = run(setup, 20)
  const start = shares(createPacket(setup)).mean
  const k0 = Math.sqrt(setup.energy / H2M)
  const { mean } = shares(p)
  expect(mean - start).toBeCloseTo(((2 * H2M * k0) / HBAR) * 20, 2)
  let variance = 0
  p.re.forEach((r, i) => { variance += (r * r + p.im[i] ** 2) * DX * (xAt(i) - mean) ** 2 })
  expect(Math.sqrt(variance)).toBeCloseTo(2 * Math.sqrt(1 + ((H2M * 20) / (HBAR * 4)) ** 2), 3)
})

it('has the right mean wavenumber, and obeys the uncertainty limit', () => {
  const spectrum = wavenumbers(createPacket(base), 20)
  const dk = spectrum[1][0] - spectrum[0][0]
  const mean = spectrum.reduce((s, [k, d]) => s + k * d * dk, 0)
  const spread = Math.sqrt(spectrum.reduce((s, [k, d]) => s + (k - mean) ** 2 * d * dk, 0))
  expect(mean).toBeCloseTo(Math.sqrt(1 / H2M), 6)
  expect(spread * base.sigma).toBeCloseTo(0.5, 6)
})

it('swings back after one classical period in a harmonic well', () => {
  const setup: Setup = { scene: 'harmonic', energy: 1, sigma: Math.sqrt(H2M / 0.06), height: 0.06, width: 0 }
  const period = (2 * Math.PI * HBAR) / 0.06
  const start = shares(createPacket(setup)).mean
  expect(shares(run(setup, period / 2, period / 2000)).mean).toBeCloseTo(-start, 2)
  expect(shares(run(setup, period, period / 2000)).mean).toBeCloseTo(start, 2)
  expect(segments(setup).parts).toEqual([])
})
