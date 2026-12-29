import { SphereGeometry, Vector3 } from 'three'
import { Dots, INK, TAU, Turn, cone, dots, flow, gloss, glow, lettering, lights, merge, paint, ramp, rod, sweep, useAnim, v3 } from './shared/matter'

// e- e+ -> photon -> mu- mu+. Time runs left to right. Arrows on antiparticles point backwards in time.
const V = 0.26, OUT = v3(0.72, 0.5)
const corner = (x: number, y: number) => v3(x * OUT.x, y * OUT.y)
const vertices = [v3(-V, 0), v3(V, 0)]
// Each leg follows the direction of travel in time; `anti` legs carry a reversed arrow.
const legs = [
  { from: corner(-1, -1), to: vertices[0], color: '#22b0ff', anti: false },
  { from: corner(-1, 1), to: vertices[0], color: '#22e0b0', anti: true },
  { from: vertices[1], to: corner(1, 1), color: '#ff4f86', anti: false },
  { from: vertices[1], to: corner(1, -1), color: '#ffa02a', anti: true },
]
const label = (text: string, x: number, y: number, color: string) => lettering(text, 0.17, color, 0.1).translate(x, y, 0.02)
const solid = merge([
  ...legs.flatMap(({ from, to, color, anti }) => {
    const dir = to.clone().sub(from).normalize(), middle = from.clone().lerp(to, 0.5)
    return [paint(rod(from, to, 0.024, 14), color), paint(cone(middle, anti ? dir.clone().negate() : dir, 0.07, 0.15, 24), color)]
  }),
  ...legs.map(({ from, to, color }, i) => {
    const end = i < 2 ? from : to
    return paint(new SphereGeometry(0.042, 24, 16).translate(end.x, end.y, 0), color)
  }),
  ...vertices.map((p) => paint(new SphereGeometry(0.055, 28, 20).translate(p.x, p.y, 0), INK.cream)),
  label('e⁻', -0.72, -0.7, '#6fd0ff'), label('e⁺', -0.72, 0.68, '#6ff0d0'),
  label('μ⁻', 0.72, 0.68, '#ff8fb4'), label('μ⁺', 0.72, -0.7, '#ffc46f'),
  label('γ', 0, 0.24, '#ffe58a'),
])

const paintwork = gloss()

// The photon, drawn as the usual wavy line.
const WAVES = 4
const wave = Array.from({ length: 141 }, (_, i) => {
  const u = i / 140
  return v3(-V + 2 * V * u, 0.075 * Math.sin(u * TAU * WAVES) * Math.min(1, u * 9, (1 - u) * 9), 0)
})
const photon = sweep(wave, 0.0165, ramp(['#ffd23f', '#ffef9a', '#ffd23f']), 10)
const shimmer = flow({ base: 0.9, gain: 1, freq: 3, comet: false, sharp: 5, additive: false })
const flares = lights([[-V, 0, 0, 0.17, '#ffb83a'], [V, 0, 0, 0.17, '#ff7a4a']])
const flare = glow(0.3)

const sparks = dots(5)
const sparkGlow = glow(0.8)
const at = (from: Vector3, to: Vector3, u: number, i: number) => sparks.attributes.offset.setXYZ(i, from.x + (to.x - from.x) * u, from.y + (to.y - from.y) * u, 0.02)
legs.forEach(({ color }, i) => {
  const c = lights([[0, 0, 0, 0, color]]).attributes.tint
  sparks.attributes.tint.setXYZ(i, c.getX(0), c.getY(0), c.getZ(0))
})

export default function Feynman() {
  useAnim((t) => {
    shimmer.uniforms.phase.value = t * 1.2
    // One event: the pair comes in, the photon crosses, the new pair leaves.
    const u = (t * 0.28) % 1
    const incoming = u / 0.4, crossing = (u - 0.4) / 0.2, outgoing = (u - 0.6) / 0.4
    legs.forEach(({ from, to }, i) => {
      const s = i < 2 ? incoming : outgoing
      const live = s >= 0 && s <= 1
      at(from, to, Math.min(1, Math.max(0, s)), i)
      sparks.attributes.size.setX(i, live ? 0.1 : 0)
    })
    at(vertices[0], vertices[1], Math.min(1, Math.max(0, crossing)), 4)
    sparks.attributes.size.setX(4, crossing >= 0 && crossing <= 1 ? 0.13 : 0)
    flares.attributes.size.setX(0, 0.13 + 0.14 * Math.exp(-(((u - 0.4) / 0.05) ** 2)))
    flares.attributes.size.setX(1, 0.13 + 0.14 * Math.exp(-(((u - 0.6) / 0.05) ** 2)))
    sparks.attributes.offset.needsUpdate = sparks.attributes.size.needsUpdate = flares.attributes.size.needsUpdate = true
  }, 0.7)
  return (
    <Turn sway={0.5} speed={0.22} tilt={0.12}>
      <group scale={0.88}>
        <mesh geometry={solid} material={paintwork} />
        <mesh geometry={photon} material={shimmer} />
        <Dots geometry={flares} material={flare} />
        <Dots geometry={sparks} material={sparkGlow} />
      </group>
    </Turn>
  )
}
