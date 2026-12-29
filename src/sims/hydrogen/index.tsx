import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useReducedMotion } from '../../lib/motion'
import { Choice, Readout, SIM, SimButton, SimLayout, Slider, Stage2D } from '../../sims-kit'
import { clipped, curve, DIM, line, plot, sample, text } from '../../sims-kit/chart'
import { BOHR_NM, energy, LETTERS, meanRadius, nodes, radialDensity, reach, sampleCloud, type Cloud, type Form } from './model'

const POINTS = 50000
const FAMOUS = [{ value: '1 0 0', label: '1s' }, { value: '2 1 0', label: '2p' }, { value: '3 2 0', label: '3d z²' }, { value: '3 2 2', label: '3d x²−y²' }, { value: '4 3 2', label: '4f' }, { value: '5 1 0', label: '5p' }]
const NAMES: Record<string, string> = { '1 0': 'z', '1 1': 'x', '1 -1': 'y', '2 0': 'z²', '2 1': 'xz', '2 -1': 'yz', '2 2': 'x²−y²', '2 -2': 'xy' }

export default function Hydrogen() {
  const reduced = useReducedMotion()
  const [[n, l, m], setState] = useState<[number, number, number]>([4, 2, 1])
  const [form, setForm] = useState<Form>('waves')
  const [cut, setCut] = useState<'whole' | 'half'>('whole')
  const [playing, setPlaying] = useState(!reduced)
  const [turn, setTurn] = useState(30)
  const cloud = useMemo(() => sampleCloud(n, l, m, form, POINTS), [n, l, m, form])

  const change = (n2: number, l2: number, m2: number) => {
    const l3 = Math.min(l2, n2 - 1)
    setState([n2, l3, Math.max(-l3, Math.min(l3, m2))])
  }

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const R = reach(n)
    const density = sample(0, R, 400, (r) => radialDensity(n, l, r))
    const top = Math.max(...density.map(([, y]) => y))
    const p = plot(ctx, { x: 10, y: 6, w: w - 18, h: h - 8 }, { x: [0, R], y: [0, top * 1.12], xLabel: 'distance from the nucleus (Bohr radii, 0.053 nm)', yLabel: 'Chance of finding the electron at each distance', yTicks: [] })
    curve(ctx, p, density, SIM.cyan, { width: 2.5, fill: 'rgba(77,227,255,0.18)' })
    clipped(ctx, p.box, () => {
      ctx.setLineDash([4, 5])
      ctx.lineWidth = 1.5
      for (const [r, color] of [[meanRadius(n, l), SIM.yellow], [n * n, SIM.axis]] as const) {
        ctx.strokeStyle = color
        line(ctx, p.px(r), p.box.y, p.px(r), p.box.y + p.box.h)
      }
      ctx.setLineDash([])
    })
    const right = p.box.x + p.box.w
    text(ctx, 'yellow: average distance', right, p.box.y + 10, { align: 'right', color: SIM.yellow, back: true })
    text(ctx, 'grey: Bohr’s orbit', right, p.box.y + 28, { align: 'right', color: DIM, back: true })
  }

  const name = form === 'lobes' ? NAMES[`${l} ${m}`] ?? (m ? `m = ±${Math.abs(m)}` : '') : m ? `m = ${String(m).replace('-', '−')}` : l ? 'm = 0' : ''
  const empty = nodes(n, l)
  return (
    <SimLayout
      stage={
        <>
          <div style={{ position: 'absolute', inset: '0 0 32% 0' }}>
            <Canvas camera={{ position: [0, 0.9, 3.5], fov: 42 }} dpr={[1, 2]} role="img" aria-label={`Cloud of points showing the ${n}${LETTERS[l]} orbital of hydrogen, coloured by phase`}>
              <Orbital cloud={cloud} size={1.75 * meanRadius(n, l) + 1.2} form={form} cut={cut === 'half'} playing={playing} turn={turn} />
              <OrbitControls enablePan={false} minDistance={1.2} maxDistance={6} />
            </Canvas>
          </div>
          <div style={{ position: 'absolute', inset: '68% 0 0 0' }}>
            <Stage2D draw={draw} label={`Radial distribution of the ${n}${LETTERS[l]} orbital`} />
          </div>
        </>
      }
      controls={
        <>
          <Choice label="Famous ones" value={`${n} ${l} ${m}`} options={FAMOUS} onChange={(v) => { setForm('lobes'); setState(v.split(' ').map(Number) as [number, number, number]) }} />
          <Slider label="n, energy level" value={n} min={1} max={6} step={1} onChange={(v) => change(v, l, m)} />
          <Slider label="l, angular momentum" value={l} min={0} max={Math.max(1, n - 1)} step={1} format={(v) => `${v} (${LETTERS[v]})`} onChange={(v) => change(n, v, m)} />
          <Slider label="m, its tilt" value={m} min={-Math.max(1, l)} max={Math.max(1, l)} step={1} format={(v) => String(v).replace('-', '−')} onChange={(v) => change(n, l, v)} />
          <Choice label="Kind" value={form} options={[{ value: 'waves', label: 'Definite m' }, { value: 'lobes', label: 'Chemist’s' }]} onChange={setForm} />
          <Choice label="Cloud" value={cut} options={[{ value: 'whole', label: 'Whole' }, { value: 'half', label: 'Cut in half' }]} onChange={setCut} />
          <Readout label="Orbital" value={`${n}${LETTERS[l]} ${name}`} />
          <Readout label="Energy" value={`${energy(n).toFixed(2).replace('-', '−')} eV`} />
          <Readout label="Average distance" value={`${(meanRadius(n, l) * BOHR_NM).toFixed(2)} nm`} />
          <Readout label="Empty shells" value={String(empty.shells)} />
          <Readout label="Empty planes and cones" value={String(empty.surfaces)} />
          <Slider label="Turn the cloud" value={turn} min={0} max={360} step={1} unit="°" format={(v) => v.toFixed(0)} onChange={(v) => { setPlaying(false); setTurn(v) }} />
          <SimButton onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</SimButton>
        </>
      }
      note={form === 'waves'
        ? 'Each dot is a place the electron might be found; crowded means likely. Colour is the phase of the wave. For m other than 0 the colours run round the axis, and that is the electron’s angular momentum: nothing moves but the phase. Raise n with l fixed to add empty shells. Cut the cloud in half to see inside. The picture is rescaled for each orbital, so read sizes from the graph. Electron spin and its tiny energy shifts are left out.'
        : 'These are the shapes in chemistry books, made by adding the +m and −m waves so that the phases cancel in some directions and double in others. Orange and blue have opposite signs, which decides whether two atoms’ orbitals add up to a bond. The energy depends only on n in hydrogen. The picture is rescaled for each orbital, so read sizes from the graph.'}
    />
  )
}

