import { useRef } from 'react'
import * as THREE from 'three'
import { glow, join, place, sprites, spriteMaterial, useMotion } from './shared/space'

const R = 0.66
const time = { value: 0 }

const photosphere = glow(`
  vec3 p = normalize(vP);
  float t = uTime * .12;
  vec3 w = vec3(noise(p * 3. + t), noise(p * 3. + 8. - t), noise(p * 3. + 17.)) - .5;
  float broad = fbm(p * 3.2 + w * 1.6);
  // granules: bright cells with dark lanes between them
  vec3 s = p * 15. + w * 3., cell = floor(s);
  float d1 = 9., d2 = 9.;
  for (int i = 0; i < 27; i++) {
    vec3 id = cell + vec3(i % 3, (i / 3) % 3, i / 9) - 1.;
    float h = hash(id);
    float d = length(id + .5 + .4 * sin(6.28 * vec3(h, hash(id + 5.), hash(id + 9.)) + uTime * .5) - s);
    if (d < d1) { d2 = d1; d1 = d; } else d2 = min(d2, d);
  }
  float granule = smoothstep(.0, .45, d2 - d1);
  float heat = broad * 1.1 + granule * .22;
  // sunspots sit in two belts either side of the equator
  float belt = smoothstep(.3, .0, abs(abs(p.y) - .33));
  float dark = noise(p * 5.5 + 2.6 + w * 1.5) + .16 * (noise(p * 19.) - .5) - .18 * (1. - belt);
  float spot = smoothstep(.66, .69, dark) * .55 + smoothstep(.71, .74, dark) * .45;
  float bright = smoothstep(.6, .8, noise(p * 4. + 31. + t)) * .5;
  vec3 c = mix(vec3(.55, .03, .0), vec3(1.0, .2, .0), smoothstep(.35, .7, heat));
  c = mix(c, vec3(1.25, .58, .05), smoothstep(.62, 1.05, heat + bright * .4));
  c = mix(c, vec3(.16, .015, .0), spot * .93);
  // the edge is dimmer and redder, because there we see only the higher, cooler layers
  float mu = facing;
  light = c * mix(vec3(.62, .3, .16), vec3(1.12), pow(mu, .55));
  light += vec3(1.1, .25, .02) * pow(1. - mu, 4.) * .7;`,
{ uTime: time }, { head: 'uniform float uTime;', blending: THREE.NoBlending, transparent: false, depthWrite: true, side: THREE.FrontSide })

const corona = sprites([{ at: [0, 0, 0], size: 0.99, color: new THREE.Color(1, 1, 1) }])
const coronaMaterial = spriteMaterial({ uTime: time }, {
  head: 'uniform float uTime;',
  fragment: `
    float r = d * .99 / ${R}, a = atan(q.y, q.x);
    vec3 dir = vec3(cos(a), sin(a), 0.);
    float rays = fbm(dir * 2.6 + vec3(0., 0., uTime * .07)) * .6 + noise(dir * 11. + vec3(0., 0., r * 1.1 - uTime * .25)) * .4;
    float fade = smoothstep(1., .7, d);
    shape = fade * (exp(-(r - 1.) * 9.) * .75 + exp(-(r - 1.) * 4.2) * pow(rays, 2.) * 1.5);`,
})
corona.attributes.iColor.setXYZ(0, 1.5, 0.52, 0.08)

/** Arcades of plasma that follow magnetic field lines between two rows of footpoints */
const loops = join(([[0.35, 0.95, 0.19, 0.12], [-0.5, -0.62, 0.15, 0.1], [2.75, 0.5, 0.21, 0.1], [-2.3, 0.2, 0.13, 0.11], [1.35, -0.4, 0.12, 0.09]] as const)
  .flatMap(([lon, roll, height, half]) => [0, 1, 2, 3, 4].map((k): [THREE.BufferGeometry, string, THREE.Matrix4] => {
    const size = 1 - 0.17 * Math.abs(k - 1.6)
    const curve = new THREE.CatmullRomCurve3(Array.from({ length: 20 }, (_, i) => {
      const a = (i / 19) * Math.PI
      return new THREE.Vector3(R * 0.98 + Math.sin(a) * height * size, Math.cos(a) * half * size * (1 + 0.3 * Math.sin(a)), (k - 2) * 0.022 * (1 + Math.sin(a) * 0.7))
    }))
    return [new THREE.TubeGeometry(curve, 28, 0.0042, 5), '#fff', place({ turn: [0, 0, lon] }).multiply(place({ turn: [roll, 0, 0] }))]
  })))
const plasma = glow(`
  float n = noise(vP * 16. + vec3(0., 0., uTime * .8));
  light = mix(vec3(.3, .02, .0), vec3(.8, .2, .02), n);`,
{ uTime: time }, { head: 'uniform float uTime;' })

export default function Sun() {
  const star = useRef<THREE.Group>(null!)
  useMotion((t) => {
    time.value = t
    star.current.rotation.y = t * 0.05
  })
  return (
    <group>
      <mesh geometry={corona} material={coronaMaterial} frustumCulled={false} />
      <group rotation={[0.12, 0, 0.12]}>
        <group ref={star}>
          <mesh material={photosphere}><sphereGeometry args={[R, 80, 56]} /></mesh>
          <mesh geometry={loops} material={plasma} />
        </group>
      </group>
    </group>
  )
}
