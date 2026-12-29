import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { TOPICS } from '../data/curriculum'
import { GOAL_IDEAS, titleOf, type Gap, type NextStep } from '../lib/insights'
import { routeTo } from '../lib/knowledge'
import { useStore } from '../lib/store'
import { Dialog } from './Dialog'
import { Icon } from './Icon'
import { Legend, Skyline, TopicLink, useInsights } from './Status'
import { setView } from './view'

const SHORT = 6
const topics = (n: number) => `${n} ${n === 1 ? 'topic' : 'topics'}`

function why({ supports }: Gap): string {
  const [a, b, ...rest] = supports.map(titleOf)
  if (!b) return `${a} rests on it`
  return rest.length ? `${a}, ${b} and ${rest.length} more rest on it` : `${a} and ${b} rest on it`
}

export const GapList = ({ gaps }: { gaps: Gap[] }) => (
  <ul className="alike">{gaps.map((g) => <li key={g.id}><TopicLink id={g.id} note={why(g)} /></li>)}</ul>
)

export const NextList = ({ next }: { next: NextStep[] }) => (
  <ul className="alike">{next.map((n) => <li key={n.id}><TopicLink id={n.id} elsewhere note={n.opens ? `Leads on to ${topics(n.opens)}` : undefined} /></li>)}</ul>
)

export function MyMap() {
  const { status, gaps, next, rusty, solid } = useInsights()
  const started = rusty + solid > 0
  const goal = useStore((s) => s.goal)
  const goalHeading = useRef<HTMLHeadingElement>(null)
  const shownGoal = useRef(goal)
  useEffect(() => {
    // Setting or dropping a goal replaces the button that did it
    if (shownGoal.current !== goal) goalHeading.current!.focus()
    shownGoal.current = goal
  }, [goal])
  return (
    <Dialog label="My map" className="my-map" onClose={() => setView(null)}>
      <header className="dialog-head">
        <div>
          <h1 tabIndex={-1} data-autofocus>My map</h1>
          <p>{started ? `${rusty + solid} of ${topics(TOPICS.length)} seen: ${rusty} rusty, ${solid} solid.` : 'Nothing marked yet.'}</p>
        </div>
        {started && <button className="button" onClick={() => setView('welcome')}>Add courses</button>}
        <CloseButton />
      </header>
      <div className="dialog-body">
        {started ? <><Skyline status={status} /><Legend /></> : (
          <section className="start">
            <h2>Start with what you studied</h2>
            <p>
              Tick the courses you took and this page fills in: the gaps beneath them, and the topics you are ready for.
              You can also open any planet and mark it rusty or solid yourself, or take its quiz.
            </p>
            <button className="button primary" onClick={() => setView('welcome')}>Pick the courses I took</button>
          </section>
        )}
        <div className="columns">
          {goal && <GoalRoute key={goal} goal={goal} heading={goalHeading} />}
          {started && (
            <>
              <section>
                <h2>Gaps <span className="count">{gaps.length}</span></h2>
                <p>{gaps.length ? 'New to you, though something you studied rests on them.' : 'None. Everything beneath what you studied is covered.'}</p>
                <Capped items={gaps} render={(g) => <GapList gaps={g} />} />
              </section>
              <section>
                <h2>Ready to learn <span className="count">{next.length}</span></h2>
                <p>{next.length ? 'You have already seen everything these need.' : gaps.length ? 'Fill a gap or two and new topics will appear here.' : 'Nothing left. You have seen the whole map.'}</p>
                <Capped items={next} render={(n) => <NextList next={n} />} />
              </section>
            </>
          )}
          {!goal && <GoalIdeas heading={goalHeading} />}
        </div>
      </div>
    </Dialog>
  )
}

function Capped<T>({ items, render }: { items: T[]; render: (items: T[]) => ReactNode }) {
  const [all, setAll] = useState(false)
  if (!items.length) return null
  return (
    <>
      {render(all ? items : items.slice(0, SHORT))}
      {items.length > SHORT && <button className="button" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${items.length}`}</button>}
    </>
  )
}

type Heading = React.RefObject<HTMLHeadingElement | null>

function GoalIdeas({ heading }: { heading: Heading }) {
  const marks = useStore((s) => s.marks)
  const { setGoal } = useStore.getState()
  return (
    <section>
      <h2 ref={heading} tabIndex={-1}>Pick a goal</h2>
      <p>Get every step from here to there, in order. Any planet can be a goal, or start with one of these.</p>
      <ul className="ideas">
        {GOAL_IDEAS.map((g) => (
          <li key={g.topic}>
            <button className="idea" onClick={() => setGoal(g.topic)}><Icon name="flag" /><span>{g.title}<small>{topics(routeTo(g.topic, marks).length)} to go</small></span></button>
          </li>
        ))}
      </ul>
    </section>
  )
}

function GoalRoute({ goal, heading }: { goal: string; heading: Heading }) {
  const marks = useStore((s) => s.marks)
  const { setMark, setGoal } = useStore.getState()
  // Fixed while this is open, so a step you tick stays put and can be unticked
  const [steps] = useState(() => routeTo(goal, marks))
  const left = useMemo(() => steps.filter((id) => !marks[id]), [steps, marks])
  return (
    <section className="goal">
      <h2 ref={heading} tabIndex={-1}><Icon name="flag" />{titleOf(goal)}</h2>
      <p role="status">{left.length ? `${topics(left.length)} to go. Next: ${titleOf(left[0])}.` : 'You have seen every step, and the goal itself.'}</p>
      <Capped items={steps} render={(ids) => (
        <ol className="thread route">
          {ids.map((id) => (
            <li key={id}>
              <label className="tick"><input type="checkbox" checked={!!marks[id]} aria-label={`${titleOf(id)}: learned`} onChange={(e) => setMark(id, e.target.checked ? 'rusty' : 'new')} /></label>
              <TopicLink id={id} elsewhere />
            </li>
          ))}
        </ol>
      )} />
      <p className="hint">Ticking a step marks it rusty. Its quiz can make it solid.</p>
      <button className="button" onClick={() => setGoal(null)}>Choose another goal</button>
    </section>
  )
}

export const CloseButton = () => (
  <button className="icon-button" aria-label="Close" onClick={() => setView(null)}><Icon name="close" /></button>
)
