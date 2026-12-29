import { topicById } from '../data/curriculum'
import { allDependents, dependentsOf } from './graph'
import { findFrontier, findGaps, type Mark, type Marks } from './knowledge'

/** A mark, or what an unmarked topic means for this person: a hole beneath what they know, or a next step. */
export type Status = Exclude<Mark, 'new'> | 'gap' | 'ready' | 'new'

export interface Gap {
  id: string
  /** Studied topics that rest on this one, direct dependents first */
  supports: string[]
}

export interface NextStep {
  id: string
  /** How many unstudied topics rest on this one */
  opens: number
}

export interface Insights {
  status: (id: string) => Status
  gaps: Gap[]
  /** The frontier without the gaps, those that open the most first */
  next: NextStep[]
  rusty: number
  solid: number
}

function compute(marks: Marks): Insights {
  const gaps = findGaps(marks).map(({ id, supports }) => {
    const direct = new Set(dependentsOf.get(id))
    return { id, supports: [...supports.filter((s) => direct.has(s)), ...supports.filter((s) => !direct.has(s))] }
  })
  const gapIds = new Set(gaps.map((g) => g.id))
  const frontier = new Set(findFrontier(marks))
  const values = Object.values(marks)
  return {
    status: (id) => marks[id] ?? (gapIds.has(id) ? 'gap' : frontier.has(id) ? 'ready' : 'new'),
    gaps,
    next: [...frontier].filter((id) => !gapIds.has(id))
      .map((id) => ({ id, opens: [...allDependents(id)].filter((d) => !marks[d]).length }))
      .sort((a, b) => b.opens - a.opens),
    rusty: values.filter((m) => m === 'rusty').length,
    solid: values.filter((m) => m === 'solid').length,
  }
}

let last: { marks: Marks; insights: Insights } | undefined
/** Remembers the latest result, since every list on screen asks for the same one. */
export function insightsFor(marks: Marks): Insights {
  if (last?.marks !== marks) last = { marks, insights: compute(marks) }
  return last.insights
}

/** The mark a quiz score supports, or null when it is too low to say. */
export function suggestMark(correct: number, total: number): Exclude<Mark, 'new'> | null {
  if (correct === total) return 'solid'
  return correct / total >= 0.6 ? 'rusty' : null
}

export const GOAL_IDEAS: { title: string; topic: string }[] = [
  { title: 'Understand quantum computing', topic: 'quantum-information/algorithms' },
  { title: 'Black holes', topic: 'astrophysics/black-holes' },
  { title: 'Read a particle physics paper', topic: 'nuclear-particle/standard-model' },
  { title: 'How computer chips work', topic: 'condensed-matter/semiconductors' },
  { title: 'The Big Bang and its afterglow', topic: 'astrophysics/early-universe' },
  { title: 'Chaos and the butterfly effect', topic: 'chaos/lorenz' },
]

export const titleOf = (id: string) => topicById.get(id)!.title
