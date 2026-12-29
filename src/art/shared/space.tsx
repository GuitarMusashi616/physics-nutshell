import { useFrame } from '@react-three/fiber'
import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { useReducedMotion } from '../../lib/motion'

// Motion

/** Calls `update` every frame with seconds of motion so far. Time stands still under reduced motion. */
export function useMotion(update: (t: number, dt: number) => void) {
  const still = useReducedMotion()
  const t = useRef(0)
  useFrame((_, delta) => {
    const dt = still ? 0 : Math.min(delta, 0.05)
    t.current += dt
    update(t.current, dt)
  })
}

// Randomness

/** Seeded random numbers in [0, 1) (mulberry32) */
export function random(seed: number) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Geometry

type Placement = { at?: [number, number, number]; turn?: [number, number, number]; scale?: number | [number, number, number] }

export function place({ at = [0, 0, 0], turn = [0, 0, 0], scale = 1 }: Placement) {
  return new THREE.Matrix4().compose(
    new THREE.Vector3(...at),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn)),
    typeof scale === 'number' ? new THREE.Vector3(scale, scale, scale) : new THREE.Vector3(...scale),
  )
}

/** A matrix that carries a Y-up unit-length part onto the segment from `a` to `b` */
export function span(a: THREE.Vector3, b: THREE.Vector3, width = 1) {
  const d = b.clone().sub(a)
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())
  return new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(width, d.length(), width))
}

/** Bakes coloured parts into one mesh, to be drawn with `vertexColors` in one call. */
export function join(parts: [geometry: THREE.BufferGeometry, color: string, matrix?: THREE.Matrix4][]) {
  return mergeGeometries(parts.map(([source, color, matrix]) => {
    const g = source.index ? source.toNonIndexed() : source.clone()
    for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal') g.deleteAttribute(name)
    if (matrix) g.applyMatrix4(matrix)
    const c = new THREE.Color(color)
    const colors = new Float32Array(g.attributes.position.count * 3)
    for (let i = 0; i < colors.length; i += 3) c.toArray(colors, i)
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return g
  }))
}

/** Lathe from [radius, height] pairs, bottom to top. Repeat a point to keep a hard edge there. */
export const turned = (profile: [number, number][], segments = 48) =>
  new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), segments)

/** Extruded outline with rounded edges, centred in depth */
export function plate(shape: THREE.Shape, depth: number, bevel: number, curveSegments = 24) {
  return new THREE.ExtrudeGeometry(shape, {
    depth: depth - 2 * bevel, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments,
  }).translate(0, 0, bevel - depth / 2)
}

/** Draws one geometry many times in one call. `at` and `colors` must be constants. */
export function Many({ geometry, material, at, colors }: {
  geometry: THREE.BufferGeometry; material: THREE.Material; at: THREE.Matrix4[]; colors?: string[]
}) {
  const ref = useRef<THREE.InstancedMesh>(null!)
  useLayoutEffect(() => {
    at.forEach((m, i) => ref.current.setMatrixAt(i, m))
    colors?.forEach((c, i) => ref.current.setColorAt(i, new THREE.Color(c)))
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.computeBoundingSphere()
  }, [at, colors])
  return <instancedMesh ref={ref} args={[geometry, material, at.length]} />
}

// Materials

/** hash(vec3), noise(vec3) and fbm(vec3), all in 0..1 */
export const NOISE = /* glsl */ `
float hash(vec3 p) {
  p = fract(p * vec3(.1031, .1030, .0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) {
  float v = 0., a = .5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = mat3(0., .8, .6, -.8, .36, -.48, -.6, -.48, .64) * p * 2.03;
    a *= .5;
  }
  return v / .97;
}
`

/** Fragment only: thin lines at every whole value of `v`, sharp at any distance */
const LINES = /* glsl */ `
float lines(float v, float width) {
  return 1. - smoothstep(width, width + fwidth(v) * 1.4, abs(fract(v - .5) - .5));
}
`

