import { useMemo, useRef, useState, type ReactNode } from 'react'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D } from '../../sims-kit'
import { arrow, clamp, DIM, disc, fixedSteps, handle, layout, line, plot, Row, text, usePlaying, useRefresh, type Box, type Ctx, type Pt } from '../../sims-kit/stage'
import { criticalResistance, naturalFrequency, quality, steady, stepCircuit, storedEnergy, type Circuit } from './model'

const VOLTS = 10
/** Circuit seconds per second of watching */
const SLOW = 1 / 300
const STEP = 1e-5
const F_MAX = 800
const COLORS = { source: SIM.text, R: SIM.orange, L: SIM.violet, C: SIM.blue, current: SIM.green }

export default function Rlc() {
  const [mode, setMode] = useState<'driven' | 'ring'>('driven')
  const [R, setR] = useState(25)
  const [L, setL] = useState(50)
  const [C, setC] = useState(10)
  const circuit = useMemo((): Circuit => ({ R, L: L / 1000, C: C / 1e6 }), [R, L, C])
  const picker = <Choice label="Circuit" value={mode} onChange={setMode} options={[{ value: 'driven', label: 'Driven' }, { value: 'ring', label: 'Let it ring' }]} />
  const parts = <>
    <Slider label="Resistance R" unit="Ω" min={mode === 'ring' ? 0 : 5} max={300} step={5} value={R} onChange={setR} format={(v) => v.toFixed(0)} />
    <Slider label="Inductance L" unit="mH" min={10} max={200} step={5} value={L} onChange={setL} format={(v) => v.toFixed(0)} />
    <Slider label="Capacitance C" unit="µF" min={2} max={50} step={1} value={C} onChange={setC} format={(v) => v.toFixed(0)} />
  </>
  return mode === 'driven' ? <Driven circuit={circuit} picker={picker} parts={parts} /> : <Ring circuit={circuit} picker={picker} parts={parts} setR={setR} />
}

type Props = { circuit: Circuit; picker: ReactNode; parts: ReactNode }

