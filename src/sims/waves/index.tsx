import { useMemo, useRef, useState, type ReactNode } from 'react'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D } from '../../sims-kit'
import { ball, clamp, DIM, disc, handle, line, near, plot, Row, text, usePlaying, useRefresh, type Box, type Ctx, type Pt } from '../../sims-kit/stage'
import { harmonic, intensity, pathDifference, ripple, rippleHeight, stringPeak, stringWaves, waveSpeed, type End } from './model'

export default function Waves() {
  const [mode, setMode] = useState<'tank' | 'string'>('tank')
  const picker = <Choice label="Where" value={mode} onChange={setMode} options={[{ value: 'tank', label: 'Ripple tank' }, { value: 'string', label: 'String' }]} />
  return mode === 'tank' ? <Tank picker={picker} /> : <StringWaves picker={picker} />
}

/** cm per second */
const SPEED = 12
const CELL = 4

function Tank({ picker }: { picker: ReactNode }) {
  const [wavelength, setWavelength] = useState(2.4)
  const [gap, setGap] = useState(8)
  const [phase, setPhase] = useState(0)
  /** Fractions of the tank, from the left and from the middle upwards */
  const [probe, setProbe] = useState({ x: 0.72, y: 0.125 })
  const [show, setShow] = useState<'water' | 'average'>('water')
  const { playing, setPlaying, button } = usePlaying()
  const time = useRef(playing ? 0.5 : 6)
  const image = useRef<{ key: string; canvas: HTMLCanvasElement; pixels: ImageData; waves: Float32Array } | null>(null)
  const view = useRef({ held: '' as '' | 'gap' | 'probe', cm: 1, tank: { x: 0, y: 0, w: 1, h: 1 } as Box, sources: [] as Pt[], probe: [0, 0] as Pt })
  const phi = (phase * Math.PI) / 180

  /** Everything about each cell that does not change with time: both distances and both phases. */
  const prepare = (cols: number, rows: number, cm: number, sources: Pt[]) => {
    const key = [cols, rows, cm, wavelength, gap, phase].join()
    if (image.current?.key === key) return image.current
    const canvas = image.current?.canvas ?? document.createElement('canvas')
    canvas.width = cols
    canvas.height = rows
    const waves = new Float32Array(cols * rows * 6)
    const k = (2 * Math.PI) / wavelength
    let n = 0
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) for (let s = 0; s < 2; s++) {
      const r = Math.hypot((i + 0.5) * CELL - sources[s][0], (j + 0.5) * CELL - sources[s][1]) / cm
      const angle = k * r - (s ? phi : 0)
      waves[n++] = r
      waves[n++] = rippleHeight(r) * Math.cos(angle)
      waves[n++] = rippleHeight(r) * Math.sin(angle)
    }
    return (image.current = { key, canvas, waves, pixels: canvas.getContext('2d')!.createImageData(cols, rows) })
  }

  const draw = (ctx: Ctx, w: number, h: number, dt: number) => {
    if (playing) time.current += dt
    const t = time.current
    const narrow = w <= 700
    const graph: Box = narrow ? { x: 8, y: h - 148, w: w - 16, h: 140 } : { x: 16, y: h - 206, w: 400, h: 190 }
    const tank: Box = { x: 0, y: 0, w, h: narrow ? h - 156 : h }
    const cm = Math.max(tank.w / 40, tank.h / 26)
    const mid = tank.h / 2
    const sx = tank.w * 0.1 + 14
    const sources: Pt[] = [[sx, mid - (gap / 2) * cm], [sx, mid + (gap / 2) * cm]]
    const at: Pt = [probe.x * tank.w, mid - probe.y * tank.h]
    view.current = { ...view.current, cm, tank, sources, probe: at }

    const { canvas, pixels, waves } = prepare(Math.ceil(tank.w / CELL), Math.ceil(tank.h / CELL), cm, sources)
    const wt = (2 * Math.PI * SPEED * t) / wavelength
    const [c, s] = [Math.cos(wt), Math.sin(wt)]
    // The average is of the settled pattern, so it ignores where the first ripple has got to
    const front = show === 'water' ? SPEED * t : Infinity
    const arrived = (r: number) => (front === Infinity ? 1 : clamp((front - r) * 2, 0, 1))
    const out = pixels.data
    for (let n = 0, o = 0; n < waves.length; n += 6, o += 4) {
      const one = arrived(waves[n])
      const two = arrived(waves[n + 3])
      const re = one * waves[n + 1] + two * waves[n + 4]
      const im = one * waves[n + 2] + two * waves[n + 5]
      if (show === 'water') {
        const v = (re * c + im * s) * 1.15
        const up = v > 0 ? v : 0
        const down = v < 0 ? -v : 0
        out[o] = 12 + 130 * up * up - 6 * down
        out[o + 1] = 40 + 200 * up - 34 * down
        out[o + 2] = 84 + 175 * up - 52 * down
      } else {
        const v = Math.min(1, (re * re + im * im) * 1.1)
        out[o] = 7 + 248 * v
        out[o + 1] = 9 + 200 * v
        out[o + 2] = 24 + 78 * v
      }
      out[o + 3] = 255
    }
    canvas.getContext('2d')!.putImageData(pixels, 0, 0)
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(canvas, 0, 0, canvas.width * CELL, canvas.height * CELL)

    // Brightness along the far wall
    const wall: Pt[] = []
    for (let y = 0; y <= tank.h; y += 3) {
      const [r1, r2] = sources.map(([x0, y0]) => Math.hypot(tank.w - x0, y - y0) / cm)
      wall.push([tank.w - 4 - intensity(r1, r2, wavelength, phi) * (narrow ? 130 : 230), y])
    }
    ctx.beginPath()
    ctx.moveTo(tank.w, 0)
    wall.forEach((p) => ctx.lineTo(...p))
    ctx.lineTo(tank.w, tank.h)
    ctx.fillStyle = 'rgba(7,9,24,0.6)'
    ctx.fill()
    line(ctx, wall, SIM.yellow, 2)
    text(ctx, 'average strength at this wall', tank.w - 10, 18, { size: 12, align: 'right', color: SIM.yellow })

    const [r1, r2] = sources.map(([x, y]) => Math.hypot(at[0] - x, at[1] - y) / cm)
    line(ctx, [sources[0], at], SIM.orange, 2, [6, 5])
    line(ctx, [sources[1], at], SIM.violet, 2, [6, 5])
    sources.forEach(([x, y], i) => { ball(ctx, x, y, 8, i ? SIM.violet : SIM.orange); handle(ctx, x, y, SIM.text) })
    disc(ctx, ...at, 5, SIM.text)
    handle(ctx, ...at, SIM.text)
    const d = pathDifference(r1, r2, wavelength, phi)
    const side = at[0] > tank.w - 150 ? -1 : 1
    text(ctx, `${Math.abs(d).toFixed(2)} waves apart`, at[0] + side * 18, at[1] - 14, { bold: true, align: side > 0 ? 'left' : 'right' })
    line(ctx, [[16, 20], [16 + 5 * cm, 20]], SIM.text, 2)
    text(ctx, '5 cm', 16, 34, { size: 12 })

    const span = 1.6
    const series = (f: (when: number) => number) => Array.from({ length: 161 }, (_, i): Pt => [-span + (span * i) / 160, f(Math.max(0, t - span + (span * i) / 160))])
    const first = (when: number) => ripple(r1, when, wavelength, SPEED)
    const second = (when: number) => ripple(r2, when, wavelength, SPEED, phi)
    const top = Math.max(0.5, rippleHeight(r1) + rippleHeight(r2)) * 1.1
    plot(ctx, graph, {
      title: 'At the probe', x: [-span, 0], y: [-top, top], xLabel: 'time (s)',
      series: [
        { points: series(first), color: SIM.orange, label: 'one', width: 1.5 },
        { points: series(second), color: SIM.violet, label: 'two', width: 1.5 },
        { points: series((when) => first(when) + second(when)), color: SIM.text, label: 'sum', width: 2.5 },
      ],
    })
    live.current = { r1, r2, d }
    refresh()
  }
  const live = useRef({ r1: 0, r2: 0, d: 0 })
  const refresh = useRefresh()

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const v = view.current
    if (type === 'down') v.held = v.sources.some((p) => near(x, y, ...p)) ? 'gap' : y < v.tank.h ? 'probe' : ''
    if (v.held === 'gap') setGap(clamp((2 * Math.abs(y - v.tank.h / 2)) / v.cm, 1, 20))
    if (v.held === 'probe') setProbe({ x: clamp(x / v.tank.w, 0.15, 0.98), y: clamp(0.5 - y / v.tank.h, -0.48, 0.48) })
    if (type === 'up') v.held = ''
  }

  const { r1, r2, d } = live.current
  const off = Math.abs(d - Math.round(d))
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label={`Two ripple sources ${gap.toFixed(1)} centimetres apart. At the probe the waves are ${Math.abs(d).toFixed(2)} wavelengths out of step.`} />}
      controls={<>
        {picker}
        <Row>{button}<SimButton onClick={() => { time.current = 0; setPlaying(true) }}>Start from still water</SimButton></Row>
        <Slider label="Wavelength" unit="cm" min={1} max={6} step={0.1} value={wavelength} onChange={setWavelength} format={(v) => v.toFixed(1)} />
        <Slider label="Source spacing" unit="cm" min={1} max={20} step={0.1} value={gap} onChange={setGap} format={(v) => v.toFixed(1)} />
        <Slider label="Second source starts late by" unit="°" min={0} max={360} step={5} value={phase} onChange={setPhase} format={(v) => v.toFixed(0)} />
        <Choice label="Show" value={show} onChange={setShow} options={[{ value: 'water', label: 'Water' }, { value: 'average', label: 'Average strength' }]} />
        <Slider label="Probe across" unit="%" min={0.15} max={0.98} step={0.01} value={probe.x} onChange={(x) => setProbe({ ...probe, x })} format={(v) => (v * 100).toFixed(0)} />
        <Slider label="Probe above middle" unit="%" min={-0.48} max={0.48} step={0.01} value={probe.y} onChange={(y) => setProbe({ ...probe, y })} format={(v) => (v * 100).toFixed(0).replace('-', '−')} />
        <div>
          <Readout label="Distance to one" value={`${r1.toFixed(1)} cm`} />
          <Readout label="Distance to two" value={`${r2.toFixed(1)} cm`} />
          <Readout label="Here the waves" value={off < 0.1 ? 'add up' : off > 0.4 ? 'cancel' : 'partly add'} />
          <Readout label="Frequency" value={`${(SPEED / wavelength).toFixed(1)} Hz`} />
        </div>
      </>}
      note="Drag the probe onto a calm lane: the two paths differ by a half, or one and a half, wavelengths. Drag the sources apart and the lanes crowd together. All ripples travel at 12 cm/s here. Real water waves change speed with wavelength, and a real tank also has echoes off its walls."
    />
  )
}

