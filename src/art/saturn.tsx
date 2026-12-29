import { useRef } from 'react'
import * as THREE from 'three'
import { haze, lit, useMotion } from './shared/space'

const R = 0.415
const FLAT = 0.9

const time = { value: 0 }
const clouds = lit({ roughness: 0.75 }, {
  uniforms: { uTime: time },
  head: 'uniform float uTime;',
  fragment: `
    vec3 p = normalize(vP);
    float lat = p.y;
    float a = atan(p.z, p.x);
    // neighbouring bands drift at different speeds
    float jet = sin(lat * 21.) * .5;
    vec3 q = vec3(cos(a + uTime * .05 * jet) * 2.4, lat * 13., sin(a + uTime * .05 * jet) * 2.4);
    float y = lat + (fbm(q) - .5) * .05;
    float band = .5 + .28 * sin(y * 19.) + .2 * sin(y * 43. + 1.) + .14 * sin(y * 87.);
    vec3 c = mix(vec3(.50, .24, .08), vec3(.93, .70, .36), smoothstep(.1, .75, band));
    c = mix(c, vec3(.98, .86, .60), smoothstep(.75, 1.05, band));
    c = mix(c, vec3(.80, .42, .16), smoothstep(.05, .0, abs(y - .12)) * .6);
    c = mix(c, vec3(.36, .42, .50), smoothstep(.72, .97, abs(lat)) * .75);
    // the hexagon around the north pole
    float hex = length(p.xz) * cos(mod(a, 1.0472) - .5236) / .866;
    c *= 1. - .35 * smoothstep(.03, .0, abs(hex - .25)) * step(0., lat);
    // shadow the rings cast on the globe
    vec3 sun = normalize(transpose(normalMatrix) * directionalLights[0].direction);
    float k = -vP.y / sun.y;
    float hit = length((vP + sun * k).xz) / ${R};
    float shade = k > 0. ? smoothstep(1.25, 1.55, hit) * smoothstep(2.3, 2.24, hit) * (1. - smoothstep(.04, .02, abs(hit - 1.99)) * .8) : 0.;
    diffuseColor.rgb = c * (1. - .72 * shade);`,
})

// Radii in units of the planet's, as measured: C ring 1.24, B 1.53, Cassini division 1.95 to 2.03, A to 2.27, Encke gap 2.21
const ringShape = new THREE.RingGeometry(R * 1.2, R * 2.29, 160, 1).rotateX(-Math.PI / 2)
const ice = lit({ roughness: 0.9, side: THREE.DoubleSide, transparent: true, depthWrite: false }, {
  vertex: 'vCentre = (modelViewMatrix * vec4(0., 0., 0., 1.)).xyz; vScale = length(modelViewMatrix[0].xyz);',
  head: 'varying vec3 vCentre; varying float vScale;',
  fragment: `
    float r = length(vP.xz) / ${R};
    float grain = noise(vec3(r * 60., 0., 0.)) * .5 + noise(vec3(r * 170., 3., 0.)) * .5;
    float edge = .006;
    #define RING(a, b) (smoothstep(a, a + edge, r) * smoothstep(b, b - edge, r))
    float c = RING(1.24, 1.53) * (.16 + .3 * grain);
    float b = RING(1.53, 1.95) * (.72 + .5 * grain);
    float cassini = RING(1.95, 2.03) * .05;
    float a = RING(2.03, 2.27) * (.55 + .3 * grain) * (1. - .85 * smoothstep(.014, .008, abs(r - 2.21)));
    diffuseColor.a = min(c + b + cassini + a, 1.);
    diffuseColor.rgb = mix(vec3(.42, .20, .09), vec3(.92, .66, .36), grain * .8 + .3 * b);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55, .47, .46), step(2., r) * .6);
    // shadow the globe casts on the rings
    vec3 d = -vViewPosition - vCentre;
    float along = dot(d, directionalLights[0].direction);
    float miss = length(d - along * directionalLights[0].direction) / (vScale * ${R});
    if (along < 0.) diffuseColor.rgb *= mix(.06, 1., smoothstep(.94, 1., miss));
    // sunlight scatters through the ice, so rings glow even at grazing light
    totalEmissiveRadiance += diffuseColor.rgb * .12;`,
})
const air = haze('#ffb860', 1.05, 0.7, 2.5)


export default function Saturn() {
  const globe = useRef<THREE.Group>(null!)
  const moon = useRef<THREE.Group>(null!)
  useMotion((t) => {
    time.value = t
    globe.current.rotation.y = t * 0.12
    moon.current.rotation.y = 0.6 + t * 0.34
  })
  return (
    <group rotation={[0.52, 0, -0.4]}>
      <group ref={globe} scale={[1, FLAT, 1]}>
        <mesh material={clouds}><sphereGeometry args={[R, 96, 64]} /></mesh>
      </group>
      <mesh material={air} scale={[1.05, FLAT * 1.05, 1.05]}><sphereGeometry args={[R, 64, 40]} /></mesh>
      <mesh geometry={ringShape} material={ice} />
      <group ref={moon} rotation-y={0.6}>
        <mesh position-x={R * 2.35}><sphereGeometry args={[0.018, 16, 12]} /><meshStandardMaterial color="#e9e2d6" /></mesh>
      </group>
    </group>
  )
}
