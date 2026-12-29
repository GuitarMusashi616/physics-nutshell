import { GALAXIES, galaxyById, topicById } from '../data/curriculum'
import { GALAXY_RADIUS, planetLocal, topicPosition, UNIVERSE_CENTER, type Vec3 } from '../lib/layout'
import type { Route } from '../lib/route'
import { clamp } from './flight'

export const FOV = 45
export const TAN = Math.tan((FOV / 2) * (Math.PI / 180))

export const slotOf = (topic: string): Vec3 => {
  const t = topicById.get(topic)!
  return planetLocal(t.galaxy, galaxyById.get(t.galaxy)!.topics.indexOf(t))
}

/**
 * An open topic's planet moves this far out of its string: towards you, and up or down just far enough
 * for its neighbours to frame the scene instead of cluttering it.
 */
export function stageOf(topic: string): Vec3 {
  const { galaxy } = topicById.get(topic)!
  const { topics } = galaxyById.get(galaxy)!
  const at = slotOf(topic)
  /** How far the nearest other planet appears from the middle, where 1 is the edge of the planet, model and wormholes */
  const clearance = (dy: number) => Math.min(...topics.flatMap((t, i) => {
    if (t.id === topic) return []
    const [x, y, z] = planetLocal(galaxy, i).map((v, k) => v - at[k])
    const near = 2.6 / Math.max(0.3, 2.6 + OUT - z)
    return [Math.hypot((x * near - 0.05) / 1.2, ((y - dy) * near) / 0.92)]
  }))
  const moves = [0.5, -0.5, 0.7, -0.7, 0.9, -0.9, 1.1, -1.1, 1.3, -1.3, 1.5, -1.5, 1.7, -1.7, 1.9, -1.9, 2.1, -2.1]
  const dy = moves.find((m) => clearance(m) > 1) ?? moves.reduce((best, m) => (clearance(m) > clearance(best) ? m : best))
  return [0, dy, OUT]
}
const OUT = 2

export function stagePosition(topic: string): Vec3 {
  const at = topicPosition(topic)
  const out = stageOf(topic)
  return [at[0] + out[0], at[1] + out[1], at[2] + out[2]]
}

/** What the interface covers, in pixels */
const TOPBAR = 48
const PANEL = 436
const NARROW = 760

export interface View {
  target: Vec3
  distance: number
  yaw: number
  pitch: number
  /** A quarter turn on tall screens, so the string of galaxies or planets runs down the screen */
  roll: number
  /** Where the target sits relative to the middle of the screen, in pixels, right and down */
  shift: [number, number]
}

/** The part of the screen the interface leaves free, in pixels from the top left. */
export function freeArea(route: Route, width: number, height: number) {
  const panel = route.level === 'topic'
  return {
    left: 0, top: TOPBAR,
    right: panel && width > NARROW ? width - PANEL : width,
    bottom: panel && width <= NARROW ? height / 2 : height,
  }
}

/** Frames a place so that it fills the free part of the screen, whatever its shape. */
export function viewFor(route: Route, width: number, height: number, home: string): View {
  const free = freeArea(route, width, height)
  const w = free.right - free.left
  const h = free.bottom - free.top
  const shift: [number, number] = [(free.left + free.right - width) / 2, (free.top + free.bottom - height) / 2]
  /** Camera distance at which a box of this many world units just fits */
  const fit = (boxW: number, boxH: number) => height / (2 * TAN * Math.min(w / boxW, h / boxH))
  const tall = w / h < 0.8

  if (route.level === 'topic') {
    const [x, y, z] = stagePosition(route.topic)
    return { target: [x + 0.17, y - 0.05, z], distance: fit(2.5, 1.95), yaw: 0, pitch: 0.1, roll: 0, shift }
  }
  if (route.level === 'galaxy') {
    const [x, y, z] = galaxyById.get(route.galaxy)!.position
    return tall
      ? { target: [x, y, z], distance: fit(3.4, 11.6), yaw: 0, pitch: 0, roll: Math.PI / 2, shift }
      : { target: [x, y - 0.1, z], distance: fit(12.4, 5), yaw: 0, pitch: 0.12, roll: 0, shift }
  }
  if (!tall) return { target: UNIVERSE_CENTER, distance: fit(176, 90), yaw: 0, pitch: 0.05, roll: 0, shift }
  // A phone shows part of the string, starting from where you are. Drag to see the rest.
  // A tablet has room for more of it.
  const distance = Math.min(fit((66 * w) / 390, 1), fit(90, 176))
  const boxW = (2 * TAN * distance * w) / height
  const half = (h * boxW) / w / 2
  const [x, y] = galaxyById.get(home)!.position
  const hold = (v: number, axis: 0 | 1, room: number) => {
    const [lo, hi] = UNIVERSE_BOUNDS[axis]
    return hi - lo < 2 * room ? (lo + hi) / 2 : clamp(v, lo + room, hi - room)
  }
  return { target: [hold(x, 0, half), hold(y, 1, boxW / 2), 0], distance, yaw: 0, pitch: 0, roll: Math.PI / 2, shift }
}

const bounds = (axis: 0 | 1): [number, number] => {
  const v = GALAXIES.map((g) => g.position[axis])
  return [Math.min(...v) - GALAXY_RADIUS * 1.6, Math.max(...v) + GALAXY_RADIUS * 1.6]
}
export const UNIVERSE_BOUNDS = [bounds(0), bounds(1)] as const
