import { CylinderGeometry, LatheGeometry, MeshStandardMaterial, TorusGeometry, Vector2, type Vector3 } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { Dots, INK, TAU, Turn, dots, flow, glass, gloss, glow, merge, paint, rod, smooth, sweep, useAnim, v3 } from './shared/matter'

// Battery, resistor, inductor and bulb in one loop, with a capacitor across the bulb.
// In the steady state shown, charge flows round the loop but none passes through the capacitor.
const X = 0.56, Z = 0.36, LIFT = 0.03

const lathe = (profile: number[][], sides = 32) => new LatheGeometry(profile.map(([x, y]) => new Vector2(x, y)), sides)

// Conventional current: out of the battery's + end (right), up the right side, back along the far edge.
const corner = (cx: number, cz: number, from: number): Vector3[] => Array.from({ length: 7 }, (_, i) => {
  const a = ((from - i * 15) * Math.PI) / 180
  return v3(cx + 0.09 * Math.cos(a), LIFT, cz + 0.09 * Math.sin(a))
})
const straight = (a: Vector3, b: Vector3) => Array.from({ length: 10 }, (_, i) => a.clone().lerp(b, (i + 0.5) / 10))
const path: Vector3[] = []
for (const c of [corner(X - 0.09, Z - 0.09, 90), corner(X - 0.09, -Z + 0.09, 0), corner(-X + 0.09, -Z + 0.09, -90), corner(-X + 0.09, Z - 0.09, -180)]) {
  if (path.length) path.push(...straight(path[path.length - 1], c[0]))
  path.push(...c)
}
path.push(...straight(path[path.length - 1], path[0]), path[0].clone())

const BULB = [0.02, -Z] as const
const branch = [v3(X, LIFT, -0.1), v3(0.16, LIFT, -0.1)]
const pad = (x: number, z: number) => paint(new CylinderGeometry(0.036, 0.04, 0.03, 20).translate(x, LIFT, z), INK.gold)

const coilWire = Array.from({ length: 141 }, (_, i) => {
  const a = (i / 20) * TAU
  return v3(X + 0.062 * Math.sin(a), 0.1 - 0.062 * Math.cos(a), 0.0 + 0.15 - (0.2 * i) / 140 + 0.0)
})
const bands = ['#7a3b1e', '#111111', '#ff3a3a', '#f2b04a']
const resistor = [
  paint(lathe([[0, -0.15], [0.05, -0.15], [0.066, -0.125], [0.066, -0.09], [0.05, -0.07], [0.05, 0.07], [0.066, 0.09], [0.066, 0.125], [0.05, 0.15], [0, 0.15]]), '#ffd9a0'),
  ...bands.map((c, i) => {
    const y = [-0.105, -0.035, 0.03, 0.105][i], r = i % 3 ? 0.0525 : 0.0685
    return paint(new CylinderGeometry(r, r, 0.026, 32).translate(0, y, 0), c)
  }),
].map((g) => g.rotateX(Math.PI / 2).translate(-X, 0.085, 0))

const battery = [
  paint(lathe([[0, -0.25], [0.1, -0.25], [0.112, -0.235], [0.112, 0.08], [0, 0.08]], 40), INK.night),
  paint(lathe([[0.112, 0.08], [0.112, 0.225], [0.1, 0.24], [0.04, 0.24]], 40), INK.amber),
  paint(new CylinderGeometry(0.04, 0.04, 0.04, 24).translate(0, 0.255, 0), INK.steel),
  paint(new CylinderGeometry(0.114, 0.114, 0.016, 40).translate(0, 0.08, 0), INK.cream),
].map((g) => g.rotateZ(-Math.PI / 2).translate(0, 0.135, Z))
const sign = [
  paint(new RoundedBoxGeometry(0.075, 0.018, 0.02, 1, 0.005).translate(0.155, 0.185, Z + 0.1), INK.night),
  paint(new RoundedBoxGeometry(0.018, 0.075, 0.02, 1, 0.005).translate(0.155, 0.185, Z + 0.1), INK.night),
  paint(new RoundedBoxGeometry(0.075, 0.018, 0.02, 1, 0.005).translate(-0.16, 0.185, Z + 0.1), INK.cream),
]

const capacitor = [
  paint(lathe([[0, 0], [0.085, 0], [0.09, 0.012], [0.09, 0.03], [0.083, 0.04], [0.09, 0.05], [0.09, 0.225], [0.08, 0.24], [0, 0.24]], 36), INK.violet),
  paint(new CylinderGeometry(0.076, 0.076, 0.008, 36).translate(0, 0.242, 0), INK.steel),
  paint(new RoundedBoxGeometry(0.035, 0.18, 0.02, 1, 0.005).translate(0, 0.135, 0.083), INK.cream),
].map((g) => g.translate(0.33, 0.045, -0.1))

