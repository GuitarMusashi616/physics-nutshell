import { expect, it } from 'vitest'
import { fractionBelow, glowColor, peakWavelength, planck, randomPhoton, rayleighJeans, SIGMA } from './model'

it('peaks where Wien says', () => {
  for (const T of [2000, 5772, 12000]) {
    let best = 0
    for (let nm = 50; nm < 3000; nm += 0.1) if (planck(nm, T) > planck(best || 50, T)) best = nm
    expect(best).toBeCloseTo(peakWavelength(T), 0)
  }
  expect(peakWavelength(5772)).toBeCloseTo(502, 0)
})

it('integrates to the Stefan-Boltzmann law', () => {
  let sum = 0
  for (let nm = 50.5; nm < 100000; nm++) sum += planck(nm, 5772) * 1000
  expect((Math.PI * sum) / (SIGMA * 5772 ** 4)).toBeCloseTo(1, 3)
})

it('reduces to Rayleigh-Jeans at long wavelengths only', () => {
  expect(planck(1e7, 5000) / rayleighJeans(1e7, 5000)).toBeCloseTo(1, 3)
  expect(planck(300, 5000) / rayleighJeans(300, 5000)).toBeLessThan(0.01)
})

it('splits the power correctly', () => {
  // 25% of blackbody power lies below the peak wavelength
  expect(fractionBelow(peakWavelength(4000), 4000)).toBeCloseTo(0.25, 2)
  expect(fractionBelow(1e8, 4000)).toBeCloseTo(1, 5)
})

it('draws photons with the right mean energy, 2.701 kT', () => {
  let s = 12345
  const rng = () => ((s = (s * 48271) % 2147483647) / 2147483647)
  let mean = 0
  // E / kT = (hc / k) / (lambda T), with hc / k = 1.4387769e7 nm K
  for (let i = 0; i < 40000; i++) mean += 1.4387769e7 / (randomPhoton(5000, rng) * 5000) / 40000
  expect(mean).toBeCloseTo(2.701, 1)
})

it('goes from orange through white to blue', () => {
  const [r1, , b1] = glowColor(2500)
  const [r2, , b2] = glowColor(15000)
  expect(r1).toBeGreaterThan(b1 * 1.5)
  expect(b2).toBeGreaterThan(r2 * 1.2)
  expect(Math.min(...glowColor(6500))).toBeGreaterThan(235)
})
