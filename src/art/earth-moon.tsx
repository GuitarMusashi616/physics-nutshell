import { useRef } from 'react'
import * as THREE from 'three'
import { haze, lit, useMotion } from './shared/space'

/** Coastlines as [longitude, latitude] pairs, rough on purpose: the shader adds the fine detail. */
const LAND = [
  // Africa
  [-17, 15, -16, 21, -10, 30, -6, 35, 3, 37, 10, 37, 11, 33, 20, 31, 32, 31, 35, 27, 39, 18, 43, 12, 51, 12, 47, 4, 41, -3, 39, -9, 40, -16, 35, -21, 35, -25, 31, -30, 27, -34, 19, -35, 15, -27, 12, -17, 13, -9, 9, -1, 9, 4, 4, 6, -5, 5, -8, 4, -13, 9],
  // Europe and Asia
  [-9, 37, -9, 43, -2, 44, -4, 48, 2, 51, 8, 54, 8, 57, 11, 56, 12, 54, 20, 55, 24, 59, 30, 60, 22, 61, 25, 65, 21, 65, 17, 61, 18, 59, 14, 55, 10, 59, 5, 59, 5, 62, 14, 68, 25, 71, 40, 67, 44, 68, 60, 69, 68, 69, 73, 73, 87, 75, 104, 78, 113, 74, 130, 71, 141, 73, 160, 70, 180, 69, 180, 65, 178, 62, 163, 60, 163, 56, 157, 51, 156, 57, 160, 61, 143, 59, 135, 55, 141, 52, 140, 48, 131, 43, 127, 40, 129, 35, 126, 34, 125, 39, 121, 39, 118, 38, 122, 37, 119, 35, 122, 31, 119, 25, 110, 21, 106, 20, 109, 14, 107, 10, 105, 9, 101, 13, 100, 8, 104, 1, 101, 3, 98, 9, 97, 17, 91, 22, 87, 21, 80, 15, 80, 11, 77, 8, 73, 17, 72, 21, 67, 25, 57, 26, 50, 30, 48, 30, 51, 25, 56, 26, 60, 22, 52, 16, 43, 13, 39, 21, 35, 29, 36, 36, 27, 37, 27, 40, 41, 41, 37, 46, 31, 46, 28, 42, 23, 40, 23, 37, 19, 41, 13, 45, 18, 40, 16, 38, 11, 43, 5, 43, 0, 39, -5, 36],
  // North and Central America
  [-168, 66, -157, 71, -128, 70, -115, 68, -96, 68, -94, 72, -82, 69, -87, 65, -94, 61, -92, 57, -82, 55, -80, 51, -77, 57, -78, 62, -70, 61, -65, 59, -56, 52, -66, 50, -60, 46, -70, 43, -74, 40, -76, 35, -81, 31, -80, 25, -83, 29, -90, 30, -97, 27, -97, 21, -91, 18, -87, 21, -88, 16, -83, 15, -83, 10, -78, 9, -81, 7, -87, 12, -95, 16, -105, 20, -112, 29, -115, 31, -110, 23, -117, 33, -124, 40, -124, 48, -132, 55, -140, 60, -151, 60, -160, 55, -157, 59, -165, 61],
  // South America
  [-78, 8, -72, 12, -62, 10, -51, 4, -50, 0, -40, -3, -35, -7, -39, -15, -41, -22, -48, -26, -54, -34, -57, -38, -62, -40, -66, -46, -69, -52, -72, -54, -75, -48, -73, -38, -71, -30, -70, -18, -76, -14, -81, -6, -80, 1],
  // Australia, Greenland, Antarctica
  [114, -22, 122, -18, 130, -12, 136, -12, 141, -17, 142, -11, 146, -19, 153, -26, 150, -37, 144, -39, 138, -35, 131, -31, 123, -34, 115, -34],
  [-73, 78, -60, 82, -30, 83, -18, 79, -22, 70, -40, 65, -44, 60, -51, 64, -54, 70],
  [-180, -78, -150, -76, -100, -73, -75, -72, -58, -63, -62, -74, -30, -78, 0, -70, 50, -67, 100, -66, 140, -67, 170, -72, 180, -78, 180, -90, -180, -90],
  // Islands: Baffin, Victoria, Ellesmere, British Isles, Iceland, Japan, Madagascar, Borneo, Sumatra, Java, Sulawesi, New Guinea, Philippines, New Zealand, Cuba
  [-88, 73, -72, 71, -62, 66, -66, 62, -74, 65, -80, 70], [-117, 72, -102, 72, -103, 69, -116, 69], [-90, 77, -85, 82, -62, 82, -78, 76],
  [-5, 50, 1, 51, -2, 56, -5, 58, -4, 54], [-10, 52, -6, 52, -6, 55, -9, 55], [-24, 65, -14, 65, -16, 66, -22, 66],
  [130, 31, 136, 34, 141, 36, 141, 41, 145, 43, 142, 45, 139, 38, 133, 35], [44, -25, 47, -25, 50, -15, 44, -18],
  [109, 1, 117, 7, 119, 5, 116, -4, 110, -3], [95, 5, 106, -5, 104, -6, 98, 1], [105, -7, 115, -8, 114, -9, 106, -8], [119, 0, 125, 1, 121, -2, 123, -5, 120, -5],
  [131, -1, 141, -3, 150, -10, 143, -8, 138, -8, 133, -4], [120, 18, 122, 18, 126, 7, 122, 7, 121, 13],
  [173, -35, 178, -38, 172, -44, 167, -46, 172, -41], [-85, 22, -75, 20, -80, 23],
]

