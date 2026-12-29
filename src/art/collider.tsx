import { BoxGeometry, CylinderGeometry, ExtrudeGeometry, Path, Shape } from 'three'
import { Dots, INK, TAU, Turn, dots, flow, gloss, glow, lights, merge, paint, ramp, rng, sweep, useAnim, v3 } from './shared/matter'

// A detector seen along the beam. The magnetic field points along the beam, so charged tracks curve,
// positive one way and negative the other, and slow ones curve most.
const annulus = (rIn: number, rOut: number, depth: number, z: number, from = 0, to = TAU) => {
  const s = new Shape()
  s.absarc(0, 0, rOut, from, to, false)
  if (to - from >= TAU) {
    const holePath = new Path()
    holePath.absarc(0, 0, rIn, 0, TAU, true)
    s.holes.push(holePath)
  } else s.absarc(0, 0, rIn, to, from, true)
  return new ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: from || to < TAU ? 5 : 72 }).translate(0, 0, z)
}
const wedges = (n: number, rIn: number, rOut: number, depth: number, z: number, colors: string[], gap = 0.02) =>
  Array.from({ length: n }, (_, i) => paint(annulus(rIn, rOut, depth, z, (i / n) * TAU + gap / rOut, ((i + 1) / n) * TAU - gap / rOut), colors[i % colors.length]))

const TRACKER = 0.44, ECAL = 0.56, HCAL = 0.7, OUTER = 0.92
const detector = merge([
  // Silicon tracker: thin rings of sensors.
  ...[0.13, 0.22, 0.32].flatMap((r, k) => Array.from({ length: 12 + k * 6 }, (_, i) => {
    const n = 12 + k * 6, a = (i / n) * TAU
    return paint(new BoxGeometry(0.008, (TAU * r * 0.82) / n, 0.3).rotateZ(a + 0.12).translate(r * Math.cos(a), r * Math.sin(a), -0.17), '#3a57c8')
  })),
  paint(annulus(TRACKER, TRACKER + 0.018, 0.42, -0.3), INK.steel),
  ...wedges(36, TRACKER + 0.028, ECAL, 0.38, -0.29, ['#12c795', '#0fa880'], 0.005),
  ...wedges(24, ECAL + 0.014, HCAL, 0.34, -0.28, ['#ffae2b', '#f0921c'], 0.006),
  paint(annulus(HCAL + 0.012, HCAL + 0.04, 0.38, -0.29), '#cfdaf2'),
  // Iron yoke with muon chambers between its plates.
  ...wedges(12, HCAL + 0.055, HCAL + 0.1, 0.3, -0.27, ['#d63350'], 0.012),
  ...wedges(12, HCAL + 0.112, HCAL + 0.135, 0.34, -0.28, [INK.sky], 0.03),
  ...wedges(12, HCAL + 0.147, OUTER, 0.3, -0.27, ['#b8264a'], 0.012),
  paint(new CylinderGeometry(0.026, 0.026, 0.3, 24, 1, true).rotateX(Math.PI / 2).translate(0, 0, -0.18), INK.gold),
])

const random = rng(26)
const tracks = [], hits: [number, number, number, number, string][] = [], towers = []
const COUNT = 26
for (let i = 0; i < COUNT; i++) {
  // Two back-to-back jets, plus a few particles everywhere.
  const jet = i < 9 ? 0.7 : i < 18 ? 0.7 + Math.PI : 0
  const a = i < 18 ? jet + (random() - 0.5) * 0.7 : random() * TAU
  const muon = i === 18 || i === 19
  const charge = i % 2 ? 1 : -1
  const angle = muon ? 2.35 + (i - 18) * Math.PI : a
  const bend = muon ? 0.6 : 0.6 + 3.4 * random() ** 2 // 1 / radius, inversely proportional to momentum
  const reach = muon ? OUTER + 0.03 : ECAL - 0.05
  const slope = (random() - 0.5) * 0.12
  const line = []
  for (let s = 0; s <= 1.6; s += 0.02) {
    // Arc length s along a circle of curvature `bend`, starting at the centre.
    const phi = s * bend, x = Math.sin(phi) / bend, y = (charge * (1 - Math.cos(phi))) / bend
    const p = v3(x * Math.cos(angle) - y * Math.sin(angle), x * Math.sin(angle) + y * Math.cos(angle), 0.05 + 0.09 * Math.min(1, s * 2) + s * slope)
    if (Math.hypot(p.x, p.y) > reach) break
    line.push(p)
  }
  const color = muon ? '#ff4f7a' : charge > 0 ? '#ffb53a' : '#43c8ff'
  tracks.push(sweep(line, muon ? 0.012 : 0.0075, ramp(['#ffffff', color, color]), 6))
  const end = line[line.length - 1]
  if (muon) continue
  // Energy left in the calorimeter, as a bar along the track's direction.
  const out = Math.atan2(end.y, end.x), energy = 0.04 + 0.16 / (1 + bend)
  hits.push([end.x, end.y, end.z, 0.055, color])
  towers.push(paint(new BoxGeometry(energy, 0.035, 0.035).translate(energy / 2, 0, 0).rotateZ(out).translate(end.x, end.y, 0.115), color))
}
const rays = merge(tracks), bars = merge(towers)
const light = flow({ base: 0.65, gain: 1.6, freq: 1.5, sharp: 4 })
const barPaint = gloss({ emissive: '#ffffff', emissiveIntensity: 0.18 })
const hitLights = lights([...hits, [0, 0, 0.06, 0.16, '#fff0c8']])
const hitGlow = glow(0.35)
const paintwork = gloss()
const protons = dots(2, '#fff2cc', 0.05)

export default function Collider() {
  useAnim((t) => {
    // Bunches cross once per pulse of light.
    const u = (t * 0.75) % 1
    light.uniforms.phase.value = u
    hitLights.attributes.size.setX(hits.length, 0.13 + 0.14 * Math.exp(-u * 6))
    hitLights.attributes.size.needsUpdate = true
    const z = 0.8 * (1 - u)
    protons.attributes.offset.setXYZ(0, 0, 0, z)
    protons.attributes.offset.setXYZ(1, 0, 0, -z)
    protons.attributes.offset.needsUpdate = true
  }, 0.5)
  return (
    <Turn sway={0.42} yaw={0.3} speed={0.2} tilt={0.15}>
      <mesh geometry={detector} material={paintwork} />
      <mesh geometry={bars} material={barPaint} />
      <mesh geometry={rays} material={light} />
      <Dots geometry={hitLights} material={hitGlow} />
      <Dots geometry={protons} material={hitGlow} />
    </Turn>
  )
}
