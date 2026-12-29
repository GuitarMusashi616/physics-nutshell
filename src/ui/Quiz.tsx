import { useEffect, useRef, useState } from 'react'
import type { QuizQuestion } from '../data/types'
import { suggestMark } from '../lib/insights'
import { useStore } from '../lib/store'
import { Icon } from './Icon'
import { Glyph, STATUS } from './Status'
import { Rich } from './Tex'

/** One question at a time. The score only suggests a mark, the user decides. */
export function Quiz({ id, questions, onReview }: { id: string; questions: QuizQuestion[]; onReview: () => void }) {
  const [answers, setAnswers] = useState<number[]>([])
  const [at, setAt] = useState(0)
  const heading = useRef<HTMLHeadingElement>(null)
  const started = useRef(false)
  useEffect(() => { if (started.current) heading.current!.focus() }, [at])

  const picked = answers[at]
  const answered = picked !== undefined
  const feedback = useRef<HTMLDivElement>(null)
  useEffect(() => { if (answered) feedback.current?.scrollIntoView({ block: 'nearest' }) }, [answered])

  const move = (to: number) => { started.current = true; setAt(to) }
  const retry = () => { setAnswers([]); move(0) }

  if (at === questions.length) {
    const right = questions.filter((q, i) => q.answer === answers[i]).length
    return <Score id={id} right={right} total={questions.length} heading={heading} onRetry={retry} onReview={onReview} />
  }
  const q = questions[at]
  return (
    <div className="quiz">
      <p className="quiz-count">Question {at + 1} of {questions.length}</p>
      <h2 ref={heading} tabIndex={-1}><Rich text={q.q} /></h2>
      <ul>
        {q.choices.map((c, i) => {
          const verdict = !answered ? null : i === q.answer ? 'right' : i === picked ? 'wrong' : null
          return (
            <li key={c}>
              {/* aria-disabled keeps keyboard focus where it is after answering */}
              <button className="choice" data-verdict={verdict} aria-disabled={answered} onClick={() => { if (!answered) setAnswers([...answers, i]) }}>
                <span><Rich text={c} /></span>
                {verdict && <><Icon name={verdict === 'right' ? 'check' : 'close'} /><span className="sr-only">{verdict === 'right' ? ', the right answer' : ', your answer'}</span></>}
              </button>
            </li>
          )
        })}
      </ul>
      <div className="feedback" ref={feedback}>
        <div role="status">{answered && <p><b>{picked === q.answer ? 'Right.' : 'Not quite.'}</b> <Rich text={q.why} /></p>}</div>
        {answered && <button className="button primary" onClick={() => move(at + 1)}>{at + 1 < questions.length ? 'Next question' : 'See how you did'}</button>}
      </div>
    </div>
  )
}

function Score({ id, right, total, heading, onRetry, onReview }: {
  id: string; right: number; total: number; heading: React.RefObject<HTMLHeadingElement | null>; onRetry: () => void; onReview: () => void
}) {
  const mark = useStore((s) => s.marks[id])
  const suggestion = suggestMark(right, total)
  return (
    <div className="quiz">
      <h2 ref={heading} tabIndex={-1}>{right} of {total} right</h2>
      {!suggestion && <p>Worth another look at the key ideas before you mark this one.</p>}
      {suggestion && mark === suggestion && <p role="status"><Glyph status={mark} /> Marked {STATUS[mark].word.toLowerCase()} on your map.</p>}
      {suggestion && mark !== suggestion && (
        <>
          <p>{suggestion === 'solid' ? 'You could use this today.' : 'Most of it is still there.'}{mark && ` It is marked ${STATUS[mark].word.toLowerCase()} now.`}</p>
          <button className="button primary" onClick={() => { useStore.getState().setMark(id, suggestion); heading.current!.focus() }}>Mark as {STATUS[suggestion].word.toLowerCase()}</button>
        </>
      )}
      <div className="actions">
        <button className="button" onClick={onReview}>Back to the notes</button>
        <button className="button" onClick={onRetry}>Try again</button>
      </div>
    </div>
  )
}
