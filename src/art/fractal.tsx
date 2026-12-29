import { BufferAttribute, BufferGeometry, Color } from 'three'
import { Dots, INK, Turn, glow, gloss, lights } from './shared/matter'

// A Menger sponge, three levels deep. Only faces that border a hole are built.
const LEVEL = 3, N = 3 ** LEVEL, HALF = 0.55

/** 0 for solid, otherwise the level (1 = largest) of the hole that removed this cell. */
function hole(x: number, y: number, z: number) {
  for (let size = N / 3, level = 1; size >= 1; size /= 3, level++) {
    const mid = [x, y, z].filter((c) => Math.floor(c / size) % 3 === 1).length
    if (mid >= 2) return level
  }
  return 0
}

const HOLE_COLORS = ['', '#ff5c8a', '#ffb52e', '#43e8c0'].map((c) => new Color(c || INK.violet))
const skinLow = new Color('#5a45e8'), skinHigh = new Color('#58c8ff')

function sponge() {
  const position: number[] = [], normal: number[] = [], color: number[] = []
  const c = new Color()
  for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) for (let z = 0; z < N; z++) {
    if (hole(x, y, z)) continue
    for (let axis = 0; axis < 3; axis++) for (const dir of [-1, 1]) {
      const next = [x, y, z]
      next[axis] += dir
      const outside = next[axis] < 0 || next[axis] >= N
      const level = outside ? 0 : hole(next[0], next[1], next[2])
      if (!outside && !level) continue
      const [u, v] = [(axis + 1) % 3, (axis + 2) % 3]
      const corners = [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]
      if (dir < 0) corners.reverse()
      for (const [a, b] of corners) {
        const p = [x, y, z]
        p[axis] += dir > 0 ? 1 : 0
        p[u] += a
        p[v] += b
        const q = p.map((k) => (k / N - 0.5) * 2 * HALF)
        position.push(...q)
        normal.push(...[0, 1, 2].map((k) => (k === axis ? dir : 0)))
        if (outside) c.lerpColors(skinLow, skinHigh, (q[1] + q[0] * 0.5 + 0.8) / 1.6)
        else c.copy(HOLE_COLORS[level])
        c.toArray(color, color.length)
      }
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(position), 3))
  g.setAttribute('normal', new BufferAttribute(new Float32Array(normal), 3))
  g.setAttribute('color', new BufferAttribute(new Float32Array(color), 3))
  return g
}

const geometry = sponge()
const surface = gloss({ roughness: 0.5 })
const heart = lights([[0, 0, 0, 0.42, '#ff9a5c']])
const ember = glow(0.8)

export default function Fractal() {
  return (
    <Turn speed={0.2} yaw={0.6} tilt={0.5}>
      <mesh geometry={geometry} material={surface} />
      <Dots geometry={heart} material={ember} />
    </Turn>
  )
}
