import { useMemo, useRef, useState } from 'react'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D } from '../../sims-kit'
import { BALLS, bestAngle, dragFactor, fly, sampleAt, WORLDS, type Ball, type Flight, type World } from './model'
import { arrow, ball as drawBall, clamp, DIM, disc, handle, line, near, Row, text, ticks, usePlaying, type Ctx, type Pt } from '../../sims-kit/stage'

const SCENERY: Record<World, { sky: [string, string]; ground: [string, string]; stars: number }> = {
  earth: { sky: ['#070918', '#1b4470'], ground: ['#1d5a45', '#0a1f22'], stars: 0.35 },
  mars: { sky: ['#0d0812', '#6b3226'], ground: ['#8a4128', '#2a120f'], stars: 0.25 },
  moon: { sky: ['#04050c', '#0a0d1a'], ground: ['#6b7084', '#1c1e2a'], stars: 1 },
}
const MAX_SPEED = 60
const options = <K extends string>(o: Record<K, { label: string }>) => (Object.keys(o) as K[]).map((value) => ({ value, label: o[value].label }))

export default function Projectile() {
  const [speed, setSpeed] = useState(40)
  const [angle, setAngle] = useState(50)
  const [cd, setCd] = useState(0.35)
  const [world, setWorld] = useState<World>('earth')
  const [ball, setBall] = useState<Ball>('baseball')
  const [kept, setKept] = useState<{ flight: Flight; name: string }[]>([])
  const { playing, setPlaying, button } = usePlaying()

  const { g, rho } = WORLDS[world]
  const k = dragFactor(BALLS[ball], cd, rho)
  const real = useMemo(() => fly({ speed, angle, g, k }), [speed, angle, g, k])
  const ideal = useMemo(() => fly({ speed, angle, g, k: 0 }), [speed, angle, g])
  const best = useMemo(() => bestAngle({ speed, g, k }), [speed, g, k])

  const time = useRef(playing ? 0 : ideal.time / 2)
  const scale = useRef(0)
  const aim = useRef({ x: 0, y: 0, unit: 1, dragging: false })
  // Slow worlds are sped up, so every flight takes about four seconds to watch
  const rate = Math.max(1, ideal.time / 4)

  const draw = (ctx: Ctx, w: number, h: number, dt: number) => {
    if (playing) time.current += dt * rate
    if (time.current > ideal.time + rate) time.current = 0

    const x0 = Math.max(34, w * 0.05)
    const y0 = h - Math.max(64, h * 0.12)
    const flights = [real, ideal, ...kept.map((p) => p.flight)]
    const fit = Math.min((w - x0 - 60) / Math.max(...flights.map((f) => f.range)), (y0 - 90) / Math.max(...flights.map((f) => f.peak)))
    if (!scale.current) scale.current = fit
    else if (!aim.current.dragging) scale.current += (fit - scale.current) * Math.min(1, dt * 6)
    const s = scale.current
    const px = (x: number) => x0 + x * s
    const py = (y: number) => y0 - y * s

    scenery(ctx, w, h, y0, world)
    for (const v of ticks([0, (w - x0) / s], Math.max(3, w / 130))) {
      line(ctx, [[px(v), y0], [px(v), y0 + 6]], SIM.axis, 1)
      text(ctx, `${v} m`, px(v), y0 + 17, { size: 12, align: 'center', color: DIM })
    }

    const curve = (f: Flight, until = Infinity) => f.path.filter((p) => p[0] <= until).map((p): Pt => [px(p[1]), py(p[2])])
    for (const p of kept) {
      line(ctx, curve(p.flight), 'rgba(223,230,255,0.35)', 1.5)
      const top = p.flight.path.reduce((a, b) => (b[2] > a[2] ? b : a))
      text(ctx, p.name, px(top[1]), py(top[2]) - 11, { size: 12, align: 'center', color: DIM })
    }
    line(ctx, curve(ideal), `${SIM.violet}aa`, 2, [3, 7])
    line(ctx, curve(real), `${SIM.cyan}44`, 2)
    line(ctx, curve(real, time.current), SIM.cyan, 3)
    // Dots at equal times: close together means slow
    for (let i = 1; i < 12; i++) {
      const t = (ideal.time * i) / 12
      const a = sampleAt(ideal, t)
      if (t < ideal.time) disc(ctx, px(a[1]), py(a[2]), 2.5, SIM.violet)
      const b = sampleAt(real, t)
      if (t < real.time) disc(ctx, px(b[1]), py(b[2]), 3, SIM.cyan)
    }

    const landing = (f: Flight, name: string, color: string, row: number) => {
      const x = px(f.range)
      line(ctx, [[x, y0], [x, y0 + 28 + row * 16]], color, 1.5)
      text(ctx, `${name} ${f.range.toFixed(0)} m`, clamp(x, 60, w - 60), y0 + 36 + row * 17, { size: 13, align: 'center', color, bold: true })
    }
    landing(ideal, 'No air', SIM.violet, 1)
    if (k > 0) landing(real, 'With air', SIM.cyan, 0)

    const v = sampleAt(ideal, time.current)
    drawBall(ctx, px(v[1]), py(v[2]) - 6, 6, SIM.violet)
    const r = sampleAt(real, time.current)
    const [rx, ry] = [px(r[1]), py(r[2]) - 8]
    if (time.current < real.time) {
      const arrowScale = 100 / MAX_SPEED
      arrow(ctx, rx, ry, rx + r[3] * arrowScale, ry - r[4] * arrowScale, SIM.green)
      const d = k * Math.hypot(r[3], r[4])
      arrow(ctx, rx, ry, rx - ((d * r[3]) / 9.81) * 40, ry + ((d * r[4]) / 9.81) * 40, SIM.red)
      arrow(ctx, rx, ry, rx, ry + (g / 9.81) * 40, SIM.yellow)
    }
    drawBall(ctx, rx, ry, 8, SIM.cyan)

    // The launch velocity, drawn as a handle you can pull
    const unit = Math.min(w * 0.38, h * 0.38) / MAX_SPEED
    const a = (angle * Math.PI) / 180
    const [tx, ty] = [x0 + speed * unit * Math.cos(a), y0 - speed * unit * Math.sin(a)]
    aim.current = { ...aim.current, x: tx, y: ty, unit }
    ctx.beginPath()
    ctx.arc(x0, y0, 34, -a, 0)
    ctx.strokeStyle = SIM.orange
    ctx.lineWidth = 1.5
    ctx.stroke()
    text(ctx, `${angle.toFixed(0)}°`, x0 + 42, y0 - 11, { size: 12, color: SIM.orange })
    arrow(ctx, x0, y0, tx, ty, SIM.orange, 4)
    handle(ctx, tx, ty, SIM.orange)

    const key: [string, string][] = [['velocity', SIM.green], ['gravity', SIM.yellow]]
    if (k > 0) key.push(['drag', SIM.red])
    let kx = 16
    for (const [name, color] of key) {
      arrow(ctx, kx, 22, kx + 18, 22, color)
      text(ctx, name, kx + 24, 22, { size: 12, color: DIM })
      kx += 88
    }
    if (rate > 1.05) text(ctx, `Shown ${rate.toFixed(1)}× faster than real time`, 16, 44, { size: 12, color: DIM })
  }

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const a = aim.current
    if (type === 'down') a.dragging = near(x, y, a.x, a.y, 34)
    if (type === 'up') a.dragging = false
    if (!a.dragging) return
    const ox = a.x - speed * a.unit * Math.cos((angle * Math.PI) / 180)
    const oy = a.y + speed * a.unit * Math.sin((angle * Math.PI) / 180)
    setSpeed(clamp(Math.hypot(x - ox, y - oy) / a.unit, 5, MAX_SPEED))
    setAngle(clamp((Math.atan2(oy - y, x - ox) * 180) / Math.PI, 5, 85))
  }

  const lost = 100 * (1 - real.range / ideal.range)
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer}
        label={`Flight of a ${BALLS[ball].label.toLowerCase()} on ${WORLDS[world].label}: it lands ${real.range.toFixed(0)} metres away, or ${ideal.range.toFixed(0)} metres without air.`} />}
      controls={<>
        <Row>{button}<SimButton onClick={() => { time.current = 0; setPlaying(true) }}>Throw again</SimButton></Row>
        <Choice label="World" value={world} onChange={setWorld} options={options(WORLDS)} />
        <Slider label="Launch angle" unit="°" min={5} max={85} step={1} value={angle} onChange={setAngle} format={(v) => v.toFixed(0)} />
        <Slider label="Launch speed" unit="m/s" min={5} max={MAX_SPEED} step={1} value={speed} onChange={setSpeed} format={(v) => v.toFixed(0)} />
        <Choice label="Ball" value={ball} onChange={setBall} options={options(BALLS)} />
        <Slider label="Drag coefficient" min={0} max={1} step={0.05} value={cd} onChange={setCd} format={(v) => v.toFixed(2)} />
        <div>
          <Readout label="Range" value={`${real.range.toFixed(1)} m`} />
          <Readout label="Range lost to air" value={`${Math.abs(lost).toFixed(0)}%`} />
          <Readout label="Peak height" value={`${real.peak.toFixed(1)} m`} />
          <Readout label="Time in flight" value={`${real.time.toFixed(2)} s`} />
          <Readout label="Landing speed" value={`${real.impactSpeed.toFixed(1)} m/s`} />
          <Readout label="Best angle here" value={`${best.toFixed(0)}°`} />
        </div>
        <Row>
          <SimButton onClick={() => setAngle(Math.round(best))}>Use best angle</SimButton>
          <SimButton onClick={() => setKept([...kept.slice(-2), { flight: real, name: `${WORLDS[world].label}, ${angle.toFixed(0)}°` }])}>Keep this path</SimButton>
          {kept.length > 0 && <SimButton onClick={() => setKept([])}>Clear kept paths</SimButton>}
        </Row>
      </>}
      note="Pull the orange arrow to aim. Find the best angle on Earth, then set drag to zero and find it again. Drag here grows with speed squared, and there is no spin, wind or change of air density with height. The Moon has no air, so drag does nothing there."
    />
  )
}

