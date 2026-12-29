import { useRef } from 'react'
import * as THREE from 'three'
import { glow, useMotion } from './shared/space'

const time = { value: 0 }

/**
 * Every pixel traces a light ray backwards through curved space. In Schwarzschild geometry with the horizon at radius 1,
 * a ray with angular momentum h bends as if pulled by the acceleration -1.5 h^2 r / |r|^5. Units here: 1 = horizon radius.
 */
const SCALE = 0.118
const trace = glow(`
  mat3 toModel = transpose(mat3(vWorld)) / vScaleSq;
  vec3 eye = toModel * (cameraPosition - vWorld[3].xyz) / ${SCALE};
  vec3 dir = normalize(toModel * (vPoint - cameraPosition));
  // start where the ray enters the unit sphere
  float edge = 1. / ${SCALE};
  float b = dot(eye, dir), disc = b * b - dot(eye, eye) + edge * edge;
  if (disc < 0.) discard;
  vec3 p = eye + dir * max(-b - sqrt(disc), 0.);
  float h2 = dot(cross(p, dir), cross(p, dir));
  vec3 v = dir;
  float seen = 1., cover = 0., closest = 99.;
  for (int i = 0; i < 150; i++) {
    float r = length(p);
    closest = min(closest, r);
    if (r < 1.) { seen = 0.; break; }
    if (r > edge * 1.02 && dot(p, v) > 0.) break;
    float dt = clamp(r * .09, .03, .35);
    vec3 v2 = v - 1.5 * h2 * p / pow(r, 5.) * dt;
    vec3 next = p + v2 * dt;
    if (p.y * next.y < 0.) {
      vec3 hit = mix(p, next, p.y / (p.y - next.y));
      float d = length(hit.xz);
      // the disc starts at the innermost stable orbit, 3 horizon radii
      if (d > 3. && d < 8.1) {
        // gas orbits at the Kepler speed; its light is brightened and blued on the side coming at us
        vec3 along = vec3(hit.z, 0., -hit.x) / d;
        float beta = sqrt(.5 / (d - 1.));
        float shift = sqrt(1. - 1.5 / d) / (1. + beta * dot(along, normalize(v2)));
        float a = atan(hit.z, hit.x);
        // two copies of the pattern fade in and out, so the shear never winds up
        float streak = 0.;
        for (int k = 0; k < 2; k++) {
          float age = fract(uTime * .05 + float(k) * .5);
          float ang = a + (age * 20. * 2.2 + float(k) * 9.) / pow(d, 1.5);
          float s = fbm(vec3(cos(ang) * 1.6, d * 2.3, sin(ang) * 1.6) + float(k) * 7.);
          streak += s * (1. - abs(2. * age - 1.));
        }
        float heat = pow(3.2 / d, 1.1);
        float glowing = heat * smoothstep(3., 3.35, d) * smoothstep(8.1, 5.5, d) * (.25 + 1.6 * smoothstep(.25, .8, streak));
        float hot = clamp(heat * shift * shift, 0., 2.);
        vec3 c = mix(vec3(1.1, .13, .01), vec3(1.3, .55, .12), smoothstep(.25, .75, hot));
        c = mix(c, vec3(1.2, 1.15, 1.25), smoothstep(.8, 1.7, hot));
        light += c * glowing * pow(shift, 3.) * 1.5;
        cover = max(cover, min(glowing * 1.5, 1.));
      }
    }
    v = v2; p = next;
  }
  // the photon ring: light that skims 1.5 horizon radii
  light += seen * vec3(1.2, .75, .4) * smoothstep(.3, .0, abs(closest - 1.6)) * .3;
  alpha = max(cover, 1. - seen);`,
{ uTime: time }, {
  head: 'uniform float uTime; varying mat4 vWorld; varying vec3 vPoint; varying float vScaleSq;',
  vertex: 'vWorld = modelMatrix; vPoint = (modelMatrix * vec4(position, 1.)).xyz; vScaleSq = dot(modelMatrix[0].xyz, modelMatrix[0].xyz);',
  side: THREE.BackSide,
  // light adds to what is behind, the hole and the thick parts of the disc hide it
  blending: THREE.NormalBlending, premultipliedAlpha: true,
})

export default function BlackHole() {
  const tilt = useRef<THREE.Group>(null!)
  useMotion((t) => {
    time.value = t
    tilt.current.rotation.x = 0.17 + Math.sin(t * 0.25) * 0.05
  })
  return (
    <group ref={tilt} rotation={[0.17, 0, -0.2]}>
      <mesh material={trace}><sphereGeometry args={[0.99, 40, 28]} /></mesh>
    </group>
  )
}
