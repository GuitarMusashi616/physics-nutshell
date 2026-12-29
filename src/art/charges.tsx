import { SphereGeometry, Vector3 } from 'three'
import { Dots, INK, TAU, Turn, charged, cone, flow, gloss, glow, lights, merge, paint, ramp, sweep, useAnim, v3 } from './shared/matter'

// The field of two equal and opposite charges. Each line is traced by stepping along E = sum of q r / r^3.
const X = 0.4, BALL = 0.15, EDGE = 0.96, STEP = 0.022
const PLANES = 8

const from = v3()
function field(p: Vector3, out: Vector3) {
  out.set(0, 0, 0)
  for (const q of [1, -1]) {
    from.set(p.x + q * X, p.y, p.z)
    out.addScaledVector(from, q / from.length() ** 3)
  }
  return out.normalize()
}

/** Field line leaving the positive charge at angle `a` from the axis, in the xy plane. */
function trace(a: number) {
  const p = v3(-X + BALL * Math.cos(a), BALL * Math.sin(a)), e = v3()
  const line = [p.clone()]
  while (p.length() < EDGE && p.distanceTo(from.set(X, 0, 0)) > BALL) line.push(p.addScaledVector(field(p, e), STEP).clone())
  return line
}

const LINE = [INK.coral, INK.pink, INK.violet, INK.sky]
const turnX = v3(1, 0, 0)
const tubes = [], heads = []
// Equal steps in cos(a) send equal flux down every line.
for (const [i, cos] of [0.8, 0.45, 0.1, -0.3, -0.75].entries()) {
  const flat = trace(Math.acos(cos))
  const leaves = flat[flat.length - 1].length() >= EDGE
  for (let k = 0; k < PLANES; k++) {
    const a = ((k + (i % 2) / 2) / PLANES) * TAU
    const line = flat.map((p) => p.clone().applyAxisAngle(turnX, a))
    if (leaves) {
      // Too big to show whole: draw both ends and let them fade at the edge.
      tubes.push(sweep(line, 0.0075, ramp([INK.coral, INK.pink], 0, 0.5), 5))
      tubes.push(sweep(line.map((p) => v3(-p.x, p.y, p.z)).reverse(), 0.0075, ramp([INK.violet, INK.sky], 0.5), 5))
    } else {
      tubes.push(sweep(line, 0.0075, ramp(LINE), 5))
      heads.push(paint(cone(line[Math.floor(line.length / 2)], v3(1, 0, 0), 0.022, 0.06, 8), INK.pink))
    }
  }
}
tubes.push(sweep([v3(-X + BALL, 0, 0), v3(0, 0, 0), v3(X - BALL, 0, 0)], 0.0075, ramp(LINE), 5))
for (const s of [-1, 1]) tubes.push(sweep([v3(s * (s < 0 ? X + BALL : EDGE), 0, 0), v3(s * (s < 0 ? EDGE : X + BALL), 0, 0)], 0.0075, s < 0 ? ramp([INK.coral, '#000000']) : ramp(['#000000', INK.sky]), 5))

const lines = merge(tubes), arrows = merge(heads)
const light = flow({ base: 0.75, gain: 1.5, freq: 2.6, sharp: 5 })
const arrowPaint = gloss({ emissive: '#ff6fcf', emissiveIntensity: 0.35 })
const ball = new SphereGeometry(BALL, 40, 28)
const plus = charged('#ff2f4a', '+', { roughness: 0.25, emissive: '#ff1030', emissiveIntensity: 0.18 })
const minus = charged('#1e7dff', '-', { roughness: 0.25, emissive: '#1050ff', emissiveIntensity: 0.18 })
const halos = lights([[-X, 0, 0, 0.36, '#c02038'], [X, 0, 0, 0.36, '#1858d0']])
const halo = glow(0, 0.7)

export default function Charges() {
  useAnim((t) => { light.uniforms.phase.value = t * 0.8 }, 1)
  return (
    <Turn sway={0.5} yaw={-0.25} speed={0.2} tilt={0.3}>
      <mesh geometry={lines} material={light} />
      <mesh geometry={arrows} material={arrowPaint} />
      <mesh geometry={ball} material={plus} position-x={-X} />
      <mesh geometry={ball} material={minus} position-x={X} />
      <Dots geometry={halos} material={halo} />
    </Turn>
  )
}
