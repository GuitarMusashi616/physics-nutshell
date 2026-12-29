import { useMemo, useRef, useState, type ReactNode } from 'react'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D } from '../../sims-kit'
import { arrow, ball, clamp, DIM, disc, fixedSteps, handle, layout, line, panel, plot, Row, text, usePlaying, useRefresh, type Box, type Ctx, type Pt } from '../../sims-kit/stage'
import { displacements, normalModes, phaseLag, response, stepDriven, toModes } from './model'

const COLORS = [SIM.cyan, SIM.orange, SIM.violet, SIM.green]
const TAU = 2 * Math.PI

export default function Oscillators() {
  const [mode, setMode] = useState<'coupled' | 'driven'>('coupled')
  const picker = <Choice label="Set-up" value={mode} onChange={setMode} options={[{ value: 'coupled', label: 'Joined together' }, { value: 'driven', label: 'Driven' }]} />
  return mode === 'coupled' ? <Coupled picker={picker} /> : <Driven picker={picker} />
}

/** Centimetres. One mass pulled aside, the rest at home. */
const pluck = (n: number) => Array.from({ length: n }, (_, i) => (i ? 0 : 8))
const MAX = 10

function Coupled({ picker }: { picker: ReactNode }) {
  const [n, setN] = useState(2)
  const [couple, setCouple] = useState(6)
  const wall = 40
  const modes = useMemo(() => normalModes(n, 1, wall, couple), [n, couple])
  const [amps, setAmps] = useState(() => toModes(modes, pluck(2)))
  const { playing, setPlaying, button } = usePlaying()
  const refresh = useRefresh()
  const time = useRef(0)
  const hold = useRef({ held: -1, x: [] as number[], homes: [] as number[], y: 0, cm: 1 })
  const start = (a: number[]) => { setAmps(a); time.current = 0 }

  const draw = (ctx: Ctx, w: number, h: number, dt: number) => {
    const d = hold.current
    if (playing && d.held < 0) time.current += dt
    const t = time.current
    const x = d.held < 0 ? displacements(modes, amps, t) : d.x
    const { main, panels, narrow } = layout(w, h, 2)

    const y = main.h * (narrow ? 0.36 : 0.24)
    const [x0, x1] = [main.w * 0.04 + 8, main.w * 0.96 - 8]
    const gap = (x1 - x0) / (n + 1)
    const size = Math.min(gap * 0.2, 30)
    const cm = (gap * 0.5 - size * 0.6) / MAX
    hold.current = { ...d, homes: x.map((_, i) => x0 + gap * (i + 1)), y, cm }
    const at = x.map((v, i) => x0 + gap * (i + 1) + v * cm)
    for (const [wx, side] of [[x0, -1], [x1, 1]] as const) {
      ctx.fillStyle = 'rgba(150,170,255,0.25)'
      ctx.fillRect(side < 0 ? wx - 8 : wx, y - 60, 8, 120)
    }
    line(ctx, [[x0, y + size + 3], [x1, y + size + 3]], SIM.axis, 1.5)
    // Each mass draws its last few seconds down the page, newest at the top
    const depth = main.h - y - size - 40
    x.forEach((_, i) => {
      const home = x0 + gap * (i + 1)
      const foot = y + size + 22
      line(ctx, [[home, foot], [home, foot + depth]], SIM.grid, 1)
      if (d.held >= 0) return
      const trace = Array.from({ length: 241 }, (_, j): Pt => [home + displacements(modes, amps, t - j / 40)[i] * cm, foot + (depth * j) / 240]).slice(0, Math.floor(t * 40) + 1)
      const fade = ctx.createLinearGradient(0, foot, 0, foot + depth)
      fade.addColorStop(0, COLORS[i])
      fade.addColorStop(1, `${COLORS[i]}00`)
      line(ctx, trace, fade, 2.5)
    })
    ;[x0, ...at].forEach((from, i) => {
      const to = i < n ? at[i] : x1
      const joint = i > 0 && i < n
      spring(ctx, [from + (i ? size : 0), y], [to - (i < n ? size : 0), y], joint ? 7 + couple / 6 : 12, joint ? SIM.yellow : DIM)
    })
    at.forEach((px, i) => {
      line(ctx, [[x0 + gap * (i + 1), y + size + 6], [x0 + gap * (i + 1), y + size + 16]], COLORS[i], 2)
      ball(ctx, px, y, size, COLORS[i])
      handle(ctx, px, y, SIM.text)
      const reach = x[i] * cm
      if (Math.abs(reach) > 4) arrow(ctx, x0 + gap * (i + 1), y - size - 16, px, y - size - 16, COLORS[i], 2.5)
    })
    text(ctx, 'Drag a mass and let go', 16, 22, { color: DIM })

    const from = Math.max(0, t - 12)
    plot(ctx, panels[0], {
      title: narrow ? 'Position (cm)' : 'Position from home (cm)', x: [from, from + 12], y: [-MAX, MAX], xLabel: 'time (s)',
      series: d.held < 0 ? x.map((_, i) => ({ color: COLORS[i], width: 1.8, points: Array.from({ length: 361 }, (_, j): Pt => { const s = from + ((t - from) * j) / 360; return [s, displacements(modes, amps, s)[i]] }) })) : [],
    })
    modeRows(ctx, panels[1], t)
    refresh()
  }

  const modeRows = (ctx: Ctx, b: Box, t: number) => {
    panel(ctx, b)
    text(ctx, 'Normal modes', b.x + 12, b.y + 15, { bold: true })
    const live = hold.current.held < 0 ? amps : toModes(modes, hold.current.x)
    const rh = (b.h - 34) / n
    const left = b.x + (b.w < 240 ? 70 : 110)
    const width = b.x + b.w - 16 - left
    modes.forEach((m, j) => {
      const y = b.y + 30 + rh * (j + 0.5)
      const swing = (live[j] / MAX) * Math.cos(m.omega * t) * rh * 0.46
      text(ctx, `Mode ${j + 1}`, b.x + 12, y - 8, { size: 12 })
      text(ctx, `${(m.omega / TAU).toFixed(2)} Hz`, b.x + 12, y + 8, { size: 12, color: DIM })
      line(ctx, [[left, y], [left + width, y]], SIM.grid, 1)
      const dots = m.shape.map((s, i): Pt => [left + (width * (i + 1)) / (n + 1), y - s * swing])
      line(ctx, [[left, y], ...dots, [left + width, y]], 'rgba(223,230,255,0.5)', 1.5)
      dots.forEach(([px, py], i) => disc(ctx, px, py, 5, COLORS[i]))
    })
  }

  const onPointer = (px: number, py: number, type: 'down' | 'move' | 'up') => {
    const d = hold.current
    if (type === 'down') {
      const now = displacements(modes, amps, time.current)
      d.held = d.homes.findIndex((home, i) => Math.hypot(px - home - now[i] * d.cm, py - d.y) < 34)
      d.x = now
    }
    if (d.held < 0) return
    d.x = d.x.map((v, i) => (i === d.held ? clamp((px - d.homes[i]) / d.cm, -MAX, MAX) : v))
    if (type === 'up') { start(toModes(modes, d.x)); d.held = -1 }
  }

  const beat = modes[1].omega - modes[0].omega
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label={`${n} masses joined by springs, moving as a mix of ${n} normal modes at ${modes.map((m) => (m.omega / TAU).toFixed(2)).join(', ')} hertz.`} />}
      controls={<>
        {picker}
        <Row>{button}<SimButton onClick={() => { start(toModes(modes, pluck(n))); setPlaying(true) }}>Pull one mass</SimButton></Row>
        <Slider label="Joining spring" unit="N/m" min={0} max={60} step={1} value={couple} onChange={(k) => { setCouple(k); start(toModes(normalModes(n, 1, wall, k), pluck(n))) }} />
        <Choice label="Masses" value={String(n)} onChange={(v) => { setN(+v); start(toModes(normalModes(+v, 1, wall, couple), pluck(+v))) }} options={['2', '3', '4'].map((value) => ({ value, label: value }))} />
        <Row>{modes.map((_, j) => <SimButton key={j} onClick={() => { start(modes.map((_, i) => (i === j ? 9 : 0))); setPlaying(true) }}>{`Only mode ${j + 1}`}</SimButton>)}</Row>
        {modes.map((_, j) => <Slider key={j} label={`Amount of mode ${j + 1}`} unit="cm" min={-MAX} max={MAX} step={0.5} value={amps[j] ?? 0} onChange={(v) => start(amps.map((a, i) => (i === j ? v : a)))} format={(v) => v.toFixed(1).replace('-', '−')} />)}
        <div>
          {n === 2 && <Readout label="Swap time" value={beat > 0.001 ? `${(Math.PI / beat).toFixed(1)} s` : 'never'} />}
          <Readout label="Slowest mode" value={`${(modes[0].omega / TAU).toFixed(3)} Hz`} />
          <Readout label="Fastest mode" value={`${(modes[n - 1].omega / TAU).toFixed(3)} Hz`} />
        </div>
      </>}
      note="Pull one mass and its motion drifts across to the other and back. Then press Only mode 1: everything moves in step and nothing is handed over. Any motion is a mix of modes. Each mass is 1 kg, each wall spring is 40 N/m, and there is no friction, so it never dies away."
    />
  )
}

