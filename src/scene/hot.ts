import { create } from 'zustand'
import { topicById } from '../data/curriculum'
import { useStore } from '../lib/store'

const useGalaxyUnderPointer = create<{ id: string | null }>()(() => ({ id: null }))
export const setHotGalaxy = (id: string | null) => useGalaxyUnderPointer.setState({ id })

/** The galaxy under the pointer, or the home of the topic the interface is pointing at. */
export function useHotGalaxy(): string | null {
  const pointed = useGalaxyUnderPointer((s) => s.id)
  const hovered = useStore((s) => s.hovered)
  return pointed ?? (hovered ? topicById.get(hovered)?.galaxy ?? null : null)
}
