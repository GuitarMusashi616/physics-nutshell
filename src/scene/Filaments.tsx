import { Line } from '@react-three/drei'
import { GALAXIES, galaxyById } from '../data/curriculum'
import { GALAXY_EDGES } from '../lib/graph'

/** The main string joining galaxies in order, and fainter prerequisite links. */
export function Filaments({ active }: { active: string | null }) {
  return (
    <>
      <Line points={GALAXIES.map((g) => g.position)} color="#9fb4ff" lineWidth={1.5} transparent opacity={active ? 0.08 : 0.35} />
      {GALAXY_EDGES.map((e) => {
        const mine = active === e.from || active === e.to
        return (
          <Line key={e.from + e.to} points={[galaxyById.get(e.from)!.position, galaxyById.get(e.to)!.position]}
            color={galaxyById.get(e.from)!.colors[1]} lineWidth={Math.min(e.weight, 4) * 0.5}
            transparent opacity={active ? (mine ? 0.3 : 0.03) : 0.14} />
        )
      })}
    </>
  )
}
