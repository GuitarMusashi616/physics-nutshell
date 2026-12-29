import { useRef, useState } from 'react'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D } from '../../sims-kit'
import { ball, clamp, disc, fixedSteps, handle, layout, line, near, plot, Row, text, usePlaying, useRefresh, type Box, type Ctx, type Pt } from '../../sims-kit/stage'
import { bobGap, doubleEnergy, exactPeriod, G, singleEnergy, smallPeriod, STEP, stepDouble, stepSingle } from './model'

const RAD = Math.PI / 180
const wrap = (a: number) => a - 2 * Math.PI * Math.round(a / (2 * Math.PI))
const degrees = (v: number) => `${Math.round(v)}°`.replace('-', '−')

export default function Pendulum() {
  const [mode, setMode] = useState<'single' | 'double'>('single')
  const picker = <Choice label="Pendulum" value={mode} onChange={setMode} options={[{ value: 'single', label: 'One rod' }, { value: 'double', label: 'Two rods' }]} />
  return mode === 'single' ? <Single picker={picker} /> : <Double picker={picker} />
}

function Single({ picker }: { picker: React.ReactNode }) {
  const [angle, setAngle] = useState(120)
  const [length, setLength] = useState(1)
  const { playing, setPlaying, button } = usePlaying()
  const refresh = useRefresh()
  const sim = useRef(startSingle(angle))
  const hold = useRef({ on: false, x: 0, y: 0, bob: [0, 0] as Pt })
  const reset = (a = angle) => { sim.current = startSingle(a) }

  const draw = (ctx: Ctx, w: number, h: number, dt: number) => {
    const s = sim.current
    if (playing && !hold.current.on) {
      s.saved = fixedSteps(s.saved + dt, STEP, () => { s.y = stepSingle(s.y, length); s.t += STEP })
      s.trail.push([s.t, wrap(s.y[0]) / RAD, s.y[1]])
      while (s.trail[0][0] < s.t - 12) s.trail.shift()
    }
    const omega = Math.sqrt(G / length)
    const ideal = (t: number) => angle * Math.cos(omega * t)
    const { main, panels } = layout(w, h, 2)
    const pivot: Pt = [main.w / 2, main.h * 0.47]
    const reach = Math.min(main.w, main.h) * 0.4 * Math.sqrt(length / 2)
    const at = (a: number): Pt => [pivot[0] + reach * Math.sin(a), pivot[1] + reach * Math.cos(a)]

    ctx.beginPath()
    ctx.arc(...pivot, reach, 0, Math.PI * 2)
    ctx.strokeStyle = SIM.grid
    ctx.lineWidth = 1
    ctx.stroke()
    line(ctx, [pivot, at(0)], SIM.grid, 1, [4, 6])
    const ghost = at(ideal(s.t) * RAD)
    line(ctx, [pivot, ghost], `${SIM.violet}99`, 2)
    ball(ctx, ...ghost, 11, SIM.violet)
    const bob = at(s.y[0])
    line(ctx, [pivot, bob], SIM.text, 3)
    ball(ctx, ...bob, 16, SIM.cyan)
    handle(ctx, ...bob, SIM.text)
    disc(ctx, ...pivot, 5, SIM.text)
    hold.current = { ...hold.current, x: pivot[0], y: pivot[1], bob }
    text(ctx, 'Real pendulum', 16, 22, { color: SIM.cyan, bold: true })
    text(ctx, 'Small-angle formula', 16, 42, { color: SIM.violet, bold: true })

    const from = Math.max(0, s.t - 8)
    const top = Math.max(20, angle * 1.15)
    plot(ctx, panels[0], {
      title: 'Angle over time', x: [from, from + 8], y: [-top, top], xLabel: 'time (s)', yFormat: degrees,
      series: [
        { points: Array.from({ length: 161 }, (_, i): Pt => [from + ((s.t - from) * i) / 160, ideal(from + ((s.t - from) * i) / 160)]), color: SIM.violet, dash: [4, 4] },
        { points: s.trail.map(([t, a]): Pt => [t, a]), color: SIM.cyan },
      ],
    })
    const map = phaseSpace(ctx, panels[1], length)
    line(ctx, s.trail.map(([, a, v]): Pt => [map.x(a), map.y(v)]), `${SIM.cyan}aa`, 2)
    disc(ctx, map.x(wrap(s.y[0]) / RAD), map.y(s.y[1]), 5, SIM.cyan)
    refresh()
  }

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const d = hold.current
    if (type === 'down') d.on = near(x, y, ...d.bob, 34)
    if (d.on) {
      const a = clamp(Math.round(Math.abs(Math.atan2(x - d.x, y - d.y)) / RAD), 1, 179)
      setAngle(a)
      reset(a)
    }
    if (type === 'up') d.on = false
  }

  const exact = exactPeriod(length, angle * RAD)
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label={`A pendulum released from ${angle} degrees, beside the small-angle prediction. The real period is ${exact.toFixed(2)} seconds against ${smallPeriod(length).toFixed(2)} predicted.`} />}
      controls={<>
        {picker}
        <Row>{button}<SimButton onClick={() => { reset(); setPlaying(true) }}>Release again</SimButton></Row>
        <Slider label="Release angle" unit="°" min={1} max={179} step={1} value={angle} onChange={(a) => { setAngle(a); reset(a) }} format={(v) => v.toFixed(0)} />
        <Slider label="Length" unit="m" min={0.25} max={2} step={0.05} value={length} onChange={(l) => { setLength(l); reset() }} format={(v) => v.toFixed(2)} />
        <Row>{[10, 60, 120, 178].map((a) => <SimButton key={a} onClick={() => { setAngle(a); reset(a) }}>{a}°</SimButton>)}</Row>
        <div>
          <Readout label="Real period" value={`${exact.toFixed(3)} s`} />
          <Readout label="Small-angle period" value={`${smallPeriod(length).toFixed(3)} s`} />
          <Readout label="Formula is short by" value={`${(100 * (1 - smallPeriod(length) / exact)).toFixed(1)}%`} />
          <Readout label="Energy" value={`${singleEnergy(sim.current.y, length).toFixed(3)} J/kg`} />
        </div>
      </>}
      note="Drag the bob and let go. At 10° the two stay together for many swings. At 178° the real one hangs near the top. The second graph plots speed against angle: loops are swings, and the bright curve is the edge between swinging and going over the top. The rod is rigid and nothing rubs."
    />
  )
}

