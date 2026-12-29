import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { GALAXIES } from '../data/curriculum'
import { href, topicHref } from '../lib/route'
import { search, type Hit } from '../lib/search'
import { Dialog } from './Dialog'
import { Icon } from './Icon'
import { CloseButton } from './MyMap'
import { Glyph, STATUS, tone, useInsights } from './Status'
import { setView } from './view'

const EVERY_GALAXY: Hit[] = GALAXIES.map((g) => ({ kind: 'galaxy', id: g.id, title: g.title, context: g.subtitle }))
const byId = new Map(GALAXIES.map((g) => [g.id, g]))

export function Search() {
  const [query, setQuery] = useState('')
  const [at, setAt] = useState(0)
  const { status } = useInsights()
  const id = useId()
  const list = useRef<HTMLUListElement>(null)
  const hits = useMemo(() => (query.trim() ? search(query) : EVERY_GALAXY), [query])

  useEffect(() => { list.current?.children[at]?.scrollIntoView({ block: 'nearest' }) }, [at, hits])

  const open = (h: Hit) => {
    setView(null)
    location.hash = h.kind === 'topic' ? topicHref(h.id) : href({ level: 'galaxy', galaxy: h.id })
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (step && hits.length) setAt((at + step + hits.length) % hits.length)
    else if (e.key === 'Enter' && hits[at]) open(hits[at])
    else return
    e.preventDefault()
  }

  return (
    <Dialog label="Search" className="search" onClose={() => setView(null)}>
      <div className="search-box">
        <Icon name="search" />
        <input data-autofocus type="text" role="combobox" aria-expanded={hits.length > 0} aria-controls={id} aria-autocomplete="list"
          aria-activedescendant={hits[at] ? `${id}-${at}` : undefined} aria-label="Search topics and galaxies" placeholder="Search topics and galaxies"
          autoComplete="off" spellCheck={false} value={query} onChange={(e) => { setQuery(e.target.value); setAt(0) }} onKeyDown={onKeyDown} />
        <CloseButton />
      </div>
      <ul ref={list} id={id} role="listbox" aria-label="Results">
        {hits.map((h, i) => {
          const s = h.kind === 'topic' ? status(h.id) : null
          return (
            <li key={h.kind + h.id} id={`${id}-${i}`} role="option" aria-selected={i === at} style={tone(byId.get(h.id.split('/')[0]))}
              onPointerMove={() => setAt(i)} onClick={() => open(h)}>
              {s ? <Glyph status={s} /> : <Icon name="orbit" />}
              <span>{h.title}<small>{h.context}</small></span>
              <span className="topic-word">{s ? STATUS[s].word : 'Galaxy'}</span>
            </li>
          )
        })}
      </ul>
      <p className="search-foot" role="status">{hits.length ? (query.trim() ? `${hits.length} found` : `All ${hits.length} galaxies`) : `Nothing matches “${query}”. Try a shorter word.`}</p>
    </Dialog>
  )
}
