import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js'
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js'
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D } from '../../sims-kit'
import { fixedSteps, plot, Row, usePlaying, useRefresh, type Ctx, type Pt } from '../../sims-kit/stage'
import { chaosOnset, CLASSIC, distance, lyapunov, settled, steadyPoints, STEP, stepLorenz, type Params } from './model'

const TRAIL = 2400
type View = 'front' | 'side' | 'top'
/** The wings lie along x = y, so "front" faces that plane. */
const VIEWS: Record<View, [number, number, number]> = { front: [44, 5, 56], side: [-52, 5, 52], top: [0, 74, 1] }

interface Run { a: number[]; b: number[]; t: number; saved: number; trailA: number[][]; trailB: number[][]; gap: Pt[] }

/** Both trails share a past, then part at time zero by a gap of 10^power along x. */
function begin(p: Params, power: number): Run {
  let a = settled(p, 20)
  const past = [a]
  for (let i = 1; i < TRAIL * 0.7; i++) past.push((a = stepLorenz(a, p)))
  return { a, b: [a[0] + 10 ** power, a[1], a[2]], t: 0, saved: 0, trailA: [...past], trailB: [...past], gap: [[0, power]] }
}

export default function Lorenz() {
  const [params, setParams] = useState(CLASSIC)
  const [power, setPower] = useState(-3)
  const [speed, setSpeed] = useState(1.5)
  const [view, setView] = useState<View>('front')
  const { playing, setPlaying, button } = usePlaying()
  const refresh = useRefresh()
  const run = useRef<Run>(null!)
  run.current ??= begin(params, power)
  const restart = (p = params, e = power) => { run.current = begin(p, e) }
  const change = (patch: Partial<Params>) => { const p = { ...params, ...patch }; setParams(p); restart(p) }
  const exponent = useMemo(() => lyapunov(params, 60), [params])

  const drawGap = (ctx: Ctx, w: number, h: number, dt: number) => {
    const r = run.current
    if (playing) r.saved = fixedSteps(r.saved + dt * speed, STEP, () => {
      r.a = stepLorenz(r.a, params)
      r.b = stepLorenz(r.b, params)
      r.t += STEP
      r.trailA.push(r.a)
      r.trailB.push(r.b)
      if (r.trailA.length > TRAIL) { r.trailA.shift(); r.trailB.shift() }
      if (Math.round(r.t / STEP) % 6 === 0) r.gap.push([r.t, Math.log10(Math.max(1e-14, distance(r.a, r.b)))])
      if (r.gap.length > 1400) r.gap.shift()
    })
    const from = Math.max(0, r.t - 40)
    plot(ctx, { x: 1, y: 1, w: w - 2, h: h - 2 }, {
      title: 'Gap between the two', x: [from, from + 40], y: [Math.min(power, -4) - 1, 2.2], xLabel: 'time', yFormat: (v) => (v === 0 ? '1' : `10${superscript(v)}`),
      series: [
        ...(exponent > 0.02 ? [{ points: [[0, power], [100, power + (100 * exponent) / Math.LN10]] as Pt[], color: `${SIM.violet}cc`, dash: [4, 5], label: 'average growth', width: 1.5 }] : []),
        { points: r.gap, color: SIM.yellow },
      ],
    })
    refresh()
  }

  const gap = distance(run.current.a, run.current.b)
  const onset = chaosOnset(params)
  return (
    <SimLayout
      stage={<>
        <div role="img" aria-label={`Two paths on the Lorenz attractor, ${gap.toPrecision(2)} apart after ${run.current.t.toFixed(0)} time units`} style={{ position: 'absolute', inset: '0 0 max(24%, 140px)' }}>
          <Canvas camera={{ position: VIEWS.front, fov: 38 }} dpr={[1, 2]}>
            <color attach="background" args={[SIM.bg]} />
            <Trail run={run} which="trailB" color={SIM.orange} />
            <Trail run={run} which="trailA" color={SIM.cyan} />
            {steadyPoints(params).map((p, i) => (
              <mesh key={i} position={place(p)}><sphereGeometry args={[0.35, 16, 12]} /><meshBasicMaterial color={SIM.text} /></mesh>
            ))}
            <Rig view={view} turning={playing} />
          </Canvas>
        </div>
        <div style={{ position: 'absolute', left: 12, right: 12, bottom: 12, height: 'calc(max(24%, 140px) - 8px)', pointerEvents: 'none' }}>
          <Stage2D draw={drawGap} label="Gap between the two paths over time, on a logarithmic scale" />
        </div>
      </>}
      controls={<>
        <Row>{button}<SimButton onClick={() => { restart(); setPlaying(true) }}>Restart the pair</SimButton></Row>
        <Slider label="Starting gap" min={-9} max={0} step={1} value={power} onChange={(e) => { setPower(e); restart(params, e) }} format={(v) => (v === 0 ? '1' : `10${superscript(v)}`)} />
        <Slider label="Heating, ρ" min={0.5} max={60} step={0.5} value={params.rho} onChange={(rho) => change({ rho })} format={(v) => v.toFixed(1)} />
        <Slider label="Sideways mixing, σ" min={1} max={20} step={0.5} value={params.sigma} onChange={(sigma) => change({ sigma })} format={(v) => v.toFixed(1)} />
        <Slider label="Cell shape, β" min={0.5} max={5} step={0.05} value={params.beta} onChange={(beta) => change({ beta })} format={(v) => v.toFixed(2)} />
        <Row>
          <SimButton onClick={() => change(CLASSIC)}>Classic</SimButton>
          <SimButton onClick={() => change({ ...CLASSIC, rho: 14 })}>Settles down</SimButton>
        </Row>
        <Slider label="Playback speed" unit="×" min={0.2} max={4} step={0.1} value={speed} onChange={setSpeed} format={(v) => v.toFixed(1)} />
        <Choice label="View" value={view} onChange={setView} options={[{ value: 'front', label: 'Front' }, { value: 'side', label: 'Side' }, { value: 'top', label: 'Top' }]} />
        <div>
          <Readout label="Gap now" value={gap.toPrecision(2)} />
          <Readout label="Growth rate" value={`${Number.isFinite(exponent) ? exponent.toFixed(2).replace('-', '−') : 'none'} per time`} />
          <Readout label="Ten times wider every" value={exponent > 0.02 ? `${(Math.LN10 / exponent).toFixed(1)}` : 'never'} />
          <Readout label="Steady points fail at ρ" value={Number.isFinite(onset) ? onset.toFixed(2) : 'never'} />
        </div>
      </>}
      note="Two starts, almost the same: white where they agree, then cyan and orange. The gap climbs until the paths have nothing in common. Make the start ten times closer: it buys only a couple of time units. This is why weather forecasts run out. The model is three numbers boiled down from rising warm air (flow rate, side-to-side and up-down temperature difference), so its units are not seconds or metres."
    />
  )
}