function scenery(ctx: Ctx, w: number, h: number, ground: number, world: World) {
  const { sky, ground: soil, stars } = SCENERY[world]
  const fade = ctx.createLinearGradient(0, 0, 0, ground)
  fade.addColorStop(0, sky[0])
  fade.addColorStop(1, sky[1])
  ctx.fillStyle = fade
  ctx.fillRect(0, 0, w, ground)
  for (let i = 0; i < 90; i++) {
    const [u, v] = [(i * 0.618034) % 1, (i * 0.754878) % 1]
    disc(ctx, u * w, v * ground * 0.8, 0.5 + (i % 3) * 0.35, `rgba(223,230,255,${stars * (0.3 + (i % 5) * 0.14)})`)
  }
  ctx.beginPath()
  ctx.moveTo(0, ground)
  for (let x = 0; x <= w; x += 8) ctx.lineTo(x, ground - 14 - 10 * Math.sin(x / 90) - 7 * Math.sin(x / 37 + 1) - 4 * Math.sin(x / 17))
  ctx.lineTo(w, ground)
  ctx.globalAlpha = 0.35
  ctx.fillStyle = soil[0]
  ctx.fill()
  ctx.globalAlpha = 1
  const earth = ctx.createLinearGradient(0, ground, 0, h)
  earth.addColorStop(0, soil[0])
  earth.addColorStop(0.12, soil[1])
  earth.addColorStop(1, '#070918')
  ctx.fillStyle = earth
  ctx.fillRect(0, ground, w, h - ground)
}
