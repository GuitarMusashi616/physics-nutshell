import { useRef } from 'react'
import * as THREE from 'three'
import { Flare, gloss, glow, join, Many, metal, place, plate, random, spriteMaterial, sprites, turned, useMotion } from './shared/space'

const hull = new THREE.SplineCurve([[0.165, -0.46], [0.235, -0.22], [0.275, 0.08], [0.255, 0.34], [0.18, 0.6], [0.085, 0.79], [0.012, 0.9]]
  .map(([x, y]) => new THREE.Vector2(x, y))).getPoints(48)
const radiusAt = (y: number) => hull.reduce((best, p) => (Math.abs(p.y - y) < Math.abs(best.y - y) ? p : best)).x

const finShape = new THREE.Shape()
finShape.moveTo(0.2, -0.05)
finShape.bezierCurveTo(0.36, -0.12, 0.47, -0.3, 0.5, -0.68)
finShape.bezierCurveTo(0.42, -0.56, 0.32, -0.48, 0.14, -0.44)

const body = new THREE.LatheGeometry(hull, 64)
const fins = join([-90, 30, 150].map((deg) => [plate(finShape, 0.055, 0.022), '#fff', place({ turn: [0, (-deg * Math.PI) / 180, 0] })]))
const nozzle = turned([[0.02, -0.45], [0.1, -0.45], [0.1, -0.5], [0.12, -0.52], [0.16, -0.62], [0.145, -0.62], [0.09, -0.52], [0, -0.5]])
const collar = turned([[0.15, -0.49], [0.185, -0.485], [0.195, -0.46], [0.185, -0.435], [0.16, -0.43]])

const paint = gloss('#fff', { side: THREE.DoubleSide }, {
  fragment: `
    float a = atan(vP.z, vP.x);
    float y = vP.y;
    vec3 cream = vec3(.95, .88, .74), red = vec3(.86, .07, .06), teal = vec3(.02, .42, .47);
    vec3 c = cream;
    c = mix(c, red, smoothstep(.553, .557, y));
    c = mix(c, vec3(1., .62, .08), smoothstep(.523, .527, y) * smoothstep(.557, .553, y));
    float check = step(0., sin(a * 12.) * sin((y + .205) * 62.8));
    c = mix(c, mix(cream, teal, check), smoothstep(-.257, -.253, y) * smoothstep(-.153, -.157, y));
    c = mix(c, red, smoothstep(-.35, -.354, y));
    float seam = max(smoothstep(.006, .002, abs(y - .06)), smoothstep(.012, .004, abs(sin(a * 2.)) * .5) * step(-.15, y) * step(y, .06));
    diffuseColor.rgb = c * (1. - .45 * seam);`,
})
const red = gloss('#e0251c')
const brass = metal('#f5a638')
const steel = metal('#8d93ad', { roughness: 0.38, side: THREE.DoubleSide })
const glass = gloss('#1a5f9e', { emissive: '#2c9dff', emissiveIntensity: 0.55, roughness: 0.1 })

const portholes = [[0.31, 0.092], [0.0, 0.058]].map(([y, size]) => ({ size, at: [0, y, radiusAt(y) - 0.008] as const, turn: y > 0.2 ? -0.13 : 0 }))
const rings = join(portholes.map(({ size, at, turn }) => [new THREE.TorusGeometry(size, size * 0.24, 14, 40), '#fff', place({ at: [...at], turn: [turn, 0, 0] })]))
const panes = join(portholes.map(({ size, at, turn }) => [new THREE.SphereGeometry(size, 28, 16), '#fff', place({ at: [...at], turn: [turn, 0, 0], scale: [1, 1, 0.35] })]))

const rivet = new THREE.SphereGeometry(0.009, 8, 6)
const rivets = [0.5, -0.31].flatMap((y) => Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2
  const r = radiusAt(y)
  return place({ at: [Math.cos(a) * r, y, Math.sin(a) * r] })
}))

const time = { value: 0 }
const flameShape = turned([[0.13, -0.58], [0.135, -0.66], [0.115, -0.84], [0.06, -1.05], [0.002, -1.2]], 40)
const coreShape = turned([[0.075, -0.56], [0.08, -0.66], [0.055, -0.8], [0.002, -0.96]], 32)
const flame = glow(`
  float down = (-.58 - vP.y) / .62;
  float n = noise(vec3(vP.x * 14., vP.y * 9. + uTime * 7., vP.z * 14.));
  light = mix(vec3(1.7, .75, .12), vec3(1.6, .16, .05), down) * pow(facing, 1.3) * smoothstep(1.05, .25, down + n * .4) * 1.3;`,
{ uTime: time }, { head: 'uniform float uTime;' })
const core = glow('light = vec3(1.2, 1.3, 1.9) * pow(facing, 1.6) * smoothstep(-.96, -.68, vP.y);')

const rand = random(4)
const sparks = sprites(Array.from({ length: 36 }, () => ({
  at: [rand() - 0.5, 0, rand() - 0.5], size: 0.008 + rand() * 0.014, seed: rand(), color: new THREE.Color(2, 0.9 + rand() * 0.6, 0.25),
})))
const sparkMaterial = spriteMaterial({ uTime: time }, {
  head: 'uniform float uTime;',
  vertex: `
    float age = fract(uTime * (.7 + seed * .5) + seed * 17.);
    center = vec3(iPos.x * (.12 + .16 * age), -.62 - .5 * age, iPos.z * (.12 + .16 * age));
    size *= 1. - age;`,
})

export default function Rocket() {
  const ship = useRef<THREE.Group>(null!)
  useMotion((t) => {
    time.value = t
    ship.current.rotation.y = 0.3 + Math.sin(t * 0.5) * 0.5
    ship.current.position.y = 0.11 + Math.sin(t * 1.1) * 0.012
  })
  return (
    <group rotation={[0.18, 0, -0.5]}>
      <group ref={ship} rotation-y={0.3} position-y={0.11} scale={0.88}>
        <mesh geometry={body} material={paint} />
        <mesh geometry={fins} material={red} />
        <mesh geometry={nozzle} material={steel} />
        <mesh geometry={collar} material={brass} />
        <mesh geometry={rings} material={brass} />
        <mesh geometry={panes} material={glass} />
        <Many geometry={rivet} material={brass} at={rivets} />
        <mesh position-y={0.915} material={brass}><sphereGeometry args={[0.026, 20, 14]} /></mesh>
        <mesh geometry={flameShape} material={flame} />
        <mesh geometry={coreShape} material={core} />
        <mesh geometry={sparks} material={sparkMaterial} frustumCulled={false} />
        <Flare color="#ff7a1f" size={0.24} strength={0.8} at={[0, -0.68, 0]} />
      </group>
    </group>
  )
}