/** A soft studio to reflect: a key light upper right, a cool rim light on the left, a dim violet floor. */
const studio = (() => {
  const w = 256, h = 128
  const data = new Uint16Array(w * h * 4)
  const d = new THREE.Vector3()
  const key = new THREE.Vector3(0.5, 0.6, 0.65).normalize()
  const rim = new THREE.Vector3(-0.9, 0.25, 0.2).normalize()
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const lat = ((j + 0.5) / h - 0.5) * Math.PI, lon = ((i + 0.5) / w - 0.5) * 2 * Math.PI
      d.set(Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon))
      const k = 5 * THREE.MathUtils.smoothstep(d.dot(key), 0.86, 0.95)
      const l = 2.2 * THREE.MathUtils.smoothstep(d.dot(rim), 0.8, 0.97)
      const sky = THREE.MathUtils.smoothstep(d.y, -0.25, 0.7)
      const rgb = [0.12 + 0.5 * sky + k + 0.4 * l, 0.1 + 0.6 * sky + 0.95 * k + 0.8 * l, 0.24 + 0.8 * sky + 0.85 * k + l]
      rgb.forEach((v, c) => { data[(j * w + i) * 4 + c] = THREE.DataUtils.toHalfFloat(v) })
      data[(j * w + i) * 4 + 3] = THREE.DataUtils.toHalfFloat(1)
    }
  }
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat, THREE.HalfFloatType)
  t.mapping = THREE.EquirectangularReflectionMapping
  t.magFilter = t.minFilter = THREE.LinearFilter
  t.needsUpdate = true
  return t
})()

export type Uniforms = Record<string, THREE.IUniform>

/** Extra GLSL for `lit`. Fragment code may change diffuseColor, roughnessFactor, metalnessFactor, normal and totalEmissiveRadiance. */
interface Patch { uniforms?: Uniforms; head?: string; attributes?: string; vertex?: string; fragment?: string }

/** Physically lit material with optional procedural surface. `vP` is the object-space position in both stages. */
export function lit(params: THREE.MeshPhysicalMaterialParameters, { uniforms = {}, head = '', attributes = '', vertex = '', fragment = '' }: Patch = {}) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.45, ...params })
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms)
    const common = `#include <common>\nvarying vec3 vP;\n${NOISE}\n${head}`
    s.vertexShader = s.vertexShader.replace('#include <common>', `${attributes}\n${common}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\nvP = position;\nvec3 moved = position;\n${vertex}`)
      .replace('#include <begin_vertex>', 'vec3 transformed = moved;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', common)
      .replace('#include <clipping_planes_pars_fragment>', `#include <clipping_planes_pars_fragment>\n${BUMP}${LINES}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${fragment}`)
  }
  m.customProgramCacheKey = () => head + attributes + vertex + fragment
  return m
}

/** `tilt` leans the view-space normal against an object-space slope, whatever the model's scale. `slope` is the gradient of `noise`. */
const BUMP = /* glsl */ `
uniform mat3 normalMatrix;
vec3 tilt(vec3 n, vec3 gradient) {
  vec3 g = normalMatrix * gradient / length(normalMatrix[0]);
  return normalize(n - g + dot(g, n) * n);
}
vec3 slope(vec3 p) {
  const vec2 e = vec2(.04, 0.);
  return vec3(noise(p + e.xyy) - noise(p - e.xyy), noise(p + e.yxy) - noise(p - e.yxy), noise(p + e.yyx) - noise(p - e.yyx)) / (2. * e.x);
}
`

/** Polished metal, reflecting the studio */
export const metal = (color: string, params: THREE.MeshPhysicalMaterialParameters = {}, patch?: Patch) =>
  lit({ color, metalness: 0.9, roughness: 0.28, envMap: studio, ...params }, patch)

/** Glossy lacquer, reflecting the studio */
export const gloss = (color: string, params: THREE.MeshPhysicalMaterialParameters = {}, patch?: Patch) =>
  lit({ color, roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.12, envMap: studio, envMapIntensity: 0.32, ...params }, patch)

/**
 * Unlit additive glow. The fragment code sets `vec3 light` (and `alpha`, if the blending uses it). It can read vP (object position), vUv, lines(),
 * and `facing`, which is 1 where the surface faces the eye and 0 at its edge.
 */
