import { Color, MathUtils, Vector3 } from 'three'
import { Dots, Turn, dots, flow, glow, sweep, useAnim, v3 } from './shared/matter'

// The Lorenz system (sigma 10, rho 28, beta 8/3), integrated with fourth-order Runge-Kutta.
const STEPS = 4200, DT = 0.0095
const rate = (p: Vector3, out: Vector3) => out.set(10 * (p.y - p.x), p.x * (28 - p.z) - p.y, p.x * p.y - (8 / 3) * p.z)

function trajectory() {
  const p = v3(1, 1, 20), a = v3(), b = v3(), c = v3(), d = v3(), q = v3()
  const path: Vector3[] = []
  for (let i = -800; i < STEPS; i++) {
    rate(p, a)
    rate(q.copy(p).addScaledVector(a, DT / 2), b)
    rate(q.copy(p).addScaledVector(b, DT / 2), c)
    rate(q.copy(p).addScaledVector(c, DT), d)
    p.addScaledVector(a, DT / 6).addScaledVector(b, DT / 3).addScaledVector(c, DT / 3).addScaledVector(d, DT / 6)
    // Lorenz's z points up, and his y becomes depth.
    if (i >= 0) path.push(v3(p.x, p.z - 24.5, p.y))
  }
  const scale = 0.95 / Math.max(...path.map((r) => r.length()))
  return path.map((r) => r.multiplyScalar(scale))
}

const path = trajectory()
const corners = ['#7a3cff', '#28b4ff', '#ff3f8e', '#ffa01f'].map((c) => new Color(c))
const top = new Color()
const wings = sweep(path, 0.0055, (u, c) => {
  const p = path[Math.round(u * (STEPS - 1))]
  const x = MathUtils.smoothstep(p.x, -0.35, 0.35), y = MathUtils.smoothstep(p.y, -0.6, 0.6)
  c.lerpColors(corners[0], corners[2], x).lerp(top.lerpColors(corners[1], corners[3], x), y)
}, 4)
// `along` counts time steps here, so the light speeds up and slows down as the solution does.
const RUNNERS = 3
wings.attributes.along.array.forEach((_, k, a) => { a[k] = Math.floor(k / 5) / STEPS })

const light = flow({ base: 0.62, gain: 2.6, freq: RUNNERS, sharp: 14, additive: false })
const heads = dots(RUNNERS, '#ffe9c4', 0.09)
const spark = glow(1)

export default function Attractor() {
  useAnim((t) => {
    const phase = (t * 0.045) % 1
    light.uniforms.phase.value = phase
    for (let i = 0; i < RUNNERS; i++) {
      const p = path[Math.floor(((phase + i) / RUNNERS) * (STEPS - 1))]
      heads.attributes.offset.setXYZ(i, p.x, p.y, p.z)
    }
    heads.attributes.offset.needsUpdate = true
  }, 3)
  return (
    <Turn speed={0.18} yaw={-0.35} tilt={0.12}>
      <mesh geometry={wings} material={light} />
      <Dots geometry={heads} material={spark} />
    </Turn>
  )
}
