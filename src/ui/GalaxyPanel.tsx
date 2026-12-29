import { galaxyById } from '../data/curriculum'
import type { Galaxy } from '../data/types'
import { neighbourGalaxies } from '../lib/graph'
import { href } from '../lib/route'
import { Icon } from './Icon'
import { ProgressString, Thread } from './Status'
import { usePlaceHeading } from './view'

/** Low and wide: the string of planets crosses the middle of the screen. */
export function GalaxyPanel({ id }: { id: string }) {
  const galaxy = galaxyById.get(id)!
  const { prev, next } = neighbourGalaxies(id)
  const heading = usePlaceHeading(id)
  return (
    <aside className="galaxy-panel glass" aria-label={galaxy.title}>
      <div className="galaxy-about">
        <h1 ref={heading} tabIndex={-1}>{galaxy.title}</h1>
        <p>{galaxy.subtitle}</p>
        <ProgressString galaxy={galaxy} />
        <nav aria-label="Nearby galaxies">
          {prev && <a className="icon-button" href={href({ level: 'galaxy', galaxy: prev })} aria-label={`Previous galaxy: ${galaxyById.get(prev)!.title}`} title={galaxyById.get(prev)!.title}><Icon name="left" /></a>}
          {next && <a className="icon-button" href={href({ level: 'galaxy', galaxy: next })} aria-label={`Next galaxy: ${galaxyById.get(next)!.title}`} title={galaxyById.get(next)!.title}><Icon name="right" /></a>}
        </nav>
      </div>
      <Thread ids={galaxy.topics.map((t) => t.id)} columns={3} />
      <div className="galaxy-study"><StudyList galaxy={galaxy} /></div>
    </aside>
  )
}

export function StudyList({ galaxy }: { galaxy: Galaxy }) {
  return (
    <>
      <div><h2>Courses that teach it</h2><ul>{galaxy.courses.map((c) => <li key={c}>{c}</li>)}</ul></div>
      <div><h2>Textbooks</h2><ul>{galaxy.textbooks.map((b) => <li key={b}>{b}</li>)}</ul></div>
    </>
  )
}
