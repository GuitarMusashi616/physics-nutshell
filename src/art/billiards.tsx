import { useRef } from 'react'
import * as THREE from 'three'
import { gloss, glow, join, lit, metal, place, plate, useMotion } from './shared/space'

// Table coordinates: x along the table, y across it, z up.
const R = 0.1
const HALF_X = 0.74, HALF_Y = 0.43

// An elastic collision of equal balls. The struck ball leaves along the line of centres with the matching part of the
// velocity; the cue ball keeps the rest. So the two paths are at right angles. (Ideal: spin and friction are ignored.)
const AIM = -0.62 // direction of the line of centres
const cueHit = new THREE.Vector3(-0.12, 0.07, R)
const incoming = new THREE.Vector3(1, 0, 0)
const centres = new THREE.Vector3(Math.cos(AIM), Math.sin(AIM), 0)
const eightStart = cueHit.clone().addScaledVector(centres, 2 * R)
const eightOut = centres.clone().multiplyScalar(incoming.dot(centres))
const cueOut = incoming.clone().sub(eightOut)
const REACH = 0.52 // how far the cue ball travels before the hit

const UP = new THREE.Vector3(0, 0, 1)
const rollAxis = (v: THREE.Vector3) => UP.clone().cross(v).normalize()
const cueAxis = rollAxis(incoming), cueOutAxis = rollAxis(cueOut), eightAxis = rollAxis(eightOut)

const rounded = (x: number, y: number, r: number) => {
  const s = new THREE.Shape()
  s.moveTo(-x + r, -y)
  s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r)
  s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y)
  s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r)
  s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y)
  return s
}
const railShape = rounded(HALF_X + 0.13, HALF_Y + 0.13, 0.1)
railShape.holes.push(rounded(HALF_X + 0.03, HALF_Y + 0.03, 0.02))
const rail = plate(railShape, 0.17, 0.025).translate(0, 0, 0.015)
const cushionShape = rounded(HALF_X + 0.035, HALF_Y + 0.035, 0.02)
cushionShape.holes.push(rounded(HALF_X, HALF_Y, 0.02))
const cushion = plate(cushionShape, 0.09, 0.008).translate(0, 0, 0.04)
const bed = new THREE.BoxGeometry(2 * HALF_X + 0.1, 2 * HALF_Y + 0.1, 0.05).translate(0, 0, -0.025)

const wood = lit({ roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.15 }, {
  fragment: `
    vec3 q = abs(vP.x) > ${HALF_X + 0.03} ? vP.yxz : vP;
    float grain = fbm(vec3(q.x * 4., q.y * 34., q.z * 20.));
    diffuseColor.rgb = mix(vec3(.18, .04, .02), vec3(.62, .20, .06), grain);
    // diamond sights
    float along = abs(vP.x) > ${HALF_X + 0.03} ? vP.y / .215 : vP.x / .1845;
    float across = abs(vP.x) > ${HALF_X + 0.03} ? abs(vP.x) - ${HALF_X + 0.085} : abs(vP.y) - ${HALF_Y + 0.085};
    float d = abs(fract(along - .5) - .5) * .2 + abs(across);
    float sight = smoothstep(.019, .016, d) * step(.09, vP.z);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.95, .92, .82), sight);`,
})
const felt = lit({ roughness: 1, sheen: 0.6, sheenColor: new THREE.Color('#39d98a'), sheenRoughness: 0.5 }, {
  fragment: 'diffuseColor.rgb = vP.z < -.04 ? vec3(.12, .03, .015) : vec3(.0, .27, .13) * (.85 + .3 * noise(vP * 90.));',
})

const pocketAt = [-1, 1].flatMap((y) => [-1, 0, 1].map((x) => [x * (HALF_X - 0.005), y * (HALF_Y + (x ? -0.005 : 0.025))]))
const holes = join(pocketAt.map(([x, y]) => [new THREE.CylinderGeometry(0.075, 0.075, 0.115, 32), '#020204', place({ at: [x, y, 0.045], turn: [Math.PI / 2, 0, 0] })]))
const rims = join(pocketAt.map(([x, y]) => [new THREE.TorusGeometry(0.076, 0.012, 10, 36), '#f5a638', place({ at: [x, y, 0.103] })]))
const black = new THREE.MeshBasicMaterial({ color: '#030306' })
const brass = metal('#ffffff', { vertexColors: true })

