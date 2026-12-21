'use client'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useLayoutEffect, useMemo, useRef, type ReactNode, type RefObject } from 'react'
import { CatmullRomCurve3, Color, CurvePath, LineCurve3, MathUtils, Object3D, QuadraticBezierCurve3, Shape, Vector3, type Curve, type Group, type InstancedMesh, type MeshStandardMaterial } from 'three'
import type { Trade } from '@/lib/trades'

type P = [number, number, number]
type Active = RefObject<Trade>
const C = { wall: '#ffffff', wallSide: '#eef4f3', floor: '#d9c3a1', soil: '#6b5444', grass: '#7fae87', pipe: '#0b5b3e', duct: '#7cc4e4', tile: '#3b4a50', batten: '#c79a5b', membrane: '#e2a72e', furniture: '#c9d6d2' }
const WX = 2.2, WZ = 1.6, F2 = 1.55, EAVE = 3.1, RIDGE = 4.75
const slope = Math.hypot(WZ + 0.25, RIDGE - EAVE + 0.2)
const pitch = Math.atan2(RIDGE - EAVE + 0.2, WZ + 0.25)

function Box({ at, size, color, shadow = true }: { at: P; size: P; color: string; shadow?: boolean }) {
  return <mesh position={at} castShadow={shadow} receiveShadow><boxGeometry args={size} /><meshStandardMaterial color={color} roughness={0.85} /></mesh>
}

/** Straight runs joined by rounded elbows, the way pipe is actually fitted. */
function route(points: P[], r = 0.12): Curve<Vector3> {
  const v = points.map((p) => new Vector3(...p))
  const path = new CurvePath<Vector3>()
  let from = v[0]
  for (let i = 1; i < v.length; i++) {
    if (i === v.length - 1) { path.add(new LineCurve3(from, v[i])); break }
    const before = v[i].clone().add(v[i - 1].clone().sub(v[i]).setLength(r))
    const after = v[i].clone().add(v[i + 1].clone().sub(v[i]).setLength(r))
    path.add(new LineCurve3(from, before))
    path.add(new QuadraticBezierCurve3(before, v[i], after))
    from = after
  }
  return new CatmullRomCurve3(path.getSpacedPoints(90), false, 'catmullrom', 0.1)
}

/** Eases a system between its resting and highlighted look. */
function useHighlight(active: Active, trade: Trade, apply: (amount: number) => void) {
  const amount = useRef(trade === 'plumbing' ? 1 : 0)
  useFrame((_, dt) => {
    amount.current = MathUtils.damp(amount.current, active.current === trade ? 1 : 0, 5, Math.min(dt, 0.05))
    apply(amount.current)
  })
}

const ghost = new Color('#b9c9c4')
function tint(mat: MeshStandardMaterial | null, color: Color, amount: number) {
  if (!mat) return
  mat.color.copy(ghost).lerp(color, 0.25 + 0.75 * amount)
  mat.emissive.copy(color)
  mat.emissiveIntensity = amount * 0.28
}

const pipeRuns: P[][] = [
  [[-3.7, -0.45, 2.62], [1.7, -0.45, 2.62], [1.7, -0.45, -1.35], [1.7, 2.05, -1.35], [-1.0, 2.05, -1.35], [-1.0, 2.25, -1.35]],
  [[1.7, 0.75, -1.35], [0.35, 0.75, -1.35], [0.35, 1.0, -1.35]],
]
function Water({ active }: { active: Active }) {
  const curves = useMemo(() => pipeRuns.map((p) => route(p)), [])
  const mats = useRef<(MeshStandardMaterial | null)[]>([])
  const drops = useRef<InstancedMesh>(null)
  const color = useMemo(() => new Color(C.pipe), [])
  const clock = useRef(0)
  const dummy = useMemo(() => new Object3D(), [])
  const COUNT = 26
  useHighlight(active, 'plumbing', (a) => {
    mats.current.forEach((m) => tint(m, color, a))
    if (!drops.current) return
    for (let i = 0; i < COUNT; i++) {
      const second = i >= 20
      const n = second ? 6 : 20
      const t = (clock.current * (second ? 0.24 : 0.075) + (i % 20) / n) % 1
      curves[second ? 1 : 0].getPoint(t, dummy.position)
      dummy.scale.setScalar(Math.max(0.0001, a * Math.min(1, t * 30, (1 - t) * 14)))
      dummy.updateMatrix()
      drops.current.setMatrixAt(i, dummy.matrix)
    }
    drops.current.instanceMatrix.needsUpdate = true
  })
  useFrame((_, dt) => { clock.current += Math.min(dt, 0.05) })
  return (
    <group>
      {curves.map((c, i) => (
        <mesh key={i} castShadow><tubeGeometry args={[c, 160, 0.07, 12]} /><meshStandardMaterial ref={(m) => { mats.current[i] = m }} roughness={0.35} metalness={0.15} /></mesh>
      ))}
      <instancedMesh ref={drops} args={[undefined, undefined, COUNT]} frustumCulled={false}><sphereGeometry args={[0.105, 14, 14]} /><meshStandardMaterial color="#bfe9fa" emissive="#6cc6ec" emissiveIntensity={0.5} roughness={0.2} /></instancedMesh>
    </group>
  )
}

