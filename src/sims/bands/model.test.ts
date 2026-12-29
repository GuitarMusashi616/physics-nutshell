import { expect, it } from 'vitest'
import { bands, blochCos, fill, ringPhases, spacing, WELL } from './model'

const H2M = 0.0380998212

/** Level energies of one well on its own */
function atomLevels(depth: number): number[] {
  // sqrt(depth - E) = sqrt(E) tan(q w / 2) for even states, and -sqrt(E) cot(q w / 2) for odd ones
  const f = (E: number) => Math.sqrt(E / H2M) * WELL - 2 * Math.acos(Math.sqrt(E / depth))
  const out: number[] = []
  for (let n = 0; ; n++) {
    const g = (E: number) => f(E) - n * Math.PI
    if (g(depth) < 0) return out
    let [lo, hi] = [1e-9, depth]
    for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (g(mid) < 0) lo = mid; else hi = mid }
    out.push(lo)
  }
}

it('becomes a free electron when the walls vanish', () => {
  const c = { depth: 1e-9, gap: 0.2 }
  for (const E of [0.5, 3, 12]) expect(blochCos(E, c)).toBeCloseTo(Math.cos(Math.sqrt(E / H2M) * spacing(c)), 6)
  const [first, second] = bands(c, 2)
  expect(first.at(1)).toBeCloseTo(H2M * (1 / spacing(c)) ** 2, 5)
  expect(second.bottom - first.top).toBeLessThan(0.01)
})

it('becomes separate atoms when they are far apart', () => {
  const levels = atomLevels(12)
  const b = bands({ depth: 12, gap: 2 }, levels.length)
  levels.forEach((E, i) => {
    expect((b[i].bottom + b[i].top) / 2).toBeCloseTo(E, 2)
  })
  expect(b[0].top - b[0].bottom).toBeLessThan(1e-6)
})

it('has the known levels of a finite well', () => {
  // A very deep well tends to the infinite one: n^2 pi^2 hbar^2 / 2m w^2
  const [a, b] = atomLevels(1e7)
  expect(a / (H2M * (Math.PI / WELL) ** 2)).toBeCloseTo(1, 2)
  expect(b / a).toBeCloseTo(4, 5)
})

it('widens the bands as atoms approach, and keeps them apart', () => {
  let last = 0
  for (const gap of [0.6, 0.4, 0.2, 0.1, 0.05]) {
    const b = bands({ depth: 12, gap }, 3)
    const width = b[0].top - b[0].bottom
    expect(width).toBeGreaterThan(last)
    last = width
    expect(b[1].bottom).toBeGreaterThan(b[0].top)
    expect(b[2].bottom).toBeGreaterThan(b[1].top)
  }
})

it('solves the dispersion relation it claims to', () => {
  const c = { depth: 12, gap: 0.12 }
  for (const b of bands(c, 3)) for (const ka of [0.3, 1.2, 2, 3]) expect(blochCos(b.at(ka), c)).toBeCloseTo(Math.cos(ka), 6)
})

it('makes a metal of a half-filled band and an insulator of a full one', () => {
  const b = bands({ depth: 12, gap: 0.15 }, 3)
  expect(fill(b, 1).kind).toBe('metal')
  expect(fill(b, 2).kind).toBe('insulator')
  expect(fill(b, 2).gap).toBeCloseTo(b[1].bottom - b[0].top, 12)
  expect(fill(b, 3).kind).toBe('metal')
})

it('gives a ring of N atoms exactly N states per band', () => {
  for (const N of [2, 7, 12]) {
    const phases = ringPhases(N)
    expect(phases).toHaveLength(N)
    for (const p of phases) expect(Math.abs(Math.cos(p * N) - 1)).toBeLessThan(1e-9)
    expect(Math.max(...phases)).toBeLessThanOrEqual(Math.PI + 1e-9)
  }
})
