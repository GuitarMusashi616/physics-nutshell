import { describe, expect, it } from 'vitest'
import { GALAXIES, TOPICS } from '../data/curriculum'
import type { Route } from '../lib/route'
import { flightPath, flightTime } from './flight'
import { freeArea, stagePosition, TAN, viewFor } from './views'

describe('flightPath', () => {
  it.each([[0, 100, 10], [60, 130, 9], [25, 9, 9], [1, 3, 3], [150, 3, 3]])('joins its ends: gap %d, %d to %d', (gap, d0, d1) => {
    const path = flightPath(gap, d0, d1)
    expect(path.at(0).distance).toBeCloseTo(d0)
    expect(path.at(0).along).toBeCloseTo(0)
    expect(path.at(1).distance).toBeCloseTo(d1)
    expect(path.at(1).along).toBeCloseTo(1)
    expect(flightTime(path)).toBeGreaterThan(0.8)
    expect(flightTime(path)).toBeLessThan(2.2)
  })

  it('backs out on long hops but not on short ones', () => {
    expect(flightPath(100, 9, 9).at(0.5).distance).toBeGreaterThan(50)
    expect(flightPath(0.9, 3, 3).at(0.5).distance).toBeLessThan(3.3)
  })

  it('keeps the destination in sight while zooming in on it', () => {
    const path = flightPath(60, 130, 9)
    for (let t = 0; t <= 1; t += 0.05) {
      const { along, distance } = path.at(t)
      expect(((1 - along) * 60) / distance).toBeLessThan(0.55)
    }
  })
})

describe('viewFor', () => {
  const sizes = [[1440, 900], [1920, 1080], [1024, 768], [761, 700], [390, 844], [844, 390]]
  /** Screen position of a point, for a view without yaw */
  function project(p: readonly number[], route: Route, w: number, h: number) {
    const v = viewFor(route, w, h, GALAXIES[0].id)
    const [dx, dy, dz] = p.map((c, i) => c - v.target[i])
    const up = dy * Math.cos(v.pitch) - dz * Math.sin(v.pitch)
    const near = dy * Math.sin(v.pitch) + dz * Math.cos(v.pitch)
    const scale = h / (2 * TAN * (v.distance - near))
    const [c, s] = [Math.cos(v.roll), Math.sin(v.roll)]
    return [w / 2 + v.shift[0] + (dx * c + up * s) * scale, h / 2 + v.shift[1] - (up * c - dx * s) * scale]
  }

  it.each(sizes)('keeps an open planet inside the free area at %dx%d', (w, h) => {
    for (const t of TOPICS) {
      const route: Route = { level: 'topic', galaxy: t.galaxy, topic: t.id }
      const free = freeArea(route, w, h)
      const [x, y] = project(stagePosition(t.id), route, w, h)
      expect(x).toBeGreaterThan(free.left)
      expect(x).toBeLessThan(free.right)
      expect(y).toBeGreaterThan(free.top)
      expect(y).toBeLessThan(free.bottom)
    }
  })

  it.each(sizes)('fits every galaxy string on the screen at %dx%d', (w, h) => {
    for (const g of GALAXIES) {
      for (const end of [-4.7, 4.7]) {
        const [x, y] = project([g.position[0] + end, g.position[1], g.position[2]], { level: 'galaxy', galaxy: g.id }, w, h)
        expect(x).toBeGreaterThan(0)
        expect(x).toBeLessThan(w)
        expect(y).toBeGreaterThan(0)
        expect(y).toBeLessThan(h)
      }
    }
  })
})
