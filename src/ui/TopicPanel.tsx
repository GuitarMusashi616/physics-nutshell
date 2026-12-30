import { useEffect, useRef, useState } from 'react'
import { useTopicContent } from '../content'
import { galaxyById, topicById } from '../data/curriculum'
import type { TopicContent } from '../data/types'
import { dependentsOf, neighbours } from '../lib/graph'
import { titleOf } from '../lib/insights'
import { routeTo, type Mark } from '../lib/knowledge'
import { topicHref } from '../lib/route'
import { useStore } from '../lib/store'
import { simsForTopic } from '../sims'
import { StudyList } from './GalaxyPanel'
import { Icon } from './Icon'
import { Videos } from './Videos'
import { Quiz } from './Quiz'
import { Glyph, TopicLink } from './Status'
import { Rich, Tex } from './Tex'
import { setView, usePlaceHeading, useView } from './view'

const MARKS: { value: Mark; label: string }[] = [
  { value: 'new', label: 'New' }, { value: 'rusty', label: 'Rusty' }, { value: 'solid', label: 'Solid' },
]
const TABS = [{ id: 'learn', label: 'Learn' }, { id: 'video', label: 'Video' }, { id: 'quiz', label: 'Quiz' }, { id: 'links', label: 'Connections' }] as const
type Tab = (typeof TABS)[number]['id']

/** `up` is where closing leads. */
export function TopicPanel({ id, up }: { id: string; up: string }) {
  const topic = topicById.get(id)!
  const galaxy = galaxyById.get(topic.galaxy)!
  const content = useTopicContent(id)
  const tall = useView((s) => s.tall)
  const [tab, setTab] = useState<Tab>('learn')
  const heading = usePlaceHeading(id)
  const body = useRef<HTMLDivElement>(null)
  const { prev, next } = neighbours(id)
  const show = (t: Tab) => { setTab(t); body.current!.scrollTop = 0 }

  const onTabKey = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const to = TABS[(TABS.findIndex((t) => t.id === tab) + step + TABS.length) % TABS.length].id
    show(to)
    document.getElementById(`tab-${to}`)!.focus()
  }

  return (
    <aside className="topic-panel glass" aria-label={topic.title} data-tall={tall || undefined}>
      <header className="topic-head">
        <p>Topic {galaxy.topics.indexOf(topic) + 1} of {galaxy.topics.length}</p>
        <GoalToggle id={id} />
        <button className="icon-button grow" aria-expanded={tall} aria-label="Full-height panel" onClick={() => useView.setState({ tall: !tall })}><Icon name={tall ? 'down' : 'up'} /></button>
        <a className="icon-button" href={up} aria-label={`Close ${topic.title}`}><Icon name="close" /></a>
      </header>
      <div className="topic-body" ref={body}>
        <div className="topic-title">
          <h1 ref={heading} tabIndex={-1}>{topic.title}</h1>
          {content && <p className="hook"><Rich text={content.hook} /></p>}
          <MarkControl id={id} />
        </div>
        <div className="tabs" role="tablist" aria-label="About this topic" onKeyDown={onTabKey}>
          {TABS.map((t) => (
            <button key={t.id} id={`tab-${t.id}`} role="tab" aria-selected={t.id === tab} aria-controls={`pane-${t.id}`} tabIndex={t.id === tab ? 0 : -1} onClick={() => show(t.id)}>{t.label}</button>
          ))}
        </div>
        <div role="tabpanel" id="pane-learn" aria-labelledby="tab-learn" hidden={tab !== 'learn'}><Learn id={id} content={content} /></div>
        <div role="tabpanel" id="pane-video" aria-labelledby="tab-video" hidden={tab !== 'video'}>
          {tab === 'video' && <Videos id={id} />}
        </div>
        {/* Stays mounted, so looking something up in the notes does not lose your answers */}
        <div role="tabpanel" id="pane-quiz" aria-labelledby="tab-quiz" hidden={tab !== 'quiz'}>
          {content ? <Quiz id={id} questions={content.quiz} onReview={() => show('learn')} /> : <Unwritten content={content} what="quiz" />}
        </div>
        <div role="tabpanel" id="pane-links" aria-labelledby="tab-links" hidden={tab !== 'links'}>
          <Links title="Builds on" ids={topic.prereqs} none="Nothing. You can start here." />
          <Links title="Leads to" ids={dependentsOf.get(id)!} none="Nothing further on this map." />
          {content && <p><Rich text={content.leadsTo} /></p>}
          <section className="study"><StudyList galaxy={galaxy} /></section>
        </div>
      </div>
      <nav className="topic-foot" aria-label="Along the string">
        {prev && <a href={topicHref(prev)} rel="prev"><Icon name="left" /><span><span className="sr-only">Previous: </span>{titleOf(prev)}</span></a>}
        {next && <a href={topicHref(next)} rel="next"><span><span className="sr-only">Next: </span>{titleOf(next)}</span><Icon name="right" /></a>}
      </nav>
    </aside>
  )
}

