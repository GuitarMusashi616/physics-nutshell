import { useTopicContent } from '../content'
import { topicById } from '../data/curriculum'
import { dependentsOf } from '../lib/graph'
import type { Mark } from '../lib/knowledge'
import { topicHref } from '../lib/route'
import { useStore } from '../lib/store'
import { simsForTopic } from '../sims'
import { Rich, Tex } from './Tex'

const MARKS: { value: Mark; label: string }[] = [
  { value: 'new', label: 'New to me' }, { value: 'rusty', label: 'Rusty' }, { value: 'solid', label: 'Solid' },
]

export function TopicPanel({ id }: { id: string }) {
  const topic = topicById.get(id)!
  const content = useTopicContent(id)
  const mark = useStore((s) => s.marks[id] ?? 'new')
  const { setMark, setOpenSim } = useStore.getState()
  return (
    <aside className="panel" aria-label={topic.title}>
      <h1>{topic.title}</h1>
      {content && <p className="hook"><Rich text={content.hook} /></p>}
      <div className="marks" role="group" aria-label="How well you know this">
        {MARKS.map((m) => <button key={m.value} aria-pressed={m.value === mark} onClick={() => setMark(id, m.value)}>{m.label}</button>)}
      </div>
      {simsForTopic(id).map((s) => <button key={s.id} className="primary" onClick={() => setOpenSim(s.id)}>Play: {s.title}</button>)}
      {content === null && <p>Notes for this topic have not been written yet.</p>}
      {content && (
        <>
          <p><Rich text={content.summary} /></p>
          {content.equations.map((e) => <div key={e.tex}><Tex block tex={e.tex} /><small><Rich text={e.label} /></small></div>)}
          {content.concepts.map((c) => <section key={c.title}><h2><Rich text={c.title} /></h2><p><Rich text={c.body} /></p></section>)}
        </>
      )}
      <Links title="Builds on" ids={topic.prereqs} />
      <Links title="Leads to" ids={dependentsOf.get(id) ?? []} />
    </aside>
  )
}

function Links({ title, ids }: { title: string; ids: string[] }) {
  if (!ids.length) return null
  return <section><h2>{title}</h2><ul>{ids.map((t) => <li key={t}><a href={topicHref(t)}>{topicById.get(t)!.title}</a></li>)}</ul></section>
}
