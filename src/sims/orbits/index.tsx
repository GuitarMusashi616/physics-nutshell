import { useMemo, useRef, useState } from 'react'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D } from '../../sims-kit'
import { arrow, ball, clamp, DIM, disc, handle, line, near, Row, text, ticks, usePlaying, useRefresh, type Ctx, type Pt } from '../../sims-kit/stage'
import { circlePeriod, circularSpeed, EARTH, elements, escapeSpeed, hohmann, propagate, trace, type State, type Vec } from './model'

const WEDGES = 12
const MAX_V = 14
const km = (v: number) => (v === Infinity ? 'never returns' : `${Math.round(v).toLocaleString('en')} km`)
const hours = (s: number) => (s === Infinity ? 'none' : s < 7200 ? `${(s / 60).toFixed(0)} min` : `${(s / 3600).toFixed(1)} h`)

export default function Orbits() {
  const [mode, setMode] = useState<'launch' | 'hohmann'>('launch')
  return mode === 'launch' ? <Launch setMode={setMode} /> : <Hohmann setMode={setMode} />
}

type ModeProps = { setMode: (m: 'launch' | 'hohmann') => void }
const modePicker = (value: 'launch' | 'hohmann', setMode: ModeProps['setMode']) => (
  <Choice label="Mode" value={value} onChange={setMode} options={[{ value: 'launch', label: 'Launch' }, { value: 'hohmann', label: 'Change orbit' }]} />
)

