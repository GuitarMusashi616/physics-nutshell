import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { SimMeta } from '../data/types'

const metas = import.meta.glob<{ default: SimMeta }>('./*/meta.ts', { eager: true })
const views = import.meta.glob<{ default: ComponentType }>('./*/index.tsx')

export const SIMS: SimMeta[] = Object.values(metas).map((m) => m.default)
export const simById = new Map(SIMS.map((s) => [s.id, s]))
export const simsForTopic = (topicId: string) => SIMS.filter((s) => s.topics.includes(topicId))

const lazyViews = new Map<string, LazyExoticComponent<ComponentType>>()
for (const [path, load] of Object.entries(views)) lazyViews.set(path.split('/')[1], lazy(load))
export const simView = (id: string) => lazyViews.get(id)
