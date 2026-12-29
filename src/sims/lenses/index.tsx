import { useRef, useState } from 'react'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D } from '../../sims-kit'
import { arrow, clamp, disc, handle, line, near, plot, Row, text, usePlaying, type Box, type Ctx, type Pt } from '../../sims-kit/stage'
import { image, principalHeights, ray } from './model'

const MAX_OBJECT = 40
const LENS_HEIGHT = 8
const RAYS = [SIM.yellow, SIM.green, SIM.violet]
const num = (v: number) => v.toFixed(1).replace('-', '−')

export default function Lenses() {
  const [kind, setKind] = useState<'converging' | 'diverging'>('converging')
  const [power, setPower] = useState(10)
  const [object, setObject] = useState(26)
  const [tip, setTip] = useState(4)
  const [show, setShow] = useState<'three' | 'many'>('three')
  const { playing, button } = usePlaying()
  const time = useRef(0)
  const view = useRef({ sx: 1, sy: 1, cx: 0, cy: 0, held: '' as '' | 'object' | 'focus' })

  const f = kind === 'converging' ? power : -power
  const img = image(object, f)
  const real = img.distance > 0
  const forms = Number.isFinite(img.distance) && Math.abs(img.distance) < 1e4

  const draw = (ctx: Ctx, w: number, h: number, dt: number) => {
    if (playing) time.current += dt
    const narrow = w <= 700
    const gh = narrow ? 150 : 220
    const gap = narrow ? 8 : 14
    const mh = h - gh - gap * 2
    const cx = w / 2
    const cy = mh * 0.52
    const sx = w / 2 / (MAX_OBJECT + 3)
    const sy = (mh * 0.46) / (LENS_HEIGHT + 1.5)
    const px = (x: number) => cx + x * sx
    const py = (y: number) => cy - y * sy
    Object.assign(view.current, { sx, sy, cx, cy })
    const edge = w / 2 / sx

    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, w, mh + gap)
    ctx.clip()
    line(ctx, [[0, cy], [w, cy]], SIM.axis, 1)
    for (let x = -40; x <= 40; x += 10) line(ctx, [[px(x), cy - 4], [px(x), cy + 4]], SIM.axis, 1)

    const at = principalHeights(object, tip, f)
    const hits: [number, string][] = show === 'three'
      ? [[at.parallel, RAYS[0]], [at.centre, RAYS[1]], ...(at.focal === null ? [] : [[at.focal, RAYS[2]] as [number, string]])]
      : Array.from({ length: 13 }, (_, i) => [LENS_HEIGHT * (-0.9 + (1.8 * i) / 12), SIM.yellow])
    // The lens plane is drawn on past the glass where a construction ray needs it
    const tallest = Math.max(...hits.map(([y]) => Math.abs(y)))
    if (tallest > LENS_HEIGHT) line(ctx, [[cx, 0], [cx, mh + gap]], SIM.grid, 1.5, [4, 6])
    glass(ctx, cx, cy, LENS_HEIGHT * sy, narrow ? 9 : 16, kind === 'converging')

    for (const [height, color] of hits) {
      const { after } = ray(object, tip, height, f)
      const path: Pt[] = [[px(-object), py(tip)], [cx, py(height)], [px(edge), py(height + after * edge)]]
      line(ctx, path, show === 'many' ? `${color}77` : `${color}cc`, show === 'many' ? 1.3 : 2)
      if (!real || !forms) {
        const back = forms ? Math.max(-edge, img.distance) : -edge
        line(ctx, [[cx, py(height)], [px(back), py(height + after * back)]], `${color}77`, 1.3, [3, 6])
      }
      pulses(ctx, path, color, time.current)
    }

    for (const [x, name] of [[-Math.abs(f), 'F'], [Math.abs(f), 'F']] as const) {
      disc(ctx, px(x), cy, 4.5, SIM.orange)
      text(ctx, name, px(x), cy + 17, { size: 13, align: 'center', color: SIM.orange, bold: true })
    }
    handle(ctx, px(Math.abs(f)), cy, SIM.orange)

    arrow(ctx, px(-object), cy, px(-object), py(tip), SIM.cyan, 5)
    handle(ctx, px(-object), py(tip), SIM.cyan)
    text(ctx, 'object', px(-object), cy + 17, { align: 'center', color: SIM.cyan })

    if (forms && Math.abs(img.distance) < edge) {
      const [ix, iy] = [px(img.distance), py(tip * img.magnification)]
      ctx.globalAlpha = real ? 1 : 0.65
      arrow(ctx, ix, cy, ix, iy, SIM.red, 5)
      ctx.globalAlpha = 1
      const below = tip * img.magnification > 0
      text(ctx, real ? 'real image' : 'virtual image', clamp(ix, 46, w - 46), cy + (below ? 1 : -1) * (Math.abs(ix - px(-object)) < 90 ? 34 : 17), { align: 'center', color: SIM.red })
    } else {
      const s = forms ? `image ${num(Math.abs(img.distance))} cm ${real ? 'to the right →' : 'to the left ←'}` : 'rays leave parallel: no image forms'
      text(ctx, s, w - 14, 22, { align: 'right', color: SIM.red })
    }
    ctx.restore()

    const box: Box = { x: gap, y: h - gh - gap, w: w - gap * 2, h: gh }
    const range = kind === 'converging' ? 60 : 30
    const curve = (from: number, to: number) => Array.from({ length: 200 }, (_, i): Pt => { const d = from + ((to - from) * i) / 199; return [d, clamp(image(d, f).distance, -1e4, 1e4)] })
    const map = plot(ctx, box, {
      title: narrow ? 'Image distance (cm)' : 'Image distance for each object distance (cm)', x: [0, MAX_OBJECT], y: [-range, range], xLabel: 'object distance (cm)',
      series: f > 0 ? [{ points: curve(f + 0.05, MAX_OBJECT), color: SIM.red, label: 'real' }, { points: curve(0, f - 0.05), color: `${SIM.red}88`, dash: [5, 5], label: 'virtual' }] : [{ points: curve(0, MAX_OBJECT), color: `${SIM.red}88`, dash: [5, 5], label: 'virtual' }],
    })
    if (f > 0) line(ctx, [[map.x(f), map.inner.y], [map.x(f), map.inner.y + map.inner.h]], `${SIM.orange}88`, 1.5, [4, 5])
    if (forms) disc(ctx, map.x(object), map.y(clamp(img.distance, -range, range)), 6, SIM.cyan)
  }

  const onPointer = (x: number, y: number, type: 'down' | 'move' | 'up') => {
    const v = view.current
    if (type === 'down') {
      v.held = near(x, y, v.cx - object * v.sx, v.cy - tip * v.sy, 32) || (Math.abs(x - v.cx + object * v.sx) < 20 && (v.cy - y) * tip > 0 && Math.abs(y - v.cy) < Math.abs(tip * v.sy)) ? 'object'
        : near(x, y, v.cx + power * v.sx, v.cy) ? 'focus' : ''
    }
    if (v.held === 'object') { setObject(clamp((v.cx - x) / v.sx, 1, MAX_OBJECT)); setTip(clamp((v.cy - y) / v.sy, 0.5, 7)) }
    if (v.held === 'focus') setPower(clamp((x - v.cx) / v.sx, 4, 20))
    if (type === 'up') v.held = ''
  }

  const m = img.magnification
  return (
    <SimLayout
      stage={<Stage2D draw={draw} onPointer={onPointer} label={`Ray diagram. A ${kind} lens of focal length ${num(f)} centimetres with an object ${num(object)} centimetres away. ${forms ? `The ${real ? 'real' : 'virtual'} image is ${num(Math.abs(img.distance))} centimetres from the lens, magnified ${num(Math.abs(m))} times, ${m < 0 ? 'upside down' : 'upright'}.` : 'No image forms.'}`} />}
      controls={<>
        <Choice label="Lens" value={kind} onChange={setKind} options={[{ value: 'converging', label: 'Converging' }, { value: 'diverging', label: 'Diverging' }]} />
        <Slider label="Object distance" unit="cm" min={1} max={MAX_OBJECT} step={0.5} value={object} onChange={setObject} format={num} />
        <Slider label="Focal length" unit="cm" min={4} max={20} step={0.5} value={power} onChange={setPower} format={(v) => num(kind === 'converging' ? v : -v)} />
        <Slider label="Object height" unit="cm" min={0.5} max={7} step={0.5} value={tip} onChange={setTip} format={num} />
        <Choice label="Rays" value={show} onChange={setShow} options={[{ value: 'three', label: 'Three key rays' }, { value: 'many', label: 'Many' }]} />
        <Row>
          <SimButton onClick={() => { setKind('converging'); setPower(10); setObject(30) }}>Camera</SimButton>
          <SimButton onClick={() => { setKind('converging'); setPower(10); setObject(12.5) }}>Projector</SimButton>
          <SimButton onClick={() => { setKind('converging'); setPower(10); setObject(6) }}>Magnifying glass</SimButton>
          <SimButton onClick={() => { setKind('diverging'); setPower(15); setObject(30) }}>Peephole</SimButton>
        </Row>
        <Row>{button}</Row>
        <div>
          <Readout label="Image distance" value={forms ? `${num(img.distance)} cm` : 'none'} />
          <Readout label="Magnification" value={forms ? `${m.toFixed(2).replace('-', '−')}×` : 'none'} />
          <Readout label="Image height" value={forms ? `${num(Math.abs(m * tip))} cm` : 'none'} />
          <Readout label="Image is" value={forms ? `${real ? 'real' : 'virtual'}, ${m < 0 ? 'upside down' : 'upright'}` : 'at infinity'} />
        </div>
      </>}
      note="Drag the object through the focal point F and watch the image flip from real to virtual. A real image lands on a screen. A virtual one is only where the light seems to come from (dashed). This is a thin lens with rays close to its axis, so there is no blur or colour fringing. Heights are stretched to make small angles easy to see."
    />
  )
}

