import { GALAXIES, topicById } from '../data/curriculum'
import { findFrontier, findGaps, routeTo, type Marks } from '../lib/knowledge'
import { useStore } from '../lib/store'

/** `gap` and `ready` are the two kinds of `new` topic worth pointing out. */
export type Status = 'solid' | 'rusty' | 'gap' | 'ready' | 'new'

export interface MapStatus {
  topic: (id: string) => Status
  /** Topic id -> its place on the route to the goal, from 1 */
  steps: ReadonlyMap<string, number>
  galaxy: ReadonlyMap<string, { seen: number; gaps: number; steps: number }>
}

function read(marks: Marks, goal: string | null): MapStatus {
  const gaps = new Set(findGaps(marks).map((g) => g.id))
  const ready = new Set(findFrontier(marks))
  const steps = new Map((goal ? routeTo(goal, marks) : []).map((id, i) => [id, i + 1]))
  const count = (galaxy: string, ids: Iterable<string>) => [...ids].filter((id) => topicById.get(id)!.galaxy === galaxy).length
  return {
    topic: (id) => marks[id] ?? (gaps.has(id) ? 'gap' : ready.has(id) ? 'ready' : 'new'),
    steps,
    galaxy: new Map(GALAXIES.map((g) => [g.id, {
      seen: count(g.id, Object.keys(marks)), gaps: count(g.id, gaps), steps: count(g.id, steps.keys()),
    }])),
  }
}

let last: { marks: Marks; goal: string | null; status: MapStatus } | undefined

/** What the user's marks mean for every topic. Worked out once per change, however many planets ask. */
export function useMapStatus(): MapStatus {
  const marks = useStore((s) => s.marks)
  const goal = useStore((s) => s.goal)
  if (last?.marks !== marks || last.goal !== goal) last = { marks, goal, status: read(marks, goal) }
  return last.status
}
