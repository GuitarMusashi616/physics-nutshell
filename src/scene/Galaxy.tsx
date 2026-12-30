import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { Galaxy as GalaxyData } from '../data/types'
import { GALAXY_RADIUS } from '../lib/layout'
import { go } from '../lib/route'
import type { Quality } from '../lib/store'
import { damp, time } from './clock'
import { BILLBOARD, color, glow, NOISE } from './glsl'
import { setHotGalaxy } from './hot'
import { Marker } from './markers'
import { random } from './seeded'
import { useMapStatus } from './status'

/** Everything that makes one galaxy look unlike the next */
function shapeOf(id: string) {
  const next = random(id)
  return {
    arms: 2 + Math.floor(next() * 4),
    twist: 3.4 + next() * 3.2,
    tilt: [0.62 + next() * 0.6, 0, (next() - 0.5) * 1.1] as const,
    spin: (0.018 + next() * 0.02) * (next() < 0.5 ? -1 : 1),
    loose: 0.16 + next() * 0.2,
    seed: next() * 100,
  }
}
type Shape = ReturnType<typeof shapeOf>

/** Angle of an arm at distance r (0 to 1) from the middle. The gas shader below uses the same curve. */
const wind = (s: Shape, r: number) => s.twist * Math.pow(r, 0.65)

function starGeometry(galaxy: GalaxyData, s: Shape, count: number) {
  const next = random(`${galaxy.id} stars`)
  const spread = () => (next() + next() + next() - 1.5) / 1.5
  const at = new Float32Array(count * 3)
  const tint = new Float32Array(count * 3)
  const size = new Float32Array(count)
  const [core, arm] = galaxy.colors.map(color)
  const pale = arm.clone().lerp(color('#ffffff'), 0.65)
  const rose = arm.clone().offsetHSL(0.09, 0.1, 0.08)
  const c = new THREE.Color()
  for (let i = 0; i < count; i++) {
    const kind = next()
    let r: number, a: number, y: number
    if (kind < 0.16) {
      // The bulge: a squashed ball
      r = Math.pow(next(), 1.7) * 0.26
      a = next() * Math.PI * 2
      y = spread() * 0.16 * (1 - r * 2.5)
      c.copy(core).lerp(arm, r * 1.6)
    } else {
      const inArm = kind < 0.86
      r = 0.06 + 0.94 * Math.pow(next(), 0.85)
      a = inArm
        ? (Math.floor(next() * s.arms) / s.arms) * Math.PI * 2 + wind(s, r) + spread() * s.loose * (1.5 + 1.3 / s.arms) * (1.25 - r * 0.5)
        : next() * Math.PI * 2
      if (inArm) r *= 1 + spread() * 0.07
      y = spread() * 0.05 * (1.3 - r)
      c.copy(core).lerp(next() < 0.16 ? rose : arm, Math.min(1, 0.15 + r * 1.5))
      if (next() < 0.14) c.copy(pale)
    }
    at.set([Math.cos(a) * r * GALAXY_RADIUS, y * GALAXY_RADIUS, Math.sin(a) * r * GALAXY_RADIUS], i * 3)
    const big = next()
    size[i] = big > 0.985 ? 0.3 + next() * 0.24 : 0.06 + Math.pow(next(), 3) * 0.13
    c.multiplyScalar((big > 0.985 ? 0.55 : 0.5 + next() * 0.8) * (1.1 - r * 0.45)).toArray(tint, i * 3)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(at, 3))
  g.setAttribute('color', new THREE.BufferAttribute(tint, 3))
  g.setAttribute('size', new THREE.BufferAttribute(size, 1))
  return g
}

