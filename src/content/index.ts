import { useEffect, useState } from 'react'
import type { GalaxyContent, TopicContent } from '../data/types'

const loaders = import.meta.glob<{ default: GalaxyContent }>(['./*.ts', '!./index.ts', '!./*.test.ts'])

/** Null when nothing has been written for this galaxy yet. */
export async function loadContent(galaxyId: string): Promise<GalaxyContent | null> {
  const load = loaders[`./${galaxyId}.ts`]
  return load ? (await load()).default : null
}

/** undefined while loading, null if there is no content. */
export function useTopicContent(topicId: string): TopicContent | null | undefined {
  const [state, setState] = useState<{ id: string; content: TopicContent | null }>()
  useEffect(() => {
    let live = true
    const [galaxy, slug] = topicId.split('/')
    loadContent(galaxy).then(
      (c) => live && setState({ id: topicId, content: c?.[slug] ?? null }),
      () => live && setState({ id: topicId, content: null }),
    )
    return () => { live = false }
  }, [topicId])
  return state?.id === topicId ? state.content : undefined
}
