import { expect, it } from 'vitest'
import { TOPICS } from './curriculum'
import { videos } from './videos'

it('has a nonempty video list with valid YouTube IDs for each planet', () => {
  expect(Object.keys(videos).sort()).toEqual(TOPICS.map(t => t.id).sort())
  for (const [topic, lessons] of Object.entries(videos)) {
    expect(lessons.length, topic).toBeGreaterThan(0)
    expect(new Set(lessons.map(([id]) => id)).size, topic).toBe(lessons.length)
    for (const [id, title, details] of lessons) {
      expect(id, topic).toMatch(/^[\w-]{11}$/)
      expect(title.trim(), topic).not.toBe('')
      expect(details, topic).toMatch(/^.+ · \d+:[0-5]\d$/)
    }
  }
})
