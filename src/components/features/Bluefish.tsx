"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MOCK_FISH } from "@/data/mock";

export function Bluefish() {
  const groupRef = useRef<THREE.Group>(null);
  const [excitedUntil, setExcitedUntil] = useState(0);
  const timeRef = useRef(0);

  const handleClick = () => {
    setExcitedUntil(timeRef.current + 3);
  };

  useFrame((state) => {
    timeRef.current = state.clock.elapsedTime;
    if (groupRef.current) {
      const fish = MOCK_FISH.bluefish;
      const excited = excitedUntil > state.clock.elapsedTime;
      const speed = excited ? fish.speed * 3 : fish.speed;
      const wiggle = excited ? Math.sin(state.clock.elapsedTime * 15) * 0.3 : Math.sin(state.clock.elapsedTime * 2) * 0.1;

      groupRef.current.position.x = Math.sin(state.clock.elapsedTime * speed) * 1.2;
      groupRef.current.position.z = Math.cos(state.clock.elapsedTime * speed * 0.7) * 1;
      groupRef.current.rotation.y = -Math.atan2(
        Math.cos(state.clock.elapsedTime * speed * 0.7),
        Math.sin(state.clock.elapsedTime * speed) * 1.2
      );
      groupRef.current.rotation.z = wiggle;
    }
  });

  const fish = MOCK_FISH.bluefish;
  const excited = excitedUntil > 0;

  return (
    <group
      ref={groupRef}
      position={fish.position}
      onClick={(e) => {
        e.stopPropagation();
        handleClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "default";
      }}
    >
      <mesh castShadow>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color={fish.bodyColor}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[0.15, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.05, 0.2, 8]} />
        <meshStandardMaterial color={fish.tailColor} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.12, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[0.04, 0.1, 0.02]} />
        <meshStandardMaterial color={fish.finColor} roughness={0.5} />
      </mesh>
      <mesh position={[0.08, 0.05, 0.1]} scale={excited ? [1.5, 1.5, 1] : [1, 1, 1]}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color="#1F2933" />
      </mesh>
      <mesh position={[0.08, 0.05, -0.1]} scale={excited ? [1.5, 1.5, 1] : [1, 1, 1]}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color="#1F2933" />
      </mesh>
    </group>
  );
}
