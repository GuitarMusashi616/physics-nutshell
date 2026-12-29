import { useRef } from 'react'
import * as THREE from 'three'
import { gloss, join, lit, Many, metal, place, span, turned, useMotion } from './shared/space'

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
const UP = v(0, 1, 0)
const rod = new THREE.CylinderGeometry(1, 1, 1, 16)
const LENGTH = 1.12
const COLORS = ['#ff3b4e', '#35d06a', '#3f86ff']
// Right-handed: x to the right, y up, z towards the viewer
const directions = [v(1, 0, 0), v(0, 1, 0), v(0, 0, 1)]
const turnTo = directions.map((d) => new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d)))

const arrow = turned([[0, 0], [0.024, 0], [0.024, LENGTH - 0.17], [0.024, LENGTH - 0.17], [0.066, LENGTH - 0.18], [0.068, LENGTH - 0.17], [0.004, LENGTH], [0, LENGTH]], 28)
const letters: [THREE.Vector3, THREE.Vector3][][] = [
  [[v(-1, -1.4, 0), v(1, 1.4, 0)], [v(-1, 1.4, 0), v(1, -1.4, 0)]],
  [[v(0, -1.4, 0), v(0, 0, 0)], [v(0, 0, 0), v(-1, 1.4, 0)], [v(0, 0, 0), v(1, 1.4, 0)]],
  [[v(-1, 1.4, 0), v(1, 1.4, 0)], [v(1, 1.4, 0), v(-1, -1.4, 0)], [v(-1, -1.4, 0), v(1, -1.4, 0)]],
]
const letterAt: [number, number, number][] = [[LENGTH - 0.02, 0.13, 0], [0.13, LENGTH - 0.03, 0], [-0.13, 0.02, LENGTH - 0.02]]
const frame = join([
  ...directions.map((_, i): [THREE.BufferGeometry, string, THREE.Matrix4] => [arrow, COLORS[i], turnTo[i]]),
  ...letters.flatMap((strokes, i) => strokes.flatMap(([a, b]): [THREE.BufferGeometry, string, THREE.Matrix4][] => {
    const m = place({ at: letterAt[i], scale: 0.036 })
    return [
      [rod, COLORS[i], m.clone().multiply(span(a, b, 0.4))],
      [new THREE.SphereGeometry(0.4, 12, 8), COLORS[i], m.clone().multiply(place({ at: a.toArray() }))],
      [new THREE.SphereGeometry(0.4, 12, 8), COLORS[i], m.clone().multiply(place({ at: b.toArray() }))],
    ]
  })),
])
const paint = gloss('#ffffff', { vertexColors: true }, { fragment: 'totalEmissiveRadiance += diffuseColor.rgb * .25;' })

const ring = new THREE.TorusGeometry(0.029, 0.008, 8, 24).rotateX(Math.PI / 2)
const ticks = [1, 2, 3, 4].flatMap((n) => directions.map((d, i) => turnTo[i].clone().setPosition(d.clone().multiplyScalar(n * 0.2))))
const silver = metal('#dfe4f7')
const gold = gloss('#ffb01f', { emissive: '#ff8a00', emissiveIntensity: 0.45 })

const sleeve = new THREE.CylinderGeometry(0.043, 0.043, 1, 28, 1).translate(0, 0.5, 0)
const sleeves = COLORS.map((c) => gloss(c, { emissive: c, emissiveIntensity: 0.55, transparent: true, opacity: 0.8 }))
const dash = lit({ color: '#cfd8ff', emissive: '#9fb4ff', emissiveIntensity: 0.6 }, {
  head: 'varying float vDash;',
  vertex: '#ifdef USE_INSTANCING\nvDash = position.y * length(instanceMatrix[1].xyz);\n#endif',
  fragment: 'if (fract(vDash * 17.) > .55) discard;',
})
const shaft = turned([[0, 0], [0.038, 0], [0.038, 1]], 28)
const tipShape = turned([[0.038, 0], [0.09, -0.012], [0.094, 0], [0.005, 0.17], [0, 0.17]], 32)

// Scratch space for the frame loop
const tip = v(0, 0, 0), dir = v(0, 0, 0), mid = v(0, 0, 0), scale = v(0, 0, 0), a = v(0, 0, 0), b = v(0, 0, 0)
const q = new THREE.Quaternion(), m = new THREE.Matrix4()

export default function Axes() {
  const parts = useRef<THREE.Group>(null!)
  const shaftRef = useRef<THREE.Mesh>(null!)
  const tipRef = useRef<THREE.Mesh>(null!)
  const vector = useRef<THREE.Group>(null!)
  const guides = useRef<THREE.InstancedMesh>(null!)
  useMotion((t) => {
    tip.set(0.78 + 0.1 * Math.sin(t * 0.5), 0.68 + 0.14 * Math.sin(t * 0.37 + 1), 0.34 + 0.14 * Math.sin(t * 0.43 + 2))
    for (let i = 0; i < 3; i++) parts.current.children[i].scale.y = tip.getComponent(i)
    const length = tip.length()
    vector.current.quaternion.setFromUnitVectors(UP, dir.copy(tip).normalize())
    shaftRef.current.scale.y = length - 0.16
    tipRef.current.position.y = length - 0.17
    // the other nine edges of the box that has the vector as its diagonal
    let n = 0
    for (let i = 0; i < 3; i++) {
      for (let k = 1; k < 4; k++) {
        a.set(0, 0, 0)
        if (k & 1) a.setComponent((i + 1) % 3, tip.getComponent((i + 1) % 3))
        if (k & 2) a.setComponent((i + 2) % 3, tip.getComponent((i + 2) % 3))
        b.copy(a).setComponent(i, tip.getComponent(i))
        mid.copy(a).add(b).multiplyScalar(0.5)
        q.setFromUnitVectors(UP, directions[i])
        m.compose(mid, q, scale.set(0.011, tip.getComponent(i), 0.011))
        guides.current.setMatrixAt(n++, m)
      }
    }
    guides.current.instanceMatrix.needsUpdate = true
  })
  return (
    <group rotation={[0.32, -0.42, 0]} scale={0.92}>
      <group position={[-0.42, -0.45, -0.36]}>
        <mesh geometry={frame} material={paint} />
        <Many geometry={ring} material={silver} at={ticks} />
        <mesh material={silver}><sphereGeometry args={[0.066, 28, 20]} /></mesh>
        <group ref={parts}>
          {directions.map((_, i) => <mesh key={i} geometry={sleeve} material={sleeves[i]} rotation={new THREE.Euler().setFromRotationMatrix(turnTo[i])} />)}
        </group>
        <group ref={vector}>
          <mesh ref={shaftRef} geometry={shaft} material={gold} />
          <mesh ref={tipRef} geometry={tipShape} material={gold} />
        </group>
        <instancedMesh ref={guides} args={[rod, dash, 9]} frustumCulled={false} />
      </group>
    </group>
  )
}
