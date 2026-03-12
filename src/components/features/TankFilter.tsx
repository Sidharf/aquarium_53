"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MOCK_TANK_FILTER } from "@/data/mock";

interface TankFilterProps {
  onClick?: () => void;
}

export function TankFilter({ onClick }: TankFilterProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [isOn, setIsOn] = useState(MOCK_TANK_FILTER.isOn);

  const handleClick = () => {
    setIsOn((prev) => !prev);
    onClick?.();
  };

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[-1.8, 0.5, -1]}
      onClick={handleClick}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "default";
      }}
    >
      <mesh castShadow>
        <cylinderGeometry args={[0.15, 0.2, 0.8, 16]} />
        <meshStandardMaterial
          color="#6b7280"
          metalness={0.9}
          roughness={0.2}
          envMapIntensity={1}
        />
      </mesh>
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.15, 16]} />
        <meshStandardMaterial
          color="#9ca3af"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0, 0.58, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.05, 16]} />
        <meshStandardMaterial
          color={isOn ? "#4CD3A1" : "#6b7280"}
          metalness={0.5}
          roughness={0.4}
          emissive={isOn ? "#22c55e" : "#000000"}
          emissiveIntensity={isOn ? 0.3 : 0}
        />
      </mesh>
    </group>
  );
}
