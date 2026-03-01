"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Environment, Float, Sphere, Stars } from "@react-three/drei";

export default function HeroScene() {
  const group = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Generate particles
  const particlesCount = 800;
  const positions = useMemo(() => {
    const pos = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.getElapsedTime() * 0.1;
      group.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.1;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y -= 0.001;
      particlesRef.current.rotation.x -= 0.001;
    }
  });

  return (
    <>
      <Environment preset="city" />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#3b82f6" />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#8b5cf6" />
      
      <group ref={group}>
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={particlesCount}
              args={[positions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.05}
            color="#8b5cf6"
            transparent
            opacity={0.6}
            sizeAttenuation={true}
          />
        </points>
      </group>

      <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
    </>
  );
}
