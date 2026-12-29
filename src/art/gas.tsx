import { useRef } from 'react'
import { BoxGeometry, Color, InstancedMesh, SphereGeometry, Vector3 } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { Dots, INK, Turn, dots, glass, gloss, glow, merge, paint, place, rng, rod, useAnim, v3 } from './shared/matter'

// Elastic hard spheres in a box. Collisions sort the speeds into a Maxwell-Boltzmann spread; colour shows speed.
const HALF = 0.5, R = 0.052, COUNT = 44, TRAIL = 5

const random = rng(11)
const start: Vector3[] = []
while (start.length < COUNT) {
  const p = v3(random() - 0.5, random() - 0.5, random() - 0.5).multiplyScalar(2 * (HALF - R))
  if (start.every((q) => q.distanceTo(p) > 2 * R)) start.push(p)
}
const balls = start.map((at) => ({
  at, v: v3(random() - 0.5, random() - 0.5, random() - 0.5).normalize().multiplyScalar(0.55),
  past: Array.from({ length: TRAIL }, () => at.clone()),
}))
const gap = v3()

function advance(dt: number) {
  for (const b of balls) {
    b.at.addScaledVector(b.v, dt)
    for (const axis of ['x', 'y', 'z'] as const) {
      if (Math.abs(b.at[axis]) > HALF - R && b.at[axis] * b.v[axis] > 0) b.v[axis] *= -1
    }
  }
  for (let i = 0; i < COUNT; i++) for (let j = 0; j < i; j++) {
    const a = balls[i], b = balls[j]
    gap.subVectors(a.at, b.at)
    if (gap.lengthSq() > 4 * R * R) continue
    gap.normalize()
    const closing = a.v.dot(gap) - b.v.dot(gap)
    if (closing >= 0) continue
    // Equal masses swap the velocity component along the line of centres.
    a.v.addScaledVector(gap, -closing)
    b.v.addScaledVector(gap, closing)
  }
}

// Start already mixed: the balls are released at equal speeds and need collisions to spread out.
for (let i = 0; i < 3000; i++) advance(0.01)
for (const b of balls) for (const p of b.past) p.copy(b.at)

const corner = HALF + 0.03
const edges = [-corner, corner].flatMap((a) => [-corner, corner].flatMap((b) => [
  rod(v3(-corner, a, b), v3(corner, a, b), 0.017), rod(v3(a, -corner, b), v3(a, corner, b), 0.017), rod(v3(a, b, -corner), v3(a, b, corner), 0.017),
]))
const cage = merge([
  ...edges.map((g) => paint(g, INK.gold)),
  ...[-corner, corner].flatMap((x) => [-corner, corner].flatMap((y) => [-corner, corner].map((z) =>
    paint(new RoundedBoxGeometry(0.1, 0.1, 0.1, 2, 0.03).translate(x * 0.985, y * 0.985, z * 0.985), INK.violet)))),
])
const panes = new BoxGeometry(2 * corner, 2 * corner, 2 * corner)
const pane = glass('#2a7dff', { rim: '#5fb4ff', body: 0.07, edge: 0.3, power: 1.5 })
const paintwork = gloss()
const ball = new SphereGeometry(R, 24, 16)
const ballPaint = gloss({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0, roughness: 0.3 })
const wake = dots(COUNT * TRAIL)
const soft = glow(0, 0.55)

const slow = new Color('#0f5cff'), middle = new Color('#ff1f8f'), fast = new Color('#ffa000'), tint = new Color()

export default function Gas() {
  const mesh = useRef<InstancedMesh>(null!)
  const sinceMark = useRef(0)
  useAnim((_, dt) => {
    advance(dt)
    sinceMark.current += dt
    const mark = sinceMark.current > 0.035
    if (mark) sinceMark.current = 0
    const { offset, size, tint: glowTint } = wake.attributes
    balls.forEach((b, i) => {
      const s = Math.min(1, b.v.length() / 1.05)
      if (s < 0.5) tint.lerpColors(slow, middle, s * 2)
      else tint.lerpColors(middle, fast, s * 2 - 1)
      place(mesh.current, i, b.at.x, b.at.y, b.at.z)
      mesh.current.setColorAt(i, tint)
      if (mark) {
        b.past.unshift(b.past.pop()!)
        b.past[0].copy(b.at)
      }
      b.past.forEach((p, j) => {
        const k = i * TRAIL + j
        offset.setXYZ(k, p.x, p.y, p.z)
        size.setX(k, R * (1.1 - j * 0.17))
        const fade = 0.75 - j * 0.14
        glowTint.setXYZ(k, tint.r * fade, tint.g * fade, tint.b * fade)
      })
    })
    offset.needsUpdate = size.needsUpdate = glowTint.needsUpdate = true
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.instanceColor!.needsUpdate = true
  })
  return (
    <Turn speed={0.15} yaw={0.5} tilt={0.35}>
      <mesh geometry={cage} material={paintwork} />
      <instancedMesh ref={mesh} args={[ball, ballPaint, COUNT]} frustumCulled={false} />
      <Dots geometry={wake} material={soft} />
      <mesh geometry={panes} material={pane} />
    </Turn>
  )
}
