import { useRef } from 'react'
import { BoxGeometry, CylinderGeometry, InstancedMesh, LatheGeometry, MeshStandardMaterial, SphereGeometry, TorusGeometry, Vector2 } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { Dots, INK, TAU, Turn, charged, dots, glass, gloss, glow, merge, paint, place, rng, rod, smooth, sweep, useAnim, v3 } from './shared/matter'

// A Daniell cell. Zinc (left, anode) dissolves and gives up electrons; they cross the wire, light the bulb and
// plate copper out of the blue solution at the cathode (right). The salt bridge keeps both sides neutral.
const X = 0.37, R = 0.27, BOTTOM = -0.66, LEVEL = -0.14, RIM = 0.0
const PLATE = 0.12, TOP = 0.26

const lathe = (profile: number[][], x: number, sides = 48) =>
  new LatheGeometry(profile.map(([r, y]) => new Vector2(r, y)), sides).translate(x, 0, 0)
const ring = (x: number, r: number, y: number, thick: number) => new TorusGeometry(r, thick, 8, 48).rotateX(Math.PI / 2).translate(x, y, 0)
const sides = [-1, 1]
const beakers = merge(sides.map((s) => paint(lathe([[0, BOTTOM], [R - 0.03, BOTTOM], [R, BOTTOM + 0.03], [R, RIM - 0.02], [R + 0.015, RIM]], s * X), INK.sky)))
const solution = (s: number) => lathe([[0, BOTTOM + 0.012], [R - 0.035, BOTTOM + 0.012], [R - 0.014, BOTTOM + 0.035], [R - 0.014, LEVEL], [0, LEVEL]], s * X)
const solutions = [solution(-1), solution(1)]
const fluids = [glass('#8f9dff', { rim: '#d5dcff', body: 0.16, edge: 0.3 }), glass('#0a6cff', { rim: '#3fc0ff', body: 0.34, edge: 0.35 })]

const bridgePath = smooth([v3(-0.2, -0.4), v3(-0.19, -0.1), v3(-0.15, 0.09), v3(0, 0.15), v3(0.15, 0.09), v3(0.19, -0.1), v3(0.2, -0.4)], 40)
const bridge = paint(sweep(bridgePath, 0.042, '', 16), INK.amber)
const bridgeGlass = gloss({ transparent: true, opacity: 0.75, emissive: '#ff9a1f', emissiveIntensity: 0.25 })

const plateX = X + PLATE
const wire = smooth([
  v3(-plateX, TOP - 0.02), v3(-plateX, 0.42), v3(-plateX + 0.12, 0.54), v3(-0.16, 0.56), v3(-0.05, 0.575),
  v3(0.05, 0.575), v3(0.16, 0.56), v3(plateX - 0.12, 0.54), v3(plateX, 0.42), v3(plateX, TOP - 0.02),
], 120)
const metal = merge([
  paint(new RoundedBoxGeometry(0.16, TOP + 0.52, 0.05, 2, 0.014).translate(-plateX, (TOP - 0.52) / 2, 0), '#a9b7d2'),
  paint(new RoundedBoxGeometry(0.16, TOP + 0.52, 0.05, 2, 0.014).translate(plateX, (TOP - 0.52) / 2, 0), '#ff7d3c'),
  ...sides.map((s) => paint(new RoundedBoxGeometry(0.12, 0.085, 0.1, 2, 0.02).translate(s * plateX, TOP - 0.01, 0), s < 0 ? INK.night : INK.coral)),
  paint(sweep(wire, 0.014, '', 8), INK.navy),
  // Minus on the zinc clip, plus on the copper clip.
  paint(new BoxGeometry(0.045, 0.011, 0.012).translate(-plateX, TOP - 0.01, 0.052), INK.cream),
  paint(new BoxGeometry(0.045, 0.011, 0.012).translate(plateX, TOP - 0.01, 0.052), INK.cream),
  paint(new BoxGeometry(0.011, 0.045, 0.012).translate(plateX, TOP - 0.01, 0.052), INK.cream),
  ...sides.flatMap((s) => [
    paint(ring(s * X, R + 0.012, RIM, 0.012), '#d6efff'),
    paint(new CylinderGeometry(R + 0.02, R + 0.03, 0.04, 48).translate(s * X, BOTTOM - 0.025, 0), INK.navy),
    paint(ring(s * X, R + 0.028, BOTTOM - 0.03, 0.01), INK.gold),
  ]),
  paint(new CylinderGeometry(0.052, 0.045, 0.07, 28).translate(0, 0.585, 0), INK.gold),
  ...[0.57, 0.59, 0.61].map((y) => paint(ring(0, 0.052, y, 0.006), INK.steel)),
  paint(rod(v3(-0.015, 0.62), v3(-0.03, 0.73), 0.004, 6), INK.cream),
  paint(rod(v3(0.015, 0.62), v3(0.03, 0.73), 0.004, 6), INK.cream),
])
const filament = sweep(Array.from({ length: 41 }, (_, i) => v3(-0.03 + (0.06 * i) / 40, 0.73 + 0.009 * Math.cos((i / 8) * TAU), 0.009 * Math.sin((i / 8) * TAU))), 0.004, '#ffffff')
const hot = new MeshStandardMaterial({ color: '#fff0c0', emissive: '#ffc860', emissiveIntensity: 2.5 })
const bulb = lathe([[0.05, 0.62], [0.06, 0.65], [0.1, 0.71], [0.108, 0.76], [0.09, 0.82], [0.05, 0.853], [0, 0.862]], 0, 36)
const bulbGlass = glass('#ffd98a', { rim: '#fff3d6', body: 0.14, edge: 0.7 })
const shine = dots(1, '#ffb84d', 0.21)
shine.attributes.offset.setXYZ(0, 0, 0.74, 0)
const shineGlow = glow(0.35)

