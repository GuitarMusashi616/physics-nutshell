import { useRef } from 'react'
import { Color, InstancedMesh, LatheGeometry, ShaderMaterial, SphereGeometry, TorusGeometry, Vector2 } from 'three'
import { Dots, INK, TAU, Turn, dots, glass, gloss, glow, merge, paint, place, rng, sweep, useAnim, v3 } from './shared/matter'

// An Erlenmeyer flask with a fizzing reaction.
const BOTTOM = -0.72, LEVEL = -0.12, NECK = 0.34, LIP = 0.66
const lathe = (profile: number[][], sides = 56) => new LatheGeometry(profile.map(([x, y]) => new Vector2(x, y)), sides)

/** Inner radius of the flask at height y. */
const radius = (y: number) => {
  if (y < BOTTOM + 0.1) return 0.5 + 0.08 * Math.sqrt(Math.max(0, 1 - ((BOTTOM + 0.1 - y) / 0.1) ** 2))
  if (y < NECK) return 0.58 - ((y - BOTTOM - 0.1) / (NECK - BOTTOM - 0.1)) * 0.42
  return 0.16
}
const wall = Array.from({ length: 36 }, (_, i) => BOTTOM + ((LIP - BOTTOM) * i) / 35)
const vessel = lathe([[0, BOTTOM], ...wall.map((y) => [radius(y) + 0.015, y]), [0.2, LIP + 0.025]])
const inside = Array.from({ length: 24 }, (_, i) => BOTTOM + 0.015 + ((LEVEL - BOTTOM - 0.015) * i) / 23)
const liquid = lathe([[0, BOTTOM + 0.015], ...inside.map((y) => [radius(y) - 0.012, y])])
const surfaceDisc = lathe([[radius(LEVEL) - 0.012, 0], [0.32, 0], [0.24, 0], [0.16, 0], [0.08, 0], [0.001, 0]]).translate(0, LEVEL, 0)

