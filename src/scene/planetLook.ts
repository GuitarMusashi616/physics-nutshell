import * as THREE from 'three'
import { color, NOISE, OUTPUT } from './glsl'
import { time } from './clock'
import { random } from './seeded'

const KINDS = ['rocky', 'gas', 'ocean', 'ice', 'lava', 'crystal', 'storm'] as const
type PlanetKind = (typeof KINDS)[number]

const KIND_CODES = Object.fromEntries(KINDS.map((k, i) => [k.toUpperCase(), i]))

/** [low ground, middle, high ground, accent] before the galaxy's own light tints them */
const PALETTES: Record<PlanetKind, [string, string, string, string]> = {
  rocky: ['#4b332b', '#a8745a', '#ecc9a0', '#6f8f87'],
  gas: ['#9c4a2f', '#e39a5c', '#ffe9c4', '#d6452f'],
  ocean: ['#0a2f86', '#1c9ad6', '#46b566', '#f3e3a8'],
  ice: ['#3f86c9', '#a5dcff', '#ffffff', '#2456a8'],
  lava: ['#170a0c', '#4a2220', '#ff5a1a', '#ffd46a'],
  crystal: ['#4a35b8', '#8f7bff', '#e9e0ff', '#5ff2ff'],
  storm: ['#3b2a63', '#8a63c9', '#f1c9e4', '#ffb27a'],
}

export interface PlanetLook {
  kind: PlanetKind
  colors: THREE.Color[]
  seed: number
  size: number
  spin: number
  /** Tilt of its rings, if it has any */
  rings: [number, number] | null
}

/** What each planet of a galaxy looks like. Neighbours never share a kind. */
export function planetLooks(ids: string[], colors: [string, string]): PlanetLook[] {
  const [core, arm] = colors.map(color)
  const deck = random(`${ids[0]} deck`)
  const kinds = [...KINDS].map((k) => [deck(), k] as const).sort((a, b) => a[0] - b[0]).map(([, k]) => k)
  return ids.map((id, i) => {
    const next = random(id)
    const kind = kinds[i % kinds.length]
    const turn = (next() - 0.5) * 0.12
    const tinted = PALETTES[kind].map((hex, j) => {
      const c = color(hex).offsetHSL(turn, 0.04, 0)
      // Lava stays hot at its cracks, whatever the galaxy
      const share = kind === 'lava' && j > 1 ? 0.12 : 0.42
      const tint = (j === 2 ? core : arm).clone()
      const light = (x: THREE.Color) => x.r * 0.3 + x.g * 0.59 + x.b * 0.11
      return c.lerp(tint.multiplyScalar(Math.min(1.6, (light(c) + 0.03) / (light(tint) + 0.03))), share)
    })
    const ringed = (kind === 'gas' || kind === 'storm' || kind === 'ice') && next() < 0.6
    return {
      kind, colors: tinted, seed: next() * 60, size: ringed ? 0.95 : 1 + next() * 0.24, spin: 0.05 + next() * 0.07,
      rings: ringed ? [1.15 + next() * 0.3, (next() - 0.5) * 0.9] : null,
    }
  })
}

const VERTEX = /* glsl */ `
varying vec3 vAt, vNormalV, vView;
void main() {
  vAt = position;
  vNormalV = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`

/** The sun shines from over your left shoulder, so every planet is well lit from every side. */
export const SUN = new THREE.Vector3(-0.55, 0.62, 0.62).normalize()
const SUN_GLSL = `normalize(vec3(${SUN.toArray().map((n) => n.toFixed(4)).join(', ')}))`

