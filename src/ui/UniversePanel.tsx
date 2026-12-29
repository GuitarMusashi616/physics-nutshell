import { GALAXIES, TOPICS } from '../data/curriculum'
import { titleOf } from '../lib/insights'
import { routeTo } from '../lib/knowledge'
import { href } from '../lib/route'
import { useStore } from '../lib/store'
import { Icon } from './Icon'
import { Legend, ProgressString, tone, useInsights } from './Status'
import { setView, usePlaceHeading } from './view'

export function UniversePanel() {
  const { gaps, next, rusty, solid } = useInsights()
  const goal = useStore((s) => s.goal)
  const steps = useStore((s) => (s.goal ? routeTo(s.goal, s.marks).filter((id) => !s.marks[id]).length : 0))
  const heading = usePlaceHeading('universe')
  const seen = rusty + solid
  return (
    <aside className="universe-panel glass" aria-label="Your progress">
      <h1 ref={heading} tabIndex={-1}>{seen ? `${seen} of ${TOPICS.length} topics seen` : `${GALAXIES.length} galaxies, ${TOPICS.length} topics`}</h1>
      {seen ? (
        <button className="text-button" onClick={() => setView('my-map')}>{gaps.length} {gaps.length === 1 ? 'gap' : 'gaps'} to fill, {next.length} ready to learn</button>
      ) : (
        <button className="text-button" onClick={() => setView('welcome')}>Pick the courses you took to find your gaps</button>
      )}
      {goal && <button className="text-button" onClick={() => setView('my-map')}><Icon name="flag" />{titleOf(goal)}: {steps ? `${steps} to go` : 'reached'}</button>}
      <Legend />
      <details className="galaxy-list">
        <summary>All galaxies</summary>
        <ol>
          {GALAXIES.map((g) => (
            <li key={g.id} style={tone(g)}><a href={href({ level: 'galaxy', galaxy: g.id })}><span>{g.title}</span><ProgressString galaxy={g} /></a></li>
          ))}
        </ol>
      </details>
    </aside>
  )
}
