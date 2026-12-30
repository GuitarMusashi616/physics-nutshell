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

export interface View {
  target: Vec3
  distance: number
  yaw: number
  pitch: number
  /** A quarter turn on tall screens, so the string of galaxies or planets runs down the screen */
  roll: number
  /** Where the target sits relative to the middle of the screen, in pixels, right and down */
  shift: [number, number]
  /** How far the target can be dragged: lowest and highest x, then y */
  bounds: [[number, number], [number, number]]
}

export interface Home { galaxy: string; topic: string | null }

const NARROW = 760
/** Below this width for its height, a screen shows strings running down it */
const TALL = 0.8

/** The part of the screen the interface leaves free, in pixels. Follows the panels in styles.css. */
export function freeArea(route: Route, width: number, height: number) {
  const narrow = width <= NARROW
  const area = { left: 0, top: narrow ? 68 : 72, right: width, bottom: height, /** Top left of a panel in the bottom right corner */ corner: [width, height] }
  if (narrow && height > 500) area.top = 120
  if (height <= 500) {
    area.left = 62
    if (width >= 560 && width <= 1000) {
      area.right -= Math.min(360, Math.max(300, width * 0.46)) + 16
      return area
    }
  }
  if (route.level === 'topic') {
    if (narrow) area.bottom = height / 2
    else area.right = width - 436
  } else if (route.level === 'galaxy') {
    area.bottom = narrow ? height * 0.6 - 8 : height - Math.max(170, height * 0.26) - 16
  } else if (narrow) {
    area.bottom = height - Math.min(236, height * 0.4 + 8)
  } else {
    area.corner = [width - 324, height - 226]
    if (width / height < TALL) area.bottom = area.corner[1]
  }
  return area
}

const middle = (lo: number, hi: number) => (lo + hi) / 2

/** Frames a place so that it fills the free part of the screen, whatever its shape. */
export function viewFor(route: Route, width: number, height: number, home: Home): View {
  const free = freeArea(route, width, height)
  const w = free.right - free.left
  const h = Math.max(1, free.bottom - free.top)
  const shift: View['shift'] = [middle(free.left, free.right) - width / 2, middle(free.top, free.bottom) - height / 2]
  /** Camera distance at which a box of this many world units just fits */
  const fit = (boxW: number, boxH: number) => height / (2 * TAN * Math.min(w / boxW, h / boxH))
  /** Keeps a view that shows `room` either side of its middle from looking past the ends */
  const hold = (v: number, [lo, hi]: [number, number], room: number) => (hi - lo < 2 * room ? middle(lo, hi) : clamp(v, lo + room, hi - room))
  const tall = width / height < TALL

  if (route.level === 'topic') {
    const [x, y, z] = stagePosition(route.topic)
    const target: Vec3 = [x + 0.17, y - 0.05, z]
    return { target, distance: fit(2.5, 1.95), yaw: 0, pitch: 0.1, roll: 0, shift, bounds: around(target, 0.5, 0.5) }
  }
  if (route.level === 'galaxy') {
    const { position, topics } = galaxyById.get(route.galaxy)!
    const [x, y, z] = position
    const bounds = around(position, 5.8, 1.5)
    if (!tall) return { target: [x, y - 0.1, z], distance: fit(12.4, 4.7), yaw: 0, pitch: 0.12, roll: 0, shift, bounds }
    // Leave room for a name beside each planet. If that is too long for the screen, drag along the string.
    const length = Math.min(11.6, (h / 46) * (9.4 / (topics.length - 1)))
    const at = home.topic && home.galaxy === route.galaxy ? topicPosition(home.topic)[0] : x - 5
    return { target: [hold(at, bounds[0], length / 2), y, z], distance: fit(3.4, length), yaw: 0, pitch: 0, roll: Math.PI / 2, shift, bounds }
  }
  if (!tall) {
    // Fill the screen. If the corner panel then hides a galaxy, shrink towards the top left until it does not.
    const full = Math.min(w / 176, h / 90)
    const clear = (size: number) => GALAXIES.every(({ position: [x, y] }) =>
      free.left + (x - UNIVERSE_CENTER[0] + 88) * full * size + 60 < free.corner[0]
      || free.top + (UNIVERSE_CENTER[1] - y + 45) * full * size + 70 < free.corner[1])
    const size = [1, 0.95, 0.9, 0.85, 0.8, 0.75, 0.7].find(clear) ?? 1
    if (size < 1) {
      shift[0] -= (w - 176 * full * size) / 2
      shift[1] -= (h - 90 * full * size) / 2
    }
    return { target: UNIVERSE_CENTER, distance: fit(176, 90) / size, yaw: 0, pitch: 0.05, roll: 0, shift, bounds: UNIVERSE_BOUNDS }
  }
  // A phone shows part of the string, starting from where you are. Drag to see the rest.
  // A tablet has room for all of it.
  const all = fit(90, 176)
  const part = fit((66 * w) / 390, 1)
  const distance = all < part * 1.4 ? all : part
  const unit = (2 * TAN * distance) / height
  const [x, y] = galaxyById.get(home.galaxy)!.position
  return {
    target: [hold(x, UNIVERSE_BOUNDS[0], (h * unit) / 2), hold(y, UNIVERSE_BOUNDS[1], (w * unit) / 2), 0],
    distance, yaw: 0, pitch: 0, roll: Math.PI / 2, shift, bounds: UNIVERSE_BOUNDS,
  }
}

const around = ([x, y]: Vec3, dx: number, dy: number): View['bounds'] => [[x - dx, x + dx], [y - dy, y + dy]]

const UNIVERSE_BOUNDS = [0, 1].map((axis) => {
  const v = GALAXIES.map((g) => g.position[axis])
  return [Math.min(...v) - GALAXY_RADIUS * 1.6, Math.max(...v) + GALAXY_RADIUS * 1.6]
}) as View['bounds']
