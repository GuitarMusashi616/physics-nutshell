import { useRef } from 'react'
import * as THREE from 'three'
import { gloss, glow, join, lit, metal, place, span, turned, useMotion } from './shared/space'

const L = 1.08, G = 5.2
const PIVOT = 0.68
const START = 0.85
const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
const rod = new THREE.CylinderGeometry(1, 1, 1, 18)
const Z = -0.2 // the frame stands behind the swing

const base = turned([[0, -0.86], [0.42, -0.86], [0.44, -0.84], [0.44, -0.8], [0.41, -0.775], [0.36, -0.77], [0.34, -0.74], [0, -0.735]], 72)
const wood = lit({ roughness: 0.45, clearcoat: 0.8, clearcoatRoughness: 0.2 }, {
  fragment: `
    float grain = fbm(vec3(vP.x * 5., vP.y * 6., vP.z * 34. + 3. * noise(vP * 5.)));
    diffuseColor.rgb = mix(vec3(.20, .055, .025), vec3(.60, .22, .07), smoothstep(.25, .75, grain));`,
})
const stand = join([
  [rod, '#f5a638', span(v(0, -0.75, Z), v(0, PIVOT, Z), 0.026)],
  [turned([[0.026, -0.62], [0.05, -0.63], [0.075, -0.7], [0.1, -0.74], [0.026, -0.74]].reverse() as [number, number][], 36), '#f5a638', place({ at: [0, 0, Z] })],
  [new THREE.SphereGeometry(0.052, 28, 18), '#f5a638', place({ at: [0, PIVOT, Z] })],
  [turned([[0, 0.14], [0.02, 0.12], [0.012, 0.08], [0.03, 0.05], [0.03, 0.04]].reverse() as [number, number][], 24), '#f5a638', place({ at: [0, PIVOT, Z] })],
  [rod, '#f5a638', span(v(0, PIVOT, Z), v(0, PIVOT, 0.05), 0.02)],
  [new THREE.SphereGeometry(0.03, 24, 16), '#f5a638', place({ at: [0, PIVOT, 0.055] })],
])
const swing = join([
  [new THREE.CylinderGeometry(0.036, 0.036, 0.04, 28), '#dfe4f7', place({ turn: [Math.PI / 2, 0, 0] })],
  [rod, '#dfe4f7', span(v(0, 0, 0), v(0, -L, 0), 0.0095)],
  [new THREE.CylinderGeometry(0.03, 0.045, 0.05, 28), '#f5a638', place({ at: [0, -L + 0.145, 0] })],
])
const brass = metal('#ffffff', { vertexColors: true, side: THREE.DoubleSide })
const bobPaint = gloss('#d4122a', { envMapIntensity: 0.6 }, {
  fragment: 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .55, .08), smoothstep(.018, .014, abs(vP.y)));',
})

/** Scale behind the swing: a tick every 5 degrees, longer every 15 */
const scaleShape = new THREE.RingGeometry(L * 0.53, L * 0.66, 90, 1, -Math.PI / 2 - 1, 2)
const dial = glow(`
  float a = atan(vP.x, -vP.y) * 57.2958;
  float r = (length(vP.xy) - ${L * 0.53}) / ${L * 0.13};
  float major = lines(a / 15., .022) * step(.25, r);
  float minor = lines(a / 5., .05) * step(.62, r);
  float rim = smoothstep(.93, .97, r);
  light = vec3(.25, .75, 1.) * (max(max(major, minor), rim) * .75 + .05);`)

const angle = { value: START }, rate = { value: 0 }
/** A streak left behind the bob, longer when it moves faster */
const trailShape = new THREE.RingGeometry(L - 0.1, L + 0.1, 120, 1, -Math.PI / 2 - 1, 2)
const trail = glow(`
  float a = atan(vP.x, -vP.y);
  float behind = (uAngle - a) * sign(uRate) / max(abs(uRate) * .34, .001);
  float across = 1. - abs(length(vP.xy) - ${L}) / .1;
  float on = step(0., behind) * max(1. - behind, 0.);
  light = mix(vec3(1., .12, .25), vec3(1., .55, .15), across) * on * on * pow(max(across, 0.), 1.5) * .9;`,
{ uAngle: angle, uRate: rate }, { head: 'uniform float uAngle, uRate;' })

export default function Pendulum() {
  const arm = useRef<THREE.Group>(null!)
  const state = useRef({ angle: START, rate: 0 })
  useMotion((_, dt) => {
    // angle'' = -(g / L) sin(angle), stepped with a scheme that keeps the energy bounded
    const s = state.current
    const h = dt / 8
    for (let i = 0; i < 8; i++) {
      s.rate -= (G / L) * Math.sin(s.angle) * h
      s.angle += s.rate * h
    }
    angle.value = s.angle
    rate.value = s.rate
    arm.current.rotation.z = s.angle
  })
  return (
    <group rotation={[0.1, -0.38, 0]} position={[0, 0.02, 0.04]}>
      <mesh geometry={base} material={wood} />
      <mesh geometry={stand} material={brass} />
      <mesh geometry={scaleShape} material={dial} position={[0, PIVOT, Z + 0.05]} />
      <group position-y={PIVOT}>
        <mesh geometry={trailShape} material={trail} />
        <group ref={arm} rotation-z={START}>
          <mesh geometry={swing} material={brass} />
          <mesh material={bobPaint} position-y={-L}><sphereGeometry args={[0.135, 48, 32]} /></mesh>
        </group>
      </group>
    </group>
  )
}