const FRAGMENT = /* glsl */ `
uniform float uTime, uSeed, uSpin, uKnown, uRust, uHot;
uniform mat3 normalMatrix;
uniform vec3 uColors[4], uAir;
varying vec3 vAt, vNormalV, vView;
${NOISE}
/* x: distance to the nearest cell centre, y: gap to the second nearest, z: a random number for the cell */
vec3 cells(vec3 p) {
  vec3 i = floor(p), f = p - i; float a = 9.0, b = 9.0, id = 0.0;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
    vec3 o = vec3(x, y, z), h = hash3(i + o);
    float d = length(o + h - f);
    if (d < a) { b = a; a = d; id = h.x; } else if (d < b) b = d;
  }
  return vec3(a, b - a, id);
}
float craters(vec3 p) {
  vec3 c = cells(p);
  float r = 0.2 + 0.22 * c.z, d = c.x / r;
  return (smoothstep(0.7, 1.0, d) - 1.0) * 0.8 + exp(-pow(abs(d - 1.05) * 5.0, 2.0)) * 0.55;
}
vec3 ramp(float t) {
  return t < 0.5 ? mix(uColors[0], uColors[1], smoothstep(0.0, 0.5, t)) : mix(uColors[1], uColors[2], smoothstep(0.5, 1.0, t));
}
#if KIND == ROCKY || KIND == OCEAN || KIND == ICE || KIND == LAVA
#define GROUND
/* Height of the ground. What it was made from comes back in part, for the colours. */
float relief(vec3 s, out vec3 part) {
  part = vec3(0.0);
  #if KIND == ROCKY
    part.x = craters(s * 2.4) + craters(s * 5.1 + 4.0) * 0.5;
    part.y = fbm(s * 2.1 + fbm(s * 1.3) * 1.2);
    return part.y + part.x * 0.22;
  #elif KIND == OCEAN
    return max(fbm(s * 1.7 + fbm(s * 2.6) * 0.7), 0.015);
  #elif KIND == ICE
    part.x = pow(1.0 - min(1.0, abs(noise(s * 2.3 + fbm(s * 3.0) * 0.9)) * 5.0), 5.0)
      + 0.6 * pow(1.0 - min(1.0, abs(noise(s * 5.1 + 5.0)) * 5.0), 6.0);
    part.y = fbm(s * 2.2);
    return part.y - part.x * 0.12;
  #else
    vec3 c = cells(s * 2.2 + fbm(s * 3.0) * 0.6);
    part = vec3(smoothstep(0.16, 0.0, c.y), fbm(s * 4.0), c.z);
    return part.y - part.x * 0.3;
  #endif
}
#endif
void main() {
  float turn = uTime * uSpin + uSeed;
  vec3 p = normalize(vAt);
  p.xz = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * p.xz;
  vec3 s = p + uSeed;
  vec3 view = normalize(vView), n = normalize(vNormalV);
  vec3 col = uColors[1], heat = vec3(0.0);
  float shine = 0.0, bump = 0.0;
  #ifdef GROUND
    vec3 part;
    float height = relief(s, part);
  #endif

  #if KIND == ROCKY
    col = ramp(clamp(part.y * 1.1 + 0.52 + part.x * 0.13, 0.0, 1.0));
    col = mix(col, uColors[3], smoothstep(0.08, 0.3, fbm(s * 1.4 + 8.0)) * 0.55);
    bump = 0.3;
  #elif KIND == GAS
    float wave = fbm(vec3(s.x * 1.6, p.y * 5.0 + uSeed, s.z * 1.6)) * 0.16 + fbm(s * 6.0) * 0.035;
    float y = p.y + wave;
    float band = 0.5 + 0.32 * sin(y * 11.0 + uSeed) + 0.22 * sin(y * 23.0 + uSeed * 2.0) + noise(vec3(y * 16.0, 1.0, uSeed)) * 0.35;
    vec2 q = vec2(atan(p.z, p.x), p.y + 0.32) * vec2(1.0, 2.1);
    float spot = length(q), eye = smoothstep(0.52, 0.3, spot);
    band = mix(band, 0.5 + 0.5 * sin(spot * 26.0 + fbm(s * 4.0) * 4.0), eye * 0.6);
    col = mix(ramp(clamp(band, 0.0, 1.0)), uColors[3], eye * 0.75);
  #elif KIND == OCEAN
    float land = smoothstep(0.015, 0.035, height);
    vec3 sea = mix(uColors[0], uColors[1], smoothstep(-0.1, 0.3, fbm(s * 1.7 + 3.0)));
    vec3 ground = mix(uColors[3], uColors[2], smoothstep(0.03, 0.09, height));
    ground = mix(ground, uColors[2] * 0.45, smoothstep(0.12, 0.32, height));
    col = mix(sea, ground, land);
    col = mix(col, vec3(0.95), smoothstep(0.78, 0.86, abs(p.y) + height * 0.35));
    vec3 drift = s * 2.4 + vec3(uTime * 0.02, 0.0, 0.0);
    float cloud = smoothstep(0.06, 0.34, fbm(drift + fbm(drift * 1.7) * 1.3));
    col = mix(col, vec3(1.0), cloud * 0.82);
    shine = (1.0 - land) * (1.0 - cloud); bump = 0.22 * land;
  #elif KIND == ICE
    col = mix(ramp(clamp(part.y + 0.78, 0.0, 1.0)), uColors[3], clamp(part.x, 0.0, 1.0) * 0.8);
    bump = 0.2; shine = 0.5;
  #elif KIND == LAVA
    float pulse = 0.75 + 0.25 * sin(uTime * 0.8 + part.z * 6.3);
    float seam = part.x, pool = smoothstep(0.1, 0.34, fbm(s * 1.5 + 3.0));
    col = mix(uColors[0], uColors[1], clamp(height + 0.6, 0.0, 1.0));
    heat = mix(uColors[2], uColors[3], pow(max(seam, pool * 0.8), 3.0)) * max(seam, pool) * pulse * 1.5;
    bump = 0.35;
  #elif KIND == CRYSTAL
    // Flat faces, each its own shade
    n = normalize(cross(dFdx(vView), dFdy(vView)));
    n *= sign(dot(n, view));
    float face = hash3(floor(normalize(cross(dFdx(vAt), dFdy(vAt))) * 40.0 + 0.5) + uSeed).x;
    float inner = fbm(s * 3.0 + view * 0.8);
    col = mix(ramp(face), uColors[3], smoothstep(0.0, 0.4, inner) * 0.5);
    heat = mix(uColors[1], uColors[3], face) * (0.12 + 0.35 * smoothstep(0.05, 0.4, inner));
    shine = 1.6;
  #else
    vec3 w = vec3(fbm(s * 1.5 + uTime * 0.01), fbm(s * 1.5 + 5.2), fbm(s * 1.5 + 9.1));
    float swirl = fbm(s * 1.9 + w * 3.4);
    col = mix(ramp(clamp(swirl * 1.3 + 0.5, 0.0, 1.0)), uColors[3], smoothstep(0.1, 0.5, w.y + swirl * 0.4) * 0.8);
  #endif

  #ifdef GROUND
    // Tilt the surface by the slope of the ground. From afar that is finer than a pixel and would only sparkle.
    bump *= 1.0 - smoothstep(0.012, 0.03, length(fwidth(vAt)));
    if (bump > 0.001) {
      vec3 east = normalize(cross(vec3(0.0, 1.0, 0.001), p)), north = cross(p, east), unused;
      const float STEP = 0.012;
      vec3 slope = (east * (relief(s + east * STEP, unused) - height) + north * (relief(s + north * STEP, unused) - height)) / STEP;
      slope.xz = slope.xz * mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
      n = normalize(n - normalize(normalMatrix * slope + 1e-6) * min(length(slope) * bump, 1.2));
    }
  #endif

  vec3 sun = ${SUN_GLSL};
  float facing = max(dot(normalize(vNormalV), view), 0.0), rim = pow(max(1.0 - facing, 0.0), 3.0);
  float day = smoothstep(-0.25, 1.0, dot(n, sun));
  vec3 lit = col * (0.09 + 1.5 * day) + heat;
  lit += vec3(1.0, 0.95, 0.88) * pow(max(dot(n, normalize(sun + view)), 0.0), 48.0) * shine * 0.8;
  lit += uAir * rim * (0.35 + 1.1 * smoothstep(-0.4, 0.8, dot(normalize(vNormalV), sun)));

  // Rusty: the colour has drained away under patches of dust
  float grey = dot(lit, vec3(0.3, 0.59, 0.11));
  float dust = smoothstep(-0.25, 0.25, fbm(s * 3.3 + 20.0));
  vec3 rusty = mix(vec3(grey), lit, 0.3) * 0.5 * mix(vec3(1.0), vec3(1.05, 0.82, 0.6), dust);
  rusty = mix(rusty, vec3(0.16, 0.115, 0.075) * (0.25 + day), dust * 0.55);
  lit = mix(lit, rusty, uRust);

  // New: a hologram of what the planet will be
  vec2 grid = vec2(atan(p.z, p.x) * 6.0, asin(clamp(p.y, -1.0, 1.0)) * 6.0) / 3.14159;
  vec2 wide = vec2(length(vec2(dFdx(p.x), dFdy(p.x))) + length(vec2(dFdx(p.z), dFdy(p.z)))) * 2.2 / vec2(max(length(p.xz), 0.12), 1.0);
  vec2 near = abs(fract(grid + 0.5) - 0.5);
  float line = max(1.0 - smoothstep(0.0, wide.x + 0.01, near.x), 1.0 - smoothstep(0.0, wide.y + 0.01, near.y));
  float scan = 0.72 + 0.28 * sin(vAt.y * 46.0 - uTime * 1.6);
  vec3 ghost = mix(vec3(grey), lit, 0.92) * 0.74 * scan + uAir * (rim * 1.3 + line * 0.13 + 0.05);
  float veil = clamp(0.55 + rim * 0.5 + line * 0.15, 0.0, 1.0);

  vec3 c = mix(ghost, lit, uKnown) * (1.0 + uHot * 0.35) + uAir * rim * uHot * 0.6;
  gl_FragColor = vec4(c, mix(veil, 1.0, uKnown));
  ${OUTPUT}
}`