const vertex = /* glsl */ `
  attribute float phase;
  uniform float time, pixels, lobes;
  uniform bool cut;
  varying vec3 tint;
  varying float keep;
  vec3 wheel(float a) { return 0.56 + 0.44 * cos(a + vec3(0.0, -2.094, 2.094)); }
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    // Cuts away the half nearest the viewer
    vec3 toEye = normalize(vec3(cameraPosition.x, 0.0, cameraPosition.z));
    keep = cut && dot(world.xyz, toEye) > 0.0 ? 0.0 : 1.0;
    vec3 sign = cos(phase) > 0.0 ? vec3(1.0, 0.55, 0.2) : vec3(0.3, 0.6, 1.0);
    tint = mix(wheel(phase - time), sign, lobes);
    vec4 view = viewMatrix * world;
    gl_Position = projectionMatrix * view;
    gl_PointSize = clamp(pixels * 0.03 / -view.z, 1.5, 26.0);
  }
`
const fragment = /* glsl */ `
  varying vec3 tint;
  varying float keep;
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (keep < 0.5 || r > 1.0) discard;
    gl_FragColor = vec4(tint, 0.3 * (1.0 - r) * (1.0 - r));
  }
`

function Orbital({ cloud, size, form, cut, playing, turn }: { cloud: Cloud; size: number; form: Form; cut: boolean; playing: boolean; turn: number }) {
  const group = useRef<THREE.Group>(null)
  const { size: view, gl } = useThree()
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    // The orbital's axis is z; on screen it points up
    const p = new Float32Array(cloud.positions.length)
    for (let i = 0; i < p.length; i += 3) {
      p[i] = cloud.positions[i] / size
      p[i + 1] = cloud.positions[i + 2] / size
      p[i + 2] = -cloud.positions[i + 1] / size
    }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3))
    g.setAttribute('phase', new THREE.BufferAttribute(cloud.phases, 1))
    return g
  }, [cloud, size])
  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: vertex, fragmentShader: fragment, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { time: { value: 0 }, pixels: { value: 1 }, lobes: { value: 0 }, cut: { value: false } },
  }), [])
  useFrame((_, dt) => {
    const u = material.uniforms
    if (playing) u.time.value += Math.min(dt, 0.05) * 1.6
    u.pixels.value = view.height * gl.getPixelRatio()
    u.lobes.value = form === 'lobes' ? 1 : 0
    u.cut.value = cut
    if (!group.current) return
    // Definite-m states only change phase, so turning them as well would mislead
    if (playing) group.current.rotation.y += form === 'lobes' ? Math.min(dt, 0.05) * 0.3 : 0
    else group.current.rotation.y = (turn * Math.PI) / 180
  })
  return (
    <group ref={group} scale={1.15 * Math.min(1, view.width / view.height)}>
      <points geometry={geometry} material={material} frustumCulled={false} />
      <mesh>
        <sphereGeometry args={[0.008, 16, 12]} />
        <meshBasicMaterial color="#fff" />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.002, 0.002, 2.6, 8]} />
        <meshBasicMaterial color={SIM.text} transparent opacity={0.35} />
      </mesh>
    </group>
  )
}
