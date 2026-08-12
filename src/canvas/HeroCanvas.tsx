import { Suspense, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'
import { OceanMesh } from './OceanMesh'
import { FloatingShip } from './FloatingShip'
import { Particles } from './Particles'

// Camera rig — follows mouse with gentle parallax
function CameraRig() {
  const { camera, gl } = useThree()
  const target = useRef(new THREE.Vector3(0, 0, 6))
  const mouse  = useRef({ x: 0, y: 0 })

  const canvas = gl.domElement
  canvas.addEventListener('mousemove', (e) => {
    mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
    mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
  }, { passive: true })

  useFrame(() => {
    target.current.x += (mouse.current.x * 0.5 - target.current.x) * 0.05
    target.current.y += (mouse.current.y * 0.3 - target.current.y) * 0.05
    camera.position.x += (target.current.x * 0.3 - camera.position.x) * 0.03
    camera.position.y += (target.current.y * 0.2 - camera.position.y) * 0.03
    camera.lookAt(0, -0.5, 0)
  })

  return null
}

// Floating treasure chest
function TreasureChest() {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.position.y = -0.5 + Math.sin(state.clock.elapsedTime * 0.7 + 2) * 0.18
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.2
  })

  return (
    <group ref={groupRef} position={[-2.5, -0.5, 0.5]} scale={0.45}>
      <mesh>
        <boxGeometry args={[1.4, 0.9, 1.0]} />
        <meshStandardMaterial color="#6B4C2A" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.52, 0]}>
        <boxGeometry args={[1.4, 0.18, 1.0]} />
        <meshStandardMaterial color="#5C3A1E" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.05, 0.52]}>
        <boxGeometry args={[0.22, 0.22, 0.05]} />
        <meshStandardMaterial color="#D4A843" emissive="#D4A843" emissiveIntensity={0.6} metalness={0.9} roughness={0.1} />
      </mesh>
      {[-0.4, 0.4].map((x, i) => (
        <mesh key={i} position={[x, 0, 0]}>
          <boxGeometry args={[0.06, 0.95, 1.04]} />
          <meshStandardMaterial color="#D4A843" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
    </group>
  )
}

// Floating compass
function FloatingCompass() {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.position.y = 0.4 + Math.sin(state.clock.elapsedTime * 0.5 + 4) * 0.12
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.3
  })

  return (
    <group ref={groupRef} position={[3, 0.4, -1]} scale={0.5}>
      <mesh>
        <cylinderGeometry args={[0.7, 0.7, 0.12, 32]} />
        <meshStandardMaterial color="#B8902E" metalness={0.9} roughness={0.1} emissive="#D4A843" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.04, 32]} />
        <meshStandardMaterial color="#aaccff" metalness={0.1} roughness={0} transparent opacity={0.4} />
      </mesh>
      <mesh position={[0, 0.1, 0]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.08, 1.0, 0.03]} />
        <meshStandardMaterial color="#9B2335" emissive="#9B2335" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}

/* ── Scene — receives scrollProgressRef from HeroCanvas ── */
interface SceneProps {
  scrollProgressRef: React.RefObject<number>
}

function Scene({ scrollProgressRef }: SceneProps) {
  return (
    <>
      <CameraRig />

      {/* Lighting */}
      <ambientLight intensity={0.4} color="#b8d4ff" />
      <pointLight position={[2, 3, 2]} intensity={2.5} color="#D4A843" distance={12} />
      <pointLight position={[-3, 2, -2]} intensity={1.2} color="#2E6EA6" distance={10} />
      <directionalLight position={[0, 5, 5]} intensity={0.8} color="#ffffff" />

      {/* Fog for depth */}
      <fog attach="fog" args={['#0D1B3E', 8, 22]} />

      {/* Scene elements */}
      <Stars radius={50} depth={30} count={800} factor={2} fade speed={0.5} />
      <OceanMesh />
      <FloatingShip scrollProgressRef={scrollProgressRef} />
      <TreasureChest />
      <FloatingCompass />
      <Particles count={150} />
    </>
  )
}

/* ── HeroCanvas — receives scrollProgressRef from HeroSection ── */
interface HeroCanvasProps {
  scrollProgressRef: React.RefObject<number>
}

export function HeroCanvas({ scrollProgressRef }: HeroCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 6], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Suspense fallback={null}>
        <Scene scrollProgressRef={scrollProgressRef} />
      </Suspense>
    </Canvas>
  )
}
