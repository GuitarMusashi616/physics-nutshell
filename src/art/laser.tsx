import { CylinderGeometry, DoubleSide, LatheGeometry, MeshStandardMaterial, PlaneGeometry, ShaderMaterial, TorusGeometry, Vector2 } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { Dots, INK, TAU, Turn, flow, glass, gloss, glow, lights, merge, paint, rod, sweep, useAnim, v3 } from './shared/matter'

// A cut-away ruby laser shining through two slits onto a screen.
const ROD_FROM = -0.84, ROD_TO = -0.36, SLIT_X = 0.06, SCREEN_X = 0.7, SCREEN_H = 0.98

const shell = (profile: number[][], from = Math.PI * 0.62, length = Math.PI * 1.26) =>
  new LatheGeometry(profile.map(([x, y]) => new Vector2(x, y)), 40, from, length).rotateZ(-Math.PI / 2)
const ringX = (r: number, x: number, thick: number) => new TorusGeometry(r, thick, 10, 44).rotateY(Math.PI / 2).translate(x, 0, 0)

const SLIT_GAP = 0.13, SLIT_WIDTH = 0.034
const bar = (y: number, h: number) => new RoundedBoxGeometry(0.03, h, 0.44, 1, 0.006).translate(SLIT_X, y, 0)
const inner = SLIT_GAP / 2 - SLIT_WIDTH / 2, outer = SLIT_GAP / 2 + SLIT_WIDTH / 2, plate = 0.26
const casing = merge([
  // Open towards the viewer so the ruby rod and flash lamp show.
  paint(shell([[0.19, -0.88], [0.21, -0.88], [0.21, -0.32], [0.19, -0.32], [0.19, -0.88]]), INK.navy),
  paint(ringX(0.2, -0.88, 0.026), INK.gold),
  paint(ringX(0.2, -0.32, 0.026), INK.gold),
  ...[-0.74, -0.6, -0.46].map((x) => paint(shell([[0.21, x - 0.02], [0.235, x - 0.02], [0.235, x + 0.02], [0.21, x + 0.02]]), INK.violet)),
  paint(new CylinderGeometry(0.185, 0.185, 0.02, 40).rotateZ(Math.PI / 2).translate(-0.89, 0, 0), INK.steel),
  paint(new LatheGeometry([[0.06, 0], [0.19, 0], [0.12, 0.08], [0.06, 0.09]].map(([x, y]) => new Vector2(x, y)), 40).rotateZ(-Math.PI / 2).translate(-0.33, 0, 0), INK.coral),
  ...[-0.76, -0.44].flatMap((x) => [
    paint(new RoundedBoxGeometry(0.07, 0.2, 0.26, 2, 0.02).translate(x, -0.29, 0), INK.steel),
    paint(new RoundedBoxGeometry(0.11, 0.05, 0.34, 2, 0.02).translate(x, -0.39, 0), INK.violet),
  ]),
  paint(bar(0, inner * 2), '#ffcf7a'),
  ...[-1, 1].map((s) => paint(bar((s * (outer + plate)) / 2, plate - outer), '#ffcf7a')),
  ...[-1, 1].map((s) => paint(new RoundedBoxGeometry(0.045, plate * 2 + 0.05, 0.04, 2, 0.012).translate(SLIT_X, 0, s * 0.22), INK.gold)),
  ...[-1, 1].map((s) => paint(new RoundedBoxGeometry(0.045, 0.035, 0.46, 2, 0.012).translate(SLIT_X, s * plate, 0), INK.gold)),
  paint(rod(v3(SLIT_X, -plate, 0), v3(SLIT_X, -0.4, 0), 0.024), INK.steel),
  ...[-1, 1].map((s) => paint(new RoundedBoxGeometry(0.035, SCREEN_H + 0.05, 0.03, 2, 0.01).translate(SCREEN_X, 0.03, s * 0.23), INK.violet)),
  ...[-1, 1].map((s) => paint(new RoundedBoxGeometry(0.035, 0.03, 0.48, 2, 0.01).translate(SCREEN_X, 0.03 + (s * (SCREEN_H + 0.04)) / 2, 0), INK.violet)),
  paint(new RoundedBoxGeometry(1.62, 0.05, 0.2, 2, 0.02).translate(-0.08, -0.44, 0), INK.night),
  ...[-1, 1].map((s) => paint(rod(v3(-0.86, -0.415, s * 0.075), v3(0.7, -0.415, s * 0.075), 0.012), INK.gold)),
])

