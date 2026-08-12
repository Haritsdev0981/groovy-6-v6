import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Float } from '@react-three/drei'

interface FloatingShipProps {
  /** Ref yang berisi scrollYProgress (0–1) dari HeroSection.
   *  Disimpan sebagai ref agar tidak trigger re-render Three.js.
   */
  scrollProgressRef: React.RefObject<number>
}

// Posisi awal kapal (saat scroll = 0)
const SHIP_X_START = 1
// Posisi akhir (saat scroll = 1) — kapal berlayar keluar ke kiri
const SHIP_X_END   = -7

export function FloatingShip({ scrollProgressRef }: FloatingShipProps) {
  const groupRef   = useRef<THREE.Group>(null)
  const timeRef    = useRef(0)
  // current X position untuk lerp — mulai di posisi awal
  const currentX   = useRef(SHIP_X_START)

  useFrame((_, delta) => {
    if (!groupRef.current) return

    timeRef.current += delta * 0.4

    // ── Baca scroll progress dari ref (0–1) ──────────────
    const progress  = scrollProgressRef.current ?? 0
    const targetX   = SHIP_X_START + (SHIP_X_END - SHIP_X_START) * progress

    // ── Lerp posisi X agar gerakan smooth ────────────────
    // Saat scroll cepat lerp agak lebih cepat (0.08),
    // saat scroll lambat/balik lerp lebih halus (0.06)
    const lerpSpeed = 0.07
    currentX.current += (targetX - currentX.current) * lerpSpeed

    groupRef.current.position.x = currentX.current

    // ── Rocking animation tetap berjalan ─────────────────
    groupRef.current.rotation.z = Math.sin(timeRef.current) * 0.05
    groupRef.current.rotation.x = Math.sin(timeRef.current * 0.7) * 0.03

    // ── Sedikit miring ke kiri saat bergerak (wake tilt) ─
    // makin cepat gerak, makin miring (max 0.08 rad ≈ 4.6°)
    const velocity = Math.abs(targetX - currentX.current)
    const tiltZ    = -Math.min(velocity * 0.015, 0.08) // negatif = miring ke kiri/depan
    groupRef.current.rotation.z += tiltZ
  })

  return (
    <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.5}>
      <group ref={groupRef} position={[SHIP_X_START, -0.8, -1]} scale={0.85}>
        {/* Hull main body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.4, 0.5, 1.0]} />
          <meshStandardMaterial color="#5C3A1E" roughness={0.8} metalness={0.1} />
        </mesh>

        {/* Hull bottom curve (narrower) */}
        <mesh position={[0, -0.3, 0]}>
          <boxGeometry args={[2.0, 0.35, 0.75]} />
          <meshStandardMaterial color="#4a2e16" roughness={0.9} metalness={0.05} />
        </mesh>

        {/* Deck */}
        <mesh position={[0, 0.28, 0]}>
          <boxGeometry args={[2.3, 0.08, 0.95]} />
          <meshStandardMaterial color="#8B6340" roughness={0.7} />
        </mesh>

        {/* Cabin */}
        <mesh position={[0.7, 0.58, 0]}>
          <boxGeometry args={[0.85, 0.55, 0.8]} />
          <meshStandardMaterial color="#6B4C2A" roughness={0.8} />
        </mesh>

        {/* Cabin roof */}
        <mesh position={[0.7, 0.9, 0]}>
          <boxGeometry args={[0.9, 0.12, 0.85]} />
          <meshStandardMaterial color="#4a2e16" roughness={0.9} />
        </mesh>

        {/* Windows on cabin */}
        {[-0.18, 0.18].map((z, i) => (
          <mesh key={i} position={[1.15, 0.58, z]}>
            <boxGeometry args={[0.04, 0.16, 0.16]} />
            <meshStandardMaterial color="#D4A843" emissive="#D4A843" emissiveIntensity={0.5} />
          </mesh>
        ))}

        {/* Main mast */}
        <mesh position={[-0.3, 1.0, 0]}>
          <cylinderGeometry args={[0.04, 0.05, 2.2, 8]} />
          <meshStandardMaterial color="#3d2009" roughness={0.95} />
        </mesh>

        {/* Cross beam (yard) */}
        <mesh position={[-0.3, 1.5, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 1.6, 8]} />
          <meshStandardMaterial color="#3d2009" roughness={0.95} />
        </mesh>

        {/* Main sail */}
        <mesh position={[-0.3, 1.1, 0]}>
          <planeGeometry args={[1.4, 0.85]} />
          <meshStandardMaterial
            color="#F5EDD6"
            roughness={0.9}
            side={THREE.DoubleSide}
            transparent
            opacity={0.92}
          />
        </mesh>

        {/* Skull flag */}
        <mesh position={[-0.3, 2.1, 0]}>
          <planeGeometry args={[0.35, 0.24]} />
          <meshStandardMaterial color="#1a1a1a" roughness={1} side={THREE.DoubleSide} />
        </mesh>

        {/* Bow (front point) */}
        <mesh position={[-1.3, -0.05, 0]} rotation={[0, 0, -Math.PI / 12]}>
          <boxGeometry args={[0.25, 0.35, 0.7]} />
          <meshStandardMaterial color="#5C3A1E" roughness={0.85} />
        </mesh>

        {/* Stern (back) */}
        <mesh position={[1.35, 0.1, 0]}>
          <boxGeometry args={[0.2, 0.5, 0.85]} />
          <meshStandardMaterial color="#5C3A1E" roughness={0.85} />
        </mesh>

        {/* Gold trim */}
        {[-0.4, 0, 0.4].map((z, i) => (
          <mesh key={i} position={[0, 0.04, z * 0.9]}>
            <boxGeometry args={[2.38, 0.06, 0.03]} />
            <meshStandardMaterial
              color="#D4A843"
              emissive="#D4A843"
              emissiveIntensity={0.3}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        ))}

        {/* Cannon */}
        <mesh position={[-0.6, 0.05, 0.52]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.08, 0.45, 8]} />
          <meshStandardMaterial color="#2a2a2a" roughness={0.6} metalness={0.7} />
        </mesh>
      </group>
    </Float>
  )
}
