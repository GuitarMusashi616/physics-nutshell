import { useRef } from 'react'
import * as THREE from 'three'
import { Flare, glow, haze, join, place, useMotion } from './shared/space'

const R = 0.17
/** Angle between the spin axis and the magnetic axis, which the beams follow */
const OBLIQUITY = 0.62
const time = { value: 0 }

const crust = glow(`
  vec3 p = normalize(vP);
  float n = fbm(p * 5. + vec3(0., uTime * .2, 0.));
  float cap = smoothstep(.82, .97, abs(p.y));
  light = mix(vec3(.05, .16, .75), vec3(.25, .75, 1.3), smoothstep(.3, .7, n)) * (.55 + .5 * facing);
  light += vec3(.5, .35, 1.2) * pow(1. - facing, 2.5);
  light = mix(light, vec3(2.2, 2.1, 2.4), cap);`,
{ uTime: time }, { head: 'uniform float uTime;', blending: THREE.NoBlending, transparent: false, depthWrite: true, side: THREE.FrontSide })

/** Dipole field lines, r = L sin^2(angle from the magnetic axis) */
const fieldLines = join([0.36, 0.52, 0.72].flatMap((L, shell) => Array.from({ length: 8 }, (_, k): [THREE.BufferGeometry, string, THREE.Matrix4] => {
  const start = Math.asin(Math.sqrt((R * 0.97) / L))
  const curve = new THREE.CatmullRomCurve3(Array.from({ length: 30 }, (_, i) => {
    const a = start + (i / 29) * (Math.PI - 2 * start)
    const r = L * Math.sin(a) ** 2
    return new THREE.Vector3(r * Math.sin(a), r * Math.cos(a), 0)
  }))
  return [new THREE.TubeGeometry(curve, 40, 0.0045, 6), '#fff', place({ turn: [0, ((k + shell * 0.5) / 8) * 2 * Math.PI, 0] })]
})))
const field = glow(`
  float r = length(vP);
  float pulse = pow(.5 + .5 * sin(r * 22. - uTime * 3.), 3.);
  light = mix(vec3(.45, .05, .9), vec3(.02, .28, .8), smoothstep(.2, .7, r)) * (.3 + .7 * pulse);`,
{ uTime: time }, { head: 'uniform float uTime;' })

const beamShape = new THREE.CylinderGeometry(0.15, 0.03, 0.97 - R, 48, 1, true).translate(0, (0.97 + R) / 2 - 0.01, 0)
const beam = glow(`
  float along = (length(vP) - ${R}) / ${0.97 - R};
  float ripple = .7 + .5 * noise(vec3(vP.xz * 9., vP.y * 9. - uTime * 6.));
  light = mix(vec3(1., 1.3, 1.9), vec3(.1, .45, 1.6), smoothstep(0., .7, along)) * pow(facing, 1.6) * pow(max(1. - along, 0.), 1.1) * ripple * 1.5;`,
{ uTime: time }, { head: 'uniform float uTime;' })

const air = haze('#6fb0ff', 1.35, 1.6, 2)
const axis = new THREE.CylinderGeometry(0.006, 0.006, 1.8, 8)
const axisGlow = glow('light = vec3(1., .55, .12) * step(.45, fract(vP.y * 16.)) * smoothstep(.9, .5, abs(vP.y)) * .8;')

export default function Pulsar() {
  const spin = useRef<THREE.Group>(null!)
  useMotion((t) => {
    time.value = t
    spin.current.rotation.y = 0.35 + t * 0.9
  })
  return (
    <group rotation={[0.2, 0, -0.2]}>
      <mesh geometry={axis} material={axisGlow} />
      <group ref={spin} rotation-y={0.35}>
        <group rotation-z={-OBLIQUITY}>
          <mesh material={crust}><sphereGeometry args={[R, 48, 32]} /></mesh>
          <mesh geometry={fieldLines} material={field} />
          <mesh geometry={beamShape} material={beam} />
          <mesh geometry={beamShape} material={beam} rotation-x={Math.PI} />
        </group>
      </group>
      <mesh material={air}><sphereGeometry args={[R * 1.35, 40, 28]} /></mesh>
      <Flare color="#4f8dff" size={0.42} strength={0.7} />
    </group>
  )
}
