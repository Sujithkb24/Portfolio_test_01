import { Canvas } from '@react-three/fiber'
import { Environment, Float, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function MetalObject() {
  const red = new THREE.Color('#e50914')
  const base = new THREE.Color('#0b0d10')

  return (
    <group>
      <Float speed={0.65} rotationIntensity={0.22} floatIntensity={0.3}>
        <mesh position={[0, 0, 0]}>
          <torusKnotGeometry args={[1.05, 0.32, 220, 18]} />
          <meshStandardMaterial
            color={base}
            metalness={0.92}
            roughness={0.22}
            envMapIntensity={1.35}
            emissive={red}
            emissiveIntensity={0.12}
          />
        </mesh>
      </Float>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -2.3]}>
        <ringGeometry args={[2.8, 4.2, 128]} />
        <meshStandardMaterial
          color={'#050607'}
          metalness={0.9}
          roughness={0.35}
          envMapIntensity={1.15}
          emissive={red}
          emissiveIntensity={0.06}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}

export default function MetalScene() {
  return (
    <div className="bg3d" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0.1, 5.6], fov: 45 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        }}
      >
        <color attach="background" args={['#000000']} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[3.5, 2.2, 4.5]} intensity={1.05} color={'#ffffff'} />
        <pointLight position={[-2.2, 0.4, 2.3]} intensity={12} color={'#e50914'} distance={14} />

        <MetalObject />
        <Environment preset="warehouse" />

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          rotateSpeed={0.55}
          dampingFactor={0.08}
          enableDamping
          autoRotate
          autoRotateSpeed={0.45}
        />
      </Canvas>
    </div>
  )
}

