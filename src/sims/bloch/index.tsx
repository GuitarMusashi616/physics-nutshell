import { Line, OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import { useReducedMotion } from '../../lib/motion'
import { Label } from '../../scene/labels'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D } from '../../sims-kit'
import { DIM, line, text } from '../../sims-kit/chart'
import { angles, AXES, blochVector, chance, fromVector, GATES, measure, rotate, ZERO, type Axis, type Complex, type Qubit, type Turn, type Vec } from './model'

const TURN_SECONDS = 0.9
const NAMES: Record<Axis, [plus: string, minus: string]> = { x: ['+', '−'], y: ['+i', '−i'], z: ['0', '1'] }
/** Physics axes to screen axes: z is up, x comes towards you, y goes right */
const screen = ([x, y, z]: Vec): [number, number, number] => [y, z, x]

interface Move { label: string; turn: Turn }
const gate = (label: string): Move => ({ label, turn: GATES[label] })

export default function Bloch() {
  const reduced = useReducedMotion()
  /** State after every finished gate */
  const [qubit, setQubit] = useState<Qubit>(ZERO)
  const [queue, setQueue] = useState<Move[]>(reduced ? [] : ['H', 'T', 'H'].map(gate))
  const [circuit, setCircuit] = useState<string[]>([])
  const [axis, setAxis] = useState<Axis>('z')
  const [spinAxis, setSpinAxis] = useState<Axis>('y')
  const [angle, setAngle] = useState(45)
  const [counts, setCounts] = useState<[number, number]>([0, 0])
  const trail = useRef<Vec[]>([])

  const v = blochVector(qubit)
  const { theta, phi } = angles(v)
  const set = (q: Qubit, note: string[]) => { setQueue([]); setQubit(q); setCircuit(note); setCounts([0, 0]); trail.current = [] }
  const apply = (move: Move) => {
    if (reduced) { setQubit(rotate(qubit, move.turn)); setCircuit([...circuit, move.label]); setCounts([0, 0]) } else setQueue([...queue, move])
  }
  const finish = () => {
    const [move, ...rest] = queue
    setQubit(rotate(qubit, move.turn))
    setCircuit([...circuit, move.label])
    setQueue(rest)
    setCounts([0, 0])
  }
  const place = (t: number, p: number) => set(fromVector([Math.sin(t) * Math.cos(p), Math.sin(t) * Math.sin(p), Math.cos(t)]), ['set'])
  const once = () => {
    const { plus, after } = measure(qubit, axis)
    set(after, [...circuit, `M${axis}`])
    setCounts(plus ? [1, 0] : [0, 1])
  }
  const many = () => {
    let plus = 0
    for (let i = 0; i < 100; i++) if (measure(qubit, axis).plus) plus++
    setCounts([counts[0] + plus, counts[1] + 100 - plus])
  }

  const drawBars = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const p = chance(qubit, axis)
    const total = counts[0] + counts[1]
    const left = 16
    const names = NAMES[axis]
    const steps = [...circuit, ...queue.map((q) => q.label)]
    const shown = steps.slice(-Math.floor((w - 130) / 40))
    // The circuit so far, on its wire
    const y = 28
    ctx.strokeStyle = DIM
    ctx.lineWidth = 1.5
    line(ctx, left + 34, y, w - 16, y)
    text(ctx, '|0⟩', left, y + 5, { size: 15 })
    shown.forEach((label, i) => {
      const waiting = i >= shown.length - queue.length
      const x = left + 42 + i * 40
      ctx.fillStyle = waiting ? SIM.bg : SIM.cyan
      ctx.strokeStyle = SIM.cyan
      ctx.beginPath()
      ctx.roundRect(x, y - 14, 34, 28, 6)
      ctx.fill()
      ctx.stroke()
      text(ctx, label, x + 17, y + 5, { align: 'center', bold: true, size: label.length > 2 ? 11 : 14, color: waiting ? SIM.cyan : '#04121c' })
    })
    // Predicted chance as an outline, measured share as a fill
    const x0 = left + 46
    const full = w - x0 - 104
    const row = Math.min(34, (h - 74) / 2)
    ;[p, 1 - p].forEach((q, i) => {
      const top = 62 + i * row
      const color = i ? SIM.orange : SIM.green
      text(ctx, `|${names[i]}⟩`, left, top + row * 0.55, { size: 15, color })
      ctx.fillStyle = 'rgba(200,212,255,0.08)'
      ctx.fillRect(x0, top, full, row * 0.7)
      ctx.fillStyle = color
      ctx.globalAlpha = 0.75
      if (total) ctx.fillRect(x0, top, (full * counts[i]) / total, row * 0.7)
      ctx.globalAlpha = 1
      ctx.strokeStyle = SIM.text
      ctx.lineWidth = 2
      ctx.strokeRect(x0, top, Math.max(1, full * q), row * 0.7)
      text(ctx, total ? `${counts[i]} of ${total}` : `${(q * 100).toFixed(1)}%`, x0 + full + 10, top + row * 0.55, { size: 14 })
    })
  }

  /** The |1> term with its sign, such as "− 0.38i |1⟩" */
  const second = ({ re, im }: Complex) => {
    const f = (x: number) => Math.abs(x).toFixed(2)
    const sign = (x: number) => (x < 0 ? '−' : '+')
    if (Math.abs(im) < 0.005) return `${sign(re)} ${f(re)} |1⟩`
    if (Math.abs(re) < 0.005) return `${sign(im)} ${f(im)}i |1⟩`
    return `+ (${re < 0 ? '−' : ''}${f(re)} ${sign(im)} ${f(im)}i) |1⟩`
  }
  // Only the relative phase can be seen, so the first amplitude is shown real
  const tidy = fromVector(v)
  const deg = (r: number) => (r * 180) / Math.PI

  return (
    <SimLayout
      stage={
        <>
          <div style={{ position: 'absolute', inset: '0 0 150px 0' }}>
            <Canvas camera={{ position: [2.1, 1.35, 3.6], fov: 36 }} dpr={[1, 2]} style={{ background: 'radial-gradient(circle, #141a3c, #070918 72%)' }} role="img" aria-label="Bloch sphere with an arrow for the state of the qubit">
              <Sphere qubit={qubit} move={queue[0]} onDone={finish} trail={trail} axis={axis} onPlace={(p) => set(fromVector(p), ['set'])} />
            </Canvas>
          </div>
          <div style={{ position: 'absolute', inset: 'auto 0 0 0', height: 150, borderTop: '1px solid var(--line)' }}>
            <Stage2D draw={drawBars} label={`Circuit so far, and chance of each result: ${(chance(qubit, axis) * 100).toFixed(1)}% for the first`} />
          </div>
        </>
      }
      controls={
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4 }} role="group" aria-label="Gates">
            {Object.keys(GATES).map((g) => <SimButton key={g} onClick={() => apply(gate(g))}>{g}</SimButton>)}
          </div>
          <Choice label="Turn about" value={spinAxis} options={[{ value: 'x', label: 'x' }, { value: 'y', label: 'y' }, { value: 'z', label: 'z' }]} onChange={setSpinAxis} />
          <Slider label="By" value={angle} min={-180} max={180} step={5} unit="°" format={(a) => String(a).replace('-', '−')} onChange={setAngle} />
          <SimButton onClick={() => apply({ label: `R${spinAxis}`, turn: { axis: AXES[spinAxis], angle: (angle * Math.PI) / 180 } })}>Turn the state</SimButton>
          <Choice label="Measure along" value={axis} options={[{ value: 'z', label: 'z: 0 or 1' }, { value: 'x', label: 'x: + or −' }, { value: 'y', label: 'y: ±i' }]} onChange={(a) => { setAxis(a); setCounts([0, 0]) }} />
          <SimButton onClick={once}>Measure this one</SimButton>
          <SimButton onClick={many}>Prepare and measure 100</SimButton>
          <Readout label="State" value={`${tidy[0].re.toFixed(2)} |0⟩ ${second(tidy[1])}`} />
          <Slider label="Tilt θ" value={deg(theta)} min={0} max={180} step={1} unit="°" format={(a) => a.toFixed(0)} onChange={(a) => place((a * Math.PI) / 180, phi)} />
          <Slider label="Phase φ" value={deg(phi)} min={0} max={360} step={1} unit="°" format={(a) => a.toFixed(0)} onChange={(a) => place(theta, (a * Math.PI) / 180)} />
          <SimButton onClick={() => set(ZERO, [])}>Reset to |0⟩</SimButton>
        </>
      }
      note="Every gate turns the sphere: X, Y and Z by half a turn about their axes, S and T by a quarter and an eighth about z, H by half a turn about the line between x and z. Drag the arrow’s tip to set any state. Measuring one qubit gives a single answer and moves the arrow to that pole, so one copy never tells you where it was. A hundred fresh copies give a fair estimate, for that axis only. Try H, Z, H: a phase you could not see becomes a flip you can. This is one perfect qubit with no noise."
    />
  )
}

