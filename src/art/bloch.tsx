import { useRef } from 'react'
import { Group, LatheGeometry, SphereGeometry, TorusGeometry, Vector2 } from 'three'
import { Dots, INK, TAU, Turn, cone, dots, flow, glass, gloss, glow, lettering, merge, paint, rod, sweep, useAnim, v3 } from './shared/matter'

// A spin state precessing about the z axis (drawn upwards), with |0> at the north pole and |1> at the south.
const R = 0.68, THETA = 0.95

const ring = (r: number, y: number, thick: number, color: string) => paint(new TorusGeometry(r, thick, 8, 80).rotateX(Math.PI / 2).translate(0, y, 0), color)
const frame = merge([
  ring(R, 0, 0.013, INK.gold),
  ...[-0.5, 0.5].map((k) => ring(R * Math.cos(k), R * Math.sin(k), 0.004, '#7f9bff')),
  ...[0, 1, 2, 3].map((i) => paint(new TorusGeometry(R, i % 2 ? 0.004 : 0.007, 8, 80).rotateY((i * Math.PI) / 4), i % 2 ? '#7f9bff' : INK.violet)),
  // Axes: x coral, y mint, z sky.
  paint(rod(v3(-R, 0, 0), v3(R, 0, 0), 0.007), INK.coral), paint(cone(v3(R + 0.055, 0, 0), v3(1, 0, 0), 0.032, 0.09, 16), INK.coral),
  paint(rod(v3(0, 0, R), v3(0, 0, -R), 0.007), INK.mint), paint(cone(v3(0, 0, -R - 0.055), v3(0, 0, -1), 0.032, 0.09, 16), INK.mint),
  paint(rod(v3(0, -R, 0), v3(0, R, 0), 0.007), INK.sky), paint(cone(v3(0, R + 0.045, 0), v3(0, 1, 0), 0.032, 0.09, 16), INK.sky),
  paint(new SphereGeometry(0.034, 20, 14).translate(0, -R, 0), INK.sky),
  paint(new SphereGeometry(0.045, 24, 16), INK.cream),
])
const kets = merge([lettering('|0>', 0.12, INK.cream, 0.1).translate(0.2, R + 0.09, 0), lettering('|1>', 0.12, INK.cream, 0.1).translate(0.24, -R - 0.02, 0.36)])

const LENGTH = R - 0.02
const arrow = merge([
  paint(new LatheGeometry([[0, 0], [0.02, 0], [0.026, LENGTH - 0.17], [0.075, LENGTH - 0.185], [0.05, LENGTH - 0.1], [0, LENGTH]].map(([x, y]) => new Vector2(x, y)), 28), '#ff9d1f'),
]).rotateZ(-THETA)
const tip = v3(R * Math.sin(THETA), R * Math.cos(THETA))

// The tip's path, with a tail that follows it round.
const path = sweep(Array.from({ length: 97 }, (_, i) => v3(tip.x * Math.cos((i / 96) * TAU), tip.y, -tip.x * Math.sin((i / 96) * TAU))), 0.013, '#ff8a2a', 8)
const lap = path.attributes.along.array.at(-1)!
path.attributes.along.array.forEach((d, k, a) => { a[k] = d / lap })
const trail = flow({ base: 0.12, gain: 1.8, freq: 1, sharp: 4 })
const spark = dots(1, '#ffa53a', 0.14)
spark.attributes.offset.setXYZ(0, tip.x, tip.y, 0)
const sparkGlow = glow(1)
// Projection onto the equator: the part that carries the phase.
const shadow = merge([paint(rod(v3(0, 0.004, 0), v3(tip.x, 0.004, 0), 0.008, 6), INK.pink), ...Array.from({ length: 7 }, (_, i) =>
  paint(rod(v3(tip.x, (tip.y * (i + 0.2)) / 7.4), v3(tip.x, (tip.y * (i + 0.6)) / 7.4), 0.0045, 6), INK.pink))])

const ball = new SphereGeometry(R - 0.004, 56, 40)
const pane = glass('#4a5cff', { rim: '#8fd0ff', body: 0.1, edge: 0.6, power: 2.4 })
const paintwork = gloss()
const bright = gloss({ emissive: '#ff7a1f', emissiveIntensity: 0.35 })

export default function Bloch() {
  const state = useRef<Group>(null!)
  useAnim((t) => {
    // Spin-up precesses anticlockwise about +z when seen from above.
    state.current.rotation.y = t * 0.9
    trail.uniforms.phase.value = (t * 0.9) / TAU
  }, 0.6)
  return (
    <Turn sway={0.35} yaw={0.45} speed={0.18} tilt={0.3}>
      <mesh geometry={frame} material={paintwork} />
      <mesh geometry={kets} material={paintwork} rotation-y={-0.45} />
      <mesh geometry={path} material={trail} />
      <group ref={state}>
        <mesh geometry={arrow} material={bright} />
        <mesh geometry={shadow} material={paintwork} />
        <Dots geometry={spark} material={sparkGlow} />
      </group>
      <mesh geometry={ball} material={pane} />
    </Turn>
  )
}
