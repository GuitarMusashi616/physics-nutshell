import { Component, lazy, Suspense, type ReactNode } from 'react'
import { useRoute } from './lib/route'
import { Outline } from './ui/Outline'
import { Hud } from './ui/Hud'

const World = lazy(() => import('./scene/World'))
const DevPreview = lazy(() => import('./dev/DevPreview'))

/** If WebGL is missing or the scene crashes, fall back to the 2D outline. */
class WorldBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError = () => ({ failed: true })
  render() {
    return this.state.failed ? <Outline notice="The 3D map could not start in this browser, so here is the outline." /> : this.props.children
  }
}

export function App() {
  const route = useRoute()
  if (route.level === 'dev') {
    return <Suspense fallback={null}><DevPreview kind={route.kind} id={route.id} /></Suspense>
  }
  return (
    <>
      {route.level === 'outline' ? (
        <Outline />
      ) : (
        <WorldBoundary>
          <Suspense fallback={<p className="loading">Charting the sky…</p>}><World /></Suspense>
        </WorldBoundary>
      )}
      <Hud />
    </>
  )
}
