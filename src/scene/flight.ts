const RHO = Math.SQRT2

/**
 * The smoothest way to move a camera between two places and distances: it backs out just far enough to
 * see both. From van Wijk & Nuij, "Smooth and efficient zooming and panning" (2003).
 * `gap` is how far apart the targets are; `d0` and `d1` are the camera distances.
 */
export function flightPath(gap: number, d0: number, d1: number) {
  if (gap < 1e-4) {
    const s = Math.log(d1 / d0) / RHO
    return { length: Math.abs(s), at: (t: number) => ({ along: t, distance: d0 * Math.exp(RHO * t * s) }) }
  }
  const b0 = (d1 * d1 - d0 * d0 + 4 * gap * gap) / (4 * d0 * gap)
  const b1 = (d1 * d1 - d0 * d0 - 4 * gap * gap) / (4 * d1 * gap)
  // -asinh(b) is ln(sqrt(b² + 1) - b) without the loss of precision
  const r0 = -Math.asinh(b0)
  const s = (-Math.asinh(b1) - r0) / RHO
  return {
    length: s,
    at(t: number) {
      const r = RHO * t * s + r0
      return {
        along: (d0 / (2 * gap)) * (Math.cosh(r0) * Math.tanh(r) - Math.sinh(r0)),
        distance: (d0 * Math.cosh(r0)) / Math.cosh(r),
      }
    },
  }
}

export type FlightPath = ReturnType<typeof flightPath>

/** Seconds for a flight: long hops take longer, but never drag. */
export const flightTime = (path: FlightPath) => Math.min(2.1, 0.85 + path.length * 0.3)

export const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)
export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
export const smoothstep = (lo: number, hi: number, v: number) => {
  const t = clamp((v - lo) / (hi - lo), 0, 1)
  return t * t * (3 - 2 * t)
}
