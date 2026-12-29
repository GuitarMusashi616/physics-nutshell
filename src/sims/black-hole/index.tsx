import { Canvas } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import { useReducedMotion } from '../../lib/motion'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D, useFrameLoop } from '../../sims-kit'
import { DIM, dot, line, text } from '../../sims-kit/chart'
import { B_CRITICAL, einsteinAngle, HORIZON, KM_PER_SUN, PHOTON_SPHERE, shadowAngle, traceRay, type Ray } from './model'
import { FIELD_OF_VIEW, Sky } from './Sky'

const B_MAX = 12
const FAN = Array.from({ length: 24 }, (_, i) => i - 11.5)
const HOLES = [{ value: '1', label: '10 Suns' }, { value: '6.633', label: 'Milky Way’s' }, { value: '9.813', label: 'M87’s' }]
/** Gap between wavefronts, and how long they are followed, in GM/c^3 */
const GAP = 7
const LOOP = 84

const degrees = (rad: number) => (rad * 180) / Math.PI
function distance(km: number) {
  if (km < 1e6) return `${Number(km.toPrecision(3)).toLocaleString('en')} km`
  const au = km / 1.495979e8
  return au < 0.1 ? `${(km / 1e6).toPrecision(3)} million km` : `${Number(au.toPrecision(3))} au`
}

