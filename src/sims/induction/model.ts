const MU0 = 4e-7 * Math.PI

/** SI units throughout. The magnet is a dipole of `moment` A·m² sliding along the coil's axis. */
export interface Coil { turns: number; radius: number; length: number; resistance: number }

/** Flux through all turns, in webers, with the magnet's centre z metres from the coil's centre. */
export function fluxLinkage(c: Coil, moment: number, z: number) {
  const end = (u: number) => u / Math.hypot(c.radius, u)
  return ((MU0 * moment * c.turns) / (2 * c.length)) * (end(z + c.length / 2) - end(z - c.length / 2))
}

/** How fast the flux changes as the magnet moves, in Wb/m. */
export function fluxSlope(c: Coil, moment: number, z: number) {
  const end = (u: number) => c.radius ** 2 / Math.hypot(c.radius, u) ** 3
  return ((MU0 * moment * c.turns) / (2 * c.length)) * (end(z + c.length / 2) - end(z - c.length / 2))
}

export interface Induced {
  /** Volts. Positive drives a current whose own field points along +z. */
  emf: number
  /** Amps */
  current: number
  /** Newtons on the magnet, along z */
  force: number
}

/** Faraday's law with a resistive coil. The minus sign is Lenz's law. */
export function induce(c: Coil, moment: number, z: number, v: number): Induced {
  const slope = fluxSlope(c, moment, z)
  const emf = -slope * v
  const current = emf / c.resistance
  return { emf, current, force: current * slope }
}

/** Follow a target like a critically damped spring, so a hand-dragged magnet has a real velocity. */
export function follow(z: number, v: number, target: number, h: number, rate = 16): [number, number] {
  const next = v + h * (rate * rate * (target - z) - 2 * rate * v)
  return [z + h * next, next]
}
