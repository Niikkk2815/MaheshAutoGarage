"use client"

import { useRef, useMemo, useEffect, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Float, MeshDistortMaterial, Sparkles, Stars, Environment } from "@react-three/drei"
import * as THREE from "three"

function GearMesh({
  position,
  scale = 1,
  speed = 0.005,
  teeth = 12,
  isDark,
}: {
  position: [number, number, number]
  scale?: number
  speed?: number
  teeth?: number
  isDark: boolean
}) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += speed
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  const gearShape = useMemo(() => {
    const shape = new THREE.Shape()
    const outerRadius = 1.2
    const innerRadius = 0.9
    for (let i = 0; i < teeth; i++) {
      const angle1 = (i / teeth) * Math.PI * 2
      const angle2 = ((i + 0.3) / teeth) * Math.PI * 2
      const angle3 = ((i + 0.5) / teeth) * Math.PI * 2
      const angle4 = ((i + 0.8) / teeth) * Math.PI * 2
      if (i === 0) {
        shape.moveTo(Math.cos(angle1) * innerRadius, Math.sin(angle1) * innerRadius)
      } else {
        shape.lineTo(Math.cos(angle1) * innerRadius, Math.sin(angle1) * innerRadius)
      }
      shape.lineTo(Math.cos(angle2) * outerRadius, Math.sin(angle2) * outerRadius)
      shape.lineTo(Math.cos(angle3) * outerRadius, Math.sin(angle3) * outerRadius)
      shape.lineTo(Math.cos(angle4) * innerRadius, Math.sin(angle4) * innerRadius)
    }
    shape.closePath()
    const hole = new THREE.Path()
    hole.absarc(0, 0, 0.4, 0, Math.PI * 2, false)
    shape.holes.push(hole)
    return shape
  }, [teeth])

  const extrudeSettings = useMemo(
    () => ({ steps: 1, depth: 0.15, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 }),
    []
  )

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <extrudeGeometry args={[gearShape, extrudeSettings]} />
      <meshStandardMaterial
        color={isDark ? "#D4A017" : "#8B6914"}
        metalness={0.95}
        roughness={0.15}
        emissive={isDark ? "#D4A017" : "#8B6914"}
        emissiveIntensity={isDark ? 0.5 : 0.8}
      />
    </mesh>
  )
}

function PistonMesh({ position, isDark }: { position: [number, number, number]; isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.3
    }
  })

  return (
    <group ref={groupRef} position={position}>
      <mesh>
        <cylinderGeometry args={[0.3, 0.3, 0.8, 32]} />
        <meshStandardMaterial color={isDark ? "#888888" : "#555555"} metalness={0.95} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.1, 32]} />
        <meshStandardMaterial color={isDark ? "#D4A017" : "#8B6914"} metalness={0.9} roughness={0.2} emissive={isDark ? "#D4A017" : "#8B6914"} emissiveIntensity={isDark ? 0.1 : 0.3} />
      </mesh>
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.5, 16]} />
        <meshStandardMaterial color={isDark ? "#666666" : "#444444"} metalness={0.9} roughness={0.15} />
      </mesh>
    </group>
  )
}

