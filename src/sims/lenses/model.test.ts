import { expect, it } from 'vitest'
import { image, principalHeights, ray } from './model'

it('knows the textbook cases', () => {
  expect(image(20, 10)).toEqual({ distance: 20, magnification: -1 })
  expect(image(30, 10).distance).toBeCloseTo(15)
  expect(image(30, 10).magnification).toBeCloseTo(-0.5)
  // Magnifying glass: upright, larger, on the same side
  expect(image(5, 10).distance).toBeCloseTo(-10)
  expect(image(5, 10).magnification).toBeCloseTo(2)
  expect(image(1e9, 10).distance).toBeCloseTo(10, 6)
  expect(image(10, 10).distance).toBe(Infinity)
})

it('always makes a small upright virtual image with a diverging lens', () => {
  for (const d of [1, 10, 100]) {
    const i = image(d, -10)
    expect(i.distance).toBeLessThan(0)
    expect(i.magnification).toBeGreaterThan(0)
    expect(i.magnification).toBeLessThan(1)
  }
})

it('sends every ray from one point through one image point', () => {
  for (const [d, f] of [[30, 10], [6, 10], [18, -12]]) {
    const { distance, magnification } = image(d, f)
    for (const h of [-5, 0, 2, 7]) expect(h + ray(d, 4, h, f).after * distance).toBeCloseTo(4 * magnification, 9)
  }
})

it('draws the three textbook rays correctly', () => {
  for (const [d, f] of [[30, 10], [6, 10], [18, -12]]) {
    const at = principalHeights(d, 4, f)
    expect(ray(d, 4, at.parallel, f).before).toBeCloseTo(0)
    // Leaves aimed at, or as if from, a focal point
    expect(at.parallel + ray(d, 4, at.parallel, f).after * f).toBeCloseTo(0)
    expect(ray(d, 4, 0, f).after).toBeCloseTo(ray(d, 4, 0, f).before)
    expect(ray(d, 4, at.focal!, f).after).toBeCloseTo(0)
  }
  expect(principalHeights(10, 4, 10).focal).toBeNull()
})
