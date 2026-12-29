import { useMemo, useRef, useState } from 'react'
import { useReducedMotion } from '../../lib/motion'
import { Readout, SIM, SimButton, SimLayout, Slider, Stage2D, useFrameLoop } from '../../sims-kit'
import { clipped, curve, DIM, dot, line, plot, split, text, type Box, type Plot } from '../../sims-kit/chart'
import { bands, fill, ringPhases, spacing, WELL, type Band } from './model'

const GAP_RANGE = [0.02, 0.8] as const
const DEFAULT_GAP = 0.13
const COUNT = 4
const COLORS = [SIM.blue, SIM.green, SIM.violet, SIM.orange]
const CHART_GAPS = Array.from({ length: 70 }, (_, i) => GAP_RANGE[0] + (GAP_RANGE[1] - GAP_RANGE[0]) * (i / 69) ** 1.5)

export default function Bands() {
  const reduced = useReducedMotion()
  const [gap, setGap] = useState(reduced ? DEFAULT_GAP : 0.7)
  const [moving, setMoving] = useState(!reduced)
  const [depth, setDepth] = useState(12)
  const [electrons, setElectrons] = useState(1)
  const [atoms, setAtoms] = useState(12)
  const chart = useRef<Plot | null>(null)
  const dragging = useRef(false)

  const chain = { depth, gap }
  const b = useMemo(() => bands({ depth, gap }, COUNT), [depth, gap])
  const fan = useMemo(() => CHART_GAPS.map((g) => ({ a: WELL + g, b: bands({ depth, gap: g }, COUNT) })), [depth])
  const phases = useMemo(() => ringPhases(atoms), [atoms])
  const state = fill(b, electrons)
  const E_MAX = depth * 1.45

  /** Every state of the ring with its filling, lowest energy first */
  const states = useMemo(() => {
    const all = b.flatMap((band, n) => phases.map((ka) => ({ n, ka, E: band.at(Math.abs(ka)) }))).sort((p, q) => p.E - q.E)
    return all.map((s, i) => ({ ...s, filled: Math.min(2, Math.max(0, electrons * atoms - 2 * i)) }))
  }, [b, phases, electrons, atoms])

  useFrameLoop((dt) => {
    // Close in quickly from far away, then ease to a stop
    const next = gap - dt * (0.03 + 0.55 * (gap - DEFAULT_GAP))
    if (next <= DEFAULT_GAP) { setGap(DEFAULT_GAP); setMoving(false) } else setGap(next)
  }, moving)
  const choose = (g: number) => { setMoving(false); setGap(Math.min(GAP_RANGE[1], Math.max(GAP_RANGE[0], g))) }

  const drawCrystal = (ctx: CanvasRenderingContext2D, box: Box) => {
    const a = spacing(chain)
    const span = box.w > 600 ? 5.2 : 3
    const p = plot(ctx, box, { x: [-span / 2, span / 2], y: [-0.6, E_MAX], xLabel: 'position along the chain (nm)', yLabel: 'Electron energy (eV)' })
    const wells: number[] = []
    for (let k = -Math.ceil(span / a); k <= Math.ceil(span / a); k++) wells.push(k * a)
    clipped(ctx, p.box, () => {
      b.forEach((band, n) => {
        ctx.fillStyle = COLORS[n]
        ctx.globalAlpha = 0.13
        ctx.fillRect(p.box.x, p.py(band.top), p.box.w, p.py(band.bottom) - p.py(band.top))
      })
      ctx.globalAlpha = 1
      for (const s of states) {
        // A level too sharp to have spread belongs to its own atom
        ctx.strokeStyle = COLORS[s.n]
        ctx.globalAlpha = s.filled ? 0.95 : 0.3
        ctx.lineWidth = s.filled ? 2 : 1
        const apart = b[s.n].top - b[s.n].bottom < 0.04 && s.E < depth
        if (apart) for (const x of wells) line(ctx, p.px(x - WELL / 2), p.py(s.E), p.px(x + WELL / 2), p.py(s.E))
        else line(ctx, p.box.x, p.py(s.E), p.box.x + p.box.w, p.py(s.E))
      }
      ctx.globalAlpha = 1
      ctx.beginPath()
      for (const x of wells) {
        ctx.lineTo(p.px(x - WELL / 2), p.py(depth))
        ctx.lineTo(p.px(x - WELL / 2), p.py(0))
        ctx.lineTo(p.px(x + WELL / 2), p.py(0))
        ctx.lineTo(p.px(x + WELL / 2), p.py(depth))
      }
      ctx.strokeStyle = SIM.text
      ctx.lineWidth = 2
      ctx.stroke()
      for (const x of wells) {
        ctx.beginPath()
        ctx.arc(p.px(x), p.py(-0.05), 9, 0, 7)
        ctx.fillStyle = SIM.red
        ctx.fill()
        text(ctx, '+', p.px(x), p.py(-0.05) + 5, { align: 'center', bold: true, size: 15, color: '#fff' })
      }
    })
    text(ctx, 'bright: filled   faint: empty', p.box.x + p.box.w, p.box.y - 12, { align: 'right', color: DIM })
  }

  const drawFan = (ctx: CanvasRenderingContext2D, box: Box) => {
    const p = plot(ctx, box, { x: [WELL, WELL + GAP_RANGE[1]], y: [0, E_MAX], xLabel: 'distance between atoms (nm)', yLabel: 'Bands as atoms approach (eV)' })
    chart.current = p
    clipped(ctx, p.box, () => {
      for (let n = 0; n < COUNT; n++) {
        const edge = (pick: (band: Band) => number) => fan.map((f): [number, number] => [f.a, pick(f.b[n])])
        ctx.beginPath()
        for (const [x, y] of edge((q) => q.top)) ctx.lineTo(p.px(x), p.py(y))
        for (const [x, y] of edge((q) => q.bottom).reverse()) ctx.lineTo(p.px(x), p.py(y))
        ctx.closePath()
        ctx.globalAlpha = 0.35
        ctx.fillStyle = COLORS[n]
        ctx.fill()
        ctx.globalAlpha = 1
        ctx.strokeStyle = COLORS[n]
        ctx.lineWidth = 1.5
        ctx.stroke()
      }
    })
    const x = p.px(spacing(chain))
    ctx.strokeStyle = SIM.yellow
    ctx.lineWidth = 2
    line(ctx, x, p.box.y, x, p.box.y + p.box.h)
    dot(ctx, x, p.box.y + p.box.h - 14, 8, SIM.yellow)
  }

  const drawDispersion = (ctx: CanvasRenderingContext2D, box: Box) => {
    const p = plot(ctx, box, {
      x: [-Math.PI, Math.PI], y: [0, E_MAX], xLabel: 'phase from atom to atom, ka', yLabel: 'E(k), a dot per state',
      xTicks: [[-Math.PI, '−π'], [-Math.PI / 2, '−π/2'], [0, '0'], [Math.PI / 2, 'π/2'], [Math.PI, 'π']],
    })
    b.forEach((band, n) => curve(ctx, p, Array.from({ length: 81 }, (_, i) => { const ka = -Math.PI + (i * Math.PI) / 40; return [ka, band.at(Math.abs(ka))] }), COLORS[n], { width: 1.5 }))
    clipped(ctx, { ...p.box, x: p.box.x - 6, w: p.box.w + 12 }, () => {
      for (const s of states) {
        const [x, y] = [p.px(s.ka), p.py(s.E)]
        dot(ctx, x, y, 4.5, s.filled ? SIM.yellow : SIM.bg)
        ctx.strokeStyle = s.filled ? SIM.yellow : COLORS[s.n]
        ctx.lineWidth = 1.5
        ctx.stroke()
      }
    })
    if (state.gap > 0.3) {
      const middle = p.py(state.top + state.gap / 2)
      text(ctx, `gap ${state.gap.toFixed(1)} eV`, p.px(0), middle + 4, { align: 'center', back: true })
    }
  }

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const wide = w > 620
    const top = h / 2
    drawCrystal(ctx, { x: 10, y: 8, w: w - 18, h: top - 8 })
    const lower = { y: top + 8, h: h - top - 10 }
    if (!wide) return drawFan(ctx, { x: 10, w: w - 18, ...lower })
    const [a, c] = split(w, 100, 0.5, 12)
    drawFan(ctx, { ...a, ...lower })
    drawDispersion(ctx, { ...c, ...lower })
  }

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const p = chart.current
    if (!p || type === 'up') { dragging.current = false; return }
    if (type === 'down') dragging.current = x > p.box.x - 10 && x < p.box.x + p.box.w + 10 && y > p.box.y
    if (dragging.current) choose(p.ix(x) - WELL)
  }

  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label="A row of atoms, their energy levels spreading into bands, and which states are filled" />}
      controls={
        <>
          <Slider label="Atom spacing" value={spacing(chain)} min={WELL + GAP_RANGE[0]} max={WELL + GAP_RANGE[1]} step={0.005} unit="nm" onChange={(v) => choose(v - WELL)} />
          <SimButton onClick={() => { if (reduced) choose(DEFAULT_GAP); else { setGap(0.7); setMoving(true) } }}>Bring the atoms together</SimButton>
          <Slider label="Electrons per atom" value={electrons} min={1} max={6} step={1} onChange={setElectrons} />
          <Slider label="Pull of each atom" value={depth} min={6} max={20} step={0.1} unit="eV" onChange={setDepth} />
          <Slider label="Atoms in the ring" value={atoms} min={2} max={40} step={1} onChange={setAtoms} />
          <Readout label="This chain is" value={state.kind === 'metal' ? 'a metal' : state.kind === 'insulator' ? 'an insulator' : 'a semiconductor'} />
          <Readout label="Energy gap" value={state.kind === 'metal' ? 'none' : `${state.gap.toFixed(2)} eV`} />
          <Readout label="Highest filled" value={`${state.top.toFixed(2)} eV`} />
          <Readout label="Lowest band width" value={`${(b[0].top - b[0].bottom).toPrecision(2)} eV`} />
        </>
      }
      note="Far apart, every atom has the same few sharp levels. Closer, electrons tunnel between atoms and each level spreads into a band with one state per atom. Each state holds two electrons. One electron per atom half fills a band, so electrons can move: a metal. Two fill it, and the next state is across the gap. Four electrons and a tight squeeze give a small gap: a semiconductor. In this one-dimensional chain an even number never conducts, unlike real magnesium, where bands overlap in three dimensions. The atoms are square wells and electrons ignore each other. In reality their repulsion stops far-apart atoms from conducting, even with half-full levels."
    />
  )
}
