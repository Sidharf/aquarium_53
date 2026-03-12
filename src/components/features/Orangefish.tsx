"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MOCK_FISH } from "@/data/mock";

export function Orangefish() {
  const groupRef = useRef<THREE.Group>(null);
  const fish = MOCK_FISH.orangefish;

  useFrame((state) => {
    if (groupRef.current) {
      const baseX = fish.position[0];
      const baseZ = fish.position[2];
      groupRef.current.position.x = baseX + Math.sin(state.clock.elapsedTime * fish.speed) * 0.6;
      groupRef.current.position.y = -0.8 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      groupRef.current.position.z = baseZ + Math.cos(state.clock.elapsedTime * fish.speed * 0.6) * 0.4;
      groupRef.current.rotation.y = -Math.atan2(
        Math.cos(state.clock.elapsedTime * fish.speed * 0.6) * 0.4,
        Math.sin(state.clock.elapsedTime * fish.speed) * 0.6
      );
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 2) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={fish.position}>
      <mesh castShadow>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial
          color={fish.color}
          roughness={0.5}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[0.12, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.04, 0.15, 8]} />
        <meshStandardMaterial color={fish.stripeColor} roughness={0.5} />
      </mesh>
      {[-0.04, 0, 0.04].map((z, i) => (
        <mesh key={i} position={[0.06, 0.08, z]}>
          <boxGeometry args={[0.02, 0.06, 0.01]} />
          <meshStandardMaterial color={fish.stripeColor} />
        </mesh>
      ))}
    </group>
  );
}
