import { useRef, useState } from 'react'
import { useReducedMotion } from '../../lib/motion'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D, useFrameLoop } from '../../sims-kit'
import { clipped, curve, DIM, dot, line, plot, text, type Plot } from '../../sims-kit/chart'
import { alongPath, boost, gamma, interval, properTime, relation, twinPath, type Event } from './model'

const B_MAX = 0.95
const TRIP = 10
const LETTERS = ['A', 'B', 'C']
const COLORS = [SIM.yellow, SIM.green, SIM.red]
/** A and B happen at the same time for us, but not for anyone moving */
const START: Event[] = [{ t: 2, x: -2 }, { t: 2, x: 2 }, { t: 3.5, x: 0.8 }]
const ORIGIN: Event = { t: 0, x: 0 }

/** The Earth time that the traveller calls "now" */
const travellerNow = ({ t, x }: Event, beta: number) => t - (t < TRIP / 2 ? beta : -beta) * x

/** Which comes first, such as "A = B, C" */
function order(events: Event[]) {
  const sorted = events.map((e, i) => ({ t: e.t, name: LETTERS[i] })).sort((a, b) => a.t - b.t)
  return sorted.map((e, i) => (i === 0 ? '' : e.t - sorted[i - 1].t < 0.005 ? ' = ' : ', ') + e.name).join('')
}

