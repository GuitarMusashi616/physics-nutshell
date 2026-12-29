import { topicById } from '../data/curriculum'
import type { Marks } from './knowledge'
import { cleanMarks } from './store'

export interface Backup {
  marks: Marks
  goal: string | null
}

export const toBackup = ({ marks, goal }: Backup) =>
  JSON.stringify({ app: 'physics-nutshell', version: 1, marks, goal }, null, 2)

/** Null if the text is not a progress file. Unknown topics inside a valid file are dropped. */
export function parseBackup(text: string): Backup | null {
  let raw: unknown
  try { raw = JSON.parse(text) } catch { return null }
  if (!raw || typeof raw !== 'object' || !('app' in raw) || raw.app !== 'physics-nutshell' || !('marks' in raw)) return null
  const goal = 'goal' in raw && typeof raw.goal === 'string' && topicById.has(raw.goal) ? raw.goal : null
  return { marks: cleanMarks(raw.marks), goal }
}
