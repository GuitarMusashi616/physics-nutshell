import { useMemo, useRef, useState } from 'react'
import { useReducedMotion } from '../../lib/motion'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D, useFrameLoop } from '../../sims-kit'
import { clipped, curve, DIM, dot, line, plot, sample, split, text, type Box, type Plot } from '../../sims-kit/chart'
import { createPacket, DX, expectedTransmission, extent, H2M, HBAR, look, packetK, segments, shares, step, transmission, wavenumbers, xAt, type Scene, type Setup } from './model'

const FS_PER_SECOND = 14
const E_RANGE = [0.2, 3] as const
const V_MAX = 3
const SCENES: { value: Scene; label: string; setup: Setup }[] = [
  { value: 'barrier', label: 'Barrier', setup: { scene: 'barrier', energy: 1, sigma: 2, height: 1.2, width: 0.4 } },
  { value: 'double', label: 'Two barriers', setup: { scene: 'double', energy: 1.03, sigma: 3, height: 2, width: 0.2 } },
  { value: 'step', label: 'Step', setup: { scene: 'step', energy: 1.2, sigma: 2, height: 0.9, width: 0 } },
  { value: 'well', label: 'Well', setup: { scene: 'well', energy: 0.4, sigma: 2, height: 2, width: 1 } },
  { value: 'harmonic', label: 'Spring', setup: { scene: 'harmonic', energy: 1.2, sigma: 0.8, height: 0.06, width: 0 } },
  { value: 'free', label: 'Nothing', setup: { scene: 'free', energy: 1, sigma: 1.2, height: 0, width: 0 } },
]
const HUES = Array.from({ length: 361 }, (_, i) => `hsl(${i} 85% 64%)`)

