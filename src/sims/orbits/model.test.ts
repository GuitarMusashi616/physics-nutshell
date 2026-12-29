import { expect, it } from 'vitest'
import { rk4 } from '../../sims-kit/rk4'
import { atAnomaly, circlePeriod, circularSpeed, EARTH, elements, escapeSpeed, hohmann, MU, propagate, trace, type State } from './model'

const r0 = 10000
const launch = (factor: number, tilt = 0): State => {
  const v = circularSpeed(r0) * factor
  return { r: [r0, 0], v: [v * Math.sin(tilt), v * Math.cos(tilt)] }
}

/** Area in km² of the wedge swept between two times. */
function sweptArea(s: State, t0: number, t1: number, n = 200) {
  let area = 0
  let a = propagate(s, t0).r
  for (let i = 1; i <= n; i++) {
    const b = propagate(s, t0 + ((t1 - t0) * i) / n).r
    area += (a[0] * b[1] - a[1] * b[0]) / 2
    a = b
  }
  return Math.abs(area)
}

it('names every conic by its launch speed', () => {
  expect(elements(launch(1)).kind).toBe('Circle')
  expect(elements(launch(1.2)).kind).toBe('Ellipse')
  expect(elements(launch(Math.SQRT2)).kind).toBe('Parabola')
  expect(elements(launch(1.6)).kind).toBe('Hyperbola')
  expect(escapeSpeed(EARTH)).toBeCloseTo(11.19, 2)
})

it('conserves energy and angular momentum along every conic', () => {
  for (const s of [launch(1.2, 0.3), launch(Math.SQRT2), launch(1.7, -0.2)]) {
    const start = elements(s)
    for (const t of [500, 5000, 50000]) {
      const now = elements(propagate(s, t))
      expect(now.energy).toBeCloseTo(start.energy, 6)
      expect(now.h / start.h).toBeCloseTo(1, 8)
    }
  }
})

it('agrees with direct integration of the inverse-square force', () => {
  for (const s of [launch(1.25, 0.4), launch(1.5)]) {
    let y = [...s.r, ...s.v]
    for (let i = 0; i < 6000; i++) y = rk4(y, 1, ([a, b, c, d]) => { const k = -MU / Math.hypot(a, b) ** 3; return [c, d, k * a, k * b] })
    const p = propagate(s, 6000)
    expect(p.r[0]).toBeCloseTo(y[0], 3)
    expect(p.r[1]).toBeCloseTo(y[1], 3)
  }
})

it('returns to the start after one period, as Kepler said', () => {
  const s = launch(1.2)
  const back = propagate(s, elements(s).period)
  expect(back.r[0]).toBeCloseTo(s.r[0], 3)
  expect(back.r[1]).toBeCloseTo(s.r[1], 3)
  expect(circlePeriod(42164) / 3600).toBeCloseTo(23.93, 2)
})

it('sweeps equal areas in equal times', () => {
  const s = launch(1.3)
  const T = elements(s).period
  const near = sweptArea(s, 0, T / 12)
  const far = sweptArea(s, (5.5 * T) / 12, (6.5 * T) / 12)
  expect(near / far).toBeCloseTo(1, 4)
  expect(near / ((Math.abs(elements(s).h) * T) / 24)).toBeCloseTo(1, 4)
})

it('sees a dropped satellite hit the ground, and a fast one leave', () => {
  expect(trace(launch(0), 1e5).crashes).toBe(true)
  expect(trace(launch(1), 1e5).crashes).toBe(false)
  const out = trace(launch(1.6), 1e5)
  expect(Math.hypot(...out.points.at(-1)!)).toBeGreaterThan(1e5)
})

it('matches the known low-orbit to geostationary transfer', () => {
  const t = hohmann(6678, 42164)
  expect(t.dv1).toBeCloseTo(2.43, 2)
  expect(t.dv2).toBeCloseTo(1.47, 2)
  expect(t.time / 3600).toBeCloseTo(5.27, 1)
  // The first burn really does carry it from one circle to the other
  const end = atAnomaly({ r: [6678, 0], v: [0, circularSpeed(6678) + t.dv1] }, Math.PI * Math.sqrt((6678 + 42164) / 2))
  expect(Math.hypot(...end.r)).toBeCloseTo(42164, 3)
})
