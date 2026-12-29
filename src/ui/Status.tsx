import type { CSSProperties, ReactNode } from 'react'
import { GALAXIES, galaxyById, topicById } from '../data/curriculum'
import type { Galaxy, Tier } from '../data/types'
import { insightsFor, titleOf, type Status } from '../lib/insights'
import { topicHref } from '../lib/route'
import { useStore } from '../lib/store'
import { simsForTopic } from '../sims'
import { Icon } from './Icon'

export const STATUS: Record<Status, { word: string; meaning: string }> = {
  solid: { word: 'Solid', meaning: 'you could use it today' },
  rusty: { word: 'Rusty', meaning: 'you learned it once' },
  gap: { word: 'Gap', meaning: 'new to you, but something you studied rests on it' },
  ready: { word: 'Ready', meaning: 'new to you, and you have what it needs' },
  new: { word: 'New', meaning: 'not studied yet' },
}

export const useInsights = () => insightsFor(useStore((s) => s.marks))

/** Each status has its own shape, so colour is never the only sign. */
export function Glyph({ status }: { status: Status }) {
  return (
    <svg className={`glyph is-${status}`} viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      {status === 'solid' && <><circle cx="10" cy="10" r="4.6" fill="currentColor" stroke="none" /><path d="M10 1.4v1.8M10 16.8v1.8M1.4 10h1.8M16.8 10h1.8M3.9 3.9l1.3 1.3M14.8 14.8l1.3 1.3M16.1 3.9l-1.3 1.3M5.2 14.8l-1.3 1.3" /></>}
      {status === 'rusty' && <><circle cx="10" cy="10" r="6.2" /><path d="M10 3.8a6.2 6.2 0 0 0 0 12.4Z" fill="currentColor" stroke="none" /></>}
      {status === 'gap' && <><circle cx="10" cy="10" r="7.4" strokeDasharray="3.3 2.51" /><path d="M10 6.4v4.2M10 13.5v.01" strokeWidth="2" /></>}
      {status === 'ready' && <><circle cx="10" cy="10" r="6.2" /><circle cx="10" cy="10" r="2" fill="currentColor" stroke="none" /></>}
      {status === 'new' && <circle cx="10" cy="10" r="5" strokeWidth="1.4" />}
    </svg>
  )
}

/** The panel takes the light of the galaxy you are near. */
export const tone = (g?: Galaxy) => (g ? { '--g1': g.colors[0], '--g2': g.colors[1] } : {}) as CSSProperties

export function TopicLink({ id, note, elsewhere }: { id: string; note?: ReactNode; /** Name its galaxy */ elsewhere?: boolean }) {
  const status = useInsights().status(id)
  const hot = useStore((s) => s.hovered === id)
  const { setHovered } = useStore.getState()
  const hasSim = simsForTopic(id).length > 0
  return (
    <a className="topic-link" href={topicHref(id)} data-hot={hot || undefined}
      onPointerEnter={() => setHovered(id)} onPointerLeave={() => setHovered(null)} onClick={() => setHovered(null)}>
      <Glyph status={status} />
      <span className="topic-name">
        {titleOf(id)}
        {hasSim && <span className="has-sim" title="Has a simulation"><Icon name="play" /><span className="sr-only">, has a simulation</span></span>}
        {elsewhere && <small>{galaxyById.get(topicById.get(id)!.galaxy)!.title}</small>}
        {note && <small>{note}</small>}
      </span>
      <span className="topic-word">{STATUS[status].word}</span>
    </a>
  )
}

/** Topics on their string, in order. */
export function Thread({ ids, columns = 1 }: { ids: string[]; columns?: number }) {
  const rows = Math.ceil(ids.length / columns)
  return (
    <ol className="thread" style={{ '--rows': rows } as CSSProperties}>
      {ids.map((id, i) => <li key={id} data-turn={(i + 1) % rows === 0 || undefined}><TopicLink id={id} /></li>)}
    </ol>
  )
}

/** One glyph per topic: a galaxy's progress at a glance. */
export function ProgressString({ galaxy }: { galaxy: Galaxy }) {
  const { status } = useInsights()
  const seen = galaxy.topics.filter((t) => ['rusty', 'solid'].includes(status(t.id))).length
  return (
    <span className="progress-string">
      <span aria-hidden="true">{galaxy.topics.map((t) => <Glyph key={t.id} status={status(t.id)} />)}</span>
      <span className="progress-count">{seen} of {galaxy.topics.length} seen</span>
    </span>
  )
}

export const TIERS: { tier: Tier; title: string; note: string }[] = [
  { tier: 'foundation', title: 'Foundations', note: 'AP and high school' },
  { tier: 'core', title: 'Core', note: 'First two college years' },
  { tier: 'advanced', title: 'Advanced', note: 'Upper division' },
  { tier: 'frontier', title: 'Frontier', note: 'Senior electives and beginning graduate work' },
]

/** Every topic there is, one column per galaxy, first course on the left. */
export function Skyline({ status }: { status: (id: string) => Status }) {
  return (
    <div className="skyline" aria-hidden="true">
      {TIERS.map(({ tier, title }) => {
        const galaxies = GALAXIES.filter((g) => g.tier === tier)
        return (
          <div key={tier} style={{ flexGrow: galaxies.length }}>
            {galaxies.map((g) => (
              <span key={g.id} title={g.title} style={tone(g)}>{g.topics.map((t) => <Glyph key={t.id} status={status(t.id)} />)}</span>
            ))}
            <b>{title}</b>
          </div>
        )
      })}
    </div>
  )
}

export function Legend() {
  return (
    <ul className="legend">
      {(Object.keys(STATUS) as Status[]).map((s) => (
        <li key={s}><Glyph status={s} /><span><b>{STATUS[s].word}</b><span className="legend-meaning"> {STATUS[s].meaning}</span></span></li>
      ))}
    </ul>
  )
}
