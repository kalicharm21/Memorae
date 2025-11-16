import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

function FloatingOrb({ position, color, size, speed }: { position: [number, number, number], color: string, size: number, speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed + position[0]) * 0.5;
      meshRef.current.position.x = position[0] + Math.cos(state.clock.elapsedTime * speed * 0.5) * 0.3;
      meshRef.current.rotation.x += 0.003;
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[size, 32, 32]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.6}
        metalness={0.8}
        roughness={0.2}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

function ParticleField() {
  const particlesRef = useRef<THREE.Points>(null);
  const particleCount = 100;

  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#645CFF"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#645CFF" />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#4F8CFF" />
      <spotLight position={[0, 15, 0]} intensity={0.5} angle={0.3} penumbra={1} color="#0D9F8C" />
      
      {/* Floating Orbs */}
      <FloatingOrb position={[-3, 0, -8]} color="#645CFF" size={1.2} speed={0.5} />
      <FloatingOrb position={[3, -2, -10]} color="#4F8CFF" size={0.8} speed={0.7} />
      <FloatingOrb position={[0, 2, -6]} color="#FF4F9A" size={1} speed={0.6} />
      <FloatingOrb position={[-4, -3, -12]} color="#0D9F8C" size={0.9} speed={0.8} />
      <FloatingOrb position={[4, 3, -7]} color="#645CFF" size={0.7} speed={0.9} />
      <FloatingOrb position={[-2, 1, -9]} color="#4F8CFF" size={1.1} speed={0.55} />
      
      {/* Particle Field */}
      <ParticleField />
    </>
  );
}

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-10 opacity-40">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <Scene />
      </Canvas>
    </div>
  );
}
