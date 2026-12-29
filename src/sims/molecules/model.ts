export type Vec = [x: number, y: number, z: number]
export const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = ([x, y, z]: Vec): Vec => { const r = Math.hypot(x, y, z); return [x / r, y / r, z / r] }
export const angleBetween = (a: Vec, b: Vec) => (Math.acos(Math.min(1, Math.max(-1, dot(a, b)))) * 180) / Math.PI

/** A group of electrons round the central atom: a bond, or a lone pair */
export interface Domain { lone: boolean; at: Vec }

/**
 * Two groups repel as push / distance^power, looked up by how many of the two are lone pairs. Lone pairs are more
 * spread out, so their push reaches further. Fitted so that every molecule here bends the way it really does:
 * with one power for all, SF4 opens past 120 degrees instead of closing to 102.
 */
const PUSH = [1, 1, 7]
const POWER = [5.2, 3, 6.5]

const couple = (a: Domain, b: Domain) => Number(a.lone) + Number(b.lone)
const distance2 = (a: Vec, b: Vec) => Math.max(1e-3, 2 - 2 * dot(a, b))

/** Total repulsion between all groups */
export function repulsion(d: Domain[]): number {
  let sum = 0
  for (let i = 0; i < d.length; i++) for (let j = i + 1; j < d.length; j++) {
    const k = couple(d[i], d[j])
    sum += PUSH[k] / distance2(d[i].at, d[j].at) ** (POWER[k] / 2)
  }
  return sum
}

/** Every group slides along the sphere, away from the others. Forces are relative to the strongest, so `rate` sets the pace. */
export function relax(d: Domain[], rate: number): Domain[] {
  const strength = (a: Domain, b: Domain) => {
    const k = couple(a, b)
    return (PUSH[k] * POWER[k]) / distance2(a.at, b.at) ** (POWER[k] / 2 + 1)
  }
  const strongest = Math.max(...d.flatMap((a, i) => d.slice(i + 1).map((b) => strength(a, b))))
  return d.map((a, i) => {
    const f: Vec = [0, 0, 0]
    d.forEach((b, j) => {
      if (i === j) return
      const s = strength(a, b) / strongest
      for (let k = 0; k < 3; k++) f[k] += s * (a.at[k] - b.at[k])
    })
    const out = dot(f, a.at)
    return { ...a, at: unit(a.at.map((v, k) => v + rate * (f[k] - out * v)) as Vec) }
  })
}

function scatter(bonds: number, lone: number, seed: number): Domain[] {
  let s = seed * 7919 + 13
  const rng = () => ((s = (s * 48271) % 2147483647) / 2147483647) * 2 - 1
  return Array.from({ length: bonds + lone }, (_, i) => ({ lone: i >= bonds, at: unit([rng(), rng(), rng()]) }))
}
const settle = (d: Domain[]) => { for (let i = 0; i < 1200; i++) d = relax(d, 0.1); return d }

/** A scattered start that rolls down to the lowest repulsion rather than a shallower dip, and where it ends up. */
export function arrange(bonds: number, lone: number): { start: Domain[]; end: Domain[] } {
  let best = { start: scatter(bonds, lone, 1), end: [] as Domain[], energy: Infinity }
  for (let seed = 1; seed <= 10; seed++) {
    const start = scatter(bonds, lone, seed)
    const end = settle(start)
    const energy = repulsion(end)
    if (energy < best.energy - 1e-6) best = { start, end, energy }
  }
  return best
}

/** Every angle between two bonds, smallest first */
export function bondAngles(d: Domain[]): number[] {
  const bonds = d.filter((x) => !x.lone)
  return bonds.flatMap((a, i) => bonds.slice(i + 1).map((b) => angleBetween(a.at, b.at))).sort((a, b) => a - b)
}

const SHAPES: Record<string, string> = {
  '2,0': 'linear', '3,0': 'trigonal planar', '2,1': 'bent', '4,0': 'tetrahedral', '3,1': 'trigonal pyramid', '2,2': 'bent',
  '5,0': 'trigonal bipyramid', '4,1': 'seesaw', '3,2': 'T-shaped', '2,3': 'linear', '6,0': 'octahedral', '5,1': 'square pyramid', '4,2': 'square planar',
}
export const shapeName = (bonds: number, lone: number) => SHAPES[`${bonds},${lone}`]