const DRIVE = 1
const F0 = 1

function Driven({ picker }: { picker: ReactNode }) {
  const [f, setF] = useState(0.95)
  const [damping, setDamping] = useState(0.7)
  const { playing, setPlaying, button } = usePlaying()
  const refresh = useRefresh()
  const w0 = TAU * F0
  const w = TAU * f
  const sim = useRef({ y: [0, 0, 0], t: 0, saved: 0, steps: 0, trail: [[0, 0, 1]] as [number, number, number][] })
  const graph = useRef({ box: { x: 0, y: 0, w: 1, h: 1 } as Box, held: false })
  const curve = useMemo(() => Array.from({ length: 301 }, (_, i): Pt => { const x = 0.05 + (i / 300) * 2.45; return [x, response(TAU * x, w0, damping)] }), [damping, w0])

  const draw = (ctx: Ctx, cw: number, ch: number, dt: number) => {
    const s = sim.current
    if (playing) s.saved = fixedSteps(s.saved + dt, 1 / 480, () => {
      s.y = stepDriven(s.y, 1 / 480, w, w0, damping)
      s.t += 1 / 480
      if (++s.steps % 8 === 0) s.trail.push([s.t, s.y[0] * DRIVE, Math.cos(s.y[2]) * DRIVE])
      if (s.trail.length > 620) s.trail.shift()
    })
    const { main, panels, narrow } = layout(cw, ch, 2)
    const cx = main.w / 2
    const cm = (main.h * 0.27) / Math.max(12, response(w0, w0, damping) * 1.05)
    const top = main.h * (narrow ? 0.12 : 0.14)
    const rest = main.h * 0.58
    // The drive is only 1 cm, so it is drawn larger than the motion below
    const lift = 14
    const support = top - Math.cos(s.y[2]) * lift
    const y = rest - s.y[0] * DRIVE * cm
    const size = narrow ? 20 : 34
    line(ctx, [[cx - 90, support], [cx + 90, support]], SIM.orange, 6)
    text(ctx, `drive, ${DRIVE} cm`, cx + 102, support, { size: 12, color: SIM.orange })
    spring(ctx, [cx, support + 3], [cx, y - size], 16, DIM)
    line(ctx, [[cx - 130, rest], [cx + 130, rest]], SIM.axis, 1, [4, 6])
    const steady = response(w, w0, damping) * DRIVE
    for (const side of [-1, 1]) line(ctx, [[cx - 70, rest + side * steady * cm], [cx + 70, rest + side * steady * cm]], `${SIM.cyan}88`, 1.5)
    text(ctx, `${steady.toFixed(1)} cm`, cx + 78, rest - steady * cm, { size: 12, color: SIM.cyan })
    ball(ctx, cx, y, size, SIM.cyan)

    const from = Math.max(0, s.t - 10)
    const range = Math.max(2, Math.max(...s.trail.map((p) => Math.abs(p[1]))) * 1.15)
    plot(ctx, panels[0], {
      title: narrow ? 'Motion (cm)' : 'Motion over time (cm)', x: [from, from + 10], y: [-range, range], xLabel: 'time (s)',
      series: [
        { points: s.trail.map(([t, , p]): Pt => [t, p]), color: SIM.orange, width: 1.5 },
        { points: s.trail.map(([t, x]): Pt => [t, x]), color: SIM.cyan },
      ],
    })
    const peak = Math.max(...curve.map((p) => p[1])) * 1.12
    const map = plot(ctx, panels[1], { title: narrow ? 'Resonance' : 'Resonance: swing for each cm of drive', x: [0, 2.5], y: [0, peak], xLabel: 'drive frequency (Hz)', series: [{ points: curve, color: SIM.cyan, width: 2.5 }] })
    line(ctx, [[map.x(F0), map.inner.y], [map.x(F0), map.inner.y + map.inner.h]], `${SIM.yellow}88`, 1.5, [4, 5])
    if (!narrow) text(ctx, 'natural frequency', map.x(F0) + 8, map.inner.y + 10, { size: 12, color: SIM.yellow })
    line(ctx, [[map.x(f), map.inner.y], [map.x(f), map.inner.y + map.inner.h]], `${SIM.orange}66`, 1.5)
    handle(ctx, map.x(f), map.y(response(w, w0, damping)), SIM.orange)
    graph.current.box = map.inner
    refresh()
  }

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const { box } = graph.current
    if (type === 'down') graph.current.held = x > box.x - 10 && x < box.x + box.w + 10 && y > box.y - 10 && y < box.y + box.h + 30
    if (graph.current.held) setF(clamp(((x - box.x) / box.w) * 2.5, 0.1, 2.5))
    if (type === 'up') graph.current.held = false
  }

  const lag = (phaseLag(w, w0, damping) * 180) / Math.PI
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label={`A mass on a spring shaken at ${f.toFixed(2)} hertz. It swings ${response(w, w0, damping).toFixed(1)} times as far as the drive, ${lag.toFixed(0)} degrees behind it.`} />}
      controls={<>
        {picker}
        <Row>{button}<SimButton onClick={() => { sim.current = { y: [0, 0, 0], t: 0, saved: 0, steps: 0, trail: [[0, 0, DRIVE]] }; setPlaying(true) }}>Start from rest</SimButton></Row>
        <Slider label="Drive frequency" unit="Hz" min={0.1} max={2.5} step={0.01} value={f} onChange={setF} format={(v) => v.toFixed(2)} />
        <Slider label="Damping rate" unit="per s" min={0.3} max={8} step={0.1} value={damping} onChange={setDamping} format={(v) => v.toFixed(1)} />
        <Row>{([['Slow', 0.3], ['Resonance', 1], ['Fast', 2.2]] as const).map(([name, v]) => <SimButton key={name} onClick={() => setF(v)}>{name}</SimButton>)}</Row>
        <div>
          <Readout label="Swing" value={`${(response(w, w0, damping) * DRIVE).toFixed(2)} cm`} />
          <Readout label="Lag behind drive" value={`${lag.toFixed(0)}°`} />
          <Readout label="Quality factor Q" value={(w0 / damping).toFixed(1)} />
          <Readout label="Settling time" value={`${(2 / damping).toFixed(1)} s`} />
        </div>
      </>}
      note="Drag the ring along the resonance curve. Slow shaking carries the mass along in step. Near 1 Hz small pushes add up and it lags by 90°. Shake fast and it barely moves, the opposite way to the drive. Add damping and the peak gets lower and wider. The spring is ideal, and gravity only shifts the rest point."
    />
  )
}

function spring(ctx: Ctx, [x0, y0]: Pt, [x1, y1]: Pt, width: number, color: string) {
  const len = Math.hypot(x1 - x0, y1 - y0)
  const [ux, uy] = [(x1 - x0) / len, (y1 - y0) / len]
  const lead = Math.min(8, len * 0.1)
  const coils = 9
  const points: Pt[] = [[x0, y0]]
  for (let i = 0; i <= coils * 16; i++) {
    const u = i / (coils * 16)
    const along = lead + (len - 2 * lead) * u + Math.sin(u * Math.PI) * -Math.cos(u * coils * TAU) * Math.min(width * 0.6, len / 14)
    const off = Math.sin(u * coils * TAU) * width
    points.push([x0 + ux * along - uy * off, y0 + uy * along + ux * off])
  }
  points.push([x1, y1])
  line(ctx, points, color, 2)
}
