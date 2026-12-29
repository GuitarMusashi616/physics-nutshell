import { useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { gloss, join, lit, metal, place, turned, useMotion } from './shared/space'

// Three equal masses and four equal springs between walls. The fastest normal mode has the shape (1, -sqrt 2, 1)
// and frequency w^2 = (2 + sqrt 2) k / m: neighbours always move in opposite directions, all in step.
const MODE = [1, -Math.SQRT2, 1]
const RATE = Math.sqrt((2 + Math.SQRT2) * 1.6)
const SWING = 0.062
const WALL = 0.86, WIDTH = 0.18
const REST = (2 * WALL - 3 * WIDTH) / 4
const home = [0, 1, 2].map((i) => -WALL + REST * (i + 1) + WIDTH * (i + 0.5))
const offset = (i: number, t: number) => MODE[i] * SWING * Math.cos(RATE * t)

const TURNS = 5, COIL = 0.11
class Helix extends THREE.Curve<THREE.Vector3> {
  constructor() { super() }
  getPoint(s: number, target = new THREE.Vector3()) {
    // flat end coils, as on a real compression spring
    const a = s * TURNS * 2 * Math.PI
    const x = THREE.MathUtils.clamp((s * TURNS - 0.6) / (TURNS - 1.2), 0, 1)
    return target.set(0.06 + 0.88 * x, Math.cos(a) * COIL, Math.sin(a) * COIL)
  }
}
// One unit long. The shader stretches it but keeps the wire round, by moving whole wire cross-sections.
const coil = new THREE.TubeGeometry(new Helix(), 200, 0.013, 9)
{
  const { position, uv } = coil.attributes
  const centre = new Float32Array(position.count), p = new THREE.Vector3(), helix = new Helix()
  for (let i = 0; i < position.count; i++) centre[i] = helix.getPoint(uv.getX(i), p).x
  coil.setAttribute('centre', new THREE.BufferAttribute(centre, 1))
}
const stretches = [0, 1, 2, 3].map(() => ({ value: REST }))
const steel = stretches.map((uStretch) => metal('#9fb0dc', { roughness: 0.24 }, {
  uniforms: { uStretch },
  head: 'uniform float uStretch;',
  attributes: 'attribute float centre;',
  vertex: 'moved.x = centre * uStretch + (position.x - centre);',
}))

const block = new RoundedBoxGeometry(WIDTH, 0.27, 0.27, 5, 0.035)
const paints = ['#e8213a', '#ffa714', '#1f7bff'].map((c) => gloss(c, { emissive: c, emissiveIntensity: 0.08 }, {
  fragment: 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.95, .93, .88), smoothstep(.074, .07, length(vP.xy)) * step(.1, abs(vP.z)));',
}))
const wheel = turned([[0, -0.02], [0.028, -0.02], [0.03, -0.012], [0.048, -0.014], [0.052, -0.006], [0.052, 0.006], [0.048, 0.014], [0.03, 0.012], [0.028, 0.02], [0, 0.02]], 28)
const wheels = join([-1, 1].flatMap((sx) => [-1, 1].map((sz) => [wheel, '#59607f', place({ at: [sx * 0.048, -0.16, sz * 0.1], turn: [Math.PI / 2, 0, 0] })])))
const dark = metal('#ffffff', { vertexColors: true, roughness: 0.4 })

const FLOOR = -0.212
const bed = new RoundedBoxGeometry(2 * WALL + 0.12, 0.07, 0.42, 3, 0.02)
const bedPaint = lit({ roughness: 0.4, clearcoat: 0.7 }, {
  fragment: `
    vec3 c = mix(vec3(.16, .05, .03), vec3(.50, .20, .07), fbm(vec3(vP.x * 5., vP.y * 30., vP.z * 26.)));
    // marks where each mass rests
    float x = min(min(abs(vP.x - ${home[0].toFixed(4)}), abs(vP.x)), abs(vP.x - ${home[2].toFixed(4)}));
    float mark = smoothstep(.009, .006, x) * step(.0, vP.z);
    diffuseColor.rgb = mix(c, vec3(1.), mark);
    totalEmissiveRadiance += mark * vec3(.2, .8, 1.) * .8;`,
})
const wall = new RoundedBoxGeometry(0.07, 0.5, 0.42, 4, 0.02)
const wallPaint = gloss('#2b3a94')
const socket = turned([[0, 0], [0.13, 0], [0.13, 0.012], [0.075, 0.022], [0.06, 0.022], [0, 0.022]], 32)
const sockets = join([
  [socket, '#f5a638', place({ at: [-WALL, 0, 0], turn: [0, 0, -Math.PI / 2] })],
  [socket, '#f5a638', place({ at: [WALL, 0, 0], turn: [0, 0, Math.PI / 2] })],
])

export default function Springs() {
  const masses = useRef<THREE.Group>(null!)
  const coils = useRef<THREE.Group>(null!)
  useMotion((t) => {
    let left = -WALL
    for (let i = 0; i < 4; i++) {
      const x = i < 3 ? home[i] + offset(i, t) : 0
      const right = i < 3 ? x - WIDTH / 2 : WALL
      coils.current.children[i].position.x = left
      stretches[i].value = right - left
      if (i < 3) masses.current.children[i].position.x = x
      left = x + WIDTH / 2
    }
  })
  return (
    <group rotation={[0.38, -0.42, 0.05]} position-y={0.02}>
      <mesh geometry={bed} material={bedPaint} position-y={FLOOR - 0.035} />
      {[-1, 1].map((s) => <mesh key={s} geometry={wall} material={wallPaint} position={[s * (WALL + 0.035), 0, 0]} />)}
      <mesh geometry={sockets} material={dark} />
      <group ref={coils}>{steel.map((m, i) => <mesh key={i} geometry={coil} material={m} frustumCulled={false} />)}</group>
      <group ref={masses}>
        {paints.map((m, i) => (
          <group key={i}>
            <mesh geometry={block} material={m} />
            <mesh geometry={wheels} material={dark} />
          </group>
        ))}
      </group>
    </group>
  )
}
