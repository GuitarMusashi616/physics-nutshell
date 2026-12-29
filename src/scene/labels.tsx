import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

/**
 * A DOM label pinned to a point in the scene. Used instead of drei's <Html>, which creates a React
 * root per label and loses labels under React 19. Must be rendered inside <Canvas>.
 */
export function Label({ text, position = [0, 0, 0], className = '' }: { text: string; position?: [number, number, number]; className?: string }) {
  const anchor = useRef<THREE.Group>(null)
  const { gl, camera, size } = useThree()
  const el = useMemo(() => document.createElement('span'), [])
  const v = useMemo(() => new THREE.Vector3(), [])
  useEffect(() => {
    // R3F wraps the canvas in its own div, which is what we overlay
    const host = gl.domElement.parentElement!
    host.appendChild(el)
    return () => { el.remove() }
  }, [el, gl])
  useEffect(() => {
    el.textContent = text
    el.className = `map-label ${className}`
  }, [el, text, className])
  useFrame(() => {
    if (!anchor.current) return
    anchor.current.getWorldPosition(v).project(camera)
    const visible = v.z > -1 && v.z < 1 && Math.abs(v.x) < 1.2 && Math.abs(v.y) < 1.2
    el.style.display = visible ? '' : 'none'
    if (visible) el.style.transform = `translate(-50%, 0) translate(${((v.x + 1) / 2) * size.width}px, ${((1 - v.y) / 2) * size.height}px)`
  })
  return <group ref={anchor} position={position} />
}
