"use client"

import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Sparkles } from "@react-three/drei"
import * as THREE from "three"

function ChainLinks({ variant = "chain" }: { variant?: "chain" | "gears" | "sparks" }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15
    }
  })

  const links = useMemo(() => {
    if (variant === "gears") {
      return Array.from({ length: 5 }, (_, i) => ({
        position: [(i - 2) * 2.5, Math.sin(i * 0.8) * 0.4, 0] as [number, number, number],
        rotation: [0, 0, 0] as [number, number, number],
        scale: 0.3 + Math.random() * 0.2,
      }))
    }
    return Array.from({ length: 24 }, (_, i) => ({
      position: [(i - 12) * 0.65, Math.sin(i * 0.5) * 0.25, 0] as [number, number, number],
      rotation: [0, 0, i * 0.3] as [number, number, number],
      scale: 1,
    }))
  }, [variant])

  return (
    <group ref={groupRef}>
      {links.map((link, i) => (
        <mesh key={i} position={link.position} rotation={link.rotation} scale={link.scale}>
          {variant === "gears" ? (
            <cylinderGeometry args={[0.8, 0.8, 0.15, 12]} />
          ) : (
            <torusGeometry args={[0.18, 0.04, 8, 16]} />
          )}
          <meshStandardMaterial
            color="#D4A017"
            metalness={0.9}
            roughness={0.15}
            emissive="#D4A017"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
      <Sparkles count={60} scale={22} size={2} speed={0.3} color="#D4A017" />
    </group>
  )
}

function AnimatedLine() {
  const lineRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (lineRef.current) {
      lineRef.current.children.forEach((child, i) => {
        child.position.y = Math.sin(state.clock.elapsedTime * 1.5 + i * 0.3) * 0.15
      })
    }
  })

  const dots = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        position: [(i - 20) * 0.5, 0, 0] as [number, number, number],
      })),
    []
  )

  return (
    <group ref={lineRef}>
      {dots.map((dot, i) => (
        <mesh key={i} position={dot.position}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#D4A017" emissive="#D4A017" emissiveIntensity={0.8} />
        </mesh>
      ))}
    </group>
  )
}

export default function DividerCanvas({ variant = "chain" }: { variant?: "chain" | "gears" | "sparks" }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
      dpr={[1, 1.5]}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 3, 5]} intensity={2} color="#D4A017" />
      <pointLight position={[-5, -3, 5]} intensity={0.8} color="#D4A017" />
      <ChainLinks variant={variant} />
      <AnimatedLine />
    </Canvas>
  )
}
