const H = 6.62607015e-34
const C = 299792458
const K = 1.380649e-23
export const SIGMA = 5.670374419e-8 // W/(m^2 K^4)
export const WIEN = 2.897771955e6 // nm K

/** h c / (lambda k T) */
const ratio = (nm: number, T: number) => (H * C) / (nm * 1e-9 * K * T)

/** Spectral radiance in kW per m^2, per steradian, per nm of wavelength */
export const planck = (nm: number, T: number) => ((2 * H * C * C) / (nm * 1e-9) ** 5 / Math.expm1(ratio(nm, T))) * 1e-12
/** The classical prediction, in the same units */
export const rayleighJeans = (nm: number, T: number) => ((2 * C * K * T) / (nm * 1e-9) ** 4) * 1e-12
export const peakWavelength = (T: number) => WIEN / T

/** Share of the total power at wavelengths shorter than nm */
export function fractionBelow(nm: number, T: number): number {
  const x = ratio(nm, T)
  let sum = 0
  for (let n = 1; n <= 60; n++) sum += (Math.exp(-n * x) / n) * (x ** 3 + (3 * x * x) / n + (6 * x) / n ** 2 + 6 / n ** 3)
  return (15 / Math.PI ** 4) * sum
}

/** Wavelength of a randomly chosen photon: photon energies x = E/kT follow x^2 / (e^x - 1). */
export function randomPhoton(T: number, rng: () => number = Math.random): number {
  // e^-x x^2 / (1 - e^-x) is a sum over n of x^2 e^-nx, each a gamma distribution with weight 1/n^3
  let pick = rng() * 1.2020569
  let n = 1
  while ((pick -= 1 / n ** 3) > 0 && n < 100) n++
  const x = -Math.log((1 - rng()) * (1 - rng()) * (1 - rng())) / n
  return (H * C) / (x * K * T) / 1e-9
}

const lobe = (nm: number, mid: number, below: number, above: number) => Math.exp(-0.5 * ((nm - mid) / (nm < mid ? below : above)) ** 2)
/** CIE 1931 eye response, from the fits of Wyman, Sloan and Shirley (2013) */
const eye = (nm: number): [number, number, number] => [
  1.056 * lobe(nm, 599.8, 37.9, 31) + 0.362 * lobe(nm, 442, 16, 26.7) - 0.065 * lobe(nm, 501.1, 20.4, 26.2),
  0.821 * lobe(nm, 568.8, 46.9, 40.5) + 0.286 * lobe(nm, 530.9, 16.3, 31.1),
  1.217 * lobe(nm, 437, 11.8, 36) + 0.681 * lobe(nm, 459, 26, 13.8),
]

export type Rgb = [r: number, g: number, b: number]

/** XYZ to sRGB 0-255 at full brightness. Colours a screen cannot show are clipped. */
function toRgb([X, Y, Z]: [number, number, number]): Rgb {
  const lin = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z].map((v) => Math.max(0, v))
  const top = Math.max(...lin) || 1
  return lin.map((v) => {
    const u = v / top
    return Math.round(255 * (u <= 0.0031308 ? 12.92 * u : 1.055 * u ** (1 / 2.4) - 0.055))
  }) as Rgb
}

/** The colour of a glowing object, at full brightness */
export function glowColor(T: number): Rgb {
  const xyz: [number, number, number] = [0, 0, 0]
  for (let nm = 380; nm <= 780; nm += 5) {
    const power = planck(nm, T)
    eye(nm).forEach((v, i) => { xyz[i] += v * power })
  }
  return toRgb(xyz)
}

/** The colour of a single visible wavelength. Hue barely changes beyond 420 and 650 nm. */
export const spectralColor = (nm: number): Rgb => toRgb(eye(Math.min(650, Math.max(420, nm))))
/** 1 in the middle of the visible range, falling to 0 at its ends */
export const visibility = (nm: number) => Math.max(0, Math.min(1, (nm - 375) / 45, (755 - nm) / 65))
export const css = ([r, g, b]: Rgb, alpha = 1) => `rgba(${r},${g},${b},${alpha})`
