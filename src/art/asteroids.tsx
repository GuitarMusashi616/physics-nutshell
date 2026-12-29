import { useRef } from 'react'
import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { Flare, lit, Many, place, random, spriteMaterial, sprites, useMotion } from './shared/space'

const rand = random(11)
const direction = () => new THREE.Vector3().setFromSphericalCoords(1, Math.acos(2 * rand() - 1), rand() * 2 * Math.PI)

/** A lumpy unit-size rock: broad facets knocked off a sphere, then craters with raised rims */
function rock(detail: number, stretch: [number, number, number], craters: number) {
  const source = new THREE.IcosahedronGeometry(1, detail)
  source.deleteAttribute('normal')
  source.deleteAttribute('uv')
  const g = mergeVertices(source, 1e-4)
  const facets = Array.from({ length: 12 }, () => ({ n: direction(), d: 0.78 + rand() * 0.18 }))
  const pits = Array.from({ length: craters }, () => ({ n: direction(), r: 0.14 + rand() ** 2 * 0.34 }))
  const p = new THREE.Vector3(), n = new THREE.Vector3()
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    n.fromBufferAttribute(pos, i).normalize()
    let r = 1
    for (const f of facets) {
      const cut = f.d / Math.max(n.dot(f.n), 0.01)
      const k = THREE.MathUtils.clamp(0.5 + (r - cut) / 0.24, 0, 1)
      r = THREE.MathUtils.lerp(r, cut, k) - 0.06 * k * (1 - k)
    }
    for (const c of pits) {
      const d = n.distanceTo(c.n) / c.r
      if (d < 1.6) r += c.r * (d < 1 ? 0.5 * (d * d - 1) + 0.13 * d ** 6 : 0.13 * (1 - (d - 1) / 0.6) ** 2)
    }
    p.copy(n).multiplyScalar(r).toArray(pos.array, i * 3)
  }
  g.scale(...stretch)
  g.computeVertexNormals()
  g.computeBoundingSphere()
  g.scale(1 / g.boundingSphere!.radius, 1 / g.boundingSphere!.radius, 1 / g.boundingSphere!.radius)
  return g
}

const stone = (low: string, high: string) => lit({ roughness: 0.92 }, {
  uniforms: { uLow: { value: new THREE.Color(low) }, uHigh: { value: new THREE.Color(high) } },
  head: 'uniform vec3 uLow, uHigh;',
  fragment: `
    float n = fbm(vP * 3.5);
    float speck = noise(vP * 34.);
    normal = tilt(normal, slope(vP * 9.) * .18 + slope(vP * 24.) * .14);
    diffuseColor.rgb = mix(uLow, uHigh, smoothstep(-.1, .75, n)) * (.8 + .35 * speck);`,
})

const big = rock(23, [1.25, 0.95, 1], 22)
const mid = rock(15, [1, 0.8, 0.86], 12)
const small = rock(11, [1.1, 0.85, 0.8], 6)
const pebble = rock(1, [1.2, 0.8, 1], 0)
const rust = stone('#4a2233', '#d98a55')
const slate = stone('#2b2f55', '#8f93c4')
const ochre = stone('#54331f', '#e0ae62')
const dust = lit({ roughness: 0.9 })

const rocks = [
  { geometry: big, material: rust, at: [-0.2, -0.13, 0] as const, size: 0.54, spin: 0.16, axis: new THREE.Vector3(0.3, 1, 0.2).normalize() },
  { geometry: mid, material: slate, at: [0.55, -0.42, 0.2] as const, size: 0.27, spin: -0.27, axis: new THREE.Vector3(1, 0.4, 0).normalize() },
  { geometry: small, material: ochre, at: [0.4, 0.22, -0.32] as const, size: 0.19, spin: 0.38, axis: new THREE.Vector3(0.2, 0.5, 1).normalize() },
  { geometry: small, material: slate, at: [-0.68, 0.5, -0.1] as const, size: 0.13, spin: -0.45, axis: new THREE.Vector3(0, 1, 0.6).normalize() },
]

const belt = Array.from({ length: 70 }, () => {
  const a = rand() * 2 * Math.PI, r = 0.62 + rand() * 0.27, s = 0.008 + rand() ** 3 * 0.032
  return place({ at: [Math.cos(a) * r, (rand() - 0.5) * 0.14, Math.sin(a) * r], turn: [rand() * 6, rand() * 6, 0], scale: s })
})
const beltColors = belt.map(() => ['#c98b62', '#8f93c4', '#dcb274', '#77566a'][Math.floor(rand() * 4)])

// Sunlight comes from the upper front right, so the comet's tail streams to the lower back left.
const head = new THREE.Vector3(0.3, 0.8, -0.1)
const away = new THREE.Vector3(-4, -1.6, -3).normalize()
const time = { value: 0 }
const tail = sprites(Array.from({ length: 260 }, () => {
  const [ax, ay, az] = direction().toArray()
  return { at: [ax, ay, az], size: 0.02 + rand() * 0.035, seed: rand(), color: new THREE.Color('#4fb4ff').lerp(new THREE.Color('#c8fff2'), rand()).multiplyScalar(0.12) }
}))
const tailMaterial = spriteMaterial({ uTime: time, uAway: { value: away } }, {
  head: 'uniform float uTime; uniform vec3 uAway;',
  vertex: `
    float along = fract(seed * 91.7 + uTime * (.12 + .1 * seed));
    center = uAway * along * .92 + iPos * (.02 + .07 * along);
    size *= .7 + along;
    tint *= (1. - along) * (1. - along) * smoothstep(0., .12, along) * 1.6;`,
})

export default function Asteroids() {
  const bodies = useRef<THREE.Group>(null!)
  const ring = useRef<THREE.Group>(null!)
  useMotion((t, dt) => {
    time.value = t
    for (let i = 0; i < rocks.length; i++) bodies.current.children[i].rotateOnAxis(rocks[i].axis, rocks[i].spin * dt)
    ring.current.rotation.y = t * 0.06
  })
  return (
    <group>
      <group ref={bodies}>
        {rocks.map((r, i) => <mesh key={i} geometry={r.geometry} material={r.material} position={[...r.at]} scale={r.size} />)}
      </group>
      <group rotation={[0.35, 0, 0.3]}><group ref={ring}><Many geometry={pebble} material={dust} at={belt} colors={beltColors} /></group></group>
      <group position={head}>
        <mesh geometry={small} material={slate} scale={0.035} />
        <mesh geometry={tail} material={tailMaterial} frustumCulled={false} />
        <Flare color="#9fe8ff" size={0.14} strength={1.2} />
      </group>
    </group>
  )
}
