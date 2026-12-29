import { expect, it } from 'vitest'
import { topicById } from '../data/curriculum'
import type { SimMeta } from '../data/types'

const metas = import.meta.glob<{ default: SimMeta }>('./*/meta.ts', { eager: true })
const files = Object.keys(import.meta.glob(['./*/index.tsx', './*/model.ts', './*/model.test.ts']))

it('every sim is complete and points at real topics', () => {
  for (const [path, { default: meta }] of Object.entries(metas)) {
    const dir = path.split('/')[1]
    expect(meta.id).toBe(dir)
    expect(meta.topics.length, dir).toBeGreaterThan(0)
    expect(meta.topics.filter((t) => !topicById.has(t)), dir).toEqual([])
    for (const f of ['index.tsx', 'model.ts', 'model.test.ts']) expect(files, dir).toContain(`./${dir}/${f}`)
  }
})
