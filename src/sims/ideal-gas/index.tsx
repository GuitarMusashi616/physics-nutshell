import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useReducedMotion } from '../../lib/motion'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D, useFrameLoop } from '../../sims-kit'
import { clipped, curve, dot, plot, sample, split, text } from '../../sims-kit/chart'
import {
  createGas, DEPTH, equaliseSpeeds, GASES, HEIGHT, idealPressure, KB, maxwellBoltzmann, measuredPressure, speedHistogram, step, temperature,
  thermostat, volume, type Gas,
} from './model'

const LMIN = 6
const LMAX = 20
const PS_PER_SECOND = 20
const PISTON_SPEED = 0.05
const BINS = 32
const RAMP = [SIM.blue, SIM.violet, SIM.red, SIM.orange, SIM.yellow].map((c) => new THREE.Color(c))
const tint = new THREE.Color()

/** Slow to fast, as blue to yellow */
function speedColor(t: number) {
  const x = Math.min(0.999, Math.max(0, t)) * (RAMP.length - 1)
  return tint.lerpColors(RAMP[Math.floor(x)], RAMP[Math.floor(x) + 1], x % 1)
}

export default function IdealGas() {
  const [playing, setPlaying] = useState(!useReducedMotion())
  const [kind, setKind] = useState<keyof typeof GASES>('argon')
  const [n, setN] = useState(400)
  const [temp, setTemp] = useState(300)
  const [length, setLength] = useState(LMAX)
  const [walls, setWalls] = useState<'held' | 'insulated'>('held')
  const [shown, setShown] = useState({ P: 0, T: 300, V: LMAX * HEIGHT * DEPTH })
  const { mass } = GASES[kind]
  const gas = useMemo(() => createGas(n, mass, temp, length), [n, mass])
  const histogram = useRef<number[]>([])
  const trail = useRef<[number, number][]>([])
  const clock = useRef(0)
  const vMax = 3.6 * Math.sqrt((KB * 900) / mass)

  useFrameLoop((dt) => {
    if (playing) {
      const steps = Math.ceil((dt * PS_PER_SECOND) / 0.35)
      const h = (dt * PS_PER_SECOND) / steps
      for (let i = 0; i < steps; i++) {
        const gap = length - gas.length
        step(gas, h, Math.sign(gap) * Math.min(PISTON_SPEED, Math.abs(gap) / h))
        if (walls === 'held') thermostat(gas, temp, h)
      }
    }
    const now = speedHistogram(gas, BINS, vMax)
    const blend = histogram.current.length ? Math.min(1, dt / 0.35) : 1
    histogram.current = now.map((v, i) => (histogram.current[i] ?? 0) * (1 - blend) + v * blend)
    clock.current += dt
    if (clock.current > 0.15) {
      clock.current = 0
      const T = temperature(gas)
      setShown({ P: measuredPressure(gas), T, V: volume(gas) })
      trail.current.push([volume(gas), idealPressure(n, T, volume(gas))])
      if (trail.current.length > 160) trail.current.shift()
    }
  })

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const wide = w > 620
    const [a, b] = wide ? split(w, h, 0.58, 14) : [{ x: 12, y: 8, w: w - 24, h: h - 10 }, null]
    const T = temperature(gas)
    const peak = maxwellBoltzmann(Math.sqrt((2 * KB * T) / mass), mass, T)
    const p = plot(ctx, a, { x: [0, vMax * 1000], y: [0, 1.5], xLabel: 'speed (m/s)', yLabel: 'Share of atoms at each speed', yTicks: [] })
    clipped(ctx, p.box, () => {
      histogram.current.forEach((v, i) => {
        ctx.fillStyle = `#${speedColor((i + 0.5) / BINS / 0.6).getHexString()}`
        const y = p.py(v / peak)
        ctx.fillRect(p.box.x + (i * p.box.w) / BINS + 1, y, p.box.w / BINS - 2, p.box.y + p.box.h - y)
      })
    })
    curve(ctx, p, sample(0, vMax * 1000, 120, (v) => maxwellBoltzmann(v / 1000, mass, T) / peak), SIM.text, { width: 2.5 })
    text(ctx, 'line: Maxwell–Boltzmann theory', p.box.x + p.box.w, p.box.y + 8, { align: 'right' })
    if (!b) return
    const Vs: [number, number] = [LMIN * HEIGHT * DEPTH * 0.8, LMAX * HEIGHT * DEPTH * 1.05]
    const top = 1.1 * Math.max(idealPressure(n, temp, Vs[0]), ...trail.current.map(([, P]) => P))
    const q = plot(ctx, b, { x: Vs, y: [0, top], xLabel: 'volume (nm³)', yLabel: 'Pressure (bar)' })
    curve(ctx, q, sample(Vs[0], Vs[1], 60, (V) => idealPressure(n, temp, V)), SIM.axis, { dash: [5, 5], width: 1.5 })
    curve(ctx, q, trail.current, SIM.yellow)
    const V = volume(gas)
    clipped(ctx, q.box, () => dot(ctx, q.px(V), q.py(idealPressure(n, T, V)), 5, SIM.yellow))
    text(ctx, `dashed: held at ${Math.round(temp)} K`, q.box.x + q.box.w, q.box.y + 8, { align: 'right' })
  }

  return (
    <SimLayout
      stage={
        <>
          <div style={{ position: 'absolute', inset: '0 0 44% 0' }}>
            <Canvas camera={{ position: [-7, 6.5, 27], fov: 36 }} dpr={[1, 2]} role="img" aria-label={`${n} atoms bouncing in a box closed by a piston`}>
              <ambientLight intensity={0.9} />
              <directionalLight position={[-6, 14, 12]} intensity={2.2} />
              <Chamber gas={gas} target={length} vMax={vMax} onDrag={setLength} />
            </Canvas>
          </div>
          <div style={{ position: 'absolute', inset: '56% 0 0 0' }}>
            <Stage2D draw={draw} label="Histogram of atom speeds against the Maxwell-Boltzmann curve, and pressure against volume" />
          </div>
        </>
      }
      controls={
        <>
          <Slider label="Piston position" value={length} min={LMIN} max={LMAX} step={0.1} unit="nm" onChange={setLength} />
          <Slider label="Wall temperature" value={temp} min={100} max={900} step={5} unit="K" onChange={(T) => { setTemp(T); setWalls('held') }} />
          <Slider label="Atoms" value={n} min={100} max={600} step={50} onChange={(v) => { setN(v); trail.current = [] }} />
          <Choice label="Gas" value={kind} options={Object.entries(GASES).map(([value, g]) => ({ value: value as keyof typeof GASES, label: g.label }))} onChange={(k) => { setKind(k); histogram.current = [] }} />
          <Choice label="Walls" value={walls} options={[{ value: 'held', label: 'Hold temperature' }, { value: 'insulated', label: 'Insulated' }]} onChange={setWalls} />
          <Readout label="Measured pressure" value={shown.P ? `${shown.P.toFixed(2)} bar` : '–'} />
          <Readout label="Predicted, NkT / V" value={`${idealPressure(n, shown.T, shown.V).toFixed(2)} bar`} />
          <Readout label="Gas temperature" value={`${shown.T.toFixed(0)} K`} />
          <Readout label="Volume" value={`${shown.V.toFixed(0)} nm³`} />
          <SimButton onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</SimButton>
          <SimButton onClick={() => equaliseSpeeds(gas, temperature(gas))}>Give every atom the same speed</SimButton>
        </>
      }
      note="Drag the piston. With insulated walls, squeezing heats the gas, because atoms bounce back faster off an approaching wall. Give every atom the same speed and collisions rebuild the Maxwell–Boltzmann curve in seconds. Swap the gas: speeds change, pressure does not. Measured pressure is averaged over a few seconds, so it lags. Atoms are hard spheres drawn a little oversized, with no attraction between them."
    />
  )
}

