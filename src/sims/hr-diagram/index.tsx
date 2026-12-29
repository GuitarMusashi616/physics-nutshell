import { useMemo, useRef, useState } from 'react'
import { useReducedMotion } from '../../lib/motion'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D, useFrameLoop } from '../../sims-kit'
import { css, glowColor } from '../blackbody/model'
import { clipped, curve, DIM, dot, line, plot, split, text, type Box, type Plot } from '../../sims-kit/chart'
import { filmLength, newborn, radius, starAt, SUPERNOVA_MASS, track, UNIVERSE_AGE, whiteDwarfMass, whiteDwarfRadius, type Stage, type Star } from './model'

const M_RANGE = [0.1, 25] as const
/** Earth's distance from the Sun, in solar radii */
const EARTH_ORBIT = 215
const lg = Math.log10
const X: [number, number] = [lg(190000), lg(2300)]
const Y: [number, number] = [-4.6, 6.3]
const PRESETS = [{ value: '0.12', label: 'Proxima' }, { value: '1', label: 'Sun' }, { value: '2.1', label: 'Sirius' }, { value: '15', label: 'Betelgeuse' }]
const LANDMARKS: [name: string, star: Star, side: 'left' | 'right'][] = [
  ['Sun', { T: 5772, L: 1 }, 'right'], ['Sirius A', { T: 9940, L: 25 }, 'left'], ['Sirius B', { T: 25000, L: 0.056 }, 'left'],
  ['Betelgeuse', { T: 3600, L: 1e5 }, 'right'], ['Rigel', { T: 12100, L: 1.2e5 }, 'left'], ['Arcturus', { T: 4290, L: 170 }, 'right'], ['Proxima', { T: 2990, L: 0.0016 }, 'right'],
]

const STAGE_COLORS: Record<Stage, string> = {
  'Main sequence': SIM.blue, Subgiant: SIM.yellow, 'Red giant': SIM.red, 'Helium burning': SIM.green, 'Second giant climb': SIM.orange,
  'Planetary nebula': SIM.cyan, 'White dwarf': SIM.violet, Swelling: SIM.yellow, 'Red supergiant': SIM.red,
}

interface Speck { star: Star; color: string; r: number }

/** A made-up neighbourhood of stars, so the diagram's regions show */
function population(): Speck[] {
  let s = 20260
  const rng = () => ((s = (s * 48271) % 2147483647) / 2147483647)
  const out: Speck[] = []
  const add = (star: Star) => out.push({ star, color: css(glowColor(star.T), 0.6), r: 1.1 + 0.32 * Math.max(0, lg(radius(star)) + 1) })
  for (let i = 0; i < 520; i++) {
    const { T, L } = newborn(0.1 * 250 ** (rng() ** 1.25))
    const age = rng()
    add({ T: T * (1 - 0.05 * age + 0.02 * rng()), L: L * (1 + 0.8 * age) })
  }
  for (let i = 0; i < 110; i++) {
    const climb = rng() ** 1.6
    add({ T: 5000 - 1600 * climb + 250 * (rng() - 0.5), L: 10 ** (0.7 + 2.5 * climb + 0.2 * rng()) })
  }
  for (let i = 0; i < 70; i++) {
    const T = 6000 * 5 ** rng()
    add({ T, L: whiteDwarfRadius(0.5 + 0.3 * rng()) ** 2 * (T / 5772) ** 4 })
  }
  return out
}

const age = (Myr: number) => (Myr >= 1000 ? `${(Myr / 1000).toFixed(2)} billion yr` : Myr >= 10 ? `${Myr.toFixed(1)} million yr` : `${Myr.toFixed(2)} million yr`)
const figure = (v: number) => (v >= 1000 ? Number(v.toPrecision(3)).toLocaleString('en') : Number(v.toPrecision(2)).toString())
const fate = (M: number) => (M < 0.85 ? 'Still going' : M < SUPERNOVA_MASS ? 'White dwarf' : M < 20 ? 'Neutron star' : 'Likely black hole')