function Driven({ circuit, picker, parts }: Props) {
  const [f, setF] = useState(180)
  const { playing, setPlaying, button } = usePlaying()
  const refresh = useRefresh()
  const f0 = naturalFrequency(circuit)
  const s = steady(circuit, f)
  const amps = VOLTS / s.z
  const fresh = () => ({ y: [0, 0, 0], t: 0, saved: 0, steps: 0, trace: [[0, VOLTS, 0]] as [number, number, number][] })
  const sim = useRef(fresh())
  const graph = useRef({ box: { x: 0, y: 0, w: 1, h: 1 } as Box, held: false })
  const curve = useMemo(() => Array.from({ length: 391 }, (_, i): Pt => { const x = 20 + i * 2; return [x, (1000 * VOLTS) / steady(circuit, x).z] }), [circuit])

  const draw = (ctx: Ctx, w: number, h: number, dt: number) => {
    const m = sim.current
    if (playing) m.saved = fixedSteps(m.saved + dt * SLOW, STEP, () => {
      m.y = stepCircuit(m.y, STEP, circuit, f, VOLTS)
      m.t += STEP
      if (++m.steps % 5 === 0) m.trace.push([m.t * 1000, VOLTS * Math.cos(m.y[2]), m.y[1] * 1000])
      if (m.trace.length > 640) m.trace.shift()
    })
    const { main, panels, narrow } = layout(w, h, 2)
    const ph = narrow ? main.h : main.h * 0.66
    phasors(ctx, { x: 0, y: 0, w: main.w, h: ph }, m.y[2], narrow)
    if (!narrow) schematic(ctx, { x: main.w * 0.14, y: ph + 14, w: main.w * 0.72, h: main.h - ph - 56 }, circuit, m.y[0], m.y[1], VOLTS * Math.cos(m.y[2]))

    const span = 28
    const from = Math.max(0, m.t * 1000 - span)
    // One graph for two units: current is scaled so its steady peak sits a little inside the voltage
    const top = Math.max(amps * 1000, ...m.trace.map((p) => Math.abs(p[2])))
    plot(ctx, panels[0], {
      title: narrow ? 'Over time' : 'Source and current over time', x: [from, from + span], y: [-1.15, 1.15], xLabel: 'time (ms)', yFormat: () => '',
      series: [
        { points: m.trace.map(([t, v]): Pt => [t, v / VOLTS]), color: COLORS.source, width: 1.5, label: narrow ? `${VOLTS} V` : `source, ${VOLTS} V` },
        { points: m.trace.map(([t, , i]): Pt => [t, i / top]), color: COLORS.current, width: 2.5, label: narrow ? `${top.toFixed(0)} mA` : `current, up to ${top.toFixed(0)} mA` },
      ],
    })
    const peak = Math.max(...curve.map((p) => p[1])) * 1.12
    const map = plot(ctx, panels[1], { title: narrow ? 'Current (mA)' : 'Current at each frequency (mA)', x: [0, F_MAX], y: [0, peak], xLabel: 'frequency (Hz)', series: [{ points: curve, color: COLORS.current }] })
    if (f0 < F_MAX) {
      line(ctx, [[map.x(f0), map.inner.y], [map.x(f0), map.inner.y + map.inner.h]], `${SIM.yellow}88`, 1.5, [4, 5])
      if (!narrow) text(ctx, 'resonance', map.x(f0) + 8, map.inner.y + 10, { size: 12, color: SIM.yellow })
    }
    handle(ctx, map.x(f), map.y(amps * 1000), SIM.orange)
    graph.current.box = map.inner
    refresh()
  }

  /** Voltage arrows add tip to tail. The current points along the resistor's voltage. */
  const phasors = (ctx: Ctx, b: Box, phase: number, narrow: boolean) => {
    const [vr, vl, vc] = [amps * circuit.R, amps * s.xl, amps * s.xc]
    const [cx, cy] = [b.x + b.w / 2, b.y + b.h / 2 + 8]
    const px = (Math.min(b.w, b.h) * 0.43) / Math.max(VOLTS, Math.hypot(vr, vl), Math.hypot(vr, vl - vc))
    const a = phase - s.lag
    const go = ([x, y]: Pt, len: number, angle: number): Pt => [x + len * px * Math.cos(angle), y - len * px * Math.sin(angle)]
    ctx.beginPath()
    ctx.arc(cx, cy, VOLTS * px, 0, Math.PI * 2)
    ctx.strokeStyle = SIM.grid
    ctx.lineWidth = 1
    ctx.stroke()
    line(ctx, [[cx - b.w * 0.42, cy], [cx + b.w * 0.42, cy]], SIM.grid, 1)
    const o: Pt = [cx, cy]
    const r = go(o, vr, a)
    const l = go(r, vl, a + Math.PI / 2)
    const end = go(l, vc, a - Math.PI / 2)
    // The capacitor arrow runs back over the coil arrow, so set it slightly to one side
    const side: Pt = [5 * Math.cos(a), -5 * Math.sin(a)]
    const beside = go(o, 0.6, a - Math.PI / 2)
    arrow(ctx, ...beside, ...go(beside, VOLTS * 0.5, a), COLORS.current, 5)
    arrow(ctx, ...o, ...r, COLORS.R, 4)
    arrow(ctx, ...r, ...l, COLORS.L, 4)
    arrow(ctx, l[0] + side[0], l[1] + side[1], end[0] + side[0], end[1] + side[1], COLORS.C, 4)
    arrow(ctx, ...o, ...end, COLORS.source, 4)
    // Real voltage right now is the shadow on the level line
    line(ctx, [end, [end[0], cy]], `${COLORS.source}66`, 1.5, [4, 5])
    disc(ctx, end[0], cy, 4.5, COLORS.source)
    const rows: [string, string][] = [
      [`source ${VOLTS} V`, COLORS.source], [`resistor ${vr.toFixed(1)} V`, COLORS.R], [`coil ${vl.toFixed(1)} V`, COLORS.L],
      [`capacitor ${vc.toFixed(1)} V`, COLORS.C], [`current ${(amps * 1000).toFixed(0)} mA`, COLORS.current],
    ]
    rows.forEach(([name, color], i) => text(ctx, name, 16, 20 + i * (narrow ? 16 : 20), { size: narrow ? 12 : 13, color }))
    if (!narrow) text(ctx, 'Shown 300× slower', 16, 122, { size: 12, color: DIM })
  }

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const { box } = graph.current
    if (type === 'down') graph.current.held = x > box.x - 10 && x < box.x + box.w + 10 && y > box.y - 10 && y < box.y + box.h + 30
    if (graph.current.held) setF(clamp(((x - box.x) / box.w) * F_MAX, 20, F_MAX))
    if (type === 'up') graph.current.held = false
  }

  const lag = (s.lag * 180) / Math.PI
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label={`Series RLC circuit driven at ${f.toFixed(0)} hertz. Current ${(amps * 1000).toFixed(0)} milliamps, ${Math.abs(lag).toFixed(0)} degrees ${lag > 0 ? 'behind' : 'ahead of'} the source.`} />}
      controls={<>
        {picker}
        <Row>{button}<SimButton onClick={() => { sim.current = fresh(); setPlaying(true) }}>Switch on again</SimButton></Row>
        <Slider label="Source frequency" unit="Hz" min={20} max={F_MAX} step={1} value={f} onChange={setF} format={(v) => v.toFixed(0)} />
        <Row><SimButton onClick={() => setF(clamp(f0, 20, F_MAX))}>Go to resonance</SimButton></Row>
        {parts}
        <div>
          <Readout label="Resonance" value={`${f0.toFixed(0)} Hz`} />
          <Readout label="Impedance" value={`${s.z.toFixed(1)} Ω`} />
          <Readout label={lag >= 0 ? 'Current lags by' : 'Current leads by'} value={`${Math.abs(lag).toFixed(0)}°`} />
          <Readout label="Quality factor Q" value={quality(circuit).toFixed(1)} />
          <Readout label="Average power" value={`${((1000 * amps ** 2 * circuit.R) / 2).toFixed(0)} mW`} />
        </div>
      </>}
      note="Drag the ring along the lower curve. At resonance the coil and capacitor voltages are equal and opposite, so only R limits the current, and each can be bigger than the source. The arrows show the settled state. The graph shows the true current, including the ripple after switching on. The parts are ideal: the coil has no resistance of its own."
    />
  )
}

