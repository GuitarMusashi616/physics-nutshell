import { useEffect } from 'react'
import { galaxyById, topicById } from '../data/curriculum'
import { go, href, parent, useRoute } from '../lib/route'
import { useStore } from '../lib/store'
import { SimOverlay } from './SimOverlay'
import { TopicPanel } from './TopicPanel'

export function Hud() {
  const route = useRoute()
  const openSim = useStore((s) => s.openSim)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const { openSim, setOpenSim } = useStore.getState()
      const up = parent(route)
      if (openSim) setOpenSim(null)
      else if (up) go(up)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [route])

  const galaxy = route.level === 'galaxy' || route.level === 'topic' ? galaxyById.get(route.galaxy) : undefined
  return (
    <>
      <header className="topbar">
        <nav aria-label="Location">
          <a href="#/">Physics Nutshell</a>
          {galaxy && <a href={href({ level: 'galaxy', galaxy: galaxy.id })}>{galaxy.title}</a>}
          {route.level === 'topic' && <span aria-current="page">{topicById.get(route.topic)!.title}</span>}
        </nav>
        <a href={route.level === 'outline' ? '#/' : '#/outline'}>{route.level === 'outline' ? '3D map' : 'Outline'}</a>
      </header>
      {route.level === 'topic' && <TopicPanel key={route.topic} id={route.topic} />}
      {openSim && <SimOverlay id={openSim} />}
    </>
  )
}