const ruby = new CylinderGeometry(0.06, 0.06, ROD_TO - ROD_FROM, 28).rotateZ(Math.PI / 2).translate((ROD_FROM + ROD_TO) / 2, 0, 0)
const rubyGlow = new MeshStandardMaterial({ color: '#ff2a5c', emissive: '#ff1748', emissiveIntensity: 1.1, roughness: 0.15 })
const TURNS = 6
const lamp = sweep(Array.from({ length: TURNS * 18 + 1 }, (_, i) => {
  const a = (i / 18) * TAU
  return v3(ROD_FROM + 0.03 + ((ROD_TO - ROD_FROM - 0.06) * i) / (TURNS * 18), 0.115 * Math.cos(a), 0.115 * Math.sin(a))
}), 0.0145, '#ffe9b8', 8)
const lampGlow = new MeshStandardMaterial({ color: '#fff1cf', emissive: '#ffcf7a', emissiveIntensity: 0.9 })

const beam = sweep(Array.from({ length: 12 }, (_, i) => v3(ROD_TO + ((SLIT_X - ROD_TO) * i) / 11, 0, 0)), 0.026, '#ff3050', 12)
const beamHalo = sweep(Array.from({ length: 12 }, (_, i) => v3(-0.24 + ((SLIT_X + 0.24) * i) / 11, 0, 0)), 0.085, '#7a1026', 16)
const beamLight = flow({ base: 1.1, gain: 1.2, freq: 5, comet: false, sharp: 6 })

/** Two-slit light: waves from each slit added with their phases, dimmed by the width of a single slit. */
const WAVES = /* glsl */ `
  const float K = 145.0;
  vec2 fromSlit(float x, float y, float s) {
    float r = length(vec2(x, y - s)); float w = 0.5 * K * ${SLIT_WIDTH} * (y - s) / r;
    float a = (abs(w) < 0.001 ? 1.0 : sin(w) / w) / sqrt(r + 0.05);
    return a * vec2(cos(K * r - time), sin(K * r - time));
  }
  vec2 light(float x, float y) { return fromSlit(x, y, ${SLIT_GAP / 2}) + fromSlit(x, y, -${SLIT_GAP / 2}); }`
const time = { value: 0 }
const waveMaterial = (body: string) => new ShaderMaterial({
  transparent: true, depthWrite: false, side: DoubleSide, uniforms: { time },
  vertexShader: 'varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform float time; varying vec3 p; ${WAVES}
    void main() { ${body}
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
})
const FAN = SCREEN_X - SLIT_X - 0.02
const fan = new PlaneGeometry(FAN, SCREEN_H).translate(FAN / 2, 0, 0)
const fanMaterial = waveMaterial(`
  vec2 e = light(p.x, p.y);
  float crest = 0.5 + 0.5 * e.x / (length(e) + 0.02);
  float power = dot(e, e) * 0.16 * smoothstep(${SCREEN_H / 2}, ${SCREEN_H / 2 - 0.1}, abs(p.y)) * smoothstep(0.0, 0.03, p.x);
  gl_FragColor = vec4(mix(vec3(1.0, 0.06, 0.2), vec3(1.0, 0.45, 0.5), crest), min(1.0, power * (0.35 + 1.1 * crest)));`)
const screen = new PlaneGeometry(SCREEN_H, 0.44).rotateZ(Math.PI / 2).rotateY(-Math.PI / 2)
const screenMaterial = waveMaterial(`
  vec2 e = light(${FAN}, p.y);
  float power = dot(e, e) * 0.34;
  gl_FragColor = vec4(vec3(0.05, 0.04, 0.16) + power * vec3(1.9, 0.06, 0.2) * smoothstep(0.22, 0.1, abs(p.z)), 0.94);`)

const mirror = new CylinderGeometry(0.075, 0.075, 0.014, 32).rotateZ(Math.PI / 2)
const crystal = glass('#ffd0de', { body: 0.15, edge: 0.8 })
const paintwork = gloss()
const flares = lights([[-0.6, 0, 0, 0.3, '#ff3a50'], [-0.24, 0, 0, 0.1, '#ff6a80'], [SLIT_X, 0, 0, 0.09, '#ff5068']])
const flare = glow(0.25, 0.8)

export default function Laser() {
  useAnim((t) => {
    time.value = (t * 5) % TAU
    beamLight.uniforms.phase.value = t * 1.6
    lampGlow.emissiveIntensity = 0.9 + 0.35 * Math.sin(t * 3)
  }, 1)
  return (
    <Turn sway={0.22} yaw={0.52} speed={0.22} tilt={0.2}>
      <group position={[0.06, 0.06, 0]} scale={0.95}>
        <mesh geometry={casing} material={paintwork} />
        <mesh geometry={ruby} material={rubyGlow} />
        <mesh geometry={lamp} material={lampGlow} />
        <mesh geometry={mirror} material={crystal} position-x={ROD_TO + 0.02} />
        <mesh geometry={beam} material={beamLight} />
        <mesh geometry={beamHalo} material={beamLight} />
        <mesh geometry={screen} material={screenMaterial} position={[SCREEN_X, 0.03, 0]} />
        <mesh geometry={fan} material={fanMaterial} position={[SLIT_X + 0.02, 0, 0]} />
        <Dots geometry={flares} material={flare} />
      </group>
    </Turn>
  )
}
