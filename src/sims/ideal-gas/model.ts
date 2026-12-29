/** Units: nm, ps, atomic mass units (u), kelvin. Speeds in nm/ps are km/s. */
export const KB = 0.00831446 // u nm^2 / (ps^2 K)
/** 1 u / (nm ps^2) in bar */
const BAR = 16.6054
/** Argon-sized atoms */
const DIAMETER = 0.34
export const HEIGHT = 12
export const DEPTH = 12

export const GASES = {
  helium: { label: 'Helium', mass: 4.003 },
  neon: { label: 'Neon', mass: 20.18 },
  argon: { label: 'Argon', mass: 39.95 },
  xenon: { label: 'Xenon', mass: 131.3 },
} as const

export interface Gas {
  n: number
  mass: number
  /** Distance from the fixed wall to the piston */
  length: number
  pos: Float64Array
  vel: Float64Array
  /** Decaying sums of wall impulse and (area x time). Their ratio is the pressure. */
  impulse: number
  exposure: number
}

export type Rng = () => number
const gaussian = (rng: Rng) => Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng())

/** Every atom starts with the same speed, in a random direction, so collisions have something to sort out. */
export function createGas(n: number, mass: number, temperature: number, length: number, rng: Rng = Math.random): Gas {
  const gas: Gas = { n, mass, length, pos: new Float64Array(3 * n), vel: new Float64Array(3 * n), impulse: 0, exposure: 0 }
  for (let i = 0; i < n; i++) {
    gas.pos[3 * i] = rng() * length
    gas.pos[3 * i + 1] = rng() * HEIGHT
    gas.pos[3 * i + 2] = rng() * DEPTH
  }
  equaliseSpeeds(gas, temperature, rng)
  return gas
}

export function equaliseSpeeds({ n, mass, vel }: Gas, temperature: number, rng: Rng = Math.random) {
  const speed = Math.sqrt((3 * KB * temperature) / mass)
  for (let i = 0; i < 3 * n; i += 3) {
    const d = [gaussian(rng), gaussian(rng), gaussian(rng)]
    const norm = Math.hypot(...d)
    for (let k = 0; k < 3; k++) vel[i + k] = (d[k] / norm) * speed
  }
}

export const volume = (g: Gas) => g.length * HEIGHT * DEPTH

/** From the mean kinetic energy: (3/2) k T per atom. */
export function temperature({ n, mass, vel }: Gas): number {
  let sum = 0
  for (const v of vel) sum += v * v
  return (mass * sum) / (3 * n * KB)
}

export const idealPressure = (n: number, T: number, V: number) => ((n * KB * T) / V) * BAR
export const measuredPressure = (g: Gas) => (g.exposure ? (g.impulse / g.exposure) * BAR : 0)

/** Pulls the temperature towards T, as walls held at that temperature would. */
export function thermostat(g: Gas, T: number, dt: number) {
  const f = 1 + (Math.sqrt(T / temperature(g)) - 1) * Math.min(1, dt / 3)
  for (let i = 0; i < g.vel.length; i++) g.vel[i] *= f
}

/** Advances by dt while the piston moves at `pistonSpeed` (positive widens the box). */
export function step(g: Gas, dt: number, pistonSpeed = 0) {
  const { n, pos, vel } = g
  g.length += pistonSpeed * dt
  const size = [g.length, HEIGHT, DEPTH]
  let kick = 0
  for (let i = 0; i < 3 * n; i++) {
    const axis = i % 3
    pos[i] += vel[i] * dt
    if (pos[i] < 0) {
      pos[i] = -pos[i]
      if (vel[i] < 0) { kick -= 2 * vel[i]; vel[i] = -vel[i] }
    } else if (pos[i] > size[axis]) {
      const wall = axis === 0 ? pistonSpeed : 0
      pos[i] = Math.max(0, 2 * size[axis] - pos[i])
      if (vel[i] > wall) { kick += 2 * (vel[i] - wall); vel[i] = 2 * wall - vel[i] }
    }
  }
  const memory = Math.exp(-dt / 60)
  const area = 2 * (g.length * HEIGHT + g.length * DEPTH + HEIGHT * DEPTH)
  g.impulse = g.impulse * memory + g.mass * kick
  g.exposure = g.exposure * memory + area * dt
  collide(g)
}

/** Equal-mass elastic collisions: swap the velocity components along the line of centres. */
function collide({ n, pos, vel }: Gas) {
  for (let i = 0; i < 3 * n; i += 3) {
    for (let j = i + 3; j < 3 * n; j += 3) {
      const dx = pos[j] - pos[i]
      if (dx > DIAMETER || dx < -DIAMETER) continue
      const dy = pos[j + 1] - pos[i + 1]
      const dz = pos[j + 2] - pos[i + 2]
      const r2 = dx * dx + dy * dy + dz * dz
      if (r2 > DIAMETER * DIAMETER || r2 === 0) continue
      const closing = (vel[j] - vel[i]) * dx + (vel[j + 1] - vel[i + 1]) * dy + (vel[j + 2] - vel[i + 2]) * dz
      if (closing >= 0) continue
      const f = closing / r2
      vel[i] += f * dx; vel[i + 1] += f * dy; vel[i + 2] += f * dz
      vel[j] -= f * dx; vel[j + 1] -= f * dy; vel[j + 2] -= f * dz
    }
  }
}

/** Maxwell-Boltzmann speed distribution in 3D, per km/s. */
export function maxwellBoltzmann(v: number, mass: number, T: number): number {
  const a = mass / (2 * KB * T)
  return 4 * Math.PI * (a / Math.PI) ** 1.5 * v * v * Math.exp(-a * v * v)
}

/** Fraction of atoms per km/s in each of `bins` equal bins up to vMax. */
export function speedHistogram({ n, vel }: Gas, bins: number, vMax: number): number[] {
  const out = new Array<number>(bins).fill(0)
  const width = vMax / bins
  for (let i = 0; i < 3 * n; i += 3) {
    const b = Math.floor(Math.hypot(vel[i], vel[i + 1], vel[i + 2]) / width)
    if (b < bins) out[b] += 1 / (n * width)
  }
  return out
}
