/** Masses, luminosities and radii in solar units, temperatures in kelvin, times in millions of years. */
const T_SUN = 5772
export const UNIVERSE_AGE = 13800
/** Heaviest star that ends as a white dwarf */
export const SUPERNOVA_MASS = 8

export interface Star { T: number; L: number }

/** From L = 4 pi R^2 sigma T^4 */
export const radius = ({ T, L }: Star) => Math.sqrt(L) * (T_SUN / T) ** 2

/** A newborn star, from the fits of Tout et al. (1996) for solar composition */
export function newborn(M: number): Star {
  const L = (0.3970417 * M ** 5.5 + 8.527626 * M ** 11) /
    (0.00025546 + M ** 3 + 5.432889 * M ** 5 + 5.563579 * M ** 7 + 0.7886606 * M ** 8 + 0.00586685 * M ** 9.5)
  const R = (1.715359 * M ** 2.5 + 6.597788 * M ** 6.5 + 10.08855 * M ** 11 + 1.012495 * M ** 19 + 0.07490166 * M ** 19.5) /
    (0.01077422 + 3.082234 * M ** 2 + 17.84778 * M ** 8.5 + M ** 18.5 + 0.00022582 * M ** 19.5)
  return { T: T_SUN * (L / (R * R)) ** 0.25, L }
}

/** Time to reach the foot of the giant branch, from Hurley et al. (2000) for solar composition */
export const giantAge = (M: number) =>
  (1593.89 + 2706.708 * M ** 4 + 146.6143 * M ** 5.5 + M ** 7) / (0.0414196 * M ** 2 + 0.3426349 * M ** 7)

/** White dwarf left by a star of mass M (Kalirai et al. 2008) */
export const whiteDwarfMass = (M: number) => 0.109 * M + 0.394
/** Nauenberg's zero-temperature mass-radius relation */
export const whiteDwarfRadius = (m: number) => 0.01125 * Math.sqrt((m / 1.44) ** (-2 / 3) - (m / 1.44) ** (2 / 3))

export type Stage = 'Main sequence' | 'Subgiant' | 'Red giant' | 'Helium burning' | 'Second giant climb' | 'Planetary nebula' | 'White dwarf' | 'Swelling' | 'Red supergiant'
type Row = [age: number, T: number, L: number]

/**
 * Rounded turning points of published evolution tracks. Ages are in units of giantAge. The first two rows
 * are relative to the newborn star. Between masses we interpolate, so tracks are approximate.
 */
const LOW: { mass: number; rows: Row[] }[] = [
  { mass: 1, rows: [[0.395, 1.024, 1.432], [0.87, 1.03, 2.7], [1, 4900, 2.6], [1.055, 3000, 2500], [1.056, 4700, 50], [1.06, 4750, 48], [1.0655, 4500, 110], [1.068, 3100, 3500], [1.06801, 1e5, 2500]] },
  { mass: 2.5, rows: [[0.45, 0.95, 1.35], [0.93, 0.78, 1.9], [1, 5000, 45], [1.01, 4500, 180], [1.02, 5000, 60], [1.15, 5050, 75], [1.3, 4900, 110], [1.33, 3100, 8000], [1.33001, 1.1e5, 7000]] },
  { mass: 5, rows: [[0.45, 0.94, 1.3], [0.95, 0.78, 1.8], [1, 4900, 560], [1.003, 4350, 1100], [1.006, 4600, 700], [1.1, 6800, 1000], [1.2, 4700, 1400], [1.21, 3200, 25000], [1.21001, 1.3e5, 20000]] },
  { mass: 8, rows: [[0.45, 0.94, 1.3], [0.97, 0.8, 1.9], [1, 4500, 4500], [1.002, 3900, 9000], [1.005, 4200, 6500], [1.06, 9500, 9500], [1.12, 4300, 12000], [1.13, 3300, 60000], [1.13001, 1.5e5, 50000]] },
]
const LOW_STAGES: Stage[] = ['Main sequence', 'Main sequence', 'Subgiant', 'Red giant', 'Helium burning', 'Helium burning', 'Helium burning', 'Second giant climb', 'Planetary nebula', 'White dwarf', 'White dwarf']
const HIGH: { mass: number; rows: Row[] }[] = [
  { mass: 8, rows: [[0.45, 0.94, 1.3], [0.97, 0.8, 1.9], [1, 4300, 5500], [1.08, 3900, 15000], [1.13, 3500, 50000]] },
  { mass: 15, rows: [[0.45, 0.94, 1.35], [0.98, 0.8, 2.2], [1, 3900, 50000], [1.06, 3700, 75000], [1.1, 3500, 95000]] },
  { mass: 25, rows: [[0.45, 0.92, 1.4], [0.98, 0.74, 2.1], [1, 3950, 2e5], [1.05, 3750, 2.5e5], [1.09, 3600, 3e5]] },
]
const HIGH_STAGES: Stage[] = ['Main sequence', 'Main sequence', 'Swelling', 'Red supergiant', 'Red supergiant']