function Ring({ circuit, picker, parts, setR }: Props & { setR: (v: number) => void }) {
  const { playing, setPlaying, button } = usePlaying()
  const refresh = useRefresh()
  const q0 = circuit.C * VOLTS
  const fresh = () => ({ circuit, y: [q0, 0, 0], t: 0, saved: 0, steps: 0, trace: [[0, VOLTS, 0, 1]] as number[][] })
  const sim = useRef(fresh())
  const critical = criticalResistance(circuit)
  const span = 40

  const draw = (ctx: Ctx, w: number, h: number, dt: number) => {
    // New parts mean a new experiment
    if (sim.current.circuit !== circuit) sim.current = fresh()
    const m = sim.current
    const total = storedEnergy(circuit, q0, 0).capacitor
    if (playing) m.saved = fixedSteps(m.saved + dt * SLOW, STEP, () => {
      if (m.t * 1000 > span) return
      m.y = stepCircuit(m.y, STEP, circuit, 0, 0)
      m.t += STEP
      if (++m.steps % 5) return
      const e = storedEnergy(circuit, m.y[0], m.y[1])
      m.trace.push([m.t * 1000, m.y[0] / circuit.C, e.capacitor / total, (e.capacitor + e.coil) / total])
    })
    const { main, panels, narrow } = layout(w, h, 2)
    const side = narrow ? 50 : main.w * 0.14
    schematic(ctx, { x: side, y: main.h * (narrow ? 0.4 : 0.26), w: main.w - side * 2, h: main.h * (narrow ? 0.48 : 0.44) }, circuit, m.y[0], m.y[1], null)
    text(ctx, 'Charged to 10 V, then let go', 16, 22, { color: DIM })
    text(ctx, narrow ? 'Shown 300× slower' : 'Shown 300× slower. Moving dots are the current.', 16, 42, { size: 12, color: DIM })

    const a = circuit.R / (2 * circuit.L)
    const ringing = circuit.R < critical
    const envelope = (sign: number) => Array.from({ length: 121 }, (_, i): Pt => { const t = (span * i) / 120; return [t, sign * VOLTS * Math.exp(-a * t / 1000) / Math.sqrt(1 - Math.min(0.99, (circuit.R / critical) ** 2))] })
    plot(ctx, panels[0], {
      title: narrow ? 'Capacitor (V)' : 'Voltage on the capacitor (V)', x: [0, span], y: [-VOLTS * 1.15, VOLTS * 1.15], xLabel: 'time (ms)',
      series: [
        ...(ringing ? [1, -1].map((sign) => ({ points: envelope(sign), color: `${SIM.orange}99`, width: 1.3, dash: [4, 5] })) : []),
        { points: m.trace.map(([t, v]): Pt => [t, v]), color: COLORS.C, width: 2.5 },
      ],
    })
    const map = plot(ctx, panels[1], { title: narrow ? 'Energy' : 'Where the energy is', x: [0, span], y: [0, 1], xLabel: 'time (ms)', yFormat: (v) => `${Math.round(v * 100)}%`, series: [
      { points: [], color: COLORS.C, label: narrow ? 'cap.' : 'capacitor' }, { points: [], color: COLORS.L, label: 'coil' }, { points: [], color: SIM.red, label: 'heat' },
    ] })
    const band = (low: (p: number[]) => number, high: (p: number[]) => number, color: string) => {
      ctx.beginPath()
      m.trace.forEach((p) => ctx.lineTo(map.x(Math.min(span, p[0])), map.y(high(p))))
      m.trace.toReversed().forEach((p) => ctx.lineTo(map.x(Math.min(span, p[0])), map.y(low(p))))
      ctx.fillStyle = `${color}99`
      ctx.fill()
    }
    band(() => 0, (p) => p[2], COLORS.C)
    band((p) => p[2], (p) => p[3], COLORS.L)
    band((p) => p[3], () => 1, SIM.red)
    refresh()
  }

  return (
    <SimLayout
      stage={<Stage2D draw={draw} label={`A charged capacitor let go through a coil and a ${circuit.R} ohm resistor. It ${circuit.R < critical ? 'rings at ' + naturalFrequency(circuit).toFixed(0) + ' hertz and dies away' : 'drains without ringing'}.`} />}
      controls={<>
        {picker}
        <Row>{button}<SimButton onClick={() => { sim.current = fresh(); setPlaying(true) }}>Charge and let go</SimButton></Row>
        {parts}
        <Row>
          <SimButton onClick={() => setR(0)}>No resistance</SimButton>
          <SimButton onClick={() => setR(Math.min(300, critical))}>Critical</SimButton>
          <SimButton onClick={() => setR(300)}>Heavy</SimButton>
        </Row>
        <div>
          <Readout label="Behaviour" value={circuit.R === 0 ? 'rings for ever' : circuit.R < critical * 0.999 ? 'rings and fades' : circuit.R < critical * 1.001 ? 'critical' : 'overdamped'} />
          <Readout label="Rings at" value={circuit.R < critical * 0.999 ? `${(naturalFrequency(circuit) * Math.sqrt(1 - (circuit.R / critical) ** 2)).toFixed(0)} Hz` : 'no ringing'} />
          <Readout label="Critical resistance" value={`${critical.toFixed(0)} Ω`} />
          <Readout label="Fades to 37% in" value={circuit.R === 0 ? 'never' : circuit.R < critical ? `${((2000 * circuit.L) / circuit.R).toFixed(1)} ms` : 'see graph'} />
        </div>
      </>}
      note="Energy sloshes between the capacitor's electric field and the coil's magnetic field, just like a mass on a spring trading height for speed. R turns it to heat. Raise R until the ringing stops: critical is the fastest way to settle. The parts are ideal and nothing is lost to radio waves."
    />
  )
}

