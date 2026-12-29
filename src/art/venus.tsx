import { useRef } from 'react'
import * as THREE from 'three'
import { haze, lit, useMotion } from './shared/space'

const time = { value: 0 }

/** Clouds swept into a sideways Y by winds that are fastest at the equator, stirred by two polar vortices. */
const flow = /* glsl */ `
uniform float uTime;
float clouds(vec3 p) {
  float a = 2.2 * (p.y * p.y) - uTime * .02;
  p.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * p.xz;
  p *= vec3(1.5, 3.4, 1.5);
  float t = uTime * .05;
  vec3 w = vec3(noise(p + t), noise(p + vec3(5.2, 1.3 - t, 2.8)), noise(p + vec3(1.7, 9.2, 4.1 + t))) - .5;
  p += w * 1.7;
  w = vec3(noise(p * 1.9 + 3.), noise(p * 1.9 + 11. + t), noise(p * 1.9 + 23.)) - .5;
  p += w * .9;
  return noise(p * 1.4) * .62 + noise(p * vec3(2.6, 4., 2.6) + 4.) * .27 + noise(p * vec3(5., 9., 5.)) * .11;
}
`

const deck = lit({ roughness: 0.85 }, {
  uniforms: { uTime: time },
  head: flow,
  vertex: `
    float h = clouds(position / .84);
    moved = position * (1. + (h - .5) * .07);`,
  fragment: `
    vec3 p = normalize(vP);
    float h = clouds(p);
    const float e = .02;
    vec3 g = (vec3(clouds(p + vec3(e, 0., 0.)), clouds(p + vec3(0., e, 0.)), clouds(p + vec3(0., 0., e))) - h) / e;
    normal = tilt(normal, (g - p * dot(g, p)) * .075);
    vec3 c = mix(vec3(.40, .10, .02), vec3(.74, .30, .05), smoothstep(.22, .42, h));
    c = mix(c, vec3(.86, .55, .20), smoothstep(.4, .56, h));
    c = mix(c, vec3(.92, .80, .55), smoothstep(.55, .75, h));
    diffuseColor.rgb = c;`,
})
const air = haze('#ff9c3a', 0.97 / 0.84, 1.1, 2.4)

export default function Venus() {
  const globe = useRef<THREE.Mesh>(null!)
  useMotion((t) => {
    time.value = t
    // Venus turns backwards: clockwise seen from the north
    globe.current.rotation.y = -t * 0.08
  })
  return (
    <group rotation={[0.25, 0, 0.12]}>
      <mesh ref={globe} material={deck}><sphereGeometry args={[0.84, 128, 80]} /></mesh>
      <mesh material={air}><sphereGeometry args={[0.97, 64, 40]} /></mesh>
    </group>
  )
}
