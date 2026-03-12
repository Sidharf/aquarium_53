"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MOCK_WATER } from "@/data/mock";

export function Waterline() {
  const meshRef = useRef<THREE.Mesh>(null);
  const bubblesRef = useRef<THREE.Points>(null);
  const bubblePositions = useRef<Float32Array | null>(null);

  if (!bubblePositions.current) {
    const positions = new Float32Array(MOCK_WATER.bubbleCount * 3);
    for (let i = 0; i < MOCK_WATER.bubbleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 4;
      positions[i * 3 + 1] = Math.random() * 1.5 - 0.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }
    bubblePositions.current = positions;
  }

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.MeshStandardMaterial;
      material.opacity = 0.7 + Math.sin(state.clock.elapsedTime * MOCK_WATER.shimmerSpeed) * 0.1;
    }
    if (bubblesRef.current && bubblePositions.current) {
      const positions = bubblePositions.current;
      for (let i = 0; i < MOCK_WATER.bubbleCount; i++) {
        positions[i * 3 + 1] += 0.02;
        if (positions[i * 3 + 1] > 1) positions[i * 3 + 1] = -0.5;
      }
      bubblesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group position={[0, 1.2, 0]}>
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <planeGeometry args={[5, 3]} />
        <meshPhysicalMaterial
          color="#5DA9FF"
          transparent
          opacity={0.8}
          roughness={0.1}
          metalness={0.2}
          transmission={0.9}
          thickness={0.1}
          envMapIntensity={1}
        />
      </mesh>
      <points ref={bubblesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[bubblePositions.current!, 3]}
            count={MOCK_WATER.bubbleCount}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          color="#FFFFFF"
          transparent
          opacity={0.9}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
