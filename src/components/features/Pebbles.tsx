"use client";

import { useRef } from "react";
import { MOCK_PEBBLES } from "@/data/mock";

export function Pebbles() {
  const pebbles = MOCK_PEBBLES;

  return (
    <group>
      {pebbles.positions.map((pos, i) => (
        <mesh key={i} position={pos} castShadow>
          <dodecahedronGeometry args={[0.12 + Math.sin(i) * 0.03, 0]} />
          <meshStandardMaterial
            color={pebbles.color}
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}