const LENGTH = 1
const DRIVE_MM = 1
/** Seconds of string time per second of watching */
const SLOW = 1 / 100

function StringWaves({ picker }: { picker: ReactNode }) {
  const [tension, setTension] = useState(40)
  const [density, setDensity] = useState(2)
  const [end, setEnd] = useState<End>('fixed')
  const [parts, setParts] = useState<'sum' | 'both'>('both')
  const speed = waveSpeed(tension, density / 1000)
  const [f, setF] = useState(() => Math.round(harmonic(3, speed, LENGTH, 'fixed')))
  const { playing, button } = usePlaying()
  const time = useRef(0.0007)
  const graph = useRef({ box: { x: 0, y: 0, w: 1, h: 1 } as Box, held: false })
  const top = 500
  const curve = useMemo(() => {
    // Extra points at the peaks, which are narrower than an even spacing
    const xs = Array.from({ length: 401 }, (_, i) => 5 + (i / 400) * (top - 5))
    for (let n = 1; harmonic(n, speed, LENGTH, end) < top; n++) for (let i = -8; i <= 8; i++) xs.push(harmonic(n, speed, LENGTH, end) + (i * speed) / 400)
    return xs.filter((x) => x >= 5 && x <= top).sort((a, b) => a - b).map((x): Pt => [x, stringPeak(x, speed, LENGTH, end) * DRIVE_MM])
  }, [speed, end])
  const order = (f * 2 * LENGTH) / speed + (end === 'free' ? 0.5 : 0)
  const tune = (n: number) => setF(clamp(harmonic(n, speed, LENGTH, end), 5, top))

  const draw = (ctx: Ctx, w: number, h: number, dt: number) => {
    if (playing) time.current += dt * SLOW
    const narrow = w <= 700
    const gh = narrow ? 150 : 230
    const box: Box = { x: narrow ? 8 : 16, y: h - gh - (narrow ? 8 : 16), w: w - (narrow ? 16 : 32), h: gh }
    const mid = (box.y + 30) / 2
    const x0 = narrow ? 24 : 80
    const x1 = w - x0
    const mm = Math.min((box.y - 90) / 2, 230) / 15.5
    const angle = 2 * Math.PI * f * time.current
    const [c, s] = [Math.cos(angle), Math.sin(angle)]
    const points = Array.from({ length: 401 }, (_, i) => ({ u: i / 400, ...stringWaves(i / 400, f, speed, LENGTH, end) }))
    const trace = (z: (p: (typeof points)[number]) => readonly [number, number]) => points.map((p): Pt => { const [re, im] = z(p); return [x0 + p.u * (x1 - x0), mid - (re * c - im * s) * DRIVE_MM * mm] })
    const sum = (p: (typeof points)[number]) => [p.right[0] + p.left[0], p.right[1] + p.left[1]] as const
    const size = points.map((p) => Math.hypot(...sum(p)))

    ctx.beginPath()
    points.forEach((p, i) => ctx.lineTo(x0 + p.u * (x1 - x0), mid - size[i] * mm))
    points.toReversed().forEach((p, i) => ctx.lineTo(x0 + p.u * (x1 - x0), mid + size[size.length - 1 - i] * mm))
    ctx.fillStyle = 'rgba(77,227,255,0.1)'
    ctx.fill()
    line(ctx, [[x0, mid], [x1, mid]], SIM.grid, 1, [4, 6])
    if (parts === 'both') {
      line(ctx, trace((p) => p.right), `${SIM.orange}cc`, 1.5)
      line(ctx, trace((p) => p.left), `${SIM.violet}cc`, 1.5)
    }
    const wave = trace(sum)
    ctx.shadowColor = SIM.cyan
    ctx.shadowBlur = 14
    line(ctx, wave, SIM.cyan, 3.5)
    ctx.shadowBlur = 0
    const peak = Math.max(...size)
    // Points that barely move, once there is a pattern to speak of
    if (peak > 5) size.forEach((v, i) => { if (i > 4 && i < 396 && v < size[i - 1] && v <= size[i + 1] && v < peak * 0.2) { disc(ctx, x0 + points[i].u * (x1 - x0), mid, 5, SIM.yellow); if (!narrow) text(ctx, 'node', x0 + points[i].u * (x1 - x0), mid + 18, { size: 12, align: 'center', color: SIM.yellow }) } })
    ctx.fillStyle = SIM.orange
    ctx.fillRect(x0 - 12, wave[0][1] - 14, 10, 28)
    ctx.fillStyle = DIM
    if (end === 'fixed') ctx.fillRect(x1 + 2, mid - 28, 8, 56)
    else { line(ctx, [[x1, mid - 16 * mm], [x1, mid + 16 * mm]], DIM, 2); disc(ctx, ...wave[400], 6, SIM.text) }
    text(ctx, 'String', 16, 22, { color: SIM.cyan, bold: true })
    if (parts === 'both') { text(ctx, 'going right →', 70, 22, { size: 12, color: SIM.orange }); text(ctx, '← coming back', 160, 22, { size: 12, color: SIM.violet }) }
    text(ctx, `Shown 100× slower, height ${narrow ? 'exaggerated' : 'much exaggerated'}`, 16, 42, { size: 12, color: DIM })

    const map = plot(ctx, box, { title: 'Swing at each frequency (mm)', x: [0, top], y: [0, 19], xLabel: 'drive frequency (Hz)', series: [{ points: curve, color: SIM.cyan }] })
    for (let n = 1; harmonic(n, speed, LENGTH, end) < top; n++) {
      const x = map.x(harmonic(n, speed, LENGTH, end))
      if (x < map.inner.x + map.inner.w - 8) text(ctx, `${end === 'fixed' ? n : 2 * n - 1}`, x, map.y(17.3), { size: 12, align: 'center', color: SIM.yellow })
    }
    line(ctx, [[map.x(f), map.inner.y], [map.x(f), map.inner.y + map.inner.h]], `${SIM.orange}88`, 1.5)
    handle(ctx, map.x(f), map.y(peak), SIM.orange)
    graph.current.box = map.inner
  }

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const g = graph.current
    if (type === 'down') g.held = y > g.box.y - 20 && x > g.box.x - 10
    if (g.held) setF(clamp(((x - g.box.x) / g.box.w) * top, 5, top))
    if (type === 'up') g.held = false
  }

  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label={`A one metre string shaken at ${f.toFixed(0)} hertz. It swings up to ${(stringPeak(f, speed, LENGTH, end) * DRIVE_MM).toFixed(1)} millimetres for a drive of one millimetre.`} />}
      controls={<>
        {picker}
        <Row>
          {button}
          <SimButton onClick={() => tune(Math.max(1, Math.ceil(order - 0.01) - 1))}>Harmonic below</SimButton>
          <SimButton onClick={() => tune(Math.floor(order + 0.01) + 1)}>Harmonic above</SimButton>
        </Row>
        <Slider label="Drive frequency" unit="Hz" min={5} max={top} step={0.5} value={f} onChange={setF} format={(v) => v.toFixed(1)} />
        <Slider label="Tension" unit="N" min={10} max={100} step={1} value={tension} onChange={setTension} format={(v) => v.toFixed(0)} />
        <Slider label="String weight" unit="g/m" min={0.5} max={8} step={0.1} value={density} onChange={setDensity} format={(v) => v.toFixed(1)} />
        <Choice label="Far end" value={end} onChange={setEnd} options={[{ value: 'fixed', label: 'Tied down' }, { value: 'free', label: 'Free to slide' }]} />
        <Choice label="Show" value={parts} onChange={setParts} options={[{ value: 'both', label: 'Both travelling waves' }, { value: 'sum', label: 'Just the string' }]} />
        <div>
          <Readout label="Wave speed" value={`${speed.toFixed(0)} m/s`} />
          <Readout label="Wavelength" value={`${(speed / f).toFixed(2)} m`} />
          <Readout label="Lowest harmonic" value={`${harmonic(1, speed, LENGTH, end).toFixed(1)} Hz`} />
          <Readout label="Half waves on string" value={((2 * LENGTH * f) / speed).toFixed(2)} />
        </div>
      </>}
      note="Drag along the lower graph to tune the drive. Between harmonics the echoes fight and the string barely moves. On a harmonic they line up and it swings wide, with still points called nodes. Two waves passing through each other make the standing one. This shows the steady motion after the start-up dies away, with a little loss added."
    />
  )
}
