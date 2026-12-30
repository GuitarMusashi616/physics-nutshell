import { useFrame, useThree } from '@react-three/fiber'
import katex from 'katex'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { Vec3 } from '../lib/layout'
import { useRoute } from '../lib/route'
import { rig } from './rig'
import type { Status } from '../lib/insights'
import { damp } from './clock'
import { clamp } from './flight'
import { freeArea, TAN } from './views'

/** One shape per status, so colour is never the only sign. */
const GLYPHS: Record<Status, string> = {
  solid: '<circle cx="10" cy="10" r="4.6" fill="currentColor" stroke="none"/><path d="M10 1.4v1.8M10 16.8v1.8M1.4 10h1.8M16.8 10h1.8M3.9 3.9l1.3 1.3M14.8 14.8l1.3 1.3M16.1 3.9l-1.3 1.3M5.2 14.8l-1.3 1.3"/>',
  rusty: '<circle cx="10" cy="10" r="6.2"/><path d="M10 3.8a6.2 6.2 0 0 0 0 12.4Z" fill="currentColor" stroke="none"/>',
  gap: '<circle cx="10" cy="10" r="7.4" stroke-dasharray="3.3 2.51"/><path d="M10 6.4v4.2M10 13.5v.01" stroke-width="2"/>',
  ready: '<circle cx="10" cy="10" r="6.2"/><circle cx="10" cy="10" r="2" fill="currentColor" stroke="none"/>',
  new: '<circle cx="10" cy="10" r="5" stroke-width="1.4"/>',
}

interface Props {
  id: string
  position?: Vec3
  /** Size of the thing it names. The label sits outside it and the pointer finds it. */
  radius: number
  text: string
  /** Small print under the name */
  note?: string
  status?: Status
  /** The label that wins when two want the same spot */
  priority: number
  hot?: boolean
  /** Shows no label, but other labels keep off it and the pointer can still find it */
  silent?: boolean
  className?: string
  onSelect?: () => void
  onHover?: (over: boolean) => void
}

interface Marker {
  props: Props
  el: HTMLElement
  anchor: THREE.Object3D
  width: number
  height: number
  /** Screen position and size of the thing, in pixels */
  x: number
  y: number
  r: number
  seen: boolean
  /** Label centre relative to the thing, and which side of it that is */
  dx: number
  dy: number
  side: number
  /** Size, larger under the pointer */
  grow: number
  shown: boolean
}

const markers: Marker[] = []

function write(el: HTMLElement, { text, note, status, className = '' }: Props) {
  el.className = `marker ${className} ${el.classList.contains('is-shown') ? 'is-shown' : ''}`
  const name = document.createElement('span')
  const words = document.createElement('b')
  if (status) {
    const glyph = document.createElement('i')
    glyph.className = `is-${status}`
    glyph.innerHTML = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">${GLYPHS[status]}</svg>`
    name.append(glyph)
  }
  // Concept titles may contain TeX between dollar signs
  text.split('$').forEach((part, i) => {
    if (i % 2 === 0) return words.append(part)
    const tex = document.createElement('span')
    katex.render(part, tex, { throwOnError: false })
    words.append(tex)
  })
  name.append(words)
  el.replaceChildren(name)
  if (note) {
    const small = document.createElement('small')
    small.textContent = note
    el.append(small)
  }
}

/** Names a thing in the scene and makes it something you can point at. */
export function Marker(props: Props) {
  const anchor = useRef<THREE.Group>(null)
  const host = useThree((s) => s.gl.domElement.parentElement!)
  const el = useMemo(() => document.createElement('div'), [])
  const marker = useRef<Marker>(null)
  const { id, text, note, status, className } = props
  useEffect(() => {
    const m: Marker = { props, el, anchor: anchor.current!, width: 0, height: 0, x: 0, y: 0, r: 0, seen: false, dx: 0, dy: 0, side: -1, grow: 1, shown: false }
    marker.current = m
    markers.push(m)
    host.append(el)
    return () => {
      markers.splice(markers.indexOf(m), 1)
      el.remove()
    }
  }, [el, host])
  useEffect(() => { marker.current!.props = props })
  useEffect(() => {
    write(el, { text, note, status, className } as Props)
    el.dataset.marker = id
    marker.current!.width = 0
  }, [el, id, text, note, status, className])
  return <group ref={anchor} position={props.position} />
}

/** The marker under a point on the screen, if any. Small things get a finger-sized target. */
export function markerAt(x: number, y: number): Marker | null {
  let best: Marker | null = null
  let score = 1
  for (const m of markers) {
    if (!m.seen || !m.props.onSelect) continue
    if (m.shown && Math.abs(x - m.x - m.dx) < m.width / 2 + 4 && Math.abs(y - m.y - m.dy) < m.height / 2 + 4) return m
    const d = Math.hypot(x - m.x, y - m.y) / Math.max(m.r, 22)
    if (d < score) {
      score = d
      best = m
    }
  }
  return best
}

/** The nearest selectable thing within `reach` pixels: what zooming in here would enter. */
export function markerNear(x: number, y: number, reach: number): Marker | null {
  let best: Marker | null = null
  let score = reach
  for (const m of markers) {
    if (!m.seen || !m.props.onSelect) continue
    const d = Math.hypot(x - m.x, y - m.y) - m.r
    if (d < score) {
      score = d
      best = m
    }
  }
  return best
}

const GAP = 6
const HOT = 1.14
/** Where a label may sit around its thing, as steps right and down: first choice first */
const SIDES = [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [-1, 1], [1, -1], [-1, -1]]
/** The order when the string runs down the screen */
const DOWN = [2, 3, 0, 1, 4, 5, 6, 7]
const v = new THREE.Vector3()

