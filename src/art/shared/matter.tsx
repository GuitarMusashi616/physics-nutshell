import { useFrame } from '@react-three/fiber'
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CapsuleGeometry, CatmullRomCurve3, Color, ConeGeometry, DoubleSide,
  Group, InstancedBufferAttribute, InstancedBufferGeometry, MeshStandardMaterial, NormalBlending, Object3D, PlaneGeometry, Quaternion,
  ShaderMaterial, Vector3, type InstancedMesh, type MeshStandardMaterialParameters,
} from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { useReducedMotion } from '../../lib/motion'

/** Shared look and helpers for the matter, field and quantum models. */
export const INK = {
  coral: '#ff4f64', amber: '#ffb52e', mint: '#2fe0a8', sky: '#37b6ff', violet: '#8c62ff', pink: '#ff6fcf',
  cream: '#ffeccc', navy: '#2a3570', night: '#171d45', gold: '#f2b04a', copper: '#e8804a', steel: '#b9c6e4',
} as const

export const v3 = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
export const TAU = Math.PI * 2

/** Seeded random numbers in [0, 1), so every visit looks the same. */
export function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Calls `step` once to pose the model, then every frame unless the user prefers reduced motion. */
export function useAnim(step: (t: number, dt: number) => void, start = 0) {
  const still = useReducedMotion()
  const t = useRef(start)
  useLayoutEffect(() => step(t.current, 0), [])
  useFrame((_, delta) => {
    if (still) return
    const dt = Math.min(delta, 0.05)
    t.current += dt
    step(t.current, dt)
  })
}

/** Turns steadily, or with `sway` rocks around `yaw` so that a model with a front keeps facing us. */
export function Turn({ speed = 0.25, sway, yaw = 0, tilt = 0, children }: {
  speed?: number; sway?: number; yaw?: number; tilt?: number; children: ReactNode
}) {
  const ref = useRef<Group>(null!)
  useAnim((t) => { ref.current.rotation.y = yaw + (sway ? sway * Math.sin(t * speed * 2) : t * speed) })
  return <group rotation-x={tilt}><group ref={ref}>{children}</group></group>
}

const dummy = new Object3D()
/** Writes one instance transform without allocating. */
export function place(mesh: InstancedMesh, i: number, x: number, y: number, z: number, scale = 1) {
  dummy.position.set(x, y, z)
  dummy.scale.setScalar(scale)
  dummy.updateMatrix()
  mesh.setMatrixAt(i, dummy.matrix)
}

// Geometry

/** Reduces a geometry to position, normal and one flat colour, ready for `merge`. */
export function paint(geometry: BufferGeometry, color: string) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry
  for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal') g.deleteAttribute(name)
  const c = new Color(color)
  const colors = new Float32Array(g.attributes.position.count * 3)
  for (let i = 0; i < colors.length; i += 3) c.toArray(colors, i)
  g.setAttribute('color', new BufferAttribute(colors, 3))
  return g
}

export const merge = (parts: BufferGeometry[]) => mergeGeometries(parts)

/** `n` points spread evenly in parameter along a smooth curve through `points`. */
export const smooth = (points: Vector3[], n: number, closed = false) =>
  new CatmullRomCurve3(points, closed, 'centripetal').getPoints(n)

const UP = v3(0, 1, 0)
/** A round-ended rod from a to b. */
export function rod(a: Vector3, b: Vector3, radius: number, sides = 8) {
  const d = b.clone().sub(a)
  return new CapsuleGeometry(radius, d.length(), 3, sides)
    .applyQuaternion(new Quaternion().setFromUnitVectors(UP, d.normalize()))
    .translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2)
}

/** A cone centred on `at`, pointing along `dir`. */
export const cone = (at: Vector3, dir: Vector3, radius: number, height: number, sides = 10) =>
  new ConeGeometry(radius, height, sides)
    .applyQuaternion(new Quaternion().setFromUnitVectors(UP, dir.clone().normalize()))
    .translate(at.x, at.y, at.z)

/**
 * A tube through every point. `tint(u, color)` colours it from start (0) to end (1).
 * Carries `along`, the distance from the start, which `flow` materials use to move light down it.
 */
