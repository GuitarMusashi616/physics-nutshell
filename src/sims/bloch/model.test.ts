import { expect, it } from 'vitest'
import { angles, AXES, blochVector, chance, fromVector, GATES, measure, norm2, rotate, ZERO, type Qubit, type Vec } from './model'

const run = (gates: string, q: Qubit = ZERO) => [...gates].reduce((s, g) => rotate(s, GATES[g]), q)
const near = (a: Vec, b: Vec) => a.forEach((v, i) => expect(v).toBeCloseTo(b[i], 12))
const some = fromVector([0.3, -0.5, 0.6])

it('keeps the total probability at 1', () => {
  const q = run('HTSXHTYZH', some)
  expect(norm2(q[0]) + norm2(q[1])).toBeCloseTo(1, 12)
  expect(Math.hypot(...blochVector(q))).toBeCloseTo(1, 12)
})

it('sends the poles where each gate should', () => {
  near(blochVector(run('X')), [0, 0, -1])
  near(blochVector(run('H')), [1, 0, 0])
  near(blochVector(run('HS')), [0, 1, 0])
  near(blochVector(run('HZ')), [-1, 0, 0])
  near(blochVector(run('HT')), [Math.SQRT1_2, Math.SQRT1_2, 0])
})

it('obeys the gate identities', () => {
  const same = (a: string, b: string) => near(blochVector(run(a, some)), blochVector(run(b, some)))
  same('HH', '')
  same('HZH', 'X')
  same('HXH', 'Z')
  same('SS', 'Z')
  same('TT', 'S')
  same('XY', 'Z')
})

it('needs two full turns to restore the sign of a spin half', () => {
  const once = rotate(ZERO, { axis: AXES.x, angle: 2 * Math.PI })
  expect(once[0].re).toBeCloseTo(-1, 12)
  expect(rotate(ZERO, { axis: AXES.x, angle: 4 * Math.PI })[0].re).toBeCloseTo(1, 12)
  near(blochVector(once), blochVector(ZERO))
})

it('gives cos^2(theta/2), and repeats a result it has just given', () => {
  const q = rotate(ZERO, { axis: AXES.y, angle: 1.1 })
  expect(chance(q, 'z')).toBeCloseTo(Math.cos(0.55) ** 2, 12)
  expect(chance(run('HTH'), 'z')).toBeCloseTo(Math.cos(Math.PI / 8) ** 2, 12)
  let s = 5
  const rng = () => ((s = (s * 48271) % 2147483647) / 2147483647)
  let plus = 0
  for (let i = 0; i < 20000; i++) {
    const m = measure(q, 'z', rng)
    if (m.plus) plus++
    expect(chance(m.after, 'z')).toBeCloseTo(m.plus ? 1 : 0, 12)
  }
  expect(plus / 20000).toBeCloseTo(Math.cos(0.55) ** 2, 1.7)
})

it('goes from sphere to state and back', () => {
  const v: Vec = [0.48, -0.6, 0.64]
  near(blochVector(fromVector(v)), v)
  expect(angles([0, 1, 0])).toEqual({ theta: expect.closeTo(Math.PI / 2, 12), phi: expect.closeTo(Math.PI / 2, 12) })
})
