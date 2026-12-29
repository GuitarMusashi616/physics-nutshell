/** A + B <-> C. Concentrations in mol/L, time in s, energies in kJ/mol. */
const R = 0.00831446 // kJ/(mol K)
/** Both rate constants are quoted at this temperature */
const T_REF = 300
const K_REF = 4 // L/mol at T_REF
const KF_REF = 0.35 // L/(mol s) at T_REF with EA_REF
const EA_REF = 40

export interface Conditions { T: number; Ea: number; dH: number }
export type Mix = [a: number, b: number, c: number]

/** Arrhenius: k = A exp(-Ea / RT), with A fixed so that Ea = 40 gives 0.35 L/(mol s) at 300 K */
export const forwardK = ({ T, Ea }: Conditions) => KF_REF * Math.exp(EA_REF / (R * T_REF) - Ea / (R * T))
/** van 't Hoff: ln K shifts by -dH/R (1/T - 1/Tref) */
export const equilibriumK = ({ T, dH }: Conditions) => K_REF * Math.exp((-dH / R) * (1 / T - 1 / T_REF))
/** Detailed balance fixes the reverse rate constant */
export const reverseK = (c: Conditions) => forwardK(c) / equilibriumK(c)

export const rates = ([a, b, c]: Mix, cond: Conditions) => ({ forward: forwardK(cond) * a * b, reverse: reverseK(cond) * c })
export const quotient = ([a, b, c]: Mix) => c / (a * b)

/** One RK4 step of d[C]/dt = kf[A][B] - kr[C], split so that stiff conditions stay stable. */
export function react(mix: Mix, cond: Conditions, dt: number): Mix {
  const kf = forwardK(cond)
  const kr = reverseK(cond)
  const n = Math.max(1, Math.ceil(dt * (kf * (mix[0] + mix[1] + 2 * mix[2]) + kr) * 2))
  const h = dt / n
  let [a, b, c] = mix
  const f = (x: number) => kf * (a - x) * (b - x) - kr * (c + x)
  for (let i = 0; i < n; i++) {
    const k1 = f(0)
    const k2 = f((h * k1) / 2)
    const k3 = f((h * k2) / 2)
    const k4 = f(h * k3)
    const x = (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6
    a -= x; b -= x; c += x
  }
  return [a, b, c]
}

/** Solves K = (c + x) / ((a - x)(b - x)) for the extent x that keeps every concentration positive. */
export function equilibrium([a, b, c]: Mix, cond: Conditions): Mix {
  const K = equilibriumK(cond)
  const p = K * (a + b) + 1
  const x = (2 * (K * a * b - c)) / (p + Math.sqrt(p * p - 4 * K * (K * a * b - c)))
  return [a - x, b - x, c + x]
}

/** Fraction of collisions with energy above Ea along the line of centres */
export const activeFraction = ({ T, Ea }: Conditions) => Math.exp(-Ea / (R * T))
