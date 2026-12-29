import { useRef, useState } from 'react'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D } from '../../sims-kit'
import { arrow, ball, clamp, DIM, handle, line, near, panel, Row, text, usePlaying, type Box, type Ctx, type Pt } from '../../sims-kit/stage'
import { centreVelocity, crash, kinetic, positions, radius, type Setup, type Vec } from './model'

const BEFORE = 1.6
const AFTER = 2.4
const MAX_V = 4
const START: Setup = { m1: 4, m2: 2, v1: 2.5, v2: -1, e: 1, offset: 0 }
const COLORS = [SIM.blue, SIM.orange] as const

export default function Collisions() {
  const [mode, setMode] = useState<'1d' | '2d'>('1d')
  const [frame, setFrame] = useState<'table' | 'centre'>('table')
  const [setup, setSetup] = useState(START)
  const { playing, setPlaying, button } = usePlaying()
  const time = useRef(playing ? -BEFORE : 0.8)
  const drag = useRef({ grips: [] as Pt[], centres: [] as number[], held: -1, perSpeed: 1, metre: 1 })

  const s: Setup = { ...setup, offset: mode === '1d' ? 0 : setup.offset }
  const c = crash(s)
  const vc = centreVelocity(s)
  const masses = [s.m1, s.m2]
  const energy = (v: readonly Vec[]) => v.map((u, i) => kinetic(masses[i], u))
  const total = energy(c.before)[0] + energy(c.before)[1]
  const lost = Math.max(0, total - energy(c.after)[0] - energy(c.after)[1])

  const set = (patch: Partial<Setup>) => {
    setSetup({ ...setup, ...patch })
    // Go back to the approach, so the change is seen from the start
    if (time.current > 0) time.current = -BEFORE
  }

  const draw = (ctx: Ctx, w: number, h: number, dt: number) => {
    if (playing && drag.current.held < 0) time.current += dt * (Math.abs(time.current) < 0.12 ? 0.25 : 1)
    if (time.current > AFTER) time.current = -BEFORE
    const t = time.current
    const narrow = w <= 700
    const barsH = narrow ? 172 : 190
    const field: Box = { x: 0, y: 0, w, h: h - barsH - 12 }
    const metre = Math.min(w / (narrow ? 9 : 11), field.h / 4.6)
    const shift = frame === 'centre' ? vc : 0
    const px = (x: number, when = t) => w / 2 + (x - shift * when) * metre
    const py = (y: number) => field.h / 2 - y * metre

    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, w, field.h)
    ctx.clip()
    // The table. Its grid slides past when you ride with the centre of mass.
    for (let x = Math.floor(-w / 2 / metre + shift * t); x <= Math.ceil(w / 2 / metre + shift * t); x++) line(ctx, [[px(x), 0], [px(x), field.h]], SIM.grid, 1)
    for (let y = -3; y <= 3; y++) line(ctx, [[0, py(y)], [w, py(y)]], SIM.grid, 1)
    if (mode === '1d') line(ctx, [[0, py(0)], [w, py(0)]], SIM.axis, 1.5)

    const now = positions(c, t)
    const v = t < 0 ? c.before : c.after
    const perSpeed = narrow ? 18 : 42
    // Where each puck has been
    COLORS.forEach((_, i) => {
      const times = t > 0 ? [-BEFORE, 0, t] : [-BEFORE, t]
      line(ctx, times.map((when): Pt => { const [x, y] = positions(c, when)[i]; return [px(x, when), py(y)] }), `${COLORS[i]}66`, 2, [2, 6])
    })
    if (t > 0 && t < 0.35 && c.hits) {
      const [cx, cy] = [px(c.contact[0][0] + c.normal[0] * radius(s.m1)), py(c.contact[0][1] + c.normal[1] * radius(s.m1))]
      ctx.beginPath()
      ctx.arc(cx, cy, 10 + t * 260, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(255,255,255,${0.7 * (1 - t / 0.35)})`
      ctx.lineWidth = 2
      ctx.stroke()
    }
    const grips: Pt[] = []
    now.forEach(([x, y], i) => {
      const r = radius(masses[i]) * metre
      const [cx, cy] = [px(x), py(y)]
      ball(ctx, cx, cy, r, COLORS[i])
      const rel = v[i][0] - shift
      // Before the hit the arrow starts at the rim, so its tip can be grabbed even at rest
      const speed = Math.hypot(rel, v[i][1])
      const [ux, uy] = speed > 1e-3 ? [rel / speed, -v[i][1] / speed] : [i ? -1 : 1, 0]
      const tip: Pt = [cx + ux * (r + 8 + speed * perSpeed), cy + uy * (r + 8 + speed * perSpeed)]
      arrow(ctx, cx + ux * (r + 4), cy + uy * (r + 4), tip[0], tip[1], SIM.green, 4)
      if (t < 0 && frame === 'table') { handle(ctx, tip[0], tip[1], SIM.green); grips.push(tip) }
      text(ctx, `${speed.toFixed(1)} m/s`, cx, cy - r - 14, { align: 'center', color: SIM.green })
      text(ctx, `${masses[i]} kg`, cx, cy + r + 14, { align: 'center', color: DIM })
    })
    const cm = px((now[0][0] * s.m1 + now[1][0] * s.m2) / (s.m1 + s.m2))
    line(ctx, [[cm, py(0) - 9], [cm, py(0) + 9]], SIM.text, 2)
    line(ctx, [[cm - 9, py(0)], [cm + 9, py(0)]], SIM.text, 2)
    drag.current = { ...drag.current, grips, centres: now.map(([x]) => px(x)), perSpeed, metre }
    text(ctx, t < 0 ? 'Before' : 'After', 16, 22, { bold: true, size: 14 })
    text(ctx, frame === 'table' ? '+ marks the centre of mass, which never changes speed' : 'Riding with the centre of mass', 16, 42, { size: 12, color: DIM })
    if (!c.hits) text(ctx, 'They never meet: the left puck must be faster', w / 2, field.h - 24, { align: 'center', color: SIM.yellow })

    ctx.restore()

    const gap = narrow ? 8 : 12
    const bw = (w - gap * 3) / 2
    momentumBars(ctx, { x: gap, y: field.h, w: bw, h: barsH })
    energyBars(ctx, { x: gap * 2 + bw, y: field.h, w: bw, h: barsH })

    function momentumBars(ctx: Ctx, b: Box) {
      panel(ctx, b)
      text(ctx, 'Momentum', b.x + 12, b.y + 17, { bold: true })
      text(ctx, 'kg·m/s', b.x + b.w - 10, b.y + 17, { size: 12, align: 'right', color: DIM })
      const axes = mode === '1d' ? [0] : [0, 1]
      const max = Math.max(...[c.before, c.after].flatMap((vs) => vs.flatMap((u, i) => [Math.abs(masses[i] * (u[0] - shift)), Math.abs(masses[i] * u[1])])), Math.abs((s.m1 + s.m2) * (vc - shift)), 1)
      const rows = axes.flatMap((axis) => {
        const p = v.map((u, i) => masses[i] * (u[axis] - (axis ? 0 : shift)))
        const tag = mode === '1d' ? '' : axis ? ' ↕' : ' ↔'
        return [...p.map((value, i) => ({ name: (i ? 'Right' : 'Left') + tag, value, color: COLORS[i] as string })), { name: `Total${tag}`, value: p[0] + p[1], color: SIM.text }]
      })
      const rh = (b.h - 40) / rows.length
      const x0 = b.x + (narrow ? 58 : 78) + (b.w - (narrow ? 104 : 140)) / 2
      const half = (b.w - (narrow ? 104 : 140)) / 2
      rows.forEach((r, i) => {
        const y = b.y + 32 + rh * (i + 0.5)
        const len = (r.value / max) * half
        text(ctx, r.name, b.x + 12, y, { size: 12, color: DIM })
        ctx.fillStyle = r.color
        ctx.beginPath()
        ctx.roundRect(Math.min(x0, x0 + len), y - Math.min(9, rh * 0.32), Math.max(1.5, Math.abs(len)), Math.min(18, rh * 0.64), 3)
        ctx.fill()
        text(ctx, signed(r.value), b.x + b.w - 10, y, { size: 12, align: 'right' })
      })
      line(ctx, [[x0, b.y + 32], [x0, b.y + b.h - 8]], SIM.axis, 1)
    }

    function energyBars(ctx: Ctx, b: Box) {
      panel(ctx, b)
      text(ctx, narrow ? 'Kinetic energy' : 'Kinetic energy (table view)', b.x + 12, b.y + 17, { bold: true })
      text(ctx, 'J', b.x + b.w - 10, b.y + 17, { size: 12, align: 'right', color: DIM })
      const full = b.w - 24
      const rh = (b.h - 40) / 2
      ;([['Before', energy(c.before)], ['Now', energy(v)]] as const).forEach(([name, parts], i) => {
        const y = b.y + 32 + rh * i
        const sum = parts[0] + parts[1]
        text(ctx, name, b.x + 12, y + 12, { size: 12, color: DIM })
        text(ctx, sum.toFixed(1), b.x + b.w - 12, y + 12, { size: 12, align: 'right' })
        const top = y + 24
        const bh = Math.min(26, rh - 32)
        let x = b.x + 12
        parts.forEach((part, j) => {
          const width = (part / Math.max(total, 1e-9)) * full
          ctx.fillStyle = COLORS[j]
          ctx.fillRect(x, top, width, bh)
          x += width
        })
        const gone = b.x + 12 + full - x
        if (gone > 1) {
          ctx.fillStyle = 'rgba(255,95,109,0.22)'
          ctx.fillRect(x, top, gone, bh)
          line(ctx, [[x, top], [x + gone, top], [x + gone, top + bh], [x, top + bh]], SIM.red, 1, [4, 4])
          if (gone > 46) text(ctx, 'heat', x + gone / 2, top + bh / 2, { size: 12, align: 'center', color: SIM.red })
        }
      })
    }
  }

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const d = drag.current
    if (type === 'down') d.held = d.grips.findIndex(([gx, gy]) => near(x, y, gx, gy))
    if (type === 'up') d.held = -1
    if (d.held < 0) return
    const key = d.held ? 'v2' : 'v1'
    const r = radius(masses[d.held]) * d.metre
    const reach = x - d.centres[d.held]
    const v = Math.sign(reach) * clamp((Math.abs(reach) - r - 8) / d.perSpeed, 0, MAX_V)
    // Hold the moment of the drag still by keeping the pucks well before contact
    time.current = Math.min(time.current, -0.7)
    setSetup({ ...setup, [key]: Math.round(v * 10) / 10 })
  }

  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer}
        label={`Two pucks of ${s.m1} and ${s.m2} kilograms collide. ${lost.toFixed(1)} of ${total.toFixed(1)} joules of kinetic energy become heat. Total momentum stays ${((s.m1 + s.m2) * vc).toFixed(1)} kilogram metres per second.`} />}
      controls={<>
        <Row>{button}<SimButton onClick={() => { time.current = -BEFORE; setPlaying(true) }}>Replay</SimButton><SimButton onClick={() => { setSetup(START); time.current = -BEFORE }}>Reset</SimButton></Row>
        <Choice label="Kind of hit" value={mode} onChange={(m) => { setMode(m); set({ offset: m === '2d' ? 0.5 : 0 }) }} options={[{ value: '1d', label: 'Head-on' }, { value: '2d', label: 'Glancing' }]} />
        <Slider label="Bounciness" min={0} max={1} step={0.05} value={s.e} onChange={(e) => set({ e })} format={(v) => `${v.toFixed(2)} ${v === 1 ? 'elastic' : v === 0 ? 'no bounce' : ''}`} />
        <Slider label="Left mass" unit="kg" min={1} max={8} step={0.5} value={s.m1} onChange={(m1) => set({ m1 })} />
        <Slider label="Right mass" unit="kg" min={1} max={8} step={0.5} value={s.m2} onChange={(m2) => set({ m2 })} />
        <Slider label="Left velocity" unit="m/s" min={-MAX_V} max={MAX_V} step={0.1} value={s.v1} onChange={(v1) => set({ v1 })} format={signed} />
        <Slider label="Right velocity" unit="m/s" min={-MAX_V} max={MAX_V} step={0.1} value={s.v2} onChange={(v2) => set({ v2 })} format={signed} />
        {mode === '2d' && <Slider label="Offset" unit="of touching distance" min={-0.95} max={0.95} step={0.05} value={s.offset} onChange={(offset) => set({ offset })} format={(v) => v.toFixed(2)} />}
        <Choice label="View from" value={frame} onChange={setFrame} options={[{ value: 'table', label: 'The table' }, { value: 'centre', label: 'Centre of mass' }]} />
        <div>
          <Readout label="Total momentum" value={`${signed((s.m1 + s.m2) * vc)} kg·m/s`} />
          <Readout label="Kinetic energy lost" value={`${total ? ((100 * lost) / total).toFixed(0) : 0}%`} />
          <Readout label="Left, after" value={velocity(c.after[0])} />
          <Readout label="Right, after" value={velocity(c.after[1])} />
        </div>
      </>}
      note="Pull the green arrows to change speeds. Try equal masses head-on, then drop the bounciness to zero: energy goes, momentum does not. In a glancing elastic hit on an equal puck at rest, they part at 90°. The pucks are smooth and slide without friction, so they push only along the line between centres and never spin."
    />
  )
}

const signed = (v: number) => (Math.abs(v) < 0.05 ? '0.0' : v.toFixed(1).replace('-', '−'))
const velocity = ([x, y]: Vec) => (Math.abs(y) < 0.005 ? `${signed(x)} m/s` : `${Math.hypot(x, y).toFixed(1)} m/s at ${((Math.atan2(y, x) * 180) / Math.PI).toFixed(0).replace('-', '−')}°`)
