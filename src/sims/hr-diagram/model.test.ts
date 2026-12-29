import { expect, it } from 'vitest'
import { between, giantAge, newborn, radius, starAt, track, UNIVERSE_AGE, whiteDwarfRadius } from './model'

it('puts the present Sun where it is', () => {
  const [birth, now, later] = track(1)
  expect(now.age).toBeGreaterThan(4400)
  expect(now.age).toBeLessThan(4700)
  expect(now.L).toBeCloseTo(1, 1)
  expect(Math.abs(now.T - 5772)).toBeLessThan(60)
  expect(radius(now)).toBeCloseTo(1, 1)
  // The young Sun was about 30% fainter
  expect(birth.L).toBeCloseTo(0.7, 1)
  expect(later.L).toBeGreaterThan(1.5)
})

it('follows the mass-luminosity relation, L about M^3.5', () => {
  const slope = Math.log(newborn(10).L / newborn(1).L) / Math.log(10)
  expect(slope).toBeGreaterThan(3.3)
  expect(slope).toBeLessThan(4)
})

it('makes heavy stars burn out fast', () => {
  expect(giantAge(1)).toBeGreaterThan(10000)
  expect(giantAge(1)).toBeLessThan(12500)
  expect(giantAge(15)).toBeGreaterThan(10)
  expect(giantAge(15)).toBeLessThan(16)
})

it('keeps light stars on the main sequence, for the whole age of the universe', () => {
  const life = track(0.3)
  expect(life.at(-1)!.age).toBeCloseTo(UNIVERSE_AGE, 6)
  expect(life.every((p) => p.stage === 'Main sequence')).toBe(true)
})

it('ends in a white dwarf the size of Earth, or a red supergiant hundreds of times the size of the Sun', () => {
  const dwarf = track(1).at(-1)!
  expect(dwarf.stage).toBe('White dwarf')
  expect(radius(dwarf) * 109).toBeGreaterThan(1)
  expect(radius(dwarf) * 109).toBeLessThan(2)
  expect(whiteDwarfRadius(1.439)).toBeLessThan(0.001)
  expect(radius(track(15).at(-1)!)).toBeGreaterThan(500)
})

it('always moves forward in time, for every mass', () => {
  for (let M = 0.1; M <= 25; M *= 1.07) {
    const life = track(M)
    for (let i = 1; i < life.length; i++) expect(life[i].age, `${M}`).toBeGreaterThan(life[i - 1].age)
    expect(starAt(life, 0)).toMatchObject({ age: 0 })
    expect(starAt(life, 1).age).toBeCloseTo(life.at(-1)!.age, 6)
  }
})

it('interpolates in logs', () => {
  const p = { age: 0, T: 1000, L: 1, stage: 'Main sequence' } as const
  expect(between(p, { ...p, age: 10, T: 100000, L: 100 }, 0.5)).toMatchObject({ age: 5, T: expect.closeTo(10000, 6), L: expect.closeTo(10, 9) })
})
