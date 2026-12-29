import { Canvas } from '@react-three/fiber'
import { GALAXIES } from '../data/curriculum'
import { useRoute } from '../lib/route'
import { useStore } from '../lib/store'
import { CameraRig } from './CameraRig'
import { Filaments } from './Filaments'
import { GalaxyNode } from './GalaxyNode'
import { Starfield } from './Starfield'

/** The whole map is one continuous space. The route only decides where the camera goes and what is detailed. */
export default function World() {
  const route = useRoute()
  const quality = useStore((s) => s.quality)
  const paused = useStore((s) => s.openSim !== null)
  const active = route.level === 'galaxy' || route.level === 'topic' ? route.galaxy : null
  return (
    <div className="world" aria-hidden="true">
      <Canvas dpr={quality === 'high' ? [1, 2] : 1} frameloop={paused ? 'never' : 'always'}
        camera={{ fov: 45, near: 0.02, far: 900, position: [0, 0, 170] }}>
        <color attach="background" args={['#05060f']} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[40, 50, 60]} intensity={2.2} />
        <Starfield />
        <Filaments active={active} />
        {GALAXIES.map((g) => (
          <GalaxyNode key={g.id} galaxy={g} active={g.id === active} dimmed={active !== null && g.id !== active}
            topic={route.level === 'topic' ? route.topic : null} />
        ))}
        <CameraRig />
      </Canvas>
    </div>
  )
}