export function sweep(points: Vector3[], radius: number | ((u: number) => number), tint: string | ((u: number, c: Color) => void), sides = 6) {
  const n = points.length
  const position = new Float32Array(n * (sides + 1) * 3)
  const normal = new Float32Array(position.length)
  const color = new Float32Array(position.length)
  const along = new Float32Array(n * (sides + 1))
  const index: number[] = []
  const tangent = v3(), side = v3(), up = v3(), out = v3(), c = new Color(typeof tint === 'string' ? tint : undefined)
  tangent.subVectors(points[1], points[0]).normalize()
  up.set(0, 0, 1)
  if (Math.abs(tangent.z) > 0.9) up.set(0, 1, 0)
  let distance = 0
  for (let i = 0, k = 0; i < n; i++) {
    tangent.subVectors(points[Math.min(i + 1, n - 1)], points[Math.max(i - 1, 0)]).normalize()
    up.addScaledVector(tangent, -up.dot(tangent)).normalize()
    side.crossVectors(tangent, up)
    if (i) distance += points[i].distanceTo(points[i - 1])
    const u = i / (n - 1)
    const r = typeof radius === 'number' ? radius : radius(u)
    if (typeof tint !== 'string') tint(u, c)
    for (let j = 0; j <= sides; j++, k++) {
      const a = (j / sides) * TAU
      out.copy(up).multiplyScalar(Math.cos(a)).addScaledVector(side, Math.sin(a))
      out.toArray(normal, k * 3)
      out.multiplyScalar(r).add(points[i]).toArray(position, k * 3)
      c.toArray(color, k * 3)
      along[k] = distance
      if (i && j) index.push(k, k - 1, k - sides - 1, k - 1, k - sides - 2, k - sides - 1)
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(position, 3))
  g.setAttribute('normal', new BufferAttribute(normal, 3))
  g.setAttribute('color', new BufferAttribute(color, 3))
  g.setAttribute('along', new BufferAttribute(along, 1))
  g.setIndex(index)
  return g
}

/** Colour stops blended along a tube, with optional fade to black (invisible when additive) at the ends. */
export function ramp(stops: string[], fadeIn = 0, fadeOut = 0) {
  const colors = stops.map((s) => new Color(s))
  return (u: number, c: Color) => {
    const x = u * (colors.length - 1)
    const i = Math.min(Math.floor(x), colors.length - 2)
    c.lerpColors(colors[i], colors[i + 1], x - i)
    if (fadeIn) c.multiplyScalar(Math.min(1, u / fadeIn))
    if (fadeOut) c.multiplyScalar(Math.min(1, (1 - u) / fadeOut))
  }
}

type Stroke = [number, number][]
const arc = (cx: number, cy: number, rx: number, ry: number, from: number, to: number): Stroke =>
  Array.from({ length: 13 }, (_, i) => {
    const a = ((from + ((to - from) * i) / 12) * Math.PI) / 180
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]
  })
/** [advance, strokes] for the few characters the models need. Capitals are 1 tall, centred on 0. */
const GLYPHS: Record<string, [number, Stroke[]]> = {
  '|': [0.35, [[[0, -0.65], [0, 0.65]]]],
  '>': [0.4, [[[-0.12, 0.65], [0.14, 0], [-0.12, -0.65]]]],
  '0': [0.7, [arc(0, 0, 0.28, 0.48, 0, 360)]],
  '1': [0.55, [[[-0.18, 0.28], [0.04, 0.48], [0.04, -0.48]]]],
  '⁺': [0.5, [[[-0.16, 0.5], [0.16, 0.5]], [[0, 0.34], [0, 0.66]]]],
  '⁻': [0.5, [[[-0.16, 0.5], [0.16, 0.5]]]],
  N: [0.8, [[[-0.3, -0.5], [-0.3, 0.5], [0.3, -0.5], [0.3, 0.5]]]],
  S: [0.8, [[...arc(0, 0.24, 0.28, 0.25, 35, 270), ...arc(0, -0.25, 0.28, 0.25, 90, -145)]]],
  e: [0.7, [[[-0.27, -0.12], ...arc(0, -0.12, 0.28, 0.3, 0, 315)]]],
  μ: [0.75, [[[-0.32, -0.75], [-0.24, 0.2]], [[-0.27, -0.1], ...arc(-0.02, -0.12, 0.24, 0.28, 180, 350), [0.24, 0.2]], [[0.24, 0.2], [0.24, -0.3], [0.34, -0.4]]]],
  γ: [0.7, [[[-0.3, 0.12], [-0.2, 0.2], [-0.08, 0.08], [0.02, -0.35], [0, -0.7], [-0.08, -0.7], [-0.06, -0.4], [0.28, 0.2]]]],
}

