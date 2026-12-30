import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Bloom, EffectComposer, ToneMapping } from '@react-three/postprocessing'
import { PerformanceMonitor } from '@react-three/drei'
import { ToneMappingMode } from 'postprocessing'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { GALAXIES, galaxyById } from '../data/curriculum'
import { useReducedMotion } from '../lib/motion'
import { href, useRoute, type Route } from '../lib/route'
import { useStore, type Quality } from '../lib/store'
import { useClock } from './clock'
import { useControls } from './controls'
import { Galaxy } from './Galaxy'
import { setHotGalaxy, useHotGalaxy } from './hot'
import { MarkerLayer } from './markers'
import { planetLooks, planetMaterial, SUN } from './planetLook'
import { Planets } from './Planets'
import { rig } from './rig'
import { Ship } from './Ship'
import { Sky } from './Sky'
import { Strings } from './Strings'
import { FOV, viewFor, type Home } from './views'
import { Visit } from './Visit'
import './world.css'

/** The whole map is one continuous space. The route only decides where the camera goes and what is detailed. */
export default function World() {
  const quality = useStore((s) => s.quality)
  return <MapCanvas key={quality} quality={quality} />
}

function MapCanvas({ quality }: { quality: Quality }) {
  const paused = useStore((s) => s.openSim !== null)
  /** Drop smoothing, then glow, then resolution only after sustained slow frames. */
  const [relief, setRelief] = useState(0)
  const high = quality === 'high'
  const glow = high && relief < 2
  const coarse = relief >= (high ? 3 : 1)
  return (
    <div className="world">
      <div className="map-controls glass" role="group" aria-label="Map controls">
        <button aria-label="Zoom in" onClick={() => rig.zoomBy(-0.22)}>+</button>
        <button aria-label="Zoom out" onClick={() => rig.zoomBy(0.22)}>−</button>
        <button onClick={() => rig.reset()}>Reset view</button>
      </div>
      <Canvas aria-hidden="true" dpr={coarse ? 0.8 : high && !relief ? [1, 1.5] : 1} frameloop={paused ? 'never' : 'always'}
        gl={{ antialias: false, powerPreference: 'high-performance' }} camera={{ fov: FOV, near: 0.05, far: 1200 }}>
        <color attach="background" args={['#03040b']} />
        {!coarse && <SpeedWatch onSlow={() => setRelief((r) => r + 1)} />}
        <Scene />
        {glow && (
          <EffectComposer multisampling={relief ? 0 : 2}>
            <Bloom mipmapBlur intensity={0.75} luminanceThreshold={0.62} luminanceSmoothing={0.35} radius={0.68} />
            <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  )
}

/** Loading is slow everywhere, so it does not count. */
function SpeedWatch({ onSlow }: { onSlow: () => void }) {
  const [settled, setSettled] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setSettled(true), 5000)
    return () => clearTimeout(timer)
  }, [])
  return settled && <PerformanceMonitor iterations={6} onDecline={onSlow} />
}

/** The last place visited: where the ship is, and where a phone starts looking at the map. */
function useHome(route: Route) {
  const [home, setHome] = useState<Home>({ galaxy: GALAXIES[0].id, topic: null })
  const galaxy = 'galaxy' in route ? route.galaxy : home.galaxy
  const topic = route.level === 'topic' ? route.topic : galaxy === home.galaxy ? home.topic : null
  if (galaxy === home.galaxy && topic === home.topic) return home
  const next = { galaxy, topic }
  setHome(next)
  return next
}

/** A galaxy's planets stay until the camera has flown away from them. */
function useOpenGalaxies(active: string | null) {
  const [open, setOpen] = useState<string[]>(active ? [active] : [])
  if (active && !open.includes(active)) setOpen([...open, active])
  useEffect(() => {
    const timer = setTimeout(() => setOpen(active ? [active] : []), 2300)
    return () => clearTimeout(timer)
  }, [active])
  return open
}

