"use client"

import { useRef, useState, useEffect, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PresentationControls, Float, Environment } from '@react-three/drei'
import { Vector3 } from 'three'

// Basic wallet model using geometry
function WalletModel({ scrollY }) {
  const modelRef = useRef()
  
  // Animate based on scroll
  useFrame((state) => {
    if (modelRef.current) {
      modelRef.current.rotation.y = state.clock.elapsedTime * 0.15
      modelRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      
      // Apply scroll effect
      const scrollEffect = scrollY.current / 1000
      modelRef.current.rotation.x = scrollEffect * 0.5
    }
  })

  return (
    <group ref={modelRef}>
      {/* Main wallet body */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[2, 3, 0.4]} />
        <meshStandardMaterial color="#3B82F6" metalness={0.5} roughness={0.3} />
      </mesh>
      
      {/* Wallet details */}
      <mesh position={[0, 0, 0.25]} castShadow>
        <boxGeometry args={[1.8, 1, 0.1]} />
        <meshStandardMaterial color="#1E40AF" metalness={0.5} roughness={0.2} />
      </mesh>
      
      {/* Card */}
      <mesh position={[0, -0.7, 0.35]} rotation={[0, 0, 0]} castShadow>
        <boxGeometry args={[1.6, 0.9, 0.05]} />
        <meshStandardMaterial color="#F5F5F5" metalness={0.8} roughness={0.1} />
      </mesh>
      
      {/* Bitcoin logo */}
      <mesh position={[0.5, 0.8, 0.35]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.1, 32]} />
        <meshStandardMaterial color="#F7931A" metalness={0.8} roughness={0.1} />
      </mesh>
      
      {/* Ethereum logo */}
      <mesh position={[-0.5, 0.8, 0.35]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.1, 6]} />
        <meshStandardMaterial color="#627EEA" metalness={0.8} roughness={0.1} />
      </mesh>
    </group>
  )
}

// Fallback for when 3D isn't loaded yet
function Fallback() {
  return null // Return nothing as fallback
}

export default function HeroScene() {
  const scrollY = useRef(0)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    
    // Update scroll position
    const handleScroll = () => {
      scrollY.current = window.scrollY
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Only render on client
  if (!isMounted) return null

  return (
    <div className="w-full h-[400px] md:h-[500px]">
      <Canvas
        camera={{ position: new Vector3(0, 0, 5), fov: 45 }}
        dpr={[1, 2]}
        shadows
      >
        <color attach="background" args={['#f8fafc']} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} castShadow />
        <PresentationControls
          global
          rotation={[0, 0, 0]}
          polar={[-0.2, 0.2]}
          azimuth={[-0.5, 0.5]}
          config={{ mass: 1, tension: 170, friction: 26 }}
        >
          <Float
            rotationIntensity={0.5}
            floatIntensity={0.5}
          >
            <Suspense fallback={<Fallback />}>
              <WalletModel scrollY={scrollY} />
            </Suspense>
          </Float>
        </PresentationControls>
        <Environment preset="city" />
      </Canvas>
    </div>
  )
} 