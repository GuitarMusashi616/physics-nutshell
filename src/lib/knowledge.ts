import { GALAXIES, TOPICS } from '../data/curriculum'
import { allDependents, allPrereqs } from './graph'
import { topicById } from '../data/curriculum'

/** `new`: never learned. `rusty`: learned once. `solid`: could use it today. */
export type Mark = 'new' | 'rusty' | 'solid'
/** Only non-`new` marks are stored. */
export type Marks = Record<string, Exclude<Mark, 'new'>>

export const markOf = (marks: Marks, id: string): Mark => marks[id] ?? 'new'
const studied = (marks: Marks, id: string) => marks[id] !== undefined

/** New topics that something already studied depends on, biggest impact first. */
export function findGaps(marks: Marks): { id: string; supports: string[] }[] {
  return TOPICS.filter((t) => !studied(marks, t.id))
    .map((t) => ({ id: t.id, supports: [...allDependents(t.id)].filter((d) => studied(marks, d)) }))
    .filter((g) => g.supports.length > 0)
    .sort((a, b) => b.supports.length - a.supports.length)
}

/** New topics whose direct prerequisites have all been studied, in learning order. */
export function findFrontier(marks: Marks): string[] {
  return TOPICS.filter((t) => !studied(marks, t.id) && t.prereqs.every((p) => studied(marks, p))).map((t) => t.id)
}

/** Unstudied prerequisites of `goal`, then `goal`, in a valid learning order. Empty if the id is unknown. */
export function routeTo(goal: string, marks: Marks): string[] {
  if (!topicById.has(goal)) return []
  const need = allPrereqs(goal)
  // TOPICS is already a valid learning order
  return TOPICS.filter((t) => t.id === goal || (need.has(t.id) && !studied(marks, t.id))).map((t) => t.id)
}

export interface Progress {
  total: number
  rusty: number
  solid: number
}

export function galaxyProgress(galaxyId: string, marks: Marks): Progress {
  const topics = GALAXIES.find((g) => g.id === galaxyId)?.topics ?? []
  return {
    total: topics.length,
    rusty: topics.filter((t) => marks[t.id] === 'rusty').length,
    solid: topics.filter((t) => marks[t.id] === 'solid').length,
  }
}
