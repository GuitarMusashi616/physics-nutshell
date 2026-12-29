import { Art } from '../art'
import type { Topic } from '../data/types'
import { ART_OFFSET, ART_SCALE, PLANET_RADIUS, type Vec3 } from '../lib/layout'
import { goTopic } from '../lib/route'
import { useStore } from '../lib/store'
import { Label } from './labels'

const OPACITY = { new: 0.35, rusty: 0.7, solid: 1 }

export function PlanetNode({ topic, index, colors, position, focused, labelled }: {
  topic: Topic; index: number; colors: [string, string]; position: Vec3; focused: boolean; labelled: boolean
}) {
  const mark = useStore((s) => s.marks[topic.id] ?? 'new')
  return (
    <group position={position}>
      <mesh onClick={(e) => { e.stopPropagation(); goTopic(topic.id) }}>
        <sphereGeometry args={[PLANET_RADIUS, 48, 32]} />
        <meshStandardMaterial color={colors[1]} emissive={colors[1]} emissiveIntensity={mark === 'solid' ? 0.6 : 0.1} transparent opacity={OPACITY[mark]} />
      </mesh>
      {labelled && (
        <Label text={`${index + 1}. ${topic.title}`} position={[0, -PLANET_RADIUS - 0.1, 0]} />
      )}
      {focused && <group position={ART_OFFSET} scale={ART_SCALE}><Art kind={topic.art} /></group>}
    </group>
  )
}
