import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Art } from '../art'
import { useTopicContent } from '../content'
import { galaxyById, topicById } from '../data/curriculum'
import type { Vec3 } from '../lib/layout'
import { goTopic } from '../lib/route'
import { useStore } from '../lib/store'
import { damp, time } from './clock'
import { BILLBOARD, color, glow, NOISE } from './glsl'
import { Marker } from './markers'
import { planetLooks, planetMaterial } from './planetLook'
import { random } from './seeded'
import { stagePosition } from './views'

const ART_AT: Vec3 = [0.84, 0.13, 0.12]
const ART_RADIUS = 0.45
/** Prerequisites sit on the left, where you come from */
const PORTALS_AT: Vec3[] = [[-0.74, 0.46, -0.1], [-0.84, -0.12, 0], [-0.62, -0.66, 0]]
const PORTAL_RADIUS = 0.17
const ORBIT = 0.5

const moonShape = new THREE.SphereGeometry(1, 32, 24)
const square = new THREE.PlaneGeometry()

/** Everything that surrounds the planet you are visiting: concept moons, the model, and wormholes. */
export function Visit({ id }: { id: string }) {
  const topic = topicById.get(id)!
  const galaxy = galaxyById.get(topic.galaxy)!
  const root = useRef<THREE.Group>(null)
  const art = useRef<THREE.Group>(null)
  const elsewhere = topic.prereqs.filter((p) => topicById.get(p)!.galaxy !== topic.galaxy)
  const arrived = useRef(0)
  useFrame((_, dt) => {
    arrived.current = damp(arrived.current, 1, 2.4, dt)
    root.current!.scale.setScalar(Math.max(0.001, arrived.current))
    art.current!.position.y = ART_AT[1] + Math.sin(time.value * 0.7) * 0.018
    art.current!.rotation.y = Math.sin(time.value * 0.23) * 0.4
  })
  const halo = useMemo(() => glow({
    uniforms: { uSize: { value: ART_RADIUS * 1.9 }, uColor: { value: color(galaxy.colors[1]) } },
    vertex: BILLBOARD,
    fragment: /* glsl */ `
      uniform vec3 uColor; varying vec2 vUv2;
      void main() {
        float d = length(vUv2);
        gl_FragColor = vec4(uColor * exp(-d * d * 5.0) * smoothstep(1.0, 0.6, d) * 0.2, 1.0);
      }`,
  }), [galaxy])
  useEffect(() => () => halo.dispose(), [halo])
  return (
    <group ref={root} position={stagePosition(id)} scale={0.001}>
      <mesh geometry={square} material={halo} position={[ART_AT[0], ART_AT[1], -0.5]} dispose={null} />
      <group ref={art} position={ART_AT} scale={ART_RADIUS}><Art kind={topic.art} /></group>
      <Marker id={`${id} model`} position={ART_AT} radius={ART_RADIUS * 0.85} text="" silent priority={0} />
      <Moons id={id} colors={galaxy.colors} />
      {elsewhere.map((p, i) => <Wormhole key={p} to={p} position={PORTALS_AT[i % PORTALS_AT.length]} />)}
    </group>
  )
}

/** One moon for each key idea. */
function Moons({ id, colors }: { id: string; colors: [string, string] }) {
  const concepts = useTopicContent(id)?.concepts
  const looks = useMemo(() => concepts && planetLooks(concepts.map((_, i) => `${id} moon ${i}`), colors), [concepts, id, colors])
  if (!concepts || !looks) return null
  return concepts.map((c, i) => <Moon key={c.title} name={c.title} look={looks[i]} index={i} count={concepts.length} air={colors[1]} />)
}

function Moon({ name, look, index, count, air }: { name: string; look: ReturnType<typeof planetLooks>[number]; index: number; count: number; air: string }) {
  const group = useRef<THREE.Group>(null)
  const radius = 0.05 + 0.014 * random(name)()
  const material = useMemo(() => {
    const m = planetMaterial(look, color(air))
    m.uniforms.uKnown.value = 1
    return m
  }, [look, air])
  useEffect(() => () => material.dispose(), [material])
  useFrame(() => {
    // They sway rather than circle, so their names stay readable
    const a = ((index + 0.5) / count) * Math.PI * 2 + Math.PI / 2 + Math.sin(time.value * 0.11) * 0.16
    group.current!.position.set(Math.cos(a) * ORBIT * 1.02, Math.sin(a) * ORBIT * 0.98, Math.sin(a + 0.8) * 0.2)
  })
  return (
    <group ref={group}>
      <mesh geometry={moonShape} material={material} scale={radius} dispose={null} />
      <Marker id={`moon ${name}`} radius={radius} text={name} className="of-moon" priority={4 - index / 10} />
    </group>
  )
}

/** A way back to something this topic rests on, in another galaxy. */
function Wormhole({ to, position }: { to: string; position: Vec3 }) {
  const topic = topicById.get(to)!
  const galaxy = galaxyById.get(topic.galaxy)!
  const hot = useStore((s) => s.hovered === to)
  const { setHovered } = useStore.getState()
  const material = useMemo(() => glow({
    uniforms: { uCore: { value: color(galaxy.colors[0]) }, uArm: { value: color(galaxy.colors[1]) }, uHot: { value: 0 }, uSeed: { value: random(to)() * 50 } },
    vertex: 'varying vec2 vAt; void main() { vAt = position.xy * 2.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragment: /* glsl */ `
      uniform vec3 uCore, uArm; uniform float uHot, uSeed; varying vec2 vAt;
      ${NOISE}
      void main() {
        float d = length(vAt) * 1.35, a = atan(vAt.y, vAt.x);
        // The swirl tightens towards the middle, like water going down a drain
        float turn = a + 1.9 / (d + 0.22) + uTime * (0.5 + 0.5 * uHot);
        vec3 q = vec3(cos(turn), sin(turn), 0.0) * (0.8 + d * 1.6);
        float streak = fbm(q * 1.7 + vec3(0.0, 0.0, uSeed + uTime * 0.12)) + 0.5;
        float inside = smoothstep(1.0, 0.9, d);
        float edge = exp(-pow(abs(d - 0.97) * 13.0, 2.0)) * 1.5 + exp(-abs(d - 0.97) * 7.0) * 0.3;
        float far = exp(-d * d * 22.0) * 1.5;
        vec3 c = mix(uCore, uArm, smoothstep(0.1, 0.7, d)) * pow(max(streak, 0.0), 2.2) * 1.7 * inside * smoothstep(0.02, 0.5, d);
        c += mix(uArm, uCore, 0.45) * edge + uCore * far;
        gl_FragColor = vec4(c * (1.0 + 0.6 * uHot) * smoothstep(1.35, 1.1, d), 1.0);
      }`,
  }), [galaxy, to])
  useEffect(() => () => material.dispose(), [material])
  const mesh = useRef<THREE.Mesh>(null)
  useFrame((_, dt) => {
    const { uHot } = material.uniforms
    uHot.value = damp(uHot.value, hot ? 1 : 0, 9, dt)
    mesh.current!.scale.setScalar(PORTAL_RADIUS * 2.45 * (1 + 0.12 * uHot.value))
  })
  return (
    <group position={position}>
      <mesh ref={mesh} geometry={square} material={material} rotation={[-0.1, 0.42, 0]} dispose={null} />
      <Marker id={`wormhole ${to}`} radius={PORTAL_RADIUS} text={topic.title} note={`Wormhole to ${galaxy.title}`} hot={hot} className="of-wormhole" priority={7}
        onSelect={() => goTopic(to)} onHover={(over) => setHovered(over ? to : null)} />
    </group>
  )
}
