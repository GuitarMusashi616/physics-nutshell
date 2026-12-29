import { useEffect } from 'react'
import { galaxyById, topicById } from '../data/curriculum'
import { neighbours } from '../lib/graph'
import { go, goTopic, href, parent, useRoute, type Route } from '../lib/route'
import { useStore } from '../lib/store'
import { GalaxyPanel } from './GalaxyPanel'
import { Icon, Logo, type IconName } from './Icon'
import { MyMap } from './MyMap'
import { Onboarding } from './Onboarding'
import { Search } from './Search'
import { Settings } from './Settings'
import { SimOverlay } from './SimOverlay'
import { STATUS, tone, useInsights } from './Status'
import { TopicPanel } from './TopicPanel'
import { UniversePanel } from './UniversePanel'
import { setView, useFlat, useView, type View } from './view'

const DIALOGS: Record<View, () => React.ReactNode> = { welcome: Onboarding, 'my-map': MyMap, search: Search, settings: Settings }
const OUTLINE: Route = { level: 'outline' }

/** Where Esc and the close button lead. */
function outOf(route: Route, flat: boolean): Route | null {
  if (!flat) return parent(route)
  return route.level === 'topic' || route.level === 'galaxy' ? OUTLINE : null
}

export function Hud() {
  const route = useRoute()
  const flat = useFlat(route)
  const { view, canFly } = useView()
  const openSim = useStore((s) => s.openSim)
  const onboarded = useStore((s) => s.onboarded)
  const { status } = useInsights()

  // Someone following a link to one topic sees that topic first
  const atTop = route.level === 'universe' || route.level === 'outline'
  useEffect(() => { if (!onboarded && atTop) setView('welcome') }, [onboarded, atTop])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.isComposing) return
      const { openSim, setOpenSim, setOnboarded } = useStore.getState()
      if (e.key === 'Escape') {
        // Otherwise the browser would close the dialog as well
        e.preventDefault()
        const out = outOf(route, flat)
        if (openSim) setOpenSim(null)
        else if (view) { if (view === 'welcome') setOnboarded(true); setView(null) }
        else if (out) go(out)
        return
      }
      if (openSim) return
      const at = e.target instanceof Element ? e.target : document.body
      if (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey) {
        e.preventDefault()
        if (view !== 'welcome') setView('search')
        return
      }
      if (view || e.ctrlKey || e.metaKey || e.altKey || at.closest('input:not([type=checkbox]), textarea, select')) return
      if (e.key === '/') {
        e.preventDefault()
        setView('search')
      } else if (route.level === 'topic' && !at.closest('button, summary, input, [tabindex="0"]')) {
        const { prev, next } = neighbours(route.topic)
        const to = e.key === 'ArrowLeft' ? prev : e.key === 'ArrowRight' ? next : undefined
        if (to) goTopic(to)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [route, flat, view])

  const galaxy = route.level === 'galaxy' || route.level === 'topic' ? galaxyById.get(route.galaxy) : undefined
  const topic = route.level === 'topic' ? topicById.get(route.topic) : undefined
  const place = topic ? `${topic.title}, topic ${galaxy!.topics.indexOf(topic) + 1} of ${galaxy!.topics.length} in ${galaxy!.title}. ${STATUS[status(topic.id)].word}.`
    : galaxy ? `${galaxy.title}, ${galaxy.topics.length} topics` : flat ? 'Outline of every topic' : 'Map of all galaxies'
  const name = topic?.title ?? galaxy?.title
  useEffect(() => { document.title = name ? `${name} · Physics Nutshell` : 'Physics Nutshell' }, [name])

  const toggleFlat = () => {
    if (atTop) go(flat ? { level: 'universe' } : OUTLINE)
    else useView.setState({ flat: !flat })
  }
  const Dialog = view && DIALOGS[view]
  return (
    <div className="hud" style={tone(galaxy)}>
      <header className="topbar">
        <nav className="crumbs glass" aria-label="Location">
          <a className="home" href={flat ? href(OUTLINE) : '#/'} aria-current={atTop ? 'page' : undefined}><Logo /><span>Physics Nutshell</span></a>
          {galaxy && <a href={href({ level: 'galaxy', galaxy: galaxy.id })} aria-current={topic ? undefined : 'page'}><span>{galaxy.title}</span></a>}
        </nav>
        <div className="tools glass" role="group" aria-label="Tools">
          <Tool icon="search" label="Search" title="Search (/)" onClick={() => setView('search')} />
          <Tool icon="map" label="My map" onClick={() => setView('my-map')} />
          {canFly && <Tool icon={flat ? 'orbit' : 'outline'} label={flat ? '3D map' : 'Outline'} onClick={toggleFlat} />}
          <Tool icon="settings" label="Settings" onClick={() => setView('settings')} />
        </div>
      </header>
      {route.level === 'universe' && !flat && <UniversePanel />}
      {route.level === 'galaxy' && !flat && <GalaxyPanel key={route.galaxy} id={route.galaxy} />}
      {route.level === 'topic' && <TopicPanel key={route.topic} id={route.topic} up={href(outOf(route, flat)!)} />}
      {Dialog && <Dialog />}
      {openSim && <SimOverlay id={openSim} />}
      <p className="sr-only" aria-live="polite">{place}</p>
    </div>
  )
}

const Tool = ({ icon, label, title, onClick }: { icon: IconName; label: string; title?: string; onClick: () => void }) => (
  <button aria-label={label} title={title ?? label} onClick={onClick}><Icon name={icon} /><span>{label}</span></button>
)
