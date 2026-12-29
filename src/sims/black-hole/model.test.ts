import { expect, it } from 'vitest'
import { B_CRITICAL, einsteinAngle, KM_PER_SUN, shadowAngle, sightline, traceRay } from './model'

it('captures light inside 3 sqrt(3) GM/c^2 and lets it go outside', () => {
  let [lo, hi] = [4, 7]
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2
    if (traceRay(mid).captured) lo = mid
    else hi = mid
  }
  expect(lo).toBeCloseTo(3 * Math.sqrt(3), 6)
  expect(B_CRITICAL).toBeCloseTo(5.196152, 6)
})

it('skims the photon sphere at r = 3 near the critical aim', () => {
  const ray = traceRay(B_CRITICAL + 1e-6)
  expect(ray.closest).toBeCloseTo(3, 2)
  expect(ray.deflection).toBeGreaterThan(2 * Math.PI)
})

it('gives the weak-field bend 4/b + (15 pi / 4) / b^2', () => {
  for (const b of [100, 300]) expect(traceRay(b).deflection * b).toBeCloseTo(4 + (15 * Math.PI) / 4 / b, 2)
})

it("bends light at the Sun's edge by 1.75 arcseconds", () => {
  const b = 695700 / KM_PER_SUN
  expect(traceRay(b, 60, 0.002).deflection * 206265).toBeCloseTo(1.75, 2)
})

it('is symmetric, and swallows a head-on ray', () => {
  expect(traceRay(-8).deflection).toBeCloseTo(traceRay(8).deflection, 12)
  expect(traceRay(0).captured).toBe(true)
})

it('shows a viewer a disc of the right size, with less bend further out', () => {
  const r0 = 30
  const edge = shadowAngle(r0)
  expect(sightline(edge * 0.99, r0)).toBeNaN()
  expect(sightline(edge * 1.01, r0)).toBeGreaterThan(1)
  expect(sightline(0.6, r0)).toBeLessThan(sightline(0.4, r0))
  // From very far away the bend matches the one from infinity
  const far = 1e5
  const b = 20
  expect(sightline(Math.asin((b / far) * Math.sqrt(1 - 2 / far)), far)).toBeCloseTo(traceRay(b).deflection, 3)
})

it('delays light that passes close by', () => {
  const [near, wide] = [traceRay(7), traceRay(30)]
  const arrival = (r: typeof near) => { const i = r.points.length - 1; return r.times[i] - Math.hypot(...r.points[i]) }
  expect(arrival(near)).toBeGreaterThan(arrival(wide))
})

it('puts the Einstein ring at sqrt(4GM/(c^2 r)) for a distant viewer', () => {
  expect(einsteinAngle(1e4) / Math.sqrt(4 / 1e4)).toBeCloseTo(1, 1)
})
