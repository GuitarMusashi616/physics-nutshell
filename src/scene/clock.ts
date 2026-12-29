import { useFrame } from '@react-three/fiber'
import { prefersReducedMotion } from '../lib/motion'

/** Seconds of idle motion, shared by every shader. Stands still under reduced motion. */
export const time = { value: 0 }

export function useClock() {
  useFrame((_, dt) => { if (!prefersReducedMotion()) time.value += Math.min(dt, 0.1) }, -3)
}

/** Moves `from` towards `to` by the same share per second whatever the frame rate. */
export const damp = (from: number, to: number, rate: number, dt: number) =>
  prefersReducedMotion() ? to : to + (from - to) * Math.exp(-rate * Math.min(dt, 0.1))
