import { expect, it } from 'vitest'
import { at, curvature, history, hubbleTime, type Universe } from './model'

const H0 = 70
const T = hubbleTime(H0)
const make = (matter: number, radiation: number, dark: number): Universe => ({ matter, radiation, dark, H0 })
const age = (u: Universe) => -history(u).bang! / T

it('gives the textbook ages', () => {
  expect(age(make(1, 0, 0))).toBeCloseTo(2 / 3, 3)
  expect(age(make(0, 1, 0))).toBeCloseTo(1 / 2, 3)
  expect(age(make(0, 0, 0))).toBeCloseTo(1, 3)
  expect(age(make(0.3, 0, 0.7))).toBeCloseTo((2 / (3 * Math.sqrt(0.7))) * Math.asinh(Math.sqrt(0.7 / 0.3)), 3)
})

it('makes our universe 13.8 billion years old', () => {
  expect(-history({ matter: 0.315, radiation: 9.2e-5, dark: 0.685, H0: 67.4 }).bang!).toBeCloseTo(13.8, 1)
})

it('grows as t^(2/3) with matter alone', () => {
  const h = history(make(1, 0, 0))
  const now = -h.bang!
  for (const t of [0.1, 0.5, 2]) expect(at(h, (t - 1) * now).a).toBeCloseTo(t ** (2 / 3), 3)
})

it('grows exponentially, without a beginning, with dark energy alone', () => {
  const h = history(make(0, 0, 1))
  expect(h.bang).toBeNull()
  expect(at(h, T).a).toBeCloseTo(Math.E, 3)
  expect(at(h, T).H).toBeCloseTo(1, 4)
})

it('keeps to the Friedmann equation', () => {
  const u = make(0.4, 0.01, 0.3)
  const h = history(u)
  for (let i = 0; i < h.a.length; i += 50) {
    const a = h.a[i]
    const expected = u.radiation / a ** 4 + u.matter / a ** 3 + curvature(u) / a ** 2 + u.dark
    expect(h.H[i] ** 2 / expected).toBeCloseTo(1, 4)
  }
})

it('collapses again when overfull', () => {
  // Closed matter universe: biggest at a = 3/2, whole life pi x 3 / 2^1.5 Hubble times
  const h = history(make(3, 0, 0))
  expect(Math.max(...h.a)).toBeCloseTo(1.5, 3)
  expect((h.crunch! - h.bang!) / T).toBeCloseTo((3 * Math.PI) / 2 ** 1.5, 2)
})

it('gets light travel right: 2c/H0 (1 - sqrt a) with matter alone', () => {
  const h = history(make(1, 0, 0))
  const t = h.bang! * (1 - 0.25 ** 1.5)
  expect(at(h, t).a).toBeCloseTo(0.25, 3)
  expect(at(h, t).reach / T).toBeCloseTo(2 * (1 - 0.5), 3)
})
