import { useEffect, useMemo, useRef, useState } from 'react'
import { GALAXIES, TOPICS } from '../data/curriculum'
import { COURSE_GROUPS, withCourses } from '../lib/courses'
import { insightsFor, titleOf } from '../lib/insights'
import { useStore } from '../lib/store'
import { Dialog } from './Dialog'
import { GapList, NextList } from './MyMap'
import { Legend, Skyline } from './Status'
import { setView } from './view'

type Step = 'welcome' | 'courses' | 'result'

export function Onboarding() {
  const { onboarded, setOnboarded, replaceMarks } = useStore.getState()
  // Reopened from settings or My map: they know what this is
  const [step, setStep] = useState<Step>(onboarded ? 'courses' : 'welcome')
  // Going back and changing the ticks starts again from the marks as they were
  const [before] = useState(() => useStore.getState().marks)
  const [picked, setPicked] = useState<ReadonlySet<string>>(new Set())
  const preview = useMemo(() => withCourses(before, picked), [before, picked])
  const seen = Object.keys(preview).length

  const close = () => { setOnboarded(true); setView(null) }
  const toggle = (id: string) => setPicked((p) => {
    const next = new Set(p)
    if (!next.delete(id)) next.add(id)
    return next
  })
  const finish = () => { replaceMarks(preview); setStep('result') }

  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { heading.current?.focus() }, [step])

  return (
    <Dialog label="Welcome to Physics Nutshell" className={`onboarding step-${step}`} onClose={close}>
      {step === 'welcome' && (
        <div className="welcome">
          <PlanetString />
          <h1 ref={heading} tabIndex={-1}>All of physics, on one map</h1>
          <p>
            Each galaxy is a course. Each planet in it is a topic, and there are {TOPICS.length}, from high-school
            mechanics to open questions in research, in an order you could learn them.
          </p>
          <p>Tell the map what you once studied. It will show you the holes underneath, and what you are ready to learn next.</p>
          <div className="actions">
            <button className="button primary" onClick={() => setStep('courses')}>Pick the courses I took</button>
            <button className="button" onClick={close}>Just look around</button>
          </div>
          <small>Takes a minute. Your progress stays in this browser, with no account.</small>
        </div>
      )}
      {step === 'courses' && (
        <>
          <header className="dialog-head">
            <div>
              <h1 ref={heading} tabIndex={-1}>Which of these have you taken?</h1>
              <p>Count courses you have half forgotten. Their topics start as rusty, not solid.</p>
            </div>
          </header>
          <div className="dialog-body"><div className="courses">
            {COURSE_GROUPS.map((g) => (
              <fieldset key={g.title}>
                <legend>{g.title}</legend>
                {g.courses.map((c) => (
                  <label key={c.id} className="course">
                    <input type="checkbox" checked={picked.has(c.id)} onChange={() => toggle(c.id)} />
                    <span>{c.title}{c.note && <small>{c.note}</small>}</span>
                  </label>
                ))}
              </fieldset>
            ))}
          </div></div>
          <footer className="dialog-foot">
            <p role="status">{seen} of {TOPICS.length} topics seen</p>
            <button className="button" onClick={close}>{onboarded ? 'Cancel' : 'Skip'}</button>
            <button className="button primary" onClick={finish} disabled={!picked.size}>Show my map</button>
          </footer>
        </>
      )}
      {step === 'result' && <Result heading={heading} onBack={() => setStep('courses')} onClose={close} />}
    </Dialog>
  )
}

/** The galaxies in order, as planets on their string. */
function PlanetString() {
  const at = GALAXIES.map((g, i) => ({ g, x: 8 + i * 24, y: 62 + Math.sin(i * 0.62) * 24, r: 5 + ((i * 7) % 5) * 1.4 }))
  return (
    <svg className="planet-string" viewBox="0 0 520 124" aria-hidden="true">
      <polyline points={at.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      {at.map(({ g, x, y, r }) => <g key={g.id}><circle cx={x} cy={y} r={r} fill={g.colors[1]} /><circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.45} fill={g.colors[0]} opacity="0.75" /></g>)}
    </svg>
  )
}

function Result({ heading, onBack, onClose }: { heading: React.RefObject<HTMLHeadingElement | null>; onBack: () => void; onClose: () => void }) {
  const marks = useStore((s) => s.marks)
  const { status, gaps, next } = insightsFor(marks)
  const seen = Object.keys(marks).length
  const touched = GALAXIES.filter((g) => g.topics.some((t) => marks[t.id])).length
  return (
    <>
      <div className="dialog-body result">
        <h1 ref={heading} tabIndex={-1}>You have seen {seen} of {TOPICS.length} topics</h1>
        <p>They are spread over {touched} of {GALAXIES.length} galaxies. Each column below is one galaxy, from first courses on the left to research on the right.</p>
        <Skyline status={status} />
        <Legend />
        <div className="columns">
          <section>
            <h2>{gaps.length > 3 ? `The biggest of your ${gaps.length} gaps` : gaps.length ? 'Your gaps' : 'No gaps'}</h2>
            {gaps.length ? <GapList gaps={gaps.slice(0, 3)} /> : <p>Everything beneath the topics you studied is covered too.</p>}
          </section>
          <section>
            <h2>What you can learn next</h2>
            {next.length ? <NextList next={next.slice(0, 3)} /> : <p>{gaps.length ? `Start with the gaps. ${titleOf(gaps[0].id)} comes first.` : 'You have seen the whole map.'}</p>}
          </section>
        </div>
      </div>
      <footer className="dialog-foot">
        <p>Open My map at any time to see the full lists.</p>
        <button className="button" onClick={onBack}>Back</button>
        <button className="button primary" onClick={onClose}>Explore the map</button>
      </footer>
    </>
  )
}