/** Solid lettering made of rods, centred on the origin and facing +z. */
export function lettering(text: string, height: number, color: string, weight = 0.09) {
  const chars = [...text].map((ch) => GLYPHS[ch])
  let x = -chars.reduce((sum, [w]) => sum + w, 0) / 2
  const parts: BufferGeometry[] = []
  for (const [w, strokes] of chars) {
    for (const s of strokes) for (let i = 1; i < s.length; i++) {
      parts.push(paint(rod(v3(s[i - 1][0] + x + w / 2, s[i - 1][1]), v3(s[i][0] + x + w / 2, s[i][1]), weight, 6), color))
    }
    x += w
  }
  return merge(parts).scale(height, height, height)
}

// Materials

const RIM = /* glsl */ `#include <emissivemap_fragment>
  float rim = pow(max(1.0 - abs(dot(normalize(vViewPosition), normal)), 0.0), 3.0);
  totalEmissiveRadiance += (diffuseColor.rgb * 0.5 + vec3(0.10, 0.16, 0.34)) * rim;`

const SIGN = /* glsl */ `#include <color_fragment>
  vec2 mark = abs(normalize(vNormal).xy);
  float bar = smoothstep(0.13, 0.10, mark.y) * smoothstep(0.47, 0.44, mark.x);
  #ifdef PLUS
    bar = max(bar, smoothstep(0.13, 0.10, mark.x) * smoothstep(0.47, 0.44, mark.y));
  #endif
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.97, 0.9), bar);`

/** Painted-toy surface with a soft sky-coloured rim. Uses vertex colours unless given a `color`. */
export function gloss(params: MeshStandardMaterialParameters = {}) {
  const m = new MeshStandardMaterial({ roughness: 0.38, vertexColors: !params.color, ...params })
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', RIM) }
  return m
}

/** For spheres: gloss with a + or - sign that always faces the camera. */
export function charged(color: string, sign: '+' | '-', params: MeshStandardMaterialParameters = {}) {
  const m = new MeshStandardMaterial({ roughness: 0.38, color, ...params })
  if (sign === '+') m.defines = { ...m.defines, PLUS: '' }
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', RIM).replace('#include <color_fragment>', SIGN)
  }
  return m
}

const VIEW_VARYINGS = /* glsl */ `
  varying vec3 vN; varying vec3 vV; varying vec3 vL;
  void surface(vec4 mv, vec3 n) {
    vN = normalize(normalMatrix * n); vV = normalize(-mv.xyz);
    vL = normalize((viewMatrix * vec4(0.45, 0.56, 0.68, 0.0)).xyz);
  }`
const OUTPUT = /* glsl */ `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`

/** Cheap glass: clear face-on, bright at grazing angles, with a highlight from the scene light. */
export function glass(tint: string, { rim = '#dff1ff', body = 0.08, edge = 0.85, power = 2.2, doubleSide = true, shine = 1 } = {}) {
  return new ShaderMaterial({
    transparent: true, depthWrite: false, side: doubleSide ? DoubleSide : 0, forceSinglePass: !doubleSide,
    uniforms: { tint: { value: new Color(tint) }, rim: { value: new Color(rim) }, k: { value: v3(body, edge, power) } },
    vertexShader: `${VIEW_VARYINGS}
      void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); surface(mv, normal); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: /* glsl */ `
      uniform vec3 tint; uniform vec3 rim; uniform vec3 k; varying vec3 vN; varying vec3 vV; varying vec3 vL;
      void main() {
        vec3 n = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0); vec3 v = normalize(vV);
        float f = pow(max(1.0 - abs(dot(n, v)), 0.0), k.z);
        float spec = pow(max(dot(n, normalize(vL + v)), 0.0), 90.0) * ${shine.toFixed(1)};
        gl_FragColor = vec4(mix(tint, rim, f) + spec, clamp(k.x + k.y * f + spec, 0.0, 1.0));${OUTPUT}
      }`,
  })
}

/**
 * Light moving along `sweep` tubes. `base` is the steady brightness, `gain` the pulses, `freq` pulses per unit length.
 * Move it by advancing `uniforms.phase` (1 = one pulse spacing). `comet` gives pulses a tail.
 */
export function flow({ base = 0.35, gain = 1.6, freq = 3, comet = true, additive = true, sharp = 5 } = {}) {
  return new ShaderMaterial({
    transparent: additive, depthWrite: !additive, blending: additive ? AdditiveBlending : NormalBlending,
    uniforms: { phase: { value: 0 }, k: { value: v3(base, gain, freq) }, sharp: { value: sharp }, comet: { value: comet ? 1 : 0 } },
    vertexShader: `attribute float along; attribute vec3 color; varying float vA; varying vec3 vC; ${VIEW_VARYINGS}
      void main() { vA = along; vC = color; vec4 mv = modelViewMatrix * vec4(position, 1.0); surface(mv, normal); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: /* glsl */ `
      uniform float phase; uniform vec3 k; uniform float sharp; uniform float comet;
      varying float vA; varying vec3 vC; varying vec3 vN; varying vec3 vV;
      void main() {
        float f = fract(phase - vA * k.z);
        float pulse = exp(-sharp * mix(2.0 * abs(f - 0.5), f, comet));
        float facing = abs(dot(normalize(vN), normalize(vV)));
        gl_FragColor = vec4(vC * (k.x + k.y * pulse) * ${additive ? 'facing * facing' : '(0.35 + 0.65 * facing)'} + facing * pulse * pulse * k.y * 0.25 * dot(vC, vec3(0.33)), 1.0);${OUTPUT}
      }`,
  })
}

