import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { Topic } from '../data/types'
import { PLANET_RADIUS, type Vec3 } from '../lib/layout'
import { goTopic } from '../lib/route'
import { useStore } from '../lib/store'
import { damp } from './clock'
import { BILLBOARD, color, glow } from './glsl'
import { Marker } from './labels'
import { planetMaterial, ringMaterial, type PlanetLook } from './planetLook'
import type { Status } from './status'
import { stageOf } from './views'

const ball = new THREE.SphereGeometry(1, 72, 48)
const gem = new THREE.IcosahedronGeometry(1.06, 1)
const disc = new THREE.RingGeometry(1.3, 2.15, 96, 1)
const square = new THREE.PlaneGeometry()

const STATUS_CODE: Record<Status, number> = { new: 0, rusty: 1, solid: 2, gap: 3, ready: 4 }

/**
 * Air glow around the planet plus the sign of its status, each a different shape: a sunburst ring for
 * solid, a broken ring for rusty, a pulsing jagged ring for a gap, a beam of light for ready.
 */
const auraMaterial = (air: THREE.Color, radius: number) => glow({
  uniforms: { uSize: { value: radius * 3.2 }, uAir: { value: air }, uStatus: { value: 0 }, uStep: { value: 0 }, uHot: { value: 0 }, uCalm: { value: 0 } },
  vertex: BILLBOARD,
  fragment: /* glsl */ `
    uniform vec3 uAir; uniform float uStatus, uStep, uHot, uCalm; varying vec2 vUv2;
    float ring(float d, float r, float w) { return smoothstep(w + fwidth(d) * 1.2, w, abs(d - r)); }
    void main() {
      vec2 q = vUv2 * 3.2;
      float d = length(q), a = atan(q.y, q.x) / 6.28318;
      vec3 c = uAir * exp(-max(d - 0.98, 0.0) * 6.0) * (0.34 + 0.4 * uHot) * (0.7 + 0.5 * dot(q, vec2(-0.66, 0.75)) / max(d, 0.001));
      float sign = 1.0 - 0.75 * uCalm;
      if (uStatus > 3.5) {
        vec3 teal = vec3(0.25, 1.0, 0.86);
        float up = max(q.y, 0.0) / 3.0, wide = 0.42 + up * 0.4;
        float beam = exp(-pow(q.x / wide, 2.0) * 2.5) * smoothstep(0.0, 0.25, up) * pow(1.0 - min(up, 1.0), 1.5);
        float rungs = pow(0.5 + 0.5 * sin(q.y * 9.0 - uTime * 3.4), 6.0);
        c += teal * beam * (0.9 + 1.5 * rungs) * sign;
        c += teal * (ring(d, 1.36, 0.022) + ring(d, 1.36, 0.06) * step(0.72, fract(a * 3.0 - uTime * 0.16))) * 0.9 * sign;
      } else if (uStatus > 2.5) {
        vec3 red = vec3(1.0, 0.27, 0.13);
        float teeth = 1.42 + 0.075 * (abs(fract(a * 14.0) - 0.5) * 4.0 - 1.0);
        float pulse = fract(uTime * 0.45);
        c += red * ring(d, teeth, 0.03) * (1.1 + 0.6 * cos(uTime * 2.83)) * sign;
        c += red * ring(d, 1.45 + pulse * 1.5, 0.03 + 0.05 * pulse) * pow(1.0 - pulse, 1.6) * 1.3 * sign;
        c += red * exp(-pow((d - 1.4) * 3.0, 2.0)) * 0.16;
      } else if (uStatus > 1.5) {
        vec3 light = vec3(1.0, 0.93, 0.62);
        float rays = pow(0.5 + 0.5 * cos(a * 6.28318 * 8.0), 24.0) * smoothstep(1.4, 1.46, d) * smoothstep(1.78, 1.5, d);
        c += light * (ring(d, 1.36, 0.03) * 0.95 + rays * 0.85 + exp(-pow((d - 1.36) * 5.0, 2.0)) * 0.26) * sign;
      } else if (uStatus > 0.5) {
        c += vec3(0.72, 0.5, 0.32) * ring(d, 1.36, 0.02) * step(0.45, fract(a * 9.0)) * 0.6 * sign;
      }
      c += vec3(1.0, 0.58, 0.07) * min(uStep, 1.0) * (1.0 - uCalm) * (ring(d, 1.62, 0.028) + step(1.5, uStep) * ring(d, 1.78, 0.028));
      gl_FragColor = vec4(c * smoothstep(3.2, 2.6, d), 1.0);
    }`,
})

