import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { GALAXY_RADIUS, PLANET_RADIUS, type Vec3 } from '../lib/layout'
import type { Route } from '../lib/route'
import { time } from './clock'
import { color, glow } from './glsl'
import { Marker } from './labels'
import { rig } from './rig'
import { slotOf, stagePosition } from './views'
import { galaxyById } from '../data/curriculum'

/** A toy rocket, nose along +z, about two units long */
function shipGeometry() {
  const paint = (g: THREE.BufferGeometry, hex: string) => {
    const c = color(hex)
    const plain = g.index ? g.toNonIndexed() : g
    plain.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: plain.attributes.position.count }, () => [c.r, c.g, c.b]).flat(), 3))
    return plain
  }
  const lathe = (points: [number, number][]) => new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), 24).rotateX(Math.PI / 2)
  const fin = new THREE.Shape([[0.26, -0.15], [0.74, -0.72], [0.74, -0.98], [0.24, -0.7]].map(([x, y]) => new THREE.Vector2(x, y)))
  const fins = [0, 1, 2].map((i) => paint(
    new THREE.ExtrudeGeometry(fin, { depth: 0.06, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }).translate(0, 0, -0.03).rotateX(Math.PI / 2).rotateZ(Math.PI / 2 + (i * Math.PI * 2) / 3), '#ff5a4d'))
  const parts = [
    paint(lathe([[0.2, -0.78], [0.32, -0.5], [0.38, -0.1], [0.34, 0.35], [0.26, 0.62]]), '#f4f7ff'),
    paint(lathe([[0.262, 0.6], [0.16, 0.84], [0.05, 0.98], [0, 1]]), '#ff5a4d'),
    paint(lathe([[0, -0.8], [0.2, -0.78], [0.25, -0.95], [0.2, -0.95], [0.12, -0.8]]), '#5b6485'),
    paint(new THREE.SphereGeometry(0.17, 20, 14).scale(1, 0.7, 1).translate(0, 0.3, 0.22), '#38d9ff'),
    paint(new THREE.TorusGeometry(0.175, 0.035, 10, 28).rotateX(Math.PI / 2).translate(0, 0.33, 0.22), '#ffc94d'),
    ...fins,
  ]
  const merged = mergeGeometries(parts.map((g) => { g.deleteAttribute('uv'); return g }))
  for (const g of parts) g.dispose()
  return merged
}

/** Where the ship waits: beside a galaxy on the map, by a planet inside one. */
function dock(route: Route, home: { galaxy: string; topic: string | null }, out: THREE.Vector3, beside: THREE.Vector3) {
  if (route.level === 'topic') {
    beside.set(0.02, 0.47, 0)
    return out.set(...stagePosition(route.topic))
  }
  const galaxy = galaxyById.get(home.galaxy)!
  out.set(...galaxy.position)
  if (route.level === 'galaxy') {
    const slot: Vec3 = slotOf(home.topic ?? galaxy.topics[0].id)
    beside.set(-PLANET_RADIUS * 2.2, PLANET_RADIUS * 0.4, PLANET_RADIUS)
    return out.set(out.x + slot[0], out.y + slot[1], out.z + slot[2])
  }
  beside.set(GALAXY_RADIUS * 0.72, GALAXY_RADIUS * 0.62, 2)
  return out
}

