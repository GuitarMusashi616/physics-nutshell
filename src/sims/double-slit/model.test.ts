import { expect, it } from 'vitest'
import { envelopeEdge, fringeSpacing, intensity, sampler, wavelengthColor, type Setup } from './model'

const s: Setup = { wavelength: 550, width: 20, separation: 100, distance: 1, slits: 'both' }

it('puts bright fringes where the path difference is a whole wavelength', () => {
  expect(fringeSpacing(s)).toBeCloseTo(5.5, 10)
  const gap = fringeSpacing(s)
  expect(intensity(s, 0)).toBeCloseTo(4)
  for (const n of [0.5, 1.5, 2.5]) expect(intensity(s, n * gap)).toBeCloseTo(0, 10)
  expect(intensity(s, gap)).toBeCloseTo(4 * intensity({ ...s, slits: 'one' }, gap), 10)
})

it('goes dark at the edge of the single-slit pattern, hiding the fifth fringe', () => {
  expect(envelopeEdge(s)).toBeCloseTo(27.5, 10)
  expect(envelopeEdge(s)).toBeCloseTo(5 * fringeSpacing(s), 10)
  expect(intensity(s, 27.5)).toBeCloseTo(0, 10)
})

it('moves light around without making any', () => {
  const total = (slits: Setup['slits']) => { let sum = 0; for (let x = -2000; x < 2000; x += 0.05) sum += intensity({ ...s, slits }, x) * 0.05; return sum }
  expect(total('both') / total('one')).toBeCloseTo(2, 2)
  expect(total('watched') / total('one')).toBeCloseTo(2, 8)
})

it('lands photons with the odds the wave gives', () => {
  const place = sampler(s, 30)
  const n = 20000
  const gap = fringeSpacing(s)
  let bright = 0
  let dark = 0
  let sum = 0
  for (let i = 0; i < n; i++) {
    const x = place((i + 0.5) / n)
    sum += x
    if (Math.abs(x) < gap / 4) bright++
    if (Math.abs(x - gap / 2) < gap / 4) dark++
  }
  expect(sum / n).toBeCloseTo(0, 2)
  // Near a peak the average of cos² is 1/2 + 1/pi, near a trough 1/2 - 1/pi
  expect(bright / dark).toBeCloseTo((0.5 + 1 / Math.PI) / (0.5 - 1 / Math.PI), 0)
})

it('gives sensible colours', () => {
  const [r, g, b] = wavelengthColor(650)
  expect(r).toBeGreaterThan(200)
  expect(g + b).toBeLessThan(30)
  expect(wavelengthColor(530)[1]).toBeGreaterThan(200)
  expect(wavelengthColor(450)[2]).toBeGreaterThan(200)
})
