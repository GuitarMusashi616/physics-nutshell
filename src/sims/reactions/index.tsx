import { useRef, useState } from 'react'
import { useReducedMotion } from '../../lib/motion'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D, useFrameLoop } from '../../sims-kit'
import { curve, DIM, dot, line, plot, text, type Box, type Plot } from '../../sims-kit/chart'
import { equilibrium, equilibriumK, quotient, rates, react, type Mix } from './model'

const WINDOW = 30
const PER_MOLAR = 45
const EA_RANGE = [32, 60] as const
const COLORS = [SIM.blue, SIM.orange, SIM.green] as const
const NAMES = ['A', 'B', 'C'] as const

/** One drawn molecule. `glow` marks one that has just joined or split. */
interface Particle { kind: 0 | 1 | 2; x: number; y: number; vx: number; vy: number; angle: number; glow: number }

const spawn = (kind: 0 | 1 | 2, x = Math.random(), y = Math.random(), glow = 0): Particle => {
  const a = Math.random() * 2 * Math.PI
  return { kind, x, y, vx: Math.cos(a), vy: Math.sin(a), angle: a, glow }
}

export default function Reactions() {
  const [playing, setPlaying] = useState(!useReducedMotion())
  const [T, setT] = useState(300)
  const [heat, setHeat] = useState<'exo' | 'endo'>('exo')
  const [Ea, setEa] = useState(40)
  const [shown, setShown] = useState<Mix>([1, 1, 0])
  const cond = { T, Ea, dH: heat === 'exo' ? -30 : 30 }
  const mix = useRef<Mix>([1, 1, 0])
  const time = useRef(0)
  const clock = useRef(0)
  const history = useRef<[t: number, mix: Mix][]>([[0, [1, 1, 0]]])
  const particles = useRef<Particle[]>([])
  const energyPlot = useRef<Plot | null>(null)
  const dragging = useRef(false)

  const add = (i: 0 | 1 | 2, amount: number) => {
    mix.current = mix.current.map((v, j) => (j === i ? Math.min(3, v + amount) : v)) as Mix
    history.current.push([time.current, mix.current])
    setShown(mix.current)
  }
  const reset = () => {
    mix.current = [1, 1, 0]
    time.current = 0
    history.current = [[0, mix.current]]
    particles.current = []
    setShown(mix.current)
  }

  useFrameLoop((dt) => {
    time.current += dt
    mix.current = react(mix.current, cond, dt)
    history.current.push([time.current, mix.current])
    while (history.current.length > 2 && history.current[1][0] < time.current - WINDOW) history.current.shift()
    clock.current += dt
    if (clock.current > 0.15) { clock.current = 0; setShown(mix.current) }
    move(dt)
  }, playing)

  /** The particles illustrate the concentrations: joins and splits keep the drawn counts matched to the maths. */
  const move = (dt: number) => {
    const ps = particles.current
    const speed = 0.16 * Math.sqrt(T / 300)
    for (const p of ps) {
      p.x += p.vx * speed * dt
      p.y += p.vy * speed * dt
      p.angle += dt * 1.5
      p.glow = Math.max(0, p.glow - dt * 1.6)
      if (p.x < 0 || p.x > 1) { p.vx = Math.abs(p.vx) * (p.x < 0 ? 1 : -1); p.x = Math.min(1, Math.max(0, p.x)) }
      if (p.y < 0 || p.y > 1) { p.vy = Math.abs(p.vy) * (p.y < 0 ? 1 : -1); p.y = Math.min(1, Math.max(0, p.y)) }
    }
  }

  const sync = () => {
    const ps = particles.current
    const target = mix.current.map((v) => Math.round(v * PER_MOLAR))
    const count = [0, 0, 0]
    for (const p of ps) count[p.kind]++
    while (count[2] < target[2] && count[0] > target[0] && count[1] > target[1]) {
      let best: [Particle, Particle] | null = null
      let d = Infinity
      for (const a of ps) if (a.kind === 0) for (const b of ps) if (b.kind === 1) {
        const r = (a.x - b.x) ** 2 + (a.y - b.y) ** 2
        if (r < d) { d = r; best = [a, b] }
      }
      const [a, b] = best!
      ps.splice(ps.indexOf(a), 1)
      ps.splice(ps.indexOf(b), 1)
      ps.push(spawn(2, (a.x + b.x) / 2, (a.y + b.y) / 2, 1))
      count[0]--; count[1]--; count[2]++
    }
    while (count[2] > target[2] && count[0] < target[0] && count[1] < target[1]) {
      const c = ps.splice(ps.findIndex((p) => p.kind === 2), 1)[0]
      const a = spawn(0, c.x, c.y, 1)
      ps.push(a, { ...a, kind: 1, vx: -a.vx, vy: -a.vy })
      count[0]++; count[1]++; count[2]--
    }
    for (const k of [0, 1, 2] as const) {
      while (count[k] < target[k]) { ps.push(spawn(k)); count[k]++ }
      while (count[k] > target[k]) { ps.splice(ps.findIndex((p) => p.kind === k), 1); count[k]-- }
    }
  }

  const drawBox = (ctx: CanvasRenderingContext2D, b: Box) => {
    ctx.fillStyle = 'rgba(90,169,255,0.05)'
    ctx.strokeStyle = SIM.axis
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.roundRect(b.x, b.y, b.w, b.h, 14)
    ctx.fill()
    ctx.stroke()
    sync()
    const r = Math.min(11, Math.max(5, Math.sqrt(b.w * b.h) / 50))
    for (const p of particles.current) {
      const x = b.x + r * 2 + p.x * (b.w - r * 4)
      const y = b.y + r * 2 + p.y * (b.h - r * 4)
      if (p.glow > 0) {
        ctx.globalAlpha = p.glow * 0.45
        dot(ctx, x, y, r * (2 + 2.5 * (1 - p.glow)), p.kind === 2 ? SIM.green : SIM.yellow)
        ctx.globalAlpha = 1
      }
      if (p.kind < 2) dot(ctx, x, y, r, COLORS[p.kind])
      else {
        const [dx, dy] = [Math.cos(p.angle) * r * 0.8, Math.sin(p.angle) * r * 0.8]
        ctx.lineWidth = r * 2 + 5
        ctx.lineCap = 'round'
        ctx.strokeStyle = SIM.green
        line(ctx, x - dx, y - dy, x + dx, y + dy)
        ctx.lineCap = 'butt'
        dot(ctx, x - dx, y - dy, r, COLORS[0])
        dot(ctx, x + dx, y + dy, r, COLORS[1])
      }
    }
  }

  const drawEnergy = (ctx: CanvasRenderingContext2D, b: Box) => {
    const p = plot(ctx, b, { x: [0, 1], y: [-42, 72], xLabel: 'progress of the reaction', yLabel: 'Energy (kJ/mol)', xTicks: [] })
    energyPlot.current = p
    const smooth = (t: number) => t * t * (3 - 2 * t)
    const level = (x: number) =>
      x < 0.2 ? 0 : x < 0.5 ? Ea * smooth((x - 0.2) / 0.3) : x < 0.8 ? Ea + (cond.dH - Ea) * smooth((x - 0.5) / 0.3) : cond.dH
    curve(ctx, p, Array.from({ length: 101 }, (_, i) => [i / 100, level(i / 100)]), SIM.violet, { width: 3, fill: 'rgba(178,141,255,0.1)' })
    text(ctx, 'A + B', p.px(0.1), p.py(0) - 9, { align: 'center' })
    text(ctx, 'C', p.px(0.9), p.py(cond.dH) - 9, { align: 'center' })
    ctx.strokeStyle = SIM.yellow
    ctx.lineWidth = 1.5
    line(ctx, p.px(0.5), p.py(0), p.px(0.5), p.py(Ea) + 3)
    text(ctx, `Ea = ${Ea}`, p.px(0.5) + 6, p.py(Ea * 0.25), { color: SIM.yellow, base: 'middle' })
    dot(ctx, p.px(0.5), p.py(Ea), 7, SIM.yellow)
  }

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const wide = w > 620
    const top = h * (wide ? 0.5 : 0.46)
    drawBox(ctx, wide ? { x: 16, y: 16, w: w * 0.6 - 24, h: top - 16 } : { x: 12, y: 12, w: w - 24, h: top - 12 })
    energyPlot.current = null
    if (wide) drawEnergy(ctx, { x: w * 0.6 + 14, y: 18, w: w * 0.4 - 28, h: top - 8 })
    const t1 = Math.max(WINDOW, time.current)
    const max = Math.max(1.05, ...history.current.map(([, m]) => Math.max(...m))) * 1.08
    const p = plot(ctx, { x: 16, y: top + 18, w: w - 28, h: h - top - 24 }, { x: [t1 - WINDOW, t1], y: [0, max], xLabel: 'time (s)', yLabel: 'Concentration (mol/L)' })
    const end = equilibrium(mix.current, cond)
    NAMES.forEach((name, i) => {
      curve(ctx, p, [[t1 - WINDOW, end[i]], [t1, end[i]]], COLORS[i], { dash: [3, 6], width: 1 })
      // A and B often coincide, so A is drawn wider beneath B
      curve(ctx, p, history.current.map(([t, m]) => [t, m[i]]), COLORS[i], { width: i === 0 ? 6 : 2.5 })
      const x = p.box.x + p.box.w - 96 + i * 34
      dot(ctx, x, top + 24, 5, COLORS[i])
      text(ctx, name, x + 9, top + 28)
    })
    if (wide) text(ctx, 'dashed: where it is heading', p.box.x + p.box.w - 112, top + 28, { color: DIM, align: 'right' })
  }

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const p = energyPlot.current
    if (type === 'down') dragging.current = !!p && x > p.box.x && y < p.box.y + p.box.h
    if (type === 'up') dragging.current = false
    if (p && dragging.current) setEa(Math.round(Math.min(EA_RANGE[1], Math.max(EA_RANGE[0], p.iy(y)))))
  }

  const r = rates(shown, cond)
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label="Molecules A and B joining into C and splitting again, with concentrations plotted against time" />}
      controls={
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {NAMES.map((name, i) => <SimButton key={name} onClick={() => add(i as 0 | 1 | 2, 0.5)}>Add {name}</SimButton>)}
          </div>
          <Slider label="Temperature" value={T} min={260} max={400} step={1} unit="K" onChange={setT} />
          <Slider label="Activation energy" value={Ea} min={EA_RANGE[0]} max={EA_RANGE[1]} step={1} unit="kJ/mol" onChange={setEa} />
          <Choice label="Making C" value={heat} options={[{ value: 'exo', label: 'Releases heat' }, { value: 'endo', label: 'Absorbs heat' }]} onChange={setHeat} />
          <Readout label="Forward rate" value={`${r.forward.toPrecision(2)} mol/L/s`} />
          <Readout label="Reverse rate" value={`${r.reverse.toPrecision(2)} mol/L/s`} />
          <Readout label="Q = [C]/([A][B])" value={shown[0] * shown[1] > 1e-6 ? `${quotient(shown).toFixed(2)} L/mol` : '–'} />
          <Readout label="K, where Q settles" value={`${equilibriumK(cond).toFixed(2)} L/mol`} />
          <SimButton onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</SimButton>
          <SimButton onClick={reset}>Reset</SimButton>
        </>
      }
      note="Wait for the lines to go flat: molecules still join and split, at equal rates. Then add A and watch B fall as some of the extra A is used up (Le Chatelier). Heating shifts a heat-releasing reaction back towards A and B. Lowering the activation energy, as a catalyst does, only gets you there sooner. The curves come from the rate equations. The moving molecules are drawn to match them, not simulated."
    />
  )
}
