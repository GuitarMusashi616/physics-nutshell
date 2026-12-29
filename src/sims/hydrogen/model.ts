/** Lengths in Bohr radii (0.0529 nm). */
export const BOHR_NM = 0.0529177

const factorial = (n: number): number => (n < 2 ? 1 : n * factorial(n - 1))

/** Associated Laguerre polynomial L_p^k(x) */
function laguerre(p: number, k: number, x: number): number {
  let [a, b] = [1, 1 + k - x]
  if (p === 0) return a
  for (let i = 1; i < p; i++) [a, b] = [b, ((2 * i + 1 + k - x) * b - (i + k) * a) / (i + 1)]
  return b
}

/** Radial wave function R_nl(r) */
export function radial(n: number, l: number, r: number): number {
  const rho = (2 * r) / n
  const norm = Math.sqrt((2 / n) ** 3 * (factorial(n - l - 1) / (2 * n * factorial(n + l))))
  return norm * Math.exp(-rho / 2) * rho ** l * laguerre(n - l - 1, 2 * l + 1, rho)
}
/** Chance per Bohr radius of finding the electron at distance r */
export const radialDensity = (n: number, l: number, r: number) => (r * radial(n, l, r)) ** 2

/** Associated Legendre function P_l^m(x) for m >= 0, with the Condon-Shortley sign */
function legendre(l: number, m: number, x: number): number {
  let pmm = 1
  const s = Math.sqrt(Math.max(0, 1 - x * x))
  for (let i = 1; i <= m; i++) pmm *= -(2 * i - 1) * s
  if (l === m) return pmm
  let next = x * (2 * m + 1) * pmm
  for (let i = m + 2; i <= l; i++) [pmm, next] = [next, ((2 * i - 1) * x * next - (i + m - 1) * pmm) / (i - m)]
  return next
}

/** The part of the spherical harmonic that depends on the polar angle. Y = polar(cos theta) e^(i m phi). */
export function polar(l: number, m: number, x: number): number {
  const k = Math.abs(m)
  const sign = m < 0 && k % 2 ? -1 : 1
  return sign * Math.sqrt((((2 * l + 1) / (4 * Math.PI)) * factorial(l - k)) / factorial(l + k)) * legendre(l, k, x)
}

/** Energy of level n in eV */
export const energy = (n: number) => -13.6057 / (n * n)
export const meanRadius = (n: number, l: number) => (3 * n * n - l * (l + 1)) / 2
/** Radius beyond which almost nothing is left */
export const reach = (n: number) => 2.2 * n * n + 7 * n

/** 'waves' are the e^(i m phi) states. 'lobes' are the real mixtures of +m and -m that chemists draw. */
export type Form = 'waves' | 'lobes'

/** How the density of an orbital varies round the axis, and its phase there */
export function around(m: number, form: Form, phi: number): { weight: number; phase: number } {
  if (form === 'waves' || m === 0) return { weight: 1, phase: m * phi }
  const v = m > 0 ? Math.cos(m * phi) : Math.sin(-m * phi)
  return { weight: 2 * v * v, phase: v < 0 ? Math.PI : 0 }
}

export interface Cloud { positions: Float32Array; phases: Float32Array }

/** Random points whose density follows |psi|^2, with the phase of psi at each (at t = 0). z is the axis. */
export function sampleCloud(n: number, l: number, m: number, form: Form, count: number, rng: () => number = Math.random): Cloud {
  const cells = 2000
  const rMax = reach(n)
  const radii = cumulative(cells, (i) => radialDensity(n, l, ((i + 0.5) * rMax) / cells))
  const cosines = cumulative(cells, (i) => polar(l, m, ((i + 0.5) * 2) / cells - 1) ** 2)
  const positions = new Float32Array(3 * count)
  const phases = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    const r = pick(radii, rng) * rMax
    const x = pick(cosines, rng) * 2 - 1
    let phi = 2 * Math.PI * rng()
    while (rng() * 2 > around(m, form, phi).weight) phi = 2 * Math.PI * rng()
    const s = Math.sqrt(1 - x * x)
    positions.set([r * s * Math.cos(phi), r * s * Math.sin(phi), r * x], 3 * i)
    phases[i] = around(m, form, phi).phase + (radial(n, l, r) * polar(l, m, x) < 0 ? Math.PI : 0)
  }
  return { positions, phases }
}

function cumulative(cells: number, f: (i: number) => number): Float64Array {
  const out = new Float64Array(cells)
  let sum = 0
  for (let i = 0; i < cells; i++) out[i] = sum += f(i)
  return out.map((v) => v / sum)
}

/** Inverts a cumulative table: a random number from 0 to 1 with the right distribution */
function pick(table: Float64Array, rng: () => number): number {
  const u = rng()
  let [lo, hi] = [0, table.length - 1]
  while (lo < hi) { const mid = (lo + hi) >> 1; if (table[mid] < u) lo = mid + 1; else hi = mid }
  return (lo + rng()) / table.length
}

export const LETTERS = ['s', 'p', 'd', 'f', 'g', 'h']
/** Spherical shells and cones or planes where the electron is never found */
export const nodes = (n: number, l: number) => ({ shells: n - l - 1, surfaces: l })
