import { useMemo, useRef, useState } from 'react'
import { useReducedMotion } from '../../lib/motion'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D, useFrameLoop } from '../../sims-kit'
import { css, spectralColor } from '../blackbody/model'
import { clipped, curve, DIM, dot, line, plot, split, text, type Box, type Plot } from '../../sims-kit/chart'
import { at, curvature, history, hubbleTime, type History, type Universe } from './model'

const OURS: Universe = { matter: 0.315, radiation: 0, dark: 0.685, H0: 67.4 }
const PRESETS: { value: string; label: string; mix: Omit<Universe, 'H0'>; color: string }[] = [
  { value: 'ours', label: 'Ours', mix: OURS, color: SIM.cyan },
  { value: 'matter', label: 'Matter only', mix: { matter: 1, radiation: 0, dark: 0 }, color: SIM.blue },
  { value: 'light', label: 'Light only', mix: { matter: 0, radiation: 1, dark: 0 }, color: SIM.orange },
  { value: 'empty', label: 'Empty', mix: { matter: 0, radiation: 0, dark: 0 }, color: SIM.text },
  { value: 'crunch', label: 'Big crunch', mix: { matter: 3, radiation: 0, dark: 0 }, color: SIM.red },
]
/** The photons and neutrinos that really exist, too few to matter today but not early on */
const RELICS = 9.2e-5
const GYR_PER_SECOND = 2.6
const A_START = 0.2
/** Side of the repeating patch of galaxies, in today's billions of light years */
const TILE = 62
const GALAXIES = (() => {
  let s = 4242
  const rng = () => ((s = (s * 48271) % 2147483647) / 2147483647)
  const all: { x: number; y: number; angle: number; size: number }[] = [{ x: 0, y: 0, angle: 0.5, size: 1.25 }]
  while (all.length < 120) {
    const g = { x: (rng() - 0.5) * TILE, y: (rng() - 0.5) * TILE, angle: rng() * Math.PI, size: 0.7 + 0.5 * rng() }
    const wrap = (d: number) => Math.min(Math.abs(d), TILE - Math.abs(d))
    if (all.every((o) => Math.hypot(wrap(o.x - g.x), wrap(o.y - g.y)) > 3.6)) all.push(g)
  }
  return all
})()

/** The part of a history that fits on the chart, thinned for drawing */
const outline = (h: History) => h.t.map((t, i): [number, number] => [t, h.a[i]]).filter(([t, a], i) => (i % 6 === 0 || i === h.t.length - 1) && t < 50 && a < 4)

/** A small spiral galaxy, drawn once per colour and stamped from then on */
const sprites = new Map<string, HTMLCanvasElement>()
function sprite(color: string) {
  const known = sprites.get(color)
  if (known) return known
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const ctx = canvas.getContext('2d')!
  ctx.translate(32, 32)
  const haze = ctx.createRadialGradient(0, 0, 0, 0, 0, 32)
  haze.addColorStop(0, color)
  haze.addColorStop(1, 'transparent')
  ctx.globalAlpha = 0.75
  dot(ctx, 0, 0, 32, 'transparent')
  ctx.fillStyle = haze
  ctx.fill()
  ctx.globalAlpha = 1
  ctx.strokeStyle = color
  ctx.lineWidth = 5
  ctx.lineCap = 'round'
  for (const turn of [0, Math.PI]) {
    ctx.beginPath()
    for (let q = 0; q <= 20; q++) ctx.lineTo(1.4 * q * Math.cos(turn + q * 0.19), 1.4 * q * Math.sin(turn + q * 0.19))
    ctx.stroke()
  }
  dot(ctx, 0, 0, 8, '#fff')
  sprites.set(color, canvas)
  return canvas
}