function MarkControl({ id }: { id: string }) {
  const mark = useStore((s) => s.marks[id] ?? 'new')
  return (
    <div className="marks" role="group" aria-label="How well you know this">
      {MARKS.map((m) => (
        <button key={m.value} aria-pressed={m.value === mark} onClick={() => useStore.getState().setMark(id, m.value)}><Glyph status={m.value} />{m.label}</button>
      ))}
    </div>
  )
}

function GoalToggle({ id }: { id: string }) {
  const goal = useStore((s) => s.goal) === id
  return <button className="text-button" onClick={() => useStore.getState().setGoal(goal ? null : id)}><Icon name="flag" />{goal ? 'Clear goal' : 'Set as goal'}</button>
}

/** Where this topic stands on the way to the goal, if it does. */
function GoalNote({ id }: { id: string }) {
  const goal = useStore((s) => s.goal)
  const marks = useStore((s) => s.marks)
  const route = goal ? routeTo(goal, marks) : []
  if (!route.includes(id)) return null
  const before = route.length - 1
  return (
    <p className="goal-note" role="status">
      {goal !== id ? `A step towards your goal, ${titleOf(goal!)}. ` : before ? `This is your goal, with ${before} ${before === 1 ? 'topic' : 'topics'} before it. ` : 'This is your goal, and you are ready for it. '}
      <button className="text-button" onClick={() => setView('my-map')}>See the route</button>
    </p>
  )
}

const Unwritten = ({ content, what }: { content: TopicContent | null | undefined; what: string }) =>
  content === null ? <p>The {what} for this topic {what === 'notes' ? 'have' : 'has'} not been written yet.</p> : <p>Loading…</p>

function Learn({ id, content }: { id: string; content: TopicContent | null | undefined }) {
  const marks = useStore((s) => s.marks)
  const missing = marks[id] ? [] : topicById.get(id)!.prereqs.filter((p) => !marks[p])
  const sims = simsForTopic(id)
  return (
    <>
      <GoalNote id={id} />
      {missing.length > 0 && Object.keys(marks).length > 0 && (
        <p className="missing">Easier after {missing.map((p, i) => <span key={p}>{i > 0 && (i === missing.length - 1 ? ' and ' : ', ')}<a href={topicHref(p)}>{titleOf(p)}</a></span>)}, which {missing.length > 1 ? 'are' : 'is'} new to you.</p>
      )}
      {content ? <p><Rich text={content.summary} /></p> : <Unwritten content={content} what="notes" />}
      {sims.map((s) => (
        <button key={s.id} className="sim-launch" onClick={() => useStore.getState().setOpenSim(s.id)}>
          <Icon name="play" /><span>{s.title}<small>{s.tagline}</small></span>
        </button>
      ))}
      {content && (
        <>
          <section>
            <h2>Key equations</h2>
            {content.equations.map((e) => <Equation key={e.tex} {...e} />)}
          </section>
          <section>
            <h2>Key ideas</h2>
            {content.concepts.map((c, i) => (
              <details key={c.title} className="concept" open={i === 0}><summary><span><Rich text={c.title} /></span></summary><p><Rich text={c.body} /></p></details>
            ))}
          </section>
          <section className="misconception">
            <h2>Easy to get wrong</h2>
            <p><Rich text={content.misconception} /></p>
          </section>
        </>
      )}
    </>
  )
}

function Equation({ tex, label, vars }: TopicContent['equations'][number]) {
  const box = useRef<HTMLDivElement>(null)
  const [wide, setWide] = useState(false)
  useEffect(() => {
    const el = box.current!
    const o = new ResizeObserver(() => setWide(el.scrollWidth > el.clientWidth + 1))
    o.observe(el)
    return () => o.disconnect()
  }, [])
  return (
    <figure className="equation">
      <figcaption><Rich text={label} /></figcaption>
      {/* Reachable by keyboard only when there is something to scroll to */}
      <div ref={box} className="equation-box" {...(wide && { tabIndex: 0, role: 'group', 'aria-label': 'Equation, scrolls sideways' })}><Tex block tex={tex} /></div>
      {vars && <p><Rich text={vars} /></p>}
    </figure>
  )
}

function Links({ title, ids, none }: { title: string; ids: string[]; none: string }) {
  return (
    <section>
      <h2>{title}</h2>
      {ids.length ? <ul>{ids.map((t) => <li key={t}><TopicLink id={t} elsewhere /></li>)}</ul> : <p>{none}</p>}
    </section>
  )
}
