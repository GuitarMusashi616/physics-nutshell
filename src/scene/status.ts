import { GALAXIES, topicById } from '../data/curriculum'
import { insightsFor, type Status } from '../lib/insights'
import { routeTo, type Marks } from '../lib/knowledge'
import { useStore } from '../lib/store'

export interface MapStatus {
  topic: (id: string) => Status
  /** Topic id -> its place on the route to the goal, from 1 */
  steps: ReadonlyMap<string, number>
  galaxy: ReadonlyMap<string, { seen: number; gaps: number; steps: number }>
}

function read(marks: Marks, goal: string | null): MapStatus {
  const { status, gaps } = insightsFor(marks)
  const steps = new Map((goal ? routeTo(goal, marks) : []).map((id, i) => [id, i + 1]))
  const count = (galaxy: string, ids: string[]) => ids.filter((id) => topicById.get(id)!.galaxy === galaxy).length
  return {
    topic: status,
    steps,
    galaxy: new Map(GALAXIES.map((g) => [g.id, {
      seen: count(g.id, Object.keys(marks)), gaps: count(g.id, gaps.map((x) => x.id)), steps: count(g.id, [...steps.keys()]),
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