/** Lorenz z points up. Centred on the attractor. */
const place = ([x, y, z]: number[]): [number, number, number] => [x, z - 25, -y]

function Trail({ run, which, color }: { run: React.RefObject<Run>; which: 'trailA' | 'trailB'; color: string }) {
  const head = useRef<THREE.Group>(null)
  const { line, positions, colors } = useMemo(() => {
    const geometry = new LineSegmentsGeometry()
    const positions = new Float32Array(TRAIL * 6)
    const colors = new Float32Array(TRAIL * 6)
    geometry.setPositions(positions)
    geometry.setColors(colors)
    // Keeping the brighter colour at crossings shows the pair as white while they agree
    const material = new LineMaterial({ linewidth: 2.2, vertexColors: true, transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, depthTest: false })
    const line = new LineSegments2(geometry, material)
    line.frustumCulled = false
    return { line, positions, colors }
  }, [])
  useEffect(() => () => { line.geometry.dispose(); line.material.dispose() }, [line])
  const base = useMemo(() => new THREE.Color(color), [color])

  useFrame(() => {
    const trail = run.current[which]
    const n = trail.length - 1
    for (let i = 0; i < n; i++) {
      positions.set(place(trail[i]), i * 6)
      positions.set(place(trail[i + 1]), i * 6 + 3)
      const glow = 0.14 + 0.86 * (i / n) ** 4
      for (const o of [0, 3]) { colors[i * 6 + o] = base.r * glow; colors[i * 6 + o + 1] = base.g * glow; colors[i * 6 + o + 2] = base.b * glow }
    }
    const { instanceStart, instanceColorStart } = line.geometry.attributes as Record<string, THREE.InterleavedBufferAttribute>
    ;(instanceStart.data.array as Float32Array).set(positions)
    ;(instanceColorStart.data.array as Float32Array).set(colors)
    instanceStart.data.needsUpdate = true
    instanceColorStart.data.needsUpdate = true
    line.geometry.instanceCount = n
    head.current?.position.fromArray(place(trail[n]))
  })

  return (
    <>
      <primitive object={line} />
      <group ref={head}>
        <mesh><sphereGeometry args={[0.6, 20, 14]} /><meshBasicMaterial color={color} /></mesh>
        <mesh><sphereGeometry args={[1.3, 20, 14]} /><meshBasicMaterial color={color} transparent opacity={0.22} depthWrite={false} /></mesh>
      </group>
    </>
  )
}

function Rig({ view, turning }: { view: View; turning: boolean }) {
  const controls = useRef<React.ComponentRef<typeof OrbitControls>>(null)
  const { camera, size } = useThree()
  // Step back on tall, narrow stages so both wings fit
  useEffect(() => {
    camera.zoom = Math.min(1, size.width / size.height / 1.45)
    camera.updateProjectionMatrix()
  }, [camera, size])
  useEffect(() => {
    controls.current?.object.position.set(...VIEWS[view])
    controls.current?.update()
  }, [view])
  return <OrbitControls ref={controls} enablePan={false} minDistance={40} maxDistance={160} autoRotate={turning} autoRotateSpeed={0.35} />
}

const superscript = (v: number) => String(Math.round(v)).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d])
