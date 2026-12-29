import { useRef } from 'react'
import { CylinderGeometry, Group, Mesh, TorusGeometry } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { Dots, INK, TAU, Turn, dots, flow, glass, gloss, glow, lettering, merge, paint, rod, smooth, sweep, useAnim, v3 } from './shared/matter'

// A bar magnet slides through a coil. The current is minus the rate of change of flux, so it reverses.
const TURNS = 9, R = 0.27, LENGTH = 0.66, AXIS_Y = 0.2, SWING = 0.46, RATE = 1.5

/** d(flux)/dx for a dipole pointing along +x at distance x from the coil's centre, summed over the turns. */
function fluxSlope(x: number) {
  let sum = 0
  for (let i = 0; i < TURNS; i++) {
    const d = x - ((i / (TURNS - 1)) - 0.5) * LENGTH
    sum += (-3 * R * R * d) / (d * d + R * R) ** 2.5
  }
  return sum
}
const PEAK = Math.max(...Array.from({ length: 200 }, (_, i) => {
  const a = (i / 200) * TAU
  return Math.abs(fluxSlope(SWING * Math.sin(a)) * Math.cos(a))
}))

const helix = Array.from({ length: TURNS * 26 + 1 }, (_, i) => {
  const a = (i / 26) * TAU + Math.PI
  // Winding from +y towards +z as x grows is right-handed about +x.
  return v3((i / (TURNS * 26) - 0.5) * LENGTH, AXIS_Y + R * Math.cos(a), R * Math.sin(a))
})
const lead = (s: number) => smooth([v3(s * LENGTH / 2, AXIS_Y - R, 0), v3(s * 0.38, -0.2, 0.0), v3(s * 0.42, -0.42, 0.02), v3(s * 0.2, -0.55, 0.05)], 20)
const wire = [...lead(-1).reverse(), ...helix.slice(1, -1), ...lead(1)]

const tube = new CylinderGeometry(R - 0.03, R - 0.03, LENGTH + 0.14, 48, 1, true).rotateZ(Math.PI / 2).translate(0, AXIS_Y, 0)
const ringX = (x: number) => new TorusGeometry(R - 0.01, 0.026, 12, 48).rotateY(Math.PI / 2).translate(x, AXIS_Y, 0)
const dialArc = Array.from({ length: 24 }, (_, i) => {
  const a = Math.PI * (0.2 + (0.6 * i) / 23)
  return v3(0.19 * Math.cos(a), 0.19 * Math.sin(a))
})
const PIVOT = [0, -0.69, 0.115] as const
const rig = merge([
  paint(sweep(wire, 0.023, INK.copper, 8), INK.copper),
  ...[-1, 1].map((s) => paint(ringX(s * (LENGTH / 2 + 0.07)), INK.gold)),
  ...[-1, 1].flatMap((s) => [
    paint(rod(v3(s * (LENGTH / 2 + 0.07), AXIS_Y - R, 0), v3(s * 0.4, -0.74, -0.1), 0.022), INK.steel),
  ]),
  paint(new RoundedBoxGeometry(1.0, 0.055, 0.42, 2, 0.022).translate(0, -0.77, 0), INK.night),
  paint(new RoundedBoxGeometry(1.02, 0.018, 0.44, 1, 0.008).translate(0, -0.745, 0), INK.gold),
  paint(new RoundedBoxGeometry(0.5, 0.31, 0.16, 3, 0.05).translate(0, -0.585, 0.02), INK.violet),
  paint(new RoundedBoxGeometry(0.44, 0.25, 0.02, 3, 0.009).translate(0, -0.585, 0.098), INK.cream),
  ...[0.2, 0.35, 0.5, 0.65, 0.8].map((k) => {
    const dir = v3(Math.cos(k * Math.PI), Math.sin(k * Math.PI))
    return paint(rod(dir.clone().multiplyScalar(0.165), dir.clone().multiplyScalar(0.2), 0.006, 6).translate(...PIVOT), INK.night)
  }),
  paint(sweep(dialArc, 0.005, INK.night), INK.night).translate(...PIVOT),
])
const needle = merge([
  paint(rod(v3(0, 0, 0), v3(0, 0.17, 0), 0.008), INK.coral),
  paint(new CylinderGeometry(0.026, 0.026, 0.02, 20).rotateX(Math.PI / 2), INK.night),
])

const half = (s: number, color: string) => paint(new RoundedBoxGeometry(0.27, 0.17, 0.17, 3, 0.022).translate(s * 0.132, 0, 0), color)
const magnet = merge([
  half(1, '#ff2d45'), half(-1, '#2475ff'),
  ...[0, 1, 2, 3].flatMap((k) => ['N', 'S'].map((c, i) =>
    lettering(c, 0.1, INK.cream, 0.1).translate(i ? -0.18 : 0.18, 0, 0.087).rotateX((k * Math.PI) / 2))),
])

const pulses = sweep(wire, 0.027, '#ffe27a', 8)
const current = flow({ base: 0, gain: 2, freq: 5, comet: false, sharp: 9 })
const paintwork = gloss()
const pane = glass('#6fc0ff', { body: 0.05, edge: 0.45 })
const aura = dots(1, '#ffb52e', 0.5)
const auraGlow = glow(0, 0)
aura.attributes.offset.setXYZ(0, 0, AXIS_Y, 0)

export default function Coil() {
  const magnetRef = useRef<Mesh>(null!), needleRef = useRef<Group>(null!)
  useAnim((t, dt) => {
    const x = SWING * Math.sin(t * RATE)
    magnetRef.current.position.x = x
    const emf = -fluxSlope(x) * Math.cos(t * RATE) / PEAK
    needleRef.current.rotation.z = -emf * 0.9
    current.uniforms.phase.value += emf * dt * 5
    current.uniforms.k.value.y = 2.4 * Math.min(1, Math.abs(emf) * 2.2)
    auraGlow.uniforms.k.value.y = 0.35 * Math.abs(emf)
  }, 0.45)
  return (
    <Turn sway={0.4} yaw={-0.35} speed={0.2} tilt={0.22}>
      <mesh geometry={rig} material={paintwork} />
      <group ref={needleRef} position={[PIVOT[0], PIVOT[1], PIVOT[2] + 0.01]}><mesh geometry={needle} material={paintwork} /></group>
      <mesh ref={magnetRef} geometry={magnet} material={paintwork} position-y={AXIS_Y} />
      <mesh geometry={pulses} material={current} />
      <Dots geometry={aura} material={auraGlow} />
      <mesh geometry={tube} material={pane} />
    </Turn>
  )
}
