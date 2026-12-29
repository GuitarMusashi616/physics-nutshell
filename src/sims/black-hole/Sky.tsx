import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { shadowAngle, sightline } from './model'

const TABLE = 512
export const FIELD_OF_VIEW = 0.95
/** Widest line of sight in the table: the corner of a very wide screen */
const WIDEST = 1.45

/** Bend against line of sight. Entries bunch up near the black disc, where the bend grows without limit. */
function bendTable(r0: number) {
  const edge = shadowAngle(r0)
  const data = new Float32Array(TABLE)
  for (let i = 0; i < TABLE; i++) {
    const s = (i + 0.5) / TABLE
    data[i] = sightline(edge + (WIDEST - edge) * s ** 3, r0) || 12
  }
  const texture = new THREE.DataTexture(data, TABLE, 1, THREE.RedFormat, THREE.FloatType)
  texture.needsUpdate = true
  return { edge, texture }
}

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`
const fragment = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D bends;
  uniform float edge, aspect, spread;
  uniform vec2 pan;
  uniform bool grid;

  float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return v; }

  vec3 stars(vec3 d, float cells, float chance) {
    vec3 p = d * cells, cell = floor(p);
    float pick = hash(cell + 3.7);
    if (pick > chance) return vec3(0.0);
    vec3 at = cell + 0.25 + 0.5 * vec3(hash(cell + 11.0), hash(cell + 23.0), hash(cell + 37.0));
    float near = length(cross(at - p, d));
    float bright = 0.3 + 1.6 * pow(hash(cell + 51.0), 6.0);
    vec3 tint = mix(vec3(1.0, 0.76, 0.55), vec3(0.65, 0.8, 1.0), hash(cell + 71.0));
    return tint * bright * smoothstep(0.13, 0.0, near);
  }

  // A spiral galaxy seen nearly face on, centred on -z
  vec3 galaxy(vec3 d) {
    if (d.z > -0.5) return vec3(0.0);
    vec2 p = d.xy / -d.z / 0.13;
    p = mat2(0.9, 0.42, -0.42, 0.9) * p;
    p.y *= 1.5;
    float r = length(p), a = atan(p.y, p.x);
    float arms = 0.5 + 0.5 * cos(2.0 * a - 5.0 * log(r + 0.08));
    float dust = fbm(vec3(p * 4.0, 2.0));
    vec3 disc = mix(vec3(0.35, 0.5, 1.0), vec3(1.0, 0.5, 0.75), dust) * pow(arms, 1.6) * exp(-r * 2.0) * (0.6 + 1.3 * dust);
    return 1.7 * disc + vec3(1.0, 0.82, 0.55) * 1.5 * exp(-r * r * 26.0);
  }

  vec3 sky(vec3 d) {
    if (grid) {
      float lon = degrees(atan(d.x, -d.z)), lat = degrees(asin(clamp(d.y, -1.0, 1.0)));
      vec2 q = vec2(lon, lat) / 10.0;
      vec2 width = max(fwidth(q), 0.03);
      vec2 lines = smoothstep(width * 1.4, vec2(0.0), abs(fract(q + 0.5) - 0.5));
      vec3 tint = 0.5 + 0.5 * cos(vec3(0.0, 2.1, 4.2) + radians(lon) * 2.0);
      float check = mod(floor(q.x) + floor(q.y), 2.0);
      vec3 c = tint * (0.1 + 0.1 * check) + max(lines.x, lines.y) * (0.35 + 0.5 * tint);
      return c + vec3(1.0, 0.85, 0.4) * smoothstep(3.0, 2.4, length(vec2(lon, lat)));
    }
    float band = exp(-pow(dot(d, normalize(vec3(0.45, 1.0, 0.25))) * 4.0, 2.0));
    float cloud = fbm(d * 5.0);
    vec3 c = vec3(0.012, 0.014, 0.035);
    c += band * mix(vec3(0.1, 0.09, 0.22), vec3(0.42, 0.28, 0.24), cloud) * pow(cloud, 1.8) * 1.5;
    c += stars(d, 34.0, 0.10) + stars(d + 0.3, 70.0, 0.05 + 0.05 * band);
    return c + galaxy(d);
  }

  void main() {
    vec2 p = (vUv * 2.0 - 1.0) * vec2(aspect, 1.0) * spread;
    float sight = atan(length(p));
    if (sight < edge) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
    float s = pow((sight - edge) / (${WIDEST.toFixed(2)} - edge), 1.0 / 3.0) * ${TABLE.toFixed(1)} - 0.5;
    float a = texelFetch(bends, ivec2(clamp(int(floor(s)), 0, ${TABLE - 1}), 0), 0).r;
    float b = texelFetch(bends, ivec2(clamp(int(floor(s)) + 1, 0, ${TABLE - 1}), 0), 0).r;
    // The light came from a direction turned towards the hole by the bend
    float t = sight - mix(a, b, fract(s));
    vec2 around = normalize(p);
    vec3 d = vec3(sin(t) * around, -cos(t));
    float cy = cos(pan.y), sy = sin(pan.y), cx = cos(pan.x), sx = sin(pan.x);
    d = vec3(d.x, cy * d.y + sy * d.z, -sy * d.y + cy * d.z);
    d = vec3(cx * d.x + sx * d.z, d.y, -sx * d.x + cx * d.z);
    vec3 c = sky(d) * smoothstep(edge, edge + 0.002, sight);
    gl_FragColor = vec4(pow(c / (1.0 + 0.25 * c), vec3(0.85)), 1.0);
  }
`

/** The view through a window at distance r0, ray-traced per pixel. `pan` is the galaxy's offset from the hole in radians. */
export function Sky({ r0, pan, grid }: { r0: number; pan: { x: number; y: number }; grid: boolean }) {
  const { size } = useThree()
  const material = useRef<THREE.ShaderMaterial>(null)
  const table = useMemo(() => bendTable(r0), [r0])
  const uniforms = useMemo(() => ({
    bends: { value: null as THREE.Texture | null }, edge: { value: 0 }, aspect: { value: 1 }, spread: { value: Math.tan(FIELD_OF_VIEW / 2) },
    pan: { value: new THREE.Vector2() }, grid: { value: false },
  }), [])
  useFrame(() => {
    const u = material.current?.uniforms
    if (!u) return
    u.bends.value = table.texture
    u.edge.value = table.edge
    u.aspect.value = size.width / size.height
    u.pan.value.set(pan.x, pan.y)
    u.grid.value = grid
  })
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment} depthTest={false} />
    </mesh>
  )
}
