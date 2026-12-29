import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { Topic } from '../data/types'
import { PLANET_RADIUS, type Vec3 } from '../lib/layout'
import { goTopic } from '../lib/route'
import { useStore } from '../lib/store'
import { damp } from './clock'
import { BILLBOARD, color, glow } from './glsl'
import { Marker } from './markers'
import { planetMaterial, ringMaterial, type PlanetLook } from './planetLook'
import type { Status } from '../lib/insights'
import { stageOf } from './views'

const ball = new THREE.SphereGeometry(1, 72, 48)
const gem = new THREE.IcosahedronGeometry(1.06, 1)
const disc = new THREE.RingGeometry(1.3, 2.15, 96, 1)
const square = new THREE.PlaneGeometry()

const STATUS_CODE: Record<Status, number> = { new: 0, rusty: 1, solid: 2, gap: 3, ready: 4 }

/**
 * Air glow around the planet plus the sign of its status, in the shapes the interface uses (Status.tsx):
 * a sun for solid, a half disc for rusty, a broken ring with "!" for a gap, a target for ready (with a
 * beam of light to find it by) and an empty ring for new.
 */
function auraMaterial(air: THREE.Color, radius: number) {
  const material = glow({
    uniforms: { uSize: { value: radius * 3.2 }, uAir: { value: air }, uStatus: { value: 0 }, uStep: { value: 0 }, uHot: { value: 0 }, uCalm: { value: 0 } },
    vertex: BILLBOARD,
    fragment: /* glsl */ `
      uniform vec3 uAir; uniform float uStatus, uStep, uHot, uCalm; varying vec2 vUv2;
      // The interface's status colours, as light
      const vec3 SOLID = vec3(1.0, 0.76, 0.28), RUSTY = vec3(0.87, 0.36, 0.15), GAP = vec3(1.0, 0.22, 0.4), READY = vec3(0.22, 0.95, 0.66), NEW = vec3(0.29, 0.34, 0.6);
      float ring(float d, float r, float w) { return smoothstep(w + fwidth(d) * 1.2, w, abs(d - r)); }
      void main() {
        vec2 q = vUv2 * 3.2;
        float d = length(q), a = atan(q.y, q.x) / 6.28318;
        vec3 c = uAir * exp(-max(d - 0.98, 0.0) * 6.0) * (0.34 + 0.4 * uHot) * (0.7 + 0.5 * dot(q, vec2(-0.66, 0.75)) / max(d, 0.001));
        float sign = 1.0 - 0.75 * uCalm;
        vec3 m = vec3(0.0);
        if (uStatus > 3.5) {
          float up = max(q.y, 0.0) / 3.0, wide = 0.42 + up * 0.4;
          float beam = exp(-pow(abs(q.x) / wide, 2.0) * 2.5) * smoothstep(0.0, 0.25, up) * pow(1.0 - min(up, 1.0), 1.5);
          float rungs = pow(0.5 + 0.5 * sin(q.y * 9.0 - uTime * 3.4), 6.0);
          float ping = fract(uTime * 0.3);
          m += READY * (beam * (0.9 + 1.5 * rungs) + ring(d, 1.24, 0.03) + ring(d, 1.5, 0.018) * 0.7
            + ring(d, 1.24 + 0.26 * ping, 0.014) * (1.0 - ping)) * sign;
        } else if (uStatus > 2.5) {
          float pulse = fract(uTime * 0.45);
          float dash = smoothstep(0.31, 0.27, abs(fract(a * 8.0) - 0.5));
          vec2 e = q - vec2(1.12, 1.12);
          float badge = smoothstep(0.35, 0.33, length(e)) * (1.0 - uCalm);
          float mark = max(smoothstep(0.02, 0.0, max(abs(e.x) - 0.045, abs(e.y - 0.07) - 0.125)), smoothstep(0.075, 0.055, length(e + vec2(0.0, 0.17))));
          m += GAP * ring(d, 1.42, 0.05) * dash * (1.25 + 0.6 * cos(uTime * 2.83)) * sign * (1.0 - badge);
          m += GAP * ring(d, 1.45 + pulse * 1.5, 0.03 + 0.05 * pulse) * pow(1.0 - pulse, 1.6) * 1.2 * sign;
          m += GAP * exp(-pow(abs(d - 1.4) * 3.0, 2.0)) * 0.14;
          m = mix(m, GAP * 1.4 * (1.0 - mark), badge);
        } else if (uStatus > 1.5) {
          float rays = pow(0.5 + 0.5 * cos(a * 6.28318 * 8.0), 24.0) * smoothstep(1.4, 1.46, d) * smoothstep(1.78, 1.5, d);
          m += SOLID * (ring(d, 1.36, 0.03) * 1.1 + rays + exp(-pow(abs(d - 1.36) * 5.0, 2.0)) * 0.26) * sign;
        } else if (uStatus > 0.5) {
          float left = smoothstep(0.02, -0.02, q.x);
          m += RUSTY * (ring(d, 1.44, 0.018) + ring(d, 1.35, 0.1) * left * 0.75) * 0.75 * sign;
        } else {
          m += NEW * ring(d, 1.3, 0.008) * 0.55 * sign;
        }
        m += vec3(1.0, 0.58, 0.07) * min(uStep, 1.0) * (1.0 - uCalm) * (ring(d, 1.62, 0.028) + step(1.5, uStep) * ring(d, 1.78, 0.028));
        // The sign covers what is behind it, so its colour stays true over a bright galaxy
        float cover = min(1.0, max(m.r, max(m.g, m.b)));
        gl_FragColor = vec4((c * (1.0 - cover) + m) * smoothstep(3.2, 2.6, d), cover);
      }`,
  })
  material.blending = THREE.CustomBlending
  material.blendSrc = THREE.OneFactor
  material.blendDst = THREE.OneMinusSrcAlphaFactor
  return material
}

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
