import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { Quality } from '../lib/store'
import { UNIVERSE_CENTER } from '../lib/layout'
import { glow, NOISE } from './glsl'
import { random } from './seeded'

/** The nebula is worked out once into a cube of pictures, because doing it for every pixel of every frame is slow. */
function paintNebula(gl: THREE.WebGLRenderer, size: number) {
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthTest: false,
    defines: { OCTAVES: 6 },
    vertexShader: 'varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      varying vec3 vDir;
      ${NOISE}
      void main() {
        vec3 d = normalize(vDir);
        vec3 warp = vec3(fbm(d * 1.7), fbm(d * 1.7 + 9.2), fbm(d * 1.7 + 4.7));
        float cloud = fbm(d * 2.3 + warp * 1.9) + 0.5;
        float hue = fbm(d * 1.1 + 31.0) * 1.6 + 0.5;
        float dust = smoothstep(0.1, 0.55, fbm(d * 4.1 + warp * 2.6 + 3.0) + 0.3);
        vec3 deep = vec3(0.0055, 0.0068, 0.024);
        vec3 c = mix(vec3(0.008, 0.075, 0.15), vec3(0.125, 0.022, 0.17), smoothstep(0.25, 0.75, hue));
        c = mix(c, vec3(0.2, 0.05, 0.06), smoothstep(0.8, 1.15, hue) * 0.7);
        c = deep + c * pow(smoothstep(0.3, 0.92, cloud), 1.5) * 1.15 * mix(0.45, 1.0, dust);
        gl_FragColor = vec4(c, 1.0);
      }`,
  })
  const target = new THREE.WebGLCubeRenderTarget(size, { type: THREE.HalfFloatType, generateMipmaps: false })
  const scene = new THREE.Scene()
  const ball = new THREE.Mesh(new THREE.SphereGeometry(5, 32, 16), material)
  scene.add(ball)
  new THREE.CubeCamera(0.1, 10, target).update(gl, scene)
  ball.geometry.dispose()
  material.dispose()
  return target
}

function Nebula({ quality }: { quality: Quality }) {
  const gl = useThree((s) => s.gl)
  const mesh = useRef<THREE.Mesh>(null)
  const target = useMemo(() => paintNebula(gl, quality === 'high' ? 512 : 256), [gl, quality])
  useEffect(() => () => target.dispose(), [target])
  useFrame(({ camera }) => mesh.current!.position.copy(camera.position))
  return (
    <mesh ref={mesh} renderOrder={-10} frustumCulled={false}>
      <boxGeometry args={[2, 2, 2]} />
      <shaderMaterial side={THREE.BackSide} depthTest={false} depthWrite={false}
        uniforms={{ uSky: { value: target.texture } }}
        vertexShader="varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = 0.0; }"
        fragmentShader={/* glsl */ `
          uniform samplerCube uSky;
          varying vec3 vDir;
          void main() {
            gl_FragColor = vec4(textureCube(uSky, vDir).rgb, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
            // A dark gradient shows bands without a little noise
            gl_FragColor.rgb += (fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) - 0.5) / 200.0;
          }`} />
    </mesh>
  )
}

const TINTS = ['#ffffff', '#cfdcff', '#a9c2ff', '#ffe9c9', '#ffc9a1']

function starGeometry(count: number) {
  const next = random('stars')
  const at = new Float32Array(count * 3)
  const tint = new Float32Array(count * 3)
  const look = new Float32Array(count * 2)
  const c = new THREE.Color()
  const p = new THREE.Vector3()
  for (let i = 0; i < count; i++) {
    // Two thirds far off, crowded towards a band across the sky; the rest drift among the galaxies for depth
    const near = i % 3 === 0
    if (near) p.set((next() - 0.5) * 330, (next() - 0.5) * 210, -8 - next() * 130)
    else {
      const z = next() * 2 - 1
      const a = next() * Math.PI * 2
      const r = Math.sqrt(1 - z * z)
      p.set(r * Math.cos(a), z * (next() < 0.55 ? 0.25 : 1), r * Math.sin(a)).normalize()
      p.applyAxisAngle(new THREE.Vector3(0, 0, 1), 0.5).multiplyScalar(420 + next() * 260)
    }
    p.x += UNIVERSE_CENTER[0]
    p.toArray(at, i * 3)
    c.set(TINTS[Math.floor(next() * TINTS.length)]).multiplyScalar(0.35 + 0.65 * next()).toArray(tint, i * 3)
    look[i * 2] = (near ? 0.75 : 1.5) + Math.pow(next(), 14) * 3.2
    look[i * 2 + 1] = next() * 6.28
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(at, 3))
  g.setAttribute('color', new THREE.BufferAttribute(tint, 3))
  g.setAttribute('look', new THREE.BufferAttribute(look, 2))
  return g
}

export function Sky({ quality }: { quality: Quality }) {
  const geometry = useMemo(() => starGeometry(quality === 'high' ? 6000 : 2400), [quality])
  const dpr = useThree((s) => s.viewport.dpr)
  const material = useMemo(() => glow({
    uniforms: { uDpr: { value: 1 } },
    vertex: /* glsl */ `
      attribute vec2 look; attribute vec3 color; uniform float uDpr; varying vec3 vColor;
      void main() {
        vColor = color * (0.8 + 0.2 * sin(uTime * 0.9 + look.y * 7.0));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = max(look.x * 1.5, 1.6) * uDpr;
      }`,
    fragment: /* glsl */ `
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(vColor, exp(-d * d * 4.5) * smoothstep(1.0, 0.7, d));
      }`,
  }), [])
  material.uniforms.uDpr.value = dpr
  return (
    <>
      <Nebula quality={quality} />
      <points geometry={geometry} material={material} frustumCulled={false} renderOrder={-9} />
    </>
  )
}
