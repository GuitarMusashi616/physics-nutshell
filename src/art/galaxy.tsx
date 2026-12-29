import { useRef } from 'react'
import * as THREE from 'three'
import { Flare, glow, random, spriteMaterial, sprites, useMotion, type Sprite } from './shared/space'

// A barred spiral: arms follow logarithmic spirals that start at the ends of the bar.
const BAR = 0.2
const WIND = 2.9 // 1 / tan(pitch), about 19 degrees
const arm = (r: number) => WIND * Math.log(r / BAR)

const rand = random(21)
const gauss = () => (rand() + rand() + rand() + rand() - 2) / 1.15
const palette = ['#7fb2ff', '#a9ccff', '#ffffff', '#5f86ff', '#ffd9b0'].map((c) => new THREE.Color(c))

const stars: Sprite[] = []
for (let i = 0; i < 5200; i++) {
  const r = BAR + rand() ** 1.25 * 0.72
  const side = i % 2 ? Math.PI : 0
  const spur = i % 7 === 0 ? 1.3 : 0
  const a = arm(r) + side + spur + gauss() * (0.2 + 0.12 * (r - BAR))
  stars.push({
    at: [Math.cos(a) * r, gauss() * 0.016, -Math.sin(a) * r],
    size: 0.0045 + rand() ** 6 * 0.012, seed: rand(),
    color: palette[Math.floor(rand() * palette.length)].clone().multiplyScalar((0.45 + rand() * 0.8) * (1.15 - r * 0.6)),
  })
}
for (let i = 0; i < 1500; i++) {
  // bar and bulge, made of older, yellower stars
  const inBar = i % 3 > 0
  const x = gauss() * (inBar ? 0.12 : 0.07), z = gauss() * (inBar ? 0.032 : 0.07), y = gauss() * (inBar ? 0.025 : 0.055)
  stars.push({ at: [x, y, z], size: 0.004 + rand() * 0.005, seed: rand(), color: new THREE.Color('#ffc985').lerp(new THREE.Color('#fff1d8'), rand()).multiplyScalar(0.12) })
}
for (let i = 0; i < 60; i++) {
  // pink star-forming clouds strung along the arms
  const r = BAR * 1.2 + rand() * 0.52
  const a = arm(r) + (i % 2 ? Math.PI : 0) + gauss() * 0.08
  stars.push({ at: [Math.cos(a) * r, 0, -Math.sin(a) * r], size: 0.018 + rand() * 0.022, seed: rand(), color: new THREE.Color('#ff3f8e').multiplyScalar(0.75) })
}
const starGeometry = sprites(stars)
const time = { value: 0 }
const starMaterial = spriteMaterial({ uTime: time }, {
  head: 'uniform float uTime;',
  vertex: 'tint *= .75 + .4 * sin(uTime * (1. + seed * 2.) + seed * 40.);',
  fragment: 'shape = pow(max(1. - d, 0.), 2.) * 1.5;',
})

const disc = new THREE.CircleGeometry(0.98, 96).rotateX(-Math.PI / 2)
const gas = glow(`
  float r = length(vP.xz), a = atan(-vP.z, vP.x);
  float phase = a - ${WIND} * log(max(r, .02) / ${BAR});
  float n = fbm(vec3(vP.xz * 7., 1.)), fine = fbm(vec3(vP.xz * 19., 4.));
  float swirl = phase + (n - .5) * 1.1;
  float arms = pow(.5 + .5 * cos(swirl * 2.), 2.2) * smoothstep(${BAR * 0.7}, ${BAR * 1.4}, r);
  // dust lanes run along the inner, leading edge of each arm
  float dust = pow(.5 + .5 * cos((swirl + .42) * 2.), 9.) * smoothstep(.3, .65, fine) * smoothstep(${BAR}, ${BAR * 1.6}, r);
  float fade = smoothstep(.95, .3, r);
  vec3 c = mix(vec3(.42, .26, .85), vec3(.08, .22, .95), smoothstep(.2, .7, r));
  light = c * (arms * (.35 + .9 * fine) + .1) * fade * .85;
  float bar = exp(-pow(length(vP.xz * vec2(1., 3.4)) / .17, 2.));
  light += vec3(1., .55, .22) * (bar * .8 + exp(-r * 13.) * .9);
  light *= 1. - .85 * dust;`)

export default function Galaxy() {
  const spin = useRef<THREE.Group>(null!)
  useMotion((t) => {
    time.value = t
    // The arms trail: the outer ends lag behind the turn
    spin.current.rotation.y = 0.4 - t * 0.07
  })
  return (
    <group rotation={[0.85, 0, -0.32]}>
      <group ref={spin} rotation-y={0.4}>
        <mesh geometry={disc} material={gas} />
        <mesh geometry={starGeometry} material={starMaterial} frustumCulled={false} />
      </group>
      <Flare color="#ffc27a" size={0.3} strength={0.9} />
      <Flare color="#fff3df" size={0.1} strength={1.4} />
    </group>
  )
}
