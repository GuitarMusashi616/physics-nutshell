import { useRef } from 'react'
import { Color, CylinderGeometry, Group, InstancedMesh, LatheGeometry, Mesh, MeshStandardMaterial, SphereGeometry, TorusGeometry, Vector2 } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { Dots, INK, TAU, Turn, dots, glass, gloss, glow, merge, paint, place, rng, rod, sweep, useAnim, v3 } from './shared/matter'

// Gas in a glass cylinder drives a crank. The gas is adiabatic: squeezing it heats it as T ~ V^(1 - gamma).
const FLOOR = -0.62, RADIUS = 0.3
const CRANK = 0.17, CON_ROD = 0.5, AXLE = 0.6
const GAMMA = 1.4, COUNT = 70

const ring = (r: number, y: number, thick: number) => new TorusGeometry(r, thick, 10, 48).rotateX(Math.PI / 2).translate(0, y, 0)
const lathe = (profile: number[][], sides = 48) => new LatheGeometry(profile.map(([x, y]) => new Vector2(x, y)), sides)

const frame = merge([
  paint(lathe([[0, -0.86], [0.42, -0.86], [0.46, -0.83], [0.46, -0.79], [0.4, -0.76], [0.34, -0.7], [0.34, FLOOR], [0, FLOOR]]), INK.navy),
  paint(ring(0.45, -0.81, 0.016), INK.gold),
  ...[0, 1, 2].map((i) => paint(ring(0.355, -0.74 + i * 0.045, 0.014), INK.coral)),
  paint(ring(RADIUS + 0.02, 0.1, 0.026), INK.gold),
  paint(ring(RADIUS + 0.02, FLOOR + 0.02, 0.026), INK.gold),
  ...[-1, 1].flatMap((s) => [
    paint(rod(v3(s * 0.34, 0.1, 0), v3(s * 0.21, AXLE, 0), 0.026), INK.steel),
    paint(rod(v3(s * 0.34, 0.1, 0), v3(s * 0.34, FLOOR, 0), 0.02), INK.steel),
    paint(new CylinderGeometry(0.055, 0.055, 0.05, 20).rotateZ(Math.PI / 2).translate(s * 0.21, AXLE, 0), INK.gold),
  ]),
])

const head = merge([
  paint(lathe([[0, 0], [RADIUS - 0.012, 0], [RADIUS - 0.012, 0.14], [RADIUS - 0.04, 0.16], [0, 0.16]]), INK.steel),
  ...[0.035, 0.07, 0.105].map((y) => paint(ring(RADIUS - 0.012, y, 0.009), INK.navy)),
  paint(new CylinderGeometry(0.05, 0.075, 0.08, 20).translate(0, 0.19, 0), INK.gold),
])

const conRod = merge([
  paint(new RoundedBoxGeometry(0.05, CON_ROD - 0.06, 0.055, 2, 0.02).translate(0, CON_ROD / 2, 0), INK.cream),
  ...[0, CON_ROD].map((y) => paint(new CylinderGeometry(0.05, 0.05, 0.075, 20).rotateZ(Math.PI / 2).translate(0, y, 0), INK.gold)),
])

// Turns about x, so the crank throw lies in the yz plane.
const wheel = merge([
  ...[-1, 1].flatMap((s) => [
    paint(rod(v3(s * 0.05, 0, 0), v3(s * 0.31, 0, 0), 0.03), INK.steel),
    paint(new RoundedBoxGeometry(0.035, CRANK + 0.1, 0.09, 2, 0.015).translate(s * 0.06, CRANK / 2, 0), INK.violet),
    paint(new TorusGeometry(0.25, 0.034, 12, 48).rotateY(Math.PI / 2).translate(s * 0.3, 0, 0), INK.coral),
    paint(new CylinderGeometry(0.055, 0.055, 0.07, 20).rotateZ(Math.PI / 2).translate(s * 0.3, 0, 0), INK.gold),
    ...Array.from({ length: 5 }, (_, i) =>
      paint(rod(v3(s * 0.3, 0, 0), v3(s * 0.3, 0.24 * Math.cos((i * TAU) / 5), 0.24 * Math.sin((i * TAU) / 5)), 0.017), INK.cream)),
  ]),
  paint(rod(v3(-0.06, CRANK, 0), v3(0.06, CRANK, 0), 0.028), INK.steel),
])

const burner = sweep(Array.from({ length: 90 }, (_, i) => v3((0.03 + i * 0.0027) * Math.cos(i * 0.32), FLOOR + 0.015, (0.03 + i * 0.0027) * Math.sin(i * 0.32))), 0.012, INK.coral)

