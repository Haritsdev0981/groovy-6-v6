import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function OceanMesh() {
  const meshRef = useRef<THREE.Mesh>(null)
  const timeRef = useRef(0)

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(20, 12, 60, 40)
    geo.rotateX(-Math.PI / 2)
    return geo
  }, [])

  useFrame((_, delta) => {
    if (!meshRef.current) return
    timeRef.current += delta * 0.6

    const pos = meshRef.current.geometry.attributes.position
    const arr = pos.array as Float32Array
    const t = timeRef.current

    for (let i = 0; i < arr.length; i += 3) {
      const x = arr[i]
      const z = arr[i + 2]
      arr[i + 1] =
        Math.sin(x * 0.5 + t) * 0.25 +
        Math.sin(z * 0.4 + t * 1.1) * 0.2 +
        Math.sin((x + z) * 0.3 + t * 0.7) * 0.15
    }

    pos.needsUpdate = true
    meshRef.current.geometry.computeVertexNormals()
  })

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, -1.8, 0]}>
      <meshStandardMaterial
        color="#1a4a7a"
        roughness={0.1}
        metalness={0.6}
        transparent
        opacity={0.85}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}
