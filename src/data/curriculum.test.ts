import { describe, expect, it } from 'vitest'
import { ART_KINDS } from './types'
import { GALAXIES, TOPICS, topicById } from './curriculum'

describe('curriculum', () => {
  it('has unique ids', () => {
    expect(new Set(TOPICS.map((t) => t.id)).size).toBe(TOPICS.length)
    expect(new Set(GALAXIES.map((g) => g.id)).size).toBe(GALAXIES.length)
  })

  it('lists every prerequisite before the topic that needs it, so the graph is acyclic', () => {
    const seen = new Set<string>()
    const bad: string[] = []
    for (const t of TOPICS) {
      for (const p of t.prereqs) {
        if (!topicById.has(p)) bad.push(`${t.id}: unknown ${p}`)
        else if (!seen.has(p)) bad.push(`${t.id}: ${p} comes later`)
      }
      seen.add(t.id)
    }
    expect(bad).toEqual([])
  })

  it('uses every art kind', () => {
    const used = new Set(TOPICS.map((t) => t.art))
    expect(ART_KINDS.filter((k) => !used.has(k))).toEqual([])
  })

  it('keeps galaxies far enough apart to tell them apart', () => {
    for (const a of GALAXIES) for (const b of GALAXIES) {
      if (a.id >= b.id) continue
      expect(Math.hypot(...a.position.map((v, i) => v - b.position[i])), `${a.id} / ${b.id}`).toBeGreaterThan(14)
    }
  })
})