const paintwork = gloss()
const hot = new MeshStandardMaterial({ color: '#ff6a2b', emissive: '#ff4a12', emissiveIntensity: 1.6 })
const barrel = new CylinderGeometry(RADIUS + 0.012, RADIUS + 0.012, 0.1 - FLOOR, 56, 1, true).translate(0, (0.1 + FLOOR) / 2, 0)
const pane = glass('#8fd0ff', { body: 0.06, edge: 0.6 })
const ball = new SphereGeometry(0.024, 14, 10)
const ballPaint = gloss({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.05 })
const haze = dots(1, '#ffffff', 0.4)
const warm = glow(0, 0.5)

const random = rng(5)
const gas = Array.from({ length: COUNT }, () => ({
  x: (random() - 0.5) * 0.36, z: (random() - 0.5) * 0.36, y: random() * 2,
  vx: random() - 0.5, vz: random() - 0.5, vy: (0.4 + random()) * (random() < 0.5 ? -1 : 1),
}))
const cold = new Color('#2b8dff'), mild = new Color('#c26bff'), fire = new Color('#ff7a1f'), tint = new Color()
const temperature = (heat: number) => heat < 0.5 ? tint.lerpColors(cold, mild, heat * 2) : tint.lerpColors(mild, fire, heat * 2 - 1)
const height = (angle: number) => {
  const pinY = AXLE + CRANK * Math.cos(angle), pinZ = CRANK * Math.sin(angle)
  return pinY - Math.sqrt(CON_ROD ** 2 - pinZ ** 2)
}
const HIGH = height(0) - 0.22 - FLOOR, LOW = height(Math.PI) - 0.22 - FLOOR
const HOTTEST = (HIGH / LOW) ** (GAMMA - 1)

export default function Piston() {
  const headRef = useRef<Mesh>(null!), rodRef = useRef<Mesh>(null!), wheelRef = useRef<Group>(null!), balls = useRef<InstancedMesh>(null!)
  useAnim((t, dt) => {
    const angle = t * 1.5
    const y = height(angle)
    wheelRef.current.rotation.x = angle
    headRef.current.position.y = y - 0.22
    rodRef.current.position.y = y
    rodRef.current.rotation.x = Math.asin((CRANK * Math.sin(angle)) / CON_ROD)
    const room = y - 0.22 - FLOOR
    const heat = ((HIGH / room) ** (GAMMA - 1) - 1) / (HOTTEST - 1)
    const speed = dt * (0.35 + heat * 0.75)
    temperature(heat)
    haze.attributes.offset.setXYZ(0, 0, FLOOR + room / 2, 0)
    haze.attributes.tint.setXYZ(0, tint.r, tint.g, tint.b)
    haze.attributes.offset.needsUpdate = haze.attributes.tint.needsUpdate = true
    gas.forEach((p, i) => {
      p.x += p.vx * speed
      p.z += p.vz * speed
      const r = Math.hypot(p.x, p.z)
      const out = p.x * p.vx + p.z * p.vz
      if (r > RADIUS - 0.035 && out > 0) {
        p.vx -= (2 * out * p.x) / (r * r)
        p.vz -= (2 * out * p.z) / (r * r)
      }
      // Heights are fractions of the space left, folded so a particle bounces between floor and piston.
      p.y += (p.vy * speed) / room
      const fold = Math.abs((((p.y % 2) + 2) % 2) - 1)
      place(balls.current, i, p.x, FLOOR + 0.05 + fold * (room - 0.08), p.z)
      balls.current.setColorAt(i, tint)
    })
    balls.current.instanceMatrix.needsUpdate = true
    balls.current.instanceColor!.needsUpdate = true
  }, 1.1)
  return (
    <Turn sway={0.5} yaw={0.55} speed={0.2} tilt={0.2}>
      <mesh geometry={frame} material={paintwork} />
      <mesh geometry={burner} material={hot} />
      <mesh ref={headRef} geometry={head} material={paintwork} />
      <mesh ref={rodRef} geometry={conRod} material={paintwork} />
      <group ref={wheelRef} position-y={AXLE}><mesh geometry={wheel} material={paintwork} /></group>
      <instancedMesh ref={balls} args={[ball, ballPaint, COUNT]} frustumCulled={false} />
      <Dots geometry={haze} material={warm} />
      <mesh geometry={barrel} material={pane} />
    </Turn>
  )
}
