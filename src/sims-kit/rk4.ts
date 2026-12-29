/** One classic fourth-order Runge-Kutta step of y' = f(y). */
export function rk4(y: number[], h: number, f: (y: number[]) => number[]): number[] {
  const k1 = f(y)
  const k2 = f(y.map((v, i) => v + (h / 2) * k1[i]))
  const k3 = f(y.map((v, i) => v + (h / 2) * k2[i]))
  const k4 = f(y.map((v, i) => v + h * k3[i]))
  return y.map((v, i) => v + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]))
}