/** Overlap of a label with things already on screen: Infinity if it may not go there. */
function cost(m: Marker, dx: number, dy: number, count: number, area: ReturnType<typeof freeArea>) {
  const x = m.x + dx
  const y = m.y + dy
  const w = (m.width * (m.props.hot ? HOT : 1)) / 2
  const h = (m.height * (m.props.hot ? HOT : 1)) / 2
  let total = 0
  if (x - w < area.left + 4 || x + w > area.right - 4 || y - h < area.top || y + h > area.bottom - 4) total += 9
  if (x + w > area.corner[0] && y + h > area.corner[1]) total += 9
  for (let i = 0; i < count; i++) {
    const o = markers[i]
    if (o.shown && Math.abs(x - o.x - o.dx) < w + (o.width * o.grow) / 2 + 5 && Math.abs(y - o.y - o.dy) < h + (o.height * o.grow) / 2 + 2) return Infinity
  }
  for (const o of markers) {
    if (o === m || !o.seen) continue
    const ox = Math.max(0, Math.abs(x - o.x) - w)
    const oy = Math.max(0, Math.abs(y - o.y) - h)
    if (ox * ox + oy * oy < o.r * o.r * 0.8) total += 4
  }
  return total
}

const range = document.createRange()

/** Wrapped text leaves its box wider than its longest line. Shrink each box to its words. */
function measure() {
  // Batch reads and writes so entering a galaxy takes two layouts, regardless of planet count.
  const pending = markers.filter((m) => !m.width)
  const widths = new Map<HTMLElement, number>()
  for (const m of pending) {
    const scale = m.el.getBoundingClientRect().width / m.el.offsetWidth || 1
    for (const line of m.el.querySelectorAll<HTMLElement>('b, small')) {
      range.selectNodeContents(line)
      widths.set(line, Math.ceil(range.getBoundingClientRect().width / scale) + 1)
    }
  }
  for (const [line, width] of widths) line.style.width = width + 'px'
  for (const m of pending) {
    m.width = m.el.offsetWidth
    m.height = m.el.offsetHeight
  }
}

/** Places every label each frame, most important first. A label with no free spot fades out. */
export function MarkerLayer() {
  const { camera, size } = useThree()
  const route = useRoute()
  const area = useMemo(() => freeArea(route, size.width, size.height), [route, size])
  useEffect(() => {
    for (const m of markers) {
      for (const line of m.el.querySelectorAll<HTMLElement>('b, small')) line.style.width = ''
      m.width = 0
    }
  }, [size.width])
  useFrame((_, dt) => {
    // Nearly sorted already, so this is a pass over the list. The sort must be stable or labels flicker.
    for (let i = 1; i < markers.length; i++) {
      const m = markers[i]
      const p = m.props.priority + (m.props.hot ? 1000 : 0)
      let j = i - 1
      while (j >= 0 && markers[j].props.priority + (markers[j].props.hot ? 1000 : 0) < p) {
        markers[j + 1] = markers[j]
        j--
      }
      markers[j + 1] = m
    }
    if (markers.some((m) => !m.width)) measure()
    for (const m of markers) {
      m.anchor.getWorldPosition(v) // also brings matrixWorld up to date
      const depth = -v.applyMatrix4(camera.matrixWorldInverse).z
      v.applyMatrix4(camera.projectionMatrix)
      m.seen = depth > 0.1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1
      m.x = ((v.x + 1) / 2) * size.width
      m.y = ((1 - v.y) / 2) * size.height
      m.r = (m.props.radius * m.anchor.matrixWorld.getMaxScaleOnAxis() * size.height) / (2 * TAN * depth)
    }
    const down = rig.now.roll > 0.8
    for (let i = 0; i < markers.length; i++) {
      const m = markers[i]
      let shown = m.seen && !m.props.silent
      if (shown) {
        let best = Infinity
        let side = -1
        let dx = 0
        let dy = 0
        // Above and below, slide along rather than run off the screen
        const half = m.width / 2 + 6
        const slide = clamp(m.x, area.left + half, Math.max(area.left + half, area.right - half)) - m.x
        for (let k = 0; k < SIDES.length; k++) {
          const s = down ? DOWN[k] : k
          const [right, below] = SIDES[s]
          const reach = m.r * (right && below ? 0.7 : 1) + GAP
          const sx = right ? right * (reach + m.width / 2) : slide
          const sy = below * (reach + m.height / 2)
          // Staying put is worth something, so labels do not hop about
          const astray = !right && Math.abs(slide) > half * 0.8
          const c = astray ? Infinity : cost(m, sx, sy, i, area) + k * 0.6 - (m.side === s ? 2 : 0)
          if (c < best) {
            best = c
            side = s
            dx = sx
            dy = sy
            // Later choices cost more unless the previous side still has a loyalty bonus.
            if (best <= (k + 1) * 0.6 - 2 || (s === m.side && best <= (k + 1) * 0.6)) break
          }
        }
        shown = best < (m.props.hot ? Infinity : 9)
        if (shown) {
          const f = m.shown && m.side >= 0 ? 1 - Math.exp(-14 * Math.min(dt, 0.1)) : 1
          m.dx += (dx - m.dx) * f
          m.dy += (dy - m.dy) * f
          m.side = side
        }
      }
      if (shown) {
        m.grow = damp(m.grow, m.props.hot ? HOT : 1, 12, dt)
        m.el.style.transform = `translate(-50%, -50%) translate(${(m.x + m.dx).toFixed(1)}px, ${(m.y + m.dy).toFixed(1)}px) scale(${m.grow.toFixed(3)})`
      }
      if (shown !== m.shown) m.el.classList.toggle('is-shown', shown)
      m.el.classList.toggle('is-hot', !!m.props.hot)
      m.shown = shown
    }
  })
  return null
}