function Launch({ setMode }: ModeProps) {
  const [r0, setR0] = useState(11000)
  const [where, setWhere] = useState(0)
  const [speed, setSpeed] = useState(7.2)
  const [tilt, setTilt] = useState(0)
  const [areas, setAreas] = useState(true)
  const { playing, setPlaying, button } = usePlaying()
  const refresh = useRefresh()

  const start = useMemo((): State => {
    const a = where + Math.PI / 2 - (tilt * Math.PI) / 180
    return { r: [r0 * Math.cos(where), r0 * Math.sin(where)], v: [speed * Math.cos(a), speed * Math.sin(a)] }
  }, [r0, where, speed, tilt])
  const el = useMemo(() => elements(start), [start])
  const limit = r0 * 9
  const path = useMemo(() => trace(start, limit), [start, limit])
  const span = el.period < Infinity ? el.period : path.duration
  const wedges = useMemo(() => {
    if (path.crashes) return []
    return Array.from({ length: WEDGES }, (_, i) => Array.from({ length: 25 }, (_, j) => propagate(start, (span * (i + j / 24)) / WEDGES).r))
  }, [start, path, span])

  const time = useRef(playing ? 0 : span * 0.2)
  const cam = useRef({ x: 0, y: 0, s: 0 })
  const grab = useRef<{ held: '' | 'place' | 'speed'; w: number; h: number; sat: Pt; tip: Pt; perSpeed: number }>({ held: '', w: 1, h: 1, sat: [0, 0], tip: [0, 0], perSpeed: 12 })

  const draw = (ctx: Ctx, w: number, h: number, dt: number) => {
    const held = grab.current.held
    if (playing && !held) time.current += (dt * span) / 10
    if (time.current > path.duration) time.current = path.crashes || el.period === Infinity ? 0 : time.current % el.period
    if (held) time.current = 0

    const box = bounds(path.points.filter((p) => Math.hypot(...p) < r0 * 9))
    const goal = { s: Math.min((w - 90) / (box.x1 - box.x0), (h - 130) / (box.y1 - box.y0)), x: (box.x0 + box.x1) / 2, y: (box.y0 + box.y1) / 2 }
    const c = cam.current
    const ease = c.s ? (held ? 0 : Math.min(1, dt * 4)) : 1
    c.s += (goal.s - c.s) * ease
    c.x += (goal.x - c.x) * ease
    c.y += (goal.y - c.y) * ease
    const to = ([x, y]: Vec): Pt => [w / 2 + (x - c.x) * c.s, h / 2 + 10 - (y - c.y) * c.s]

    space(ctx, w, h)
    if (areas) {
      const now = Math.floor((time.current / span) * WEDGES)
      wedges.forEach((wedge, i) => {
        ctx.beginPath()
        ctx.moveTo(...to([0, 0]))
        wedge.forEach((p) => ctx.lineTo(...to(p)))
        ctx.closePath()
        ctx.fillStyle = i === now ? 'rgba(255,209,102,0.34)' : i % 2 ? 'rgba(77,227,255,0.07)' : 'rgba(77,227,255,0.17)'
        ctx.fill()
      })
    }
    line(ctx, path.points.map(to), el.period === Infinity ? SIM.orange : path.crashes ? SIM.red : SIM.cyan, 2.5)
    earth(ctx, to([0, 0]), EARTH * c.s)
    if (el.period < Infinity && !path.crashes && el.e > 0.03) {
      const far = path.points.reduce((a, b) => (Math.hypot(...b) > Math.hypot(...a) ? b : a))
      const close = path.points.reduce((a, b) => (Math.hypot(...b) < Math.hypot(...a) ? b : a))
      for (const [p, name] of [[far, 'farthest, slowest'], [close, 'closest, fastest']] as const) {
        const q = to(p)
        disc(ctx, ...q, 4, SIM.text)
        const half = 56
        text(ctx, name, clamp(q[0], half + 6, w - half - 6), q[1] + 20, { size: 12, align: 'center', color: DIM })
      }
    }
    if (path.crashes) { const q = to(path.points.at(-1)!); disc(ctx, ...q, 6, SIM.red); text(ctx, 'hits the ground', q[0] + 12, q[1], { color: SIM.red }) }

    const now = propagate(start, time.current)
    const q = to(now.r)
    const perSpeed = w < 700 ? 9 : 13
    ball(ctx, ...q, 7, SIM.text)
    arrow(ctx, ...q, q[0] + now.v[0] * perSpeed, q[1] - now.v[1] * perSpeed, SIM.green)
    const g = (9.8 * EARTH ** 2) / (now.r[0] ** 2 + now.r[1] ** 2)
    const d = Math.hypot(...now.r)
    const pull = 12 + g * 8
    arrow(ctx, ...q, q[0] - (now.r[0] / d) * pull, q[1] + (now.r[1] / d) * pull, SIM.yellow)

    const sat = to(start.r)
    const tip: Pt = [sat[0] + start.v[0] * perSpeed, sat[1] - start.v[1] * perSpeed]
    arrow(ctx, ...sat, ...tip, SIM.orange, 3)
    handle(ctx, ...sat, SIM.orange)
    handle(ctx, ...tip, SIM.orange)
    grab.current = { ...grab.current, w, h, sat, tip, perSpeed }

    legend(ctx, w, [['launch', SIM.orange], ['velocity', SIM.green], ['gravity', SIM.yellow]])
    scaleBar(ctx, w, h, c.s)
    live.current = { speed: Math.hypot(...now.v), height: d - EARTH }
    refresh()
  }
  const live = useRef({ speed, height: r0 - EARTH })

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const g = grab.current
    if (type === 'down') g.held = near(x, y, ...g.tip) ? 'speed' : near(x, y, ...g.sat) ? 'place' : ''
    if (type === 'up') g.held = ''
    if (!g.held) return
    const c = cam.current
    if (g.held === 'place') {
      const p: Vec = [(x - g.w / 2) / c.s + c.x, -(y - g.h / 2 - 10) / c.s + c.y]
      setR0(clamp(Math.hypot(...p), EARTH + 200, 45000))
      setWhere(Math.atan2(p[1], p[0]))
    } else {
      const v: Vec = [(x - g.sat[0]) / g.perSpeed, -(y - g.sat[1]) / g.perSpeed]
      const up = v[0] * Math.cos(where) + v[1] * Math.sin(where)
      const along = -v[0] * Math.sin(where) + v[1] * Math.cos(where)
      setSpeed(Math.min(MAX_V, Math.hypot(...v)))
      setTilt((Math.atan2(up, along) * 180) / Math.PI)
    }
  }

  const throwAt = (v: number) => { setSpeed(v); setTilt(0); time.current = 0 }
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label={`Satellite launched ${km(r0 - EARTH)} above Earth at ${speed.toFixed(1)} kilometres per second. Its path is ${path.crashes ? 'a fall to the ground' : `a ${el.kind.toLowerCase()}`}.`} />}
      controls={<>
        {modePicker('launch', setMode)}
        <Row>{button}<SimButton onClick={() => { time.current = 0; setPlaying(true) }}>Launch again</SimButton></Row>
        <Slider label="Launch speed" unit="km/s" min={0} max={MAX_V} step={0.05} value={speed} onChange={setSpeed} format={(v) => v.toFixed(2)} />
        <Slider label="Launch direction" unit="° above level" min={-180} max={180} step={1} value={tilt} onChange={setTilt} format={(v) => v.toFixed(0).replace('-', '−')} />
        <Slider label="Launch height" unit="km" min={200} max={38000} step={100} value={r0 - EARTH} onChange={(v) => setR0(v + EARTH)} format={(v) => Math.round(v).toLocaleString('en')} />
        <Row>
          <SimButton onClick={() => throwAt(circularSpeed(r0))}>Circle</SimButton>
          <SimButton onClick={() => throwAt(circularSpeed(r0) * 1.2)}>Ellipse</SimButton>
          <SimButton onClick={() => throwAt(escapeSpeed(r0))}>Just escape</SimButton>
          <SimButton onClick={() => throwAt(escapeSpeed(r0) * 1.15)}>Hyperbola</SimButton>
        </Row>
        <Choice label="Equal-time slices" value={areas ? 'on' : 'off'} onChange={(v) => setAreas(v === 'on')} options={[{ value: 'on', label: 'Show' }, { value: 'off', label: 'Hide' }]} />
        <div>
          <Readout label="Path" value={path.crashes ? 'Falls to the ground' : el.kind} />
          <Readout label="Eccentricity" value={el.e.toFixed(3)} />
          <Readout label="Period" value={path.crashes ? 'none' : hours(el.period)} />
          <Readout label="Speed now" value={`${live.current.speed.toFixed(2)} km/s`} />
          <Readout label="Height now" value={km(live.current.height)} />
          <Readout label="Energy" value={`${el.energy.toFixed(1).replace('-', '−')} MJ/kg`} />
          <Readout label="Angular momentum" value={`${(Math.abs(el.h) / 1000).toFixed(0)}k km²/s`} />
          <Readout label="Escape speed here" value={`${escapeSpeed(r0).toFixed(2)} km/s`} />
        </div>
      </>}
      note="Drag the orange rings: one moves the launch point, the other sets speed and direction. Energy and angular momentum never change after launch. Negative energy means it comes back, zero or more means it is gone. Every shaded slice takes the same time and has the same area. Only Earth's pull counts here: no air, no Moon, and the satellite is too light to move Earth."
    />
  )
}

