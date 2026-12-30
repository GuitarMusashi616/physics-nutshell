import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { current, go, parent, useRoute } from '../lib/route'
import { clamp } from './flight'
import { markerAt, markerNear } from './markers'
import { rig } from './rig'

/** Pixels a pointer may wander and still count as a click */
const SLOP = 6
/** A wheel or trackpad this quiet (ms) has finished its gesture, momentum included */
const QUIET = 180

/** Drag, wheel, pinch, hover and click on the map. */
export function useControls() {
  const host = useThree((s) => s.gl.domElement.parentElement!)
  const route = useRoute()
  /** Forget the gesture that brought us here, so that its tail cannot carry us further */
  const settle = useRef(() => {})
  const hover = useRef(() => {})

  useEffect(() => {
    const fingers = new Map<number, { x: number; y: number }>()
    let travelled = 0
    let pinch: ReturnType<typeof middle> | null = null
    let navigated = false
    let armed = true
    let lastWheel = 0
    let mouse: { x: number; y: number } | null = null
    let over: ReturnType<typeof markerAt> = null

    settle.current = () => { armed = false; navigated = fingers.size > 0 }

    const point = (next: typeof over) => {
      if (next?.props.id === over?.props.id) return
      over?.props.onHover?.(false)
      over = next
      over?.props.onHover?.(true)
    }
    hover.current = () => {
      if (fingers.size) return
      point(mouse && !rig.flying ? markerAt(mouse.x, mouse.y) : null)
      host.style.cursor = over ? 'pointer' : 'grab'
    }

    function zoom(amount: number, x: number, y: number, touch = false) {
      const { clientWidth: w, clientHeight: h } = host
      rig.zoom(amount, x - w / 2 - rig.now.shiftX, h / 2 + rig.now.shiftY - y, h)
      const here = current()
      if (amount > 0) {
        const up = rig.zoomed > rig.limits.far * 0.98 && parent(here)
        if (up) leave(() => go(up))
        return
      }
      // Leave room to inspect a planet or galaxy before a deliberate deep pinch enters it.
      if (touch && (here.level === 'topic' || rig.zoomed > rig.limits.near * 1.03)) return
      // Pointing right at something enters it sooner than zooming in near it
      const m = rig.zoomed < 0.76 ? markerAt(x, y) : null
      const near = here.level !== 'topic' && rig.zoomed < rig.limits.near * 1.03 ? markerNear(x, y, Math.min(w, h) * 0.3) : null
      const enter = (m ?? near)?.props.onSelect
      if (enter) leave(enter)
    }
    function leave(navigate: () => void) {
      armed = false
      navigated = true
      navigate()
    }

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const now = performance.now()
      const quiet = now - lastWheel > QUIET
      lastWheel = now
      if (!armed && quiet && !rig.flying) armed = true
      if (!armed) return
      const lines = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 33 : 1
      // Browsers report a trackpad pinch as a wheel with ctrl held and small steps
      zoom(clamp(e.deltaY * lines * (e.ctrlKey ? 0.01 : 0.0012), -0.2, 0.2), e.clientX, e.clientY)
    }

    const middle = () => {
      const [a, b] = [...fingers.values()]
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, spread: Math.hypot(a.x - b.x, a.y - b.y) }
    }
    const onDown = (e: PointerEvent) => {
      if (e.button || fingers.size >= 2) return
      host.setPointerCapture(e.pointerId)
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (fingers.size === 1) {
        travelled = 0
        navigated = false
      } else {
        pinch = middle()
        travelled = SLOP
      }
    }
    const onMove = (e: PointerEvent) => {
      mouse = e.pointerType === 'mouse' ? { x: e.clientX, y: e.clientY } : null
      const finger = fingers.get(e.pointerId)
      if (!finger || navigated) return
      const dx = e.clientX - finger.x
      const dy = e.clientY - finger.y
      finger.x = e.clientX
      finger.y = e.clientY
      travelled += Math.hypot(dx, dy)
      if (travelled < SLOP) return
      host.style.cursor = 'grabbing'
      const height = host.clientHeight
      if (pinch) {
        const m = middle()
        // Translate the old midpoint to the new one, then scale around it.
        rig.pan(pinch.x - m.x, m.y - pinch.y, height)
        const amount = Math.log(Math.max(12, pinch.spread) / Math.max(12, m.spread))
        if (amount) zoom(amount, m.x, m.y, true)
        pinch = m
      } else if (e.pointerType === 'touch') {
        rig.pan(-dx, dy, height)
      } else {
        rig.drag(dx, dy, height)
      }
    }
    const onUp = (e: PointerEvent) => {
      if (!fingers.delete(e.pointerId)) return
      pinch = null
      if (!navigated && travelled < SLOP && e.type === 'pointerup') markerAt(e.clientX, e.clientY)?.props.onSelect?.()
    }
    const onLeave = () => { mouse = null }

    host.addEventListener('wheel', onWheel, { passive: false })
    host.addEventListener('pointerdown', onDown)
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerup', onUp)
    host.addEventListener('pointercancel', onUp)
    host.addEventListener('lostpointercapture', onUp)
    host.addEventListener('pointerleave', onLeave)
    return () => {
      point(null)
      host.removeEventListener('wheel', onWheel)
      host.removeEventListener('pointerdown', onDown)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerup', onUp)
      host.removeEventListener('pointercancel', onUp)
      host.removeEventListener('lostpointercapture', onUp)
      host.removeEventListener('pointerleave', onLeave)
    }
  }, [host])

  useEffect(() => settle.current(), [route])
  useFrame(() => hover.current())
}
