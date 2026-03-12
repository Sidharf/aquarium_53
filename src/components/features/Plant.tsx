"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MOCK_PLANT } from "@/data/mock";

export function Plant() {
  const groupRef = useRef<THREE.Group>(null);
  const [swingVelocity, setSwingVelocity] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<number>(0);

  useFrame((state) => {
    if (groupRef.current && !isDragging) {
      const sway = Math.sin(state.clock.elapsedTime * 2) * MOCK_PLANT.swayAmount;
      groupRef.current.rotation.z = sway + swingVelocity;
      setSwingVelocity((v) => v * 0.95);
    }
  });

  const handlePointerDown = (e: { stopPropagation: () => void; pointer: { x: number } }) => {
    e.stopPropagation();
    setIsDragging(true);
    dragStartRef.current = e.pointer.x;
  };

  const handlePointerMove = (e: { pointer: { x: number } }) => {
    if (isDragging) {
      const delta = (e.pointer.x - dragStartRef.current) * 2;
      setSwingVelocity((v) => v + delta);
      dragStartRef.current = e.pointer.x;
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <group
      ref={groupRef}
      position={MOCK_PLANT.position}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "grab";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "default";
      }}
    >
      <mesh castShadow>
        <cylinderGeometry args={[0.02, 0.04, 0.4, 8]} />
        <meshStandardMaterial
          color="#2d5a27"
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[0, 0.25, 0]} castShadow>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial
          color="#22c55e"
          roughness={0.5}
          metalness={0}
        />
      </mesh>
      <mesh position={[0.08, 0.15, 0.06]} rotation={[0.2, 0, 0.3]} castShadow>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#16a34a" roughness={0.5} />
      </mesh>
      <mesh position={[-0.06, 0.2, 0.05]} rotation={[-0.1, 0, -0.2]} castShadow>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#15803d" roughness={0.5} />
      </mesh>
    </group>
  );
}
