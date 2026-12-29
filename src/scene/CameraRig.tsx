import { useFrame, useThree } from '@react-three/fiber'
import { useMemo } from 'react'
import * as THREE from 'three'
import { galaxyById } from '../data/curriculum'
import { topicPosition, UNIVERSE_CENTER, type Vec3 } from '../lib/layout'
import { prefersReducedMotion } from '../lib/motion'
import { useRoute, type Route } from '../lib/route'

/** Where the camera looks and how far back it stands, for a viewport of this aspect ratio. */
export function viewFor(route: Route, aspect: number): { target: Vec3; distance: number } {
  const narrow = Math.max(1, 1.5 / aspect)
  if (route.level === 'galaxy') return { target: galaxyById.get(route.galaxy)!.position, distance: 9.5 * narrow }
  if (route.level === 'topic') {
    const [x, y, z] = topicPosition(route.topic)
    // Leave room for the panel: right on wide screens, bottom on narrow ones
    return { target: aspect > 1 ? [x + 0.75, y, z] : [x + 0.3, y - 0.7, z], distance: 3 * Math.min(narrow, 1.5) }
  }
  return { target: UNIVERSE_CENTER, distance: 135 * narrow }
}

export function CameraRig() {
  const route = useRoute()
  const { camera, size } = useThree()
  const look = useMemo(() => new THREE.Vector3(...UNIVERSE_CENTER), [])
  const view = viewFor(route, size.width / size.height)
  const target = useMemo(() => new THREE.Vector3(), [])
  const pos = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => {
    target.set(...view.target)
    pos.copy(target).add(new THREE.Vector3(0, view.distance * 0.08, view.distance))
    const k = prefersReducedMotion() ? 1 : 1 - Math.exp(-3.2 * Math.min(dt, 0.1))
    look.lerp(target, k)
    camera.position.lerp(pos, k)
    camera.lookAt(look)
  })
  return null
}