function Chamber({ gas, target, vMax, onDrag }: { gas: Gas; target: number; vMax: number; onDrag: (length: number) => void }) {
  const atoms = useRef<THREE.InstancedMesh>(null)
  const piston = useRef<THREE.Group>(null)
  const ghost = useRef<THREE.Mesh>(null)
  const walls = useRef<THREE.Group>(null)
  const { viewport } = useThree()
  /** Where along the piston it was grabbed, or null when it is not held */
  const grab = useRef<number | null>(null)
  const m = useMemo(() => new THREE.Matrix4(), [])
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), [])
  const scale = Math.min(1, viewport.width / 32, viewport.height / 20.5)

  useFrame(() => {
    const mesh = atoms.current
    if (!mesh || !piston.current || !walls.current) return
    for (let i = 0; i < gas.n; i++) {
      const [x, y, z] = [gas.pos[3 * i], gas.pos[3 * i + 1], gas.pos[3 * i + 2]]
      mesh.setMatrixAt(i, m.makeTranslation(x, y - HEIGHT / 2, z - DEPTH / 2))
      mesh.setColorAt(i, speedColor(Math.hypot(gas.vel[3 * i], gas.vel[3 * i + 1], gas.vel[3 * i + 2]) / vMax / 0.6))
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    piston.current.position.x = gas.length
    walls.current.scale.x = gas.length
    if (ghost.current) ghost.current.visible = Math.abs(target - gas.length) > 0.3
  })

  /** The pointer's x on the box's middle plane, in nm */
  const pointerX = (e: ThreeEvent<PointerEvent>) =>
    e.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), new THREE.Vector3())!.x / scale

  return (
    <group scale={scale} position={[(-LMAX / 2 - 1) * scale, 0.7, 0]}>
      <instancedMesh key={gas.n} ref={atoms} args={[undefined, undefined, gas.n]} frustumCulled={false}>
        <sphereGeometry args={[0.24, 14, 10]} />
        <meshStandardMaterial roughness={0.35} />
      </instancedMesh>
      <group ref={walls}>
        <lineSegments geometry={edges} position={[0.5, 0, 0]} scale={[1, HEIGHT + 0.5, DEPTH + 0.5]}>
          <lineBasicMaterial color={SIM.blue} transparent opacity={0.6} />
        </lineSegments>
        <mesh position={[0.5, -HEIGHT / 2 - 0.25, 0]} rotation-x={-Math.PI / 2} scale={[1, DEPTH + 0.5, 1]}>
          <planeGeometry />
          <meshBasicMaterial color={SIM.blue} transparent opacity={0.08} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <mesh ref={ghost} position={[target + 0.5, 0, 0]}>
        <boxGeometry args={[0.1, HEIGHT + 0.6, DEPTH + 0.6]} />
        <meshBasicMaterial color={SIM.cyan} transparent opacity={0.12} depthWrite={false} />
      </mesh>
      <group ref={piston}
        onPointerDown={(e) => { grab.current = pointerX(e) - gas.length; (e.target as Element).setPointerCapture(e.pointerId) }}
        onPointerMove={(e) => { if (grab.current !== null) onDrag(Math.min(LMAX, Math.max(LMIN, pointerX(e) - grab.current))) }}
        onPointerUp={() => { grab.current = null }}
        onPointerOver={() => { document.body.style.cursor = 'ew-resize' }}
        onPointerOut={() => { document.body.style.cursor = '' }}>
        <mesh position={[0.5, 0, 0]}>
          <boxGeometry args={[0.6, HEIGHT + 0.4, DEPTH + 0.4]} />
          <meshStandardMaterial color="#8b9cc9" metalness={0.5} roughness={0.4} transparent opacity={0.55} />
        </mesh>
        <mesh position={[4.3, 0, 0]} rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[0.7, 0.7, 7, 24]} />
          <meshStandardMaterial color="#b9c6ea" metalness={0.5} roughness={0.35} />
        </mesh>
      </group>
    </group>
  )
}
