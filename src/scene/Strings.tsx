import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { GALAXIES, topicById } from '../data/curriculum'
import { GALAXY_EDGES } from '../lib/graph'
import { damp } from './clock'
import { color, glow } from './glsl'
import { GOLD, marchingChevrons, ribbon, strip, type Strip } from './ribbon'
import { random } from './seeded'
import { useMapStatus } from './status'
import { TAN } from './views'

const indexOf = new Map(GALAXIES.map((g, i) => [g.id, i]))
const at = (i: number) => new THREE.Vector3(...GALAXIES[i].position)

function stringCurve() {
  return new THREE.CatmullRomCurve3(GALAXIES.map((_, i) => at(i)), false, 'centripetal')
}

function mainStrips(): Strip[] {
  const curve = stringCurve()
  const n = GALAXIES.length * 26
  const middle = curve.getPoints(n)
  const colors = GALAXIES.map((g) => color(g.colors[1]).lerp(color(g.colors[0]), 0.18))
  const threads = [0, 1, 2].map((k) => middle.map((p, i) => {
    // Loose threads wind about the main one and meet it at each galaxy
    const u = i / 26
    const swell = Math.sin(Math.PI * (u % 1)) * 1.1
    const a = u * 5.2 + (k * Math.PI * 2) / 3
    return p.clone().add(new THREE.Vector3(Math.cos(a) * swell, Math.sin(a) * swell, Math.sin(a * 1.3) * swell))
  }))
  return [
    { points: middle, colors, look: [1, 0, 0, 0] },
    ...threads.map((points, k): Strip => ({ points, colors, look: [0, k + 1, 0, 0] })),
  ]
}

function linkStrips(): Strip[] {
  const next = random('links')
  return GALAXY_EDGES.map((e) => {
    const [i, j] = [indexOf.get(e.from)!, indexOf.get(e.to)!]
    const [a, b] = [at(i), at(j)]
    const bow = new THREE.Vector3(a.y - b.y, b.x - a.x, 0).multiplyScalar((next() - 0.5) * 0.34)
    const middle = a.clone().add(b).multiplyScalar(0.5).add(bow)
    middle.z -= 6 + a.distanceTo(b) * 0.16
    return {
      points: new THREE.QuadraticBezierCurve3(a, middle, b).getPoints(36),
      colors: [color(GALAXIES[i].colors[1]), color(GALAXIES[j].colors[1])],
      look: [i, j, Math.min(e.weight, 5) / 5, next()],
    }
  })
}

/** Everything that joins galaxies: the string they hang on, prerequisite links, and the way to your goal. */
export function Strings({ active, hot }: { active: string | null; hot: string | null }) {
  const main = useMemo(() => ribbon(mainStrips()), [])
  const links = useMemo(() => ribbon(linkStrips()), [])
  const { steps } = useMapStatus()
  const route = useMemo(() => {
    const stops = [...new Set([...steps.keys()].map((id) => indexOf.get(topicById.get(id)!.galaxy)!))]
    if (stops.length < 2) return null
    // Along the string itself where the route follows it, straight across where it skips
    const curve = stringCurve()
    const points = stops.slice(1).flatMap((b, k) => {
      const a = stops[k]
      const [ta, tb] = [a / (GALAXIES.length - 1), b / (GALAXIES.length - 1)]
      return b === a + 1
        ? Array.from({ length: 26 }, (_, i) => curve.getPoint(ta + ((tb - ta) * i) / 26))
        : new THREE.LineCurve3(at(a), at(b)).getPoints(26).slice(0, -1)
    })
    return ribbon([{ points: [...points, at(stops[stops.length - 1])], colors: [GOLD, GOLD], look: [0, 0, 0, 0] }])
  }, [steps])
  useEffect(() => () => { route?.dispose() }, [route])

  const shared = useMemo(() => ({ uPixel: { value: 0.001 }, uHot: { value: -1 }, uFocus: { value: 0 }, uActive: { value: new THREE.Vector4() } }), [])
  const mainMaterial = useMemo(() => glow({
    uniforms: shared,
    vertex: strip('mix(0.1, 0.95, look.x)', 'mix(1.2, 6.0, look.x)'),
    fragment: /* glsl */ `
      varying vec3 vColor, vStrip; varying vec4 vLook; varying float vClear;
      void main() {
        float x = vStrip.x, main = vLook.x;
        // Light runs the way you learn: from the first galaxy to the last
        float beat = fract(vStrip.y / 26.0 - uTime * 0.16 - vLook.y * 0.31);
        float comet = pow(beat, 14.0) * smoothstep(1.0, 0.985, beat);
        float line = main * (exp(-x * x * 70.0) * (0.5 + comet * 3.6) + exp(-x * x * 5.0) * (0.13 + comet * 0.55));
        float thread = (1.0 - main) * exp(-x * x * 5.0) * (0.16 + comet * 0.9);
        gl_FragColor = vec4(vColor * (line + thread) * smoothstep(1.0, 0.8, abs(x)) * vClear, 1.0);
      }`,
  }), [shared])
  const linkMaterial = useMemo(() => glow({
    uniforms: shared,
    vertex: strip('0.05', '(1.2 + 1.8 * look.z)'),
    fragment: /* glsl */ `
      uniform float uHot, uFocus; uniform vec4 uActive; varying vec3 vColor, vStrip; varying vec4 vLook; varying float vClear;
      void main() {
        float mine = max(step(abs(vLook.x - uHot), 0.5), step(abs(vLook.y - uHot), 0.5)) * uFocus;
        float beat = fract(vStrip.y / 18.0 - uTime * 0.45 + vLook.w);
        float quiet = 0.022 * (1.0 - 0.75 * uFocus) * (1.0 - uActive.w);
        float light = mix(quiet, 0.4 + 0.3 * vLook.z + 1.8 * pow(beat, 9.0) * smoothstep(1.0, 0.95, beat), mine);
        float ends = smoothstep(0.0, 0.06, vStrip.z) * smoothstep(1.0, 0.94, vStrip.z);
        gl_FragColor = vec4(vColor * light * ends * exp(-vStrip.x * vStrip.x * 4.0) * vClear, 1.0);
      }`,
  }), [shared])
  const routeMaterial = useMemo(() => marchingChevrons(shared, 0.42, 3.4), [shared])
  useEffect(() => () => {
    for (const x of [main, links, mainMaterial, linkMaterial, routeMaterial]) x.dispose()
  }, [main, links, mainMaterial, linkMaterial, routeMaterial])

  const height = useThree((s) => s.size.height)
  useFrame((_, dt) => {
    const { uPixel, uHot, uFocus, uActive } = shared
    uPixel.value = (2 * TAN) / height
    const lit = !active && hot ? indexOf.get(hot)! : -1
    if (lit >= 0 && lit !== uHot.value) {
      uHot.value = lit
      uFocus.value = 0
    }
    uFocus.value = damp(uFocus.value, lit >= 0 ? 1 : 0, 9, dt)
    if (active) {
      const [x, y, z] = GALAXIES[indexOf.get(active)!].position
      const { w } = uActive.value
      uActive.value.set(x, y, z, w)
    }
    uActive.value.w = damp(uActive.value.w, active ? 1 : 0, 3, dt)
  })

  return (
    <>
      <mesh geometry={links} material={linkMaterial} frustumCulled={false} renderOrder={-3} />
      <mesh geometry={main} material={mainMaterial} frustumCulled={false} renderOrder={-2} />
      {route && <mesh geometry={route} material={routeMaterial} frustumCulled={false} renderOrder={-1} />}
    </>
  )
}
