import { describe, expect, it } from 'vitest'
import { TOPICS, topicById } from '../data/curriculum'
import { allDependents, allPrereqs } from './graph'
import { findFrontier, findGaps, routeTo, type Marks } from './knowledge'
import { href, parse } from './route'
import { cleanMarks } from './store'

describe('knowledge', () => {
  it('offers only topics without prerequisites to a beginner, and finds no gaps', () => {
    expect(findGaps({})).toEqual([])
    expect(findFrontier({}).every((id) => topicById.get(id)!.prereqs.length === 0)).toBe(true)
    expect(findFrontier({}).length).toBeGreaterThan(0)
  })

  it('reports an unlearned topic beneath a studied one as a gap', () => {
    const gaps = findGaps({ 'mechanics/kinematics': 'rusty' }).map((g) => g.id)
    expect(gaps).toContain('math-tools/vectors')
    expect(gaps).toContain('math-tools/functions') // indirect
    expect(gaps).not.toContain('mechanics/newtons-laws')
  })

  it('has neither gaps nor frontier once everything is known', () => {
    const all: Marks = Object.fromEntries(TOPICS.map((t) => [t.id, 'solid' as const]))
    expect(findGaps(all)).toEqual([])
    expect(findFrontier(all)).toEqual([])
  })

  it('routes to a goal in a learnable order, skipping what is known', () => {
    const marks: Marks = { 'math-tools/functions': 'solid' }
    const route = routeTo('quantum-mechanics/hydrogen-atom', marks)
    const known = new Set(Object.keys(marks))
    for (const id of route) {
      for (const p of topicById.get(id)!.prereqs) expect(known.has(p), `${id} needs ${p}`).toBe(true)
      known.add(id)
    }
    expect(route.at(-1)).toBe('quantum-mechanics/hydrogen-atom')
    expect(route).not.toContain('math-tools/functions')
    expect(routeTo('nope/nope', {})).toEqual([])
  })
})

describe('graph', () => {
  it('has prerequisites and dependents that mirror each other', () => {
    for (const id of allPrereqs('quantum-mechanics/spin')) {
      expect(allDependents(id).has('quantum-mechanics/spin')).toBe(true)
    }
  })
})

describe('route', () => {
  it('round-trips, and sends junk to the universe', () => {
    for (const h of ['#/', '#/g/mechanics', '#/t/mechanics/fluids', '#/outline', '#/dev/art/rocket']) {
      expect(href(parse(h))).toBe(h)
    }
    for (const h of ['', '#/g/nope', '#/t/mechanics/nope', '#/t/mechanics', '#garbage']) {
      expect(parse(h)).toEqual({ level: 'universe' })
    }
  })
})

describe('saved progress', () => {
  it('drops unknown topics and bad values', () => {
    expect(cleanMarks({ 'mechanics/fluids': 'solid', 'x/y': 'solid', 'mechanics/units': 'new' })).toEqual({ 'mechanics/fluids': 'solid' })
    expect(cleanMarks('junk')).toEqual({})
    expect(cleanMarks(null)).toEqual({})
  })
})
