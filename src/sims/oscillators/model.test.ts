import { expect, it } from 'vitest'
import { displacements, normalModes, phaseLag, response, stepDriven, toModes } from './model'

it('finds the two textbook modes of two coupled masses', () => {
  const [slow, fast] = normalModes(2, 0.5, 20, 3)
  expect(slow.omega).toBeCloseTo(Math.sqrt(20 / 0.5), 8)
  expect(fast.omega).toBeCloseTo(Math.sqrt((20 + 6) / 0.5), 8)
  expect(slow.shape[1]).toBeCloseTo(slow.shape[0], 8)
  expect(fast.shape[1]).toBeCloseTo(-fast.shape[0], 8)
})

it('matches the analytic modes of a uniform chain', () => {
  const n = 5
  normalModes(n, 1, 10, 10).forEach((m, j) => {
    expect(m.omega).toBeCloseTo(2 * Math.sqrt(10) * Math.sin(((j + 1) * Math.PI) / (2 * (n + 1))), 8)
    m.shape.forEach((s, i) => expect(s).toBeCloseTo(Math.sqrt(2 / (n + 1)) * Math.sin(((j + 1) * (i + 1) * Math.PI) / (n + 1)), 6))
  })
})

it('splits any starting shape into modes and puts it back together', () => {
  const modes = normalModes(4, 1, 30, 4)
  const x = [0.1, -0.03, 0, 0.07]
  displacements(modes, toModes(modes, x), 0).forEach((v, i) => expect(v).toBeCloseTo(x[i], 10))
})

it('hands all the motion to the other mass after half a beat', () => {
  const modes = normalModes(2, 1, 40, 0.4)
  const t = Math.PI / (modes[1].omega - modes[0].omega)
  // The fast wiggle need not be at a peak then, so look over one cycle
  const peak = [0, 1].map((i) => Math.max(...Array.from({ length: 200 }, (_, n) => Math.abs(displacements(modes, toModes(modes, [1, 0]), t + (n - 100) / 200)[i]))))
  expect(peak[0]).toBeLessThan(0.05)
  expect(peak[1]).toBeGreaterThan(0.98)
})

it('settles to the analytic driven amplitude and phase', () => {
  const [w0, g, w] = [6, 0.9, 5.2]
  let y = [0, 0, 0]
  const h = 1 / 500
  for (let i = 0; i < 20000; i++) y = stepDriven(y, h, w, w0, g)
  expect(y[0]).toBeCloseTo(response(w, w0, g) * Math.cos(y[2] - phaseLag(w, w0, g)), 5)
})

it('has the right limits: follows when slow, lags 90 degrees and gains Q at resonance, ignores when fast', () => {
  expect(response(0.001, 6, 0.5)).toBeCloseTo(1, 5)
  expect(response(6, 6, 0.5)).toBeCloseTo(12, 8)
  expect(phaseLag(6, 6, 0.5)).toBeCloseTo(Math.PI / 2, 10)
  expect(response(600, 6, 0.5)).toBeLessThan(1e-3)
  expect(phaseLag(600, 6, 0.5)).toBeGreaterThan(3.1)
})