function WheelMesh({ position, scale = 1, isDark }: { position: [number, number, number]; scale?: number; isDark: boolean }) {
  const meshRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z -= 0.008
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.05
    }
  })

  const spokes = useMemo(() => {
    const items = []
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2
      items.push(
        <mesh key={i} position={[Math.cos(angle) * 0.7, Math.sin(angle) * 0.7, 0]} rotation={[0, 0, angle]}>
          <boxGeometry args={[0.02, 1.4, 0.02]} />
          <meshStandardMaterial color={isDark ? "#C0C0C0" : "#777777"} metalness={0.95} roughness={0.1} />
        </mesh>
      )
    }
    return items
  }, [isDark])

  return (
    <group ref={meshRef} position={position} scale={scale}>
      <mesh>
        <torusGeometry args={[1.4, 0.15, 16, 48]} />
        <meshStandardMaterial color={isDark ? "#222222" : "#333333"} metalness={0.5} roughness={0.8} />
      </mesh>
      <mesh>
        <torusGeometry args={[1.2, 0.05, 16, 48]} />
        <meshStandardMaterial color={isDark ? "#C0C0C0" : "#777777"} metalness={0.95} roughness={0.1} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.15, 0.15, 0.3, 32]} />
        <meshStandardMaterial color={isDark ? "#D4A017" : "#8B6914"} metalness={0.9} roughness={0.2} emissive={isDark ? "#D4A017" : "#8B6914"} emissiveIntensity={isDark ? 0.15 : 0.4} />
      </mesh>
      {spokes}
    </group>
  )
}

function CrankshaftMesh({ position, isDark }: { position: [number, number, number]; isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = state.clock.elapsedTime * 1.5
    }
  })

  return (
    <group ref={groupRef} position={position}>
      <mesh>
        <cylinderGeometry args={[0.12, 0.12, 2, 16]} />
        <meshStandardMaterial color={isDark ? "#999999" : "#555555"} metalness={0.95} roughness={0.1} />
      </mesh>
      <mesh position={[0.3, 0, 0]}>
        <boxGeometry args={[0.6, 0.12, 0.12]} />
        <meshStandardMaterial color={isDark ? "#777777" : "#444444"} metalness={0.9} roughness={0.15} />
      </mesh>
      <mesh position={[0.6, 0, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color={isDark ? "#D4A017" : "#8B6914"} metalness={0.95} roughness={0.1} emissive={isDark ? "#D4A017" : "#8B6914"} emissiveIntensity={isDark ? 0.15 : 0.4} />
      </mesh>
    </group>
  )
}

function ExhaustPipe({ position, isDark }: { position: [number, number, number]; isDark: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
    }
  })

  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.5, -0.2, 0),
      new THREE.Vector3(1.5, -0.8, 0),
      new THREE.Vector3(2.5, -0.6, 0.2),
      new THREE.Vector3(3.5, -0.3, 0),
    ])
  }, [])

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <tubeGeometry args={[curve, 32, 0.08, 12, false]} />
        <meshStandardMaterial color={isDark ? "#C0C0C0" : "#777777"} metalness={0.95} roughness={0.05} />
      </mesh>
    </group>
  )
}

function GlowingSphere({ position, isDark }: { position: [number, number, number]; isDark: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.15)
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <MeshDistortMaterial
          color={isDark ? "#D4A017" : "#8B6914"}
          metalness={0.8}
          roughness={0.2}
          distort={0.4}
          speed={2}
          emissive={isDark ? "#D4A017" : "#8B6914"}
          emissiveIntensity={isDark ? 0.5 : 0.9}
        />
      </mesh>
    </Float>
  )
}

function ChainLoop({ position, scale = 1, isDark }: { position: [number, number, number]; scale?: number; isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  const links = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2
      const r = 1.5
      return {
        position: [Math.cos(angle) * r, Math.sin(angle) * r, 0] as [number, number, number],
        rotation: [Math.PI / 2, 0, angle + Math.PI / 2] as [number, number, number],
      }
    })
  }, [])

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {links.map((link, i) => (
        <mesh key={i} position={link.position} rotation={link.rotation}>
          <torusGeometry args={[0.15, 0.04, 8, 12]} />
          <meshStandardMaterial color={isDark ? "#D4A017" : "#8B6914"} metalness={0.95} roughness={0.1} emissive={isDark ? "#D4A017" : "#8B6914"} emissiveIntensity={isDark ? 0.1 : 0.3} />
        </mesh>
      ))}
    </group>
  )
}