/** One topic. `open` when it is the one being visited, `labelled` when it should say its name. */
export function Planet({ topic, index, look, air, position, status, step, isGoal, open, labelled }: {
  topic: Topic; index: number; look: PlanetLook; air: string; position: Vec3
  status: Status; step: number | undefined; isGoal: boolean; open: boolean; labelled: boolean
}) {
  const hot = useStore((s) => s.hovered === topic.id)
  const { setHovered } = useStore.getState()
  const place = useRef<THREE.Group>(null)
  const body = useRef<THREE.Group>(null)
  const stage = useMemo(() => stageOf(topic.id), [topic])
  /** 0 on the path, 1 lifted out of it for a visit */
  const out = useRef(0)
  const radius = PLANET_RADIUS * look.size
  const [surface, rings, aura] = useMemo(() => [
    planetMaterial(look, color(air)), look.rings && ringMaterial(look), auraMaterial(color(air), radius),
  ], [look, air, radius])
  useEffect(() => () => {
    surface.dispose()
    rings?.dispose()
    aura.dispose()
  }, [surface, rings, aura])

  const known = status === 'solid' || status === 'rusty' ? 1 : 0
  const rust = status === 'rusty' ? 1 : 0
  const fresh = useRef(true)
  aura.uniforms.uStatus.value = STATUS_CODE[status]
  aura.uniforms.uStep.value = isGoal ? 2 : step ? 1 : 0

  useFrame((_, dt) => {
    // Appear as marked; change slowly when the user re-marks it
    const ease = (from: number, to: number) => (fresh.current ? to : damp(from, to, 2.2, dt))
    const u = surface.uniforms
    u.uKnown.value = ease(u.uKnown.value, known)
    u.uRust.value = ease(u.uRust.value, rust)
    u.uHot.value = damp(u.uHot.value, hot ? 1 : 0, 9, dt)
    aura.uniforms.uHot.value = u.uHot.value
    aura.uniforms.uCalm.value = damp(aura.uniforms.uCalm.value, open ? 1 : 0, 4, dt)
    if (rings) {
      rings.uniforms.uKnown.value = u.uKnown.value
      rings.uniforms.uRust.value = u.uRust.value
    }
    fresh.current = false
    body.current!.scale.setScalar(radius * (1 + 0.14 * u.uHot.value))
    out.current = damp(out.current, open ? 1 : 0, 3, dt)
    place.current!.position.set(...stage).multiplyScalar(out.current)
  })

  const note = [
    isGoal ? 'Your goal' : step && `Step ${step}`,
    status === 'gap' ? 'Gap' : status === 'ready' ? 'Ready to learn' : hot && { solid: 'Solid', rusty: 'Rusty', new: 'New' }[status],
  ].filter(Boolean).join('\u00a0· ')

  return (
    <group position={position}>
      <group ref={place}>
        <group ref={body} dispose={null}>
          <mesh geometry={look.kind === 'crystal' ? gem : ball} material={surface} />
          {rings && <mesh geometry={disc} material={rings} rotation={[-look.rings![0], look.rings![1], 0]} />}
        </group>
        <mesh geometry={square} material={aura} dispose={null} />
        <Marker id={topic.id} radius={radius * (open ? 1 : isGoal ? 1.8 : step ? 1.6 : 1.4)} text={`${index + 1}.\u00a0${topic.title}`} note={note} status={status}
          hot={hot} silent={!labelled} className={`of-topic${step ? ' on-route' : ''}`} priority={isGoal ? 9 : status === 'gap' ? 6 : status === 'ready' ? 5 : step ? 4 : 2 - index / 100}
          onSelect={open ? undefined : () => goTopic(topic.id)} onHover={(over) => setHovered(over ? topic.id : null)} />
      </group>
    </group>
  )
}
