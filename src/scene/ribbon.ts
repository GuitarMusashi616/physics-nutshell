import * as THREE from 'three'
import { color, glow } from './glsl'

export const GOLD = color('#ffd257')

/** One flat strip along a curve. `look` is any four numbers the shader wants to know about it. */
export interface Strip { points: THREE.Vector3[]; colors: THREE.Color[]; look: [number, number, number, number] }

/** Merges strips into one geometry. The vertex shader turns them to face the camera. */
export function ribbon(strips: Strip[]) {
  const position: number[] = [], tangent: number[] = [], tint: number[] = [], look: number[] = [], strip: number[] = [], index: number[] = []
  const t = new THREE.Vector3()
  const c = new THREE.Color()
  for (const s of strips) {
    let along = 0
    const last = s.points.length - 1
    s.points.forEach((p, i) => {
      if (i) along += p.distanceTo(s.points[i - 1])
      t.subVectors(s.points[Math.min(i + 1, last)], s.points[Math.max(i - 1, 0)]).normalize()
      const f = (i / last) * (s.colors.length - 1)
      const j = Math.min(Math.floor(f), s.colors.length - 2)
      c.copy(s.colors[j]).lerp(s.colors[j + 1], f - j)
      for (const side of [-1, 1]) {
        position.push(p.x, p.y, p.z)
        tangent.push(t.x, t.y, t.z)
        tint.push(c.r, c.g, c.b)
        look.push(...s.look)
        strip.push(side, along, i / last)
      }
      const v = position.length / 3
      if (i < last) index.push(v - 2, v - 1, v, v - 1, v + 1, v)
    })
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  g.setAttribute('tangent3', new THREE.Float32BufferAttribute(tangent, 3))
  g.setAttribute('color', new THREE.Float32BufferAttribute(tint, 3))
  g.setAttribute('look', new THREE.Float32BufferAttribute(look, 4))
  g.setAttribute('strip', new THREE.Float32BufferAttribute(strip, 3))
  g.setIndex(index)
  return g
}

/** `width()` gives half the strip's width in world units, and `least()` the same in pixels. */
export const strip = (width: string, least: string, near = 8) => /* glsl */ `
  #define NEAR ${near.toFixed(2)}
  attribute vec3 tangent3, color, strip; attribute vec4 look;
  uniform float uPixel; uniform vec4 uActive;
  varying vec3 vColor, vStrip; varying vec4 vLook; varying float vClear;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vec3 way = cross(normalize((modelViewMatrix * vec4(tangent3, 0.0)).xyz), normalize(-mv.xyz));
    mv.xyz += normalize(way + vec3(1e-5)) * strip.x * max(${width}, ${least} * uPixel * -mv.z);
    gl_Position = projectionMatrix * mv;
    vColor = color; vStrip = strip; vLook = look;
    // Keep clear of the planets of an open galaxy, and of the camera
    vClear = mix(1.0, smoothstep(9.0, 24.0, distance(position, uActive.xyz)), uActive.w) * smoothstep(NEAR, NEAR * 6.0, -mv.z);
  }`


interface RibbonUniforms { uPixel: { value: number }; uActive: { value: THREE.Vector4 } }

/** The way to your goal: gold chevrons that march along it. Sizes are for half the strip's width. */
export const marchingChevrons = (uniforms: RibbonUniforms, width: number, least: number, near = 8) => glow({
  uniforms: { ...uniforms, uWidth: { value: width } },
  vertex: strip(width.toFixed(3), least.toFixed(1), near),
  fragment: /* glsl */ `
    uniform float uWidth; varying vec3 vColor, vStrip; varying float vClear;
    void main() {
      float s = fract(vStrip.y / uWidth / 6.0 + abs(vStrip.x) * 0.35 - uTime * 0.5);
      float mark = smoothstep(0.0, 0.08, s) * smoothstep(0.52, 0.44, s) * smoothstep(1.0, 0.82, abs(vStrip.x));
      gl_FragColor = vec4(vColor * (mark * 1.5 + 0.12) * vClear, 1.0);
    }`,
})
