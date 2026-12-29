import { describe, expect, it } from 'vitest'
import { TOPICS, topicById } from '../data/curriculum'
import { parseBackup, toBackup } from './backup'
import { COURSE_GROUPS, withCourses } from './courses'
import { GOAL_IDEAS, insightsFor, suggestMark } from './insights'
import type { Marks } from './knowledge'
import { search } from './search'

const courses = COURSE_GROUPS.flatMap((g) => g.courses)
const topicsOf = (id: string) => courses.find((c) => c.id === id)!.topics

describe('courses', () => {
  it('points only at real topics, with no repeats', () => {
    expect(new Set(courses.map((c) => c.id)).size).toBe(courses.length)
    for (const c of courses) {
      expect(c.topics.length, c.id).toBeGreaterThan(0)
      expect(c.topics.filter((t) => !topicById.has(t)), c.id).toEqual([])
      expect(new Set(c.topics).size, c.id).toBe(c.topics.length)
    }
  })

  it('tells the algebra-based and calculus-based AP courses apart', () => {
    expect(topicsOf('ap-physics-1')).not.toContain('math-tools/derivatives')
    expect(topicsOf('ap-physics-1')).toContain('mechanics/fluids')
    expect(topicsOf('ap-physics-c-mech')).toContain('math-tools/integrals')
    expect(topicsOf('ap-physics-c-mech')).not.toContain('mechanics/fluids')
    for (const law of ['gauss-law', 'magnetic-sources']) {
      expect(topicsOf('ap-physics-2')).not.toContain(`electricity-magnetism/${law}`)
      expect(topicsOf('ap-physics-c-em')).toContain(`electricity-magnetism/${law}`)
    }
    expect(topicsOf('ap-physics-c-em')).not.toContain('electricity-magnetism/em-waves')
  })

  it('makes topics rusty without touching what is already marked', () => {
    const before: Marks = { 'mechanics/kinematics': 'solid' }
    const after = withCourses(before, ['ap-physics-1', 'no-such-course'])
    expect(after['mechanics/kinematics']).toBe('solid')
    expect(after['mechanics/momentum']).toBe('rusty')
    expect(before).toEqual({ 'mechanics/kinematics': 'solid' })
  })

  it('exposes missing calculus as a gap beneath AP Physics 1', () => {
    expect(insightsFor(withCourses({}, ['ap-physics-1', 'precalculus'])).gaps.map((g) => g.id)).toContain('math-tools/derivatives')
  })
})

describe('insights', () => {
  it('gives each topic one status and keeps gaps out of the next steps', () => {
    const marks = withCourses({}, ['ap-physics-1', 'ap-physics-2', 'precalculus'])
    const { status, gaps, next } = insightsFor(marks)
    const gapIds = gaps.map((g) => g.id)
    for (const t of TOPICS) if (marks[t.id]) expect(status(t.id)).toBe(marks[t.id])
    for (const id of gapIds) expect(status(id)).toBe('gap')
    for (const n of next) {
      expect(status(n.id)).toBe('ready')
      expect(gapIds).not.toContain(n.id)
    }
  })

  it('explains a gap by the topics directly above it first', () => {
    const gap = insightsFor(withCourses({}, ['ap-physics-1', 'precalculus'])).gaps.find((g) => g.id === 'math-tools/derivatives')!
    expect(gap.supports[0]).toBe('mechanics/kinematics')
  })

  it('suggests a mark from a quiz score', () => {
    expect([3, 2, 1, 0].map((n) => suggestMark(n, 3))).toEqual(['solid', 'rusty', null, null])
  })

  it('offers goals that exist', () => {
    for (const g of GOAL_IDEAS) expect(topicById.has(g.topic), g.topic).toBe(true)
  })
})

describe('search', () => {
  const first = (q: string) => search(q)[0]?.id
  it('finds titles by prefix, by word, without accents and with letters missing', () => {
    expect(first('kinem')).toBe('mechanics/kinematics')
    expect(first('hydrogen')).toBe('quantum-mechanics/hydrogen-atom')
    expect(first('schrodinger')).toBe('modern-physics/schrodinger-intro')
    expect(first('newtons laws')).toBe('mechanics/newtons-laws')
    expect(first('entnglmnt')).toMatch(/entanglement|teleportation/)
    expect(first('lagrngian')).toBe('classical-mechanics/lagrangian')
  })
  it('narrows by galaxy, and finds galaxies', () => {
    expect(first('optics')).toBe('optics')
    expect(first('spin quantum mech')).toBe('quantum-mechanics/spin')
  })
  it('returns nothing for nothing or nonsense', () => {
    expect(search('  ')).toEqual([])
    expect(search('zzzzqq')).toEqual([])
  })
})

describe('backup', () => {
  it('round-trips, drops unknown topics and refuses other files', () => {
    const b = { marks: { 'mechanics/fluids': 'solid' } as Marks, goal: 'chaos/lorenz' }
    expect(parseBackup(toBackup(b))).toEqual(b)
    expect(parseBackup('{"app":"physics-nutshell","marks":{"x/y":"solid"},"goal":"x/y"}')).toEqual({ marks: {}, goal: null })
    for (const bad of ['', 'nope', '[]', 'null', '{"marks":{}}']) expect(parseBackup(bad)).toBeNull()
  })
})