export default function Expansion() {
  const [playing, setPlaying] = useState(!useReducedMotion())
  const [mix, setMix] = useState<Universe>(OURS)
  const u = useMemo(() => ({ ...mix, radiation: mix.radiation || (mix.matter > 0 ? RELICS : 0) }), [mix])
  const h = useMemo(() => history(u), [u])
  const span = useMemo(() => {
    const first = h.a.findIndex((a, i) => a >= A_START && h.t[i] <= 0)
    const last = h.a.findIndex((a, i) => h.t[i] > 0 && (a > 3.2 || a < A_START))
    return { from: h.t[Math.max(0, first)], to: h.t[last < 0 ? h.t.length - 1 : last] }
  }, [h])
  const [clock, setTime] = useState(playing ? span.from : 0)
  // Changing the mix can move the big bang past the time being shown
  const time = Math.min(span.to, Math.max(span.from, clock))
  const [home, setHome] = useState(0)
  const chart = useRef<Plot | null>(null)
  const field = useRef<{ box: Box; k: number } | null>(null)
  const scrubbing = useRef(false)
  const others = useMemo(() => PRESETS.map((p) => ({ color: p.color, line: outline(history({ ...p.mix, H0: mix.H0 })) })), [mix.H0])
  const ours = useMemo(() => outline(h), [h])
  const now = at(h, time)
  const T = hubbleTime(u.H0)

  useFrameLoop((dt) => setTime(time >= span.to ? span.from : time + dt * GYR_PER_SECOND), playing)
  const change = (d: Partial<Universe>) => { setMix({ ...mix, ...d }); if (!playing) setTime(0) }

  /** Galaxies near the home galaxy, at their distance now, in billions of light years */
  const visible = (halfW: number, halfH: number) => {
    const out: { x: number; y: number; angle: number; size: number; index: number }[] = []
    const me = GALAXIES[home]
    const reach = Math.ceil(Math.max(halfW, halfH) / now.a / TILE + 0.5)
    for (let i = -reach; i <= reach; i++) for (let j = -reach; j <= reach; j++) {
      GALAXIES.forEach((g, index) => {
        const x = (g.x - me.x + i * TILE) * now.a
        const y = (g.y - me.y + j * TILE) * now.a
        if (Math.abs(x) < halfW + 1 && Math.abs(y) < halfH + 1) out.push({ x, y, angle: g.angle, size: g.size, index })
      })
    }
    return out
  }

  /** Faster-receding galaxies look redder */
  const tint = (v: number) => {
    // In steps, so that few sprites are needed
    const f = Math.round(Math.min(1, Math.abs(v) / 2.5) * 12) / 12
    return now.H < 0 ? `rgb(${215 - 125 * f},${225 - 50 * f},255)` : `rgb(${215 + 40 * f},${225 - 130 * f},${255 - 145 * f})`
  }

  const drawField = (ctx: CanvasRenderingContext2D, b: Box) => {
    const k = Math.min(b.w, b.h * 1.6) / 38
    field.current = { box: b, k }
    const [cx, cy] = [b.x + b.w / 2, b.y + b.h / 2]
    clipped(ctx, b, () => {
      ctx.fillStyle = '#04050e'
      ctx.fillRect(b.x, b.y, b.w, b.h)
      const limit = T / Math.max(1e-3, Math.abs(now.H))
      if (limit * k < b.w) {
        ctx.strokeStyle = 'rgba(178,141,255,0.8)'
        ctx.setLineDash([5, 6])
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(cx, cy, limit * k, 0, 7)
        ctx.stroke()
        ctx.setLineDash([])
      }
      const fade = Math.min(1, 0.45 + now.a * 0.6)
      for (const g of visible(b.w / 2 / k, b.h / 2 / k)) {
        const [x, y] = [cx + g.x * k, cy + g.y * k]
        const color = tint((now.H * Math.hypot(g.x, g.y)) / T)
        const r = g.size * (b.w > 600 ? 11 : 7) * Math.min(1, 0.45 + now.a * 0.55)
        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(g.angle)
        ctx.globalAlpha = fade
        ctx.drawImage(sprite(color), -r, -r / 2, 2 * r, r)
        ctx.restore()
      }
      drawLight(ctx, cx, cy, k)
      ctx.strokeStyle = SIM.yellow
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(cx, cy, 16, 0, 7)
      ctx.stroke()
      text(ctx, 'you', cx, cy + 32, { align: 'center', color: SIM.yellow, back: true })
      if (limit * k < b.h * 0.47) text(ctx, 'here space recedes at the speed of light', cx, cy - limit * k - 8, { align: 'center', color: SIM.violet, back: true })
      ctx.strokeStyle = DIM
      ctx.lineWidth = 2
      line(ctx, b.x + 14, b.y + b.h - 14, b.x + 14 + 5 * k, b.y + b.h - 14)
      text(ctx, '5 billion light years', b.x + 14, b.y + b.h - 22, { back: true })
    })
  }

  /** One beam, sent when this film starts and arriving today. Its waves stretch as space does. */
  const drawLight = (ctx: CanvasRenderingContext2D, cx: number, cy: number, k: number) => {
    if (time > 0) return
    const stretch = now.a / at(h, span.from).a
    const d = now.a * now.reach * k
    const nm = 420 * stretch
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(-0.42)
    ctx.beginPath()
    const wave = 9 * stretch
    for (let s = -26; s <= 26; s += 1) ctx.lineTo(d + s * 1.6, 8 * Math.exp(-((s / 15) ** 2)) * Math.sin((2 * Math.PI * s * 1.6) / wave))
    ctx.strokeStyle = nm > 750 ? '#c2434f' : css(spectralColor(nm))
    ctx.lineWidth = 3
    ctx.stroke()
    ctx.restore()
  }

  const drawScale = (ctx: CanvasRenderingContext2D, b: Box) => {
    const p = plot(ctx, b, { x: [-16, 44], y: [0, 3.2], xLabel: 'billions of years from today', yLabel: 'Size of the universe (today = 1)' })
    chart.current = p
    for (const o of others) {
      ctx.globalAlpha = 0.28
      curve(ctx, p, o.line, o.color, { width: 1.5 })
      ctx.globalAlpha = 1
    }
    curve(ctx, p, ours, SIM.yellow, { width: 3 })
    ctx.setLineDash([3, 5])
    ctx.strokeStyle = SIM.axis
    line(ctx, p.px(0), p.box.y, p.px(0), p.box.y + p.box.h)
    ctx.setLineDash([])
    text(ctx, 'today', p.px(0) + 5, p.box.y + 12, { color: DIM })
    clipped(ctx, p.box, () => dot(ctx, p.px(time), p.py(now.a), 7, SIM.yellow))
  }

  const drawHubble = (ctx: CanvasRenderingContext2D, b: Box) => {
    const p = plot(ctx, b, { x: [0, 20], y: now.H < 0 ? [-3, 0] : [0, 3], xLabel: 'distance (billion light years)', yLabel: 'Speed away from you (× light)' })
    curve(ctx, p, [[0, 0], [20, (20 * now.H) / T]], SIM.axis, { dash: [5, 5], width: 1.5 })
    clipped(ctx, p.box, () => {
      for (const g of visible(20, 20)) {
        const d = Math.hypot(g.x, g.y)
        const v = (d * now.H) / T
        dot(ctx, p.px(d), p.py(v), 3, tint(v))
      }
    })
    text(ctx, 'slope = Hubble rate', p.box.x + 10, p.box.y + 12, { color: DIM, back: true })
  }

  const draw = (ctx: CanvasRenderingContext2D, w: number, hh: number) => {
    const wide = w > 620
    const top = hh * (wide ? 0.6 : 0.52)
    drawField(ctx, { x: 0, y: 0, w, h: top })
    const lower = { y: top + 10, h: hh - top - 14 }
    if (!wide) return drawScale(ctx, { x: 10, w: w - 16, ...lower })
    const [a, b] = split(w, 100, 0.56, 14)
    drawScale(ctx, { x: a.x, w: a.w, ...lower })
    drawHubble(ctx, { x: b.x, w: b.w, ...lower })
  }

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const p = chart.current
    const f = field.current
    if (type === 'up') { scrubbing.current = false; return }
    if (type === 'down' && f && y < f.box.h) {
      const [px, py] = [(x - f.box.w / 2) / f.k, (y - f.box.h / 2) / f.k]
      const near = visible(f.box.w / 2 / f.k, f.box.h / 2 / f.k).map((g) => ({ index: g.index, d: Math.hypot(g.x - px, g.y - py) * f.k })).sort((a, b) => a.d - b.d)[0]
      if (near && near.d < 24) setHome(near.index)
      return
    }
    if (type === 'down' && p && x < p.box.x + p.box.w + 10) scrubbing.current = true
    if (scrubbing.current && p) { setPlaying(false); setTime(Math.min(span.to, Math.max(span.from, p.ix(x)))) }
  }

  const k = curvature(u)
  const preset = PRESETS.find((p) => p.mix.matter === mix.matter && p.mix.radiation === mix.radiation && p.mix.dark === mix.dark)?.value ?? ''
  const shift = 1 / now.a - 1
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label="Galaxies drifting apart as space grows, with the size of the universe plotted against time" />}
      controls={
        <>
          <Choice label="Universe" value={preset} options={PRESETS} onChange={(v) => { const p = PRESETS.find((q) => q.value === v)!; setMix({ matter: p.mix.matter, radiation: p.mix.radiation, dark: p.mix.dark, H0: mix.H0 }); if (!playing) setTime(0) }} />
          <Slider label="Time from today" value={time} min={span.from} max={span.to} step={0.01} unit="billion yr" format={(v) => (Math.round(v * 10) / 10 + 0).toFixed(1).replace('-', '−')} onChange={(v) => { setPlaying(false); setTime(v) }} />
          <SimButton onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</SimButton>
          <Slider label="Matter Ωm" value={mix.matter} min={0} max={3} step={0.005} onChange={(matter) => change({ matter })} />
          <Slider label="Light Ωr" value={mix.radiation} min={0} max={1} step={0.01} onChange={(radiation) => change({ radiation })} />
          <Slider label="Dark energy ΩΛ" value={mix.dark} min={0} max={1.2} step={0.005} onChange={(dark) => change({ dark })} />
          <Slider label="Hubble rate today" value={mix.H0} min={50} max={90} step={0.1} unit="km/s/Mpc" format={(v) => v.toFixed(1)} onChange={(H0) => change({ H0 })} />
          <Readout label="Age today" value={h.bang === null ? 'no beginning' : `${(-h.bang).toFixed(1)} billion yr`} />
          <Readout label="Big crunch" value={h.crunch === null ? 'none in sight' : `in ${h.crunch.toFixed(0)} billion yr`} />
          <Readout label="Shape of space" value={Math.abs(k) < 0.002 ? 'flat' : k > 0 ? 'open' : 'closed'} />
          <Readout label="Size now" value={`${now.a.toFixed(2)} × today`} />
          <Readout label="Redshift seen today" value={time < 0 && shift > 0 ? `z = ${shift.toFixed(2)}` : '–'} />
          <Readout label="Hubble rate now" value={`${(now.H * u.H0).toFixed(0).replace('-', '−')} km/s/Mpc`} />
          <Readout label="Background glow" value={`${(2.725 / now.a).toFixed(2)} K`} />
          <SimButton onClick={() => setHome((home + 7) % GALAXIES.length)}>Move to another galaxy</SimButton>
        </>
      }
      note="Click any galaxy to live there: everything still rushes away from you, so nowhere is the centre. The coloured wave is light sent as the film starts, due to reach you today, stretched by exactly as much as space has grown. Take away the dark energy and the growth slows; add enough matter and it reverses. The film starts when the universe was a fifth of its present size. Galaxies are drawn far too big, and their own small motions are left out."
    />
  )
}
