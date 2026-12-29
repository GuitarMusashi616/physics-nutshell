import { useRef } from 'react'
import { ExtrudeGeometry, Group, LatheGeometry, Mesh, Shape, TorusGeometry, Vector2 } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { INK, Turn, cone, gloss, merge, paint, rod, sweep, useAnim, v3 } from './shared/matter'

// A crate on an incline, roped over a pulley to a hanging weight.
const FOOT = v3(-0.8, -0.42), TOP = v3(0.36, 0.3)
const ANGLE = Math.atan2(TOP.y - FOOT.y, TOP.x - FOOT.x)
const ALONG = v3(Math.cos(ANGLE), Math.sin(ANGLE)), OUT = v3(-ALONG.y, ALONG.x)
const SLOPE = FOOT.distanceTo(TOP)
const CRATE = 0.3, WHEEL = 0.11
const ROPE_LIFT = CRATE / 2 + 0.03
const WHEEL_AT = TOP.clone().addScaledVector(ALONG, 0.16).addScaledVector(OUT, ROPE_LIFT - WHEEL)
const DROP_X = WHEEL_AT.x + WHEEL

const wedge = (inset: number, depth: number, bevel: number) => {
  const s = new Shape([
    new Vector2(FOOT.x + inset * 2.6, FOOT.y + inset), new Vector2(TOP.x - inset, FOOT.y + inset), new Vector2(TOP.x - inset, TOP.y - inset * 1.7),
  ])
  return new ExtrudeGeometry(s, { depth, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 }).translate(0, 0, -depth / 2)
}

const angleArc = Array.from({ length: 14 }, (_, i) => {
  const a = (ANGLE * i) / 13
  return v3(FOOT.x + 0.36 * Math.cos(a), FOOT.y + 0.05 + 0.36 * Math.sin(a) * 0.86, 0.236)
})

const incline = merge([
  paint(wedge(0.015, 0.38, 0.015), '#4a63d8'),
  paint(wedge(0.075, 0.43, 0.01), '#7c95ff'),
  paint(new RoundedBoxGeometry(1.5, 0.09, 0.52, 2, 0.03).translate(-0.12, -0.47, 0), INK.night),
  paint(new RoundedBoxGeometry(1.52, 0.025, 0.54, 1, 0.01).translate(-0.12, -0.435, 0), INK.gold),
  ...Array.from({ length: 13 }, (_, i) => {
    const at = FOOT.clone().addScaledVector(ALONG, 0.1 + (i * (SLOPE - 0.15)) / 12.4).addScaledVector(OUT, 0.012)
    return paint(new RoundedBoxGeometry(0.085, 0.03, 0.4, 1, 0.01).rotateZ(ANGLE).translate(at.x, at.y, 0), i % 2 ? '#ffd9a0' : '#f3b56b')
  }),
  ...[-1, 1].map((z) => paint(rod(TOP.clone().setZ(z * 0.065).addScaledVector(ALONG, -0.06).addScaledVector(OUT, -0.05), WHEEL_AT.clone().setZ(z * 0.065), 0.026), INK.steel)),
  paint(rod(WHEEL_AT.clone().setZ(-0.09), WHEEL_AT.clone().setZ(0.09), 0.022), INK.gold),
  paint(sweep(angleArc, 0.012, ''), INK.cream),
])

const pulley = merge([
  paint(new TorusGeometry(WHEEL - 0.012, 0.022, 10, 28), INK.coral),
  paint(new TorusGeometry(0.03, 0.02, 8, 16), INK.cream),
  ...[0, 1, 2, 3, 4].map((i) => paint(rod(v3(), v3(0, WHEEL - 0.02).applyAxisAngle(v3(0, 0, 1), (i * Math.PI * 2) / 5), 0.013, 6), INK.cream)),
])

const h = CRATE / 2, bar = 0.05
const edges = [-1, 1].flatMap((a) => [-1, 1].flatMap((b) => {
  const [p, q] = [a * (h - bar / 2 + 0.006), b * (h - bar / 2 + 0.006)]
  return [
    new RoundedBoxGeometry(CRATE + 0.012, bar, bar, 1, 0.012).translate(0, p, q),
    new RoundedBoxGeometry(bar, CRATE + 0.012, bar, 1, 0.012).translate(p, 0, q),
    new RoundedBoxGeometry(bar, bar, CRATE + 0.012, 1, 0.012).translate(p, q, 0),
  ]
}))
const crate = merge([
  paint(new RoundedBoxGeometry(CRATE - 0.03, CRATE - 0.03, CRATE - 0.03, 1, 0.01), '#d98a45'),
  ...edges.map((g) => paint(g, '#ffc27a')),
  ...[-1, 1].map((z) => paint(new RoundedBoxGeometry(CRATE * 1.12, 0.045, 0.02, 1, 0.008).rotateZ(Math.PI / 4).translate(0, 0, z * (h - 0.006)), '#ffc27a')),
  paint(new TorusGeometry(0.024, 0.01, 6, 14).translate(h + 0.024, 0.03, 0), INK.steel),
])