export interface TrackPoint extends Star {
  /** Million years since birth */
  age: number
  /** What the star was doing on the way to this point */
  stage: Stage
}

/** Turning points of a star's life. Stars too light to have aged past the main sequence stop at the age of the universe. */
export function track(M: number): TrackPoint[] {
  const start = newborn(M)
  const table = M < SUPERNOVA_MASS ? LOW : HIGH
  const stages = M < SUPERNOVA_MASS ? LOW_STAGES : HIGH_STAGES
  const hi = Math.max(1, table.findIndex((r) => r.mass >= M))
  const [a, b] = [table[hi - 1], table[hi]]
  const f = Math.max(0, Math.log(M / a.mass) / Math.log(b.mass / a.mass))
  const mix = (x: number, y: number) => x * (y / x) ** f
  const points: TrackPoint[] = [{ age: 0, ...start, stage: 'Main sequence' }]
  a.rows.forEach((row, i) => {
    const relative = i < 2
    points.push({
      age: mix(row[0], b.rows[i][0]) * giantAge(M),
      T: mix(row[1], b.rows[i][1]) * (relative ? start.T : 1),
      L: mix(row[2], b.rows[i][2]) * (relative ? start.L : 1),
      stage: stages[i],
    })
  })
  if (points[2].age > UNIVERSE_AGE) {
    const i = points.findIndex((p) => p.age > UNIVERSE_AGE)
    return [...points.slice(0, i), { ...between(points[i - 1], points[i], (UNIVERSE_AGE - points[i - 1].age) / (points[i].age - points[i - 1].age)) }]
  }
  if (M < SUPERNOVA_MASS) {
    const R = whiteDwarfRadius(whiteDwarfMass(M))
    const end = points[points.length - 1].age
    for (const [T, cooling] of [[30000, 10], [7000, 1800]]) points.push({ age: end + cooling, T, L: R * R * (T / T_SUN) ** 4, stage: 'White dwarf' })
  }
  return points
}

/** Straight line in log T and log L */
export const between = (a: TrackPoint, b: TrackPoint, f: number): TrackPoint => ({
  age: a.age + (b.age - a.age) * f, T: a.T * (b.T / a.T) ** f, L: a.L * (b.L / a.L) ** f, stage: b.stage,
})

/** Viewing time given to each stretch, so that brief stages can be seen */
const PACE: Record<Stage, number> = {
  'Main sequence': 2.2, Subgiant: 1.4, 'Red giant': 1.8, 'Helium burning': 0.9, 'Second giant climb': 1.6, 'Planetary nebula': 1.2, 'White dwarf': 1.3, Swelling: 1.8, 'Red supergiant': 1.4,
}

/** The star a fraction `f` of the way through the film of its life */
export function starAt(points: TrackPoint[], f: number): TrackPoint {
  const lengths = points.slice(1).map((p) => PACE[p.stage])
  let left = f * lengths.reduce((a, b) => a + b)
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i]) return between(points[i], points[i + 1], left / lengths[i])
    left -= lengths[i]
  }
  return points[points.length - 1]
}
/** Seconds the film takes */
export const filmLength = (points: TrackPoint[]) => points.slice(1).reduce((s, p) => s + PACE[p.stage], 0)
