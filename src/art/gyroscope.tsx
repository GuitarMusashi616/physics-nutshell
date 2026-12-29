import { useRef } from 'react'
import * as THREE from 'three'
import { gloss, glow, join, metal, place, plate, span, turned, useMotion } from './shared/space'

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
const rod = new THREE.CylinderGeometry(1, 1, 1, 18)

const PIVOT = -0.4, TILT = 0.42
const CENTRE = 0.6, CAGE = 0.48, TIP = 1.2
/** The rotor spins anticlockwise seen from above. Gravity's torque r x mg then makes the axis precess anticlockwise too. */
const SPIN = 7, PRECESS = 0.5

const rotor = join([
  [turned([[0.29, -0.055], [0.38, -0.06], [0.4, -0.045], [0.4, 0.045], [0.38, 0.06], [0.29, 0.055], [0.275, 0.04], [0.275, -0.04], [0.29, -0.055]], 80), '#f5a638'],
  [turned([[0, -0.09], [0.05, -0.09], [0.07, -0.05], [0.07, 0.05], [0.05, 0.09], [0, 0.09]], 36), '#f5a638'],
])
const spokeShape = new THREE.Shape()
spokeShape.moveTo(0.05, -0.05)
spokeShape.quadraticCurveTo(0.17, -0.012, 0.285, -0.075)
spokeShape.lineTo(0.285, 0.075)
spokeShape.quadraticCurveTo(0.17, 0.012, 0.05, 0.05)
const spoke = plate(spokeShape, 0.045, 0.012, 10)
const spokes = join(['#e3202f', '#ff8a12', '#e3202f', '#ff8a12', '#e3202f', '#19b7c9'].map((c, i) =>
  [spoke, c, place({ turn: [0, (i / 6) * 2 * Math.PI, 0] }).multiply(place({ turn: [-Math.PI / 2, 0, 0] }))]))

const hoop = new THREE.TorusGeometry(CAGE, 0.021, 14, 96)
const cage = join([
  [hoop, '#2f6bff'],
  [hoop, '#2f6bff', place({ turn: [0, Math.PI / 2, 0] })],
  [hoop, '#2f6bff', place({ turn: [Math.PI / 2, 0, 0] })],
])
const axle = join([
  [rod, '#dfe4f7', span(v(0, -CAGE, 0), v(0, CAGE, 0), 0.016)],
  [turned([[0, -CENTRE], [0.012, -CENTRE + 0.01], [0.03, -CAGE - 0.03], [0.045, -CAGE], [0.03, -CAGE + 0.03], [0, -CAGE + 0.04]], 28), '#dfe4f7'],
  [turned([[0, CAGE - 0.04], [0.03, CAGE - 0.03], [0.045, CAGE], [0.03, CAGE + 0.03], [0.022, CAGE + 0.06], [0.03, CAGE + 0.085], [0.02, TIP - CENTRE], [0, TIP - CENTRE]], 28), '#dfe4f7'],
])
const pedestal = turned([
  [0, -0.94], [0.3, -0.94], [0.32, -0.92], [0.32, -0.89], [0.29, -0.87], [0.2, -0.85], [0.1, -0.78], [0.055, -0.68], [0.05, -0.6],
  [0.075, -0.57], [0.075, -0.55], [0.045, -0.53], [0.04, -0.47], [0.06, -0.43], [0.055, -0.41], [0.02, PIVOT - 0.015], [0, PIVOT - 0.02],
], 56)

const brass = metal('#ffffff', { vertexColors: true, roughness: 0.22 })
const enamel = gloss('#ffffff', { vertexColors: true })
const navy = gloss('#27337d', {}, {
  fragment: 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.95, .5, .08), step(abs(vP.y + .56), .018) + step(abs(vP.y + .905), .017));',
})

// The circle the end of the axis draws as it precesses, brightest just behind it
const track = new THREE.TorusGeometry(TIP * Math.sin(TILT), 0.009, 8, 120).rotateX(Math.PI / 2)
const turn = { value: 0 }
const trackGlow = glow(`
  float lag = fract((uTurn - atan(-vP.z, vP.x)) / 6.28318);
  light = vec3(.1, .85, 1.) * (.12 + pow(1. - lag, 3.) * 1.2);`,
{ uTurn: turn }, { head: 'uniform float uTurn;' })

export default function Gyroscope() {
  const precession = useRef<THREE.Group>(null!)
  const spin = useRef<THREE.Group>(null!)
  useMotion((t) => {
    turn.value = 0.6 + t * PRECESS
    precession.current.rotation.y = turn.value
    spin.current.rotation.y = t * SPIN
  })
  return (
    <group rotation-x={0.36} position-y={0.03}>
      <mesh geometry={pedestal} material={navy} />
      <mesh geometry={track} material={trackGlow} position-y={PIVOT + TIP * Math.cos(TILT)} />
      <group ref={precession} position-y={PIVOT} rotation-y={0.6}>
        <group rotation-z={-TILT}>
          <group position-y={CENTRE}>
            <mesh geometry={cage} material={enamel} />
            <mesh geometry={axle} material={brass} />
            <group ref={spin}>
              <mesh geometry={rotor} material={brass} />
              <mesh geometry={spokes} material={enamel} />
            </group>
          </group>
        </group>
      </group>
    </group>
  )
}
