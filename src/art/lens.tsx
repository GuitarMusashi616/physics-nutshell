import { CylinderGeometry, LatheGeometry, TorusGeometry, Vector2 } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { Dots, INK, TAU, Turn, flow, glass, gloss, glow, lights, merge, paint, ramp, rod, sweep, useAnim, v3 } from './shared/matter'

// Parallel rays meet a converging lens and all cross at its focus.
const LENS_X = -0.22, APERTURE = 0.46, THICK = 0.13, FOCUS_X = 0.5, END_X = 0.86

/** Half-thickness of the lens at distance r from its axis (a spherical surface). */
const curve = (APERTURE ** 2 + THICK ** 2) / (2 * THICK)
const bulge = (r: number) => Math.sqrt(curve ** 2 - r ** 2) - (curve - THICK)

const COLORS = [INK.cream, '#ffd34f', '#ff8a3c', '#ff4f8a']
const rings = [[0, 1], [0.13, 6], [0.26, 10], [0.39, 14]]
const rays = merge(rings.flatMap(([r, count], ring) => Array.from({ length: count }, (_, i) => {
  const a = (i / count) * TAU + ring * 0.26
  const at = (x: number, radius: number) => v3(x, radius * Math.cos(a), radius * Math.sin(a))
  const inX = LENS_X - bulge(r)
  // Bends at both surfaces: inside the glass the ray already leans a little towards the axis.
  const outR = r * 0.93, outX = LENS_X + bulge(outR)
  const line = (from: [number, number], to: [number, number], n: number) =>
    Array.from({ length: n }, (_, k) => at(from[0] + ((to[0] - from[0]) * k) / n, from[1] + ((to[1] - from[1]) * k) / n))
  const past = (-outR * (END_X - FOCUS_X)) / (FOCUS_X - outX)
  const startX = -Math.sqrt(0.93 ** 2 - r * r)
  const points = [
    ...line([startX, r], [inX, r], 5), ...line([inX, r], [outX, outR], 2),
    ...line([outX, outR], [FOCUS_X, 0], 8), ...line([FOCUS_X, 0], [END_X, past], 4), at(END_X, past),
  ]
  const g = sweep(points, 0.0095, ramp([COLORS[ring], COLORS[ring]], 0.12, 0.12), 5)
  // Phase is counted from a shared plane, so the pulses arrive as flat wavefronts.
  g.attributes.along.array.forEach((d, k, arr) => { arr[k] = d + startX })
  return g
})))

const half = Array.from({ length: 15 }, (_, i) => (i / 14) * APERTURE)
const lensBody = new LatheGeometry([
  ...half.map((r) => new Vector2(r, -bulge(r))),
  ...half.toReversed().map((r) => new Vector2(r, bulge(r))),
], 64).rotateZ(-Math.PI / 2).translate(LENS_X, 0, 0)

const mount = merge([
  paint(new TorusGeometry(APERTURE + 0.025, 0.036, 14, 72).rotateY(Math.PI / 2).translate(LENS_X, 0, 0), INK.gold),
  ...[-1, 1].map((s) => paint(new TorusGeometry(APERTURE + 0.025, 0.014, 8, 72).rotateY(Math.PI / 2).translate(LENS_X + s * 0.038, 0, 0), INK.violet)),
  ...Array.from({ length: 12 }, (_, i) => paint(new CylinderGeometry(0.013, 0.013, 0.09, 8).rotateZ(Math.PI / 2)
    .translate(LENS_X, (APERTURE + 0.055) * Math.cos((i * TAU) / 12), (APERTURE + 0.055) * Math.sin((i * TAU) / 12)), INK.cream)),
  paint(rod(v3(LENS_X, -APERTURE - 0.05, 0), v3(LENS_X, -0.66, 0), 0.036), INK.steel),
  paint(new CylinderGeometry(0.06, 0.06, 0.08, 24).translate(LENS_X, -0.6, 0), INK.gold),
  paint(new RoundedBoxGeometry(0.2, 0.06, 0.24, 2, 0.02).translate(LENS_X, -0.68, 0), INK.violet),
  paint(new RoundedBoxGeometry(1.1, 0.045, 0.14, 2, 0.018).translate(0.05, -0.725, 0), INK.navy),
  ...Array.from({ length: 11 }, (_, i) => paint(new RoundedBoxGeometry(0.009, 0.012, i % 5 ? 0.06 : 0.11, 1, 0.003).translate(-0.45 + i * 0.1, -0.7, 0), INK.gold)),
  paint(rod(v3(FOCUS_X, -0.7, 0), v3(FOCUS_X, -0.5, 0), 0.02), INK.steel),
  paint(new LatheGeometry([[0, 0], [0.045, 0], [0, 0.11]].map(([x, y]) => new Vector2(x, y)), 20).translate(FOCUS_X, -0.5, 0), INK.coral),
])

const paintwork = gloss()
const crystal = glass('#69c8ff', { body: 0.16, edge: 0.6, power: 1.7 })
const light = flow({ base: 0.5, gain: 1.1, freq: 3.2, sharp: 5 })
const spark = lights([[FOCUS_X, 0, 0, 0.2, '#ffb45c'], [FOCUS_X, 0, 0, 0.07, '#ffffff']])
const flare = glow(0.7)

export default function Lens() {
  useAnim((t) => {
    light.uniforms.phase.value = t * 1.1
    spark.attributes.size.setX(0, 0.2 + 0.03 * Math.sin(t * 1.1 * Math.PI * 2))
    spark.attributes.size.needsUpdate = true
  }, 1)
  return (
    <Turn sway={0.35} yaw={-0.42} speed={0.22} tilt={0.16}>
      <group position-y={0.08}>
        <mesh geometry={mount} material={paintwork} />
        <mesh geometry={rays} material={light} />
        <Dots geometry={spark} material={flare} />
        <mesh geometry={lensBody} material={crystal} />
      </group>
    </Turn>
  )
}