function Sphere({ qubit, move, onDone, trail, axis, onPlace }: { qubit: Qubit; move?: Move; onDone: () => void; trail: RefObject<Vec[]>; axis: Axis; onPlace: (v: Vec) => void }) {
  const arrow = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)
  const progress = useRef(0)
  const dragging = useRef(false)
  const { controls, size } = useThree()
  const path = useMemo(() => new THREE.Line(
    new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(600 * 3), 3)),
    new THREE.LineBasicMaterial({ color: SIM.yellow, transparent: true, opacity: 0.75 }),
  ), [])
  const up = useMemo(() => new THREE.Vector3(0, 1, 0), [])
  const at = useMemo(() => new THREE.Vector3(), [])

  useFrame((_, dt) => {
    let shown = qubit
    if (move) {
      progress.current = Math.min(1, progress.current + Math.min(dt, 0.05) / TURN_SECONDS)
      const k = progress.current
      shown = rotate(qubit, { ...move.turn, angle: move.turn.angle * k * k * (3 - 2 * k) })
      spin.current?.quaternion.setFromUnitVectors(up, at.set(...screen(move.turn.axis)))
      trail.current.push(blochVector(shown))
      if (trail.current.length > 600) trail.current.shift()
      if (k === 1) { progress.current = 0; onDone() }
    }
    if (spin.current) spin.current.visible = !!move
    arrow.current?.quaternion.setFromUnitVectors(up, at.set(...screen(blochVector(shown))).normalize())
    const p = path.geometry.getAttribute('position') as THREE.BufferAttribute
    trail.current.forEach((v, i) => p.setXYZ(i, v[1] * 1.002, v[2] * 1.002, v[0] * 1.002))
    p.needsUpdate = true
    path.geometry.setDrawRange(0, trail.current.length)
  })

  const drag = (e: ThreeEvent<PointerEvent>) => {
    if (!dragging.current) return
    const p = e.ray.intersectSphere(new THREE.Sphere(new THREE.Vector3(), 1), at) ?? e.ray.closestPointToPoint(new THREE.Vector3(), at).normalize()
    onPlace([p.z, p.x, p.y])
  }
  const orbit = (on: boolean) => { if (controls) (controls as unknown as { enabled: boolean }).enabled = on }
  const circle = (f: (a: number) => [number, number, number]) => Array.from({ length: 97 }, (_, i) => f((i * Math.PI) / 48))
  const rod = { x: [0, 0, 1], y: [1, 0, 0], z: [0, 1, 0] } as const

  return (
    <>
      <OrbitControls makeDefault enablePan={false} enableZoom={false} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 5, 4]} intensity={2.4} />
      <group scale={Math.min(1, size.width / size.height / 0.95)}>
        <mesh>
          <sphereGeometry args={[1, 64, 40]} />
          <meshStandardMaterial color={SIM.blue} transparent opacity={0.13} roughness={0.25} depthWrite={false} />
        </mesh>
        <Line points={circle((a) => [Math.cos(a), 0, Math.sin(a)])} color={SIM.blue} lineWidth={1.4} transparent opacity={0.75} />
        <Line points={circle((a) => [Math.cos(a), Math.sin(a), 0])} color={SIM.blue} lineWidth={1} transparent opacity={0.4} />
        <Line points={circle((a) => [0, Math.sin(a), Math.cos(a)])} color={SIM.blue} lineWidth={1} transparent opacity={0.4} />
        {(['x', 'y', 'z'] as const).map((k) => {
          const d = rod[k]
          const end = (s: number) => d.map((v) => v * s) as [number, number, number]
          const on = k === axis
          return (
            <group key={k}>
              <Line points={[end(-1), end(1)]} color={on ? SIM.green : SIM.text} lineWidth={on ? 2.5 : 1} transparent opacity={on ? 0.9 : 0.35} />
              <Label text={`|${NAMES[k][0]}⟩`} position={end(1.16)} />
              <Label text={`|${NAMES[k][1]}⟩`} position={end(-1.16)} />
            </group>
          )
        })}
        <primitive object={path} />
        <group ref={spin}>
          <mesh>
            <cylinderGeometry args={[0.008, 0.008, 2.5, 10]} />
            <meshBasicMaterial color={SIM.violet} />
          </mesh>
          <mesh rotation-x={Math.PI / 2} position={[0, 1.18, 0]}>
            <torusGeometry args={[0.1, 0.008, 8, 40]} />
            <meshBasicMaterial color={SIM.violet} />
          </mesh>
        </group>
        <group ref={arrow}>
          <mesh position={[0, 0.44, 0]}>
            <cylinderGeometry args={[0.022, 0.022, 0.88, 20]} />
            <meshStandardMaterial color={SIM.yellow} emissive={SIM.yellow} emissiveIntensity={0.3} />
          </mesh>
          <mesh position={[0, 0.93, 0]}>
            <coneGeometry args={[0.065, 0.15, 28]} />
            <meshStandardMaterial color={SIM.yellow} emissive={SIM.yellow} emissiveIntensity={0.3} />
          </mesh>
          <mesh position={[0, 0.97, 0]}
            onPointerDown={(e) => { e.stopPropagation(); dragging.current = true; orbit(false); (e.target as Element).setPointerCapture(e.pointerId) }}
            onPointerMove={drag}
            onPointerUp={() => { dragging.current = false; orbit(true) }}>
            <sphereGeometry args={[0.17, 16, 12]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        </group>
      </group>
    </>
  )
}
