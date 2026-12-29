import { expect, it } from 'vitest'
import { harmonic, intensity, LOSS, pathDifference, ripple, rippleHeight, stringPeak, stringWaves, waveSpeed } from './model'

it('has not arrived before the wave front', () => {
  expect(ripple(10, 0.9, 2, 10)).toBe(0)
  expect(ripple(10, 1, 2, 10)).toBeCloseTo(rippleHeight(10))
})

it('averages the moving ripples to the stated intensity', () => {
  const [r1, r2, lambda, phase, speed] = [7, 9.3, 2, 0.8, 10]
  let sum = 0
  const n = 1000
  for (let i = 0; i < n; i++) {
    const t = 5 + (i / n) * (lambda / speed)
    sum += (ripple(r1, t, lambda, speed) + ripple(r2, t, lambda, speed, phase)) ** 2
  }
  expect((2 * sum) / n).toBeCloseTo(intensity(r1, r2, lambda, phase), 6)
})

it('doubles up at whole wavelengths and cancels at halves', () => {
  expect(pathDifference(10, 14, 2, 0)).toBe(2)
  const both = rippleHeight(100)
  expect(intensity(100, 100, 2, 0)).toBeCloseTo(4 * both ** 2)
  expect(intensity(100, 100, 2, Math.PI)).toBeCloseTo(0)
})

it('gives the harmonics of a string', () => {
  const v = waveSpeed(40, 0.002)
  expect(v).toBeCloseTo(141.42, 2)
  expect(harmonic(1, v, 1, 'fixed')).toBeCloseTo(70.71, 2)
  expect(harmonic(3, v, 1, 'fixed')).toBeCloseTo(3 * 70.71, 1)
  // A free end gives only odd multiples of a quarter-wave fundamental
  expect(harmonic(2, v, 1, 'free') / harmonic(1, v, 1, 'free')).toBeCloseTo(3)
})

const total = (u: number, f: number, end: 'fixed' | 'free') => { const { right, left } = stringWaves(u, f, 100, 1, end); return [right[0] + left[0], right[1] + left[1]] }

it('follows the drive at one end and obeys the far end', () => {
  for (const end of ['fixed', 'free'] as const) {
    expect(total(0, 37, end)[0]).toBeCloseTo(1, 10)
    expect(total(0, 37, end)[1]).toBeCloseTo(0, 10)
  }
  expect(Math.hypot(...total(1, 37, 'fixed'))).toBeCloseTo(0, 10)
  const slope = Math.hypot(...total(1, 37, 'free').map((v, i) => v - total(0.9999, 37, 'free')[i])) / 1e-4
  expect(slope).toBeLessThan(1e-2)
})

it('resonates at the harmonics and has the right number of nodes', () => {
  for (const end of ['fixed', 'free'] as const) for (const n of [1, 2, 3]) {
    const f = harmonic(n, 100, 1, end)
    expect(stringPeak(f, 100, 1, end)).toBeGreaterThan(0.95 / Math.sinh(LOSS))
    expect(stringPeak(f + 25, 100, 1, end)).toBeLessThan(2)
  }
  // Third harmonic of a fixed string is still a third of the way along
  expect(Math.hypot(...total(1 / 3, 150, 'fixed'))).toBeLessThan(1)
})
