import * as THREE from 'three'
import { time } from './clock'

export const NOISE = /* glsl */ `
vec3 hash3(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}
/* Gradient noise, about -0.7 to 0.7 */
float noise(vec3 p) {
  vec3 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  #define G(o) dot(hash3(i + o) * 2.0 - 1.0, f - o)
  return mix(
    mix(mix(G(vec3(0,0,0)), G(vec3(1,0,0)), u.x), mix(G(vec3(0,1,0)), G(vec3(1,1,0)), u.x), u.y),
    mix(mix(G(vec3(0,0,1)), G(vec3(1,0,1)), u.x), mix(G(vec3(0,1,1)), G(vec3(1,1,1)), u.x), u.y), u.z);
}
float fbm(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < OCTAVES; i++) { s += a * noise(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return s;
}
`

/** Ends every fragment shader here, so colours match whether or not post-processing is on. */
export const OUTPUT = /* glsl */ `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`

interface GlowOptions {
  uniforms?: Record<string, THREE.IUniform>
  vertex: string
  fragment: string
  octaves?: number
  depthTest?: boolean
  side?: THREE.Side
}

/** A shader for light: adds to what is behind it, writes no depth, and knows the time. */
export function glow({ uniforms, vertex, fragment, octaves = 4, depthTest = true, side = THREE.DoubleSide }: GlowOptions) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: time, ...uniforms },
    defines: { OCTAVES: octaves },
    vertexShader: `uniform float uTime;\n${vertex}`,
    fragmentShader: `uniform float uTime;\n${fragment.replace(/\}\s*$/, `${OUTPUT}}`)}`,
    transparent: true, depthWrite: false, depthTest, side, blending: THREE.AdditiveBlending,
  })
}

/** Vertex shader for a unit square that always faces the camera, `uSize` world units from middle to edge. */
export const BILLBOARD = /* glsl */ `
uniform float uSize;
varying vec2 vUv2;
void main() {
  vUv2 = position.xy * 2.0;
  vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  c.xy += vUv2 * uSize * length(modelMatrix[0].xyz);
  gl_Position = projectionMatrix * c;
}
`

export const color = (hex: string) => new THREE.Color(hex)
