import { GALAXIES } from '../data/curriculum'

export interface Hit {
  kind: 'topic' | 'galaxy'
  id: string
  title: string
  /** Shown beside the title, and searched with less weight */
  context: string
}

const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/&/g, ' and ').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()

interface Entry extends Hit { words: string; contextWords: string }

// Galaxies come first among equals
const GALAXY_BONUS = 15

const ENTRIES: Entry[] = GALAXIES.flatMap((g) => [
  { kind: 'galaxy' as const, id: g.id, title: g.title, context: g.subtitle, words: fold(g.title), contextWords: fold(`${g.subtitle} ${g.courses.join(' ')}`) },
  ...g.topics.map((t) => ({ kind: 'topic' as const, id: t.id, title: t.title, context: g.title, words: fold(t.title), contextWords: fold(g.title) })),
])

/** Higher is better, 0 is no match. Tries prefix, word start, substring, then letters in order. */
function scoreWord(q: string, text: string): number {
  const at = ` ${text}`.indexOf(` ${q}`)
  if (at === 0) return 100
  if (at > 0) return 80
  if (text.includes(q)) return 50
  if (q.length < 3) return 0
  // Letters in order, starting at a word, without spreading over the whole title
  let best = 0
  for (const start of [0, ...[...text.matchAll(/ /g)].map((m) => m.index + 1)]) {
    let i = 0
    let end = start
    for (; end < text.length && i < q.length; end++) if (text[end] === q[i]) i++
    if (i === q.length && text[start] === q[0]) best = Math.max(best, 30 * (q.length / (end - start)))
  }
  return best > 12 ? best : 0
}

/** Every word of the query must match the title or its context. */
export function search(query: string, limit = 12): Hit[] {
  const words = fold(query).split(' ').filter(Boolean)
  if (!words.length) return []
  const whole = words.join(' ')
  return ENTRIES.map((e) => {
    let score = e.words === whole ? 200 : e.words.startsWith(whole) ? 60 : 0
    for (const w of words) {
      const s = Math.max(scoreWord(w, e.words), scoreWord(w, e.contextWords) >= 50 ? 20 : 0)
      if (!s) return { e, score: 0 }
      score += s
    }
    return { e, score: score - e.words.length * 0.1 + (e.kind === 'galaxy' ? GALAXY_BONUS : 0) }
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ e: { kind, id, title, context } }) => ({ kind, id, title, context }))
}