export default function Spacetime() {
  const reduced = useReducedMotion()
  const [scene, setScene] = useState<'now' | 'twins'>('now')
  const [view, setView] = useState<'ours' | 'theirs'>('ours')
  const [beta, setBeta] = useState(reduced ? 0.5 : 0)
  const [opening, setOpening] = useState(!reduced)
  const [events, setEvents] = useState(START)
  const [picked, setPicked] = useState(2)
  const [playing, setPlaying] = useState(!reduced)
  const [tau, setTau] = useState(reduced ? 3 : 0)
  const chart = useRef<Plot | null>(null)
  const held = useRef<number | 'axis' | null>(null)
  /** Eases from our picture (0) to theirs (1) */
  const blend = useRef(0)

  const twinBeta = Math.max(0.1, Math.abs(beta))
  const path = twinPath(twinBeta, TRIP)
  const total = properTime(path)

  // Opens by tilting the moving axes to 0.5 c
  useFrameLoop((_, t) => {
    const k = Math.min(1, t / 1.6)
    setBeta(0.5 * k * k * (3 - 2 * k))
    if (k === 1) setOpening(false)
  }, opening)
  useFrameLoop((dt) => setTau((v) => (v >= total + 1 ? 0 : v + dt * 1.1)), scene === 'twins' && playing)
  const changeBeta = (v: number) => { setOpening(false); setBeta(v) }

  const drawNow = (ctx: CanvasRenderingContext2D, w: number, h: number, dt: number) => {
    const target = view === 'theirs' ? 1 : 0
    blend.current = reduced ? target : blend.current + (target - blend.current) * Math.min(1, dt * 6)
    const frame = beta * blend.current
    const S = (e: Event) => boost(e, frame)
    const half = (6.4 * (w - 70)) / (h - 86) / 2
    const p = plot(ctx, { x: 10, y: 8, w: w - 20, h: h - 14 }, {
      x: [-half, half], y: [-1.6, 4.8], xLabel: view === 'ours' ? 'x, our distance (light years)' : 'x′, their distance (light years)', yLabel: view === 'ours' ? 't, our time (years)' : 't′, their time (years)',
    })
    chart.current = p
    const seg = (a: Event, b: Event, color: string, width: number, dash: number[] = []) => {
      const [s, e] = [S(a), S(b)]
      ctx.strokeStyle = color
      ctx.lineWidth = width
      ctx.setLineDash(dash)
      line(ctx, p.px(s.x), p.py(s.t), p.px(e.x), p.py(e.t))
      ctx.setLineDash([])
    }
    clipped(ctx, p.box, () => {
      // Light cone of the origin
      const R = 20
      ctx.fillStyle = 'rgba(255,209,102,0.07)'
      for (const s of [1, -1]) {
        ctx.beginPath()
        ctx.moveTo(p.px(0), p.py(0))
        ctx.lineTo(p.px(R), p.py(R * s))
        ctx.lineTo(p.px(-R), p.py(R * s))
        ctx.fill()
      }
      for (const s of [1, -1]) seg({ t: -R, x: -R * s }, { t: R, x: R * s }, 'rgba(255,209,102,0.6)', 1.5)
      // The other observer's grid: lines of constant t' and x'
      for (let k = -12; k <= 12; k++) {
        const own = k === 0
        const c = own ? SIM.cyan : 'rgba(77,227,255,0.17)'
        seg(boost({ t: k, x: -40 }, -beta), boost({ t: k, x: 40 }, -beta), c, own ? 2.5 : 1)
        seg(boost({ t: -40, x: k }, -beta), boost({ t: 40, x: k }, -beta), c, own ? 2.5 : 1)
      }
      seg({ t: 0, x: -40 }, { t: 0, x: 40 }, SIM.axis, 2)
      seg({ t: -40, x: 0 }, { t: 40, x: 0 }, SIM.axis, 2)
      // Reading an event off the other observer's axes
      const e = events[picked]
      const o = boost(e, beta)
      seg(e, boost({ t: o.t, x: 0 }, -beta), COLORS[picked], 1.5, [4, 5])
      seg(e, boost({ t: 0, x: o.x }, -beta), COLORS[picked], 1.5, [4, 5])
      const s2 = interval(ORIGIN, e)
      if (Math.abs(s2) > 0.02) {
        // Everywhere this event can move to as the observer changes speed
        const a = Math.sqrt(Math.abs(s2))
        const now = S(e)
        const pts: [number, number][] = Array.from({ length: 121 }, (_, i) => {
          const r = (i - 60) / 20
          return s2 > 0 ? [a * Math.sinh(r), Math.sign(now.t) * a * Math.cosh(r)] : [Math.sign(now.x) * a * Math.cosh(r), a * Math.sinh(r)]
        })
        ctx.globalAlpha = 0.4
        curve(ctx, p, pts, COLORS[picked], { width: 1.5 })
        ctx.globalAlpha = 1
      }
    })
    const tip = S(boost({ t: 3.6, x: 0 }, -beta))
    if (Math.abs(beta) > 0.02) {
      const [x, y] = [p.px(tip.x), p.py(tip.t)]
      if (view === 'ours') dot(ctx, x, y, 7, SIM.cyan)
      const left = x + 120 > p.box.x + p.box.w
      text(ctx, 'moving observer', x + (left ? -12 : 12), y + (left ? -8 : 4), { color: SIM.cyan, back: true, align: left ? 'right' : 'left' })
      const side = S(boost({ t: 0, x: 2.6 }, -beta))
      text(ctx, 'their “now”', p.px(side.x) + 8, p.py(side.t) + 18, { color: SIM.cyan, back: true })
    }
    const c = Math.min(half - 0.4, 4)
    text(ctx, 'light', p.px(-c), p.py(c) + 14, { color: SIM.yellow, align: 'right', back: true })
    clipped(ctx, p.box, () => events.forEach((e, i) => {
      const s = S(e)
      dot(ctx, p.px(s.x), p.py(s.t), i === picked ? 10 : 8, COLORS[i])
      if (i === picked) { ctx.strokeStyle = SIM.text; ctx.lineWidth = 2; ctx.stroke() }
      text(ctx, LETTERS[i], p.px(s.x) + 14, p.py(s.t) - 8, { bold: true, size: 15, back: true })
    }))
  }

  const drawTwins = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const range = 12
    const half = Math.max(5.2, (range * (w - 70)) / (h - 86) / 2)
    const p = plot(ctx, { x: 10, y: 8, w: w - 20, h: h - 14 }, { x: [-half, half], y: [-0.8, range - 0.8], xLabel: 'distance from Earth (light years)', yLabel: 'Earth time (years)' })
    chart.current = null
    const at = alongPath(path, Math.min(tau, total))
    const earthNow = travellerNow(at, twinBeta)
    clipped(ctx, p.box, () => {
      ctx.strokeStyle = 'rgba(255,209,102,0.45)'
      ctx.lineWidth = 1.5
      line(ctx, p.px(0), p.py(0), p.px(20), p.py(20))
      // The traveller's lines of "now", before and after turning round
      for (let k = 1; k < total; k++) {
        const e = alongPath(path, k)
        const v = k < total / 2 ? twinBeta : -twinBeta
        if (Math.abs(k - total / 2) < 0.01) continue
        ctx.strokeStyle = v > 0 ? 'rgba(77,227,255,0.3)' : 'rgba(255,154,61,0.35)'
        line(ctx, p.px(0), p.py(e.t - v * e.x), p.px(e.x), p.py(e.t))
      }
      const jump = [TRIP / 2 - twinBeta * path[1].x, TRIP / 2 + twinBeta * path[1].x]
      ctx.fillStyle = 'rgba(178,141,255,0.13)'
      ctx.beginPath()
      ctx.moveTo(p.px(path[1].x), p.py(path[1].t))
      for (const t of jump) ctx.lineTo(p.px(0), p.py(t))
      ctx.fill()
      ctx.strokeStyle = SIM.violet
      ctx.lineWidth = 6
      line(ctx, p.px(0), p.py(jump[0]), p.px(0), p.py(jump[1]))
      text(ctx, 'Earth years skipped', p.px(0) - 14, p.py(TRIP / 2) - 4, { color: SIM.violet, align: 'right', back: true })
      text(ctx, 'at the turn', p.px(0) - 14, p.py(TRIP / 2) + 14, { color: SIM.violet, align: 'right', back: true })
      curve(ctx, p, [[0, 0], [0, TRIP]], SIM.blue, { width: 3 })
      curve(ctx, p, path.map((e) => [e.x, e.t]), SIM.orange, { width: 3 })
      for (let k = 0; k <= TRIP; k++) dot(ctx, p.px(0), p.py(k), 4, SIM.blue)
      for (let k = 0; k <= total + 1e-9; k++) { const e = alongPath(path, k); dot(ctx, p.px(e.x), p.py(e.t), 4, SIM.orange) }
      ctx.strokeStyle = SIM.text
      ctx.lineWidth = 2
      ctx.setLineDash([5, 4])
      line(ctx, p.px(0), p.py(earthNow), p.px(at.x), p.py(at.t))
      ctx.setLineDash([])
      dot(ctx, p.px(0), p.py(earthNow), 7, SIM.blue)
      dot(ctx, p.px(at.x), p.py(at.t), 9, SIM.orange)
    })
    text(ctx, 'stay-at-home twin', p.px(0) - 10, p.py(TRIP) - 14, { color: SIM.blue, align: 'right', back: true })
    text(ctx, 'traveller', p.px(path[1].x) + 14, p.py(TRIP / 2) + 5, { color: SIM.orange, back: true })
    text(ctx, 'light', p.px(2.4), p.py(1.7), { color: SIM.yellow, back: true })
    text(ctx, 'dots mark birthdays', p.box.x + p.box.w, p.box.y + 10, { color: DIM, align: 'right', back: true })
  }

  const onPointer = (px: number, py: number, type: 'down' | 'move' | 'up') => {
    const p = chart.current
    if (type === 'up' || !p) { held.current = null; return }
    const frame = view === 'theirs' ? beta : 0
    if (type === 'down') {
      const near = events.map((e) => { const s = boost(e, frame); return Math.hypot(p.px(s.x) - px, p.py(s.t) - py) })
      const i = near.indexOf(Math.min(...near))
      held.current = near[i] < 28 ? i : null
      if (held.current !== null) setPicked(i)
      else if (view === 'ours' && Math.abs(p.px(beta * p.iy(py)) - px) < 24 && p.iy(py) > 0.5) held.current = 'axis'
    }
    const [x, t] = [p.ix(px), p.iy(py)]
    if (held.current === 'axis') changeBeta(Math.min(B_MAX, Math.max(-B_MAX, x / Math.max(0.4, t))))
    else if (held.current !== null) {
      const limit = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
      const e = boost({ t, x }, -frame)
      setEvents(events.map((old, i) => (i === held.current ? { t: limit(e.t, -1.5, 4.5), x: limit(e.x, -4, 4) } : old)))
    }
  }

  const e = events[picked]
  const o = boost(e, beta)
  const s2 = interval(ORIGIN, e)
  const move = (d: Partial<Event>) => setEvents(events.map((old, i) => (i === picked ? { ...old, ...d } : old)))
  const number = (v: number) => (Math.abs(v) < 0.005 ? '0.00' : v.toFixed(2).replace('-', '−'))
  const at = alongPath(path, Math.min(tau, total))

  return (
    <SimLayout
      stage={<Stage2D draw={scene === 'now' ? drawNow : drawTwins} onPointer={scene === 'now' ? onPointer : undefined}
        label={scene === 'now' ? 'Spacetime diagram with events A, B and C, a light cone, and the tilted axes of a moving observer' : 'Spacetime diagram of a twin leaving Earth and coming back younger'} />}
      controls={
        <>
          <Choice label="Show" value={scene} options={[{ value: 'now', label: 'Whose now?' }, { value: 'twins', label: 'Twin paradox' }]} onChange={(s) => { setScene(s); setTau(0); if (s === 'twins') { setOpening(false); setBeta(0.6) } }} />
          <Slider label={scene === 'now' ? "Observer's speed" : 'Travel speed'} value={scene === 'now' ? beta : twinBeta} min={scene === 'now' ? -B_MAX : 0.1} max={B_MAX} step={0.01} unit="c" format={(v) => v.toFixed(2).replace('-', '−')} onChange={changeBeta} />
          <Readout label="Time dilation γ" value={gamma(scene === 'now' ? beta : twinBeta).toFixed(3)} />
          {scene === 'now' ? (
            <>
              <Choice label="Draw it as seen by" value={view} options={[{ value: 'ours', label: 'Us' }, { value: 'theirs', label: 'Moving observer' }]} onChange={setView} />
              <Readout label="Order for us" value={order(events)} />
              <Readout label="Order for them" value={order(events.map((e) => boost(e, beta)))} />
              <Choice label="Event" value={String(picked)} options={LETTERS.map((l, i) => ({ value: String(i), label: l }))} onChange={(v) => setPicked(Number(v))} />
              <Slider label="Our time t" value={e.t} min={-1.5} max={4.5} step={0.05} unit="yr" format={number} onChange={(t) => move({ t })} />
              <Slider label="Our distance x" value={e.x} min={-4} max={4} step={0.05} unit="ly" format={number} onChange={(x) => move({ x })} />
              <Readout label="Their time t′" value={`${number(o.t)} yr`} />
              <Readout label="Their distance x′" value={`${number(o.x)} ly`} />
              <Readout label="t² − x²" value={`${number(s2)} (${relation(ORIGIN, e)})`} />
              <SimButton onClick={() => { setEvents(START); setPicked(2); changeBeta(0.5); setView('ours') }}>Reset</SimButton>
            </>
          ) : (
            <>
              <Slider label="Traveller's clock" value={Math.min(tau, total)} min={0} max={total} step={0.01} unit="yr" format={(v) => v.toFixed(1)} onChange={(v) => { setPlaying(false); setTau(v) }} />
              <Readout label="Earth clock, says Earth" value={`${at.t.toFixed(1)} yr`} />
              <Readout label="Earth clock, says traveller" value={`${travellerNow(at, twinBeta).toFixed(1)} yr`} />
              <Readout label="Traveller ages in all" value={`${total.toFixed(2)} yr`} />
              <Readout label="Home twin ages in all" value={`${TRIP.toFixed(2)} yr`} />
              <SimButton onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</SimButton>
            </>
          )}
        </>
      }
      note={scene === 'now'
        ? 'A and B happen together for us. Change the speed and, for the moving observer, one comes first. Drag an event, or drag the moving observer. Both observers agree on t² − x². The faint curve through the chosen event shows everywhere it can land as the speed changes: inside the light cone it can never slip from the future into the past. Light always travels at 45°. One dimension of space is shown.'
        : 'The traveller’s path looks longer on paper, yet takes less time, because t² − x² has a minus sign. The dashed line is what the traveller calls “now” on Earth. It swings round at the turn, and that is what breaks the symmetry between the twins. The turn is instant here.'}
    />
  )
}
