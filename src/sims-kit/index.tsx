import { useEffect, useId, useRef, type ReactNode } from 'react'
import './kit.css'

/** Stage on top or left, controls beside it. Every sim renders exactly one. */
export function SimLayout({ stage, controls, note }: { stage: ReactNode; controls: ReactNode; note?: ReactNode }) {
  return (
    <div className="sim">
      <div className="sim-stage">{stage}</div>
      <div className="sim-controls">
        {controls}
        {note && <p className="sim-note">{note}</p>}
      </div>
    </div>
  )
}

export function Slider(p: {
  label: string; value: number; min: number; max: number; step?: number; unit?: string
  onChange: (v: number) => void; format?: (v: number) => string
}) {
  const id = useId()
  const text = p.format ? p.format(p.value) : String(Number(p.value.toPrecision(3)))
  return (
    <div className="sim-slider">
      <label htmlFor={id}>{p.label}</label>
      <output htmlFor={id}>{text}{p.unit && ` ${p.unit}`}</output>
      <input id={id} type="range" min={p.min} max={p.max} step={p.step ?? 'any'} value={p.value}
        aria-valuetext={`${text} ${p.unit ?? ''}`} onChange={(e) => p.onChange(Number(e.target.value))} />
    </div>
  )
}

export function Choice<T extends string>(p: { label: string; value: T; options: readonly { value: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div className="sim-choice" role="group" aria-label={p.label}>
      <span>{p.label}</span>
      <div>
        {p.options.map((o) => (
          <button key={o.value} type="button" aria-pressed={o.value === p.value} onClick={() => p.onChange(o.value)}>{o.label}</button>
        ))}
      </div>
    </div>
  )
}

export function SimButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return <button type="button" className="sim-button" onClick={onClick}>{children}</button>
}

/** A live number. Pass a formatted string. */
export function Readout({ label, value }: { label: string; value: string }) {
  return <div className="sim-readout"><span>{label}</span><b>{value}</b></div>
}

/** Calls `fn(dt, elapsed)` every frame. dt is in seconds, clamped so a background tab cannot blow up the physics. */
export function useFrameLoop(fn: (dt: number, elapsed: number) => void, running = true) {
  const latest = useRef(fn)
  latest.current = fn
  useEffect(() => {
    if (!running) return
    let raf = 0
    let last = performance.now()
    let elapsed = 0
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 20)
      last = now
      elapsed += dt
      latest.current(dt, elapsed)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [running])
}

/** Canvas 2D stage, sized to its box and scaled for high-DPI. Draws every frame in CSS pixels. */
export function Stage2D({ draw, label, onPointer }: {
  draw: (ctx: CanvasRenderingContext2D, width: number, height: number, dt: number) => void
  /** Describes the picture for screen readers */
  label: string
  /** x, y in CSS pixels from the top left */
  onPointer?: (x: number, y: number, type: 'down' | 'move' | 'up') => void
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  useFrameLoop((dt) => {
    const canvas = ref.current
    if (!canvas) return
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
    }
    const ctx = canvas.getContext('2d')!
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)
    draw(ctx, w, h, dt)
  })
  const send = (type: 'down' | 'move' | 'up') => (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!onPointer) return
    if (type === 'down') e.currentTarget.setPointerCapture(e.pointerId)
    const r = e.currentTarget.getBoundingClientRect()
    onPointer(e.clientX - r.left, e.clientY - r.top, type)
  }
  return (
    <canvas ref={ref} role="img" aria-label={label} style={{ touchAction: onPointer ? 'none' : undefined }}
      onPointerDown={send('down')} onPointerMove={send('move')} onPointerUp={send('up')} onPointerCancel={send('up')} />
  )
}

/** Shared colours, so sims look like one set. */
export const SIM = {
  bg: '#070918', grid: 'rgba(150,170,255,0.12)', axis: 'rgba(200,212,255,0.45)', text: '#dfe6ff',
  blue: '#5aa9ff', red: '#ff5f6d', green: '#35e0a1', yellow: '#ffd166', violet: '#b28dff', cyan: '#4de3ff', orange: '#ff9a3d',
} as const
