import { useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { Flare, gloss, glow, join, lit, Many, metal, place, span, turned, useMotion } from './shared/space'

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
const rod = new THREE.CylinderGeometry(1, 1, 1, 12)

const bus = new RoundedBoxGeometry(0.34, 0.42, 0.34, 4, 0.025)
const foil = metal('#ffb52e', { roughness: 0.3, envMapIntensity: 1.1 }, {
  fragment: `
    vec3 p = vP * 26.;
    vec3 crease = sign(noise(p) - .5) * slope(p) + sign(noise(p * 2.1 + 7.) - .5) * slope(p * 2.1 + 7.);
    normal = tilt(normal, crease * .2);
    float strap = smoothstep(.012, .009, abs(abs(vP.y) - .12));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.75, .78, .9), strap);`,
})

const panel = new RoundedBoxGeometry(0.2, 0.4, 0.016, 2, 0.006)
const panels = [-1, 1].flatMap((s) => [0.345, 0.56, 0.775].map((x) => place({ at: [s * x, 0, 0] })))
const cells = lit({ roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.05 }, {
  fragment: `
    vec2 g = vec2(vP.x / .046, vP.y / .062);
    vec2 f = abs(fract(g) - .5);
    float gap = smoothstep(.43, .47, max(f.x, f.y));
    float corner = smoothstep(.78, .8, f.x + f.y);
    float bars = smoothstep(.1, .04, abs(fract(g.x * 3.) - .5)) * .35;
    float frame = step(.092, abs(vP.x)) + step(.186, abs(vP.y));
    vec3 blue = mix(vec3(.01, .05, .32), vec3(.03, .2, .75), hash(vec3(floor(g), 1.)) * .6 + .3 * (vP.y + .2) / .4);
    diffuseColor.rgb = mix(blue + bars * .25, vec3(.55, .6, .75), max(max(gap, corner) * .6, min(frame, 1.)));
    totalEmissiveRadiance += blue * .35 * (1. - gap);`,
})

const dishCurve: [number, number][] = Array.from({ length: 15 }, (_, i) => [0.004 + (i / 14) * 0.25, (i / 14) ** 2 * 0.085])
const dish = turned([...dishCurve, [0.258, 0.088], [0.256, 0.08], ...dishCurve.map(([r, y]): [number, number] => [r, y - 0.012]).reverse()], 56)
const dishPaint = gloss('#f4efe6', { side: THREE.DoubleSide }, {
  fragment: `
    float r = length(vP.xz);
    float ring = smoothstep(.004, .001, abs(r - .09)) + smoothstep(.004, .001, abs(r - .17));
    float rib = smoothstep(.02, .006, abs(sin(atan(vP.z, vP.x) * 6.)) * r) * step(.02, r);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .1, .02), smoothstep(.222, .226, r)) * (1. - .22 * min(ring + rib, 1.));`,
})
const feedTip = v(0, 0.2, 0)
const feed = join([
  ...[0, 1, 2].map((i): [THREE.BufferGeometry, string, THREE.Matrix4] => {
    const a = (i / 3) * Math.PI * 2
    return [rod, '#c9cfe6', span(v(Math.cos(a) * 0.2, 0.055, Math.sin(a) * 0.2), feedTip, 0.0055)]
  }),
  [new THREE.CylinderGeometry(0.018, 0.034, 0.05, 20), '#f5a638', place({ at: [0, 0.2, 0] })],
  [rod, '#8d93ad', span(v(0, -0.14, 0), v(0, 0.02, 0), 0.02)],
  [new THREE.SphereGeometry(0.04, 20, 14), '#8d93ad', place({ at: [0, -0.02, 0], scale: [1, 0.6, 1] })],
])

const fittings = join([
  [rod, '#c9cfe6', span(v(-0.26, 0, 0), v(0.26, 0, 0), 0.02)],
  ...[-1, 1].flatMap((s): [THREE.BufferGeometry, string, THREE.Matrix4][] => [
    [rod, '#c9cfe6', span(v(s * 0.17, 0, 0), v(s * 0.25, 0.12, 0), 0.008)],
    [rod, '#c9cfe6', span(v(s * 0.17, 0, 0), v(s * 0.25, -0.12, 0), 0.008)],
    [rod, '#c9cfe6', span(v(s * 0.245, -0.19, 0), v(s * 0.245, 0.19, 0), 0.009)],
    [rod, '#c9cfe6', span(v(s * 0.24, 0, -0.012), v(s * 0.87, 0, -0.012), 0.008)],
  ]),
  // camera barrel, thruster bell and whip antennas
  [turned([[0, 0], [0.075, 0], [0.075, 0.05], [0.065, 0.055], [0.065, 0.12], [0.055, 0.12], [0.05, 0.07], [0, 0.07]], 32), '#59607f', place({ at: [0, -0.06, 0.165], turn: [Math.PI / 2, 0, 0] })],
  [turned([[0.03, 0.04], [0.035, 0], [0.08, -0.1], [0.072, -0.1], [0.025, 0]], 28), '#59607f', place({ at: [0, -0.23, 0] })],
  [rod, '#e8ebf7', span(v(-0.13, -0.2, 0.13), v(-0.24, -0.62, 0.2), 0.005)],
  [rod, '#e8ebf7', span(v(0.13, -0.2, 0.13), v(0.24, -0.62, 0.2), 0.005)],
  [new THREE.SphereGeometry(0.014, 12, 10), '#ff5a3c', place({ at: [-0.24, -0.62, 0.2] })],
  [new THREE.SphereGeometry(0.014, 12, 10), '#ff5a3c', place({ at: [0.24, -0.62, 0.2] })],
])
const alloy = metal('#ffffff', { vertexColors: true, roughness: 0.35 })
const lens = gloss('#0c1c5c', { roughness: 0.05, emissive: '#2a5bff', emissiveIntensity: 0.5, envMapIntensity: 1 })

const signalShape = new THREE.CircleGeometry(1, 64)
const signal = glow(`
  float d = length(vP.xy);
  light = vec3(.15, .9, 1.) * smoothstep(.09, .0, abs(d - .88)) * uFade;`,
{ uFade: { value: 1 } }, { head: 'uniform float uFade;' })
const signals = [0, 1, 2].map(() => signal.clone())

export default function Satellite() {
  const body = useRef<THREE.Group>(null!)
  const waves = useRef<THREE.Group>(null!)
  const beacon = useRef<THREE.Mesh>(null!)
  useMotion((t) => {
    body.current.rotation.y = -0.45 + Math.sin(t * 0.35) * 0.35
    body.current.rotation.x = 0.28 + Math.sin(t * 0.27) * 0.06
    beacon.current.visible = t % 1.6 < 0.9
    for (let i = 0; i < 3; i++) {
      const w = waves.current.children[i]
      const age = (t * 0.4 + i / 3) % 1
      w.position.y = 0.2 + age * 0.3
      w.scale.setScalar(0.05 + age * 0.13)
      signals[i].uniforms.uFade.value = Math.sin(age * Math.PI) * 0.9
    }
  })
  return (
    <group rotation={[0, 0, -0.16]}>
      <group ref={body} rotation={[0.28, -0.45, 0]} position={[0, -0.08, 0]}>
        <mesh geometry={bus} material={foil} />
        <mesh geometry={fittings} material={alloy} />
        <mesh material={lens} position={[0, -0.06, 0.235]} scale={[1, 1, 0.5]}><sphereGeometry args={[0.053, 24, 16]} /></mesh>
        <Many geometry={panel} material={cells} at={panels} />
        <group position={[0, 0.34, 0.03]} rotation={[0.5, 0, 0]}>
          <mesh geometry={dish} material={dishPaint} />
          <mesh geometry={feed} material={alloy} />
          <group ref={waves}>
            {signals.map((m, i) => <mesh key={i} geometry={signalShape} material={m} rotation-x={Math.PI / 2} />)}
          </group>
        </group>
        <group ref={beacon}><Flare color="#ff4326" size={0.09} strength={1.6} at={[0.12, 0.17, 0.175]} /></group>
      </group>
    </group>
  )
}
