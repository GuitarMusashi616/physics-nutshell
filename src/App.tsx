import { lazy, Suspense, useEffect } from 'react'
import { useRoute } from './lib/route'
import { Boundary } from './ui/Boundary'
import { Hud } from './ui/Hud'
import { Outline } from './ui/Outline'
import { useFlat, useView } from './ui/view'

const World = lazy(() => import('./scene/World'))
const DevPreview = lazy(() => import('./dev/DevPreview'))

export function App() {
  const route = useRoute()
  const flat = useFlat(route)
  const level = route.level
  useEffect(() => {
    if (level === 'outline') useView.setState({ flat: true })
    if (level === 'universe') useView.setState({ flat: false })
  }, [level])

  if (route.level === 'dev') {
    return <Suspense fallback={null}><DevPreview kind={route.kind} id={route.id} /></Suspense>
  }
  return (
    <>
      <Hud />
      {flat ? <Outline /> : (
        <Boundary fallback={null} onError={() => useView.setState({ canFly: false })}>
          <Suspense fallback={<p className="loading">Charting the sky…</p>}><World /></Suspense>
        </Boundary>
      )}
    </>
  )
}