const time = { value: 0 }
// Drawn after solid things and without depth, so the bubbles inside can draw over the liquid.
const fluid = (top: boolean) => new ShaderMaterial({
  transparent: true, depthWrite: false,
  uniforms: { time, low: { value: new Color('#5a1fff') }, mid: { value: new Color('#ff2fa0') }, high: { value: new Color('#ffb02e') } },
  vertexShader: /* glsl */ `
    uniform float time; varying vec3 p; varying vec3 vN; varying vec3 vV;
    void main() {
      p = position; ${top ? 'p.y += 0.012 * sin(p.x * 14.0 + time * 3.0) * cos(p.z * 11.0 - time * 2.3);' : ''}
      vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(p, 1.0); vV = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: /* glsl */ `
    uniform float time; uniform vec3 low; uniform vec3 mid; uniform vec3 high; varying vec3 p; varying vec3 vN; varying vec3 vV;
    void main() {
      float swirl = 0.09 * sin(p.x * 9.0 + time * 1.1 + 2.0 * sin(p.y * 7.0 - time)) + 0.07 * sin(p.z * 12.0 - time * 1.4 + p.y * 9.0);
      float h = ${top ? '0.92 + swirl' : `(p.y - ${BOTTOM.toFixed(2)}) / ${(LEVEL - BOTTOM).toFixed(2)} + swirl`};
      vec3 c = mix(mix(low, mid, smoothstep(0.0, 0.55, h)), high, smoothstep(0.55, 1.05, h));
      float rim = 1.0 - abs(dot(normalize(vN), normalize(vV)));
      gl_FragColor = vec4(c * ${top ? '1.15' : '(0.62 + 0.75 * rim * rim)'}, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
})
const liquidPaint = fluid(false), surfacePaint = fluid(true)
surfacePaint.side = 2

const around = (y: number, from: number, to: number, r = 0.006) => paint(sweep(Array.from({ length: 16 }, (_, i) => {
  const a = from + ((to - from) * i) / 15
  return v3((radius(y) + 0.02) * Math.sin(a), y, (radius(y) + 0.02) * Math.cos(a))
}), r, ''), INK.cream)
const trim = merge([
  paint(new TorusGeometry(0.19, 0.028, 12, 48).rotateX(Math.PI / 2).translate(0, LIP + 0.02, 0), '#d6efff'),
  paint(new TorusGeometry(0.178, 0.03, 12, 48).rotateX(Math.PI / 2).translate(0, NECK + 0.08, 0), INK.violet),
  paint(new TorusGeometry(0.178, 0.014, 10, 48).rotateX(Math.PI / 2).translate(0, NECK + 0.13, 0), INK.gold),
  paint(lathe([[0, BOTTOM - 0.06], [0.44, BOTTOM - 0.06], [0.47, BOTTOM - 0.04], [0.47, BOTTOM - 0.02], [0.44, BOTTOM - 0.005], [0, BOTTOM - 0.005]]), INK.navy),
  paint(new TorusGeometry(0.465, 0.013, 8, 56).rotateX(Math.PI / 2).translate(0, BOTTOM - 0.03, 0), INK.gold),
  ...[0, 1, 2, 3, 4, 5].map((i) => around(-0.52 + i * 0.12, -0.24, i % 2 ? 0.02 : 0.16)),
])

const COUNT = 46
const random = rng(21)
const bubbles = Array.from({ length: COUNT }, () => ({
  a: random() * TAU, r: Math.sqrt(random()) * 0.8, size: 0.35 + random() ** 2, at: random(), rate: 0.16 + random() * 0.16,
}))
const bubble = new SphereGeometry(0.042, 16, 10)
const film = glass('#ffd9f2', { rim: '#ffffff', body: 0.22, edge: 0.9, power: 1.6, doubleSide: false })
const foam = Array.from({ length: 40 }, () => {
  const a = random() * TAU, r = radius(LEVEL) - 0.035 - 0.12 * random() ** 2
  return { x: r * Math.cos(a), z: r * Math.sin(a), size: 0.45 + 0.75 * random() }
})
const froth = new SphereGeometry(0.034, 10, 8)
const frothPaint = gloss({ color: '#ffd9a8', emissive: '#ff8a4a', emissiveIntensity: 0.25 })
const vapour = dots(9)
const steam = glow(0, 0.3)
const paintwork = gloss()
const pane = glass('#8fd6ff', { body: 0.06, edge: 0.75 })
const warmth = dots(1, '#ff3fa0', 0.62)
warmth.attributes.offset.setXYZ(0, 0, -0.42, 0)
const warmthGlow = glow(0, 0.28)

export default function Flask() {
  const rising = useRef<InstancedMesh>(null!), foamRef = useRef<InstancedMesh>(null!)
  useAnim((t) => {
    time.value = t
    bubbles.forEach((b, i) => {
      // The first few escape the surface and drift out through the neck.
      const escapes = i < 9
      const u = (b.at + t * b.rate * (escapes ? 0.6 : 1)) % 1
      const y = BOTTOM + 0.06 + u * ((escapes ? 0.82 : LEVEL - 0.02) - BOTTOM - 0.06)
      const wobble = 0.018 * Math.sin(t * 4 + i * 1.7)
      const r = Math.min(radius(Math.min(y, NECK)) - 0.06, radius(LEVEL)) * b.r
      const pop = Math.min(1, u * 8) * Math.min(1, (1 - u) * 12)
      place(rising.current, i, r * Math.cos(b.a) + wobble, y, r * Math.sin(b.a) + wobble, b.size * pop * (0.7 + 0.5 * u))
    })
    rising.current.instanceMatrix.needsUpdate = true
    foam.forEach((f, i) => place(foamRef.current, i, f.x, LEVEL + 0.008, f.z, f.size * (0.9 + 0.15 * Math.sin(t * 2 + i * 2))))
    foamRef.current.instanceMatrix.needsUpdate = true
    for (let i = 0; i < 9; i++) {
      const u = (i / 9 + t * 0.09) % 1
      vapour.attributes.offset.setXYZ(i, 0.07 * Math.sin(i * 2.1 + u * 4), 0.25 + u * 0.5, 0.06 * Math.cos(i * 1.3 + u * 3))
      vapour.attributes.size.setX(i, 0.1 + 0.1 * u)
      const dim = Math.sin(u * Math.PI)
      vapour.attributes.tint.setXYZ(i, dim, 0.45 * dim, 0.75 * dim)
    }
    vapour.attributes.offset.needsUpdate = vapour.attributes.size.needsUpdate = vapour.attributes.tint.needsUpdate = true
  }, 2)
  return (
    <Turn sway={0.5} speed={0.2} tilt={0.24}>
      <instancedMesh ref={foamRef} args={[froth, frothPaint, foam.length]} frustumCulled={false} />
      <mesh geometry={trim} material={paintwork} />
      <mesh geometry={surfaceDisc} material={surfacePaint} />
      <mesh geometry={liquid} material={liquidPaint} renderOrder={1} />
      <Dots geometry={warmth} material={warmthGlow} />
      <Dots geometry={vapour} material={steam} />
      <mesh geometry={vessel} material={pane} renderOrder={2} />
      <instancedMesh ref={rising} args={[bubble, film, COUNT]} frustumCulled={false} renderOrder={3} />
    </Turn>
  )
}
