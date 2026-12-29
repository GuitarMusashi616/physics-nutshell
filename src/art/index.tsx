import { Component, lazy, Suspense, type ComponentType, type ReactNode } from 'react'
import type { ArtKind } from '../data/types'

const modules = import.meta.glob<{ default: ComponentType }>(['./*.tsx', '!./index.tsx'])
const models = Object.fromEntries(
  Object.entries(modules).map(([path, load]) => [path.slice(2, -4), lazy(load)]),
)

/** A decorative model must never take the map down with it. */
class ArtBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError = () => ({ failed: true })
  render() { return this.state.failed ? null : this.props.children }
}

function Placeholder() {
  return (
    <mesh>
      <icosahedronGeometry args={[0.8, 0]} />
      <meshStandardMaterial color="#8fa3ff" wireframe />
    </mesh>
  )
}

/** Renders the 3D model for `kind` inside a unit sphere. */
export function Art({ kind }: { kind: ArtKind }) {
  const Model = models[kind]
  if (!Model) return <Placeholder />
  return <ArtBoundary key={kind}><Suspense fallback={null}><Model /></Suspense></ArtBoundary>
}