/** Pauling electronegativity, covalent radius in pm, and a display colour */
export const ELEMENTS = {
  H: { chi: 2.2, r: 31, color: '#f2f5ff' }, B: { chi: 2.04, r: 84, color: '#ffb59e' }, C: { chi: 2.55, r: 76, color: '#7d8699' }, N: { chi: 3.04, r: 71, color: '#5a7dff' },
  O: { chi: 3.44, r: 66, color: '#ff5f6d' }, F: { chi: 3.98, r: 57, color: '#8df06a' }, P: { chi: 2.19, r: 107, color: '#ff9a3d' }, S: { chi: 2.58, r: 105, color: '#ffd94d' },
  Cl: { chi: 3.16, r: 102, color: '#35e0a1' }, Br: { chi: 2.96, r: 120, color: '#c0573f' }, Xe: { chi: 2.6, r: 140, color: '#4db5d6' },
} as const
export type Element = keyof typeof ELEMENTS

export interface Molecule {
  formula: string
  name: string
  centre: Element
  outer: Element[]
  lone: number
  /** Measured angles, and dipole moment in debye */
  angles: string
  dipole: number
  double?: boolean
}
const m = (formula: string, name: string, centre: Element, outer: Element[], lone: number, angles: string, dipole: number, double = false): Molecule =>
  ({ formula, name, centre, outer, lone, angles, dipole, double })

/** Measured values, rounded, from the CRC Handbook and NIST CCCBDB */
export const MOLECULES: Molecule[] = [
  m('H₂O', 'Water', 'O', ['H', 'H'], 2, '104.5°', 1.85),
  m('NH₃', 'Ammonia', 'N', ['H', 'H', 'H'], 1, '106.7°', 1.47),
  m('CH₄', 'Methane', 'C', ['H', 'H', 'H', 'H'], 0, '109.5°', 0),
  m('CH₃Cl', 'Chloromethane', 'C', ['Cl', 'H', 'H', 'H'], 0, '108° and 110°', 1.9),
  m('CO₂', 'Carbon dioxide', 'C', ['O', 'O'], 0, '180°', 0, true),
  m('BF₃', 'Boron trifluoride', 'B', ['F', 'F', 'F'], 0, '120°', 0),
  m('SO₂', 'Sulfur dioxide', 'S', ['O', 'O'], 1, '119.3°', 1.63, true),
  m('PCl₅', 'Phosphorus pentachloride', 'P', ['Cl', 'Cl', 'Cl', 'Cl', 'Cl'], 0, '90° and 120°', 0),
  m('SF₄', 'Sulfur tetrafluoride', 'S', ['F', 'F', 'F', 'F'], 1, '87°, 102° and 173°', 0.63),
  m('ClF₃', 'Chlorine trifluoride', 'Cl', ['F', 'F', 'F'], 2, '87.5°', 0.55),
  m('XeF₂', 'Xenon difluoride', 'Xe', ['F', 'F'], 3, '180°', 0),
  m('SF₆', 'Sulfur hexafluoride', 'S', ['F', 'F', 'F', 'F', 'F', 'F'], 0, '90°', 0),
  m('BrF₅', 'Bromine pentafluoride', 'Br', ['F', 'F', 'F', 'F', 'F'], 1, '85°', 1.51),
  m('XeF₄', 'Xenon tetrafluoride', 'Xe', ['F', 'F', 'F', 'F'], 2, '90°', 0),
]

/** Sum of the pulls on the electrons: towards the greedier atom along each bond, and out along each lone pair. Zero means nonpolar. */
export function pull(d: Domain[], centre: Element, outer: Element[]): Vec {
  const sum: Vec = [0, 0, 0]
  let bond = 0
  for (const g of d) {
    const s = g.lone ? 0.6 : ELEMENTS[outer[bond++]].chi - ELEMENTS[centre].chi
    for (let k = 0; k < 3; k++) sum[k] += s * g.at[k]
  }
  return sum
}