const vents: P[] = [[-1.35, 2.72, -1.1], [0.9, 2.72, -1.1], [-1.2, 1.2, -1.1]]
function Air({ active }: { active: Active }) {
  const mats = useRef<(MeshStandardMaterial | null)[]>([])
  const fan = useRef<Group>(null)
  const puffs = useRef<InstancedMesh>(null)
  const color = useMemo(() => new Color(C.duct), [])
  const clock = useRef(0)
  const dummy = useMemo(() => new Object3D(), [])
  const COUNT = 36
  useFrame((_, dt) => { clock.current += Math.min(dt, 0.05) })
  useHighlight(active, 'hvac', (a) => {
    mats.current.forEach((m) => tint(m, color, a))
    if (fan.current) fan.current.rotation.z = -clock.current * 7
    if (!puffs.current) return
    for (let i = 0; i < COUNT; i++) {
      const vent = vents[i % 3]
      const t = (clock.current * 0.32 + i / COUNT) % 1
      const spread = Math.sin(i * 12.9) * 0.5
      dummy.position.set(vent[0] + spread * t, vent[1] - t * 0.95, vent[2] + t * (0.9 + Math.cos(i * 7.3) * 0.4))
      dummy.scale.setScalar(Math.max(0.0001, a * Math.sin(Math.PI * t) * (0.7 + 0.5 * t)))
      dummy.updateMatrix()
      puffs.current.setMatrixAt(i, dummy.matrix)
    }
    puffs.current.instanceMatrix.needsUpdate = true
  })
  const mat = (i: number) => <meshStandardMaterial ref={(m) => { mats.current[i] = m }} roughness={0.5} />
  return (
    <group>
      <mesh position={[0.2, 2.9, -1.2]} castShadow><boxGeometry args={[4.1, 0.27, 0.36]} />{mat(0)}</mesh>
      <mesh position={[-1.95, 2.1, -1.2]} castShadow><boxGeometry args={[0.27, 1.5, 0.3]} />{mat(1)}</mesh>
      <mesh position={[-1.4, 1.35, -1.2]} castShadow><boxGeometry args={[1.35, 0.22, 0.3]} />{mat(2)}</mesh>
      <mesh position={[2.42, 1.65, -1.2]} castShadow><boxGeometry args={[0.27, 2.76, 0.3]} />{mat(3)}</mesh>
      <group position={[2.95, 0.5, -0.95]}>
        <Box at={[0, 0, 0]} size={[0.95, 0.95, 0.6]} color="#f7faf9" />
        <mesh position={[0, 0, 0.31]}><cylinderGeometry args={[0.37, 0.37, 0.02, 32]} />{mat(4)}</mesh>
        <mesh position={[0, 0, 0.315]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.38, 0.38, 0.02, 36]} /><meshStandardMaterial color="#24413a" /></mesh>
        <group ref={fan} position={[0, 0, 0.35]}>{[0, 1, 2, 3].map((i) => <mesh key={i} rotation-z={(i * Math.PI) / 2}><planeGeometry args={[0.12, 0.66]} /><meshStandardMaterial color="#cfe9f5" side={2} /></mesh>)}</group>
      </group>
      <instancedMesh ref={puffs} args={[undefined, undefined, COUNT]} frustumCulled={false}><sphereGeometry args={[0.085, 12, 12]} /><meshStandardMaterial color="#e9f8ff" emissive="#8fd6f3" emissiveIntensity={0.55} transparent opacity={0.85} /></instancedMesh>
    </group>
  )
}

