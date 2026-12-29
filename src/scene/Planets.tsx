import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { Galaxy } from '../data/types'
import { PLANET_RADIUS, planetLocal } from '../lib/layout'
import { useStore } from '../lib/store'
import { time } from './clock'
import { color, OUTPUT } from './glsl'
import { Planet } from './Planet'
import { planetLooks } from './planetLook'
import { GOLD, marchingChevrons, ribbon } from './ribbon'
import { useMapStatus, type MapStatus } from './status'
import { TAN } from './views'

/** The planets of an open galaxy, on their path. `open` is the topic being visited, if any. */
export function Planets({ galaxy, open, labelled }: { galaxy: Galaxy; open: string | null; labelled: boolean }) {
  const status = useMapStatus()
  const goal = useStore((s) => s.goal)
  const looks = useMemo(() => planetLooks(galaxy.topics.map((t) => t.id), galaxy.colors), [galaxy])
  const at = useMemo(() => galaxy.topics.map((_, i) => planetLocal(galaxy.id, i)), [galaxy])
  return (
    <group position={galaxy.position}>
      <SteppingStones galaxy={galaxy} status={status} />
      <RouteLine galaxy={galaxy} status={status} />
      {galaxy.topics.map((t, i) => (
        <Planet key={t.id} topic={t} index={i} look={looks[i]} air={galaxy.colors[1]} position={at[i]}
          status={status.topic(t.id)} step={status.steps.get(t.id)} isGoal={t.id === goal}
          open={open === t.id} labelled={labelled && open !== t.id && (!open || Math.abs(galaxy.topics.findIndex((o) => o.id === open) - i) === 1)} />
      ))}
    </group>
  )
}

const pathOf = (galaxy: Galaxy) =>
  new THREE.CatmullRomCurve3(galaxy.topics.map((_, i) => new THREE.Vector3(...planetLocal(galaxy.id, i))), false, 'centripetal')

const seen = (status: MapStatus, id: string) => ['solid', 'rusty'].includes(status.topic(id))

/** Hexagonal stones from the first planet to the last, lit as far as you have been. Light runs along them. */
function SteppingStones({ galaxy, status }: { galaxy: Galaxy; status: MapStatus }) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const stones = useMemo(() => {
    const curve = pathOf(galaxy)
    const last = galaxy.topics.length - 1
    const planets = galaxy.topics.map((_, i) => new THREE.Vector3(...planetLocal(galaxy.id, i)))
    const n = Math.round(curve.getLength() / 0.15)
    const out: { p: THREE.Vector3; leg: number; along: number }[] = []
    for (let i = 0; i <= n; i++) {
      const t = curve.getUtoTmapping(i / n, 0)
      const p = curve.getPoint(t)
      if (planets.every((q) => q.distanceTo(p) > PLANET_RADIUS * 1.45)) out.push({ p, leg: Math.min(Math.floor(t * last), last - 1), along: i / n })
    }
    return out
  }, [galaxy])
  const geometry = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.058, 0.066, 0.026, 6).rotateX(0.85)
    g.setAttribute('along', new THREE.InstancedBufferAttribute(new Float32Array(stones.map((s) => s.along)), 1))
    return g
  }, [stones])
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { uTime: time },
    vertexShader: /* glsl */ `
      attribute float along; varying vec3 vColor; varying float vAlong, vTop;
      void main() {
        vColor = instanceColor; vAlong = along;
        vTop = smoothstep(0.2, 0.9, dot(normal, normalize(vec3(0.0, 0.66, 0.75))));
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; varying vec3 vColor; varying float vAlong, vTop;
      void main() {
        float beat = fract(vAlong * 1.5 - uTime * 0.13);
        float wave = pow(beat, 16.0) * smoothstep(1.0, 0.97, beat);
        gl_FragColor = vec4(vColor * (0.3 + 0.8 * vTop) * (1.0 + 1.6 * wave) + vec3(0.6, 0.75, 1.0) * wave * 0.22, 1.0);
        ${OUTPUT}
      }`,
  }), [])
  useEffect(() => () => geometry.dispose(), [geometry])
  useEffect(() => () => material.dispose(), [material])
  useLayoutEffect(() => {
    const [core, arm] = galaxy.colors.map(color)
    const m = new THREE.Matrix4()
    stones.forEach((s, i) => {
      const [from, to] = [galaxy.topics[s.leg].id, galaxy.topics[s.leg + 1].id]
      const lit = seen(status, from) && seen(status, to)
      const next = seen(status, from) && status.topic(to) === 'ready'
      const c = status.steps.has(from) && status.steps.has(to) ? GOLD.clone().multiplyScalar(0.95)
        : arm.clone().lerp(core, lit ? 0.6 : 0.3).multiplyScalar(lit ? 1.5 : next ? 0.95 : 0.5)
      mesh.current!.setMatrixAt(i, m.makeScale(1, 1, 1).setPosition(s.p))
      mesh.current!.setColorAt(i, c)
    })
    mesh.current!.instanceMatrix.needsUpdate = true
    mesh.current!.instanceColor!.needsUpdate = true
  }, [galaxy, stones, status])
  return <instancedMesh key={stones.length} ref={mesh} args={[geometry, material, stones.length]} frustumCulled={false} />
}

/** Gold chevrons from each topic on the route to the next one, hopping over those you can skip. */
function RouteLine({ galaxy, status }: { galaxy: Galaxy; status: MapStatus }) {
  const geometry = useMemo(() => {
    const curve = pathOf(galaxy)
    const last = galaxy.topics.length - 1
    const stops = galaxy.topics.flatMap((t, i) => (status.steps.has(t.id) ? [i] : []))
    if (stops.length < 2) return null
    return ribbon(stops.slice(1).map((b, k) => {
      const a = stops[k]
      const hop = b - a > 1 ? 0.34 + 0.1 * (b - a) : 0
      const points = Array.from({ length: 33 }, (_, i) => {
        const p = curve.getPoint((a + ((b - a) * i) / 32) / last)
        p.y += Math.sin((Math.PI * i) / 32) * hop
        p.z -= hop ? 0 : 0.06
        return p
      })
      return { points, colors: [GOLD, GOLD], look: [0, 0, 0, 0] }
    }))
  }, [galaxy, status])
  const uniforms = useMemo(() => ({ uPixel: { value: 0.001 }, uActive: { value: new THREE.Vector4() } }), [])
  const material = useMemo(() => marchingChevrons(uniforms, 0.07, 1.5, 0.3), [uniforms])
  useEffect(() => () => geometry?.dispose(), [geometry])
  useEffect(() => () => material.dispose(), [material])
  const height = useThree((s) => s.size.height)
  useFrame(() => { uniforms.uPixel.value = (2 * TAN) / height })
  return geometry && <mesh geometry={geometry} material={material} frustumCulled={false} />
}