const board = merge([
  paint(new RoundedBoxGeometry(1.42, 0.06, 1.02, 3, 0.028).translate(0, -0.03, 0), '#12806a'),
  paint(new RoundedBoxGeometry(1.45, 0.03, 1.05, 2, 0.014).translate(0, -0.055, 0), INK.gold),
  ...[-1, 1].flatMap((x) => [-1, 1].map((z) => paint(new TorusGeometry(0.028, 0.01, 8, 20).rotateX(Math.PI / 2).translate(x * 0.655, 0.002, z * 0.455), INK.gold))),
  ...[[-0.2, 0.08], [-0.2, 0.0], [-0.2, -0.08]].map(([x, z], i) => paint(sweep([v3(x - 0.16, 0.003, z), v3(x, 0.003, z), v3(x + 0.05 + i * 0.03, 0.003, z + 0.05 * (1 - i))], 0.006, '', 5), '#35c79c')),
  paint(sweep(path, 0.017, INK.copper, 8), INK.copper),
  paint(sweep([branch[0], branch[1]], 0.017, INK.copper, 8), INK.copper),
  paint(sweep(smooth([v3(0.16, LIFT, -0.1), v3(-0.12, LIFT, -0.1), v3(-0.18, LIFT, -0.16), v3(-0.18, LIFT, -Z)], 24), 0.017, INK.copper, 8), INK.copper),
  pad(X, -0.1), pad(-0.18, -Z), pad(-X, 0.19), pad(-X, -0.19), pad(X, 0.17), pad(X, -0.07),
  paint(sweep(coilWire, 0.013, '#ff9a5c', 7), '#ff8a4a'),
  paint(rod(v3(X, 0.1, 0.16), v3(X, 0.1, -0.06), 0.032), INK.night),
  ...resistor, ...battery, ...sign, ...capacitor,
  paint(lathe([[0, 0], [0.09, 0], [0.09, 0.03], [0.062, 0.045], [0.066, 0.06], [0.058, 0.07], [0.066, 0.08], [0.058, 0.09], [0.066, 0.1], [0.058, 0.11], [0.064, 0.125], [0, 0.125]], 32).translate(BULB[0], 0, BULB[1]), INK.steel),
  paint(rod(v3(BULB[0] - 0.02, 0.12, BULB[1]), v3(BULB[0] - 0.045, 0.25, BULB[1]), 0.005, 6), INK.cream),
  paint(rod(v3(BULB[0] + 0.02, 0.12, BULB[1]), v3(BULB[0] + 0.045, 0.25, BULB[1]), 0.005, 6), INK.cream),
])

const filament = sweep(Array.from({ length: 61 }, (_, i) => {
  const a = (i / 10) * TAU
  return v3(BULB[0] - 0.045 + (0.09 * i) / 60, 0.25 + 0.013 * Math.cos(a), BULB[1] + 0.013 * Math.sin(a))
}), 0.0055, INK.amber, 6)
const hot = new MeshStandardMaterial({ color: '#fff0c0', emissive: '#ffc860', emissiveIntensity: 2.5 })
const envelope = lathe([[0.06, 0.12], [0.066, 0.15], [0.1, 0.2], [0.122, 0.26], [0.117, 0.32], [0.088, 0.37], [0.045, 0.395], [0, 0.402]], 40).translate(BULB[0], 0, BULB[1])
const pane = glass('#ffd98a', { rim: '#fff3d6', body: 0.12, edge: 0.7 })
const shine = dots(2, '#ffb84d')
shine.attributes.offset.setXYZ(0, BULB[0], 0.26, BULB[1])
shine.attributes.offset.setXYZ(1, BULB[0], 0.26, BULB[1])
shine.attributes.size.setX(1, 0.11)
const shineGlow = glow(0.25)

const charge = sweep(path, 0.022, '#7dffe0', 8)
const current = flow({ base: 0.05, gain: 2.2, freq: 6, comet: false, sharp: 9 })
const paintwork = gloss()

export default function Circuit() {
  useAnim((t) => {
    current.uniforms.phase.value = t * 1.6
    shine.attributes.size.setX(0, 0.3 + 0.015 * Math.sin(t * 9) * Math.sin(t * 2.3))
    shine.attributes.size.needsUpdate = true
  }, 1)
  return (
    <group rotation-x={0.72}>
      <Turn sway={0.35} yaw={-0.25} speed={0.22}>
        <group position-y={-0.08}>
          <mesh geometry={board} material={paintwork} />
          <mesh geometry={charge} material={current} />
          <mesh geometry={filament} material={hot} />
          <Dots geometry={shine} material={shineGlow} />
          <mesh geometry={envelope} material={pane} />
        </group>
      </Turn>
    </group>
  )
}
