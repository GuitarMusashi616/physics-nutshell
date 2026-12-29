import { useMemo, useRef, useState } from 'react'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D } from '../../sims-kit'
import { fieldLines } from '../charges/model'
import { arrow, clamp, DIM, disc, fixedSteps, line, plot, Row, text, usePlaying, useRefresh, type Box, type Ctx, type Pt } from '../../sims-kit/stage'
import { fluxLinkage, follow, induce, type Coil } from './model'

/** Centimetres */
const RADIUS = 3
const LENGTH = 6
const MAGNET = 5
const REACH = 14
const STEP = 1 / 480
const SHOWN = 6
const COPPER = '#e08a4a'

export default function Induction() {
  const [turns, setTurns] = useState(300)
  const [strength, setStrength] = useState(1.5)
  const [speed, setSpeed] = useState(40)
  const [north, setNorth] = useState<'right' | 'left'>('right')
  const [motion, setMotion] = useState<'auto' | 'hand'>('auto')
  const [target, setTarget] = useState(-REACH)
  const { playing, setPlaying, button } = usePlaying()
  const refresh = useRefresh()
  const coil: Coil = { turns, radius: RADIUS / 100, length: LENGTH / 100, resistance: 3 }
  const moment = north === 'right' ? strength : -strength

  // `angle` is where the to-and-fro motion is in its cycle. Start just outside the coil, moving in.
  const sim = useRef({ z: -10, v: 0, angle: -0.8, t: 0, saved: 0, steps: 0, flow: 0, trace: [] as [number, number, number][] })
  const view = useRef({ cm: 1, cx: 0, cy: 0, grab: 0, held: false })
  // Outside a bar magnet the field looks like that of two opposite poles near its ends
  const field = useMemo(() => fieldLines([{ x: MAGNET / 2 - 0.4, y: 0, q: 1 }, { x: 0.4 - MAGNET / 2, y: 0, q: -1 }], 14, 40), [])

  const draw = (ctx: Ctx, w: number, h: number, dt: number) => {
    const s = sim.current
    const moving = playing || motion === 'hand'
    if (moving) s.saved = fixedSteps(s.saved + dt, STEP, () => {
      if (motion === 'auto') {
        s.angle += (STEP * speed) / REACH
        s.z = REACH * Math.sin(s.angle)
        s.v = speed * Math.cos(s.angle)
      } else [s.z, s.v] = follow(s.z, s.v, target, STEP)
      s.t += STEP
      const now = induce(coil, moment, s.z / 100, s.v / 100)
      s.flow += now.current * STEP
      if (++s.steps % 6 === 0) s.trace.push([s.t, fluxLinkage(coil, moment, s.z / 100) * 1000, now.emf * 1000])
      if (s.trace.length > (SHOWN / STEP) / 6 + 10) s.trace.shift()
    })
    const { emf, current, force } = induce(coil, moment, s.z / 100, s.v / 100)

    const narrow = w <= 700
    const gh = narrow ? 170 : Math.min(300, h * 0.34)
    const gap = narrow ? 8 : 14
    const cm = Math.min(w / 34, (h - gh) / 17)
    const [cx, cy] = [w / 2, (h - gh) * 0.44]
    Object.assign(view.current, { cm, cx, cy })
    const mx = cx + s.z * cm

    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, w, h - gh - gap)
    ctx.clip()
    for (const points of field) {
      const path = points.map(([x, y]): Pt => [mx + (north === 'right' ? x : -x) * cm, cy - y * cm])
      line(ctx, path, 'rgba(178,141,255,0.3)', 1.3)
    }
    ctx.restore()

    const loops = 9
    const loopX = (i: number) => cx + (-LENGTH / 2 + (LENGTH * i) / (loops - 1)) * cm
    const [rx, ry] = [0.55 * cm, RADIUS * cm]
    const half = (i: number, front: boolean) => {
      ctx.beginPath()
      ctx.ellipse(loopX(i), cy, rx, ry, 0, -Math.PI / 2, Math.PI / 2, !front)
      ctx.strokeStyle = front ? COPPER : '#7a4524'
      ctx.lineWidth = Math.max(2.5, cm * 0.16)
      ctx.stroke()
    }
    for (let i = 0; i < loops; i++) half(i, false)

    bar(ctx, mx, cy, MAGNET * cm, 1.9 * cm, north === 'right')

    for (let i = 0; i < loops; i++) half(i, true)
    // Marks drift the way the current runs on the near side of each loop: down when it is positive
    const glow = Math.min(1, Math.abs(current) / 0.012)
    const dir = Math.sign(current)
    const mark = Math.max(3, cm * 0.17)
    ctx.fillStyle = `rgba(255,224,130,${0.2 + 0.8 * glow})`
    for (let i = 0; i < loops; i++) for (let k = 0; k < 4; k++) {
      const u = (((k + s.flow * 260) / 4) % 1 + 1) % 1
      const a = -Math.PI / 2 + Math.PI * u
      const [x, y] = [loopX(i) + rx * Math.cos(a), cy + ry * Math.sin(a)]
      ctx.beginPath()
      ctx.moveTo(x, y + dir * mark * 1.3)
      ctx.lineTo(x - mark, y - dir * mark * 0.7)
      ctx.lineTo(x + mark, y - dir * mark * 0.7)
      ctx.fill()
    }
    // The coil is a magnet too while current flows
    ctx.globalAlpha = glow
    for (const side of [-1, 1]) text(ctx, side === dir ? 'N' : 'S', cx + side * (LENGTH / 2 + 1) * cm, cy - ry - 4, { bold: true, size: narrow ? 16 : 22, align: 'center', color: side === dir ? SIM.red : SIM.blue })
    ctx.globalAlpha = 1

    // Wires to a lamp
    const ly = cy + ry + 1.9 * cm
    const [wl, wr] = [loopX(0), loopX(loops - 1)]
    line(ctx, [[wl, cy + ry], [wl, ly], [wr, ly], [wr, cy + ry]], COPPER, 2.5)
    lamp(ctx, cx, ly, Math.max(11, cm * 0.75), Math.min(1, (current / 0.05) ** 2))

    const push = clamp(force * 4000, -70, 70)
    if (Math.abs(push) > 2) arrow(ctx, mx, cy - 1.6 * cm, mx + Math.sign(push) * (14 + Math.abs(push)), cy - 1.6 * cm, SIM.green, 5)
    text(ctx, 'Drag the magnet', 16, 22, { color: DIM })
    text(ctx, '▸ current', w - 16, 22, { size: 12, align: 'right', color: SIM.yellow })
    text(ctx, '➜ push from coil', w - 16, 40, { size: 12, align: 'right', color: SIM.green })

    const from = Math.max(0, s.t - SHOWN)
    const top = fluxLinkage(coil, strength, 0) * 1000 * 1.15
    const pw = (w - gap * 3) / 2
    const box = (i: number): Box => ({ x: gap + i * (pw + gap), y: h - gh - gap, w: pw, h: gh })
    plot(ctx, box(0), { title: narrow ? 'Flux (mWb)' : 'Magnetic flux through the coil (mWb)', x: [from, from + SHOWN], y: [-top, top], xLabel: 'time (s)', series: [{ points: s.trace.map(([t, f]): Pt => [t, f]), color: SIM.violet }] })
    const range = Math.max(20, ...s.trace.map((p) => Math.abs(p[2]))) * 1.15
    plot(ctx, box(1), { title: narrow ? 'Voltage (mV)' : 'Induced voltage (mV): how fast the flux falls', x: [from, from + SHOWN], y: [-range, range], xLabel: 'time (s)', series: [{ points: s.trace.map(([t, , e]): Pt => [t, e]), color: SIM.yellow }] })
    live.current = { flux: fluxLinkage(coil, moment, s.z / 100) * 1000, emf: emf * 1000, current: current * 1000, force: force * 1000 }
    refresh()
  }
  const live = useRef({ flux: 0, emf: 0, current: 0, force: 0 })

  const byHand = (z: number) => { setMotion('hand'); setTarget(clamp(z, -REACH, REACH)) }
  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const v = view.current
    const z = (x - v.cx) / v.cm
    if (type === 'down' && Math.abs(z - sim.current.z) < MAGNET / 2 + 1 && Math.abs(y - v.cy) < 2.2 * v.cm + 10) { v.held = true; v.grab = z - sim.current.z }
    if (v.held) byHand(z - v.grab)
    if (type === 'up') v.held = false
  }

  const num = (v: number) => { const s = v.toFixed(1).replace('-', '−'); return s === '−0.0' ? '0.0' : s }
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label={`A bar magnet moving through a coil of ${turns} turns. Voltage now ${num(live.current.emf)} millivolts.`} />}
      controls={<>
        <Choice label="Magnet moves" value={motion} onChange={(m) => {
          setMotion(m)
          if (m === 'hand') setTarget(sim.current.z)
          else { sim.current.angle = Math.asin(clamp(sim.current.z / REACH, -1, 1)); setPlaying(true) }
        }} options={[{ value: 'auto', label: 'To and fro' }, { value: 'hand', label: 'By hand' }]} />
        {motion === 'auto' ? <Row>{button}</Row> : <Slider label="Magnet position" unit="cm" min={-REACH} max={REACH} step={0.5} value={target} onChange={byHand} format={num} />}
        {motion === 'auto' && <Slider label="Top speed" unit="cm/s" min={5} max={120} step={5} value={speed} onChange={setSpeed} format={(v) => v.toFixed(0)} />}
        <Slider label="Turns in the coil" min={50} max={600} step={10} value={turns} onChange={setTurns} format={(v) => v.toFixed(0)} />
        <Slider label="Magnet strength" unit="A·m²" min={0.2} max={3} step={0.1} value={strength} onChange={setStrength} format={(v) => v.toFixed(1)} />
        <Row><SimButton onClick={() => setNorth(north === 'right' ? 'left' : 'right')}>Flip the magnet</SimButton></Row>
        <div>
          <Readout label="Flux" value={`${live.current.flux.toFixed(2).replace('-', '−')} mWb`} />
          <Readout label="Voltage" value={`${num(live.current.emf)} mV`} />
          <Readout label="Current" value={`${num(live.current.current)} mA`} />
          <Readout label="Push on magnet" value={`${num(live.current.force)} mN`} />
        </div>
      </>}
      note="Park the magnet inside the coil: plenty of flux, no voltage. Only change makes voltage, so faster means more. The green arrow always fights the motion. That is Lenz's law, and your work against it lights the lamp. The magnet is treated as a small dipole, the wire and lamp as a plain 3 Ω, and the coil's own slow-down of the current is left out."
    />
  )
}

