import { useRef, useState } from 'react'
import { useReducedMotion } from '../../lib/motion'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D } from '../../sims-kit'
import { css, fractionBelow, glowColor, peakWavelength, planck, randomPhoton, rayleighJeans, SIGMA, spectralColor, visibility, WIEN } from './model'
import { clipped, curve, DIM, dot, line, plot, sample, text, type Box, type Plot } from '../../sims-kit/chart'

const SUN = 5772
const T_RANGE = [1500, 15000] as const
const NM_MAX = 2500
const PRESETS = [{ value: '2800', label: 'Light bulb' }, { value: '3500', label: 'Betelgeuse' }, { value: String(SUN), label: 'Sun' }, { value: '12100', label: 'Rigel' }]
const RAINBOW = Array.from({ length: 38 }, (_, i) => 380 + i * 10)

interface Photon { nm: number; angle: number; r: number }

export default function Blackbody() {
  const [T, setT] = useState(SUN)
  const [playing, setPlaying] = useState(!useReducedMotion())
  const photons = useRef<Photon[]>([])
  const chart = useRef<Plot | null>(null)
  const dragging = useRef(false)
  const choose = (v: number) => setT(Math.min(T_RANGE[1], Math.max(T_RANGE[0], v)))

  const drawStar = (ctx: CanvasRenderingContext2D, b: Box, dt: number) => {
    const color = glowColor(T)
    const [cx, cy, R] = [b.x + b.w / 2, b.y + b.h / 2, Math.min(b.w, b.h) * 0.25]
    clipped(ctx, b, () => {
      const glow = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 2.6)
      glow.addColorStop(0, css(color, 0.45))
      glow.addColorStop(1, css(color, 0))
      ctx.fillStyle = glow
      ctx.fillRect(b.x, b.y, b.w, b.h)
      const reach = Math.hypot(b.w, b.h) / 2 + 40
      if (playing) {
        if (photons.current.length < 70 && Math.random() < dt * 28) photons.current.push({ nm: randomPhoton(T), angle: Math.random() * 2 * Math.PI, r: R * 0.9 })
        for (const p of photons.current) p.r += dt * 110
        photons.current = photons.current.filter((p) => p.r < reach)
      }
      ctx.lineWidth = 2
      for (const p of photons.current) {
        const wave = 7 * Math.sqrt(p.nm / 500)
        ctx.strokeStyle = p.nm > 750 ? 'rgba(190,70,80,0.75)' : p.nm < 380 ? SIM.violet : css(spectralColor(p.nm))
        const [c, s] = [Math.cos(p.angle), Math.sin(p.angle)]
        ctx.beginPath()
        for (let u = -14; u <= 14; u++) {
          const side = 5 * Math.exp(-((u / 8) ** 2)) * Math.sin((2 * Math.PI * u) / wave)
          ctx.lineTo(cx + c * (p.r + u) - s * side, cy + s * (p.r + u) + c * side)
        }
        ctx.stroke()
      }
      const disc = ctx.createRadialGradient(cx, cy, 0, cx, cy, R)
      disc.addColorStop(0, css(color.map((v) => v + (255 - v) * 0.55) as typeof color))
      disc.addColorStop(0.65, css(color))
      disc.addColorStop(1, css(color.map((v) => v * 0.72) as typeof color))
      dot(ctx, cx, cy, R, '#000')
      ctx.fillStyle = disc
      ctx.fill()
    })
  }

  const drawChart = (ctx: CanvasRenderingContext2D, b: Box) => {
    const peak = peakWavelength(T)
    const top = planck(peak, T) * 1.3
    const p = plot(ctx, b, { x: [0, NM_MAX], y: [0, top], xLabel: 'wavelength (nm)', yLabel: 'Brightness (kW per m² per sr per nm)' })
    chart.current = p
    const points = sample(20, NM_MAX, 260, (nm) => planck(nm, T))
    clipped(ctx, p.box, () => {
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(p.px(20), p.py(0))
      for (const [x, y] of points) ctx.lineTo(p.px(x), p.py(y))
      ctx.lineTo(p.px(NM_MAX), p.py(0))
      ctx.clip()
      ctx.fillStyle = 'rgba(178,141,255,0.16)'
      ctx.fillRect(p.box.x, p.box.y, p.px(380) - p.box.x, p.box.h)
      ctx.fillStyle = 'rgba(255,95,109,0.12)'
      ctx.fillRect(p.px(750), p.box.y, p.box.w, p.box.h)
      for (const nm of RAINBOW) {
        ctx.fillStyle = css(spectralColor(nm), 0.85 * visibility(nm))
        ctx.fillRect(p.px(nm), p.box.y, p.px(10) - p.px(0) + 0.6, p.box.h)
      }
      ctx.restore()
    })
    curve(ctx, p, sample(100, NM_MAX, 260, (nm) => rayleighJeans(nm, T)), SIM.red, { dash: [7, 5] })
    if (T > SUN + 150) {
      curve(ctx, p, sample(100, NM_MAX, 200, (nm) => planck(nm, SUN)), SIM.axis, { width: 1.5 })
      text(ctx, 'Sun', p.px(502), p.py(planck(502, SUN)) - 6, { color: DIM, align: 'center', back: true })
    }
    curve(ctx, p, points, SIM.text, { width: 3 })
    const [x, y] = [p.px(peak), p.py(planck(peak, T))]
    ctx.strokeStyle = SIM.yellow
    ctx.lineWidth = 1.5
    ctx.setLineDash([3, 4])
    line(ctx, x, y, x, p.box.y + p.box.h)
    ctx.setLineDash([])
    dot(ctx, x, y, 7, SIM.yellow)
    text(ctx, `peak ${peak.toFixed(0)} nm`, x + 12, y - 8, { color: SIM.yellow, bold: true })
    const right = p.box.x + p.box.w
    text(ctx, 'Planck (what happens)', right, p.box.y + 12, { align: 'right', back: true })
    text(ctx, 'dashed: classical prediction', right, p.box.y + 30, { align: 'right', color: SIM.red, back: true })
  }

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number, dt: number) => {
    const star = h * (w > 620 ? 0.4 : 0.34)
    drawStar(ctx, { x: 0, y: 0, w, h: star }, dt)
    drawChart(ctx, { x: 14, y: star + 10, w: w - 24, h: h - star - 14 })
  }

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const p = chart.current
    if (!p) return
    if (type === 'down') dragging.current = y > p.box.y && y < p.box.y + p.box.h
    if (dragging.current && type !== 'up') choose(Math.round(WIEN / Math.max(100, p.ix(x)) / 10) * 10)
    if (type === 'up') dragging.current = false
  }

  const uv = fractionBelow(380, T)
  const visible = fractionBelow(750, T) - uv
  const percent = (v: number) => `${(v * 100).toFixed(v < 0.1 ? 1 : 0)}%`
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label={`A glowing star at ${Math.round(T)} kelvin and its spectrum`} />}
      controls={
        <>
          <Slider label="Temperature" value={T} min={T_RANGE[0]} max={T_RANGE[1]} step={10} unit="K" format={(v) => Math.round(v).toLocaleString('en')} onChange={choose} />
          <Choice label="Try" value={String(T)} options={PRESETS} onChange={(v) => choose(Number(v))} />
          <Readout label="Brightest wavelength" value={`${peakWavelength(T).toFixed(0)} nm`} />
          <Readout label="Power per m²" value={`${((SIGMA * T ** 4) / 1e6).toPrecision(3)} MW`} />
          <Readout label="Compared with the Sun" value={`${((T / SUN) ** 4).toPrecision(2)} ×`} />
          <Readout label="Ultraviolet" value={percent(uv)} />
          <Readout label="Visible" value={percent(visible)} />
          <Readout label="Infrared" value={percent(1 - uv - visible)} />
          <SimButton onClick={() => setPlaying(!playing)}>{playing ? 'Pause photons' : 'Play photons'}</SimButton>
        </>
      }
      note="Drag the peak left to heat the star. The peak moves to shorter wavelengths (Wien's law) and the total power climbs as T⁴. The dashed line is the classical prediction: it fits at long wavelengths, then shoots up without limit. Light coming in packets of energy hf is what cures it. The vertical scale follows the curve, so above the Sun's temperature the Sun is drawn in grey to compare. Real stars also have dark lines, left out here. The photons show the mix of wavelengths, not the number."
    />
  )
}