function Scene() {
  const route = useRoute()
  const quality = useStore((s) => s.quality)
  const active = 'galaxy' in route ? route.galaxy : null
  const topic = route.level === 'topic' ? route.topic : null
  const home = useHome(route)
  const open = useOpenGalaxies(active)
  const hot = useHotGalaxy()

  useClock()
  useCamera(route, home)
  useControls()
  useWarmPlanets(quality)
  useEffect(() => {
    // Whatever was under the pointer has moved
    setHotGalaxy(null)
    useStore.getState().setHovered(null)
  }, [route])

  return (
    <>
      <Lights />
      <Sky quality={quality} />
      <Strings active={active} hot={hot} />
      {GALAXIES.map((g) => (
        <Galaxy key={g.id} galaxy={g} active={g.id === active} visiting={topic !== null && g.id === active} away={active !== null && g.id !== active} hot={active === null && g.id === hot} quality={quality} />
      ))}
      {open.map((id) => <Planets key={id} galaxy={galaxyById.get(id)!} open={topic} labelled={id === active} />)}
      {topic && <Visit key={topic} id={topic} />}
      <Ship route={route} home={home} />
      <MarkerLayer />
    </>
  )
}

function useCamera(route: Route, home: Home) {
  const { width, height } = useThree((s) => s.size)
  const still = useReducedMotion()
  const place = useRef('')
  useLayoutEffect(() => {
    const view = viewFor(route, width, height, home)
    if (place.current === href(route)) return rig.resize(view)
    place.current = href(route)
    rig.fly(view, route.level, still)
  }, [route, width, height, home, still])
  // Before anything else, so every part of the scene sees this frame's camera
  useFrame(({ camera }, dt) => rig.update(camera as THREE.PerspectiveCamera, width, height, Math.min(dt, 0.1), still), -2)
}

/** Key light from over the left shoulder, as in the planet shader, and a cool light from behind. */
function Lights() {
  const key = useRef<THREE.DirectionalLight>(null)
  const back = useRef<THREE.DirectionalLight>(null)
  const { gl, scene } = useThree()
  useEffect(() => {
    const maker = new THREE.PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const target = maker.fromScene(room, 0.04)
    scene.environment = target.texture
    scene.environmentIntensity = 0.32
    room.dispose()
    maker.dispose()
    return () => {
      scene.environment = null
      target.dispose()
    }
  }, [gl, scene])
  useFrame(({ camera }) => {
    key.current!.position.copy(SUN).applyQuaternion(camera.quaternion)
    back.current!.position.set(0.7, 0.2, -0.7).applyQuaternion(camera.quaternion)
  })
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight ref={key} intensity={2.6} />
      <directionalLight ref={back} intensity={1.3} color="#8fb0ff" />
    </>
  )
}

/** Compiles the planet shaders while the map is still showing, so the first flight in is smooth. */
function useWarmPlanets(quality: Quality) {
  const { gl, camera, scene } = useThree()
  useEffect(() => {
    const samples = new THREE.Group()
    const geometry = new THREE.PlaneGeometry()
    // Seven neighbours are seven kinds
    for (const look of planetLooks([...'1234567'], ['#ffffff', '#ffffff'])) {
      samples.add(new THREE.Mesh(geometry, planetMaterial(look, new THREE.Color())))
    }
    // Shaders that draw into post-processing are compiled differently from those that draw to the screen
    const target = quality === 'high' ? new THREE.WebGLRenderTarget(1, 1) : null
    gl.setRenderTarget(target)
    void gl.compileAsync(samples, camera, scene)
    gl.setRenderTarget(null)
    // Kept until the end: three drops a compiled shader when its last material goes
    return () => {
      target?.dispose()
      geometry.dispose()
      for (const mesh of samples.children as THREE.Mesh<THREE.PlaneGeometry, THREE.Material>[]) mesh.material.dispose()
    }
  }, [gl, camera, scene, quality])
}
