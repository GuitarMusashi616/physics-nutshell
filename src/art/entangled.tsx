import { useRef } from 'react'
import { Group, SphereGeometry, TorusGeometry } from 'three'
import { Dots, INK, TAU, Turn, cone, dots, flow, glass, gloss, glow, merge, paint, rng, rod, sweep, useAnim, v3 } from './shared/matter'

// Two particles sharing one state. In a singlet the spins always point opposite ways, whichever axis you pick.
const X = 0.6, R = 0.25

const arrow = merge([
  paint(rod(v3(0, -0.29, 0), v3(0, 0.21, 0), 0.032, 12), INK.cream),
  paint(cone(v3(0, 0.285, 0), v3(0, 1, 0), 0.085, 0.17, 24), INK.cream),
  paint(new SphereGeometry(0.044, 16, 12).translate(0, -0.29, 0), INK.cream),
])
const core = new SphereGeometry(0.125, 32, 24)
const cores = [gloss({ color: '#ff3f86', emissive: '#ff1f6a', emissiveIntensity: 0.45 }), gloss({ color: '#22b4ff', emissive: '#0a8cff', emissiveIntensity: 0.45 })]
const shell = new SphereGeometry(R, 40, 28)
const shells = [glass('#ff4f9a', { rim: '#ffb3d9', body: 0.12, edge: 0.75 }), glass('#2fa8ff', { rim: '#b3e8ff', body: 0.12, edge: 0.75 })]
const hoops = [INK.pink, INK.sky].map((c) => merge([
  paint(new TorusGeometry(R + 0.055, 0.0085, 8, 64).rotateX(Math.PI / 2), INK.gold),
  ...[0, 1, 2, 3].map((i) => paint(new SphereGeometry(0.02, 12, 8).translate((R + 0.055) * Math.cos((i * TAU) / 4), 0, (R + 0.055) * Math.sin((i * TAU) / 4)), c)),
]))

// The link: a braid of strands from one to the other, tightest in the middle where the pair was made.
const STRANDS = 6
const braid = merge(Array.from({ length: STRANDS }, (_, s) => sweep(Array.from({ length: 161 }, (_, i) => {
  const u = i / 160, x = (u * 2 - 1) * (X - R * 0.75)
  const a = u * TAU * 1.5 + (s / STRANDS) * TAU
  const r = 0.04 + 0.2 * Math.sin(u * TAU) ** 2 * (0.75 + 0.25 * (s % 2))
  return v3(x, r * Math.cos(a), r * Math.sin(a))
}), 0.013, (u, c) => c.set(s % 2 ? '#ffc04a' : '#ff3f9a').lerp(c.clone().set(s % 2 ? '#7a5cff' : '#22b4ff'), u), 6)))
// Distance is measured from the centre, so the light runs outwards both ways at once.
braid.attributes.along.array.forEach((_, k, a) => { a[k] = Math.abs(braid.attributes.position.getX(k)) })
const link = flow({ base: 0.4, gain: 1.3, freq: 2.4, sharp: 4 })

const DUST = 260
const dust = dots(DUST)
const random = rng(31)
for (let i = 0; i < DUST; i++) {
  const u = random() * 2 - 1, a = random() * TAU, r = (0.05 + 0.2 * Math.abs(u)) * Math.sqrt(random()) + 0.03
  dust.attributes.offset.setXYZ(i, u * X, r * Math.cos(a), r * Math.sin(a))
  dust.attributes.size.setX(i, 0.008 + 0.014 * random())
  dust.attributes.tint.setXYZ(i, 0.6 * (1 - u) / 2 + 0.1, 0.25 + 0.25 * random(), 0.5 + 0.3 * (1 + u) / 2)
}
const dustGlow = glow(0.1)
const halos = dots(3)
halos.attributes.offset.setXYZ(0, -X, 0, 0)
halos.attributes.offset.setXYZ(1, X, 0, 0)
halos.attributes.tint.setXYZ(0, 1, 0.08, 0.35)
halos.attributes.tint.setXYZ(1, 0.04, 0.45, 1)
halos.attributes.tint.setXYZ(2, 1, 0.75, 0.4)
halos.attributes.size.setXYZ(0, 0.36, 0.36, 0.12)
const haloGlow = glow(0, 0.7)
const paintwork = gloss({ emissive: '#ffe9c8', emissiveIntensity: 0.15 })

export default function Entangled() {
  const spins = useRef<(Group | null)[]>([]), rings = useRef<(Group | null)[]>([]), haze = useRef<Group>(null!)
  useAnim((t) => {
    link.uniforms.phase.value = t * 0.6
    for (const k of [0, 1]) {
      // Same axis for both, opposite directions.
      spins.current[k]!.rotation.set(0.5 * Math.sin(t * 0.7), 0, t * 0.8 + k * Math.PI)
      rings.current[k]!.rotation.set(1.1 + 0.2 * Math.sin(t * 0.5), t * 0.5 * (k ? -1 : 1), 0.4 * (k ? -1 : 1))
    }
    haze.current.rotation.x = t * 0.25
  }, 0.4)
  return (
    <Turn sway={0.35} yaw={0.1} speed={0.2} tilt={0.25}>
      <group rotation-z={0.22}>
        <mesh geometry={braid} material={link} />
        <group ref={haze}><Dots geometry={dust} material={dustGlow} /></group>
        <Dots geometry={halos} material={haloGlow} />
        {[-X, X].map((x, k) => (
          <group key={k} position-x={x}>
            <mesh geometry={core} material={cores[k]} />
            <group ref={(g) => { spins.current[k] = g }}><mesh geometry={arrow} material={paintwork} /></group>
            <group ref={(g) => { rings.current[k] = g }}><mesh geometry={hoops[k]} material={paintwork} /></group>
            <mesh geometry={shell} material={shells[k]} />
          </group>
        ))}
      </group>
    </Turn>
  )
}
