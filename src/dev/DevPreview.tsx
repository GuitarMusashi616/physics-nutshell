import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { Art } from '../art'
import { ART_KINDS, type ArtKind } from '../data/types'
import { simView } from '../sims'

/** #/dev/art/<kind>, #/dev/art/all, #/dev/sim/<id> */
export default function DevPreview({ kind, id }: { kind: 'art' | 'sim'; id: string }) {
  if (kind === 'sim') {
    const Sim = simView(id)
    return <div style={{ height: '100dvh' }}>{Sim ? <Suspense fallback={null}><Sim /></Suspense> : `No sim "${id}"`}</div>
  }
  const kinds = id === 'all' ? ART_KINDS : ART_KINDS.filter((k) => k === id)
  if (!kinds.length) return <p>No art "{id}"</p>
  const cols = kinds.length === 1 ? 1 : Math.ceil(Math.sqrt(kinds.length * 1.6))
  return (
    <div style={{ height: '100dvh' }}>
      <Canvas camera={{ position: [0, 0, kinds.length === 1 ? 3.4 : cols * 2.1], fov: 45 }}>
        <color attach="background" args={['#05060f']} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 5, 6]} intensity={2.4} />
        {kinds.map((k: ArtKind, i) => (
          <group key={k} position={[(i % cols - (cols - 1) / 2) * 2.4, ((Math.ceil(kinds.length / cols) - 1) / 2 - Math.floor(i / cols)) * 2.4, 0]}>
            <Art kind={k} />
          </group>
        ))}
        <OrbitControls />
      </Canvas>
    </div>
  )
}
