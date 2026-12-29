import { Line } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'
import type { Galaxy } from '../data/types'
import { GALAXY_RADIUS, planetLocal } from '../lib/layout'
import { go } from '../lib/route'
import { Label } from './labels'
import { PlanetNode } from './PlanetNode'

/** Far away: a spiral of points with a name. Active: its string of planets. */
export function GalaxyNode({ galaxy, active, dimmed, topic }: { galaxy: Galaxy; active: boolean; dimmed: boolean; topic: string | null }) {
  const geometry = useMemo(() => {
    const n = 1400
    const pos = new Float32Array(n * 3)
    const col = new Float32Array(n * 3)
    const [core, arm] = galaxy.colors.map((c) => new THREE.Color(c))
    const c = new THREE.Color()
    for (let i = 0; i < n; i++) {
      const r = Math.pow(Math.random(), 1.6)
      const a = r * 7 + (i % 2) * Math.PI + (Math.random() - 0.5) * 0.7
      pos.set([Math.cos(a) * r * GALAXY_RADIUS, (Math.random() - 0.5) * 0.7 * (1 - r), Math.sin(a) * r * GALAXY_RADIUS], i * 3)
      c.copy(core).lerp(arm, Math.min(1, r * 1.5)).toArray(col, i * 3)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('color', new THREE.BufferAttribute(col, 3))
    return g
  }, [galaxy])

  return (
    <group position={galaxy.position}>
      <points geometry={geometry} rotation={[0.9, 0, 0.25]}>
        <pointsMaterial size={0.16} vertexColors transparent opacity={active ? 0.12 : dimmed ? 0.35 : 0.95} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      {!active && (
        <mesh onClick={(e) => { e.stopPropagation(); go({ level: 'galaxy', galaxy: galaxy.id }) }}>
          <sphereGeometry args={[GALAXY_RADIUS, 12, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
      {!active && !dimmed && (
        <Label text={galaxy.title} position={[0, -GALAXY_RADIUS * 0.75, 0]} />
      )}
      {active && (
        <>
          <Line points={galaxy.topics.map((_, i) => planetLocal(galaxy.id, i))} color={galaxy.colors[0]} lineWidth={2} transparent opacity={0.5} />
          {galaxy.topics.map((t, i) => (
            <PlanetNode key={t.id} topic={t} index={i} colors={galaxy.colors} position={planetLocal(galaxy.id, i)} focused={topic === t.id} labelled={!topic} />
          ))}
        </>
      )}
    </group>
  )
}