const startSingle = (angle: number) => ({ y: [angle * RAD, 0], t: 0, saved: 0, trail: [[0, angle, 0]] as [number, number, number][] })

/** Curves of constant energy for a single pendulum, with the swing/spin boundary picked out. */
function phaseSpace(ctx: Ctx, box: Box, length: number) {
  const k = Math.sqrt(G / length)
  const top = k * 2.6
  const speed = (energy: number, a: number) => k * Math.sqrt(Math.max(0, 2 * (energy + Math.cos(a) - 1)))
  const curve = (energy: number, sign: number): Pt[] => {
    const max = energy >= 2 ? Math.PI : Math.acos(1 - energy)
    return Array.from({ length: 121 }, (_, i) => { const a = -max + (max * i) / 60; return [a / RAD, sign * speed(energy, a)] })
  }
  return plot(ctx, box, {
    title: 'Speed (rad/s) by angle', x: [-180, 180], y: [-top, top], xLabel: 'angle', xFormat: degrees, yFormat: (v) => `${v}`.replace('-', '−'),
    series: [0.1, 0.5, 1.1, 2, 2.8].flatMap((e) => [1, -1].map((sign) => ({
      points: curve(e, sign), color: e === 2 ? `${SIM.yellow}cc` : 'rgba(150,170,255,0.28)', width: e === 2 ? 1.5 : 1,
    }))),
  })
}