const ELECTRONS = 11, IONS = 7
const electron = new SphereGeometry(0.036, 20, 14)
const electronPaint = charged('#12b8ff', '-', { emissive: '#0090ff', emissiveIntensity: 0.5 })
const ion = new SphereGeometry(0.036, 18, 12)
const ionPaints = [charged('#c4cee6', '+', { emissive: '#8090c0', emissiveIntensity: 0.3 }), charged('#ff8a4a', '+', { emissive: '#ff5a1f', emissiveIntensity: 0.35 })]
const random = rng(17)
const drift = Array.from({ length: IONS }, (_, i) => ({ at: i / IONS, y: -0.24 - random() * 0.3, z: 0.05 + random() * 0.1, reach: 0.1 + random() * 0.16 }))

const paintwork = gloss()
const pane = glass('#8fd6ff', { body: 0.05, edge: 0.7 })

export default function Battery() {
  const electrons = useRef<InstancedMesh>(null!), ions = useRef<(InstancedMesh | null)[]>([])
  useAnim((t) => {
    for (let i = 0; i < ELECTRONS; i++) {
      const s = ((i + t * 0.6) % ELECTRONS) / ELECTRONS * (wire.length - 1)
      const a = wire[Math.floor(s)], b = wire[Math.min(Math.floor(s) + 1, wire.length - 1)], f = s % 1
      place(electrons.current, i, a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, 0)
    }
    electrons.current.instanceMatrix.needsUpdate = true
    drift.forEach((d, i) => {
      const u = (d.at + t * 0.12) % 1
      const size = Math.min(1, u * 6, (1 - u) * 6)
      // Zinc ions leave their plate; copper ions arrive at theirs.
      place(ions.current[0]!, i, -plateX + 0.06 + u * d.reach * 1.5, d.y, d.z, size)
      place(ions.current[1]!, i, plateX - 0.06 - (1 - u) * d.reach * 1.5, d.y, d.z, size)
    })
    for (const m of ions.current) m!.instanceMatrix.needsUpdate = true
  }, 1)
  return (
    <Turn sway={0.35} speed={0.2} tilt={0.2}>
      <mesh geometry={metal} material={paintwork} />
      <mesh geometry={filament} material={hot} />
      <instancedMesh ref={electrons} args={[electron, electronPaint, ELECTRONS]} frustumCulled={false} />
      {ionPaints.map((m, k) => (
        <instancedMesh key={k} ref={(mesh) => { ions.current[k] = mesh }} args={[ion, m, IONS]} frustumCulled={false} />
      ))}
      <mesh geometry={bridge} material={bridgeGlass} />
      {solutions.map((g, i) => <mesh key={i} geometry={g} material={fluids[i]} renderOrder={1} />)}
      <mesh geometry={beakers} material={pane} renderOrder={2} />
      <Dots geometry={shine} material={shineGlow} />
      <mesh geometry={bulb} material={bulbGlass} />
    </Turn>
  )
}
