import { useSyncExternalStore } from 'react'
import { galaxyById, topicById } from '../data/curriculum'

export type Route =
  | { level: 'universe' }
  | { level: 'galaxy'; galaxy: string }
  | { level: 'topic'; galaxy: string; topic: string }
  /** 2D outline of everything, works without WebGL */
  | { level: 'outline' }
  /** Component previews for development: #/dev/art/rocket, #/dev/sim/pendulum */
  | { level: 'dev'; kind: 'art' | 'sim'; id: string }

const UNIVERSE: Route = { level: 'universe' }

export function parse(hash: string): Route {
  const [head, a, b] = hash.replace(/^#?\/?/, '').split('/')
  if (head === 'g' && galaxyById.has(a)) return { level: 'galaxy', galaxy: a }
  if (head === 't' && topicById.has(`${a}/${b}`)) return { level: 'topic', galaxy: a, topic: `${a}/${b}` }
  if (head === 'outline') return { level: 'outline' }
  if (head === 'dev' && (a === 'art' || a === 'sim') && b) return { level: 'dev', kind: a, id: b }
  return UNIVERSE
}

export function href(r: Route): string {
  switch (r.level) {
    case 'universe': return '#/'
    case 'galaxy': return `#/g/${r.galaxy}`
    case 'topic': return `#/t/${r.topic}`
    case 'outline': return '#/outline'
    case 'dev': return `#/dev/${r.kind}/${r.id}`
  }
}

export const topicHref = (id: string) => `#/t/${id}`
export const go = (r: Route) => { location.hash = href(r) }
export const goTopic = (id: string) => { location.hash = topicHref(id) }

/** One level out, or null at the top. */
export function parent(r: Route): Route | null {
  if (r.level === 'topic') return { level: 'galaxy', galaxy: r.galaxy }
  return r.level === 'universe' ? null : UNIVERSE
}

let cachedHash: string | undefined
let cached: Route = UNIVERSE
export function current(): Route {
  if (location.hash !== cachedHash) {
    cachedHash = location.hash
    cached = parse(cachedHash)
  }
  return cached
}

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

export const useRoute = () => useSyncExternalStore(subscribe, current)
