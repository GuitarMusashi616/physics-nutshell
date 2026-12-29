import { GALAXIES, TOPICS, topicById } from '../data/curriculum'

/** topic id -> ids of topics that list it as a direct prerequisite */
export const dependentsOf: ReadonlyMap<string, string[]> = (() => {
  const m = new Map<string, string[]>(TOPICS.map((t) => [t.id, []]))
  for (const t of TOPICS) for (const p of t.prereqs) m.get(p)?.push(t.id)
  return m
})()

function closure(id: string, next: (id: string) => readonly string[]): Set<string> {
  const seen = new Set<string>()
  const stack = [...next(id)]
  while (stack.length) {
    const cur = stack.pop()!
    if (seen.has(cur)) continue
    seen.add(cur)
    stack.push(...next(cur))
  }
  return seen
}

/** Everything `id` rests on, directly or indirectly. Excludes `id`. */
export const allPrereqs = (id: string) => closure(id, (x) => topicById.get(x)?.prereqs ?? [])

/** Everything that rests on `id`, directly or indirectly. Excludes `id`. */
export const allDependents = (id: string) => closure(id, (x) => dependentsOf.get(x) ?? [])

export interface GalaxyEdge {
  from: string
  to: string
  /** How many topic-level prerequisites cross between the two */
  weight: number
}

export const GALAXY_EDGES: GalaxyEdge[] = (() => {
  const m = new Map<string, GalaxyEdge>()
  for (const t of TOPICS) {
    for (const p of t.prereqs) {
      const from = topicById.get(p)!.galaxy
      if (from === t.galaxy) continue
      const key = `${from}>${t.galaxy}`
      const e = m.get(key) ?? { from, to: t.galaxy, weight: 0 }
      e.weight++
      m.set(key, e)
    }
  }
  return [...m.values()]
})()

/** Neighbours along the string, across galaxy boundaries. */
export function neighbours(id: string): { prev?: string; next?: string } {
  const i = TOPICS.findIndex((t) => t.id === id)
  return { prev: TOPICS[i - 1]?.id, next: TOPICS[i + 1]?.id }
}

export function neighbourGalaxies(id: string): { prev?: string; next?: string } {
  const i = GALAXIES.findIndex((g) => g.id === id)
  return { prev: GALAXIES[i - 1]?.id, next: GALAXIES[i + 1]?.id }
}