export default function HrDiagram() {
  const [playing, setPlaying] = useState(!useReducedMotion())
  const [mass, setMass] = useState(1)
  const [life, setLife] = useState(0)
  const chart = useRef<Plot | null>(null)
  const dragging = useRef(false)
  /** Pixels per solar radius, eased so that zooming can be followed */
  const zoom = useRef(0)
  const specks = useMemo(population, [])
  const path = useMemo(() => track(mass), [mass])
  const star = starAt(path, life)
  const R = radius(star)
  const done = life >= 1
  const explodes = mass >= SUPERNOVA_MASS

  useFrameLoop((dt) => setLife((v) => Math.min(1, v + dt / filmLength(path))), playing && !done)
  const choose = (M: number) => { setMass(M); setLife(0) }

  const drawChart = (ctx: CanvasRenderingContext2D, b: Box) => {
    const p = plot(ctx, b, {
      x: X, y: Y, xLabel: 'surface temperature (K), hot to cool', yLabel: 'Brightness (Suns)',
      xTicks: [100000, 30000, 10000, 5000, 3000].map((T) => [lg(T), T.toLocaleString('en')]),
      yTicks: [-4, -2, 0, 2, 4, 6].map((e) => [e, ['10⁻⁴', '0.01', '1', '100', '10⁴', '10⁶'][e / 2 + 2]]),
    })
    chart.current = p
    const at = (s: Star): [number, number] => [p.px(lg(s.T)), p.py(lg(s.L))]
    clipped(ctx, p.box, () => {
      ctx.setLineDash([2, 6])
      ctx.strokeStyle = 'rgba(200,212,255,0.28)'
      for (const r of [0.01, 0.1, 1, 10, 100, 1000]) {
        const L = (T: number) => 2 * lg(r) + 4 * lg(T / 5772)
        line(ctx, p.px(X[0]), p.py(L(190000)), p.px(X[1]), p.py(L(2300)))
        // Label each line where it leaves the bottom or the right
        const T = Math.max(2500, 5772 * 10 ** ((Y[0] + 0.45 - 2 * lg(r)) / 4))
        if (b.w > 400) text(ctx, `${r} R☉`, p.px(lg(T)) - 4, p.py(L(T)) - 5, { size: 11, color: DIM, align: 'right' })
      }
      ctx.setLineDash([])
      for (const s of specks) dot(ctx, ...at(s.star), s.r, s.color)
    })
    text(ctx, 'main sequence', p.px(lg(23000)), p.py(2.6), { color: DIM, align: 'right' })
    text(ctx, 'white dwarfs', p.px(lg(34000)), p.py(-2.1), { color: DIM, align: 'right' })
    if (b.w > 400) text(ctx, 'giants', p.px(lg(5600)), p.py(2.6), { color: DIM, align: 'right' })
    for (const [name, s, side] of LANDMARKS) {
      const [x, y] = at(s)
      ctx.strokeStyle = SIM.text
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(x, y, 4, 0, 7)
      ctx.stroke()
      const flip = side === 'right' && x + 70 > p.box.x + p.box.w
      text(ctx, name, x + (side === 'left' || flip ? -8 : 8), y - 6, { size: 11, align: side === 'left' || flip ? 'right' : 'left' })
    }
    curve(ctx, p, path.map((s) => [lg(s.T), lg(s.L)]), 'rgba(255,209,102,0.4)', { width: 1.5, dash: [4, 4] })
    const walked = Array.from({ length: 161 }, (_, i) => starAt(path, (life * i) / 160))
    curve(ctx, p, walked.map((s) => [lg(s.T), lg(s.L)]), SIM.yellow, { width: 2.5 })
    clipped(ctx, p.box, () => {
      const [x, y] = at(star)
      const r = 6 + 2.6 * Math.max(0, lg(R) + 0.5)
      const color = glowColor(star.T)
      const glow = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 3)
      glow.addColorStop(0, css(color, 0.7))
      glow.addColorStop(1, css(color, 0))
      dot(ctx, x, y, r * 3, 'transparent')
      ctx.fillStyle = glow
      ctx.fill()
      dot(ctx, x, y, r, css(color))
      ctx.strokeStyle = SIM.bg
      ctx.lineWidth = 1.5
      ctx.stroke()
    })
  }

  const ball = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, T: number) => {
    const color = glowColor(T)
    const shown = Math.max(1.2, r)
    const glow = ctx.createRadialGradient(x, y, shown * 0.8, x, y, shown * 1.5 + 8)
    glow.addColorStop(0, css(color, 0.55))
    glow.addColorStop(1, css(color, 0))
    dot(ctx, x, y, shown * 1.5 + 8, 'transparent')
    ctx.fillStyle = glow
    ctx.fill()
    const disc = ctx.createRadialGradient(x, y, 0, x, y, shown)
    disc.addColorStop(0, css(color.map((v) => v + (255 - v) * 0.5) as typeof color))
    disc.addColorStop(0.7, css(color))
    disc.addColorStop(1, css(color.map((v) => v * 0.7) as typeof color))
    dot(ctx, x, y, shown, 'transparent')
    ctx.fillStyle = disc
    ctx.fill()
  }

  const drawSizes = (ctx: CanvasRenderingContext2D, b: Box, dt: number) => {
    const target = Math.min(b.h * 0.36, b.w * 0.2) / Math.max(R, 1)
    zoom.current = zoom.current ? zoom.current * (target / zoom.current) ** Math.min(1, dt * 5) : target
    const k = zoom.current
    clipped(ctx, b, () => {
      const y = b.y + b.h * 0.5
      const x = b.x + b.w * 0.33
      const sunX = b.x + b.w * 0.78
      if (EARTH_ORBIT * k < b.h) {
        ctx.setLineDash([4, 5])
        ctx.strokeStyle = SIM.blue
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(sunX, y, EARTH_ORBIT * k, 0, 7)
        ctx.stroke()
        ctx.setLineDash([])
        if (EARTH_ORBIT * k > 8) text(ctx, 'Earth’s orbit', sunX, y + EARTH_ORBIT * k + 16, { color: SIM.blue, align: 'center', back: true })
      }
      ball(ctx, x, y, R * k, star.T)
      ball(ctx, sunX, y, k, 5772)
      if (done && explodes) {
        ctx.strokeStyle = SIM.orange
        ctx.lineWidth = 2
        for (let i = 0; i < 24; i++) {
          const a = (i * Math.PI) / 12
          line(ctx, x + Math.cos(a) * R * k * 1.12, y + Math.sin(a) * R * k * 1.12, x + Math.cos(a) * R * k * 1.35, y + Math.sin(a) * R * k * 1.35)
        }
      }
      text(ctx, 'To scale', b.x, b.y + 12)
      text(ctx, `this star: ${figure(R)} R☉`, x, b.y + b.h - 8, { align: 'center', back: true })
      text(ctx, 'Sun today', sunX, b.y + b.h - 8, { align: 'center', back: true })
    })
  }

  /** The life with every year the same length. White dwarfs cool for ever, so they are left out. */
  const drawTimeline = (ctx: CanvasRenderingContext2D, b: Box) => {
    const living = path.filter((s) => s.stage !== 'White dwarf')
    const total = living[living.length - 1].age
    const spans = new Map<string, [from: number, to: number]>()
    living.slice(1).forEach((s, i) => spans.set(s.stage, [spans.get(s.stage)?.[0] ?? living[i].age, s.age]))
    text(ctx, 'The same life with every year equally long, up to its death', b.x, b.y + 12)
    const x = (t: number) => b.x + (t / total) * b.w
    const longest = [...spans].sort((p, q) => q[1][1] - q[1][0] - (p[1][1] - p[1][0])).slice(0, 4)
    for (const [stage, [from, to]] of spans) {
      ctx.fillStyle = STAGE_COLORS[stage as Stage]
      ctx.fillRect(x(from), b.y + 26, Math.max(1, x(to) - x(from)), 22)
    }
    longest.forEach(([stage, [from, to]], i) => {
      const [col, row] = [i % 2, Math.floor(i / 2)]
      dot(ctx, b.x + 5 + (col * b.w) / 2, b.y + 76 + row * 22, 5, STAGE_COLORS[stage as Stage])
      const share = ((to - from) / total) * 100
      text(ctx, `${stage} ${share < 1 ? '<1' : share.toFixed(0)}%`, b.x + 16 + (col * b.w) / 2, b.y + 80 + row * 22)
    })
    ctx.fillStyle = SIM.text
    ctx.fillRect(x(Math.min(total, star.age)) - 1.5, b.y + 21, 3, 32)
  }

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number, dt: number) => {
    const wide = w > 620
    const [a, b] = wide ? split(w, h, 0.64, 12) : split(1, 1)
    if (wide) {
      drawChart(ctx, a)
      drawSizes(ctx, { ...b, h: b.h * 0.72 }, dt)
      drawTimeline(ctx, { ...b, y: b.y + b.h * 0.76, h: b.h * 0.24 })
    } else {
      drawChart(ctx, { x: 8, y: 6, w: w - 12, h: h * 0.7 })
      drawSizes(ctx, { x: 12, y: h * 0.71, w: w - 24, h: h * 0.29 - 4 }, dt)
    }
  }

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const p = chart.current
    if (type === 'up' || !p) { dragging.current = false; return }
    if (type === 'down') dragging.current = x > p.box.x && x < p.box.x + p.box.w && y > p.box.y && y < p.box.y + p.box.h
    if (!dragging.current) return
    let best = { M: 1, d: Infinity }
    for (let M = M_RANGE[0]; M <= M_RANGE[1]; M *= 1.03) {
      const s = newborn(M)
      const d = Math.hypot(p.px(lg(s.T)) - x, p.py(lg(s.L)) - y)
      if (d < best.d) best = { M, d }
    }
    choose(Number(best.M.toPrecision(2)))
  }

  const stage = done ? (explodes ? 'Supernova' : star.stage) : star.stage
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label={`Hertzsprung-Russell diagram with the life of a ${figure(mass)} solar mass star, and the star drawn beside the Sun`} />}
      controls={
        <>
          <Slider label="Mass at birth" value={lg(mass)} min={lg(M_RANGE[0])} max={lg(M_RANGE[1])} step={0.01} unit="Suns" format={(v) => figure(10 ** v)} onChange={(v) => choose(Number((10 ** v).toPrecision(2)))} />
          <Choice label="A star like" value={String(mass)} options={PRESETS} onChange={(v) => choose(Number(v))} />
          <Slider label="Through its life" value={life * 100} min={0} max={100} step={0.5} unit="%" format={(v) => v.toFixed(0)} onChange={(v) => { setPlaying(false); setLife(v / 100) }} />
          <SimButton onClick={() => { if (done) setLife(0); setPlaying(done || !playing) }}>{done ? 'Play again' : playing ? 'Pause' : 'Play'}</SimButton>
          <Readout label="Stage" value={stage} />
          <Readout label="Age" value={age(star.age)} />
          <Readout label="Surface" value={`${figure(star.T)} K`} />
          <Readout label="Brightness" value={`${figure(star.L)} Suns`} />
          <Readout label="Radius" value={R < 0.05 ? `${figure(R * 109)} Earths` : `${figure(R)} Suns`} />
          <Readout label="What it leaves" value={fate(mass)} />
          {mass >= 0.85 && !explodes && <Readout label="Mass left at the end" value={`${whiteDwarfMass(mass).toFixed(2)} Suns`} />}
        </>
      }
      note={`Drag along the main sequence to pick a mass. Ten times the mass burns thousands of times brighter, so it dies hundreds of times sooner. The film slows down for short stages: most of a real life is spent on the main sequence. A white dwarf then cools for ever; the film stops after two billion years of that. Light stars stop at ${UNIVERSE_AGE / 1000} billion years because none has had time to finish. Tracks are smoothed from published models, for single stars that do not spin. The faint stars are made up; the circled ones are real. R☉ is the Sun's radius.`}
    />
  )
}
