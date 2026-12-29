import { useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { gloss, useMotion } from './shared/space'

const cube = new RoundedBoxGeometry(1, 1, 1, 7, 0.15)

// Opposite faces add to 7, and 1, 2, 3 run anticlockwise around the corner they share.
const PIPS = /* glsl */ `
uniform vec3 uBody, uPip;
/** Nearest pip centre on a face showing n */
vec2 pip(vec2 p, int n) {
  const float s = .25;
  vec2 a = abs(p);
  vec2 best = vec2(9.);
  if (n == 1 || n == 3 || n == 5) best = vec2(0.);
  if (n == 2 || n == 3) { vec2 c = p.x + p.y > 0. ? vec2(s) : vec2(-s); if (distance(p, c) < distance(p, best)) best = c; }
  if (n >= 4) { vec2 c = sign(p) * s; if (distance(p, c) < distance(p, best)) best = c; }
  if (n == 6 && a.y < s * .5) best = vec2(sign(p.x) * s, 0.);
  return best;
}
`
const paint = (body: string, pip: string) => gloss('#ffffff', { roughness: 0.22, clearcoatRoughness: 0.05, envMapIntensity: 0.4 }, {
  uniforms: { uBody: { value: new THREE.Color(body) }, uPip: { value: new THREE.Color(pip) } },
  head: PIPS,
  fragment: `
    vec3 a = abs(vP);
    vec2 p; int n; vec3 u, w;
    if (a.z > a.x && a.z > a.y) { p = vP.xy; u = vec3(1,0,0); w = vec3(0,1,0); n = vP.z > 0. ? 1 : 6; }
    else if (a.x > a.y) { p = vP.zy; u = vec3(0,0,1); w = vec3(0,1,0); n = vP.x > 0. ? 2 : 5; }
    else { p = vP.xz; u = vec3(1,0,0); w = vec3(0,0,1); n = vP.y > 0. ? 3 : 4; }
    vec2 d = p - pip(p, n);
    float r = length(d) / (n == 1 ? .125 : .098);
    float inside = 1. - smoothstep(1. - fwidth(r), 1. + fwidth(r), r);
    // hollow pips: the surface leans towards the middle
    normal = tilt(normal, (u * d.x + w * d.y) * 11. * inside);
    diffuseColor.rgb = mix(uBody, uPip, inside);
    totalEmissiveRadiance += uBody * .12 * (1. - inside);`,
})

const dice = [
  { at: [-0.33, -0.2, 0.12], size: 0.62, turn: [0.52, 0.68, 0.1], axis: new THREE.Vector3(0.25, 1, 0.1).normalize(), speed: 0.35, material: paint('#d8101f', '#fff6e8') },
  { at: [0.42, 0.26, -0.12], size: 0.5, turn: [2.5, -0.5, 0.5], axis: new THREE.Vector3(-0.3, 1, 0.4).normalize(), speed: -0.45, material: paint('#1548e0', '#fff6e8') },
  { at: [0.4, -0.55, 0.25], size: 0.3, turn: [-0.8, 0.5, 2.0], axis: new THREE.Vector3(1, 0.6, 0).normalize(), speed: 0.55, material: paint('#ffb411', '#43170a') },
] as const

export default function Dice() {
  const group = useRef<THREE.Group>(null!)
  useMotion((t, dt) => {
    for (let i = 0; i < dice.length; i++) {
      const d = group.current.children[i]
      d.rotateOnAxis(dice[i].axis, dice[i].speed * dt)
      d.position.y = dice[i].at[1] + Math.sin(t * 1.1 + i * 2) * 0.025
    }
  })
  return (
    <group ref={group}>
      {dice.map((d, i) => <mesh key={i} geometry={cube} material={d.material} position={[...d.at]} rotation={[...d.turn]} scale={d.size} />)}
    </group>
  )
}