/** Soft round lights that face the camera. Write to the attributes `offset`, `tint` and `size`. */
export function dots(count: number, color = '#ffffff', size = 0.05) {
  const quad = new PlaneGeometry(2, 2)
  const g = new InstancedBufferGeometry()
  g.index = quad.index
  g.setAttribute('position', quad.attributes.position)
  g.instanceCount = count
  const c = new Color(color)
  const tint = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) c.toArray(tint, i * 3)
  g.setAttribute('offset', new InstancedBufferAttribute(new Float32Array(count * 3), 3))
  g.setAttribute('tint', new InstancedBufferAttribute(tint, 3))
  g.setAttribute('size', new InstancedBufferAttribute(new Float32Array(count).fill(size), 1))
  return g
}

/** `core` is the strength of the white-hot centre. `solid` dots cover what is behind them, so dense clouds keep their colour. */
export const glow = (core = 0.6, strength = 1, solid = false) => new ShaderMaterial({
  transparent: true, depthWrite: false, blending: solid ? NormalBlending : AdditiveBlending,
  uniforms: { k: { value: v3(core, strength) } },
  vertexShader: /* glsl */ `
    attribute vec3 offset; attribute vec3 tint; attribute float size; varying vec2 vP; varying vec3 vC;
    void main() {
      vP = position.xy; vC = tint;
      vec4 mv = modelViewMatrix * vec4(offset, 1.0);
      float s = size * length(modelViewMatrix[0].xyz);
      mv.xyz += vec3(position.xy * s, min(0.5 * s, 0.05)); // forward a little, so nearby lines do not slice the glow
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 k; varying vec2 vP; varying vec3 vC;
    void main() {
      float d = 1.0 - length(vP);
      if (d < 0.0) discard;
      gl_FragColor = ${solid ? 'vec4(vC, min(1.0, d * k.y))' : 'vec4((vC * d * d + k.x * smoothstep(0.6, 1.0, d)) * k.y, 1.0)'};${OUTPUT}
    }`,
})

/** Draws `dots`. Culling is off because the instances, not the quad, decide the bounds. */
export const Dots = ({ geometry, material }: { geometry: BufferGeometry; material: ShaderMaterial }) =>
  <mesh geometry={geometry} material={material} frustumCulled={false} />

/** Fixed glows, given as [x, y, z, size, colour]. */
export function lights(list: [number, number, number, number, string][]) {
  const g = dots(list.length)
  list.forEach(([x, y, z, size, color], i) => {
    g.attributes.offset.setXYZ(i, x, y, z)
    g.attributes.size.setX(i, size)
    const c = new Color(color)
    g.attributes.tint.setXYZ(i, c.r, c.g, c.b)
  })
  return g
}

/** Packs `count` balls of radius `r` into a tight, irregular cluster. */
export function cluster(count: number, r: number, seed: number) {
  const random = rng(seed)
  const balls = Array.from({ length: count }, () => v3(random() - 0.5, random() - 0.5, random() - 0.5).multiplyScalar(r * 6))
  const d = v3()
  for (let step = 0; step < 220; step++) {
    for (const b of balls) b.multiplyScalar(0.97)
    for (let i = 0; i < count; i++) for (let j = 0; j < i; j++) {
      d.subVectors(balls[i], balls[j])
      const gap = 2 * r * 0.94 - d.length()
      if (gap > 0) { d.setLength(gap / 2); balls[i].add(d); balls[j].sub(d) }
    }
  }
  return balls
}
