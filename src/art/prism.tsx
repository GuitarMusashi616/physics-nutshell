import { CylinderGeometry, ExtrudeGeometry, LatheGeometry, Shape, Vector2 } from 'three'
import { Dots, INK, Turn, flow, glass, gloss, glow, lights, merge, paint, ramp, rod, sweep, useAnim, v3 } from './shared/matter'

// White light through an equilateral prism, traced with Snell's law. The spread of refractive index is
// larger than any real glass, so the colours separate within the model.
const APEX = new Vector2(-0.14, 0.5), SIDE = 0.88
const BASE_Y = APEX.y - SIDE * Math.cos(Math.PI / 6)
const FACE_IN = new Vector2(-Math.cos(Math.PI / 6), 0.5), FACE_OUT = new Vector2(Math.cos(Math.PI / 6), 0.5)
const ENTRY = new Vector2(APEX.x - SIDE * 0.25 + 0.0173, (APEX.y + BASE_Y) / 2 + 0.03)
const EDGE = 0.955
const BANDS = 40

/** Bends unit direction d crossing into index ratio eta = n1/n2, where n is the normal facing the ray. */
function refract(d: Vector2, n: Vector2, eta: number) {
  const cos = -d.dot(n)
  return d.clone().multiplyScalar(eta).addScaledVector(n, eta * cos - Math.sqrt(1 - eta * eta * (1 - cos * cos)))
}

const index = (nm: number) => 1.335 + 46000 / (nm * nm)
const incoming = FACE_IN.clone().rotateAround(new Vector2(), (47 * Math.PI) / 180).negate()

function trace(nm: number) {
  const inside = refract(incoming, FACE_IN, 1 / index(nm))
  const hit = (APEX.clone().sub(ENTRY).dot(FACE_OUT)) / inside.dot(FACE_OUT)
  const exit = ENTRY.clone().addScaledVector(inside, hit)
  const outside = refract(inside, FACE_OUT.clone().negate(), index(nm))
  const b = exit.dot(outside)
  const end = exit.clone().addScaledVector(outside, -b + Math.sqrt(b * b - exit.lengthSq() + EDGE * EDGE))
  return [ENTRY, exit, end]
}

/** Approximate screen colour of a wavelength. */
function hue(nm: number) {
  const bump = (centre: number, width: number) => Math.exp(-(((nm - centre) / width) ** 2))
  const rgb = [bump(620, 52) + 0.45 * bump(405, 24), bump(535, 42), bump(450, 34)]
  return `rgb(${rgb.map((c) => Math.round(255 * Math.min(1, c) ** 0.6)).join(',')})`
}

const path = (points: Vector2[], n: number) => points.slice(1).flatMap((p, i) =>
  Array.from({ length: n }, (_, k) => {
    const q = points[i].clone().lerp(p, (k + (i ? 1 : 0)) / (n - (i ? 0 : 1)))
    return v3(q.x, q.y)
  }))

const spectrum = merge(Array.from({ length: BANDS }, (_, i) => {
  const nm = 680 - (i * 275) / (BANDS - 1)
  return sweep(path(trace(nm), 6), (u) => 0.011 + 0.01 * u, ramp([hue(nm), hue(nm)], 0, 0.12), 6)
}))
const b = ENTRY.dot(incoming)
const source = ENTRY.clone().addScaledVector(incoming, -b - Math.sqrt(b * b - ENTRY.lengthSq() + EDGE * EDGE))
const whiteBeam = sweep(path([source, ENTRY], 12), 0.022, ramp(['#ffffff', '#ffffff'], 0.3), 10)
const halo = sweep(path([source, ENTRY], 12), 0.075, ramp(['#2c3f78', '#2c3f78'], 0.3), 14)

const triangle = new Shape([APEX, new Vector2(APEX.x - SIDE / 2, BASE_Y), new Vector2(APEX.x + SIDE / 2, BASE_Y)])
const DEPTH = 0.44
const body = new ExtrudeGeometry(triangle, { depth: DEPTH, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }).translate(0, 0, -DEPTH / 2)
const corners = [v3(APEX.x, APEX.y), v3(APEX.x - SIDE / 2, BASE_Y), v3(APEX.x + SIDE / 2, BASE_Y)]
const outline = merge([-1, 1].flatMap((s) => corners.map((p, i) => {
  const z = (s * DEPTH) / 2
  return paint(rod(p.clone().setZ(z), corners[(i + 1) % 3].clone().setZ(z), 0.009, 6), '#c9ecff')
}).concat(s > 0 ? corners.map((p) => paint(rod(p.clone().setZ(-DEPTH / 2), p.clone().setZ(DEPTH / 2), 0.009, 6), '#c9ecff')) : [])))

const stand = merge([
  paint(new CylinderGeometry(0.36, 0.36, 0.05, 48).translate(APEX.x, BASE_Y - 0.045, 0), INK.navy),
  paint(new CylinderGeometry(0.37, 0.37, 0.016, 48).translate(APEX.x, BASE_Y - 0.03, 0), INK.gold),
  paint(new LatheGeometry([[0, 0], [0.09, 0], [0.05, -0.06], [0.05, -0.16], [0.24, -0.24], [0.26, -0.28], [0, -0.28]].map(([x, y]) => new Vector2(x, y)), 40).translate(APEX.x, BASE_Y - 0.06, 0), INK.violet),
])

const paintwork = gloss()
const edgeGlow = gloss({ emissive: '#9fdcff', emissiveIntensity: 0.55 })
const crystal = glass('#4aa0ff', { rim: '#9fdcff', body: 0.13, edge: 0.45, power: 1.6 })
const light = flow({ base: 0.5, gain: 0.35, freq: 2.2, comet: false, sharp: 4 })
const spark = lights([[ENTRY.x, ENTRY.y, 0, 0.13, '#cfe6ff']])
const flare = glow(0.9)

export default function Prism() {
  useAnim((t) => { light.uniforms.phase.value = t * 0.7 }, 1)
  return (
    <Turn sway={0.42} yaw={0.12} speed={0.22} tilt={0.14}>
      <group position-y={0.09}>
        <mesh geometry={stand} material={paintwork} />
        <mesh geometry={outline} material={edgeGlow} />
        <mesh geometry={halo} material={light} />
        <mesh geometry={whiteBeam} material={light} />
        <mesh geometry={spectrum} material={light} />
        <Dots geometry={spark} material={flare} />
        <mesh geometry={body} material={crystal} />
      </group>
    </Turn>
  )
}
