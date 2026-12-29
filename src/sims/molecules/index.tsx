import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import { useReducedMotion } from '../../lib/motion'
import { Label } from '../../scene/labels'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider } from '../../sims-kit'
import './labels.css'
import { angleBetween, arrange, bondAngles, ELEMENTS, MOLECULES, pull, relax, shapeName, type Domain, type Element as Symbol, type Molecule } from './model'

/** Drawing units per pm */
const PM = 0.0155
const Y = new THREE.Vector3(0, 1, 0)
/** Atoms are drawn at this share of their covalent radius, so that bonds show */
const BALL = 0.42
const ball = (e: Symbol) => Math.max(0.2, ELEMENTS[e].r * PM * BALL)
/** Estimated from covalent radii. Double bonds are shorter. */
const bondLength = (m: Molecule, i: number) => (ELEMENTS[m.centre].r + ELEMENTS[m.outer[i]].r) * PM * (m.double ? 0.88 : 1)
const maxLone = (bonds: number) => (bonds === 3 ? 2 : Math.min(3, 6 - bonds))
const byCount = (bonds: number, lone: number) => MOLECULES.find((m) => m.outer.length === bonds && m.lone === lone)!

/** Turns the settled shape to a familiar view: lone pairs or the long axis upright, straight molecules level. */
function facing(d: Domain[]): THREE.Quaternion {
  const v = d.map((g) => new THREE.Vector3(...g.at))
  const bonds = v.filter((_, i) => !d[i].lone)
  const lone = v.filter((_, i) => d[i].lone)
  const axis = bonds.find((a) => bonds.some((b) => a.dot(b) < -0.96))
  let side = bonds[0].clone().sub(bonds[1])
  let up: THREE.Vector3
  if (bonds.length === 2 && axis) up = lone[0] ?? new THREE.Vector3(axis.y, -axis.x, 0)
  else if (axis && d.length === 5) up = axis
  else if (lone.length) up = lone.length === 2 && bonds.length === 2 ? lone[0].clone().add(lone[1]) : lone[0]
  else up = bonds[0]
  up = up.clone().normalize()
  side.addScaledVector(up, -side.dot(up))
  if (side.lengthSq() < 1e-3) side = bonds[2].clone().addScaledVector(up, -bonds[2].dot(up))
  side.normalize()
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(side, up, side.clone().cross(up))).invert()
}

/** Which two bonds to mark with their angle */
function tightestPair(d: Domain[]): [number, number] {
  let best: [number, number] = [0, 1]
  let least = Infinity
  d.forEach((a, i) => d.forEach((b, j) => {
    const angle = angleBetween(a.at, b.at)
    if (j > i && !b.lone && angle < least - 0.5) { least = angle; best = [i, j] }
  }))
  return best
}

export default function Molecules() {
  const reduced = useReducedMotion()
  const [molecule, setMolecule] = useState(MOLECULES[0])
  const [showLone, setShowLone] = useState<'yes' | 'no'>('yes')
  const [spin, setSpin] = useState(!reduced)
  const [turn, setTurn] = useState(25)
  const bonds = molecule.outer.length
  const settled = useMemo(() => arrange(bonds, molecule.lone), [bonds, molecule.lone])
  /** Where the electron groups are right now, on their way to the settled shape */
  const live = useRef<Domain[]>([])
  const shape = useRef<typeof settled | null>(null)
  if (shape.current !== settled) {
    shape.current = settled
    live.current = reduced ? settled.end : settled.start
  }
  const angles = bondAngles(settled.end)
  const kinds = angles.filter((a, i) => i === 0 || a - angles[i - 1] > 1).filter((a) => a < 179 || angles[0] > 179)

  return (
    <SimLayout
      stage={
        <Canvas camera={{ position: [0, 1.5, 9], fov: 38 }} dpr={[1, 2]} style={{ background: 'radial-gradient(circle, #171c42, #070918 70%)' }} role="img" aria-label={`3D model of ${molecule.name}, ${shapeName(bonds, molecule.lone)}`}>
          <ambientLight intensity={0.55} />
          <Lamps />
          <Model key={molecule.formula} view={facing(settled.end)} tightest={tightestPair(settled.end)} molecule={molecule} live={live} showLone={showLone === 'yes'} turn={turn} spin={spin} />
          <OrbitControls makeDefault enablePan={false} minDistance={5} maxDistance={16} />
        </Canvas>
      }
      controls={
        <>
          <Choice label="Molecule" value={molecule.formula} options={MOLECULES.map((m) => ({ value: m.formula, label: m.formula }))} onChange={(f) => setMolecule(MOLECULES.find((m) => m.formula === f)!)} />
          <Slider label="Bonds" value={bonds} min={2} max={6} step={1} onChange={(b) => setMolecule(byCount(b, Math.min(molecule.lone, maxLone(b))))} />
          <Slider label="Lone pairs" value={molecule.lone} min={0} max={3} step={1} onChange={(l) => setMolecule(byCount(bonds, Math.min(l, maxLone(bonds))))} />
          <Readout label={molecule.name} value={shapeName(bonds, molecule.lone)} />
          <Readout label="Model angle" value={kinds.map((a) => `${a.toFixed(0)}°`).join(', ')} />
          <Readout label="Measured" value={molecule.angles} />
          <Readout label="Polar" value={molecule.dipole ? `yes, ${molecule.dipole.toFixed(2)} debye` : 'no'} />
          <Choice label="Lone pair clouds" value={showLone} options={[{ value: 'yes', label: 'Show' }, { value: 'no', label: 'Hide' }]} onChange={setShowLone} />
          <SimButton onClick={() => { live.current = settled.start }}>Scatter and let go</SimButton>
          <Slider label="Turn the model" value={turn} min={0} max={360} step={1} unit="°" format={(v) => v.toFixed(0)} onChange={(v) => { setSpin(false); setTurn(v) }} />
          <SimButton onClick={() => setSpin(!spin)}>{spin ? 'Stop turning' : 'Keep turning'}</SimButton>
        </>
      }
      note="Bonds and lone pairs are all clouds of electrons, and they push each other apart. That alone sets the shape. Drag an atom and let go: it swings back. Compare CO₂ with H₂O, or CH₄ with NH₃: lone pairs are what bend them. The yellow arrow points to the more negative side. In symmetric shapes the pulls cancel, so polar bonds can make a nonpolar molecule. This simple model gets the direction of every squeeze right, but can miss the angle by up to 10°, so trust the measured row."
    />
  )
}

