import { useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { gloss, lit, Many, metal, place, plate, useMotion } from './shared/space'

// Lies flat in the xz plane, face up
const PACKAGE = 1.06, DIE = 0.5, PINS = 11
const time = { value: 0 }

const chamfered = (half: number, cut: number) => {
  const s = new THREE.Shape()
  s.moveTo(-half + cut, half)
  for (const [x, y] of [[half, half], [half, -half], [-half, -half], [-half, half - cut]]) s.lineTo(x, y)
  s.closePath()
  return s
}
const body = plate(chamfered(PACKAGE / 2, 0.09), 0.13, 0.022).rotateX(-Math.PI / 2)

/** Copper runs from the die to the pins, with pulses of signal travelling out */
const board = gloss('#0b1638', { roughness: 0.35 }, {
  uniforms: { uTime: time },
  head: 'uniform float uTime;',
  fragment: `
    vec2 p = vP.xz;
    bool side = abs(p.x) > abs(p.y);
    float out_ = side ? abs(p.x) : abs(p.y);
    float across = side ? p.y : p.x;
    // the wires fan out: straight, then diagonal, then straight
    float near = ${DIE / 2} + .035, far = ${PACKAGE / 2} - .05;
    float spread = mix(.044, .0835, smoothstep(near + .05, far - .06, out_));
    float lane = across / spread;
    float id = floor(lane + .5);
    float top = step(.05, vP.y) * step(abs(id), 5.) * step(near, out_) * step(out_, far);
    float wire = smoothstep(.2, .14, abs(lane - id)) * top;
    float pad = smoothstep(.024, .019, length(vec2(across - id * .0835, out_ - far))) * step(.05, vP.y) * step(abs(id), 5.);
    float h = hash(vec3(id, side ? 1. : 2., sign(side ? p.x : p.y)));
    float pulse = pow(1. - fract(out_ * 2.2 - uTime * (.35 + .3 * h) + h * 7.), 9.);
    float key = smoothstep(.034, .03, length(p - vec2(-.42, -.42))) * step(.05, vP.y);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.95, .50, .12), max(wire, pad));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.85, .9, 1.), key);
    totalEmissiveRadiance += vec3(.9, .35, .05) * max(wire, pad) * .3 + vec3(.1, 1.1, 1.3) * wire * pulse * 1.6;`,
})

const die = lit({ metalness: 0.7, roughness: 0.25, iridescence: 1, iridescenceIOR: 1.8, iridescenceThicknessRange: [250, 250] }, {
  uniforms: { uTime: time },
  head: `
    uniform float uTime;
    float box(vec2 p, vec2 c, vec2 h) { vec2 d = abs(p - c) - h; return smoothstep(.003, .0, max(d.x, d.y)); }`,
  fragment: `
    vec2 p = vP.xz / ${DIE};
    vec3 c = vec3(.05, .05, .13);
    // four cores, a strip of cache, and input/output around the edge
    vec2 q = abs(p - vec2(-.1, 0.)) - vec2(.155, .205);
    float core = box(q, vec2(0.), vec2(.125, .17));
    vec2 cell = fract(p * 34.), block = floor(p * 11.);
    float logic = hash(vec3(block, 3.));
    float cache = box(p, vec2(.325, 0.), vec2(.1, .375));
    float rows = step(.35, fract(p.y * 42.)) * step(.12, fract(p.x * 10.));
    float edge = step(.43, max(abs(p.x), abs(p.y))) * step(.35, fract((abs(p.x) > abs(p.y) ? p.y : p.x) * 24.)) * step(max(abs(p.x), abs(p.y)), .475);
    vec3 coreTint = p.x < -.1 ? (p.y < 0. ? vec3(.95, .15, .45) : vec3(.15, .55, 1.)) : (p.y < 0. ? vec3(1., .5, .08) : vec3(.1, .85, .55));
    float wires = .55 + .45 * step(.3, min(cell.x, cell.y));
    c = mix(c, coreTint * (.35 + .65 * logic) * wires, core);
    c = mix(c, vec3(.45, .25, 1.) * (.4 + .6 * rows), cache);
    c = mix(c, vec3(.95, .7, .3), edge);
    diffuseColor.rgb = c;
    float busy = pow(.5 + .5 * sin(uTime * (1. + 2. * logic) + logic * 40.), 6.);
    totalEmissiveRadiance += c * (.3 + core * busy * .9 + cache * .15);`,
})
const frame = metal('#ffb44d')
const frameShape = (() => {
  const s = chamfered(DIE / 2 + 0.03, 0.02)
  s.holes.push(new THREE.Path([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => new THREE.Vector2((x * DIE) / 2, (y * DIE) / 2))))
  return plate(s, 0.035, 0.008).rotateX(-Math.PI / 2)
})()

/** A gull-wing pin: out, down, and out again to a foot */
const pin = (() => {
  const s = new THREE.Shape()
  for (const [i, [x, y]] of [[0, 0.018], [0.06, 0.018], [0.085, 0], [0.105, -0.075], [0.17, -0.075], [0.17, -0.1], [0.09, -0.1], [0.065, -0.018], [0, -0.018]].entries()) i ? s.lineTo(x, y) : s.moveTo(x, y)
  return new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false }).translate(0, 0, -0.02)
})()
const pins = [0, 1, 2, 3].flatMap((side) => Array.from({ length: PINS }, (_, i) =>
  place({ turn: [0, (side * Math.PI) / 2, 0] }).multiply(place({ at: [PACKAGE / 2 - 0.01, 0, (i - (PINS - 1) / 2) * 0.0835] }))))
const gold = metal('#ffb44d', { roughness: 0.22 })
const dieShape = new RoundedBoxGeometry(DIE, 0.03, DIE, 2, 0.006)

export default function Chip() {
  const chip = useRef<THREE.Group>(null!)
  useMotion((t) => {
    time.value = t
    chip.current.rotation.y = 0.55 + Math.sin(t * 0.3) * 0.22
    chip.current.position.y = Math.sin(t * 0.8) * 0.02
  })
  return (
    <group rotation={[0.85, 0, 0.06]} scale={1.05}>
      <group ref={chip} rotation-y={0.55}>
        <mesh geometry={body} material={board} />
        <mesh geometry={dieShape} material={die} position-y={0.074} />
        <mesh geometry={frameShape} material={frame} position-y={0.076} />
        <Many geometry={pin} material={gold} at={pins} />
      </group>
    </group>
  )
}
