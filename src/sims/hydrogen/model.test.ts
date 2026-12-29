import { expect, it } from 'vitest'
import { around, energy, meanRadius, polar, radial, radialDensity, reach, sampleCloud } from './model'

const integrate = (a: number, b: number, n: number, f: (x: number) => number) => {
  let sum = 0
  for (let i = 0; i < n; i++) sum += f(a + ((i + 0.5) * (b - a)) / n)
  return (sum * (b - a)) / n
}

it('normalises every orbital, with the known mean radius', () => {
  for (let n = 1; n <= 6; n++) for (let l = 0; l < n; l++) {
    expect(integrate(0, 250, 20000, (r) => radialDensity(n, l, r)), `${n} ${l}`).toBeCloseTo(1, 6)
    expect(integrate(0, 250, 20000, (r) => r * radialDensity(n, l, r))).toBeCloseTo(meanRadius(n, l), 4)
    expect(integrate(reach(n), 400, 4000, (r) => radialDensity(n, l, r))).toBeLessThan(0.004)
    for (let m = -l; m <= l; m++) expect(2 * Math.PI * integrate(-1, 1, 4000, (x) => polar(l, m, x) ** 2)).toBeCloseTo(1, 4)
  }
})

it('keeps different orbitals orthogonal', () => {
  expect(integrate(0, 250, 20000, (r) => r * r * radial(3, 1, r) * radial(2, 1, r))).toBeCloseTo(0, 6)
  expect(integrate(0, 250, 20000, (r) => r * r * radial(5, 0, r) * radial(1, 0, r))).toBeCloseTo(0, 6)
  expect(integrate(-1, 1, 4000, (x) => polar(3, 1, x) * polar(1, 1, x))).toBeCloseTo(0, 5)
})

it('matches the textbook 1s and 2p functions', () => {
  expect(radial(1, 0, 0.7)).toBeCloseTo(2 * Math.exp(-0.7), 12)
  expect(radial(2, 1, 1.3)).toBeCloseTo((1.3 * Math.exp(-0.65)) / Math.sqrt(24), 12)
  expect(polar(1, 0, 0.4)).toBeCloseTo(Math.sqrt(3 / (4 * Math.PI)) * 0.4, 12)
  expect(polar(1, 1, 0.6)).toBeCloseTo(-Math.sqrt(3 / (8 * Math.PI)) * 0.8, 12)
})

it('has n - l - 1 shells where the electron is never found', () => {
  for (const [n, l] of [[1, 0], [3, 0], [4, 1], [6, 2]]) {
    let crossings = 0
    for (let r = 0.01; r < reach(n); r += 0.01) if (radial(n, l, r) * radial(n, l, r + 0.01) < 0) crossings++
    expect(crossings).toBe(n - l - 1)
  }
})

it("gives the Lyman-alpha line at 121.5 nm", () => {
  expect(1239.842 / (energy(2) - energy(1))).toBeCloseTo(121.5, 1)
})

it('samples clouds with the right size and shape', () => {
  let s = 99
  const rng = () => ((s = (s * 48271) % 2147483647) / 2147483647)
  const { positions } = sampleCloud(3, 1, 0, 'waves', 20000, rng)
  let r = 0
  let cos2 = 0
  for (let i = 0; i < positions.length; i += 3) {
    const d = Math.hypot(positions[i], positions[i + 1], positions[i + 2])
    r += d / 20000
    cos2 += (positions[i + 2] / d) ** 2 / 20000
  }
  expect(r).toBeCloseTo(meanRadius(3, 1), 0)
  expect(cos2).toBeCloseTo(3 / 5, 1)
})

it('keeps the real mixtures normalised round the axis', () => {
  for (const m of [-2, 1, 3]) expect(integrate(0, 2 * Math.PI, 3000, (p) => around(m, 'lobes', p).weight) / (2 * Math.PI)).toBeCloseTo(1, 9)
})