function bar(ctx: Ctx, x: number, y: number, w: number, h: number, northRight: boolean) {
  for (const side of [-1, 1]) {
    const isNorth = side > 0 === northRight
    const shade = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2)
    const [light, dark] = isNorth ? ['#ff8a94', '#a3202f'] : ['#8fc4ff', '#1c4f96']
    shade.addColorStop(0, light)
    shade.addColorStop(1, dark)
    ctx.beginPath()
    ctx.roundRect(side < 0 ? x - w / 2 : x, y - h / 2, w / 2, h, side < 0 ? [6, 0, 0, 6] : [0, 6, 6, 0])
    ctx.fillStyle = shade
    ctx.fill()
    text(ctx, isNorth ? 'N' : 'S', x + (side * w) / 4, y, { bold: true, size: Math.max(14, h * 0.45), align: 'center', color: '#ffffff' })
  }
}

function lamp(ctx: Ctx, x: number, y: number, r: number, bright: number) {
  const halo = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 5)
  halo.addColorStop(0, `rgba(255,224,130,${0.75 * bright})`)
  halo.addColorStop(1, 'rgba(255,224,130,0)')
  disc(ctx, x, y, r * 5, halo)
  disc(ctx, x, y, r, SIM.bg)
  disc(ctx, x, y, r, `rgba(255,232,160,${0.08 + 0.92 * bright})`)
  ctx.strokeStyle = SIM.axis
  ctx.lineWidth = 2
  ctx.stroke()
  const d = r * 0.7
  line(ctx, [[x - d, y - d], [x + d, y + d]], bright > 0.5 ? '#8a5a10' : SIM.axis, 1.5)
  line(ctx, [[x - d, y + d], [x + d, y - d]], bright > 0.5 ? '#8a5a10' : SIM.axis, 1.5)
}
