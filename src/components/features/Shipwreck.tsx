"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { MOCK_SHIPWRECK } from "@/data/mock";

export function Shipwreck() {
  const groupRef = useRef<THREE.Group>(null);
  const ship = MOCK_SHIPWRECK;

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = ship.rotation[1] + Math.sin(state.clock.elapsedTime * 0.2) * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={ship.position} rotation={ship.rotation}>
      <mesh castShadow>
        <boxGeometry args={[0.6, 0.4, 0.3]} />
        <meshStandardMaterial
          color="#8b7355"
          roughness={0.7}
          metalness={0.2}
        />
      </mesh>
      <mesh position={[0.1, 0.25, 0]} rotation={[0.3, 0, 0]} castShadow>
        <boxGeometry args={[0.4, 0.15, 0.2]} />
        <meshStandardMaterial
          color="#6b5344"
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[-0.15, 0.15, 0]} rotation={[-0.2, 0, 0]} castShadow>
        <boxGeometry args={[0.25, 0.1, 0.15]} />
        <meshStandardMaterial
          color="#5c4033"
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      <Html position={[0.2, 0.05, 0.16]} transform occlude center>
        <span
          style={{
            color: "#1F2933",
            fontSize: "12px",
            fontFamily: "Inter, sans-serif",
            fontWeight: "bold",
            whiteSpace: "nowrap",
          }}
        >
          seabench
        </span>
      </Html>
    </group>
  );
}