/** One slope of roof. Local z runs down the slope from the ridge. */
function Tiles({ width, rows = 9 }: { width: number; rows?: number }) {
  const ref = useRef<InstancedMesh>(null)
  const cols = Math.round(width / 0.34)
  const w = width / cols, d = slope / rows
  useLayoutEffect(() => {
    const o = new Object3D(), shade = new Color()
    let i = 0
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++, i++) {
      o.position.set(-width / 2 + w * (c + 0.5), 0.03, d * (r + 0.5))
      o.rotation.x = 0.09
      o.updateMatrix()
      ref.current!.setMatrixAt(i, o.matrix)
      ref.current!.setColorAt(i, shade.set(C.tile).offsetHSL(0, 0, (Math.sin(i * 91.7) * 0.5 + (r % 2) * 0.35) * 0.05))
    }
    ref.current!.instanceMatrix.needsUpdate = true
    if (ref.current!.instanceColor) ref.current!.instanceColor.needsUpdate = true
  }, [cols, d, rows, w, width])
  return <instancedMesh ref={ref} args={[undefined, undefined, rows * cols]} castShadow receiveShadow><boxGeometry args={[w * 0.95, 0.055, d * 1.12]} /><meshStandardMaterial roughness={0.75} /></instancedMesh>
}

function Roof({ active }: { active: Active }) {
  const layers = useRef<(Group | null)[]>([])
  useHighlight(active, 'roofing', (a) => layers.current.forEach((l, i) => { if (l) l.position.y = 0.05 + i * 0.055 + a * (0.22 + i * 0.36) }))
  const layer = (i: number, children: ReactNode) => <group ref={(g) => { layers.current[i] = g }}>{children}</group>
  const width = 2.75, x = -WX - 0.2 + width / 2
  return (
    <group>
      <group position={[0, RIDGE, 0]} rotation={[-pitch, Math.PI, 0]}><Tiles width={WX * 2 + 0.4} /></group>
      {[-2, -1.2, -0.4, 0.4, 1.2, 2].map((rx) => (
        <group key={rx} position={[rx, RIDGE - 0.06, 0]} rotation-x={pitch}><Box at={[0, -0.04, slope / 2]} size={[0.09, 0.12, slope]} color={C.batten} /></group>
      ))}
      <group position={[x, RIDGE, 0]} rotation-x={pitch}>
        {layer(0, <Box at={[0, 0, slope / 2]} size={[width, 0.03, slope]} color={C.membrane} />)}
        {layer(1, Array.from({ length: 7 }, (_, i) => <Box key={i} at={[0, 0, 0.15 + i * (slope / 7)]} size={[width, 0.04, 0.07]} color={C.batten} />))}
        {layer(2, <Tiles width={width} />)}
      </group>
      <Box at={[0, RIDGE + 0.06, 0]} size={[WX * 2 + 0.42, 0.12, 0.2]} color="#2f3c41" />
    </group>
  )
}

