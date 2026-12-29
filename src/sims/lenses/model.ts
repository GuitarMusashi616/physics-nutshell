/** Lengths in cm. The lens is at x = 0 and light travels towards +x. */
export type Vec = readonly [number, number]

export interface Image {
  /** Distance past the lens. Negative means on the same side as the object. Infinity when none forms. */
  distance: number
  /** Height divided by object height. Negative means upside down. */
  magnification: number
}

/** Thin lens: 1/object + 1/image = 1/f. f is negative for a diverging lens. */
export function image(object: number, f: number): Image {
  if (Math.abs(object - f) < 1e-9) return { distance: Infinity, magnification: Infinity }
  const distance = (object * f) / (object - f)
  return { distance, magnification: -distance / object }
}

/** Slope of a ray after the lens, given its slope before and the height where it crosses. */
export const bend = (slope: number, height: number, f: number) => slope - height / f

/** A ray from the object's tip through the lens at a given height. */
export function ray(object: number, tip: number, height: number, f: number): { before: number; after: number } {
  const before = (height - tip) / object
  return { before, after: bend(before, height, f) }
}

/** Heights at which the three textbook rays cross the lens. The last is null when it would run along the lens. */
export const principalHeights = (object: number, tip: number, f: number): { parallel: number; centre: number; focal: number | null } => ({
  parallel: tip,
  centre: 0,
  focal: Math.abs(object - f) < 0.05 ? null : (-tip * f) / (object - f),
})