/** Lights that stay with the viewer, so no side is ever dark */
function Lamps() {
  const rig = useRef<THREE.Group>(null)
  useFrame(({ camera }) => rig.current?.quaternion.copy(camera.quaternion))
  return (
    <group ref={rig}>
      <directionalLight position={[4, 6, 7]} intensity={2.6} />
      <directionalLight position={[-6, -2, 3]} intensity={0.9} color={SIM.violet} />
    </group>
  )
}

function Model({ view, tightest, molecule, live, showLone, turn, spin }: { view: THREE.Quaternion; tightest: [number, number]; molecule: Molecule; live: RefObject<Domain[]>; showLone: boolean; turn: number; spin: boolean }) {
  const root = useRef<THREE.Group>(null)
  const turned = useRef<THREE.Group>(null)
  const groups = useRef<(THREE.Group | null)[]>([])
  const arrow = useRef<THREE.Group>(null)
  const shaft = useRef<THREE.Mesh>(null)
  const head = useRef<THREE.Mesh>(null)
  const arc = useRef<THREE.Line>(null)
  const angleAt = useRef<THREE.Group>(null)
  const [angle, setAngle] = useState('')
  const held = useRef<number | null>(null)
  const { controls, viewport } = useThree()
  const bonds = molecule.outer.length
  const line = useMemo(() => new THREE.Line(
    new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(33 * 3), 3)),
    new THREE.LineBasicMaterial({ color: SIM.text, depthTest: false }),
  ), [])
  const reach = Math.max(...molecule.outer.map((e, i) => bondLength(molecule, i) + ball(e)))
  const scale = Math.min(2.25, viewport.width * 0.4) / reach
  const [a, b, c, d] = useMemo(() => [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], [])

  useFrame((_, dt) => {
    if (!root.current) return
    if (spin) root.current.rotation.y += Math.min(dt, 0.05) * 0.35
    else root.current.rotation.y = (turn * Math.PI) / 180
    const before = live.current
    for (let i = 0; i < 2; i++) {
      const next = relax(live.current, 0.05)
      if (held.current !== null) next[held.current] = before[held.current]
      live.current = next
    }
    live.current.forEach((g, i) => groups.current[i]?.quaternion.setFromUnitVectors(Y, a.set(...g.at)))

    const p = a.set(...pull(live.current, molecule.centre, molecule.outer))
    const size = p.length()
    if (arrow.current && shaft.current && head.current) {
      arrow.current.visible = size > 0.05
      // Long enough for the tip to show past any atom in the way
      const long = reach * (0.95 + 0.15 * Math.min(1, size / 2))
      arrow.current.quaternion.setFromUnitVectors(Y, p.normalize())
      shaft.current.scale.y = long
      shaft.current.position.y = long / 2
      head.current.position.y = long
    }

    // Arc from one marked bond to the other
    b.set(...live.current[tightest[0]].at)
    c.set(...live.current[tightest[1]].at)
    const radius = Math.max(0.52 * reach, ball(molecule.centre) * 1.2)
    const theta = b.angleTo(c)
    d.copy(c).addScaledVector(b, -Math.cos(theta)).normalize()
    if (d.lengthSq() < 0.5) d.set(b.y, -b.x, 0).normalize()
    const position = line.geometry.getAttribute('position') as THREE.BufferAttribute
    for (let i = 0; i <= 32; i++) {
      const s = (theta * i) / 32
      position.setXYZ(i, radius * (Math.cos(s) * b.x + Math.sin(s) * d.x), radius * (Math.cos(s) * b.y + Math.sin(s) * d.y), radius * (Math.cos(s) * b.z + Math.sin(s) * d.z))
    }
    position.needsUpdate = true
    angleAt.current?.position.set(position.getX(16), position.getY(16), position.getZ(16)).multiplyScalar(1.22)
    setAngle(`${((theta * 180) / Math.PI).toFixed(0)}°`)
  })

  const grab = (i: number) => ({
    onPointerDown: (e: { stopPropagation: () => void; target: unknown; pointerId: number }) => {
      e.stopPropagation()
      held.current = i
      ;(e.target as Element).setPointerCapture(e.pointerId)
      if (controls) (controls as unknown as { enabled: boolean }).enabled = false
    },
    onPointerMove: (e: { ray: THREE.Ray }) => {
      if (held.current !== i || !root.current) return
      // The nearest point on the atom's sphere to the pointer
      const centre = root.current.getWorldPosition(new THREE.Vector3())
      const far = e.ray.intersectSphere(new THREE.Sphere(centre, reach * scale), new THREE.Vector3()) ?? e.ray.closestPointToPoint(centre, new THREE.Vector3())
      const at = turned.current!.worldToLocal(far).normalize()
      live.current = live.current.map((g, j) => (j === i ? { ...g, at: [at.x, at.y, at.z] } : g))
    },
    onPointerUp: () => {
      held.current = null
      if (controls) (controls as unknown as { enabled: boolean }).enabled = true
    },
  })

  const middle = ELEMENTS[molecule.centre]
  return (
    <group ref={root} scale={scale}><group ref={turned} quaternion={view}>
      <mesh>
        <sphereGeometry args={[ball(molecule.centre), 40, 28]} />
        <meshStandardMaterial color={middle.color} roughness={0.3} />
      </mesh>
      <Label text={molecule.centre} className="molecule-atom" />
      {Array.from({ length: bonds + molecule.lone }, (_, i) => {
        if (i >= bonds) {
          return (
            <group key={i} ref={(g) => { groups.current[i] = g }} visible={showLone}>
              <mesh position={[0, reach * 0.42, 0]} scale={[0.62, 1, 0.62]} {...grab(i)}>
                <sphereGeometry args={[reach * 0.31, 32, 20]} />
                <meshStandardMaterial color={SIM.violet} transparent opacity={0.38} roughness={0.2} depthWrite={false} />
              </mesh>
              {[-1, 1].map((s) => (
                <mesh key={s} position={[s * reach * 0.075, reach * 0.52, 0]}>
                  <sphereGeometry args={[reach * 0.035, 16, 12]} />
                  <meshBasicMaterial color="#fff" />
                </mesh>
              ))}
            </group>
          )
        }
        const outer = ELEMENTS[molecule.outer[i]]
        const long = bondLength(molecule, i)
        return (
          <group key={i} ref={(g) => { groups.current[i] = g }}>
            {(molecule.double ? [-0.13, 0.13] : [0]).map((x) => (
              <mesh key={x} position={[x, long / 2, 0]}>
                <cylinderGeometry args={[0.07, 0.07, long, 16]} />
                <meshStandardMaterial color="#aab6d8" roughness={0.4} />
              </mesh>
            ))}
            <group position={[0, long, 0]}>
              <mesh {...grab(i)}>
                <sphereGeometry args={[ball(molecule.outer[i]), 40, 28]} />
                <meshStandardMaterial color={outer.color} roughness={0.3} />
              </mesh>
              <Label text={molecule.outer[i]} className="molecule-atom" />
            </group>
          </group>
        )
      })}
      <group ref={arrow}>
        <mesh ref={shaft}>
          <cylinderGeometry args={[0.055 / scale, 0.055 / scale, 1, 16]} />
          <meshStandardMaterial color={SIM.yellow} emissive={SIM.yellow} emissiveIntensity={0.35} />
        </mesh>
        <mesh ref={head}>
          <coneGeometry args={[0.18 / scale, 0.42 / scale, 24]} />
          <meshStandardMaterial color={SIM.yellow} emissive={SIM.yellow} emissiveIntensity={0.35} />
        </mesh>
      </group>
      <primitive object={line} ref={arc} />
      <group ref={angleAt}><Label text={angle} className="molecule-angle" /></group>
    </group></group>
  )
}