const landMap = (() => {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const c = canvas.getContext('2d')!
  c.filter = 'blur(3px)'
  c.fillStyle = '#000'
  c.fillRect(0, 0, 1024, 512)
  c.fillStyle = '#fff'
  for (const ring of LAND) {
    c.beginPath()
    for (let i = 0; i < ring.length; i += 2) c.lineTo(((ring[i] + 180) / 360) * 1024, ((90 - ring[i + 1]) / 180) * 512)
    c.fill()
  }
  const t = new THREE.CanvasTexture(canvas)
  t.wrapS = THREE.RepeatWrapping
  t.generateMipmaps = false
  t.minFilter = THREE.LinearFilter
  return t
})()

const EARTH = 0.52
const ground = lit({ roughness: 0.85 }, {
  uniforms: { uLand: { value: landMap } },
  head: 'uniform sampler2D uLand;',
  fragment: `
    vec3 p = normalize(vP);
    vec3 q = p + (vec3(fbm(p * 7.), fbm(p * 7. + 9.), fbm(p * 7. + 21.)) - .5) * .085;
    q = normalize(q);
    float land = texture2D(uLand, vec2(atan(-q.z, q.x) / 6.28318 + .5, asin(q.y) / 3.14159 + .5)).r;
    float shore = smoothstep(.46, .5, land);
    float lat = abs(p.y);
    float n = fbm(p * 9. + 4.);
    float dry = smoothstep(.2, .1, abs(lat - .38)) * smoothstep(.3, .6, n + .12) ;
    vec3 soil = mix(vec3(.05, .30, .05), vec3(.18, .42, .06), n);
    soil = mix(soil, vec3(.80, .52, .20), dry);
    soil = mix(soil, vec3(.25, .30, .16), smoothstep(.72, .86, lat + (n - .5) * .1));
    float ice = smoothstep(.9, .94, lat + (n - .5) * .16 + step(p.y, 0.) * .02);
    soil = mix(soil, vec3(.86, .92, .97), ice);
    vec3 sea = mix(vec3(.005, .05, .28), vec3(.02, .30, .55), smoothstep(.02, .46, land) * .8 + (n - .5) * .15);
    sea = mix(sea, vec3(.75, .88, .95), ice * step(0., p.y));
    normal = tilt(normal, slope(p * 16.) * .2 * shore);
    diffuseColor.rgb = mix(sea, soil, shore);
    roughnessFactor = mix(.32, .9, max(shore, ice));`,
})