/** You are here. The ship keeps about the same size on screen at every level. */
export function Ship({ route, home }: { route: Route; home: { galaxy: string; topic: string | null } }) {
  const group = useRef<THREE.Group>(null)
  const geometry = useMemo(shipGeometry, [])
  const flame = useMemo(() => glow({
    uniforms: { uPush: { value: 0 } },
    vertex: /* glsl */ `
      uniform float uPush; varying float vBack; varying vec3 vN, vV;
      void main() {
        vBack = 0.5 - position.y;
        vec3 p = position;
        p.xz *= 1.0 + 0.06 * sin(uTime * 31.0);
        p.y = 0.5 - vBack * (0.7 + 3.6 * uPush);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vN = normalMatrix * normal; vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragment: /* glsl */ `
      uniform float uPush; varying float vBack; varying vec3 vN, vV;
      void main() {
        float soft = pow(abs(dot(normalize(vN), normalize(vV))), 1.5);
        vec3 c = mix(vec3(1.0, 0.95, 0.75), vec3(0.15, 0.6, 1.0), smoothstep(0.0, 0.6, vBack));
        gl_FragColor = vec4(c * soft * pow(1.0 - vBack, 1.4) * (1.2 + 1.6 * uPush), 1.0);
      }`,
  }), [])
  useEffect(() => () => {
    geometry.dispose()
    flame.dispose()
  }, [geometry, flame])

  const v = useMemo(() => ({
    from: new THREE.Vector3(), to: new THREE.Vector3(), beside: new THREE.Vector3(), here: new THREE.Vector3(), last: new THREE.Vector3(),
    way: new THREE.Vector3(), rest: new THREE.Vector3(), up: new THREE.Vector3(), turn: new THREE.Quaternion(), look: new THREE.Matrix4(), ready: false,
  }), [])
  // The camera starts its flight in the same commit; leave from wherever the ship is now
  const key = `${route.level} ${home.galaxy} ${home.topic}`
  const flown = useRef('')

  useFrame(({ camera }, dt) => {
    const g = group.current!
    dock(route, home, v.to, v.beside)
    v.to.add(v.rest.copy(v.beside).applyQuaternion(camera.quaternion))
    if (flown.current !== key) {
      flown.current = key
      v.from.copy(v.ready ? g.position : v.to)
      v.ready = true
    }
    const t = rig.along
    v.here.lerpVectors(v.from, v.to, t)
    // Swing towards the viewer on the way, so the trip can be seen
    const hop = Math.sin(Math.PI * Math.min(1, Math.max(0, t))) * v.from.distanceTo(v.to)
    v.up.set(0, 1, 0).applyQuaternion(camera.quaternion)
    v.here.addScaledVector(v.up, hop * 0.1)
    v.here.z += hop * 0.16
    v.here.addScaledVector(v.up, Math.sin(time.value * 1.3) * 0.0035 * camera.position.distanceTo(v.here))

    v.way.subVectors(v.here, v.last)
    const speed = rig.flying ? Math.min(1, v.way.length() / Math.max(dt, 0.001) / (rig.now.distance * 0.35)) : 0
    // At rest it points up and to the right, the way the string goes
    v.rest.set(0.62, 0.72, 0.3).applyQuaternion(camera.quaternion)
    if (speed > 0.05) v.rest.lerp(v.way.normalize(), Math.min(1, speed * 2))
    v.turn.setFromRotationMatrix(v.look.lookAt(v.rest, v.last.set(0, 0, 0), v.up))
    g.quaternion.slerp(v.turn, 1 - Math.exp(-7 * Math.min(dt, 0.1)))
    v.last.copy(v.here)
    g.position.copy(v.here)
    g.scale.setScalar(0.0185 * Math.max(0.4, camera.position.distanceTo(v.here)) * (route.level === 'universe' ? 1 : 0.9))
    flame.uniforms.uPush.value += (speed - flame.uniforms.uPush.value) * Math.min(1, dt * 6)
  })
  return (
    <group ref={group} dispose={null}>
      <Marker id="ship" radius={1} text="" silent priority={-1} />
      <mesh geometry={geometry}><meshStandardMaterial vertexColors roughness={0.35} metalness={0.1} side={THREE.DoubleSide} emissive="#ffffff" emissiveIntensity={0.05} /></mesh>
      <mesh material={flame} position={[0, 0, -1.35]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.17, 0.02, 1, 16, 8, true]} /></mesh>
    </group>
  )
}
