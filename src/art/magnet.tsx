import { ExtrudeGeometry, Shape, Vector3 } from 'three'
import { INK, TAU, Turn, cone, flow, gloss, lettering, merge, paint, ramp, sweep, useAnim, v3 } from './shared/matter'

// A horseshoe magnet. Outside it, the field is that of north and south pole faces, traced step by step.
const POLE_X = 0.34, HALF_W = 0.13, BEND_Y = -0.3, FACE_Y = 0.24, DEPTH = 0.25
const EDGE = 0.95, STEP = 0.022

const bevel = { depth: DEPTH - 0.05, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 3, curveSegments: 28 }
const R_OUT = POLE_X + HALF_W - 0.025, R_IN = POLE_X - HALF_W + 0.025
/** Half of the horseshoe: s = -1 is the left leg, 1 the right. */
function leg(s: number) {
  const shape = new Shape()
  shape.moveTo(0, BEND_Y - R_OUT)
  shape.absarc(0, BEND_Y, R_OUT, -Math.PI / 2, s > 0 ? 0 : -Math.PI, s < 0)
  shape.lineTo(s * R_OUT, FACE_Y - 0.17)
  shape.lineTo(s * R_IN, FACE_Y - 0.17)
  shape.lineTo(s * R_IN, BEND_Y)
  shape.absarc(0, BEND_Y, R_IN, s > 0 ? 0 : -Math.PI, -Math.PI / 2, s > 0)
  return new ExtrudeGeometry(shape, bevel).translate(0, 0, -bevel.depth / 2)
}
const tip = (x: number) => {
  const w = HALF_W - 0.02
  const shape = new Shape()
  shape.moveTo(x - w, FACE_Y - 0.155).lineTo(x + w, FACE_Y - 0.155).lineTo(x + w, FACE_Y - 0.025).lineTo(x - w, FACE_Y - 0.025)
  return new ExtrudeGeometry(shape, bevel).translate(0, 0, -bevel.depth / 2)
}
const mark = (text: string, x: number, z: number) =>
  lettering(text, 0.17, INK.cream, 0.1).rotateY(z < 0 ? Math.PI : 0).translate(x, -0.12, z * (DEPTH / 2 + 0.006))
const body = merge([
  paint(leg(-1), '#ff2d45'), paint(leg(1), '#2475ff'),
  paint(tip(-POLE_X), '#dfe7f7'), paint(tip(POLE_X), '#dfe7f7'),
  ...[-1, 1].flatMap((z) => [mark('N', -POLE_X, z), mark('S', POLE_X, z)]),
])

// Magnetic charge spread over each pole face.
const patches = [-1, 0, 1].flatMap((i) => [-1, 0, 1].map((k) => v3(i * 0.08, 0, k * 0.075)))
const r = v3()
function field(p: Vector3, out: Vector3) {
  out.set(0, 0, 0)
  for (const c of patches) for (const s of [-1, 1]) {
    r.set(p.x - s * POLE_X - c.x, p.y - FACE_Y + 0.03, p.z - c.z)
    out.addScaledVector(r, -s / r.length() ** 3)
  }
  return out.normalize()
}
const inBody = (p: Vector3) => {
  if (Math.abs(p.z) > DEPTH / 2 || p.y > FACE_Y) return false
  const radius = p.y > BEND_Y ? Math.abs(p.x) : Math.hypot(p.x, p.y - BEND_Y)
  return Math.abs(radius - POLE_X) < HALF_W
}

const tubes = [], heads = []
const at = v3(), b = v3()
for (const [polar, count] of [[0, 1], [0.45, 6], [0.95, 10], [1.4, 12]]) for (let i = 0; i < count; i++) {
  const a = ((i + 0.25) / count) * TAU
  const dir = v3(Math.sin(polar) * Math.cos(a), Math.cos(polar), Math.sin(polar) * Math.sin(a))
  at.set(-POLE_X + dir.x * 0.13, FACE_Y + dir.y * 0.03 + 0.005, dir.z * 0.125)
  const line = [at.clone()]
  while (at.length() < EDGE && !inBody(at) && line.length < 160) line.push(at.addScaledVector(field(at, b), STEP).clone())
  const end = line[line.length - 1]
  if (end.length() >= EDGE) {
    tubes.push(sweep(line, 0.0075, ramp([INK.coral, INK.pink], 0, 0.6), 5))
    tubes.push(sweep(line.map((p) => v3(-p.x, p.y, p.z)).reverse(), 0.0075, ramp([INK.violet, INK.sky], 0.6), 5))
  } else if (end.x > POLE_X - HALF_W - STEP && end.y > FACE_Y - 0.12) {
    tubes.push(sweep(line, 0.0075, ramp([INK.coral, INK.pink, INK.violet, INK.sky]), 5))
    const mid = Math.floor(line.length / 2)
    heads.push(paint(cone(line[mid], line[mid + 1].clone().sub(line[mid - 1]), 0.024, 0.065, 8), '#ff8fdc'))
  }
}
const lines = merge(tubes), arrows = merge(heads)
const paintwork = gloss({ roughness: 0.28 })
const light = flow({ base: 0.75, gain: 1.5, freq: 2.6, sharp: 5 })
const arrowPaint = gloss({ emissive: '#ff6fcf', emissiveIntensity: 0.35 })

export default function Magnet() {
  useAnim((t) => { light.uniforms.phase.value = t * 0.8 }, 1)
  return (
    <Turn sway={0.6} yaw={0.1} speed={0.22} tilt={0.2}>
      <mesh geometry={body} material={paintwork} />
      <mesh geometry={lines} material={light} />
      <mesh geometry={arrows} material={arrowPaint} />
    </Turn>
  )
}
