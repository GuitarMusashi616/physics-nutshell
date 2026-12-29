import { useRef } from 'react'
import { BoxGeometry, InstancedMesh, SphereGeometry } from 'three'
import { Dots, INK, Turn, charged, dots, glass, gloss, glow, merge, paint, place, rod, useAnim, v3 } from './shared/matter'

// Rock salt, NaCl: sodium and chloride ions alternate along all three axes, each with six opposite neighbours.
const N = 4, SPACING = 0.31
const sites = Array.from({ length: N ** 3 }, (_, i) => {
  const [a, b, c] = [i % N, Math.floor(i / N) % N, Math.floor(i / (N * N))]
  return { x: a - (N - 1) / 2, y: b - (N - 1) / 2, z: c - (N - 1) / 2, sodium: (a + b + c) % 2 === 0 }
})
const ions = [sites.filter((s) => s.sodium), sites.filter((s) => !s.sodium)]
// Drawn at half their true ionic radii (1.02 and 1.81 angstroms at 2.82 spacing) so the inside shows.
const balls = [1.02, 1.81].map((r) => new SphereGeometry((r / 2.82) * SPACING * 0.56, 18, 12))
const paints = [charged('#9a5cff', '+', { roughness: 0.2 }), charged('#19d99a', '-', { roughness: 0.2 })]

const span = ((N - 1) / 2) * SPACING
const line = Array.from({ length: N }, (_, i) => (i - (N - 1) / 2) * SPACING)
const bonds = merge(line.flatMap((a) => line.flatMap((b) => [
  rod(v3(-span, a, b), v3(span, a, b), 0.011, 6), rod(v3(a, -span, b), v3(a, span, b), 0.011, 6), rod(v3(a, b, -span), v3(a, b, span), 0.011, 6),
])).map((g) => paint(g, '#8fa8e8')))

const HALF = span + 0.075
const box = new BoxGeometry(2 * HALF, 2 * HALF, 2 * HALF)
const edges = merge([-HALF, HALF].flatMap((a) => [-HALF, HALF].flatMap((b) => [
  rod(v3(-HALF, a, b), v3(HALF, a, b), 0.008, 6), rod(v3(a, -HALF, b), v3(a, HALF, b), 0.008, 6), rod(v3(a, b, -HALF), v3(a, b, HALF), 0.008, 6),
])).map((g) => paint(g, '#a5f0ff')))
const facet = glass('#1f8fff', { rim: '#7fe0ff', body: 0.06, edge: 0.32, power: 1.4 })
const paintwork = gloss()
const edgeGlow = gloss({ emissive: '#5fd8ff', emissiveIntensity: 0.7 })
const heart = dots(1, INK.violet, 0.75)
const heartGlow = glow(0, 0.12)

export default function Crystal() {
  const meshes = useRef<(InstancedMesh | null)[]>([])
  useAnim((t) => {
    // A gentle lattice wave (phonon) runs along the body diagonal.
    ions.forEach((list, k) => {
      const mesh = meshes.current[k]!
      list.forEach((s, i) => {
        const shift = 0.013 * Math.sin((s.x + s.y + s.z) * 1.1 - t * 2.4)
        place(mesh, i, s.x * SPACING + shift, s.y * SPACING + shift, s.z * SPACING + shift)
      })
      mesh.instanceMatrix.needsUpdate = true
    })
  })
  return (
    <Turn speed={0.2} yaw={0.55} tilt={0.42}>
      <Dots geometry={heart} material={heartGlow} />
      <mesh geometry={bonds} material={paintwork} />
      {ions.map((list, k) => (
        <instancedMesh key={k} ref={(m) => { meshes.current[k] = m }} args={[balls[k], paints[k], list.length]} frustumCulled={false} />
      ))}
      <mesh geometry={edges} material={edgeGlow} />
      <mesh geometry={box} material={facet} />
    </Turn>
  )
}