const time = { value: 0 }
const weather = lit({ roughness: 1, transparent: true, depthWrite: false }, {
  uniforms: { uTime: time },
  head: 'uniform float uTime;',
  fragment: `
    vec3 p = normalize(vP) * vec3(2., 3.6, 2.);
    float t = uTime * .02;
    p += (vec3(noise(p * 1.3 + t), noise(p * 1.3 + 7.), noise(p * 1.3 + 15. - t)) - .5) * 1.9;
    float c = fbm(p * 1.5 + 2.);
    diffuseColor = vec4(1., 1., 1., smoothstep(.52, .76, c) * .9);`,
})
const air = haze('#4aa8ff', 1.1, 1.3, 2.4)

const MOON = EARTH * 0.2727
const ORBIT = 0.82
/** Grey highlands and craters all round. The dark seas are on the -x side, which always faces Earth. */
const regolith = lit({ roughness: 0.95 }, {
  fragment: `
    vec3 p = normalize(vP);
    float maria = smoothstep(.48, .6, fbm(p * 2.6 + 3.) + .16 * smoothstep(-.2, -.9, p.x)) * smoothstep(.15, -.35, p.x);
    vec3 g = vec3(0.);
    float shade = 0.;
    for (int k = 0; k < 2; k++) {
      vec3 s = p * (k == 0 ? 3.6 : 7.5), cell = floor(s);
      for (int i = 0; i < 27; i++) {
        vec3 id = cell + vec3(i % 3, (i / 3) % 3, i / 9) - 1.;
        vec3 d = s - id - .25 - .5 * vec3(hash(id), hash(id + 31.), hash(id + 57.));
        float r = .22 + .34 * hash(id + 11.), x = length(d) / r;
        g += d / r * smoothstep(1.15, .75, x) * smoothstep(.2, .7, x) * .55;
        shade += smoothstep(1., .7, x) * .16 - smoothstep(.12, .0, abs(x - 1.02)) * .1;
      }
    }
    normal = tilt(normal, -g * .8);
    diffuseColor.rgb = mix(vec3(.72, .70, .68), vec3(.26, .27, .33), maria) * (1. - shade) * (.85 + .3 * noise(p * 20.));`,
})

const path = new THREE.RingGeometry(ORBIT - 0.004, ORBIT + 0.004, 160, 1).rotateX(-Math.PI / 2)

export default function EarthMoon() {
  const earth = useRef<THREE.Group>(null!)
  const clouds = useRef<THREE.Mesh>(null!)
  const moon = useRef<THREE.Group>(null!)
  useMotion((t) => {
    time.value = t
    earth.current.rotation.y = -1.3 + t * 0.25
    clouds.current.rotation.y = t * 0.02
    // Turning the whole arm once per orbit keeps one face of the Moon towards Earth
    moon.current.rotation.y = -2.3 + t * 0.09
  })
  return (
    <group rotation={[0.42, 0, -0.1]}>
      <group rotation-z={-0.3}>
        <group ref={earth} rotation-y={-1.3}>
          <mesh material={ground}><sphereGeometry args={[EARTH, 96, 64]} /></mesh>
          <mesh ref={clouds} material={weather}><sphereGeometry args={[EARTH * 1.018, 80, 50]} /></mesh>
        </group>
      </group>
      <mesh material={air}><sphereGeometry args={[EARTH * 1.1, 64, 40]} /></mesh>
      <mesh geometry={path}><meshBasicMaterial color="#8fb4ff" transparent opacity={0.35} side={THREE.DoubleSide} depthWrite={false} /></mesh>
      <group ref={moon} rotation-y={-2.3}>
        <mesh material={regolith} position-x={ORBIT}><sphereGeometry args={[MOON, 48, 32]} /></mesh>
      </group>
    </group>
  )
}