const ball = new THREE.SphereGeometry(R, 40, 28)
const ivory = gloss('#f3ead6', { envMapIntensity: 0.4 }, {
  fragment: 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.85, .05, .08), smoothstep(.016, .013, min(length(vP.xy), min(length(vP.yz), length(vP.xz)))));',
})
/** The badge is a white disc with an 8 made of two rings, on both sides of the ball */
const eight = gloss('#08080c', { envMapIntensity: 0.6 }, {
  fragment: `
    vec2 p = vec2(vP.x * sign(vP.z), vP.y) / ${R};
    float disc = smoothstep(.56, .53, length(p));
    float upper = abs(length((p - vec2(0., .165)) * vec2(1.08, 1.)) - .13);
    float lower = abs(length((p + vec2(0., .145)) * vec2(1., 1.)) - .165);
    float digit = smoothstep(.065, .04, min(upper, lower));
    diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.93), vec3(.01), digit), disc);`,
})
const eightPose = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.35, 0.1, 0))

/** Three glowing paths on the cloth that meet where the balls touch */
const paths = [
  { from: cueHit.clone().addScaledVector(incoming, -REACH), to: cueHit, color: '#cfe4ff' },
  { from: cueHit, to: cueHit.clone().addScaledVector(cueOut, REACH), color: '#cfe4ff' },
  { from: eightStart, to: eightStart.clone().addScaledVector(eightOut, REACH), color: '#ffb52e' },
].map(({ from, to, color }) => ({
  position: from.clone().add(to).multiplyScalar(0.5).setZ(0.004),
  angle: Math.atan2(to.y - from.y, to.x - from.x),
  length: from.distanceTo(to),
  material: glow(`
    float dash = smoothstep(.5, .45, abs(fract(vP.x * ${from.distanceTo(to).toFixed(3)} * 17.) - .5) * 1.5);
    light = uColor * smoothstep(.5, .3, abs(vP.y)) * dash * .55;`,
  { uColor: { value: new THREE.Color(color) } }, { head: 'uniform vec3 uColor;' }),
}))
const strip = new THREE.PlaneGeometry(1, 1)

const q = new THREE.Quaternion()

export default function Billiards() {
  const cue = useRef<THREE.Mesh>(null!)
  const target = useRef<THREE.Mesh>(null!)
  useMotion((t) => {
    // Elastic collisions run just as well backwards, so the replay plays forwards, then in reverse.
    const s = -Math.cos(t * 1.1 + 0.5) * REACH
    cue.current.position.copy(cueHit).addScaledVector(s < 0 ? incoming : cueOut, s)
    cue.current.quaternion.setFromAxisAngle(s < 0 ? cueAxis : cueOutAxis, ((s < 0 ? 1 : cueOut.length()) * s) / R)
    const after = Math.max(s, 0)
    target.current.position.copy(eightStart).addScaledVector(eightOut, after)
    target.current.quaternion.copy(eightPose).premultiply(q.setFromAxisAngle(eightAxis, (eightOut.length() * after) / R))
  })
  return (
    <group rotation={[-0.72, 0, 0.32]} position-y={-0.02} scale={0.97}>
      <mesh geometry={bed} material={felt} />
      <mesh geometry={cushion} material={felt} />
      <mesh geometry={rail} material={wood} />
      <mesh geometry={holes} material={black} />
      <mesh geometry={rims} material={brass} />
      {paths.map((p, i) => <mesh key={i} geometry={strip} material={p.material} position={p.position} rotation-z={p.angle} scale={[p.length, 0.022, 1]} />)}
      <mesh ref={cue} geometry={ball} material={ivory} />
      <mesh ref={target} geometry={ball} material={eight} />
    </group>
  )
}
