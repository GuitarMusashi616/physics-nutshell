/** Units where c = 1: x in light years, t in years. */
export interface Event { t: number; x: number }

export const gamma = (beta: number) => 1 / Math.sqrt(1 - beta * beta)

/** Coordinates of the same event for someone moving at `beta` */
export const boost = ({ t, x }: Event, beta: number): Event => ({ t: gamma(beta) * (t - beta * x), x: gamma(beta) * (x - beta * t) })

/** t^2 - x^2 between two events. The same for everyone. */
export const interval = (a: Event, b: Event) => (b.t - a.t) ** 2 - (b.x - a.x) ** 2

export type Relation = 'timelike' | 'lightlike' | 'spacelike'
export function relation(a: Event, b: Event): Relation {
  const s2 = interval(a, b)
  return Math.abs(s2) < 1e-9 ? 'lightlike' : s2 > 0 ? 'timelike' : 'spacelike'
}

/** Time on a clock carried along straight legs between these events */
export const properTime = (path: Event[]) => path.slice(1).reduce((sum, e, i) => sum + Math.sqrt(Math.max(0, interval(path[i], e))), 0)

/** Leaves at `beta`, turns round halfway, and is home after T years on Earth */
export const twinPath = (beta: number, T: number): Event[] => [{ t: 0, x: 0 }, { t: T / 2, x: (beta * T) / 2 }, { t: T, x: 0 }]

/** Where the traveller is when their own clock reads tau */
export function alongPath(path: Event[], tau: number): Event {
  for (let i = 1; i < path.length; i++) {
    const leg = properTime([path[i - 1], path[i]])
    if (tau <= leg) {
      const f = tau / leg
      return { t: path[i - 1].t + f * (path[i].t - path[i - 1].t), x: path[i - 1].x + f * (path[i].x - path[i - 1].x) }
    }
    tau -= leg
  }
  return path[path.length - 1]
}
