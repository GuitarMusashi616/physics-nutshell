import { useReducer, useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from '../../lib/motion'
import { SIM, SimButton } from '../../sims-kit'

/** Drawing and layout helpers shared by the mechanics, waves, fields and light sims. */

export type Ctx = CanvasRenderingContext2D
export type Pt = readonly [number, number]
export type Range = readonly [number, number]
export interface Box { x: number; y: number; w: number; h: number }

export const DIM = '#a3aed0'
const FONT = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
export const near = (x: number, y: number, hx: number, hy: number, r = 26) => Math.hypot(x - hx, y - hy) < r

/** Calls `step` once per whole `h` in the saved-up time and returns the remainder. */
export function fixedSteps(saved: number, h: number, step: () => void) {
  for (; saved >= h; saved -= h) step()
  return saved
}

/** Re-renders the readouts at most ten times a second. Call the result from a draw loop. */
export function useRefresh() {
  const [, render] = useReducer((n: number) => n + 1, 0)
  const last = useRef(0)
  return () => {
    const now = performance.now()
    if (now - last.current < 100) return
    last.current = now
    render()
  }
}

/** Playing at once, unless the user asked for reduced motion. */
export function usePlaying() {
  const [playing, setPlaying] = useState(!useReducedMotion())
  const button = <SimButton onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</SimButton>
  return { playing, setPlaying, button }
}

export const Row = ({ children }: { children: ReactNode }) => <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{children}</div>

/** The picture, plus `n` graph panels: a column on the right when wide, a row underneath when narrow. */
export function layout(w: number, h: number, n: number, share = 0.38): { main: Box; panels: Box[]; narrow: boolean } {
  const gap = 12
  if (w > 700) {
    const pw = Math.min(440, w * share)
    const ph = (h - gap * (n + 1)) / n
    return {
      narrow: false,
      main: { x: 0, y: 0, w: w - pw - gap, h },
      panels: Array.from({ length: n }, (_, i) => ({ x: w - pw - gap, y: gap + i * (ph + gap), w: pw, h: ph })),
    }
  }
  const ph = h * share
  const pw = (w - 8 * (n + 1)) / n
  return {
    narrow: true,
    main: { x: 0, y: 0, w, h: h - ph - 8 },
    panels: Array.from({ length: n }, (_, i) => ({ x: 8 + i * (pw + 8), y: h - ph - 8, w: pw, h: ph })),
  }
}

export function text(ctx: Ctx, s: string, x: number, y: number, o: { color?: string; align?: CanvasTextAlign; size?: number; bold?: boolean } = {}) {
  ctx.font = `${o.bold ? 600 : 400} ${o.size ?? 13}px ${FONT}`
  ctx.textAlign = o.align ?? 'left'
  ctx.textBaseline = 'middle'
  ctx.lineJoin = 'round'
  ctx.lineWidth = 4
  ctx.strokeStyle = 'rgba(7,9,24,0.85)'
  ctx.strokeText(s, x, y)
  ctx.fillStyle = o.color ?? SIM.text
  ctx.fillText(s, x, y)
}

export function line(ctx: Ctx, points: readonly Pt[], color: string | CanvasGradient, width = 2, dash: number[] = []) {
  if (points.length < 2) return
  ctx.beginPath()
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.lineJoin = ctx.lineCap = 'round'
  ctx.setLineDash(dash)
  ctx.stroke()
  ctx.setLineDash([])
}

export function arrow(ctx: Ctx, x0: number, y0: number, x1: number, y1: number, color: string, width = 3) {
  const len = Math.hypot(x1 - x0, y1 - y0)
  if (len < 3) return
  const ux = (x1 - x0) / len
  const uy = (y1 - y0) / len
  const head = Math.min(len, width * 4)
  line(ctx, [[x0, y0], [x1 - ux * head * 0.8, y1 - uy * head * 0.8]], color, width)
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x1 - ux * head - uy * head * 0.45, y1 - uy * head + ux * head * 0.45)
  ctx.lineTo(x1 - ux * head + uy * head * 0.45, y1 - uy * head - ux * head * 0.45)
  ctx.fillStyle = color
  ctx.fill()
}

/** A lit sphere with a soft glow. `color` must be #rrggbb. */
export function ball(ctx: Ctx, x: number, y: number, r: number, color: string) {
  const halo = Math.min(r * 2.4, r + 24)
  const glow = ctx.createRadialGradient(x, y, r * 0.8, x, y, halo)
  glow.addColorStop(0, `${color}55`)
  glow.addColorStop(1, `${color}00`)
  disc(ctx, x, y, halo, glow)
  const lit = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r)
  lit.addColorStop(0, '#ffffff')
  lit.addColorStop(0.35, color)
  lit.addColorStop(1, mix(color, 0.45))
  disc(ctx, x, y, r, lit)
}

