import { useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'
import { glow, gloss, lit, metal, useMotion } from './shared/space'

// y = A sin(kx - wt), travelling to the right. Each bead only moves up and down.
const HALF = 0.9, AMPLITUDE = 0.36, K = (2 * Math.PI) / 0.86, W = 2
const BEADS = 25
const time = { value: 0 }
const height = (x: number, t: number) => AMPLITUDE * Math.sin(K * x - W * t)

const HEAD = `
uniform float uTime;
float wave(float x) { return ${AMPLITUDE} * sin(${K} * x - ${W}. * uTime); }
float climb(float x) { return ${AMPLITUDE * K} * cos(${K} * x - ${W}. * uTime); }
vec3 hue(float x) { return .5 + .5 * cos(6.28 * (vec3(.62, .30, .02) + .36 * x)); }
`

// A straight tube along x that the vertex shader bends
const tube = new THREE.CylinderGeometry(0.032, 0.032, 2 * HALF, 14, 160).rotateZ(-Math.PI / 2)
const cord = lit({ roughness: 0.25, clearcoat: 1 }, {
  uniforms: { uTime: time },
  head: HEAD,
  vertex: `
    float s = climb(position.x);
    vec2 t = normalize(vec2(1., s));
    moved = vec3(position.x - t.y * position.y, wave(position.x) + t.x * position.y, position.z);
    objectNormal = vec3(objectNormal.x * t.x - objectNormal.y * t.y, objectNormal.x * t.y + objectNormal.y * t.x, objectNormal.z);`,
  fragment: `
    diffuseColor.rgb = hue(vP.x);
    totalEmissiveRadiance += hue(vP.x) * .55;`,
})
const curtainShape = new THREE.PlaneGeometry(2 * HALF, 1, 160, 1)
const curtain = glow(`
  float level = vUv.y;
  float fall = .1 + .45 * pow(max(level, 0.), 2.5);
  float stripes = .8 + .2 * smoothstep(.2, .8, sin(level * 40.));
  light = hue(vP.x) * fall * stripes * .8;`,
{ uTime: time }, { head: HEAD, vertex: 'moved.y = wave(position.x) * uv.y;' })

const bead = new THREE.SphereGeometry(0.047, 24, 16)
const post = new THREE.CylinderGeometry(0.0055, 0.0055, 1, 8).translate(0, 0.5, 0)
const beadPaint = gloss('#ffffff', {}, { fragment: 'totalEmissiveRadiance += diffuseColor.rgb * .3;' })
const steel = metal('#cdd6f5')
const axle = new THREE.CapsuleGeometry(0.013, 2 * HALF, 6, 14).rotateZ(Math.PI / 2)
const xs = Array.from({ length: BEADS }, (_, i) => ((i + 0.5) / BEADS - 0.5) * 2 * HALF)
const m = new THREE.Matrix4()

export default function Wave() {
  const beads = useRef<THREE.InstancedMesh>(null!)
  const posts = useRef<THREE.InstancedMesh>(null!)
  useLayoutEffect(() => {
    const c = new THREE.Color()
    xs.forEach((x, i) => beads.current.setColorAt(i, c.setRGB(...[0.62, 0.3, 0.02].map((p) => 0.5 + 0.5 * Math.cos(6.28 * (p + 0.36 * x))) as [number, number, number]).lerp(new THREE.Color('#fff'), 0.15)))
  }, [])
  useMotion((t) => {
    time.value = t
    for (let i = 0; i < BEADS; i++) {
      const x = xs[i]
      const y = height(x, t)
      beads.current.setMatrixAt(i, m.makeTranslation(x, y, 0))
      posts.current.setMatrixAt(i, m.makeScale(1, Math.abs(y) < 1e-3 ? 1e-3 : y, 1).setPosition(x, 0, 0))
    }
    beads.current.instanceMatrix.needsUpdate = true
    posts.current.instanceMatrix.needsUpdate = true
  })
  return (
    <group rotation={[0.3, -0.42, 0.12]}>
      <mesh geometry={tube} material={cord} frustumCulled={false} />
      <mesh geometry={curtainShape} material={curtain} frustumCulled={false} />
      <mesh geometry={axle} material={steel} />
      <instancedMesh ref={beads} args={[bead, beadPaint, BEADS]} frustumCulled={false} />
      <instancedMesh ref={posts} args={[post, steel, BEADS]} frustumCulled={false} />
    </group>
  )
}