function Shell() {
  const gable = useMemo(() => {
    const s = new Shape()
    s.moveTo(-WZ, 0); s.lineTo(WZ, 0); s.lineTo(WZ, EAVE); s.lineTo(0, RIDGE - 0.1); s.lineTo(-WZ, EAVE); s.closePath()
    return s
  }, [])
  return (
    <group>
      <Box at={[0.35, -0.06, 0.1]} size={[8.2, 0.12, 5]} color={C.grass} />
      <Box at={[0.35, -0.47, 0.1]} size={[8.2, 0.7, 5]} color={C.soil} />
      <Box at={[0, 0.03, 0]} size={[WX * 2, 0.1, WZ * 2]} color={C.floor} />
      <Box at={[0, F2, 0]} size={[WX * 2, 0.12, WZ * 2]} color={C.floor} />
      <Box at={[0, EAVE / 2, -WZ]} size={[WX * 2, EAVE, 0.12]} color={C.wall} />
      <mesh position={[-WX - 0.06, 0, 0]} rotation-y={-Math.PI / 2} castShadow receiveShadow><extrudeGeometry args={[gable, { depth: 0.12, bevelEnabled: false }]} /><meshStandardMaterial color={C.wallSide} roughness={0.9} side={2} /></mesh>
      <Box at={[0.1, 0.8, -0.65]} size={[0.08, 1.45, 1.8]} color={C.wall} />
      <Box at={[0.1, 2.3, -0.65]} size={[0.08, 1.45, 1.8]} color={C.wall} />
      {/* Kitchen, sitting room, bathroom, bedroom */}
      <Box at={[0.75, 0.5, -1.2]} size={[1.05, 0.85, 0.55]} color="#e7efec" /><Box at={[0.75, 0.94, -1.2]} size={[1.1, 0.06, 0.6]} color="#24413a" />
      <Box at={[1.1, 0.45, 0.45]} size={[0.8, 0.07, 0.7]} color={C.batten} /><Box at={[1.1, 0.25, 0.45]} size={[0.12, 0.4, 0.12]} color={C.batten} />
      <Box at={[-1.2, 0.27, -0.55]} size={[1.3, 0.35, 0.6]} color={C.pipe} /><Box at={[-1.2, 0.55, -0.82]} size={[1.3, 0.5, 0.18]} color={C.pipe} />
      <Box at={[-1.2, 0.09, 0.55]} size={[1.5, 0.03, 0.8]} color="#dfeaf0" />
      <Box at={[-1.0, 1.95, -0.75]} size={[1.35, 0.42, 0.62]} color="#ffffff" /><Box at={[-1.0, 2.155, -0.75]} size={[1.15, 0.03, 0.44]} color="#9fd6ee" />
      <Box at={[1.15, 1.84, -0.35]} size={[1.0, 0.26, 1.5]} color="#ffffff" /><Box at={[1.15, 1.99, -0.1]} size={[1.04, 0.1, 1.05]} color={C.membrane} />
      {/* Trees */}
      {([[-3.1, 1.25], [3.75, -1.75]] as const).map(([x, z]) => (
        <group key={x} position={[x, 0, z]}><Box at={[0, 0.25, 0]} size={[0.12, 0.5, 0.12]} color={C.soil} /><mesh position={[0, 0.85, 0]} castShadow><icosahedronGeometry args={[0.5, 1]} /><meshStandardMaterial color="#3e7f5c" flatShading /></mesh></group>
      ))}
    </group>
  )
}

function Rig({ children, still }: { children: ReactNode; still: boolean }) {
  const ref = useRef<Group>(null)
  const { size, camera } = useThree()
  useLayoutEffect(() => {
    camera.position.set(5.2, 4.7, 9.6).multiplyScalar(size.width / size.height < 1.15 ? 1.36 : 1.17)
    camera.lookAt(0.35, 1.55, 0)
  }, [camera, size])
  useFrame(({ pointer }, dt) => {
    if (ref.current) ref.current.rotation.y = MathUtils.damp(ref.current.rotation.y, still ? 0 : pointer.x * 0.16, 3, Math.min(dt, 0.05))
  })
  return <group ref={ref}>{children}</group>
}

/** Redraws a short burst when the choice changes, for visitors who paused or prefer less motion. */
function Settle({ trade, still }: { trade: Trade; still: boolean }) {
  const advance = useThree((s) => s.advance)
  useLayoutEffect(() => {
    if (!still) return
    let raf = requestAnimationFrame(() => { for (let i = 0; i < 80; i++) advance(performance.now() / 1000 + i * 0.05) })
    return () => cancelAnimationFrame(raf)
  }, [advance, still, trade])
  return null
}

export default function HouseScene({ trade, still, visible, onReady }: { trade: Trade; still: boolean; visible: boolean; onReady: () => void }) {
  const active = useRef<Trade>(trade)
  useLayoutEffect(() => { active.current = trade }, [trade])
  return (
    <Canvas shadows="percentage" dpr={[1, 1.75]} camera={{ fov: 32, near: 0.1, far: 60 }} frameloop={still || !visible ? 'never' : 'always'} onCreated={onReady} aria-hidden>
      <hemisphereLight args={['#ffffff', '#b9cfc4', 1.7]} />
      <directionalLight position={[6, 10, 7]} intensity={2.3} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.03}>
        <orthographicCamera attach="shadow-camera" args={[-7, 7, 7, -7, 0.1, 30]} />
      </directionalLight>
      <Rig still={still}><Shell /><Water active={active} /><Air active={active} /><Roof active={active} /></Rig>
      <Settle trade={trade} still={still} />
    </Canvas>
  )
}
