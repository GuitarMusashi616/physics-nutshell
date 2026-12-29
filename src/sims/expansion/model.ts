/** Densities today as fractions of the critical density. `H0` in km/s per megaparsec. */
export interface Universe { matter: number; radiation: number; dark: number; H0: number }

/** 1/H0 in billions of years */
export const hubbleTime = (H0: number) => 977.792 / H0
export const curvature = ({ matter, radiation, dark }: Universe) => 1 - matter - radiation - dark

export interface History {
  /** Billions of years from today, increasing */
  t: number[]
  /** Scale factor, 1 today */
  a: number[]
  /** Hubble rate in units of H0 */
  H: number[]
  /** Distance light covers from each moment until today, measured in today's billions of light years */
  reach: number[]
  /** Time of the big bang, or null if this universe never had one */
  bang: number | null
  /** Time of the final collapse, or null if there is none in sight */
  crunch: number | null
}

/** Friedmann's acceleration equation, in units of the Hubble time */
const accel = (a: number, u: Universe) => u.dark * a - u.matter / (2 * a * a) - u.radiation / a ** 3

const A_MIN = 1e-4
const A_MAX = 30

/** RK4 from today in one direction, with steps that shrink where the universe changes quickly. */
function run(u: Universe, direction: 1 | -1, limit: number) {
  const out = [{ t: 0, a: 1, v: 1 }]
  let { t, a, v } = out[0]
  while (Math.abs(t) < limit && a > A_MIN && a < A_MAX) {
    const h = direction * Math.min(0.02, 0.008 * Math.min(a / Math.max(1e-9, Math.abs(v)), Math.sqrt(a / Math.max(1e-9, Math.abs(accel(a, u))))))
    const [a1, v1] = [v, accel(a, u)]
    const [a2, v2] = [v + (h * v1) / 2, accel(a + (h * a1) / 2, u)]
    const [a3, v3] = [v + (h * v2) / 2, accel(a + (h * a2) / 2, u)]
    const [a4, v4] = [v + h * v3, accel(a + h * a3, u)]
    a += (h * (a1 + 2 * a2 + 2 * a3 + a4)) / 6
    v += (h * (v1 + 2 * v2 + 2 * v3 + v4)) / 6
    t += h
    out.push({ t, a, v })
  }
  return { out, collapsed: a <= A_MIN }
}

export function history(u: Universe): History {
  const T = hubbleTime(u.H0)
  const past = run(u, -1, 8)
  const future = run(u, 1, 5)
  const all = [...past.out.slice(1).reverse(), ...future.out]
  const today = past.out.length - 1
  const reach = new Array<number>(all.length).fill(0)
  const leg = (i: number) => (T * (all[i + 1].t - all[i].t) * (1 / all[i].a + 1 / all[i + 1].a)) / 2
  for (let i = today - 1; i >= 0; i--) reach[i] = reach[i + 1] + leg(i)
  for (let i = today; i < all.length - 1; i++) reach[i + 1] = reach[i] - leg(i)
  return {
    t: all.map((p) => p.t * T), a: all.map((p) => p.a), H: all.map((p) => p.v / p.a), reach,
    bang: past.collapsed ? all[0].t * T : null,
    crunch: future.collapsed ? all[all.length - 1].t * T : null,
  }
}

/** Values at time t, by interpolation */
export function at(h: History, t: number) {
  let [lo, hi] = [0, h.t.length - 1]
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (h.t[mid] <= t) lo = mid; else hi = mid }
  const f = Math.min(1, Math.max(0, (t - h.t[lo]) / (h.t[hi] - h.t[lo])))
  const mix = (v: number[]) => v[lo] + (v[hi] - v[lo]) * f
  return { a: mix(h.a), H: mix(h.H), reach: mix(h.reach) }
}