/** Dots of light moving along a path at a steady pace. */
function pulses(ctx: Ctx, path: Pt[], color: string, t: number) {
  const spacing = 130
  let into = (t * 110) % spacing
  for (let i = 1; i < path.length; i++) {
    const [a, b] = [path[i - 1], path[i]]
    const len = Math.hypot(b[0] - a[0], b[1] - a[1])
    let d = into
    for (; d < len; d += spacing) {
      const [x, y] = [a[0] + ((b[0] - a[0]) * d) / len, a[1] + ((b[1] - a[1]) * d) / len]
      disc(ctx, x, y, 6, `${color}33`)
      disc(ctx, x, y, 2.8, color)
    }
    into = d - len
  }
}

function glass(ctx: Ctx, x: number, y: number, half: number, bulge: number, converging: boolean) {
  const fill = ctx.createLinearGradient(x - bulge, 0, x + bulge, 0)
  fill.addColorStop(0, 'rgba(140,220,255,0.38)')
  fill.addColorStop(0.5, 'rgba(140,220,255,0.12)')
  fill.addColorStop(1, 'rgba(140,220,255,0.38)')
  const [edge, middle] = converging ? [1, bulge * 2] : [bulge, -bulge * 0.7]
  ctx.beginPath()
  ctx.moveTo(x - edge, y - half)
  ctx.lineTo(x + edge, y - half)
  ctx.quadraticCurveTo(x + middle, y, x + edge, y + half)
  ctx.lineTo(x - edge, y + half)
  ctx.quadraticCurveTo(x - middle, y, x - edge, y - half)
  ctx.fillStyle = fill
  ctx.fill()
  ctx.strokeStyle = 'rgba(170,230,255,0.75)'
  ctx.lineWidth = 1.5
  ctx.stroke()
}
