import { expect, it } from 'vitest'
import { criticalResistance, naturalFrequency, quality, steady, stepCircuit, storedEnergy, type Circuit } from './model'

const c: Circuit = { R: 20, L: 0.05, C: 10e-6 }
const h = 2e-6

it('resonates where the two reactances cancel', () => {
  const f0 = naturalFrequency(c)
  expect(f0).toBeCloseTo(225.08, 2)
  const s = steady(c, f0)
  expect(s.xl).toBeCloseTo(s.xc, 8)
  expect(s.z).toBeCloseTo(c.R, 8)
  expect(s.lag).toBeCloseTo(0, 8)
  expect(s.xl / c.R).toBeCloseTo(quality(c), 8)
})

it('leads below resonance and lags above it', () => {
  expect(steady(c, 50).lag).toBeLessThan(-1.4)
  expect(steady(c, 2000).lag).toBeGreaterThan(1.5)
})

it('has a half-power bandwidth of R / 2 pi L', () => {
  const half = [-1, 1].map((s) => s * c.R / (4 * Math.PI * c.L) + Math.hypot(c.R / (4 * Math.PI * c.L), naturalFrequency(c)))
  for (const f of half) expect(steady(c, f).z).toBeCloseTo(c.R * Math.SQRT2, 8)
  expect(half[1] - half[0]).toBeCloseTo(c.R / (2 * Math.PI * c.L), 8)
})

it('settles from rest to the phasor answer', () => {
  let y = [0, 0, 0]
  for (let i = 0; i < 40000; i++) y = stepCircuit(y, h, c, 300, 10)
  const s = steady(c, 300)
  expect(y[1]).toBeCloseTo((10 / s.z) * Math.cos(y[2] - s.lag), 6)
})

it('rings down as the exact damped cosine', () => {
  let y = [1e-4, 0, 0]
  const n = 5000
  for (let i = 0; i < n; i++) y = stepCircuit(y, h, c, 1, 0)
  const t = n * h
  const a = c.R / (2 * c.L)
  const w = Math.sqrt(1 / (c.L * c.C) - a * a)
  expect(y[0] / 1e-4).toBeCloseTo(Math.exp(-a * t) * (Math.cos(w * t) + (a / w) * Math.sin(w * t)), 7)
})

it('conserves energy without resistance and never overshoots at critical', () => {
  const free = { ...c, R: 0 }
  let y = [1e-4, 0, 0]
  for (let i = 0; i < 50000; i++) y = stepCircuit(y, h, free, 1, 0)
  const e = storedEnergy(free, y[0], y[1])
  expect((e.capacitor + e.coil) / storedEnergy(free, 1e-4, 0).capacitor).toBeCloseTo(1, 7)
  let lowest = 1
  let z = [1e-4, 0, 0]
  for (let i = 0; i < 20000; i++) { z = stepCircuit(z, h, { ...c, R: criticalResistance(c) }, 1, 0); lowest = Math.min(lowest, z[0]) }
  expect(lowest).toBeGreaterThan(-1e-12)
})
