import { useRef, useState } from 'react'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D } from '../../sims-kit'
import { arrow, ball, clamp, DIM, line, near, Row, text, type Ctx, type Pt } from '../../sims-kit/stage'
import { assemblyEnergy, contour, field, fieldLines, potential, type Charge, type Vec } from './model'

const HALF_W = 14
const HALF_H = 9
const PRESETS: Record<string, Charge[]> = {
  Pair: [{ x: -4, y: 0, q: 2 }, { x: 4, y: 0, q: -2 }],
  Alike: [{ x: -4, y: 0, q: 2 }, { x: 4, y: 0, q: 2 }],
  Uneven: [{ x: -3, y: 0, q: 3 }, { x: 3, y: 0, q: -1 }],
  Square: [{ x: -3, y: 3, q: 2 }, { x: 3, y: 3, q: -2 }, { x: 3, y: -3, q: 2 }, { x: -3, y: -3, q: -2 }],
  Plates: [-5, -2.5, 0, 2.5, 5].flatMap((x) => [{ x, y: 2.5, q: 1 }, { x, y: -2.5, q: -1 }]),
}
/** Volts. Each step doubles, because potential climbs steeply near a point charge. */
const LEVELS = [50, 100, 200, 400, 800, 1600].flatMap((v) => [v, -v])
const GRID = 6
const nc = (q: number) => `${q > 0 ? '+' : q < 0 ? '−' : ''}${Math.abs(q)}`

