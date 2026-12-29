import { useRef } from 'react'
import * as THREE from 'three'
import { gloss, join, lit, metal, place, span, turned, useMotion } from './shared/space'

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
const rod = new THREE.CylinderGeometry(1, 1, 1, 20)

// The tube points along +y and pivots at the origin
const tube = turned([[0.098, -0.5], [0.1, -0.49], [0.1, 0.42], [0.13, 0.46], [0.135, 0.47], [0.135, 0.68], [0.128, 0.69], [0.12, 0.68], [0.118, 0.56]], 56)
const tubePaint = gloss('#fff', { side: THREE.DoubleSide }, {
  fragment: `
    vec3 c = mix(vec3(.02, .1, .36), vec3(.78, .74, .64), smoothstep(.455, .459, vP.y));
    if (!gl_FrontFacing && vP.y > .5) c = vec3(.01);
    diffuseColor.rgb = c;`,
})
const band = (r: number, y: number, h: number) => turned([[r - 0.004, y - h], [r + 0.008, y - h + 0.004], [r + 0.012, y], [r + 0.008, y + h - 0.004], [r - 0.004, y + h]], 48)
const tubeBrass = join([
  [band(0.1, -0.47, 0.03), '#f5a638'], [band(0.1, 0.12, 0.022), '#f5a638'], [band(0.1, -0.14, 0.022), '#f5a638'],
  [band(0.102, 0.41, 0.018), '#f5a638'], [band(0.135, 0.665, 0.02), '#f5a638'],
  // focuser and eyepiece
  [turned([[0, -0.72], [0.035, -0.72], [0.045, -0.71], [0.045, -0.66], [0.036, -0.65], [0.036, -0.58], [0.055, -0.57], [0.07, -0.53], [0.098, -0.5]], 40), '#f5a638'],
  [rod, '#f5a638', span(v(-0.085, -0.58, 0), v(0.085, -0.58, 0), 0.009)],
  [new THREE.CylinderGeometry(0.03, 0.03, 0.022, 20), '#f5a638', place({ at: [0.09, -0.58, 0], turn: [0, 0, Math.PI / 2] })],
  [new THREE.CylinderGeometry(0.03, 0.03, 0.022, 20), '#f5a638', place({ at: [-0.09, -0.58, 0], turn: [0, 0, Math.PI / 2] })],
  // finder scope, on two brackets
  [turned([[0, -0.44], [0.02, -0.44], [0.024, -0.43], [0.024, -0.39], [0.017, -0.38], [0.02, -0.34], [0.027, -0.33], [0.027, -0.1], [0.036, -0.07], [0.036, -0.01], [0.03, -0.01]], 28), '#f7b95c', place({ at: [-0.165, 0, 0] })],
  [rod, '#c79a45', span(v(-0.09, -0.14, 0), v(-0.15, -0.14, 0), 0.012)],
  [rod, '#c79a45', span(v(-0.09, -0.32, 0), v(-0.15, -0.32, 0), 0.012)],
])
const objective = gloss('#123a8c', { emissive: '#3d8bff', emissiveIntensity: 0.6, roughness: 0.04, envMapIntensity: 1.2 })

const brass = metal('#ffffff', { vertexColors: true, roughness: 0.3, side: THREE.DoubleSide })
const wood = lit({ roughness: 0.5, clearcoat: 0.6, clearcoatRoughness: 0.3 }, {
  fragment: `
    float grain = fbm(vec3(vP.x * 30., vP.y * 3., vP.z * 30.));
    diffuseColor.rgb = mix(vec3(.36, .13, .035), vec3(.78, .38, .12), grain);`,
})

const top = (a: number, r: number, y: number) => v(Math.cos(a) * r, y, Math.sin(a) * r)
const legAngles = [Math.PI / 2 + 0.25, Math.PI / 2 + 0.25 + (2 * Math.PI) / 3, Math.PI / 2 + 0.25 + (4 * Math.PI) / 3]
const beam = new THREE.CylinderGeometry(1, 0.72, 1, 6)
const legs = join(legAngles.map((a) => [beam, '#fff', span(top(a, 0.43, -0.83), top(a, 0.07, -0.02), 0.036)]))
const base = join([
  // tray, stays, feet and hinges
  [turned([[0, -0.46], [0.1, -0.46], [0.11, -0.45], [0.11, -0.44], [0.1, -0.435], [0, -0.435]], 36), '#f5a638'],
  ...legAngles.flatMap((a): [THREE.BufferGeometry, string, THREE.Matrix4][] => [
    [rod, '#f5a638', span(top(a, 0.08, -0.447), top(a, 0.255, -0.447), 0.009)],
    [rod, '#f5a638', span(top(a, 0.4, -0.76), top(a, 0.445, -0.865), 0.034)],
    [new THREE.SphereGeometry(0.05, 20, 14), '#f5a638', place({ at: [Math.cos(a) * 0.085, -0.04, Math.sin(a) * 0.085] })],
  ]),
])
const stand = join([
  [turned([[0, -0.08], [0.09, -0.08], [0.105, -0.06], [0.105, 0], [0.09, 0.02], [0.05, 0.03], [0.04, 0.1], [0.055, 0.11], [0.055, 0.13], [0, 0.13]], 40), '#f5a638'],
  // yoke that holds the tube
  [new THREE.TorusGeometry(0.135, 0.018, 14, 32, Math.PI), '#f5a638', place({ at: [0, 0.27, 0], turn: [Math.PI, Math.PI / 2, 0] })],
  [new THREE.CylinderGeometry(0.036, 0.036, 0.035, 24), '#f5a638', place({ at: [0, 0.27, 0.145], turn: [Math.PI / 2, 0, 0] })],
  [new THREE.CylinderGeometry(0.036, 0.036, 0.035, 24), '#f5a638', place({ at: [0, 0.27, -0.145], turn: [Math.PI / 2, 0, 0] })],
])

const TILT = 0.85

export default function Telescope() {
  const head = useRef<THREE.Group>(null!)
  const barrel = useRef<THREE.Group>(null!)
  useMotion((t) => {
    head.current.rotation.y = -0.5 + Math.sin(t * 0.3) * 0.22
    barrel.current.rotation.z = -TILT + Math.sin(t * 0.43) * 0.07
  })
  return (
    <group rotation-x={0.12} position={[0, 0.02, 0]}>
      <mesh geometry={legs} material={wood} />
      <mesh geometry={base} material={brass} />
      <group ref={head} rotation-y={-0.5}>
        <mesh geometry={stand} material={brass} />
        <group ref={barrel} position={[0, 0.27, 0]} rotation-z={-TILT}>
          <mesh geometry={tube} material={tubePaint} />
          <mesh geometry={tubeBrass} material={brass} />
          <mesh material={objective} position-y={0.58} scale={[1, 0.22, 1]}><sphereGeometry args={[0.121, 36, 18]} /></mesh>
        </group>
      </group>
    </group>
  )
}
