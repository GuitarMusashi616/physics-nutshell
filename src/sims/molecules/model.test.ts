import { expect, it } from 'vitest'
import { arrange, bondAngles, MOLECULES, pull, relax, repulsion, shapeName, type Element } from './model'

const angles = (bonds: number, lone: number) => bondAngles(arrange(bonds, lone).end)
const near = (got: number[], want: number[], within = 0.5) => {
  expect(got).toHaveLength(want.length)
  got.forEach((a, i) => expect(Math.abs(a - want[i]), `${got}`).toBeLessThan(within))
}

it('finds the ideal shapes from repulsion alone', () => {
  near(angles(2, 0), [180])
  near(angles(3, 0), [120, 120, 120])
  near(angles(4, 0), Array(6).fill(109.471))
  near(angles(5, 0), [90, 90, 90, 90, 90, 90, 120, 120, 120, 180])
  near(angles(6, 0), [...Array(12).fill(90), 180, 180, 180])
})

it('squeezes water to about 104.5 degrees and ammonia to about 107', () => {
  near(angles(2, 2), [104.5], 2.5)
  near(angles(3, 1), [106.7, 106.7, 106.7], 2.5)
})

it('lets lone pairs close the angles beside them, never open them', () => {
  expect(angles(2, 1)[0]).toBeLessThan(119)
  // SF4: four angles near 90 degrees, then the one between the two bonds in the lone pair's plane, really 102
  const seesaw = angles(4, 1)
  expect(seesaw[3]).toBeLessThan(90)
  expect(seesaw[4]).toBeLessThan(115)
  expect(angles(3, 2)[1]).toBeLessThan(90)
  expect(angles(5, 1)[3]).toBeLessThan(89)
})

it('sends lone pairs to the middle of five groups, and opposite each other in six', () => {
  const [a, b, c] = angles(3, 2)
  expect(a).toBeLessThan(90)
  expect(b).toBeLessThan(90)
  expect(c).toBeGreaterThan(170)
  near(angles(2, 3), [180])
  near(angles(4, 2), [90, 90, 90, 90, 180, 180])
})

it('only ever rolls downhill', () => {
  let d = arrange(4, 1).start
  for (let i = 0; i < 300; i++) {
    const next = relax(d, 0.1)
    expect(repulsion(next)).toBeLessThanOrEqual(repulsion(d) * (1 + 1e-9))
    d = next
  }
})

it('agrees with experiment on which molecules are polar', () => {
  for (const m of MOLECULES) {
    const size = Math.hypot(...pull(arrange(m.outer.length, m.lone).end, m.centre, m.outer))
    expect(size > 0.05, m.formula).toBe(m.dipole > 0)
    expect(shapeName(m.outer.length, m.lone)).toBeDefined()
  }
})

it('points the pull in water towards the oxygen side', () => {
  const { end } = arrange(2, 2)
  const outer: Element[] = ['H', 'H']
  const p = pull(end, 'O', outer)
  for (const d of end) expect(Math.sign(d.at[0] * p[0] + d.at[1] * p[1] + d.at[2] * p[2])).toBe(d.lone ? 1 : -1)
})
