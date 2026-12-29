import { useRef } from 'react'
import * as THREE from 'three'
import { glow, gloss, join, lit, metal, span, useMotion } from './shared/space'

// z = f(x, y): two hills, a hollow and the saddle between them. Drawn with z up, so f is the height (three's y).
const HALF = 0.62
const HILLS = [[0.24, -0.2, 0.62, 0.052], [-0.3, 0.12, 0.42, 0.04], [0.2, 0.32, -0.3, 0.04]] as const
const FLOOR = -0.46, LIFT = -0.12
const f = (x: number, y: number) => HILLS.reduce((sum, [cx, cy, h, w]) => sum + h * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / w), LIFT)
/** Partial derivatives of f */
const slopeX = (x: number, y: number) => HILLS.reduce((sum, [cx, cy, h, w]) => sum - ((2 * (x - cx)) / w) * h * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / w), 0)
const slopeY = (x: number, y: number) => HILLS.reduce((sum, [cx, cy, h, w]) => sum - ((2 * (y - cy)) / w) * h * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / w), 0)

const sheet = new THREE.PlaneGeometry(2 * HALF, 2 * HALF, 90, 90).rotateX(-Math.PI / 2)
{
  const pos = sheet.attributes.position, normal = sheet.attributes.normal
  const n = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = -pos.getZ(i)
    pos.setY(i, f(x, y))
    n.set(-slopeX(x, y), 1, slopeY(x, y)).normalize().toArray(normal.array, i * 3)
  }
}

/** Colour by height, shared by the surface and the map on the floor */
const TINT = /* glsl */ `
vec3 tint(float h) {
  float s = clamp((h + .42) / .9, 0., 1.);
  vec3 c = mix(vec3(.16, .03, .52), vec3(.02, .28, .85), smoothstep(.0, .3, s));
  c = mix(c, vec3(.0, .62, .50), smoothstep(.28, .48, s));
  c = mix(c, vec3(.98, .62, .04), smoothstep(.45, .72, s));
  return mix(c, vec3(.95, .10, .16), smoothstep(.7, 1., s));
}
`
const paint = lit({ roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.25, side: THREE.DoubleSide }, {
  head: TINT,
  fragment: `
    vec3 c = tint(vP.y);
    float grid = max(lines(vP.x / .124, .012), lines(vP.z / .124, .012));
    float contour = lines(vP.y / .065, .05);
    diffuseColor.rgb = mix(c * (1. - .35 * grid), vec3(1.), contour * .85);
    totalEmissiveRadiance += c * .16 + contour * .2;`,
})
const hills = HILLS.map(([x, y, h, w]) => `h += ${h.toFixed(3)} * exp(-dot(p - vec2(${x.toFixed(3)}, ${y.toFixed(3)}), p - vec2(${x.toFixed(3)}, ${y.toFixed(3)})) / ${w.toFixed(3)});`).join('\n')
const map = glow(`
  vec2 p = vec2(vP.x, -vP.z);
  float h = ${LIFT};
  ${hills}
  light = tint(h) * (lines(h / .065, .07) * .5 + .05);`, {}, { head: TINT })

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
const rod = new THREE.CylinderGeometry(0.009, 0.009, 1, 10)
const cone = new THREE.ConeGeometry(0.028, 0.08, 18)
const corner = v(-HALF, FLOOR, HALF)
const frame = join([
  [rod, '#ff4a5c', span(corner, v(HALF + 0.08, FLOOR, HALF))], [cone, '#ff4a5c', new THREE.Matrix4().makeRotationZ(-Math.PI / 2).setPosition(HALF + 0.1, FLOOR, HALF)],
  [rod, '#35d06a', span(corner, v(-HALF, FLOOR, -HALF - 0.08))], [cone, '#35d06a', new THREE.Matrix4().makeRotationX(-Math.PI / 2).setPosition(-HALF, FLOOR, -HALF - 0.1)],
  [rod, '#4f92ff', span(corner, v(-HALF, 0.42, HALF))], [cone, '#4f92ff', new THREE.Matrix4().setPosition(-HALF, 0.44, HALF)],
  [new THREE.SphereGeometry(0.022, 16, 12), '#ffffff', new THREE.Matrix4().setPosition(corner)],
])
const enamel = gloss('#ffffff', { vertexColors: true })
const chrome = metal('#ffffff', { roughness: 0.12 })
const plane = new THREE.PlaneGeometry(0.26, 0.26).rotateX(-Math.PI / 2)
const tangent = glow(`
  vec2 e = abs(vP.xz) / .13;
  float edge = smoothstep(.9, .95, max(e.x, e.y));
  light = vec3(.75, .9, 1.) * (.18 + edge * .9);`)

const UP = v(0, 1, 0), normal = v(0, 1, 0)

/** A ball wanders over the hills carrying its tangent plane, whose slopes are the partial derivatives. */
export default function Surface() {
  const probe = useRef<THREE.Group>(null!)
  const turn = useRef<THREE.Group>(null!)
  useMotion((t) => {
    const x = 0.1 + 0.36 * Math.sin(t * 0.31 + 0.3), y = -0.08 + 0.36 * Math.sin(t * 0.43 - 0.4)
    normal.set(-slopeX(x, y), 1, slopeY(x, y)).normalize()
    probe.current.position.set(x, f(x, y), -y).addScaledVector(normal, 0.012)
    probe.current.quaternion.setFromUnitVectors(UP, normal)
    turn.current.rotation.y = -0.5 + Math.sin(t * 0.2) * 0.25
  })
  return (
    <group rotation-x={0.5} position-y={0.02} scale={0.93}>
      <group ref={turn} rotation-y={-0.5}>
        <mesh geometry={sheet} material={paint} />
        <mesh material={map} position-y={FLOOR}><boxGeometry args={[2 * HALF, 0.001, 2 * HALF]} /></mesh>
        <mesh geometry={frame} material={enamel} />
        <group ref={probe}>
          <mesh geometry={plane} material={tangent} />
          <mesh material={chrome} position-y={0.03}><sphereGeometry args={[0.032, 24, 16]} /></mesh>
        </group>
      </group>
    </group>
  )
}