function FloatingParticles({ isDark }: { isDark: boolean }) {
  return (
    <>
      <Sparkles count={120} scale={18} size={isDark ? 2.5 : 3.5} speed={0.3} color={isDark ? "#D4A017" : "#8B6914"} />
      <Sparkles count={40} scale={12} size={isDark ? 4 : 5} speed={0.15} color={isDark ? "#E63946" : "#CC3333"} opacity={isDark ? 0.4 : 0.6} />
      {isDark && <Stars radius={60} depth={50} count={1500} factor={3} saturation={0} fade speed={0.8} />}
    </>
  )
}

function MouseTracker() {
  const { camera } = useThree()
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener("pointermove", onPointerMove)
    return () => window.removeEventListener("pointermove", onPointerMove)
  }, [])

  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouseRef.current.x * 0.5, 0.02)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouseRef.current.y * 0.3 + 0.5, 0.02)
    camera.lookAt(0, 0, 0)
  })

  return null
}

function Scene({ isDark }: { isDark: boolean }) {
  const fogColor = isDark ? "#0A0A0A" : "#E8E4DB"

  return (
    <>
      <color attach="background" args={[fogColor]} />
      
      <ambientLight intensity={isDark ? 0.15 : 0.4} />
      <directionalLight position={[5, 5, 5]} intensity={isDark ? 0.8 : 1.2} color={isDark ? "#D4A017" : "#8B6914"} />
      <directionalLight position={[-5, 3, -5]} intensity={isDark ? 0.3 : 0.6} color="#FFFFFF" />
      <pointLight position={[0, 3, 2]} intensity={isDark ? 2.5 : 3.5} color={isDark ? "#D4A017" : "#8B6914"} distance={15} />
      <pointLight position={[-3, -2, 3]} intensity={isDark ? 1.2 : 1.8} color={isDark ? "#E63946" : "#CC3333"} distance={10} />
      <spotLight position={[0, 8, 0]} intensity={isDark ? 3 : 4} angle={0.5} penumbra={0.6} color={isDark ? "#D4A017" : "#8B6914"} />

      {/* Main gear cluster */}
      <GearMesh position={[-3, 1.5, -3]} scale={0.7} speed={0.006} teeth={14} isDark={isDark} />
      <GearMesh position={[-1.5, 2.5, -4]} scale={0.4} speed={-0.009} teeth={10} isDark={isDark} />
      <GearMesh position={[4, -1.5, -4]} scale={0.5} speed={0.007} teeth={12} isDark={isDark} />
      <GearMesh position={[3, 2, -5]} scale={0.35} speed={-0.005} teeth={8} isDark={isDark} />

      {/* Wheels */}
      <WheelMesh position={[4.5, 1, -6]} scale={0.4} isDark={isDark} />
      <WheelMesh position={[-5, -1, -7]} scale={0.3} isDark={isDark} />

      {/* Pistons */}
      <PistonMesh position={[5.5, 0, -3]} isDark={isDark} />
      <PistonMesh position={[-6, 2, -4]} isDark={isDark} />

      {/* Engine parts */}
      <CrankshaftMesh position={[-2, -2, -3]} isDark={isDark} />
      <ExhaustPipe position={[1, -2, -2]} isDark={isDark} />
      <ChainLoop position={[0, -1, -5]} scale={0.5} isDark={isDark} />

      {/* Glowing accents */}
      <GlowingSphere position={[2.5, -2, -2]} isDark={isDark} />
      <GlowingSphere position={[-2.5, 3, -4]} isDark={isDark} />

      <FloatingParticles isDark={isDark} />
      <MouseTracker />

      <Environment preset="warehouse" />
      <fog attach="fog" args={[fogColor, 6, 30]} />
    </>
  )
}

export default function Hero3DScene() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const check = () => {
      setIsDark(document.documentElement.classList.contains("dark"))
    }
    check()
    const observer = new MutationObserver(check)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0.5, 8], fov: 60 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
      >
        <Scene isDark={isDark} />
      </Canvas>
    </div>
  )
}