function Hohmann({ setMode }: ModeProps) {
  const [r1, setR1] = useState(EARTH + 1500)
  const [r2, setR2] = useState(42164)
  const { playing, setPlaying, button } = usePlaying()
  const refresh = useRefresh()
  const plan = hohmann(r1, r2)
  const before = circlePeriod(r1)
  const after = circlePeriod(r2) * 0.45
  const total = before + plan.time + after
  const time = useRef(playing ? 0 : before + plan.time * 0.4)
  const view = useRef({ held: 0, s: 0, w: 1, h: 1 })
  const phase = time.current < before ? 0 : time.current < before + plan.time ? 1 : 2
  const speedNow = useRef(0)

  const transfer = useMemo((): State => ({ r: [r1, 0], v: [0, circularSpeed(r1) + hohmann(r1, r2).dv1] }), [r1, r2])
  const ellipse = useMemo(() => Array.from({ length: 121 }, (_, i) => propagate(transfer, (plan.time * i) / 120).r), [transfer, plan.time])

  const draw = (ctx: Ctx, w: number, h: number, dt: number) => {
    // The low orbit and the climb deserve more screen time than the long coast at the end
    const rate = time.current < before ? before / 3.5 : time.current < before + plan.time ? plan.time / 5 : after / 3.5
    if (playing && !view.current.held) time.current += dt * rate
    if (time.current > total) time.current = 0
    const t = time.current
    const goal = Math.min(w - 50, h - 110) / 2 / Math.max(r1, r2)
    const s = view.current.s && !view.current.held ? view.current.s + (goal - view.current.s) * Math.min(1, dt * 5) : view.current.s || goal
    view.current = { ...view.current, s, w, h }
    const to = ([x, y]: Vec): Pt => [w / 2 + x * s, h / 2 + 12 - y * s]

    space(ctx, w, h)
    const ring = (r: number, color: string) => line(ctx, Array.from({ length: 181 }, (_, i) => to([r * Math.cos((i * Math.PI) / 90), r * Math.sin((i * Math.PI) / 90)])), color, 2)
    ring(r1, `${SIM.cyan}aa`)
    ring(r2, `${SIM.violet}aa`)
    line(ctx, ellipse.map(to), `${SIM.yellow}66`, 2, [4, 7])
    earth(ctx, to([0, 0]), EARTH * s)

    let ship: State
    if (t < before) {
      const a = (2 * Math.PI * t) / before
      const v = circularSpeed(r1)
      ship = { r: [r1 * Math.cos(a), r1 * Math.sin(a)], v: [-v * Math.sin(a), v * Math.cos(a)] }
    } else if (t < before + plan.time) {
      ship = propagate(transfer, t - before)
      const upTo = Math.ceil(((t - before) / plan.time) * 120)
      line(ctx, [...ellipse.slice(0, upTo), ship.r].map(to), SIM.yellow, 3)
    } else {
      const a = Math.PI + (2 * Math.PI * (t - before - plan.time)) / circlePeriod(r2)
      const v = circularSpeed(r2)
      ship = { r: [r2 * Math.cos(a), r2 * Math.sin(a)], v: [-v * Math.sin(a), v * Math.cos(a)] }
      line(ctx, ellipse.map(to), SIM.yellow, 3)
    }

    const burn = (at: Vec, dv: number, name: string, when: number, up: boolean) => {
      const [x, y] = to(at)
      const glow = Math.max(0, 1 - Math.abs(t - when) / (rate * 0.7))
      if (glow > 0) {
        const flare = ctx.createRadialGradient(x, y, 0, x, y, 46)
        flare.addColorStop(0, `rgba(255,154,61,${glow * 0.9})`)
        flare.addColorStop(1, 'rgba(255,154,61,0)')
        disc(ctx, x, y, 46, flare)
      }
      const dir = up ? -1 : 1
      const len = Math.sign(dv) * (12 + Math.abs(dv) * 16)
      arrow(ctx, x, y, x, y + dir * len, SIM.orange, 4)
      const label = `${name}: ${dv > 0 ? '+' : '−'}${Math.abs(dv).toFixed(2)} km/s`
      // Outside a small orbit, so the label never covers Earth
      const left = !up && r2 < r1
      text(ctx, label, left ? Math.max(x - 14, 150) : Math.min(x + 14, w - 150), y - dir * 18, { color: SIM.orange, bold: true, align: left ? 'right' : 'left' })
    }
    burn([r1, 0], plan.dv1, 'Burn 1', before, true)
    burn([-r2, 0], plan.dv2, 'Burn 2', before + plan.time, false)
    handle(ctx, ...to([0, r1]), SIM.cyan)
    handle(ctx, ...to([0, r2]), SIM.violet)

    const q = to(ship.r)
    const speed = Math.hypot(...ship.v)
    const angle = Math.atan2(-ship.v[1], ship.v[0])
    ctx.save()
    ctx.translate(...q)
    ctx.rotate(angle)
    ctx.beginPath()
    ctx.moveTo(12, 0)
    ctx.lineTo(-8, 7)
    ctx.lineTo(-4, 0)
    ctx.lineTo(-8, -7)
    ctx.closePath()
    ctx.fillStyle = SIM.text
    ctx.shadowColor = SIM.text
    ctx.shadowBlur = 14
    ctx.fill()
    ctx.restore()
    legend(ctx, w, [['start', SIM.cyan], ['transfer', SIM.yellow], ['target', SIM.violet]])
    scaleBar(ctx, w, h, s)
    speedNow.current = speed
    refresh()
  }

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const v = view.current
    const cy = v.h / 2 + 12
    if (type === 'down') v.held = near(x, y, v.w / 2, cy - r2 * v.s) ? 2 : near(x, y, v.w / 2, cy - r1 * v.s) ? 1 : 0
    if (type === 'up') v.held = 0
    if (!v.held) return
    const r = clamp(Math.hypot(x - v.w / 2, y - cy) / v.s, EARTH + 200, 60000)
    if (v.held === 1) setR1(r)
    else setR2(r)
  }

  const height = (label: string, r: number, set: (r: number) => void) => (
    <Slider label={label} unit="km" min={200} max={60000 - EARTH} step={100} value={r - EARTH} onChange={(v) => { set(v + EARTH); time.current = 0 }} format={(v) => Math.round(v).toLocaleString('en')} />
  )
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label={`Hohmann transfer from ${km(r1 - EARTH)} up to ${km(r2 - EARTH)} up, using two burns.`} />}
      controls={<>
        {modePicker('hohmann', setMode)}
        <Row>{button}<SimButton onClick={() => { time.current = 0; setPlaying(true) }}>Fly again</SimButton></Row>
        {height('Starting height', r1, setR1)}
        {height('Target height', r2, setR2)}
        <Row>
          <SimButton onClick={() => { setR2(42164); time.current = 0 }}>Geostationary</SimButton>
          <SimButton onClick={() => { setR1(r2); setR2(r1); time.current = 0 }}>Swap</SimButton>
        </Row>
        <div>
          <Readout label="Now" value={['On the start orbit', 'On the transfer', 'On the target orbit'][phase]} />
          <Readout label="Speed now" value={`${speedNow.current.toFixed(2)} km/s`} />
          <Readout label="Speed on start orbit" value={`${circularSpeed(r1).toFixed(2)} km/s`} />
          <Readout label="Speed on target orbit" value={`${circularSpeed(r2).toFixed(2)} km/s`} />
          <Readout label="Both burns together" value={`${(Math.abs(plan.dv1) + Math.abs(plan.dv2)).toFixed(2)} km/s`} />
          <Readout label="Transfer time" value={hours(plan.time)} />
        </div>
      </>}
      note="Drag either ring at the top to resize that orbit. Both burns speed the ship up on the way out, yet it ends up slower: climbing costs more speed than the burns add. Press Swap to come home. Burns are instant here, both orbits are circles in one plane, and the clock runs faster on slow stretches."
    />
  )
}

