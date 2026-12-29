import { SIM } from '../../sims-kit'

/** Canvas chart helpers shared by the matter, quantum and space sims. */
export interface Box { x: number; y: number; w: number; h: number }
export interface Plot { box: Box; px: (x: number) => number; py: (y: number) => number; ix: (px: number) => number; iy: (py: number) => number }

/** Readable but quieter than SIM.text */
export const DIM = 'rgba(200,212,255,0.72)'

type Ctx = CanvasRenderingContext2D
type Ticks = [value: number, label: string][]

/** Two boxes: side by side when the stage is wide, stacked when it is tall. */
export function split(w: number, h: number, first = 0.5, pad = 16): [Box, Box] {
  if (w > h * 1.15) {
    const a = (w - pad * 3) * first
    return [{ x: pad, y: pad, w: a, h: h - pad * 2 }, { x: pad * 2 + a, y: pad, w: w - pad * 3 - a, h: h - pad * 2 }]
  }
  const a = (h - pad * 3) * first
  return [{ x: pad, y: pad, w: w - pad * 2, h: a }, { x: pad, y: pad * 2 + a, w: w - pad * 2, h: h - pad * 3 - a }]
}

export function text(ctx: Ctx, s: string, x: number, y: number, o: { color?: string; size?: number; align?: CanvasTextAlign; base?: CanvasTextBaseline; bold?: boolean; back?: boolean } = {}) {
  ctx.font = `${o.bold ? 600 : 400} ${o.size ?? 12}px ui-sans-serif, system-ui, sans-serif`
  ctx.fillStyle = o.color ?? SIM.text
  ctx.textAlign = o.align ?? 'left'
  ctx.textBaseline = o.base ?? 'alphabetic'
  if (o.back) {
    // A dark plate, so lines running behind the words do not cut through them
    const m = ctx.measureText(s)
    ctx.save()
    ctx.fillStyle = 'rgba(7,9,24,0.82)'
    ctx.fillRect(x - m.actualBoundingBoxLeft - 4, y - m.actualBoundingBoxAscent - 4, m.actualBoundingBoxLeft + m.actualBoundingBoxRight + 8, m.actualBoundingBoxAscent + m.actualBoundingBoxDescent + 8)
    ctx.restore()
  }
  ctx.fillText(s, x, y)
}

export function niceTicks(min: number, max: number, count: number): Ticks {
  const raw = (max - min) / count
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 5, 10].map((m) => m * mag).find((s) => s >= raw)!
  const digits = Math.max(0, -Math.floor(Math.log10(step) + 1e-9))
  const ticks: Ticks = []
  for (let i = Math.ceil(min / step - 1e-9); i * step <= max + step * 1e-9; i++) {
    ticks.push([i * step, (i * step).toFixed(digits).replace('-', '−').replace(/^−(0\.?0*)$/, '$1')])
  }
  return ticks
}

/** Draws axes inside `outer` and returns the data-to-pixel mapping. A range may run backwards. */
export function plot(ctx: Ctx, outer: Box, o: { x: [number, number]; y: [number, number]; xLabel: string; yLabel: string; xTicks?: Ticks; yTicks?: Ticks }): Plot {
  const box = { x: outer.x + 38, y: outer.y + 24, w: outer.w - 46, h: outer.h - 62 }
  const px = (v: number) => box.x + ((v - o.x[0]) / (o.x[1] - o.x[0])) * box.w
  const py = (v: number) => box.y + box.h - ((v - o.y[0]) / (o.y[1] - o.y[0])) * box.h
  ctx.lineWidth = 1
  ctx.strokeStyle = SIM.grid
  for (const [v, label] of o.xTicks ?? niceTicks(o.x[0], o.x[1], Math.max(3, box.w / 80))) {
    line(ctx, px(v), box.y, px(v), box.y + box.h)
    text(ctx, label, px(v), box.y + box.h + 16, { color: DIM, align: 'center' })
  }
  for (const [v, label] of o.yTicks ?? niceTicks(o.y[0], o.y[1], Math.max(2, box.h / 45))) {
    line(ctx, box.x, py(v), box.x + box.w, py(v))
    text(ctx, label, box.x - 6, py(v), { color: DIM, align: 'right', base: 'middle' })
  }
  ctx.strokeStyle = SIM.axis
  line(ctx, box.x, box.y + box.h, box.x + box.w, box.y + box.h)
  line(ctx, box.x, box.y, box.x, box.y + box.h)
  text(ctx, o.xLabel, box.x + box.w, box.y + box.h + 33, { align: 'right' })
  text(ctx, o.yLabel, outer.x, outer.y + 10)
  return {
    box, px, py,
    ix: (p) => o.x[0] + ((p - box.x) / box.w) * (o.x[1] - o.x[0]),
    iy: (p) => o.y[0] + ((box.y + box.h - p) / box.h) * (o.y[1] - o.y[0]),
  }
}

export function line(ctx: Ctx, x1: number, y1: number, x2: number, y2: number) {
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.stroke()
}

/** Runs `fn` with drawing limited to `box`. */
export function clipped(ctx: Ctx, box: Box, fn: () => void) {
  ctx.save()
  ctx.beginPath()
  ctx.rect(box.x, box.y, box.w, box.h)
  ctx.clip()
  fn()
  ctx.restore()
}

/** Draws a data-space polyline, clipped to the plot. */
export function curve(ctx: Ctx, p: Plot, points: [number, number][], color: string, o: { width?: number; dash?: number[]; fill?: string } = {}) {
  if (!points.length) return
  clipped(ctx, p.box, () => {
    ctx.beginPath()
    // Far-off points are pulled in: browsers drop the dashes from extremely long lines
    for (const [x, y] of points) ctx.lineTo(p.px(x), Math.min(p.box.y + p.box.h * 3, Math.max(p.box.y - p.box.h * 3, p.py(y))))
    ctx.strokeStyle = color
    ctx.lineWidth = o.width ?? 2
    ctx.lineJoin = 'round'
    ctx.setLineDash(o.dash ?? [])
    ctx.stroke()
    if (o.fill) {
      ctx.lineTo(p.px(points[points.length - 1][0]), p.box.y + p.box.h)
      ctx.lineTo(p.px(points[0][0]), p.box.y + p.box.h)
      ctx.fillStyle = o.fill
      ctx.fill()
    }
  })
}

export function dot(ctx: Ctx, x: number, y: number, r: number, color: string) {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.fill()
}

/** n + 1 points of fn over [a, b]. */
export const sample = (a: number, b: number, n: number, fn: (x: number) => number): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => { const x = a + ((b - a) * i) / n; return [x, fn(x)] })