function useMaterials(galaxy: GalaxyData, s: Shape, quality: Quality) {
  const materials = useMemo(() => {
    const [core, arm] = galaxy.colors.map(color)
    /** Shared by the three layers: overall brightness, and how far inside the galaxy we are */
    const light = { value: 1 }
    const inside = { value: 0 }
    return {
      light, inside,
      stars: glow({
        uniforms: { uLight: light, uInside: inside, uScale: { value: 1 } },
        vertex: /* glsl */ `
          attribute float size; attribute vec3 color; uniform float uScale, uLight, uInside; varying vec3 vColor;
          void main() {
            float r = length(position) / ${GALAXY_RADIUS.toFixed(1)};
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * mv;
            float px = size * uScale / -mv.z;
            // Small stars keep a minimum size and dim instead; close up none may grow into a blob
            float shown = clamp(px, 1.6, mix(40.0, 7.0, uInside));
            gl_PointSize = shown;
            vColor = color * uLight * min(1.0, px * px / 2.56) * mix(1.0, 0.1 + 0.4 * smoothstep(0.1, 0.6, r), uInside) * smoothstep(1.0, 5.0, -mv.z);
          }`,
        fragment: /* glsl */ `
          varying vec3 vColor;
          void main() {
            float d = length(gl_PointCoord - 0.5) * 2.0;
            float a = exp(-d * d * 3.5) * smoothstep(1.0, 0.6, d);
            gl_FragColor = vec4(vColor, a);
          }`,
      }),
      gas: glow({
        octaves: quality === 'high' ? 4 : 2,
        uniforms: {
          uLight: light, uInside: inside, uCore: { value: core }, uArm: { value: arm },
          uArms: { value: s.arms }, uTwist: { value: s.twist }, uSeed: { value: s.seed },
        },
        vertex: 'varying vec2 vAt; void main() { vAt = position.xy * vec2(2.0, -2.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragment: /* glsl */ `
          uniform float uLight, uInside, uArms, uTwist, uSeed; uniform vec3 uCore, uArm; varying vec2 vAt;
          ${NOISE}
          void main() {
            float r = length(vAt);
            if (r > 1.0) discard;
            float turn = atan(vAt.y, vAt.x) - uTwist * pow(r, 0.65);
            vec2 q = r * vec2(cos(turn), sin(turn));
            float puff = fbm(vec3(q * 2.6, uSeed)) + 0.5;
            float wisp = fbm(vec3(vAt * 5.0, uSeed + 7.0)) + 0.5;
            float arm = pow(0.5 + 0.5 * cos(turn * uArms), 1.6);
            float lane = smoothstep(0.35, 0.9, 0.5 + 0.5 * cos(turn * uArms + 1.3)) * smoothstep(0.08, 0.3, r);
            float body = (arm * 0.85 + 0.12) * puff * mix(0.55, 1.3, wisp) * (1.0 - 0.6 * lane * wisp) * smoothstep(1.0, 0.25, r);
            vec3 c = mix(uCore, uArm, smoothstep(0.0, 0.45, r)) * body * 1.25;
            c += uCore * exp(-r * 9.0) * mix(0.9, 0.05, uInside);
            gl_FragColor = vec4(c * uLight * mix(1.0, 0.3, uInside), 1.0);
          }`,
      }),
      core: glow({
        uniforms: { uLight: light, uInside: inside, uCore: { value: core }, uArm: { value: arm }, uSize: { value: GALAXY_RADIUS * 1.25 } },
        vertex: BILLBOARD,
        fragment: /* glsl */ `
          uniform float uLight, uInside; uniform vec3 uCore, uArm; varying vec2 vUv2;
          void main() {
            float d = length(vUv2);
            float edge = smoothstep(1.0, 0.5, d);
            vec3 c = uCore * exp(-d * d * 260.0) * 2.4 + mix(uCore, uArm, 0.35) * exp(-d * 15.0) * 0.9 + uArm * exp(-d * 4.0) * 0.17;
            gl_FragColor = vec4(c * edge * uLight * mix(1.0, 0.14, uInside), 1.0);
          }`,
      }),
    }
  }, [galaxy, s, quality])
  useEffect(() => () => {
    materials.stars.dispose()
    materials.gas.dispose()
    materials.core.dispose()
  }, [materials])
  return materials
}

/** A turning spiral of stars and gas. While you are inside, it falls back to become the backdrop for the planets. */
export function Galaxy({ galaxy, active, visiting, away, hot, quality }: {
  galaxy: GalaxyData; active: boolean
  /** One of its planets is open */
  visiting: boolean
  /** Some other galaxy is open */
  away: boolean
  hot: boolean; quality: Quality
}) {
  const shape = useMemo(() => shapeOf(galaxy.id), [galaxy])
  const stars = useMemo(() => starGeometry(galaxy, shape, quality === 'high' ? 5200 : 1700), [galaxy, shape, quality])
  const materials = useMaterials(galaxy, shape, quality)
  const body = useRef<THREE.Group>(null)
  const disc = useRef<THREE.Group>(null)
  const status = useMapStatus().galaxy.get(galaxy.id)!
  const dpr = useThree((s) => s.viewport.dpr)

  useFrame(({ size, camera }, dt) => {
    const { light, inside } = materials
    inside.value = damp(inside.value, active ? 1 : 0, 2.6, dt)
    light.value = damp(light.value, hot ? 1.55 : visiting ? 0.7 : away ? 0.6 : 1, 5, dt)
    materials.stars.uniforms.uScale.value = (size.height * dpr) / (2 * Math.tan(((camera as THREE.PerspectiveCamera).fov * Math.PI) / 360))
    body.current!.position.z = -5.5 * inside.value
    body.current!.scale.setScalar(damp(body.current!.scale.x, hot ? 1.32 : active ? 1.6 : 1.2, 5, dt))
    disc.current!.rotation.y = time.value * shape.spin
  })

  const note = [
    status.steps && `${status.steps} on your route`,
    status.gaps && `${status.gaps} ${status.gaps === 1 ? 'gap' : 'gaps'}`,
    status.seen && `${status.seen} of ${galaxy.topics.length}`,
  ].filter(Boolean).join('\u00a0· ')

  return (
    <group position={galaxy.position}>
      <group ref={body}>
        <group rotation={[...shape.tilt]}>
          <group ref={disc}>
            <mesh rotation-x={-Math.PI / 2} scale={GALAXY_RADIUS * 2.1} material={materials.gas}><planeGeometry /></mesh>
            <points geometry={stars} material={materials.stars} />
          </group>
        </group>
        <mesh material={materials.core}><planeGeometry /></mesh>
      </group>
      {!active && !away && (
        <Marker id={galaxy.id} radius={GALAXY_RADIUS * 0.82} text={galaxy.title} note={note} hot={hot}
          className={`of-galaxy${status.gaps ? ' has-gaps' : ''}${status.steps ? ' on-route' : ''}`} priority={status.steps ? 2 : status.gaps ? 1 : 0}
          onSelect={() => go({ level: 'galaxy', galaxy: galaxy.id })} onHover={(over) => setHotGalaxy(over ? galaxy.id : null)} />
      )}
    </group>
  )
}
