import { useEffect, useRef, useState, type RefObject } from 'react'
import { videos, type Lesson } from '../data/videos'

let api: Promise<void> | undefined

function loadPlayer() {
  if (typeof YT !== 'undefined' && YT.Player) return Promise.resolve()
  if (!api) {
    api = new Promise<void>((resolve, reject) => {
      Object.assign(window, { onYouTubeIframeAPIReady: () => resolve() })
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      script.onerror = () => { api = undefined; reject() }
      document.head.append(script)
    })
  }
  return api
}

function Player({ lesson, preferred }: { lesson: Lesson; preferred: RefObject<number> }) {
  const [videoId, title] = lesson
  const frame = useRef<HTMLDivElement>(null)
  const player = useRef<YT.Player | null>(null)
  const [rates, setRates] = useState<number[]>()
  const [speed, setSpeed] = useState(1)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const box = frame.current!
    box.scrollIntoView({ block: 'nearest' })
    let active = true
    const fail = () => { if (active) setFailed(true) }
    const timeout = window.setTimeout(fail, 20000)
    loadPlayer().then(() => {
      if (!active) return
      const target = document.createElement('div')
      box.append(target)
      player.current = new YT.Player(target, {
        host: 'https://www.youtube-nocookie.com',
        videoId,
        playerVars: { playsinline: 1, rel: 0, origin: location.origin },
        events: {
          onReady: ({ target }) => {
            clearTimeout(timeout)
            setFailed(false)
            target.getIframe().title = title
            const available = target.getAvailablePlaybackRates()
            setRates(available)
            if (available.includes(preferred.current)) target.setPlaybackRate(preferred.current)
          },
          onPlaybackRateChange: ({ data }) => {
            preferred.current = data
            setSpeed(data)
          },
          onError: fail,
        },
      })
    }).catch(fail)
    return () => {
      active = false
      clearTimeout(timeout)
      player.current?.destroy()
      player.current = null
    }
  }, [videoId, title, preferred])

  return (
    <>
      <div className="video-frame" ref={frame} hidden={failed}>
        {!rates && <span role="status">Loading video…</span>}
      </div>
      {failed && <p role="status">The video couldn’t load here. Check your connection or try YouTube.</p>}
      <div className="video-controls">
        <a className="text-button" href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a>
        {!failed && rates && rates.length > 1 && (
          <label>Speed <select value={speed} onChange={e => player.current?.setPlaybackRate(Number(e.target.value))}>
            {rates.map(rate => <option key={rate} value={rate}>{rate}×</option>)}
          </select></label>
        )}
      </div>
    </>
  )
}

export function Videos({ id }: { id: string }) {
  const lessons = videos[id]
  const [index, setIndex] = useState(0)
  const selected = lessons[index]
  const preferred = useRef(1)

  return (
    <section aria-label="Video lessons">
      <Player key={selected[0]} lesson={selected} preferred={preferred} />
      {lessons.length === 1 ? (
        <><h2>{selected[1]}</h2><small>{selected[2]}</small></>
      ) : (
        <ol className="video-list" aria-label="Choose a video">
          {lessons.map(([key, title, details], i) => (
            <li key={key}>
              <button aria-current={i === index || undefined} onClick={() => setIndex(i)}>
                <span>{i + 1}</span><span>{title}<small>{details}</small></span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