export function glow(fragment: string, uniforms: Uniforms = {}, { vertex = '', head = '', ...params }: THREE.ShaderMaterialParameters & { vertex?: string; head?: string } = {}) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, ...params, uniforms,
    vertexShader: `
      varying vec3 vP, vNormalView, vEye; varying vec2 vUv;
      ${NOISE}
      ${head}
      void main() {
        vP = position; vUv = uv;
        vec3 moved = position;
        ${vertex}
        vec4 mv = modelViewMatrix * vec4(moved, 1.);
        vNormalView = normalMatrix * normal; vEye = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec3 vP, vNormalView, vEye; varying vec2 vUv;
      ${NOISE}
      ${LINES}
      ${head}
      void main() {
        float facing = min(abs(dot(normalize(vNormalView), normalize(vEye))), 1.);
        vec3 light = vec3(0.);
        float alpha = 1.;
        ${fragment}
        gl_FragColor = vec4(light, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
}

/** An atmosphere. Draw it on a sphere `ratio` times the planet's radius: brightest at the planet's edge, fading out into space. */
export const haze = (color: string, ratio: number, strength = 1, power = 3) => glow(`
  float day = .3 + .7 * smoothstep(-.5, .6, dot(normalize(mat3(vWorld) * vP), normalize(vec3(4., 5., 6.))));
  float rim = gl_FrontFacing
    ? (facing < uEdge ? 0. : .4 * pow(1. - (facing - uEdge) / (1. - uEdge), uPower + 1.))
    : pow(min(facing / uEdge, 1.), uPower);
  light = uColor * day * rim;`,
  { uColor: { value: new THREE.Color(color).multiplyScalar(strength) }, uPower: { value: power }, uEdge: { value: Math.sqrt(1 - ratio ** -2) } },
  { head: 'uniform vec3 uColor; uniform float uEdge, uPower; varying mat4 vWorld;', vertex: 'vWorld = modelMatrix;' },
)

// Sprites

export interface Sprite { at: [number, number, number]; size: number; color: THREE.Color; seed?: number }

/** Camera-facing quads, all in one draw call */
export function sprites(list: Sprite[]) {
  const g = new THREE.InstancedBufferGeometry()
  const quad = new THREE.PlaneGeometry(2, 2)
  g.index = quad.index
  g.setAttribute('position', quad.attributes.position)
  g.setAttribute('uv', quad.attributes.uv)
  g.setAttribute('iPos', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap((s) => s.at)), 3))
  g.setAttribute('iSize', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap((s) => [s.size, s.seed ?? 0])), 2))
  g.setAttribute('iColor', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap((s) => s.color.toArray())), 3))
  return g
}

/**
 * Additive material for `sprites`. Vertex code may move `center` and change `size` and `tint`; it can read `seed`.
 * Fragment code may change `shape`, the brightness at `q` (-1..1 across the quad).
 */
export function spriteMaterial(uniforms: Uniforms = {}, { head = '', vertex = '', fragment = '' } = {}) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms,
    vertexShader: `
      attribute vec3 iPos, iColor; attribute vec2 iSize;
      varying vec2 q; varying vec3 tint; varying float vSeed;
      ${NOISE}
      ${head}
      void main() {
        q = position.xy; tint = iColor; vSeed = iSize.y;
        vec3 center = iPos; float size = iSize.x, seed = iSize.y;
        ${vertex}
        vec4 mv = modelViewMatrix * vec4(center, 1.);
        mv.xy += position.xy * size * length(modelMatrix[0].xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec2 q; varying vec3 tint; varying float vSeed;
      ${NOISE}
      ${head}
      void main() {
        float d = length(q);
        float shape = smoothstep(1., 0., d); shape *= shape * shape;
        ${fragment}
        gl_FragColor = vec4(tint * shape, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
}

const flareMaterial = spriteMaterial()

/** One round glow */
export function Flare({ color, size, strength = 1, at = [0, 0, 0] }: { color: string; size: number; strength?: number; at?: [number, number, number] }) {
  const geometry = useMemo(
    () => sprites([{ at: [0, 0, 0], size, color: new THREE.Color(color).multiplyScalar(strength) }]),
    [color, size, strength],
  )
  return <mesh geometry={geometry} material={flareMaterial} position={at} frustumCulled={false} />
}
