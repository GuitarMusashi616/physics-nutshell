import { useMemo, useRef, useState } from 'react'
import { useReducedMotion } from '../../lib/motion'
import { Readout, SIM, SimButton, SimLayout, Slider, Stage2D, useFrameLoop } from '../../sims-kit'
import { curve, DIM, dot, line, plot, sample, text, type Box } from '../../sims-kit/chart'
import { createLattice, exactEnergy, exactMagnetisation, measure, sweep, TC } from './model'

const W = 192
const H = 96
const T_RANGE: [number, number] = [1.2, 3.6]
const SWEEPS_PER_SECOND = 420
const UP = [96, 226, 255]
const DOWN = [38, 22, 84]

export default function Ising() {
  const [playing, setPlaying] = useState(!useReducedMotion())
  const [T, setT] = useState(2.27)
  const [field, setField] = useState(0)
  const [sweeping, setSweeping] = useState(false)
  const [first] = useState(() => {
    // Settle a little, so the opening picture already has patches
    const l = createLattice(W, H, 'random')
    for (let i = 0; i < 120; i++) sweep(l, T, 0)
    return l
  })
  const lattice = useRef(first)
  /** Spins blurred over a few frames, so hot regions shimmer instead of flickering */
  const [soft] = useState(() => Float32Array.from(first.spin))
  const [shown, setShown] = useState(() => measure(first, 0))
  const average = useRef(shown)
  const points = useRef<{ T: number; m: number; e: number }[]>([])
  const clock = useRef(0)
  const box = useRef<Box | null>(null)
  const brush = useRef(0)
  const image = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    const ctx = canvas.getContext('2d')!
    return { canvas, ctx, data: ctx.createImageData(W, H) }
  }, [])
  const exact = useMemo(() => ({ m: sample(...T_RANGE, 600, exactMagnetisation), e: sample(...T_RANGE, 200, exactEnergy) }), [])

  const restart = (start: 'random' | 'up') => {
    lattice.current = createLattice(W, H, start)
    average.current = measure(lattice.current, field)
  }
  const changeT = (v: number) => {
    // Leave a mark at the old temperature, so a scan builds up a curve
    points.current = [...points.current.filter((p) => Math.abs(p.T - T) > 0.005), { T, ...average.current }]
    setT(v)
  }

  useFrameLoop((dt) => {
    const n = Math.max(1, Math.round(dt * SWEEPS_PER_SECOND))
    for (let i = 0; i < n; i++) sweep(lattice.current, T, field)
    const now = measure(lattice.current, field)
    const blend = Math.min(1, dt / 0.4)
    average.current = { m: average.current.m + (now.m - average.current.m) * blend, e: average.current.e + (now.e - average.current.e) * blend }
    clock.current += dt
    if (clock.current < 0.12) return
    clock.current = 0
    setShown(average.current)
    if (sweeping) {
      if (T >= 3.4) setSweeping(false)
      else changeT(T + 0.014)
    }
  }, playing)

  const drawLattice = (ctx: CanvasRenderingContext2D, b: Box) => {
    const { spin } = lattice.current
    const px = image.data.data
    for (let i = 0; i < spin.length; i++) {
      soft[i] += (spin[i] - soft[i]) * 0.3
      const t = (soft[i] + 1) / 2
      for (let c = 0; c < 3; c++) px[4 * i + c] = DOWN[c] + (UP[c] - DOWN[c]) * t
      px[4 * i + 3] = 255
    }
    image.ctx.putImageData(image.data, 0, 0)
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(image.canvas, b.x, b.y, b.w, b.h)
  }

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const height = Math.min((w - 24) / 2, h * 0.62)
    const b = { x: (w - height * 2) / 2, y: 12, w: height * 2, h: height }
    box.current = b
    drawLattice(ctx, b)
    const y = b.y + b.h + 14
    const half = { y, w: w / 2 - 16, h: h - y - 4 }
    const charts = [
      { x: 12, label: 'Magnetisation |M|', range: [0, 1.05] as [number, number], theory: exact.m, value: (p: { m: number; e: number }) => Math.abs(p.m) },
      { x: w / 2 + 6, label: 'Energy per spin (J)', range: [-2.05, 0] as [number, number], theory: exact.e, value: (p: { m: number; e: number }) => p.e },
    ]
    for (const c of charts) {
      const p = plot(ctx, { ...half, x: c.x }, { x: T_RANGE, y: c.range, xLabel: w > 620 ? 'temperature (J/k)' : 'T (J/k)', yLabel: c.label })
      ctx.setLineDash([4, 5])
      ctx.strokeStyle = SIM.axis
      line(ctx, p.px(TC), p.box.y, p.px(TC), p.box.y + p.box.h)
      ctx.setLineDash([])
      if (w > 620) text(ctx, 'critical point', p.px(TC) + 6, p.box.y + 10, { color: DIM, back: true })
      curve(ctx, p, c.theory, SIM.violet, { width: 2 })
      for (const q of points.current) dot(ctx, p.px(q.T), p.py(c.value(q)), 2.5, 'rgba(255,209,102,0.65)')
      dot(ctx, p.px(T), p.py(c.value(average.current)), 6, SIM.yellow)
    }
  }

  const paint = (cx: number, cy: number, value: number, radius: number) => {
    for (let y = -radius; y <= radius; y++) for (let x = -radius; x <= radius; x++) {
      if (x * x + y * y <= radius * radius) lattice.current.spin[((cy + y + H) % H) * W + ((cx + x + W) % W)] = value
    }
  }
  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const b = box.current
    if (!b || type === 'up') { brush.current = 0; return }
    const [i, j] = [Math.floor(((x - b.x) / b.w) * W), Math.floor(((y - b.y) / b.h) * H)]
    if (i < 0 || i >= W || j < 0 || j >= H) return
    if (type === 'down') brush.current = -lattice.current.spin[j * W + i]
    if (brush.current) paint(i, j, brush.current, 5)
  }

  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label="Grid of up and down spins, with magnetisation and energy plotted against temperature" />}
      controls={
        <>
          <Slider label="Temperature" value={T} min={T_RANGE[0]} max={T_RANGE[1]} step={0.01} unit="J/k" format={(v) => v.toFixed(2)} onChange={(v) => { setSweeping(false); changeT(v) }} />
          <Slider label="Outside field" value={field} min={-0.5} max={0.5} step={0.01} unit="J" format={(v) => v.toFixed(2)} onChange={setField} />
          <Readout label="Critical temperature" value={`${TC.toFixed(3)} J/k`} />
          <Readout label="Magnetisation" value={(Math.round(shown.m * 100) / 100 + 0).toFixed(2).replace('-', '−')} />
          <Readout label="Energy per spin" value={`${shown.e.toFixed(2).replace('-', '−')} J`} />
          <SimButton onClick={() => { restart('up'); points.current = []; setField(0); setT(1.4); setSweeping(true); setPlaying(true) }}>Heat through the critical point</SimButton>
          <SimButton onClick={() => paint(W / 2, H / 2, -lattice.current.spin[(H / 2) * W + W / 2], 24)}>Flip a patch</SimButton>
          <SimButton onClick={() => restart('random')}>Shuffle all spins</SimButton>
          <SimButton onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</SimButton>
        </>
      }
      note="Near the critical point you see patches of every size. Cool to 1.8 and one colour takes over; heat to 3 and it all dissolves into noise. Drag on the grid to paint spins, below and above the critical point. Purple lines are the exact answers for an endless grid with no outside field. This grid is small, so its magnetisation fades out more gently, and after a shuffle at low temperature it can stick in stripes. J is the strength of the bond between neighbours."
    />
  )
}