function bounds(points: Vec[]) {
  const pad = EARTH * 1.3
  let [x0, x1, y0, y1] = [-pad, pad, -pad, pad]
  for (const [x, y] of points) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) }
  return { x0, x1, y0, y1 }
}

function space(ctx: Ctx, w: number, h: number) {
  for (let i = 0; i < 140; i++) disc(ctx, ((i * 0.618034) % 1) * w, ((i * 0.754878) % 1) * h, 0.5 + (i % 3) * 0.3, `rgba(223,230,255,${0.12 + (i % 5) * 0.08})`)
}

function earth(ctx: Ctx, [x, y]: Pt, r: number) {
  const air = ctx.createRadialGradient(x, y, r * 0.95, x, y, r * 1.35)
  air.addColorStop(0, 'rgba(90,169,255,0.55)')
  air.addColorStop(1, 'rgba(90,169,255,0)')
  disc(ctx, x, y, r * 1.35, air)
  const sea = ctx.createRadialGradient(x - r * 0.4, y - r * 0.45, r * 0.1, x, y, r)
  sea.addColorStop(0, '#9fd8ff')
  sea.addColorStop(0.45, '#2f7bd0')
  sea.addColorStop(1, '#0a1f4d')
  disc(ctx, x, y, r, sea)
}

function legend(ctx: Ctx, w: number, items: [string, string][]) {
  const step = Math.min(100, (w - 20) / items.length)
  items.forEach(([name, color], i) => { disc(ctx, 20 + i * step, 22, 5, color); text(ctx, name, 32 + i * step, 22, { size: 12, color: DIM }) })
}

function scaleBar(ctx: Ctx, w: number, h: number, s: number) {
  const len = ticks([0, 200 / s], 4)[1]
  const x = w - 20 - len * s
  line(ctx, [[x, h - 18], [w - 20, h - 18]], SIM.axis, 2)
  text(ctx, `${len.toLocaleString('en')} km`, w - 20, h - 32, { size: 12, align: 'right', color: DIM })
}
