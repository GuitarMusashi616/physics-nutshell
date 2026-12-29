import { useRef } from 'react'
import * as THREE from 'three'
import { Flare, glow, random, spriteMaterial, sprites, useMotion } from './shared/space'

// Time runs left to right and the bell's width is the size of the universe: a burst of inflation, a long
// slowing expansion, then dark energy speeds it up again. The time axis is not to scale.
const START = -0.86, LENGTH = 1.66
const girth = (s: number) => 0.17 * (1 - Math.exp(-s * 38)) + 0.2 * s ** 0.66 + 0.17 * s ** 4
const GIRTH = 'float girth(float s) { return .17 * (1. - exp(-s * 38.)) + .2 * pow(s, .66) + .17 * pow(s, 4.); }'

const time = { value: 0 }
const head = `uniform float uTime; ${GIRTH}`

// Lathe about y, then laid along x. uv.x runs around, uv.y along.
const bell = new THREE.LatheGeometry(
  Array.from({ length: 72 }, (_, i) => { const s = (i / 71) ** 1.8; return new THREE.Vector2(girth(s) + 0.0005, s * LENGTH + START) }), 72,
).rotateZ(-Math.PI / 2)

const history = glow(`
  float s = (vP.x - ${START}) / ${LENGTH};
  float along = s * 11., around = vUv.x * 24.;
  float grid = max(lines(along, .03), lines(around, .03) * step(.003, vUv.x) * step(vUv.x, .997));
  float web = pow(1. - abs(2. * fbm(vec3(s * 9. - uTime * .05, vP.yz * 6.)) - 1.), 7.);
  // afterglow light: hot plasma with the faint mottling seen in the microwave background
  float spots = fbm(vec3(vP * 17.));
  vec3 cmb = mix(vec3(.03, .22, .95), mix(vec3(1., .75, .1), vec3(1.1, .16, .02), smoothstep(.5, .68, spots)), smoothstep(.36, .52, spots));
  float after = smoothstep(.0, .08, s) * smoothstep(.33, .2, s);
  vec3 c = mix(vec3(.55, .2, 1.), vec3(.08, .5, 1.), smoothstep(.25, .9, s));
  float side = gl_FrontFacing ? .6 : 1.;
  light = cmb * after * .42 * side;
  light += .6 * c * (grid * .32 + web * .5 * smoothstep(.3, .55, s) + .035 + .3 * pow(1. - facing, 3.)) * side * smoothstep(.14, .3, s);
  light += vec3(.9, .35, .1) * exp(-s * 55.);
  light += vec3(.4, .8, 1.) * smoothstep(.985, 1., s) * .8;`,
{ uTime: time }, { head })

const rand = random(8)
const tints = ['#ffd49a', '#9cc4ff', '#ff9fd0', '#ffffff', '#b7a2ff'].map((c) => new THREE.Color(c))
// y and z are a fixed place across the bell: galaxies keep their share of the width as space grows.
const galaxies = sprites(Array.from({ length: 170 }, () => {
  const r = Math.sqrt(rand()) * 0.88, a = rand() * 2 * Math.PI
  return { at: [0, Math.cos(a) * r, Math.sin(a) * r], size: 0.02 + rand() ** 2 * 0.035, seed: rand(), color: tints[Math.floor(rand() * tints.length)].clone().multiplyScalar(0.75) }
}))
const galaxyMaterial = spriteMaterial({ uTime: time }, {
  head,
  vertex: `
    float s = .34 + .64 * fract(seed * 73.1 + uTime * .025);
    center = vec3(${START} + ${LENGTH} * s, iPos.yz * girth(s));
    size *= smoothstep(.34, .6, s) * smoothstep(.98, .93, s);`,
  fragment: `
    // a tiny tilted spiral
    float turn = vSeed * 40.;
    vec2 p = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * q;
    p.y *= 1.1 + 1.1 * fract(vSeed * 17.);
    float r = length(p), a = atan(p.y, p.x);
    shape = smoothstep(1., .2, r) * (.12 + .7 * pow(.5 + .5 * cos(2. * a - 7. * r), 2.)) + exp(-r * r * 40.) * 1.6;`,
})

export default function BigBang() {
  const tilt = useRef<THREE.Group>(null!)
  useMotion((t) => {
    time.value = t
    tilt.current.rotation.x = t * 0.05
  })
  return (
    <group rotation={[0.1, -0.5, 0.12]}>
      <group ref={tilt}>
        <mesh geometry={bell} material={history} />
        <mesh geometry={galaxies} material={galaxyMaterial} frustumCulled={false} />
      </group>
      <Flare color="#ffb066" size={0.2} strength={0.6} at={[-0.78, 0, 0]} />
      <Flare color="#ffffff" size={0.1} strength={1.8} at={[-0.84, 0, 0]} />
    </group>
  )
}
