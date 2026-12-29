import { useRef } from 'react'
import * as THREE from 'three'
import { glow, haze, lit, useMotion } from './shared/space'

// The sheet sinks like the potential of a softened mass, -1 / sqrt(r^2 + a^2), so its slope pulls towards the centre.
const DEPTH = 0.2, SOFT = 0.26, LEVEL = 0.28
const height = (r: number) => LEVEL - DEPTH / Math.sqrt(r * r + SOFT * SOFT)
const ORBIT = 0.6
const STAR = 0.22
const planetPosition = { value: new THREE.Vector3(ORBIT, 0, 0) }

const sheetShape = new THREE.RingGeometry(0.0001, 0.955, 128, 56).rotateX(-Math.PI / 2)
const sheet = glow(`
  float r = length(vP.xz);
  vec2 cell = vP.xz / .106;
  float grid = max(lines(cell.x, .035), lines(cell.y, .035));
  vec2 halo = exp(-abs(fract(cell - .5) - .5) * 11.);
  float deep = smoothstep(.75, .1, r);
  vec3 c = mix(vec3(.07, .32, 1.), vec3(.85, .16, 1.), deep);
  float fade = smoothstep(.955, .72, r);
  light = (c * (grid * 1.25 + (halo.x + halo.y) * .16) + c * .07) * fade;
  float near = length(vP - uPlanet);
  light += vec3(.2, .9, .8) * exp(-near * 9.) * grid * .6;
  alpha = (.5 + grid * .4) * fade;`,
{ uPlanet: planetPosition }, {
  head: 'uniform vec3 uPlanet;',
  vertex: `
    float r = length(position.xz);
    moved.y = ${LEVEL} - ${DEPTH} / sqrt(r * r + ${SOFT * SOFT}) - .028 / sqrt(pow(length(position.xz - uPlanet.xz) / .06, 2.) + 1.);`,
  blending: THREE.NormalBlending, premultipliedAlpha: true,
})

const starSurface = glow(`
  vec3 p = normalize(vP);
  float n = fbm(p * 5.);
  light = mix(vec3(1., .22, .01), vec3(1.3, .72, .12), smoothstep(.3, .7, n)) * (.45 + .65 * facing);`,
{}, { blending: THREE.NoBlending, transparent: false, depthWrite: true, side: THREE.FrontSide })
const starAir = haze('#ff8c2a', 1.3, 0.9, 2)
const planetPaint = lit({ roughness: 0.6 }, {
  fragment: `
    float n = fbm(vP * vec3(14., 50., 14.));
    diffuseColor.rgb = mix(vec3(.02, .45, .70), vec3(.45, .95, .70), smoothstep(.3, .7, n));
    totalEmissiveRadiance += diffuseColor.rgb * .25;`,
})

export default function Spacetime() {
  const planet = useRef<THREE.Mesh>(null!)
  const star = useRef<THREE.Mesh>(null!)
  useMotion((t) => {
    const a = 0.9 - t * 0.55
    planetPosition.value.set(Math.cos(a) * ORBIT, height(ORBIT) + 0.06, Math.sin(a) * ORBIT)
    planet.current.position.copy(planetPosition.value)
    planet.current.rotation.y = t
    star.current.rotation.y = t * 0.2
  })
  return (
    <group rotation={[0.5, 0.35, 0]}>
      <mesh geometry={sheetShape} material={sheet} />
      <mesh ref={star} material={starSurface} position-y={height(0) + STAR * 0.98}><sphereGeometry args={[STAR, 48, 32]} /></mesh>
      <mesh material={starAir} position-y={height(0) + STAR * 0.98}><sphereGeometry args={[STAR * 1.3, 40, 28]} /></mesh>
      <mesh ref={planet} material={planetPaint}><sphereGeometry args={[0.078, 32, 20]} /></mesh>
    </group>
  )
}