/** A series loop. `source` is its voltage now, or null when the loop is just R, L and C. */
function schematic(ctx: Ctx, b: Box, { C }: Circuit, q: number, i: number, source: number | null) {
  const { x, y, w, h } = b
  const [r, t] = [x + w, y + h]
  const size = Math.min(26, h * 0.2)
  const wire = 'rgba(223,230,255,0.55)'
  line(ctx, [[x, y], [r, y], [r, t], [x, t], [x, y]], wire, 2)

  // Dots shift with the charge that has flowed, so they slosh with the real current
  const length = 2 * (w + h)
  const gap = 34
  const count = Math.floor(length / gap)
  for (let k = 0; k < count; k++) {
    let d = ((k * (length / count) + (q / (C * VOLTS)) * 60) % length + length) % length
    let p: Pt
    if (d < w) p = [x + d, y]
    else if ((d -= w) < h) p = [r, y + d]
    else if ((d -= h) < w) p = [r - d, t]
    else p = [x, t - (d - w)]
    disc(ctx, ...p, 3, `rgba(53,224,161,${0.35 + Math.min(0.65, Math.abs(i) * 6)})`)
  }

  const clear = (cx: number, cy: number, hw: number, hh: number) => { ctx.fillStyle = SIM.bg; ctx.fillRect(cx - hw, cy - hh, hw * 2, hh * 2) }
  // Resistor
  const rx = x + w * 0.3
  clear(rx, y, 38, size)
  line(ctx, Array.from({ length: 9 }, (_, k): Pt => [rx - 38 + (76 * k) / 8, y + (k === 0 || k === 8 ? 0 : k % 2 ? -size * 0.45 : size * 0.45)]), COLORS.R, 3)
  text(ctx, 'R', rx, y - size - 2, { bold: true, align: 'center', color: COLORS.R })
  // Coil, glowing with its magnetic field
  const lx = x + w * 0.7
  clear(lx, y, 42, size)
  const glow = ctx.createRadialGradient(lx, y, 0, lx, y, 64)
  glow.addColorStop(0, `rgba(178,141,255,${Math.min(0.75, Math.abs(i) * 4)})`)
  glow.addColorStop(1, 'rgba(178,141,255,0)')
  disc(ctx, lx, y, 64, glow)
  ctx.beginPath()
  for (let k = 0; k < 4; k++) ctx.arc(lx - 31.5 + k * 21, y, 10.5, Math.PI, 0)
  ctx.strokeStyle = COLORS.L
  ctx.lineWidth = 3
  ctx.stroke()
  text(ctx, 'L', lx, y - size - 2, { bold: true, align: 'center', color: COLORS.L })
  // Capacitor, plates coloured by charge
  const cy = y + h / 2
  clear(r, cy, size + 6, 7)
  const v = q / (C * VOLTS)
  const plate = (sign: number) => `${v * sign > 0 ? SIM.red : SIM.blue}${Math.round(90 + 165 * Math.min(1, Math.abs(v))).toString(16).padStart(2, '0')}`
  line(ctx, [[r - size, cy - 7], [r + size, cy - 7]], plate(1), 5)
  line(ctx, [[r - size, cy + 7], [r + size, cy + 7]], plate(-1), 5)
  text(ctx, 'C', r - size - 14, cy, { bold: true, align: 'center', color: COLORS.C })
  if (source !== null) {
    disc(ctx, x, cy, size, SIM.bg)
    ctx.strokeStyle = COLORS.source
    ctx.lineWidth = 2.5
    ctx.stroke()
    line(ctx, Array.from({ length: 21 }, (_, k): Pt => [x - size * 0.6 + (size * 1.2 * k) / 20, cy - Math.sin((k * Math.PI) / 10) * size * 0.35]), COLORS.source, 2)
    text(ctx, `${source.toFixed(0).replace('-', '−')} V`, x + size + 8, cy, { size: 12 })
  }
}
