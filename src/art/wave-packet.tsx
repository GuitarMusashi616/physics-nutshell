import { useRef } from 'react'
import { CylinderGeometry, DoubleSide, Group, PlaneGeometry, ShaderMaterial, TorusGeometry } from 'three'
import { INK, Turn, cone, gloss, merge, paint, rod, useAnim, v3 } from './shared/matter'

// A free Gaussian wave packet: the exact solution with hbar = m = 1, starting width S0 and momentum K0.
// Crests move at half the speed of the envelope, and the packet spreads as it travels.
const S0 = 0.15, K0 = 38, SPAN = 0.86, HEIGHT = 0.6

/** psi(x, t) as (real, imaginary). The complex width factor w = 1 + i t / (2 S0^2) holds all the spreading. */
const PSI = /* glsl */ `
  uniform float time;
  vec2 mul(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }
  vec2 inv(vec2 a) { return vec2(a.x, -a.y) / dot(a, a); }
  vec2 psi(float x) {
    const float s0 = ${S0}; const float k = ${K0.toFixed(1)};
    float d = x - k * time;
    vec2 w = vec2(1.0, time / (2.0 * s0 * s0));
    // amplitude 1 / sqrt(w), then exp(-d^2 / (4 s0^2 w)) and the carrier exp(i (k x - k^2 t / 2))
    float size = pow(dot(w, w), -0.25); float turn = -0.5 * atan(w.y, w.x);
    vec2 e = -d * d / (4.0 * s0 * s0) * inv(w);
    float phase = turn + e.y + k * x - 0.5 * k * k * time;
    return size * exp(e.x) * vec2(cos(phase), sin(phase));
  }`
const time = { value: 0 }
const FINISH = /* glsl */ `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`

/** Tube whose centre line is bent in the vertex shader: along x, with Re psi as height. */
const thread = new CylinderGeometry(1, 1, 2 * SPAN, 10, 420, true).rotateZ(Math.PI / 2)
const waveMaterial = new ShaderMaterial({
  uniforms: { time },
  vertexShader: /* glsl */ `${PSI}
    varying float re; varying float size; varying vec3 vN; varying vec3 vV;
    vec3 line(float x) { return vec3(x, psi(x).x * ${HEIGHT}, 0.0); }
    void main() {
      vec2 f = psi(position.x); re = f.x; size = length(f);
      vec3 c = line(position.x), t = normalize(line(position.x + 0.002) - line(position.x - 0.002));
      vec3 side = vec3(0.0, 0.0, 1.0), up = cross(side, t);
      vec3 n = up * position.y + side * position.z;
      vec4 mv = modelViewMatrix * vec4(c + n * (0.009 + 0.014 * size), 1.0);
      vN = normalize(normalMatrix * n); vV = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: /* glsl */ `
    varying float re; varying float size; varying vec3 vN; varying vec3 vV;
    void main() {
      vec3 c = mix(vec3(0.0, 0.32, 1.0), vec3(1.0, 0.06, 0.24), smoothstep(-0.5, 0.5, re));
      c = mix(vec3(0.16, 0.2, 0.7), c, smoothstep(0.0, 0.25, size));
      float facing = abs(dot(normalize(vN), normalize(vV)));
      gl_FragColor = vec4(c * (0.35 + 0.75 * facing) + 0.14 * pow(facing, 18.0), 1.0);${FINISH}
    }`,
})

/** The curtain between the axis and the curve. */
const curtain = new PlaneGeometry(2 * SPAN, 1, 420, 1).translate(0, 0.5, 0)
const curtainMaterial = new ShaderMaterial({
  uniforms: { time }, transparent: true, depthWrite: false, side: DoubleSide,
  vertexShader: `${PSI} varying float re; varying float h;
    void main() { re = psi(position.x).x; h = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, h * re * ${HEIGHT}, 0.0, 1.0); }`,
  fragmentShader: /* glsl */ `varying float re; varying float h;
    void main() {
      vec3 c = mix(vec3(0.0, 0.32, 1.0), vec3(1.0, 0.06, 0.24), smoothstep(-0.05, 0.05, re));
      gl_FragColor = vec4(c, (0.12 + 0.4 * h) * smoothstep(0.0, 0.12, abs(re)));${FINISH}
    }`,
})

/** |psi| spun about the axis: a glass bell that holds the wave. */
const bell = new CylinderGeometry(1, 1, 2 * SPAN, 56, 90, true).rotateZ(Math.PI / 2)
const bellMaterial = new ShaderMaterial({
  uniforms: { time }, transparent: true, depthWrite: false, side: DoubleSide, forceSinglePass: true,
  vertexShader: `${PSI} varying float size; varying vec3 vN; varying vec3 vV; varying float angle;
    void main() {
      float e = 0.004; size = length(psi(position.x));
      float slope = (length(psi(position.x + e)) - length(psi(position.x - e))) * ${HEIGHT} / (2.0 * e);
      float r = size * ${HEIGHT} + 0.022; angle = atan(position.z, position.y);
      vec4 mv = modelViewMatrix * vec4(position.x, position.yz * r, 1.0);
      vN = normalize(normalMatrix * vec3(-slope, position.yz)); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: /* glsl */ `varying float size; varying vec3 vN; varying vec3 vV; varying float angle;
    void main() {
      float rim = pow(max(1.0 - abs(dot(normalize(vN), normalize(vV))), 0.0), 2.2);
      float rib = smoothstep(0.94, 1.0, abs(cos(angle * 4.0)));
      vec3 c = mix(vec3(0.3, 0.12, 1.0), vec3(1.0, 0.5, 0.06), rim);
      gl_FragColor = vec4(c, (0.04 + 0.8 * rim + 0.1 * rib) * smoothstep(0.02, 0.2, size));${FINISH}
    }`,
})

const stage = merge([
  paint(rod(v3(-0.9, 0, 0), v3(0.88, 0, 0), 0.008), INK.steel),
  paint(cone(v3(0.91, 0, 0), v3(1, 0, 0), 0.026, 0.08, 14), INK.gold),
])
const hoop = paint(new TorusGeometry(1, 0.018, 8, 56).rotateY(Math.PI / 2), INK.gold)
const paintwork = gloss()
const TRAVEL = 0.42

export default function WavePacket() {
  const hoops = useRef<Group>(null!)
  useAnim((t) => {
    // Runs from t < 0 (arriving) to t > 0 (leaving), narrowest at the centre.
    const u = (t * 0.11) % 1
    time.value = ((u - 0.5) * 2 * TRAVEL) / K0
    hoops.current.position.x = K0 * time.value
    hoops.current.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12))
  }, 3)
  return (
    <Turn sway={0.35} yaw={-0.3} speed={0.2} tilt={0.18}>
      <mesh geometry={stage} material={paintwork} />
      <mesh geometry={thread} material={waveMaterial} frustumCulled={false} />
      <mesh geometry={curtain} material={curtainMaterial} frustumCulled={false} />
      <mesh geometry={bell} material={bellMaterial} frustumCulled={false} />
      <group ref={hoops}><mesh geometry={hoop} material={paintwork} scale={HEIGHT + 0.03} /></group>
    </Turn>
  )
}
