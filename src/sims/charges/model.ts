/** Positions in cm, charge in nC. */
export interface Charge { x: number; y: number; q: number }
export type Vec = readonly [number, number]

/** Coulomb constant for nC and cm: volts for q / r */
const K_VOLT = 898.755
/** and kilovolts per metre for q / r² */
const K_FIELD = 89.8755

/** Volts, zero far away. */
export const potential = (charges: Charge[], x: number, y: number) =>
  charges.reduce((v, c) => v + (K_VOLT * c.q) / Math.max(1e-6, Math.hypot(x - c.x, y - c.y)), 0)

/** Field in kV/m. */
export function field(charges: Charge[], x: number, y: number): Vec {
  let ex = 0
  let ey = 0
  for (const c of charges) {
    const dx = x - c.x
    const dy = y - c.y
    const r3 = Math.max(1e-9, Math.hypot(dx, dy) ** 3)
    ex += (K_FIELD * c.q * dx) / r3
    ey += (K_FIELD * c.q * dy) / r3
  }
  return [ex, ey]
}

/** Work in microjoules to bring the charges in from far away. */
export function assemblyEnergy(charges: Charge[]) {
  let u = 0
  charges.forEach((a, i) => charges.slice(i + 1).forEach((b) => { u += (K_VOLT * a.q * b.q) / Math.hypot(a.x - b.x, a.y - b.y) }))
  return u / 1000
}

const START = 0.25

/** One field line, stepped at a length that grows away from the charges. `end` is the charge it runs into, or -1. */
export function fieldLine(charges: Charge[], from: Vec, sign: 1 | -1, reach: number): { points: Vec[]; end: number } {
  const dir = (x: number, y: number): Vec => {
    const [ex, ey] = field(charges, x, y)
    const m = Math.hypot(ex, ey) || 1
    return [(sign * ex) / m, (sign * ey) / m]
  }
  let [x, y] = from
  const points: Vec[] = [from]
  for (let i = 0; i < 1500; i++) {
    let closest = Infinity
    let end = -1
    charges.forEach((c, j) => {
      const d = Math.hypot(x - c.x, y - c.y)
      if (d < closest) { closest = d; end = j }
    })
    if (i > 3 && closest < START * 0.9 && charges[end].q * sign < 0) return { points: [...points, [charges[end].x, charges[end].y]], end }
    if (Math.abs(x) > reach || Math.abs(y) > reach) break
    const h = Math.min(0.5, Math.max(0.03, closest * 0.12))
    const a = dir(x, y)
    const b = dir(x + (h / 2) * a[0], y + (h / 2) * a[1])
    const c = dir(x + (h / 2) * b[0], y + (h / 2) * b[1])
    const d = dir(x + h * c[0], y + h * c[1])
    x += (h / 6) * (a[0] + 2 * b[0] + 2 * c[0] + d[0])
    y += (h / 6) * (a[1] + 2 * b[1] + 2 * c[1] + d[1])
    points.push([x, y])
  }
  return { points, end: -1 }
}

/**
 * Field lines, all running from + to −, with `perNano` lines per nC. Lines leave the stronger sign
 * first. Charges of the other sign that did not receive their share get more, in their widest gaps.
 */
export function fieldLines(charges: Charge[], perNano: number, reach: number): Vec[][] {
  const net = charges.reduce((s, c) => s + c.q, 0)
  const lead: 1 | -1 = net >= 0 ? 1 : -1
  const lines: Vec[][] = []
  const arrivals = charges.map(() => [] as number[])
  const share = (c: Charge) => Math.round(Math.abs(c.q) * perNano)
  const shoot = (c: Charge, angle: number, sign: 1 | -1) => {
    const start: Vec = [c.x + START * Math.cos(angle), c.y + START * Math.sin(angle)]
    const { points, end } = fieldLine(charges, start, sign, reach)
    lines.push(sign > 0 ? points : points.toReversed())
    if (end >= 0) {
      const p = points[points.length - 2]
      arrivals[end].push(Math.atan2(p[1] - charges[end].y, p[0] - charges[end].x))
    }
  }
  for (const c of charges) if (c.q * lead > 0) for (let i = 0; i < share(c); i++) shoot(c, (2 * Math.PI * (i + 0.5)) / share(c), lead)
  charges.forEach((c, j) => {
    if (c.q * lead >= 0) return
    for (const angle of fillGaps(arrivals[j], share(c) - arrivals[j].length)) shoot(c, angle, -lead as 1 | -1)
  })
  return lines
}

/** `count` new angles spread as evenly as the ones already taken allow. */
function fillGaps(taken: number[], count: number): number[] {
  if (count <= 0) return []
  if (!taken.length) return Array.from({ length: count }, (_, i) => (2 * Math.PI * (i + 0.5)) / count)
  const sorted = [...taken].sort((a, b) => a - b)
  const gaps = sorted.map((from, i) => ({ from, width: (sorted[i + 1] ?? sorted[0] + 2 * Math.PI) - from, extra: 0 }))
  for (let i = 0; i < count; i++) gaps.reduce((a, b) => (b.width / (b.extra + 1) > a.width / (a.extra + 1) ? b : a)).extra++
  return gaps.flatMap((g) => Array.from({ length: g.extra }, (_, i) => g.from + (g.width * (i + 1)) / (g.extra + 1)))
}

/** Marching squares: line segments [x1, y1, x2, y2] in grid cells where the values cross `level`. */
export function contour(values: Float32Array, cols: number, rows: number, level: number): number[][] {
  const out: number[][] = []
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
    const n = j * cols + i
    const [a, b, c, d] = [values[n] - level, values[n + 1] - level, values[n + cols + 1] - level, values[n + cols] - level]
    const cuts: number[] = []
    if (a > 0 !== b > 0) cuts.push(i + a / (a - b), j)
    if (b > 0 !== c > 0) cuts.push(i + 1, j + b / (b - c))
    if (c > 0 !== d > 0) cuts.push(i + d / (d - c), j + 1)
    if (d > 0 !== a > 0) cuts.push(i, j + a / (a - d))
    for (let k = 0; k + 3 < cuts.length; k += 4) out.push(cuts.slice(k, k + 4))
  }
  return out
}