export function disc(ctx: Ctx, x: number, y: number, r: number, fill: string | CanvasGradient) {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fillStyle = fill
  ctx.fill()
}

/** Darken #rrggbb by a factor. */
export const mix = (hex: string, f: number) =>
  `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * f)).join(',')})`

/** A ring that says "drag me". */
export function handle(ctx: Ctx, x: number, y: number, color: string) {
  disc(ctx, x, y, 11, `${color}33`)
  ctx.beginPath()
  ctx.arc(x, y, 8, 0, Math.PI * 2)
  ctx.strokeStyle = color
  ctx.lineWidth = 2
  ctx.stroke()
}

export function panel(ctx: Ctx, b: Box) {
  ctx.beginPath()
  ctx.roundRect(b.x, b.y, b.w, b.h, 10)
  ctx.fillStyle = 'rgba(12,15,34,0.86)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(150,170,255,0.2)'
  ctx.lineWidth = 1
  ctx.stroke()
}

export function ticks([min, max]: Range, count: number): number[] {
  const raw = (max - min) / count
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 5, 10].map((m) => m * mag).find((s) => s >= raw)!
  const out: number[] = []
  for (let i = Math.ceil(min / step - 1e-9); i * step <= max + step * 1e-9; i++) out.push(i * step)
  return out
}

const short = (v: number) => String(Number(v.toPrecision(3))).replace('-', '−')

export interface Series { points: readonly Pt[]; color: string; label?: string; width?: number; dash?: number[] }

/** A small graph in a panel. Returns the data-to-pixel mapping so callers can add marks. */
export function plot(ctx: Ctx, b: Box, o: {
  title: string; x: Range; y: Range; xLabel: string; series: Series[]
  xFormat?: (v: number) => string; yFormat?: (v: number) => string
}) {
  panel(ctx, b)
  text(ctx, o.title, b.x + 12, b.y + 15, { bold: true })
  const legend = o.series.filter((s) => s.label)
  ctx.font = `400 12px ${FONT}`
  const widths = legend.map((s) => ctx.measureText(s.label!).width + 28)
  const total = widths.reduce((a, c) => a + c, 0)
  ctx.font = `600 13px ${FONT}`
  const ownRow = legend.length > 0 && ctx.measureText(o.title).width + total + 30 > b.w
  let lx = ownRow ? b.x + 12 : b.x + b.w - total
  const ly = b.y + (ownRow ? 33 : 15)
  legend.forEach((s, i) => {
    line(ctx, [[lx, ly], [lx + 14, ly]], s.color, 2.5, s.dash && [4, 4])
    text(ctx, s.label!, lx + 18, ly, { size: 12, color: DIM })
    lx += widths[i]
  })
  const top = b.y + (ownRow ? 48 : 32)
  const inner: Box = { x: b.x + 42, y: top, w: b.w - 56, h: b.y + b.h - 36 - top }
  const px = (v: number) => inner.x + ((v - o.x[0]) / (o.x[1] - o.x[0])) * inner.w
  const py = (v: number) => inner.y + inner.h - ((v - o.y[0]) / (o.y[1] - o.y[0])) * inner.h
  for (const v of ticks(o.y, Math.max(2, inner.h / 40))) {
    line(ctx, [[inner.x, py(v)], [inner.x + inner.w, py(v)]], Math.abs(v) < 1e-9 ? SIM.axis : SIM.grid, 1)
    text(ctx, (o.yFormat ?? short)(v), inner.x - 6, py(v), { size: 11, align: 'right', color: DIM })
  }
  for (const v of ticks(o.x, Math.max(2, inner.w / 70))) {
    line(ctx, [[px(v), inner.y], [px(v), inner.y + inner.h]], SIM.grid, 1)
    text(ctx, (o.xFormat ?? short)(v), px(v), inner.y + inner.h + 11, { size: 11, align: 'center', color: DIM })
  }
  text(ctx, o.xLabel, inner.x + inner.w, b.y + b.h - 9, { size: 11, align: 'right', color: DIM })
  ctx.save()
  ctx.beginPath()
  ctx.rect(inner.x, inner.y - 2, inner.w, inner.h + 4)
  ctx.clip()
  for (const s of o.series) line(ctx, s.points.map(([x, y]): Pt => [px(x), py(y)]), s.color, s.width ?? 2, s.dash)
  ctx.restore()
  return { x: px, y: py, inner }
}
