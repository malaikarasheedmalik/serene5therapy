'use client'

// A lightweight, calming 3D scene: a softly morphing, floating orb wrapped in
// a delicate wireframe shell — evoking a meditative, breathing mind. Rendered
// with react-three-fiber and drei. Loaded client-side only (see About).
import { Canvas } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Icosahedron } from '@react-three/drei'

function MeditationOrb() {
  return (
    <Float speed={1.4} rotationIntensity={0.9} floatIntensity={1.6}>
      {/* Inner glowing, gently distorting core */}
      <Icosahedron args={[1.25, 12]}>
        <MeshDistortMaterial
          color="#8b93ee"
          emissive="#b39ddb"
          emissiveIntensity={0.5}
          roughness={0.35}
          metalness={0.1}
          distort={0.4}
          speed={1.6}
        />
      </Icosahedron>

      {/* Outer translucent wireframe shell */}
      <Icosahedron args={[1.7, 1]}>
        <meshBasicMaterial color="#a5b4fc" wireframe transparent opacity={0.35} />
      </Icosahedron>
    </Float>
  )
}

export default function Brain3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 3, 5]} intensity={1.4} />
      <pointLight position={[-4, -2, -3]} intensity={1.2} color="#c4b5fd" />
      <MeditationOrb />
    </Canvas>
  )
}
