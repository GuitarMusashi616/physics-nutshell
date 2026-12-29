import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { topicById } from '../data/curriculum'
import type { Mark, Marks } from './knowledge'

export type Quality = 'high' | 'low'

interface State {
  marks: Marks
  /** Topic the user is working towards */
  goal: string | null
  onboarded: boolean
  quality: Quality
  /** Not saved: topic under the pointer, for cross-highlighting */
  hovered: string | null
  /** Not saved: id of the open simulation. The world pauses while one is open. */
  openSim: string | null
  setMark: (id: string, mark: Mark) => void
  setMarks: (ids: string[], mark: Mark) => void
  replaceMarks: (marks: Marks) => void
  setGoal: (id: string | null) => void
  setOnboarded: (v: boolean) => void
  setQuality: (q: Quality) => void
  setHovered: (id: string | null) => void
  setOpenSim: (id: string | null) => void
}

/** Drops unknown topics and invalid values, so old or hand-edited data cannot break the app. */
export function cleanMarks(raw: unknown): Marks {
  const out: Marks = {}
  if (raw && typeof raw === 'object') {
    for (const [id, m] of Object.entries(raw)) {
      if (topicById.has(id) && (m === 'rusty' || m === 'solid')) out[id] = m
    }
  }
  return out
}

function withMarks(marks: Marks, ids: string[], mark: Mark): Marks {
  const next = { ...marks }
  for (const id of ids) {
    if (mark === 'new') delete next[id]
    else next[id] = mark
  }
  return next
}

const smallScreen = typeof window !== 'undefined' && Math.min(window.innerWidth, window.innerHeight) < 500

export const useStore = create<State>()(
  persist(
    (set) => ({
      marks: {},
      goal: null,
      onboarded: false,
      quality: smallScreen ? 'low' : 'high',
      hovered: null,
      openSim: null,
      setMark: (id, mark) => set((s) => ({ marks: withMarks(s.marks, [id], mark) })),
      setMarks: (ids, mark) => set((s) => ({ marks: withMarks(s.marks, ids, mark) })),
      replaceMarks: (marks) => set({ marks: cleanMarks(marks) }),
      setGoal: (goal) => set({ goal }),
      setOnboarded: (onboarded) => set({ onboarded }),
      setQuality: (quality) => set({ quality }),
      setHovered: (hovered) => set({ hovered }),
      setOpenSim: (openSim) => set({ openSim }),
    }),
    {
      name: 'physics-nutshell',
      version: 1,
      partialize: ({ marks, goal, onboarded, quality }) => ({ marks, goal, onboarded, quality }),
      merge: (saved, state) => {
        const s = (saved ?? {}) as Partial<State>
        return {
          ...state,
          marks: cleanMarks(s.marks),
          goal: s.goal && topicById.has(s.goal) ? s.goal : null,
          onboarded: s.onboarded === true,
          quality: s.quality === 'low' || s.quality === 'high' ? s.quality : state.quality,
        }
      },
    },
  ),
)