function Double({ picker }: { picker: React.ReactNode }) {
  const [a1, setA1] = useState(120)
  const [a2, setA2] = useState(135)
  const [power, setPower] = useState(-3)
  const { playing, setPlaying, button } = usePlaying()
  const refresh = useRefresh()
  const length = 0.5
  const sim = useRef(startDouble(a1, a2, power))
  const hold = useRef({ on: 0, pivot: [0, 0] as Pt, joints: [] as Pt[] })
  const reset = (x = a1, y = a2, p = power) => { sim.current = startDouble(x, y, p) }

  const draw = (ctx: Ctx, w: number, h: number, dt: number) => {
    const s = sim.current
    if (playing && !hold.current.on) {
      s.saved = fixedSteps(s.saved + dt, STEP, () => {
        s.a = stepDouble(s.a, length)
        s.b = stepDouble(s.b, length)
        s.t += STEP
        if (++s.steps % 6) return
        s.trail.push([...s.a.slice(0, 2), ...s.b.slice(0, 2)])
        if (s.trail.length > 160) s.trail.shift()
        s.phase.push([wrap(s.a[0]) / RAD, s.a[2], wrap(s.b[0]) / RAD, s.b[2]])
        if (s.phase.length > 900) s.phase.shift()
        s.gap.push([s.t, Math.log10(Math.max(1e-12, bobGap(s.a, s.b, length)))])
        if (s.gap.length > 2000) s.gap.shift()
      })
    }
    const { main, panels } = layout(w, h, 2)
    const pivot: Pt = [main.w / 2, main.h * 0.48]
    const reach = Math.min(main.w, main.h) * 0.215
    const joints = (a: number, b: number): [Pt, Pt] => {
      const j: Pt = [pivot[0] + reach * Math.sin(a), pivot[1] + reach * Math.cos(a)]
      return [j, [j[0] + reach * Math.sin(b), j[1] + reach * Math.cos(b)]]
    }
    ctx.beginPath()
    ctx.arc(...pivot, reach * 2, 0, Math.PI * 2)
    ctx.strokeStyle = SIM.grid
    ctx.lineWidth = 1
    ctx.stroke()
    for (const [from, color] of [[2, SIM.orange], [0, SIM.cyan]] as const) {
      for (let i = 1; i < s.trail.length; i++) {
        ctx.globalAlpha = (i / s.trail.length) ** 2 * 0.8
        line(ctx, [joints(s.trail[i - 1][from], s.trail[i - 1][from + 1])[1], joints(s.trail[i][from], s.trail[i][from + 1])[1]], color, 2.5)
      }
      ctx.globalAlpha = 1
    }
    for (const [y, color] of [[s.b, SIM.orange], [s.a, SIM.cyan]] as const) {
      const [j, k] = joints(y[0], y[1])
      line(ctx, [pivot, j, k], color, 3)
      ball(ctx, ...j, 9, color)
      ball(ctx, ...k, 12, color)
    }
    const held = joints(s.a[0], s.a[1])
    held.forEach((j) => handle(ctx, ...j, SIM.text))
    disc(ctx, ...pivot, 5, SIM.text)
    hold.current = { ...hold.current, pivot, joints: held }
    text(ctx, 'First', 16, 22, { color: SIM.cyan, bold: true })
    text(ctx, `Twin, started ${twinGap(power)} different`, 16, 42, { color: SIM.orange, bold: true })

    const from = Math.max(0, s.t - 24)
    plot(ctx, panels[0], {
      title: 'Gap between twins', x: [from, from + 24], y: [Math.min(-6, power - 3), 1], xLabel: 'time (s)', yFormat: length10,
      series: [{ points: s.gap.filter(([t]) => t >= from), color: SIM.yellow }],
    })
    const top = Math.sqrt(G / length) * 3
    const map = plot(ctx, panels[1], {
      title: 'Upper rod (rad/s)', x: [-180, 180], y: [-top, top], xLabel: 'angle', xFormat: degrees, series: [],
    })
    for (const [i, color] of [[2, SIM.orange], [0, SIM.cyan]] as const) {
      s.phase.forEach((p, n) => {
        ctx.fillStyle = color
        ctx.globalAlpha = 0.15 + (0.7 * n) / s.phase.length
        if (Math.abs(p[i + 1]) < top) ctx.fillRect(map.x(p[i]) - 1, map.y(p[i + 1]) - 1, 2, 2)
      })
      ctx.globalAlpha = 1
    }
    refresh()
  }

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const d = hold.current
    if (type === 'down' && d.joints.length) d.on = near(x, y, ...d.joints[1]) ? 2 : near(x, y, ...d.joints[0]) ? 1 : 0
    if (d.on) {
      // Start from where it hangs now, so grabbing it mid-swing does not make it jump
      let [p, q] = type === 'down' ? [Math.round(wrap(sim.current.a[0]) / RAD), Math.round(wrap(sim.current.a[1]) / RAD)] : [a1, a2]
      const base = d.on === 1 ? d.pivot : d.joints[0]
      const a = Math.round(Math.atan2(x - base[0], y - base[1]) / RAD)
      if (type !== 'down') { if (d.on === 1) p = a; else q = a }
      setA1(p)
      setA2(q)
      reset(p, q)
    }
    if (type === 'up') d.on = 0
  }

  const gap = bobGap(sim.current.a, sim.current.b, length)
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label={`Two double pendulums started ${twinGap(power)} apart. After ${sim.current.t.toFixed(0)} seconds their ends are ${distance(gap)} apart.`} />}
      controls={<>
        {picker}
        <Row>{button}<SimButton onClick={() => { reset(); setPlaying(true) }}>Release again</SimButton></Row>
        <Slider label="Upper rod" unit="°" min={-180} max={180} step={1} value={a1} onChange={(v) => { setA1(v); reset(v) }} format={(v) => v.toFixed(0).replace('-', '−')} />
        <Slider label="Lower rod" unit="°" min={-180} max={180} step={1} value={a2} onChange={(v) => { setA2(v); reset(a1, v) }} format={(v) => v.toFixed(0).replace('-', '−')} />
        <Slider label="Twin differs by" min={-9} max={-1} step={1} value={power} onChange={(p) => { setPower(p); reset(a1, a2, p) }} format={twinGap} />
        <Row>
          <SimButton onClick={() => { setA1(15); setA2(20); reset(15, 20) }}>Gentle start</SimButton>
          <SimButton onClick={() => { setA1(120); setA2(135); reset(120, 135) }}>Wild start</SimButton>
        </Row>
        <div>
          <Readout label="Time" value={`${sim.current.t.toFixed(1)} s`} />
          <Readout label="Gap between ends" value={distance(gap)} />
          <Readout label="Energy" value={`${doubleEnergy(sim.current.a, length).toFixed(3)} J/kg`} />
        </div>
      </>}
      note="Drag either joint and let go. From a wild start the gap climbs in a straight line on this scale, which means exponentially: a start a thousand times closer buys only a few more seconds of agreement. A gentle start is not chaotic. Rods are rigid, massless and 0.5 m long, with equal masses and no friction."
    />
  )
}

const startDouble = (a1: number, a2: number, power: number) => {
  const y = [a1 * RAD, a2 * RAD, 0, 0]
  return { a: y, b: [y[0], y[1] + 10 ** power * RAD, 0, 0], t: 0, steps: 0, saved: 0, trail: [] as number[][], phase: [] as number[][], gap: [] as Pt[] }
}
const twinGap = (p: number) => `${(10 ** p).toFixed(-p)}°`
const length10 = (p: number) => ({ '-12': '1 pm', '-9': '1 nm', '-6': '1 µm', '-3': '1 mm', '0': '1 m' })[String(Math.round(p * 10) / 10)] ?? ''
const distance = (m: number) => (m >= 0.1 ? `${m.toFixed(2)} m` : m >= 1e-3 ? `${(m * 1e3).toFixed(1)} mm` : m >= 1e-6 ? `${(m * 1e6).toFixed(1)} µm` : `${(m * 1e9).toFixed(1)} nm`)
