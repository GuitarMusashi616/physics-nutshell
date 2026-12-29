import { useRef } from 'react'
import * as THREE from 'three'
import { Flare, gloss, glow, join, metal, place, plate, turned, useMotion } from './shared/space'

/** Smooth hull through superellipse cross-sections: [z, half width, half height, centre y, squareness] */
function loft(sections: [number, number, number, number, number][], rows = 56, cols = 48) {
  const size = new THREE.CatmullRomCurve3(sections.map(([z, w, h]) => new THREE.Vector3(z, w, h)))
  const form = new THREE.CatmullRomCurve3(sections.map(([, , , y, n]) => new THREE.Vector3(y, n, 0)))
  const pos: number[] = [], index: number[] = []
  for (let i = 0; i <= rows; i++) {
    const { x: z, y: w, z: h } = size.getPoint(i / rows)
    const { x: y, y: n } = form.getPoint(i / rows)
    for (let j = 0; j < cols; j++) {
      const c = Math.cos((j / cols) * 2 * Math.PI), s = Math.sin((j / cols) * 2 * Math.PI)
      pos.push(w * Math.sign(c) * Math.abs(c) ** (2 / n), y + h * Math.sign(s) * Math.abs(s) ** (2 / n), z)
      const a = i * cols + j, b = i * cols + ((j + 1) % cols)
      if (i < rows) index.push(a, b, a + cols, b, b + cols, a + cols)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}

const fuselage = loft([
  [-0.62, 0.07, 0.06, 0.02, 2.4], [-0.55, 0.13, 0.11, 0.02, 2.6], [-0.3, 0.17, 0.15, 0.01, 2.8], [0.05, 0.165, 0.13, 0, 2.7],
  [0.4, 0.115, 0.085, -0.02, 2.4], [0.7, 0.055, 0.04, -0.035, 2.1], [0.88, 0.004, 0.004, -0.04, 2],
])
const canopy = loft([
  [-0.12, 0.004, 0.004, 0.115, 2], [-0.02, 0.07, 0.06, 0.115, 2], [0.14, 0.086, 0.1, 0.09, 2], [0.34, 0.066, 0.07, 0.045, 2], [0.5, 0.004, 0.004, 0.03, 2],
], 32, 32)

// Outlines are drawn in (x, z) and laid flat, with +z forward
const wingShape = new THREE.Shape()
wingShape.moveTo(0.1, 0.2)
wingShape.quadraticCurveTo(0.3, 0, 0.7, -0.26)
wingShape.lineTo(0.7, -0.5)
wingShape.quadraticCurveTo(0.4, -0.5, 0.1, -0.44)
const wing = plate(wingShape, 0.05, 0.02)
const tailShape = new THREE.Shape()
tailShape.moveTo(0, -0.2)
tailShape.quadraticCurveTo(0.12, -0.38, 0.3, -0.52)
tailShape.lineTo(0.3, -0.66)
tailShape.lineTo(0, -0.54)
const tail = plate(tailShape, 0.035, 0.014)
const flat = Math.PI / 2
const mirror = (m: THREE.Matrix4) => place({ turn: [0, 0, Math.PI] }).multiply(m)

const wings = join([
  [wing, '#fff', place({ turn: [flat, 0, 0], at: [0, -0.02, 0] })],
  [wing, '#fff', mirror(place({ turn: [flat, 0, 0], at: [0, 0.02, 0] }))],
])
const lift = (side: number) => new THREE.Matrix4().makeRotationZ(flat - side * 0.42).setPosition(side * 0.1, 0.1, 0)
const tails = join([1, -1].map((side) => [tail, '#fff', lift(side).multiply(place({ turn: [flat, 0, 0] }))]))

const nacelle = turned([[0.052, 0.36], [0.07, 0.34], [0.088, 0.24], [0.092, 0.05], [0.085, -0.1], [0.07, -0.16], [0.07, -0.16], [0.06, -0.15], [0.05, -0.06], [0, -0.05]], 36)
const intake = turned([[0, 0.31], [0.05, 0.32], [0.056, 0.37], [0.07, 0.375], [0.075, 0.33]], 36)
const pod = turned([[0.001, 0.32], [0.012, 0.3], [0.014, 0.12], [0.014, 0.12], [0.034, 0.08], [0.04, -0.06], [0.028, -0.2], [0.028, -0.2], [0, -0.19]], 24)
const engines = [0.2, -0.2]
const nacelles = join(engines.map((x) => [nacelle, '#fff', place({ at: [x, -0.02, -0.5], turn: [flat, 0, 0] })]))
const trim = join([
  ...engines.flatMap((x) => [
    [intake, '#d8dcf0', place({ at: [x, -0.02, -0.5], turn: [flat, 0, 0] })] as [THREE.BufferGeometry, string, THREE.Matrix4],
    [new THREE.TorusGeometry(0.076, 0.013, 12, 36), '#f5a638', place({ at: [x, -0.02, -0.65] })] as [THREE.BufferGeometry, string, THREE.Matrix4],
  ]),
  ...[0.7, -0.7].map((x) => [pod, '#f5a638', place({ at: [x, 0, -0.33], turn: [flat, 0, 0] })] as [THREE.BufferGeometry, string, THREE.Matrix4]),
])

const white = 'vec3(.72, .75, .86)', orange = 'vec3(.86, .13, .01)', navy = 'vec3(.03, .06, .22)'
const hullPaint = gloss('#fff', {}, {
  fragment: `
    vec3 c = ${white};
    c = mix(c, ${orange}, smoothstep(.605, .611, vP.z));
    c = mix(c, ${navy}, smoothstep(.565, .571, vP.z) * smoothstep(.591, .585, vP.z));
    c = mix(c, ${orange}, smoothstep(.034, .03, abs(vP.x)) * step(vP.z, -.05) * step(0., vP.y));
    c = mix(c, ${navy}, smoothstep(-.045, -.05, vP.y));
    float seam = smoothstep(.005, .002, abs(vP.z + .16)) + smoothstep(.005, .002, abs(vP.z + .4)) + smoothstep(.004, .001, abs(vP.y + .035));
    diffuseColor.rgb = c * (1. - .5 * min(seam, 1.));`,
})
const wingPaint = gloss('#fff', {}, {
  fragment: `
    float x = abs(vP.x);
    vec3 c = mix(${white}, ${orange}, smoothstep(.5, .504, x));
    c = mix(c, ${navy}, smoothstep(.45, .454, x) * smoothstep(.484, .48, x));
    float seam = smoothstep(.004, .001, abs(vP.z + .33)) + smoothstep(.004, .001, abs(x - .33)) * step(vP.z, -.1);
    diffuseColor.rgb = c * (1. - .5 * min(seam, 1.));`,
})
const orangePaint = gloss('#f2521b')
const whitePaint = gloss('#dfe3f5', { side: THREE.DoubleSide })
const glass = gloss('#0d3f78', { roughness: 0.08, emissive: '#1277d8', emissiveIntensity: 0.35, envMapIntensity: 1 })
const trimMetal = metal('#ffffff', { vertexColors: true, side: THREE.DoubleSide })

const time = { value: 0 }
const plume = turned([[0.055, -0.1], [0.062, -0.2], [0.04, -0.3], [0.002, -0.42]], 28)
const plumes = join(engines.map((x) => [plume, '#fff', place({ at: [x, -0.02, -0.5], turn: [flat, 0, 0] })]))
const ion = glow(`
  float down = (-.6 - vP.z) / .32;
  float pulse = .85 + .15 * sin(down * 26. - uTime * 14.);
  light = mix(vec3(.9, 1.5, 2.2), vec3(.05, .3, 1.8), down) * pow(facing, 1.2) * smoothstep(1., .3, down) * pulse;`,
{ uTime: time }, { head: 'uniform float uTime;' })

export default function Spaceship() {
  const ship = useRef<THREE.Group>(null!)
  useMotion((t) => {
    time.value = t
    ship.current.rotation.z = Math.sin(t * 0.7) * 0.13
    ship.current.rotation.x = Math.sin(t * 0.5 + 1) * 0.05
  })
  return (
    <group rotation={[0.42, 0.85, 0.12, 'XYZ']}>
      <group ref={ship} position={[0, 0, 0.02]} scale={0.98}>
        <mesh geometry={fuselage} material={hullPaint} />
        <mesh geometry={canopy} material={glass} />
        <mesh geometry={wings} material={wingPaint} />
        <mesh geometry={tails} material={orangePaint} />
        <mesh geometry={nacelles} material={whitePaint} />
        <mesh geometry={trim} material={trimMetal} />
        <mesh geometry={plumes} material={ion} />
        {engines.map((x) => <Flare key={x} color="#3aa0ff" size={0.15} strength={1.3} at={[x, -0.02, -0.66]} />)}
      </group>
    </group>
  )
}