const weight = merge([
  paint(new LatheGeometry([[0, -0.2], [0.105, -0.2], [0.115, -0.185], [0.085, 0], [0.07, 0.015], [0.03, 0.02], [0.025, 0.05], [0, 0.05]].map(([x, y]) => new Vector2(x, y)), 24), INK.violet),
  paint(new LatheGeometry([[0.1, -0.15], [0.112, -0.15], [0.105, -0.11], [0.094, -0.11]].map(([x, y]) => new Vector2(x, y)), 24), INK.gold),
  paint(new TorusGeometry(0.026, 0.01, 6, 14).translate(0, 0.07, 0), INK.steel),
])

/** Force arrow of unit length along +y. */
const arrow = (color: string) => merge([paint(rod(v3(), v3(0, 0.72), 0.045, 8), color), paint(cone(v3(0, 0.86), v3(0, 1), 0.12, 0.3, 14), color)])
const gravity = arrow(INK.amber), normal = arrow(INK.mint), friction = arrow(INK.coral)
const overWheel = sweep(Array.from({ length: 14 }, (_, i) => {
  const a = Math.PI / 2 + ANGLE - ((Math.PI / 2 + ANGLE) * i) / 13
  return v3(WHEEL_AT.x + WHEEL * Math.cos(a), WHEEL_AT.y + WHEEL * Math.sin(a))
}), 0.011, INK.cream)
const rope = paint(rod(v3(0, 0), v3(0, 1), 0.011, 6), INK.cream)

const paintwork = gloss()
const force = gloss({ emissive: '#ffffff', emissiveIntensity: 0.12 })

export default function Ramp() {
  const crateRef = useRef<Group>(null!), weightRef = useRef<Mesh>(null!), wheelRef = useRef<Mesh>(null!)
  const slack = useRef<Mesh>(null!), hang = useRef<Mesh>(null!), rub = useRef<Mesh>(null!)
  useAnim((t) => {
    const s = 0.72 + 0.3 * Math.sin(t * 0.7)
    const v = Math.cos(t * 0.7)
    crateRef.current.position.copy(FOOT).addScaledVector(ALONG, s).addScaledVector(OUT, h + 0.03)
    // Rope length is fixed, so the weight falls exactly as far as the crate climbs.
    const fall = s - 0.36
    weightRef.current.position.y = WHEEL_AT.y - fall - 0.09
    hang.current.scale.y = fall
    slack.current.scale.y = SLOPE + 0.16 - s - h - 0.04
    slack.current.position.copy(crateRef.current.position).addScaledVector(ALONG, h + 0.04).addScaledVector(OUT, 0)
    wheelRef.current.rotation.z = -s / WHEEL
    // Kinetic friction opposes the motion, whichever way that is.
    rub.current.scale.set(0.3, 0.26 * Math.tanh(v * 4), 0.3)
  }, 0.6)
  return (
    <Turn sway={0.32} yaw={-0.2} tilt={0.16}>
      <group position={[0.08, 0.05, 0]}>
        <mesh geometry={incline} material={paintwork} />
        <mesh ref={wheelRef} geometry={pulley} material={paintwork} position={WHEEL_AT} />
        <mesh geometry={overWheel} material={paintwork} />
        <mesh ref={slack} geometry={rope} material={paintwork} rotation-z={ANGLE - Math.PI / 2} />
        <mesh ref={hang} geometry={rope} material={paintwork} position={[DROP_X, WHEEL_AT.y, 0]} rotation-z={Math.PI} />
        <mesh ref={weightRef} geometry={weight} material={paintwork} position-x={DROP_X} />
        <group ref={crateRef}>
          <mesh geometry={crate} material={paintwork} rotation-z={ANGLE} />
          <group position-z={0.24}>
            <mesh geometry={gravity} material={force} rotation-z={Math.PI} scale={[0.3, 0.36, 0.3]} />
            <mesh geometry={normal} material={force} rotation-z={ANGLE} scale={[0.3, 0.36 * Math.cos(ANGLE), 0.3]} />
            <mesh ref={rub} geometry={friction} material={force} rotation-z={ANGLE + Math.PI / 2} />
          </group>
        </group>
      </group>
    </Turn>
  )
}
