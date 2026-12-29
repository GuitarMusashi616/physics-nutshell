import { useRef } from 'react'
import { Group, InstancedMesh, Quaternion, SphereGeometry, Vector3 } from 'three'
import { Dots, INK, TAU, charged, cluster, dots, flow, gloss, glow, place, rng, sweep, useAnim, v3 } from './shared/matter'

// Carbon: 6 protons, 6 neutrons, 2 electrons in the first shell and 4 in the second.
// The haze is where an electron is likely to be found; the bright streaks are only a guide to the eye.
const R = 0.085
const nucleons = cluster(12, R, 4)
const isProton = (i: number) => i % 2 === 0
const ball = new SphereGeometry(R, 28, 20)
const proton = charged('#ff3a50', '+', { roughness: 0.28 })
const neutron = gloss({ color: '#6f8dff', roughness: 0.28 })

const SHELLS = [{ r: 0.4, tilts: [-0.25] }, { r: 0.86, tilts: [0.85, -0.85] }]
const orbits = SHELLS.flatMap(({ r, tilts }) => tilts.map((tilt) => ({
  r, turn: new Quaternion().setFromAxisAngle(v3(0.45, 0, 1).normalize(), tilt),
})))
const at = (o: { r: number; turn: Quaternion }, a: number, out: Vector3) =>
  out.set(o.r * Math.cos(a), 0, o.r * Math.sin(a)).applyQuaternion(o.turn)

// Two electrons share each orbit, half a turn apart.
const tracks = orbits.map((o) => {
  const g = sweep(Array.from({ length: 129 }, (_, i) => at(o, (i / 128) * TAU, v3())), 0.009, o.r < 0.5 ? '#46ffd2' : '#4cb8ff', 6)
  const length = g.attributes.along.array.at(-1)!
  g.attributes.along.array.forEach((d, k, all) => { all[k] = d / length })
  return { g, light: flow({ base: 0.34, gain: 2, freq: 2, sharp: 6 }), rate: o.r < 0.5 ? 0.42 : 0.24 }
})

const random = rng(8)
const HAZE = 1700
const haze = dots(HAZE)
for (let i = 0; i < HAZE; i++) {
  const inner = i < HAZE * 0.3
  // Sums of random numbers give each shell a soft-edged peak in radius.
  const spread = random() + random() + random() - 1.5
  const r = inner ? 0.4 + spread * 0.11 : 0.76 + spread * 0.13
  const y = random() * 2 - 1, a = random() * TAU, s = Math.sqrt(1 - y * y)
  haze.attributes.offset.setXYZ(i, r * s * Math.cos(a), r * y, r * s * Math.sin(a))
  haze.attributes.size.setX(i, 0.05 + random() * 0.09)
  const dim = 0.012 + 0.03 * random()
  haze.attributes.tint.setXYZ(i, (inner ? 0.15 : 0.12) * dim, (inner ? 1 : 0.4) * dim, (inner ? 0.75 : 1.2) * dim)
}
const mist = glow(0)
const electrons = dots(orbits.length * 2, '#6fdcff', 0.1)
const spark = glow(1, 1.2)
const core = dots(1, INK.coral, 0.36)
const coreGlow = glow(0, 0.22)
const p = v3()

export default function Atom() {
  const protons = useRef<InstancedMesh>(null!), neutrons = useRef<InstancedMesh>(null!), cloud = useRef<Group>(null!), shells = useRef<Group>(null!)
  useAnim((t) => {
    nucleons.forEach((n, i) => {
      const shake = 1 + 0.05 * Math.sin(t * 5 + i * 2.4)
      place(isProton(i) ? protons.current : neutrons.current, i >> 1, n.x * shake, n.y * shake, n.z * shake)
    })
    protons.current.instanceMatrix.needsUpdate = neutrons.current.instanceMatrix.needsUpdate = true
    tracks.forEach(({ light, rate }, i) => {
      light.uniforms.phase.value = 2 * rate * t
      for (const k of [0, 1]) {
        at(orbits[i], (rate * t + k / 2) * TAU, p)
        electrons.attributes.offset.setXYZ(i * 2 + k, p.x, p.y, p.z)
      }
    })
    electrons.attributes.offset.needsUpdate = true
    cloud.current.rotation.set(t * 0.07, t * 0.11, 0)
    shells.current.rotation.y = 0.35 * Math.sin(t * 0.3)
  }, 1.3)
  return (
    <group rotation-x={0.3} scale={0.92}>
      <instancedMesh ref={protons} args={[ball, proton, 6]} frustumCulled={false} />
      <instancedMesh ref={neutrons} args={[ball, neutron, 6]} frustumCulled={false} />
      <Dots geometry={core} material={coreGlow} />
      <group ref={cloud}><Dots geometry={haze} material={mist} /></group>
      <group ref={shells}>
        {tracks.map(({ g, light }, i) => <mesh key={i} geometry={g} material={light} />)}
        <Dots geometry={electrons} material={spark} />
      </group>
    </group>
  )
}
