import { useRef } from 'react'
import { Group, InstancedMesh, SphereGeometry, Vector3 } from 'three'
import { Dots, TAU, Turn, charged, cluster, cone, dots, flow, gloss, glow, merge, paint, place, sweep, useAnim, v3 } from './shared/matter'

// A heavy nucleus shaking off an alpha particle (2 protons and 2 neutrons), an electron and a gamma ray.
const R = 0.108, COUNT = 58
const nucleons = cluster(COUNT, R, 12)
const isProton = (i: number) => (i * 2) % 5 < 2
const lists = [nucleons.filter((_, i) => isProton(i)), nucleons.filter((_, i) => !isProton(i))]
const ball = new SphereGeometry(R, 20, 14)
const paints = [charged('#ff3148', '+', { roughness: 0.22 }), gloss({ color: '#5a7dff', roughness: 0.22 })]

const alphaParts = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(([x, y, z]) => v3(x, y, z).multiplyScalar(0.05))
const small = new SphereGeometry(0.066, 22, 16)
const alphaDir = v3(0.86, 0.42, 0.28).normalize(), betaDir = v3(-0.78, 0.55, 0.3).normalize(), gammaDir = v3(-0.35, -0.8, 0.48).normalize()

const SURFACE = 0.5, EDGE = 0.86
const ray = (dir: Vector3, from: number, to: number, n: number) => Array.from({ length: n }, (_, i) => dir.clone().multiplyScalar(from + ((to - from) * i) / (n - 1)))
/** Colour that grows from nothing, so a trail fades behind its particle. */
const trail = (r: number, g: number, b: number, end = 1) => (u: number, c: { setRGB: (r: number, g: number, b: number) => unknown }) => {
  const k = u ** 1.5 * Math.min(1, (1 - u) / (1 - end + 0.0001))
  c.setRGB(r * k, g * k, b * k)
}
const across = v3().crossVectors(gammaDir, v3(0, 0, 1)).normalize()
const wave = ray(gammaDir, SURFACE - 0.06, 0.88, 150).map((p, i) => {
  const u = i / 149
  return p.addScaledVector(across, 0.06 * Math.sin(u * TAU * 5) * Math.min(1, u * 5, (1 - u) * 6))
})
const rays = merge([
  sweep(ray(alphaDir, 0.3, EDGE - 0.05, 12), (u) => 0.02 + 0.045 * u, trail(1, 0.42, 0.08, 0.85), 14),
  sweep(ray(betaDir, 0.3, EDGE, 12), (u) => 0.006 + 0.022 * u, trail(0.05, 0.65, 1, 0.9), 12),
])
const gamma = merge([sweep(wave, 0.013, '', 8), cone(gammaDir.clone().multiplyScalar(0.9), gammaDir, 0.035, 0.08, 14)].map((g) => paint(g, '#c04bff')))
const streak = flow({ base: 0.5, gain: 0.9, freq: 3, sharp: 4 })
const gammaPaint = gloss({ emissive: '#a01fff', emissiveIntensity: 1.1 })
const electron = charged('#14b4ff', '-', { emissive: '#0090ff', emissiveIntensity: 0.6 })
const electronBall = new SphereGeometry(0.045, 22, 16)

const halo = dots(2, '#ff6a2a', 0.86)
halo.attributes.tint.setXYZ(0, 0.9, 0.25, 0.12)
halo.attributes.tint.setXYZ(1, 0.3, 0.12, 0.9)
halo.attributes.size.setX(0, 0.72)
const haloGlow = glow(0, 0.28)

export default function Nucleus() {
  const meshes = useRef<(InstancedMesh | null)[]>([])
  const alphaRef = useRef<Group>(null!), betaRef = useRef<Group>(null!)
  useAnim((t) => {
    // The whole drop wobbles between stretched and squashed, as in the liquid-drop model.
    const wobble = 0.045 * Math.sin(t * 2.2)
    lists.forEach((list, k) => {
      const mesh = meshes.current[k]!
      list.forEach((p, i) => {
        const jitter = 0.007 * Math.sin(t * 9 + i * 2.1 + k)
        place(mesh, i, p.x * (1 + wobble) + jitter, p.y * (1 - wobble / 2) - jitter, p.z * (1 - wobble / 2) + jitter)
      })
      mesh.instanceMatrix.needsUpdate = true
    })
    streak.uniforms.phase.value = t * 1.4
    alphaRef.current.position.copy(alphaDir).multiplyScalar(EDGE - 0.02 + 0.015 * Math.sin(t * 2.2))
    alphaRef.current.rotation.set(t * 0.8, t * 0.6, 0)
    betaRef.current.position.copy(betaDir).multiplyScalar(EDGE + 0.03 + 0.012 * Math.sin(t * 3.1))
  })
  return (
    <Turn sway={0.45} speed={0.2} tilt={0.1}>
      <Dots geometry={halo} material={haloGlow} />
      {lists.map((list, k) => (
        <instancedMesh key={k} ref={(m) => { meshes.current[k] = m }} args={[ball, paints[k], list.length]} frustumCulled={false} />
      ))}
      <group ref={alphaRef}>
        {[0, 1].map((k) => (
          <instancedMesh key={k} ref={(m) => {
            if (m) for (const i of [0, 1]) { const p = alphaParts[k * 2 + i]; place(m, i, p.x, p.y, p.z) }
          }} args={[small, paints[k], 2]} frustumCulled={false} />
        ))}
      </group>
      <group ref={betaRef}><mesh geometry={electronBall} material={electron} /></group>
      <mesh geometry={rays} material={streak} />
      <mesh geometry={gamma} material={gammaPaint} />
    </Turn>
  )
}
