import { useMemo, useRef, useState } from 'react'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D } from '../../sims-kit'
import { clamp, DIM, line, plot, Row, text, usePlaying, useRefresh, type Ctx, type Pt } from '../../sims-kit/stage'
import { envelopeEdge, fringeSpacing, intensity, sampler, wavelengthColor, type Setup, type Slits } from './model'

/** Half the width of the screen, in mm */
const HALF = 30
const BINS = 120
const MAX_HITS = 40000
const CELL = 3

export default function DoubleSlit() {
  const [light, setLight] = useState<'photons' | 'beam'>('photons')
  const [slits, setSlits] = useState<Slits>('both')
  const [wavelength, setWavelength] = useState(550)
  const [separation, setSeparation] = useState(100)
  const [width, setWidth] = useState(20)
  const [rate, setRate] = useState(2)
  const { playing, setPlaying, button } = usePlaying()
  const refresh = useRefresh()

  const setup = useMemo((): Setup => ({ wavelength, separation, width, slits, distance: 1 }), [wavelength, separation, width, slits])
  const place = useMemo(() => sampler(setup, HALF), [setup])
  const rgb = wavelengthColor(wavelength)
  const color = `rgb(${rgb.join(',')})`

  const newHits = () => ({ setup, x: [] as number[], y: [] as number[], bins: new Array<number>(BINS).fill(0), owed: 0, drawn: 0, canvas: document.createElement('canvas') })
  const hits = useRef<ReturnType<typeof newHits>>(null!)
  const waves = useRef({ t: 0, canvas: document.createElement('canvas') })

  const land = (n: number) => {
    const s = hits.current
    for (let i = 0; i < n && s.x.length < MAX_HITS; i++) {
      const x = place(Math.random())
      s.x.push(x)
      s.y.push(Math.random())
      s.bins[Math.min(BINS - 1, Math.floor(((x + HALF) / (2 * HALF)) * BINS))]++
    }
  }

  if (!hits.current) {
    hits.current = newHits()
    // Something to look at when reduced motion starts the sim paused
    if (!playing) land(600)
  }

  const draw = (ctx: Ctx, w: number, h: number, dt: number) => {
    // A changed set-up is a new experiment with a clean screen
    if (hits.current.setup !== setup) hits.current = newHits()
    const s = hits.current
    if (playing) {
      waves.current.t += dt
      if (light === 'photons') {
        s.owed += dt * 10 ** rate
        land(Math.floor(s.owed))
        s.owed %= 1
      }
    }
    const narrow = w <= 700
    const pad = narrow ? 8 : 16
    const screenH = h * 0.2
    const graphH = h * (narrow ? 0.33 : 0.3)
    // The screen shares the graph's horizontal axis, so each fringe sits above its peak
    const [x0, x1] = [pad + 42, w - pad - 14]
    const screenY = 30

    ctx.fillStyle = '#020308'
    ctx.fillRect(x0, screenY, x1 - x0, screenH)
    if (light === 'beam') {
      for (let x = x0; x < x1; x++) {
        const v = intensity(setup, ((x - x0) / (x1 - x0)) * 2 * HALF - HALF) / 4
        // Eyes and screens are not linear, so lift the faint fringes a little
        ctx.fillStyle = `rgba(${rgb.join(',')},${Math.min(1, v ** 0.6)})`
        ctx.fillRect(x, screenY, 1.5, screenH)
      }
    } else photons(ctx, s, x0, screenY, x1 - x0, screenH)
    ctx.strokeStyle = 'rgba(150,170,255,0.35)'
    ctx.lineWidth = 1
    ctx.strokeRect(x0, screenY, x1 - x0, screenH)
    text(ctx, 'The screen, face on', x0, 15, { size: 12, color: DIM })
    if (light === 'photons') text(ctx, `${s.x.length.toLocaleString('en')} photons`, x1, 15, { size: 12, align: 'right', color: DIM })

    const theory = Array.from({ length: 601 }, (_, i): Pt => { const x = -HALF + (i / 600) * 2 * HALF; return [x, intensity(setup, x)] })
    const envelope = theory.map(([x]): Pt => [x, intensity({ ...setup, slits: 'one' }, x) * (slits === 'both' ? 4 : 1)])
    const top = slits === 'both' ? 4 : slits === 'watched' ? 2 : 1
    const map = plot(ctx, { x: pad, y: screenY + screenH + 10, w: w - pad * 2, h: graphH }, {
      title: light === 'beam' ? 'Brightness' : 'Photons counted, against the wave', x: [-HALF, HALF], y: [0, top * 1.12], xLabel: 'position on screen (mm)', yFormat: () => '',
      series: [
        ...(slits === 'both' ? [{ points: envelope, color: `${SIM.violet}aa`, width: 1.3, dash: [4, 5], label: narrow ? 'one slit' : 'limit set by each slit' }] : []),
        { points: theory, color: SIM.text, width: light === 'beam' ? 2.5 : 1.5, label: narrow ? 'wave' : 'wave prediction' },
      ],
    })
    if (light === 'photons' && s.x.length) {
      // Scale the counts so that, on average, they match the curve
      const sum = theory.reduce((a, p) => a + p[1], 0) / theory.length
      const scale = (sum * BINS) / s.x.length
      const bw = map.inner.w / BINS
      ctx.fillStyle = `rgba(${rgb.join(',')},0.6)`
      s.bins.forEach((n, i) => { const y = Math.max(map.inner.y, map.y(n * scale)); ctx.fillRect(map.inner.x + i * bw + 0.5, y, bw - 1, map.y(0) - y) })
    }

    apparatus(ctx, w, screenY + screenH + graphH + 20, h)
    refresh()
    function photons(c: Ctx, set: typeof s, x: number, y: number, bw: number, bh: number) {
      const dpr = 2
      const [cw, ch] = [Math.round(bw * dpr), Math.round(bh * dpr)]
      if (set.canvas.width !== cw || set.canvas.height !== ch) { set.canvas.width = cw; set.canvas.height = ch; set.drawn = 0 }
      const p = set.canvas.getContext('2d')!
      p.globalCompositeOperation = 'lighter'
      for (; set.drawn < set.x.length; set.drawn++) {
        const [hx, hy] = [((set.x[set.drawn] + HALF) / (2 * HALF)) * cw, set.y[set.drawn] * ch]
        p.fillStyle = `rgba(${rgb.join(',')},0.16)`
        p.fillRect(hx - 4, hy - 4, 8, 8)
        p.fillStyle = `rgba(${rgb.map((v) => Math.round(v * 0.7 + 76)).join(',')},0.75)`
        p.fillRect(hx - 1.3, hy - 1.3, 2.6, 2.6)
      }
      c.drawImage(set.canvas, x, y, bw, bh)
    }
  }

  /** The slits from above, not to scale: waves come up from below, pass the slits and overlap. */
  const apparatus = (ctx: Ctx, w: number, top: number, h: number) => {
    const { canvas, t } = waves.current
    const [cols, rows] = [Math.ceil(w / CELL), Math.ceil((h - top) / CELL)]
    if (canvas.width !== cols || canvas.height !== rows) { canvas.width = cols; canvas.height = rows }
    const c = canvas.getContext('2d')!
    const img = c.createImageData(cols, rows)
    const wall = h - Math.max(34, (h - top) * 0.2)
    const k = (2 * Math.PI) / (wavelength / 28)
    const wt = t * 7
    const gap = 14 + separation * 0.32
    const slot = 4 + width * 0.22
    const sources = slits === 'one' ? [w / 2 - gap / 2] : [w / 2 - gap / 2, w / 2 + gap / 2]
    for (let j = 0, o = 0; j < rows; j++) for (let i = 0; i < cols; i++, o += 4) {
      const [x, y] = [(i + 0.5) * CELL, top + (j + 0.5) * CELL]
      let v = 0
      if (y > wall) v = 0.55 * Math.cos(k * (wall - y) - wt)
      else {
        for (const sx of sources) {
          const [dx, dy] = [x - sx, wall - y]
          const r = Math.hypot(dx, dy)
          const u = (k * slot * dx) / (2 * r + 1)
          const spread = Math.abs(u) < 1e-6 ? 1 : Math.sin(u) / u
          const part = (Math.cos(k * r - wt) * Math.abs(spread)) / Math.sqrt(1 + r / 60)
          // With the path recorded, one slit's trough can no longer cancel the other's crest
          v += slits === 'watched' ? Math.max(0, part) : part
        }
      }
      const lift = Math.max(0, v)
      img.data[o] = 7 + (rgb[0] * 0.8) * lift
      img.data[o + 1] = 9 + (rgb[1] * 0.8) * lift
      img.data[o + 2] = 24 + (rgb[2] * 0.8) * lift
      img.data[o + 3] = 255
    }
    c.putImageData(img, 0, 0)
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(canvas, 0, top, cols * CELL, rows * CELL)

    const bar = (from: number, to: number) => { ctx.fillStyle = '#8c98c4'; ctx.fillRect(from, wall - 3, to - from, 7) }
    const [a, b] = [w / 2 - gap / 2, w / 2 + gap / 2]
    bar(0, a - slot / 2)
    bar(a + slot / 2, b - slot / 2)
    bar(b + slot / 2, w)
    if (slits === 'one') bar(b - slot / 2, b + slot / 2)
    if (slits === 'watched') for (const sx of [a, b]) { line(ctx, [[sx - 12, wall - 14], [sx, wall - 20], [sx + 12, wall - 14], [sx, wall - 8], [sx - 12, wall - 14]], SIM.yellow, 1.5); ctx.fillStyle = SIM.yellow; ctx.beginPath(); ctx.arc(sx, wall - 14, 3, 0, 7); ctx.fill() }
    text(ctx, 'The slits from above, not to scale', 16, top + 14, { size: 12, color: DIM })
    text(ctx, 'light ↑', 16, h - 14, { size: 12, color })
  }

  const count = hits.current.x.length
  return (
    <SimLayout
      stage={<Stage2D draw={draw} label={`Double slit pattern at ${wavelength} nanometres. ${slits === 'both' ? `Bright fringes ${fringeSpacing(setup).toFixed(1)} millimetres apart.` : 'No fringes, just one broad band.'}`} />}
      controls={<>
        <Choice label="Light" value={light} onChange={setLight} options={[{ value: 'photons', label: 'One photon at a time' }, { value: 'beam', label: 'Bright beam' }]} />
        <Row>{button}{light === 'photons' && <>
          <SimButton onClick={() => { hits.current = newHits(); setPlaying(true) }}>Clear</SimButton>
          <SimButton onClick={() => land(5000)}>Add 5,000</SimButton>
        </>}</Row>
        <Choice label="Slits" value={slits} onChange={setSlits} options={[{ value: 'both', label: 'Both open' }, { value: 'one', label: 'One open' }, { value: 'watched', label: 'Both, path recorded' }]} />
        <Slider label="Wavelength" unit="nm" min={390} max={740} step={5} value={wavelength} onChange={setWavelength} format={(v) => v.toFixed(0)} />
        <Slider label="Slit separation" unit="µm" min={40} max={300} step={5} value={separation} onChange={(v) => { setSeparation(v); setWidth(Math.min(width, v / 2)) }} format={(v) => v.toFixed(0)} />
        <Slider label="Slit width" unit="µm" min={5} max={80} step={1} value={width} onChange={(v) => setWidth(clamp(v, 5, separation / 2))} format={(v) => v.toFixed(0)} />
        {light === 'photons' && <Slider label="Photons per second" min={0} max={3.5} step={0.1} value={rate} onChange={setRate} format={(v) => Number((10 ** v).toPrecision(2)).toLocaleString('en')} />}
        <div>
          <Readout label="Fringe spacing" value={slits === 'both' ? `${fringeSpacing(setup).toFixed(2)} mm` : 'no fringes'} />
          <Readout label="Central band edge" value={`±${envelopeEdge(setup).toFixed(1)} mm`} />
          {light === 'photons' && <Readout label="Photons landed" value={count.toLocaleString('en')} />}
        </div>
      </>}
      note="Each photon lands in one spot, at random. Only the crowd shows the stripes, even when they pass one by one. Record which slit each one used and the stripes vanish. Narrow the slits and the pattern spreads. Screen 1 m away, light of one pure colour. The curve is the standard far-field formula, a little idealised for the widest settings."
    />
  )
}
