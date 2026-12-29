import { expect, it } from 'vitest'
import { createGas, idealPressure, KB, maxwellBoltzmann, measuredPressure, speedHistogram, step, temperature, volume } from './model'

const seeded = (s: number) => () => {
  s = (s + 0x6d2b79f5) | 0
  let t = Math.imul(s ^ (s >>> 15), 1 | s)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

it('conserves energy with fixed walls', () => {
  const g = createGas(300, 40, 300, 20, seeded(1))
  for (let i = 0; i < 400; i++) step(g, 0.3)
  expect(temperature(g)).toBeCloseTo(300, 6)
})

it('normalises Maxwell-Boltzmann, with mean speed sqrt(8kT/pi m)', () => {
  let total = 0
  let mean = 0
  for (let v = 0.0005; v < 4; v += 0.001) {
    total += maxwellBoltzmann(v, 40, 300) * 0.001
    mean += v * maxwellBoltzmann(v, 40, 300) * 0.001
  }
  expect(total).toBeCloseTo(1, 5)
  expect(mean).toBeCloseTo(Math.sqrt((8 * KB * 300) / (Math.PI * 40)), 5)
})

it('relaxes from equal speeds to Maxwell-Boltzmann and to the ideal gas pressure', () => {
  const g = createGas(400, 40, 300, 20, seeded(2))
  for (let i = 0; i < 700; i++) step(g, 0.3)
  const bins = 12
  const vMax = 1.2
  const average = new Array<number>(bins).fill(0)
  let pressure = 0
  const samples = 60
  for (let s = 0; s < samples; s++) {
    for (let i = 0; i < 25; i++) step(g, 0.3)
    speedHistogram(g, bins, vMax).forEach((h, b) => { average[b] += h / samples })
    pressure += measuredPressure(g) / samples
  }
  average.forEach((h, b) => expect(Math.abs(h - maxwellBoltzmann(((b + 0.5) * vMax) / bins, 40, 300))).toBeLessThan(0.15))
  expect(pressure / idealPressure(400, 300, volume(g))).toBeCloseTo(1, 1)
})

it('gives textbook pressure: 1 mol in 22.711 L at 273.15 K is 1 bar', () => {
  // The same number density, scaled down to 1000 atoms
  expect(idealPressure(1000, 273.15, (22.711e24 * 1000) / 6.02214e23)).toBeCloseTo(1, 3)
})

it('heats a slowly compressed insulated gas along T V^(2/3) = constant', () => {
  const g = createGas(400, 40, 300, 20, seeded(3))
  while (g.length > 12) step(g, 0.3, -0.02)
  expect(temperature(g) / 300 / (20 / 12) ** (2 / 3)).toBeCloseTo(1, 1)
})