/** Each kind is a small shader of its own. One that could draw them all took seconds to compile. */
export function planetMaterial(look: Pick<PlanetLook, 'kind' | 'colors' | 'seed' | 'spin'>, air: THREE.Color) {
  return new THREE.ShaderMaterial({
    defines: { OCTAVES: 5, KIND: look.kind.toUpperCase(), ...KIND_CODES },
    uniforms: {
      uTime: time, uSeed: { value: look.seed }, uSpin: { value: look.spin },
      uColors: { value: look.colors }, uAir: { value: air }, uKnown: { value: 0 }, uRust: { value: 0 }, uHot: { value: 0 },
    },
    vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true,
  })
}

export function ringMaterial(look: PlanetLook) {
  return new THREE.ShaderMaterial({
    uniforms: { uSeed: { value: look.seed }, uInner: { value: look.colors[2] }, uOuter: { value: look.colors[1] }, uKnown: { value: 0 }, uRust: { value: 0 } },
    defines: { OCTAVES: 3 },
    vertexShader: 'varying vec2 vAt; varying vec3 vCentre; void main() { vAt = position.xy; vCentre = (modelViewMatrix * vec4(position, 0.0)).xyz / length(modelMatrix[0].xyz); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      uniform float uSeed, uKnown, uRust; uniform vec3 uInner, uOuter; varying vec2 vAt; varying vec3 vCentre;
      ${NOISE}
      void main() {
        float r = (length(vAt) - 1.3) / 0.85;
        float grain = 0.5 + noise(vec3(r * 14.0, uSeed, 0.0)) + 0.5 * noise(vec3(r * 40.0, uSeed, 4.0));
        float gap = smoothstep(0.0, 0.02, abs(r - 0.62) - 0.025);
        float a = clamp(grain, 0.1, 1.0) * gap * smoothstep(0.0, 0.05, r) * smoothstep(1.0, 0.9, r);
        // The planet's shadow falls across the far side
        vec3 sun = ${SUN_GLSL};
        float along = dot(vCentre, sun);
        float shade = along < 0.0 ? smoothstep(0.86, 1.04, length(vCentre - along * sun)) : 1.0;
        vec3 c = mix(uInner, uOuter, r) * (0.1 + 1.05 * shade);
        c = mix(c, vec3(dot(c, vec3(0.33))) * vec3(0.75, 0.6, 0.45), uRust * 0.8);
        gl_FragColor = vec4(c, a * mix(0.3, 0.92, uKnown));
        ${OUTPUT}
      }`,
    transparent: true, side: THREE.DoubleSide, depthWrite: false,
  })
}
