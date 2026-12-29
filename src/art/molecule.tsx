import { SphereGeometry } from 'three'
import { Turn, dots, Dots, gloss, glow, merge, paint, rod, v3 } from './shared/matter'

// Caffeine, C8H10N4O2. Coordinates in angstroms from its 3D structure (PubChem CID 2519); standard CPK colours.
const ATOMS: [keyof typeof ELEMENTS, number, number, number][] = [
  ['O', 0.47, 2.5688, 0], ['O', -3.1271, -0.4436, 0], ['N', -0.9686, -1.3125, 0], ['N', 2.2182, 0.1412, 0],
  ['N', -1.3477, 1.0797, 0], ['N', 1.4119, -1.9372, 0], ['C', 0.8579, 0.2592, 0], ['C', 0.3897, -1.0264, 0],
  ['C', 0.0307, 1.422, 0], ['C', -1.9061, -0.2495, 0], ['C', 2.5032, -1.1998, 0], ['C', -1.4276, -2.696, 0],
  ['C', 3.1926, 1.2061, 0], ['C', -2.2969, 2.1881, 0], ['H', 3.5163, -1.5787, 0], ['H', -1.0451, -3.1973, -0.8937],
  ['H', -2.5186, -2.7596, 0], ['H', -1.0447, -3.1963, 0.8957], ['H', 4.1992, 0.7801, 0], ['H', 3.0468, 1.8092, -0.8992],
  ['H', 3.0466, 1.8083, 0.9004], ['H', -1.8087, 3.1651, 0], ['H', -2.9322, 2.1027, 0.8881], ['H', -2.9346, 2.1021, -0.8849],
]
const DOUBLE = new Set(['0-8', '1-9', '6-7', '5-10'])
const ELEMENTS = {
  H: { color: '#f6f8ff', r: 0.075, bond: 0.4 }, C: { color: '#343843', r: 0.115, bond: 0.8 },
  N: { color: '#2f62ff', r: 0.115, bond: 0.75 }, O: { color: '#ff2f3f', r: 0.118, bond: 0.7 },
}
const SCALE = 0.2

const at = ATOMS.map(([, x, y, z]) => v3(x - 0.35, y - 0.05, z).multiplyScalar(SCALE))
const bonds = ATOMS.flatMap(([a], i) => ATOMS.slice(0, i).flatMap(([b], j) => {
  if (at[i].distanceTo(at[j]) / SCALE > ELEMENTS[a].bond + ELEMENTS[b].bond) return []
  const middle = at[i].clone().add(at[j]).multiplyScalar(0.5)
  const double = DOUBLE.has(`${j}-${i}`)
  const side = v3(at[i].y - at[j].y, at[j].x - at[i].x).normalize().multiplyScalar(double ? 0.032 : 0)
  // Each half of a bond takes the colour of its own atom.
  return (double ? [-1, 1] : [1]).flatMap((s) => [[i, a], [j, b]].map(([k, element]) => {
    const shift = side.clone().multiplyScalar(s)
    return paint(rod(at[k as number].clone().add(shift), middle.clone().add(shift), double ? 0.018 : 0.027, 10), ELEMENTS[element as 'H'].color)
  }))
}))
const model = merge([
  ...bonds,
  ...ATOMS.map(([e], i) => paint(new SphereGeometry(ELEMENTS[e].r, 28, 20).translate(at[i].x, at[i].y, at[i].z), ELEMENTS[e].color)),
])
const paintwork = gloss({ roughness: 0.22 })

// A faint electron cloud, heavier round the electron-hungry oxygens and nitrogens.
const cloud = dots(ATOMS.length)
ATOMS.forEach(([e], i) => {
  cloud.attributes.offset.setXYZ(i, at[i].x, at[i].y, at[i].z)
  cloud.attributes.size.setX(i, e === 'H' ? 0.16 : 0.27)
  const [r, g, b] = { H: [0.05, 0.06, 0.12], C: [0.04, 0.05, 0.13], N: [0.02, 0.08, 0.4], O: [0.45, 0.04, 0.06] }[e]
  cloud.attributes.tint.setXYZ(i, r, g, b)
})
const aura = glow(0)

export default function Molecule() {
  return (
    <Turn speed={0.35} yaw={-0.6} tilt={0.35}>
      <group rotation-z={0.25}>
        <mesh geometry={model} material={paintwork} />
        <Dots geometry={cloud} material={aura} />
      </group>
    </Turn>
  )
}