export default function BlackHole() {
  const [playing, setPlaying] = useState(!useReducedMotion())
  const [view, setView] = useState<'side' | 'eye'>('side')
  const [b, setB] = useState(5.4)
  const [logMass, setLogMass] = useState(6.633)
  const [r0, setR0] = useState(24)
  const [offset, setOffset] = useState(4)
  const [sky, setSky] = useState<'stars' | 'grid'>('stars')
  const pan = useRef({ x: 0.07, y: 0.012 })
  const clock = useRef(0)
  const scale = useRef(1)
  const grabbed = useRef<{ x: number; y: number; pan: { x: number; y: number } } | null>(null)

  const fan = useMemo(() => FAN.map((v) => traceRay(v, 60, 0.005)), [])
  const chosen = useMemo(() => traceRay(b, 60, 0.002), [b])
  const edge = shadowAngle(r0)
  const ring = useMemo(() => einsteinAngle(r0), [r0])

  useFrameLoop((dt, t) => {
    clock.current += dt * 6
    if (view === 'eye' && !grabbed.current) {
      // The galaxy drifts to and fro behind the hole
      const x = 9 * Math.cos(t * 0.35 + 1.1)
      pan.current.x = (x * Math.PI) / 180
      setOffset(x)
    }
  }, playing)

  const drawRay = (ctx: CanvasRenderingContext2D, ray: Ray, k: number, color: string, width: number) => {
    ctx.beginPath()
    for (const [x, y] of ray.points) ctx.lineTo(x * k, -y * k)
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.stroke()
  }

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const k = Math.min(h / 25.5, w / 24)
    scale.current = k
    const cx = w * 0.52
    const left = -cx / k
    const right = (w - cx) / k
    ctx.save()
    ctx.translate(cx, h / 2)
    const halo = ctx.createRadialGradient(0, 0, 2 * k, 0, 0, 9 * k)
    halo.addColorStop(0, 'rgba(178,141,255,0.22)')
    halo.addColorStop(1, 'rgba(178,141,255,0)')
    dot(ctx, 0, 0, 9 * k, 'transparent')
    ctx.fillStyle = halo
    ctx.fill()

    ctx.setLineDash([3, 6])
    ctx.lineWidth = 1.5
    ctx.strokeStyle = SIM.violet
    for (const s of [1, -1]) line(ctx, left * k, s * B_CRITICAL * k, -4 * k, s * B_CRITICAL * k)
    ctx.setLineDash([])

    for (const ray of fan) drawRay(ctx, ray, k, ray.captured ? 'rgba(255,95,109,0.4)' : 'rgba(90,169,255,0.42)', 1.2)
    drawRay(ctx, chosen, k, SIM.yellow, 3)

    // Points of light that set off side by side
    for (const [ray, color, r] of [...fan.map((f) => [f, f.captured ? SIM.red : SIM.cyan, 2.4] as const), [chosen, SIM.yellow, 5] as const]) {
      for (let start = -40 + (clock.current % GAP); start < LOOP; start += GAP) {
        let [lo, hi] = [0, ray.times.length - 1]
        if (hi < 1 || start < ray.times[0] || start > ray.times[hi]) continue
        while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (ray.times[mid] <= start) lo = mid; else hi = mid }
        const f = (start - ray.times[lo]) / (ray.times[hi] - ray.times[lo])
        const [p, q] = [ray.points[lo], ray.points[hi]]
        dot(ctx, (p[0] + (q[0] - p[0]) * f) * k, -(p[1] + (q[1] - p[1]) * f) * k, r, color)
      }
    }

    dot(ctx, 0, 0, HORIZON * k, '#000')
    ctx.lineWidth = 2
    ctx.strokeStyle = 'rgba(223,230,255,0.8)'
    ctx.stroke()
    ctx.setLineDash([5, 5])
    ctx.strokeStyle = SIM.orange
    ctx.beginPath()
    ctx.arc(0, 0, PHOTON_SPHERE * k, 0, 7)
    ctx.stroke()
    ctx.setLineDash([])
    text(ctx, 'horizon', 0, 4, { align: 'center' })
    text(ctx, 'photon sphere', 0, (PHOTON_SPHERE + 0.25) * k + 12, { color: SIM.orange, align: 'center', back: true })
    text(ctx, 'last safe aim', left * k + 12, B_CRITICAL * k - 7, { color: SIM.violet, back: true })
    dot(ctx, left * k + 16, -b * k, 9, SIM.yellow)
    text(ctx, w > 620 ? 'drag to aim' : 'aim', left * k + 32, -b * k + 4, { color: SIM.yellow, back: true })
    ctx.strokeStyle = DIM
    ctx.lineWidth = 2
    const bar = 5
    const y = h / 2 - 16
    line(ctx, (right - bar - 1) * k, y, (right - 1) * k, y)
    text(ctx, '5 GM/c²', (right - 1 - bar / 2) * k, y - 8, { align: 'center', back: true })
    ctx.restore()
  }

  const aim = (y: number, type: 'down' | 'move' | 'up', height: number) => {
    if (type === 'down') grabbed.current = { x: 0, y, pan: pan.current }
    if (grabbed.current) setB(Math.min(B_MAX, Math.max(0.1, Math.abs(height / 2 - y) / scale.current)))
    if (type === 'up') grabbed.current = null
  }
  const stage = useRef<HTMLDivElement>(null)
  const drift = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = grabbed.current
    if (!g) return
    const perPixel = FIELD_OF_VIEW / e.currentTarget.clientHeight
    const limit = (v: number) => Math.min(0.4, Math.max(-0.4, v))
    pan.current = { x: limit(g.pan.x + (e.clientX - g.x) * perPixel), y: limit(g.pan.y - (e.clientY - g.y) * perPixel) }
    setOffset(degrees(pan.current.x))
  }

  const km = KM_PER_SUN * 10 ** logMass
  return (
    <SimLayout
      stage={
        <div ref={stage} style={{ position: 'absolute', inset: 0 }}>
          {view === 'side' ? (
            <Stage2D draw={draw} onPointer={(_, y, type) => aim(y, type, stage.current!.clientHeight)} label="Rays of light arriving from the left and bending around a black hole" />
          ) : (
            <div style={{ position: 'absolute', inset: 0, touchAction: 'none', cursor: 'grab' }}
              onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setPlaying(false); grabbed.current = { x: e.clientX, y: e.clientY, pan: pan.current } }}
              onPointerMove={drift}
              onPointerUp={() => { grabbed.current = null }} onPointerCancel={() => { grabbed.current = null }}>
              <Canvas dpr={[1, 1.5]} role="img" aria-label="The sky behind a black hole, stretched into arcs around a black disc">
                <Sky r0={r0} pan={pan.current} grid={sky === 'grid'} />
              </Canvas>
            </div>
          )}
        </div>
      }
      controls={
        <>
          <Choice label="Look" value={view} options={[{ value: 'side', label: 'From the side' }, { value: 'eye', label: 'Through a window' }]} onChange={setView} />
          {view === 'side' ? (
            <>
              <Slider label="Aim, off centre" value={b} min={0.1} max={B_MAX} step={0.01} unit="GM/c²" format={(v) => v.toFixed(2)} onChange={setB} />
              <Readout label="Last safe aim, 3√3" value={`${B_CRITICAL.toFixed(3)} GM/c²`} />
              <Readout label="This ray" value={chosen.captured ? 'swallowed' : 'escapes'} />
              <Readout label="Closest approach" value={chosen.captured ? '–' : `${chosen.closest.toFixed(2)} GM/c²`} />
              <Readout label="Turned by" value={chosen.captured ? '–' : `${degrees(chosen.deflection).toFixed(1)}°`} />
            </>
          ) : (
            <>
              <Slider label="Your distance" value={r0} min={10} max={60} step={0.5} unit="GM/c²" onChange={setR0} />
              <Slider label="Galaxy offset" value={offset} min={-20} max={20} step={0.1} unit="°" format={(v) => v.toFixed(1).replace('-', '−')} onChange={(v) => { setPlaying(false); pan.current = { ...pan.current, x: (v * Math.PI) / 180 }; setOffset(v) }} />
              <Choice label="Sky" value={sky} options={[{ value: 'stars', label: 'Stars and a galaxy' }, { value: 'grid', label: '10° grid' }]} onChange={setSky} />
              <Readout label="Black disc" value={`${degrees(2 * edge).toFixed(1)}° wide`} />
              <Readout label="Bright ring" value={`${degrees(2 * ring).toFixed(1)}° wide`} />
            </>
          )}
          <Slider label="Mass" value={logMass} min={0.5} max={10} step={0.01} unit="Suns" format={(v) => (v < 4 ? Number((10 ** v).toPrecision(2)).toLocaleString('en') : v < 9 ? `${(10 ** (v - 6)).toPrecision(2)} million` : `${(10 ** (v - 9)).toPrecision(2)} billion`)} onChange={setLogMass} />
          <Choice label="Real ones" value={String(logMass)} options={HOLES} onChange={(v) => setLogMass(Number(v))} />
          <Readout label="Horizon radius" value={distance(HORIZON * km)} />
          <SimButton onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</SimButton>
        </>
      }
      note={view === 'side'
        ? 'Set the aim just above 5.196 and the light circles before it leaves. Just below, it never comes out. The dots set off side by side and are timed by a distant clock, so they fade to a stop at the horizon. The picture keeps its shape for any mass: only the kilometres change. The hole does not spin, and distances from it are drawn as the Schwarzschild r.'
        : 'Slide the galaxy behind the hole. Its light comes round both sides, first as two arcs and then as a full ring. The black disc is wider than the horizon, because light aimed anywhere inside it is swallowed. Each pixel follows one light path. The hole does not spin, has no glowing gas around it, and you are hovering, not falling. Colour shifts are left out.'}
    />
  )
}
