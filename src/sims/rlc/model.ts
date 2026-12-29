import { rk4 } from '../../sims-kit/rk4'

/** Ohms, henries, farads */
export interface Circuit { R: number; L: number; C: number }

export const naturalFrequency = ({ L, C }: Circuit) => 1 / (2 * Math.PI * Math.sqrt(L * C))
export const quality = ({ R, L, C }: Circuit) => Math.sqrt(L / C) / R
/** The resistance that stops ringing fastest without overshoot. */
export const criticalResistance = ({ L, C }: Circuit) => 2 * Math.sqrt(L / C)

export interface Steady {
  /** Reactances of the coil and capacitor, and total impedance, in ohms */
  xl: number; xc: number; z: number
  /** How far the current lags the source voltage, in radians. Negative means it leads. */
  lag: number
}

export function steady({ R, L, C }: Circuit, f: number): Steady {
  const w = 2 * Math.PI * f
  const xl = w * L
  const xc = 1 / (w * C)
  return { xl, xc, z: Math.hypot(R, xl - xc), lag: Math.atan2(xl - xc, R) }
}

/** [charge, current, source phase]. The source is `volts` cos(phase). */
export const stepCircuit = (y: number[], h: number, { R, L, C }: Circuit, f: number, volts: number) =>
  rk4(y, h, ([q, i, p]) => [i, (volts * Math.cos(p) - R * i - q / C) / L, 2 * Math.PI * f])

/** Joules held by the capacitor and by the coil. */
export const storedEnergy = ({ L, C }: Circuit, q: number, i: number) => ({ capacitor: (q * q) / (2 * C), coil: (L * i * i) / 2 })
