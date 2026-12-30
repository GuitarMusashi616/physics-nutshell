import * as THREE from 'three'
import type { Route } from '../lib/route'
import { clamp, ease, flightPath, flightTime, type FlightPath } from './flight'
import { TAN, type View } from './views'

interface Pose {
  target: THREE.Vector3
  distance: number
  yaw: number
  pitch: number
  roll: number
  shiftX: number
  shiftY: number
}

const pose = (): Pose => ({ target: new THREE.Vector3(), distance: 1, yaw: 0, pitch: 0, roll: 0, shiftX: 0, shiftY: 0 })

function copy(to: Pose, from: Pose) {
  const { target } = to
  Object.assign(to, from, { target })
  target.copy(from.target)
}

function read(to: Pose, v: View) {
  to.target.set(...v.target)
  to.distance = v.distance
  to.yaw = v.yaw
  to.pitch = v.pitch
  to.roll = v.roll
  to.shiftX = v.shift[0]
  to.shiftY = v.shift[1]
}

/** How far drag may turn the camera, and how far zoom may go before it means "enter" or "leave" */
const LIMITS = {
  universe: { yaw: 0, pitch: 0, near: 0.5, far: 1.5 },
  galaxy: { yaw: 0.75, pitch: 0.55, near: 0.5, far: 1.3 },
  topic: { yaw: 0.6, pitch: 0.4, near: 0.6, far: 1.35 },
}

/**
 * The camera. It flies from pose to pose along a planned path, and what the user drags and zooms is
 * added on top. One plain object, updated in place, so frames allocate nothing.
 */
class Rig {
  private from = pose()
  private to = pose()
  private want = pose()
  private path: FlightPath = flightPath(0, 1, 1)
  private seconds = 1
  private t = 1
  private right = new THREE.Vector3()
  private up = new THREE.Vector3()
  private turn = new THREE.Quaternion()
  private euler = new THREE.Euler(0, 0, 0, 'YXZ')
  private bounds: View['bounds'] = [[0, 0], [0, 0]]
  private level: keyof typeof LIMITS = 'universe'
  private started = false
  /** Where the camera is now */
  now = pose()
  /** How far along the flight, from 0 to 1, in distance covered */
  along = 1
  /** Turns, pans and zoom (as a logarithm) the user added to the current view */
  private user = { yaw: 0, pitch: 0, x: 0, y: 0, zoom: 0 }

  get flying() { return this.t < 1 }
  get limits() { return LIMITS[this.level] }
  get zoomed() { return Math.exp(this.user.zoom) }

  reset() {
    Object.assign(this.user, { yaw: 0, pitch: 0, x: 0, y: 0, zoom: 0 })
  }

  /** Start a flight. With `cut`, just be there. */
  fly(view: View, level: Route['level'], cut: boolean) {
    this.level = level === 'galaxy' || level === 'topic' ? level : 'universe'
    this.resize(view)
    this.reset()
    if (!this.started) {
      copy(this.now, this.to)
      this.now.distance *= 1.3
      this.started = true
    }
    if (cut) copy(this.now, this.to)
    copy(this.from, this.now)
    this.path = flightPath(this.from.target.distanceTo(this.to.target), this.from.distance, this.to.distance)
    this.seconds = flightTime(this.path)
    this.t = cut ? 1 : 0
    this.along = this.t
  }

  /** Same place, new screen shape. */
  resize(view: View) {
    read(this.to, view)
    this.bounds = view.bounds
  }

  drag(dx: number, dy: number, height: number) {
    const { user, limits } = this
    if (this.level === 'universe') return this.pan(-dx, dy, height)
    if (this.to.roll) {
      // On a tall screen the string runs down it, so dragging that way moves along the string
      this.pan(0, dy, height)
      user.pitch = clamp(user.pitch + dx * 0.004, -limits.pitch, limits.pitch)
      return
    }
    user.yaw = clamp(user.yaw - dx * 0.004, -limits.yaw, limits.yaw)
    user.pitch = clamp(user.pitch + dy * 0.004, -limits.pitch, limits.pitch)
  }

  pan(px: number, py: number, height: number) {
    const unit = (2 * TAN * this.to.distance * this.zoomed) / height
    this.user.x += px * unit
    this.user.y += py * unit
  }

  zoomBy(amount: number) {
    const { limits, user } = this
    user.zoom = clamp(user.zoom + amount, Math.log(limits.near), Math.log(limits.far))
  }

  /** `x` and `y` are the pointer's distance in pixels right of and above the target, which stays under it. */
  zoom(amount: number, x: number, y: number, height: number) {
    this.pan(x, y, height)
    this.zoomBy(amount)
    this.pan(-x, -y, height)
  }

  private orient(p: Pose) {
    this.turn.setFromEuler(this.euler.set(-p.pitch, p.yaw, p.roll))
    this.right.set(1, 0, 0).applyQuaternion(this.turn)
    this.up.set(0, 1, 0).applyQuaternion(this.turn)
  }

  /** Views are close to square on, so a pan is a move in x and y, whichever way up the screen is. */
  private holdPan() {
    const { user, to, right, up, bounds } = this
    this.orient(to)
    const x = to.target.x + right.x * user.x + up.x * user.y
    const y = to.target.y + right.y * user.x + up.y * user.y
    const dx = clamp(x, bounds[0][0], bounds[0][1]) - x
    const dy = clamp(y, bounds[1][0], bounds[1][1]) - y
    user.x += dx * right.x + dy * right.y
    user.y += dx * up.x + dy * up.y
  }

  update(camera: THREE.PerspectiveCamera, width: number, height: number, dt: number, still: boolean) {
    const { from, to, want, now, user } = this
    this.t = still ? 1 : Math.min(1, this.t + dt / this.seconds)
    const k = ease(this.t)
    if (this.t < 1) {
      const { along, distance } = this.path.at(k)
      this.along = along
      want.target.lerpVectors(from.target, to.target, along)
      want.distance = distance
    } else {
      this.along = 1
      want.target.copy(to.target)
      want.distance = to.distance
    }
    this.holdPan()
    want.target.addScaledVector(this.right, user.x).addScaledVector(this.up, user.y)
    want.distance *= Math.exp(user.zoom)
    want.yaw = from.yaw + (to.yaw - from.yaw) * k + user.yaw
    want.pitch = from.pitch + (to.pitch - from.pitch) * k + user.pitch
    want.roll = from.roll + (to.roll - from.roll) * k
    want.shiftX = from.shiftX + (to.shiftX - from.shiftX) * k
    want.shiftY = from.shiftY + (to.shiftY - from.shiftY) * k

    // A little lag rounds off the corners when a flight is interrupted and gives dragging some weight
    const f = still ? 1 : 1 - Math.exp(-13 * dt)
    now.target.lerp(want.target, f)
    now.distance *= Math.pow(want.distance / now.distance, f)
    now.yaw += (want.yaw - now.yaw) * f
    now.pitch += (want.pitch - now.pitch) * f
    now.roll += (want.roll - now.roll) * f
    now.shiftX += (want.shiftX - now.shiftX) * f
    now.shiftY += (want.shiftY - now.shiftY) * f

    this.orient(now)
    camera.quaternion.copy(this.turn)
    camera.position.set(0, 0, now.distance).applyQuaternion(this.turn).add(now.target)
    camera.setViewOffset(width, height, -now.shiftX, -now.shiftY, width, height)
    camera.updateMatrixWorld()
  }
}

export const rig = new Rig()
