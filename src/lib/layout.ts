import { GALAXIES, galaxyById, topicById } from '../data/curriculum'

export type Vec3 = [number, number, number]

/** World units. Galaxies are tens of units apart; planets are fractions of one. */
export const GALAXY_RADIUS = 5
export const PLANET_RADIUS = 0.26

const phase = (id: string) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 997, 7) / 997

/** Planet position relative to its galaxy's centre: a winding string, first topic at the left. */
export function planetLocal(galaxyId: string, index: number): Vec3 {
  const n = galaxyById.get(galaxyId)!.topics.length
  const t = n > 1 ? index / (n - 1) : 0.5
  const p = phase(galaxyId) * Math.PI * 2
  return [(t - 0.5) * 9.4, Math.sin(t * Math.PI * 3.2 + p) * 1.15, Math.cos(t * Math.PI * 2.3 + p) * 0.9]
}

export function topicPosition(id: string): Vec3 {
  const t = topicById.get(id)!
  const g = galaxyById.get(t.galaxy)!
  const l = planetLocal(g.id, g.topics.indexOf(t))
  return [g.position[0] + l[0], g.position[1] + l[1], g.position[2] + l[2]]
}

/** Where a topic's 3D model floats, relative to its planet. */
export const ART_OFFSET: Vec3 = [0.72, 0.3, 0.1]
export const ART_SCALE = 0.3

export const UNIVERSE_CENTER: Vec3 = (() => {
  const xs = GALAXIES.map((g) => g.position[0])
  const ys = GALAXIES.map((g) => g.position[1])
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, 0]
})()