export default function Charges() {
  const [charges, setCharges] = useState(PRESETS.Pair)
  /** Index of the charge the sliders move, or 'probe' */
  const [picked, setPicked] = useState('0')
  const [probe, setProbe] = useState<Vec>([1, 4])
  const [layers, setLayers] = useState<'both' | 'lines' | 'volts'>('both')
  const cache = useRef<{ key: string; lines: Vec[][]; levels: number[][][]; values: Float32Array; cols: number; rows: number; tint: HTMLCanvasElement } | null>(null)
  const view = useRef({ cm: 1, cx: 0, cy: 0, held: '', halfW: HALF_W, halfH: HALF_H })
  const zero = useRef<{ key: string; cuts: number[][] }>({ key: '', cuts: [] })

  const prepare = (w: number, h: number, cm: number) => {
    const key = JSON.stringify([w, h, charges])
    if (cache.current?.key === key) return cache.current
    const cols = Math.ceil(w / GRID) + 1
    const rows = Math.ceil(h / GRID) + 1
    const values = new Float32Array(cols * rows)
    const tint = cache.current?.tint ?? document.createElement('canvas')
    tint.width = cols
    tint.height = rows
    const image = new ImageData(cols, rows)
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const v = potential(charges, (i * GRID - w / 2) / cm, (h / 2 - j * GRID) / cm)
      const n = j * cols + i
      values[n] = v
      const s = Math.tanh(v / 700)
      image.data.set(s > 0 ? [255, 70, 90, s * 165] : [60, 130, 255, -s * 165], n * 4)
    }
    tint.getContext('2d')!.putImageData(image, 0, 0)
    return (cache.current = { key, cols, rows, values, tint, levels: LEVELS.map((v) => contour(values, cols, rows, v)), lines: fieldLines(charges, 6, 70) })
  }

  const draw = (ctx: Ctx, w: number, h: number) => {
    const cm = Math.max(Math.min(w / 28, h / 18), w < 700 ? 19 : 0)
    Object.assign(view.current, { cm, cx: w / 2, cy: h / 2, halfW: Math.min(HALF_W, w / 2 / cm - 0.6), halfH: Math.min(HALF_H, h / 2 / cm - 0.6) })
    const to = ([x, y]: Vec): Pt => [w / 2 + x * cm, h / 2 - y * cm]
    const c = prepare(w, h, cm)
    ctx.imageSmoothingQuality = 'high'
    if (layers !== 'lines') ctx.drawImage(c.tint, -GRID / 2, -GRID / 2, c.cols * GRID, c.rows * GRID)

    const segments = (cuts: number[][], color: string, width: number) => {
      ctx.beginPath()
      for (const [x1, y1, x2, y2] of cuts) { ctx.moveTo(x1 * GRID, y1 * GRID); ctx.lineTo(x2 * GRID, y2 * GRID) }
      ctx.strokeStyle = color
      ctx.lineWidth = width
      ctx.stroke()
    }
    if (layers !== 'lines') c.levels.forEach((cuts, i) => segments(cuts, LEVELS[i] > 0 ? 'rgba(255,150,160,0.42)' : 'rgba(140,190,255,0.42)', 1.2))
    if (layers !== 'volts') for (const points of c.lines) {
      const path = points.map(to)
      line(ctx, path, 'rgba(223,230,255,0.72)', 1.5)
      arrowheads(ctx, path)
    }

    // The probe: field arrow, and the one equipotential it sits on
    const v = potential(charges, ...probe)
    const [ex, ey] = field(charges, ...probe)
    const strength = Math.hypot(ex, ey)
    const [px, py] = to(probe)
    const key = c.key + v
    if (zero.current.key !== key) zero.current = { key, cuts: contour(c.values, c.cols, c.rows, v) }
    segments(zero.current.cuts, SIM.yellow, 2)
    const len = strength > 0 ? clamp(30 + 24 * Math.log10(strength + 1), 0, 100) / strength : 0
    arrow(ctx, px, py, px + ex * len, py - ey * len, SIM.green, 4)
    ball(ctx, px, py, 6, SIM.yellow)
    const left = px > w - 130
    text(ctx, volts(v), px + (left ? -14 : 14), py + (ey > 0 ? 20 : -20), { bold: true, color: SIM.yellow, align: left ? 'right' : 'left' })

    charges.forEach((q, i) => {
      const [x, y] = to([q.x, q.y])
      const r = 11 + Math.abs(q.q) * 2.4
      const color = q.q > 0 ? SIM.red : q.q < 0 ? SIM.blue : '#8a93b5'
      ball(ctx, x, y, r, color)
      text(ctx, q.q > 0 ? '+' : q.q < 0 ? '−' : '0', x, y, { bold: true, size: 19, align: 'center', color: '#ffffff' })
      if (String(i) !== picked) return
      ctx.beginPath()
      ctx.arc(x, y, r + 6, 0, Math.PI * 2)
      ctx.strokeStyle = SIM.text
      ctx.lineWidth = 2
      ctx.stroke()
      text(ctx, `${nc(q.q)} nC`, x, y + r + 19, { align: 'center' })
    })
    line(ctx, [[w - 20 - 2 * cm, h - 18], [w - 20, h - 18]], SIM.axis, 2)
    text(ctx, '2 cm', w - 20, h - 32, { size: 12, align: 'right', color: DIM })
  }

  const move = (id: string, x: number, y: number) => {
    const { halfW, halfH } = view.current
    const at: Vec = [clamp(x, -halfW, halfW), clamp(y, -halfH, halfH)]
    if (id === 'probe') return setProbe(at)
    // Two charges in the same place would have endless energy
    if (charges.some((c, i) => String(i) !== id && Math.hypot(c.x - at[0], c.y - at[1]) < 0.9)) return
    setCharges(charges.map((c, i) => (String(i) === id ? { ...c, x: at[0], y: at[1] } : c)))
  }

  const onPointer = (px: number, py: number, type: 'down' | 'move' | 'up') => {
    const v = view.current
    const [x, y] = [(px - v.cx) / v.cm, (v.cy - py) / v.cm]
    if (type === 'down') {
      const hit = charges.findIndex((c) => near(px, py, v.cx + c.x * v.cm, v.cy - c.y * v.cm))
      v.held = hit >= 0 ? String(hit) : 'probe'
      setPicked(v.held)
    }
    if (v.held || type === 'move') move(v.held || 'probe', x, y)
    if (type === 'up') v.held = ''
  }

  const add = (q: number) => {
    // First free spot on a widening spiral
    for (let i = 0; i < 200; i++) {
      const [x, y] = [0.4 * Math.sqrt(i) * Math.cos(i * 2.4), 0.4 * Math.sqrt(i) * Math.sin(i * 2.4)]
      if (charges.some((c) => Math.hypot(c.x - x, c.y - y) < 1.6)) continue
      setPicked(String(charges.length))
      return setCharges([...charges, { x, y, q }])
    }
  }
  const load = (name: string) => { setCharges(PRESETS[name]); setPicked('0') }

  const chosen = charges[+picked]
  const [sx, sy] = chosen ? [chosen.x, chosen.y] : probe
  const [ex, ey] = field(charges, ...probe)
  const energy = assemblyEnergy(charges)
  const num = (v: number) => v.toFixed(1).replace('-', '−')
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label={`${charges.length} charges with field lines and equipotentials. At the probe the potential is ${volts(potential(charges, ...probe))}.`} />}
      controls={<>
        <Row>
          <SimButton onClick={() => add(2)}>Add +</SimButton>
          <SimButton onClick={() => add(-2)}>Add −</SimButton>
          {chosen && <SimButton onClick={() => { setCharges(charges.filter((_, i) => String(i) !== picked)); setPicked('probe') }}>Remove</SimButton>}
        </Row>
        <Row>{Object.keys(PRESETS).map((name) => <SimButton key={name} onClick={() => load(name)}>{name}</SimButton>)}</Row>
        <Choice label="Sliders move" value={picked} onChange={setPicked} options={[...charges.map((c, i) => ({ value: String(i), label: `${i + 1}${c.q < 0 ? '−' : '+'}` })), { value: 'probe', label: 'Probe' }]} />
        {chosen && <Slider label="Charge" unit="nC" min={-4} max={4} step={0.5} value={chosen.q} onChange={(q) => setCharges(charges.map((c) => (c === chosen ? { ...c, q } : c)))} format={nc} />}
        <Slider label="Left to right" unit="cm" min={-HALF_W} max={HALF_W} step={0.1} value={sx} onChange={(x) => move(chosen ? picked : 'probe', x, sy)} format={num} />
        <Slider label="Down to up" unit="cm" min={-HALF_H} max={HALF_H} step={0.1} value={sy} onChange={(y) => move(chosen ? picked : 'probe', sx, y)} format={num} />
        <Choice label="Show" value={layers} onChange={setLayers} options={[{ value: 'both', label: 'Both' }, { value: 'lines', label: 'Field lines' }, { value: 'volts', label: 'Potential' }]} />
        <div>
          <Readout label="Potential at probe" value={volts(potential(charges, ...probe))} />
          <Readout label="Field at probe" value={`${Math.hypot(ex, ey).toPrecision(3)} kV/m`} />
          <Readout label="Total charge" value={`${nc(charges.reduce((s, c) => s + c.q, 0))} nC`} />
          <Readout label="Energy to assemble" value={`${energy.toFixed(2).replace('-', '−')} µJ`} />
        </div>
      </>}
      note="Drag charges, and move the pointer to probe. The green arrow is the push on a small positive charge. The yellow curve joins every point at the same potential, and field lines always cross it at a right angle. The field is that of point charges in 3D space, seen in the flat sheet they lie in, so line crowding is only a rough guide to strength."
    />
  )
}

const volts = (v: number) => `${Math.abs(v) >= 1000 ? (v / 1000).toFixed(2) + ' kV' : v.toFixed(0) + ' V'}`.replace('-', '−')

function arrowheads(ctx: Ctx, path: Pt[]) {
  let run = 60
  ctx.fillStyle = SIM.text
  for (let i = 1; i < path.length; i++) {
    const [a, b] = [path[i - 1], path[i]]
    run += Math.hypot(b[0] - a[0], b[1] - a[1])
    if (run < 130) continue
    run = 0
    ctx.save()
    ctx.translate(...b)
    ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]))
    ctx.beginPath()
    ctx.moveTo(6, 0)
    ctx.lineTo(-4, 4)
    ctx.lineTo(-4, -4)
    ctx.fill()
    ctx.restore()
  }
}
