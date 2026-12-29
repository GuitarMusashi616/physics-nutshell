import { useEffect, useRef, useState } from 'react'
import { GALAXIES } from '../data/curriculum'
import type { Galaxy } from '../data/types'
import type { Mark, Marks } from '../lib/knowledge'
import { href, topicHref, useRoute } from '../lib/route'
import { useStore } from '../lib/store'
import { StudyList } from './GalaxyPanel'
import { Legend, ProgressString, Thread, TIERS, tone } from './Status'
import { usePlaceHeading, useView } from './view'

/** The whole map as a page. Works without WebGL. */
export function Outline() {
  const route = useRoute()
  const canFly = useView((s) => s.canFly)
  const heading = usePlaceHeading('outline')
  const root = useRef<HTMLElement>(null)
  const lastTopic = useRef<string | null>(null)
  const galaxy = route.level === 'galaxy' ? route.galaxy : null
  const topic = route.level === 'topic' ? route.topic : null

  useEffect(() => {
    if (galaxy) {
      const h = root.current!.querySelector<HTMLElement>(`#outline-${galaxy}`)!
      h.scrollIntoView({ block: 'start' })
      h.focus({ preventScroll: true })
    } else if (!topic && lastTopic.current) {
      // Back from a topic: return to its place in the list
      root.current!.querySelector<HTMLElement>(`a[href="${topicHref(lastTopic.current)}"]`)?.focus()
    }
    lastTopic.current = topic
  }, [galaxy, topic])

  return (
    <main ref={root} className="outline" data-beside={topic ? 'panel' : undefined}>
      <h1 ref={heading} tabIndex={-1}>Everything on the map</h1>
      {!canFly && <p role="status">The 3D map needs WebGL, which is not available in this browser. Everything on it is here too.</p>}
      <p>Top to bottom is an order you could learn it in.</p>
      <Legend />
      {TIERS.map(({ tier, title, note }) => (
        <section key={tier} className="tier">
          <h2>{title} <small>{note}</small></h2>
          <div className="tier-galaxies">
            {GALAXIES.filter((g) => g.tier === tier).map((g) => <GalaxySection key={g.id} galaxy={g} />)}
          </div>
        </section>
      ))}
    </main>
  )
}

function GalaxySection({ galaxy }: { galaxy: Galaxy }) {
  const [undo, setUndo] = useState<{ before: Marks; text: string } | null>(null)
  const summary = useRef<HTMLElement>(null)
  const { setMark, setMarks } = useStore.getState()
  const ids = galaxy.topics.map((t) => t.id)

  const markAll = (mark: Mark, text: string) => {
    const before = useStore.getState().marks
    // Rusty is for topics not seen yet. It must not take solid ones down.
    setMarks(mark === 'rusty' ? ids.filter((id) => !before[id]) : ids, mark)
    setUndo({ before, text })
  }
  const undoMarks = () => {
    ids.forEach((id) => setMark(id, undo!.before[id] ?? 'new'))
    setUndo(null)
    summary.current!.focus()
  }
  return (
    <section className="outline-galaxy" style={tone(galaxy)} aria-labelledby={`outline-${galaxy.id}`}>
      <h3 id={`outline-${galaxy.id}`} tabIndex={-1}><a href={href({ level: 'galaxy', galaxy: galaxy.id })}>{galaxy.title}</a></h3>
      <p>{galaxy.subtitle}</p>
      <ProgressString galaxy={galaxy} />
      <Thread ids={ids} />
      <details>
        <summary ref={summary}>Mark all, courses and books<span className="sr-only"> for {galaxy.title}</span></summary>
        <div className="actions">
          <button className="button" onClick={() => markAll('rusty', 'Unseen topics are now rusty.')}>Unseen to rusty</button>
          <button className="button" onClick={() => markAll('solid', 'All solid.')}>All solid</button>
          <button className="button" onClick={() => markAll('new', 'Marks cleared.')}>Clear marks</button>
        </div>
        <p role="status">{undo && <>{undo.text} <button className="text-button" onClick={undoMarks}>Undo</button></>}</p>
        <StudyList galaxy={galaxy} />
      </details>
    </section>
  )
}
