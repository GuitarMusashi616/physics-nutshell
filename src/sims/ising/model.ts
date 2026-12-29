/** Square-lattice Ising model with periodic edges. Energies in units of J, temperatures in J/k. */
export const TC = 2 / Math.log(1 + Math.SQRT2)

export interface Lattice { w: number; h: number; spin: Int8Array }
type Rng = () => number

export function createLattice(w: number, h: number, start: 'random' | 'up', rng: Rng = Math.random): Lattice {
  return { w, h, spin: Int8Array.from({ length: w * h }, () => (start === 'up' || rng() < 0.5 ? 1 : -1)) }
}

/** One Metropolis attempt per site, visiting the two checkerboard colours in turn. Width and height must be even. */
export function sweep({ w, h, spin }: Lattice, T: number, field: number, rng: Rng = Math.random) {
  // Acceptance odds for each (neighbour sum x own spin, own spin)
  const accept = [-1, 1].map((s) => [-4, -2, 0, 2, 4].map((sn) => Math.exp((-2 * (sn + field * s)) / T)))
  for (let colour = 0; colour < 2; colour++) {
    for (let y = 0; y < h; y++) {
      const row = y * w
      const up = ((y + h - 1) % h) * w
      const down = ((y + 1) % h) * w
      for (let x = (y + colour) % 2; x < w; x += 2) {
        const s = spin[row + x]
        const sum = spin[up + x] + spin[down + x] + spin[row + (x === 0 ? w - 1 : x - 1)] + spin[row + (x === w - 1 ? 0 : x + 1)]
        const p = accept[(s + 1) / 2][(sum * s + 4) / 2]
        if (p >= 1 || rng() < p) spin[row + x] = -s
      }
    }
  }
}

/** Mean spin and energy per site */
export function measure({ w, h, spin }: Lattice, field: number): { m: number; e: number } {
  let sum = 0
  let bonds = 0
  for (let y = 0; y < h; y++) {
    const down = ((y + 1) % h) * w
    for (let x = 0; x < w; x++) {
      const s = spin[y * w + x]
      sum += s
      bonds += s * (spin[down + x] + spin[y * w + ((x + 1) % w)])
    }
  }
  const n = w * h
  return { m: sum / n, e: (-bonds - field * sum) / n }
}

/** Yang's exact magnetisation of an infinite lattice at zero field */
export const exactMagnetisation = (T: number) => (T >= TC ? 0 : (1 - Math.sinh(2 / T) ** -4) ** 0.125)

/** Onsager's exact energy per site at zero field */
export function exactEnergy(T: number): number {
  const K2 = 2 / T
  const q = (2 * Math.sinh(K2)) / Math.cosh(K2) ** 2
  // Complete elliptic integral K(q), by the arithmetic-geometric mean
  let a = 1
  let g = Math.sqrt(Math.max(0, 1 - q * q))
  for (let i = 0; i < 40 && a - g > 1e-14; i++) [a, g] = [(a + g) / 2, Math.sqrt(a * g)]
  const elliptic = Math.PI / (2 * a)
  const factor = 2 * Math.tanh(K2) ** 2 - 1
  return (-1 / Math.tanh(K2)) * (1 + (Math.abs(factor) < 1e-9 ? 0 : (2 / Math.PI) * factor * elliptic))
}
