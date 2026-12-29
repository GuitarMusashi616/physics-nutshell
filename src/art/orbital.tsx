import { Color, LatheGeometry, Vector2 } from 'three'
import { Dots, dots, glass, glow, rng, Turn } from './shared/matter'

// Hydrogen 3d (m = 0). Points are drawn from |psi|^2 and coloured by the sign of psi.
// Lengths are in Bohr radii: psi ~ r^2 exp(-r/3) (3 cos^2 - 1).
const psi = (r: number, cos: number) => r * r * Math.exp(-r / 3) * (3 * cos * cos - 1)
const PEAK = psi(6, 1)
const SCALE = 0.95 / 21, COUNT = 11000

const plus = new Color('#ff5a00'), plusEdge = new Color('#e0004e'), minus = new Color('#0092ff'), minusEdge = new Color('#3416e0')

const cloud = dots(COUNT)
const random = rng(3), c = new Color()
for (let n = 0; n < COUNT;) {
  const x = (random() * 2 - 1) * 21, y = (random() * 2 - 1) * 21, z = (random() * 2 - 1) * 21
  const r = Math.hypot(x, y, z)
  const value = psi(r, y / r) / PEAK
  if (r > 20.5 || random() > value * value) continue
  cloud.attributes.offset.setXYZ(n, x * SCALE, y * SCALE, z * SCALE)
  cloud.attributes.size.setX(n, 0.016 + 0.014 * random())
  const dense = Math.min(1, Math.abs(value) * 1.3)
  if (value > 0) c.lerpColors(plusEdge, plus, dense)
  else c.lerpColors(minusEdge, minus, Math.min(1, dense * 1.8))
  cloud.attributes.tint.setXYZ(n, c.r, c.g, c.b)
  n++
}

/** Surface of constant |psi| between two polar angles, as a profile to spin about the axis. */
function contour(from: number, to: number, level: number) {
  const inner: Vector2[] = [], outer: Vector2[] = []
  const STEPS = 28
  for (let i = 0; i <= STEPS; i++) {
    const a = from + ((to - from) * i) / STEPS
    const cos = Math.cos(a)
    // |psi| rises to r = 6 and then falls, so it crosses the level once on each side.
    if (Math.abs(psi(6, cos) / PEAK) < level) continue
    const cross = (lo: number, hi: number) => {
      for (let k = 0; k < 40; k++) {
        const mid = (lo + hi) / 2
        if (Math.abs(psi(mid, cos) / PEAK) < level) lo = mid
        else hi = mid
      }
      return new Vector2(Math.sin(a), Math.cos(a)).multiplyScalar(lo * SCALE)
    }
    inner.push(cross(0, 6))
    outer.push(cross(40, 6))
  }
  return [...inner, ...outer.reverse()]
}
const LEVEL = 0.22
const node = Math.acos(1 / Math.sqrt(3))
const ring = contour(node, Math.PI - node, LEVEL)
const lobes = [contour(0, node, LEVEL), contour(Math.PI, Math.PI - node, LEVEL).reverse()].map((p) => new LatheGeometry(p, 40))
const torus = new LatheGeometry([...ring, ring[0]], 56)

const warm = glass('#ff5a2a', { rim: '#ff8a4a', body: 0.04, edge: 0.4, power: 2.4, doubleSide: false, shine: 0 })
const cool = glass('#2a8cff', { rim: '#4fc8ff', body: 0.04, edge: 0.4, power: 2.4, doubleSide: false, shine: 0 })
const mist = glow(0, 0.9, true)

export default function Orbital() {
  return (
    <Turn speed={0.3} tilt={0.2}>
      <group rotation-z={0.28}>
        <Dots geometry={cloud} material={mist} />
        {lobes.map((g, i) => <mesh key={i} geometry={g} material={warm} />)}
        <mesh geometry={torus} material={cool} />
      </group>
    </Turn>
  )
}
