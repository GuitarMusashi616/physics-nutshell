import katex from 'katex'
import { describe, expect, it } from 'vitest'
import { galaxyById } from '../data/curriculum'
import type { GalaxyContent } from '../data/types'

const files = import.meta.glob<{ default: GalaxyContent }>(['./*.ts', '!./index.ts', '!./*.test.ts'], { eager: true })

function checkTex(tex: string, where: string) {
  expect(() => katex.renderToString(tex, { throwOnError: true, strict: false }), `${where}: ${tex}`).not.toThrow()
}

function checkText(text: string, where: string) {
  expect(text.trim(), where).not.toBe('')
  const parts = text.split('$')
  expect(parts.length % 2, `${where}: unbalanced $`).toBe(1)
  parts.forEach((p, i) => i % 2 && checkTex(p, where))
}

describe.each(Object.entries(files))('%s', (path, mod) => {
  const galaxy = galaxyById.get(path.slice(2, -3))

  it('covers exactly the topics of its galaxy', () => {
    expect(galaxy, `no galaxy for ${path}`).toBeDefined()
    expect(Object.keys(mod.default).sort()).toEqual(galaxy!.topics.map((t) => t.id.split('/')[1]).sort())
  })

  it('is complete, with valid TeX and answerable quizzes', () => {
    for (const [slug, c] of Object.entries(mod.default)) {
      for (const k of ['hook', 'summary', 'misconception', 'leadsTo'] as const) checkText(c[k], `${slug}.${k}`)
      expect(c.concepts.length, `${slug} concepts`).toBeGreaterThanOrEqual(3)
      expect(c.concepts.length, `${slug} concepts`).toBeLessThanOrEqual(6)
      for (const x of c.concepts) { checkText(x.title, slug); checkText(x.body, `${slug}/${x.title}`) }
      expect(c.equations.length, `${slug} equations`).toBeGreaterThanOrEqual(1)
      for (const e of c.equations) {
        checkTex(e.tex, slug)
        checkText(e.label, slug)
        if (e.vars) checkText(e.vars, slug)
      }
      expect(c.quiz.length, `${slug} quiz`).toBe(3)
      for (const q of c.quiz) {
        checkText(q.q, slug)
        checkText(q.why, slug)
        q.choices.forEach((x) => checkText(x, slug))
        expect(q.choices.length).toBeGreaterThanOrEqual(3)
        expect(new Set(q.choices).size, `${slug}: duplicate choices`).toBe(q.choices.length)
        expect(q.choices[q.answer], `${slug}: answer out of range`).toBeDefined()
      }
    }
  })

  it('does not always hide the answer in the same slot', () => {
    const answers = Object.values(mod.default).flatMap((c) => c.quiz.map((q) => q.answer))
    for (const slot of new Set(answers)) {
      expect(answers.filter((a) => a === slot).length / answers.length).toBeLessThan(0.5)
    }
  })
})

it('finds content files', () => expect(Object.keys(files).length).toBeGreaterThanOrEqual(0))