export default function WavePacket() {
  const [playing, setPlaying] = useState(!useReducedMotion())
  const [setup, setSetup] = useState(SCENES[0].setup)
  const [show, setShow] = useState<'chance' | 'parts'>('chance')
  const [found, setFound] = useState<number[]>([])
  const [first] = useState(() => createPacket(setup))
  const packet = useRef(first)
  const [now, setNow] = useState(() => ({ t: 0, ...shares(first) }))
  const clock = useRef(0)
  const debt = useRef(0)
  const [firstSpectrum] = useState(() => wavenumbers(first, 12))
  const spectrum = useRef(firstSpectrum)
  const main = useRef<Plot | null>(null)
  const held = useRef<'energy' | 'height' | null>(null)

  const { scene, energy, sigma, height, width } = setup
  const wall = useMemo(() => segments(setup), [setup])
  const hasWall = scene !== 'harmonic' && scene !== 'free'
  const theory = useMemo(() => (hasWall ? expectedTransmission(setup) : 0), [setup, hasWall])
  const { k0, spread } = packetK(setup)
  const barWidth = scene === 'harmonic' || scene === 'step' || scene === 'free' ? 0 : extent(wall)

  const restart = (next = setup) => {
    packet.current = createPacket(next)
    debt.current = 0
    spectrum.current = wavenumbers(packet.current, 12)
    setNow({ t: 0, ...shares(packet.current) })
  }
  const change = (d: Partial<Setup>) => { const next = { ...setup, ...d }; setSetup(next); setFound([]); restart(next) }

  useFrameLoop((dt) => {
    const p = packet.current
    debt.current += (dt * FS_PER_SECOND) / p.dt
    for (; debt.current >= 1; debt.current--) step(p)
    clock.current += dt
    if (clock.current < 0.1) return
    clock.current = 0
    spectrum.current = wavenumbers(p, 12)
    setNow({ t: p.t, ...shares(p) })
    if (scene !== 'harmonic' && p.t > 75) restart()
  }, playing)

  const drawWave = (ctx: CanvasRenderingContext2D, b: Box) => {
    const half = b.w > 600 ? 22 : 15
    const low = scene === 'well' ? -V_MAX - 0.2 : -0.15
    const p = plot(ctx, b, { x: [-half, half], y: [low, 3.4], xLabel: 'position (nm)', yLabel: 'Energy (eV)' })
    main.current = p
    const { re, im } = packet.current
    // The wave stands on the zero of energy, except in the spring, where it rides at its own energy
    const floor = p.py(scene === 'harmonic' ? energy : 0)
    const peak = 1 / Math.sqrt(2 * Math.PI) / sigma
    const tall = p.box.h * (scene === 'well' ? 0.18 : 0.29)
    clipped(ctx, p.box, () => {
      ctx.fillStyle = 'rgba(200,212,255,0.16)'
      const outline: [number, number][] = []
      if (scene === 'harmonic') {
        for (let x = -half; x <= half; x += half / 100) outline.push([x, (height * height * x * x) / (4 * H2M)])
      } else {
        outline.push([-half, 0], [0, 0])
        let x = 0
        for (const s of wall.parts) { outline.push([x, s.V], [x + s.width, s.V]); x += s.width }
        outline.push([x, wall.after], [half, wall.after])
      }
      const edge = new Path2D()
      for (const [x, V] of outline) edge.lineTo(p.px(x), p.py(V))
      const ground = new Path2D(edge)
      ground.lineTo(p.px(half), p.py(low))
      ground.lineTo(p.px(-half), p.py(low))
      ctx.fill(ground)

      const first = Math.floor((-half - xAt(0)) / DX)
      const last = Math.ceil((half - xAt(0)) / DX)
      const heightAt = (i: number) => ((re[i] ** 2 + im[i] ** 2) / peak) * tall
      if (show === 'chance') {
        const column = (p.px(DX) - p.px(0)) + 0.7
        ctx.globalAlpha = 0.75
        for (let i = first; i < last; i++) {
          const h = heightAt(i)
          if (h < 0.4) continue
          ctx.fillStyle = HUES[Math.round((Math.atan2(im[i], re[i]) * 180) / Math.PI + 180)]
          ctx.fillRect(p.px(xAt(i)), floor - h, column, h)
        }
        ctx.globalAlpha = 1
      }
      const trace = (value: (i: number) => number, color: string, w: number) => {
        ctx.beginPath()
        for (let i = first; i < last; i++) ctx.lineTo(p.px(xAt(i)), floor - value(i))
        ctx.strokeStyle = color
        ctx.lineWidth = w
        ctx.stroke()
      }
      if (show === 'parts') {
        const amp = (tall * 0.8) / Math.sqrt(peak)
        trace((i) => im[i] * amp, SIM.violet, 1.5)
        trace((i) => re[i] * amp, SIM.cyan, 2)
      } else trace(heightAt, '#fff', 1.5)

      ctx.strokeStyle = SIM.orange
      ctx.lineWidth = 2.5
      ctx.stroke(edge)
      ctx.setLineDash([6, 5])
      ctx.strokeStyle = SIM.yellow
      ctx.lineWidth = 1.5
      line(ctx, p.box.x, p.py(energy), p.box.x + p.box.w, p.py(energy))
      ctx.setLineDash([])
      dot(ctx, p.box.x + 14, p.py(energy), 7, SIM.yellow)
      if (hasWall) dot(ctx, p.px(barWidth ? barWidth / 2 : half * 0.8), p.py(scene === 'well' ? -height : height), 7, SIM.orange)
      for (const x of found) dot(ctx, p.px(x), p.box.y + p.box.h - 8, 3.5, x > barWidth && hasWall ? SIM.green : SIM.text)
    })
    text(ctx, 'packet’s energy', p.box.x + 28, p.py(energy) - 8, { color: SIM.yellow, back: true })
    const legend = show === 'chance' ? 'height: chance of finding it here. colour: phase' : 'blue: real part. purple: imaginary part'
    text(ctx, b.w > 600 ? legend : show === 'chance' ? 'colour: phase' : 'blue: real, purple: imaginary', p.box.x + p.box.w, p.box.y + 10, { align: 'right', color: DIM, back: true })
  }

  const drawThrough = (ctx: CanvasRenderingContext2D, b: Box) => {
    const p = plot(ctx, b, { x: [0, 3.4], y: [0, 1.05], xLabel: 'energy (eV)', yLabel: 'Chance of getting through' })
    // The packet's own spread of energies, scaled to fit
    curve(ctx, p, sample(0.01, 3.4, 160, (E) => 0.9 * Math.exp(-((Math.sqrt(E / H2M) - k0) ** 2) / (2 * spread ** 2))), 'rgba(255,209,102,0.5)', { width: 1, fill: 'rgba(255,209,102,0.16)' })
    curve(ctx, p, sample(0.004, 3.4, 850, (E) => transmission(E, wall)), SIM.green, { width: 2.5 })
    text(ctx, 'packet’s energies', p.px(energy) + 34, p.box.y + p.box.h - 10, { color: SIM.yellow, back: true })
  }

  const drawMomentum = (ctx: CanvasRenderingContext2D, b: Box) => {
    const p = plot(ctx, b, { x: [-12, 12], y: [0, (1.1 * 2 * sigma) / Math.sqrt(2 * Math.PI)], xLabel: 'wavenumber k = p/ħ (nm⁻¹)', yLabel: 'Which way, how fast', yTicks: [] })
    curve(ctx, p, spectrum.current, SIM.cyan, { fill: 'rgba(77,227,255,0.18)' })
    text(ctx, '← moving left', p.box.x + 8, p.box.y + 12, { color: DIM })
    text(ctx, 'moving right →', p.box.x + p.box.w - 4, p.box.y + 12, { color: DIM, align: 'right' })
  }

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const wide = w > 620
    const top = h * (wide ? 0.62 : 0.6)
    drawWave(ctx, { x: 10, y: 8, w: w - 18, h: top - 8 })
    const lower = { y: top + 8, h: h - top - 10 }
    if (!wide) return (hasWall ? drawThrough : drawMomentum)(ctx, { x: 10, w: w - 18, ...lower })
    if (!hasWall) return drawMomentum(ctx, { x: 10, w: w - 18, ...lower })
    const [a, b] = split(w, 100, 0.5, 12)
    drawThrough(ctx, { ...a, ...lower })
    drawMomentum(ctx, { ...b, ...lower })
  }

  const limit = (v: number, a: number, b: number) => Math.round(Math.min(b, Math.max(a, v)) * 100) / 100
  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const p = main.current
    if (!p || type === 'up') { held.current = null; return }
    const E = p.iy(y)
    if (type === 'down' && y < p.box.y + p.box.h) {
      const top = scene === 'well' ? -height : height
      const onWall = hasWall && Math.abs(E - top) < 0.3 && (scene === 'step' ? p.ix(x) > 0 : Math.abs(p.ix(x) - barWidth / 2) < Math.max(1.5, barWidth))
      held.current = onWall ? 'height' : Math.abs(E - energy) < 0.25 ? 'energy' : null
    }
    if (held.current === 'height') change({ height: limit(scene === 'well' ? -E : E, 0, V_MAX) })
    if (held.current === 'energy') change({ energy: limit(E, ...E_RANGE) })
  }

  const percent = (v: number) => `${(100 * v).toFixed(1)}%`
  const past = found.filter((x) => x > barWidth).length
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label="A quantum wave packet moving towards an obstacle, coloured by phase" />}
      controls={
        <>
          <Choice label="In its way" value={scene} options={SCENES} onChange={(v) => change(SCENES.find((s) => s.value === v)!.setup)} />
          <Slider label="Energy" value={energy} min={E_RANGE[0]} max={E_RANGE[1]} step={0.01} unit="eV" onChange={(v) => change({ energy: v })} />
          {hasWall && <Slider label={scene === 'well' ? 'Well depth' : scene === 'step' ? 'Step height' : 'Barrier height'} value={height} min={0} max={V_MAX} step={0.01} unit="eV" onChange={(v) => change({ height: v })} />}
          {barWidth > 0 && <Slider label={scene === 'well' ? 'Well width' : 'Barrier width'} value={width} min={0.1} max={2} step={0.01} unit="nm" onChange={(v) => change({ width: v })} />}
          {scene === 'harmonic' && <Slider label="Energy level spacing" value={height} min={0.03} max={0.12} step={0.001} unit="eV" onChange={(v) => change({ height: v })} />}
          <Slider label="Packet width" value={sigma} min={0.5} max={4} step={0.05} unit="nm" onChange={(v) => change({ sigma: v })} />
          <Choice label="Draw" value={show} options={[{ value: 'chance', label: 'Probability' }, { value: 'parts', label: 'Wave itself' }]} onChange={setShow} />
          <Readout label="Time" value={`${now.t.toFixed(1)} fs`} />
          {hasWall && <Readout label="Past the obstacle" value={percent(now.past)} />}
          {hasWall && <Readout label="Theory, in the end" value={percent(theory)} />}
          {scene === 'harmonic' && <Readout label="One full swing" value={`${((2 * Math.PI * HBAR) / height).toFixed(1)} fs`} />}
          <Readout label="Total probability" value={(now.before + now.inside + now.past).toFixed(6)} />
          {hasWall && found.length > 0 && <Readout label="Found past it" value={`${past} of ${found.length}`} />}
          <SimButton onClick={() => { const x = look(packet.current); if (x !== null) setFound([...found, x]) }}>Look for the particle</SimButton>
          <SimButton onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</SimButton>
          <SimButton onClick={() => { restart(); setFound([]) }}>Restart</SimButton>
        </>
      }
      note="The barrier is taller than the packet’s energy, yet part of the wave leaks through. Drag the yellow energy or the orange height. Make the barrier wider and the leak drops very fast. With two barriers, look for the narrow peak where the gap traps a wave that fits. Each look finds the whole electron in one place; dots collect as if you repeated the experiment, and the wave carries on for the next try. One electron, one dimension. Waves that reach the far edges are absorbed."
    />
  )
}
