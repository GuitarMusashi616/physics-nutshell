import { rk4 } from '../../sims-kit/rk4'

export const G = 9.81
/** Seconds */
export const STEP = 1 / 480

/** [angle, angular velocity], angle in radians from straight down */
export const stepSingle = (y: number[], length: number, h = STEP) =>
  rk4(y, h, ([a, w]) => [w, (-G / length) * Math.sin(a)])

export const singleEnergy = ([a, w]: number[], length: number) => (length * w) ** 2 / 2 + G * length * (1 - Math.cos(a))

export const smallPeriod = (length: number) => 2 * Math.PI * Math.sqrt(length / G)

/** The exact period, from the arithmetic-geometric mean of 1 and cos(A/2). */
export function exactPeriod(length: number, amplitude: number) {
  let a = 1
  let b = Math.cos(amplitude / 2)
  while (a - b > 1e-12) [a, b] = [(a + b) / 2, Math.sqrt(a * b)]
  return smallPeriod(length) / a
}

/** [angle 1, angle 2, velocity 1, velocity 2] for equal masses on equal rigid rods */
export const stepDouble = (y: number[], length: number, h = STEP) =>
  rk4(y, h, ([a, b, u, v]) => {
    const d = a - b
    const k = G / length
    const den = 2 - Math.cos(d) ** 2
    return [
      u, v,
      (-u * u * Math.sin(d) * Math.cos(d) + k * Math.sin(b) * Math.cos(d) - v * v * Math.sin(d) - 2 * k * Math.sin(a)) / den,
      (v * v * Math.sin(d) * Math.cos(d) + 2 * (k * Math.sin(a) * Math.cos(d) + u * u * Math.sin(d) - k * Math.sin(b))) / den,
    ]
  })

/** Energy per kilogram, zero when hanging still */
export const doubleEnergy = ([a, b, u, v]: number[], length: number) =>
  length ** 2 * (u * u + (v * v) / 2 + u * v * Math.cos(a - b)) + G * length * (3 - 2 * Math.cos(a) - Math.cos(b))

/** Distance between the two lower bobs, in metres */
export const bobGap = (p: number[], q: number[], length: number) =>
  length * Math.hypot(Math.sin(p[0]) + Math.sin(p[1]) - Math.sin(q[0]) - Math.sin(q[1]), Math.cos(p[0]) + Math.cos(p[1]) - Math.cos(q[0]) - Math.cos(q[1]))
