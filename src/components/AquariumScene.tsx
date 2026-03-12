"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { Waterline } from "@/components/features/Waterline";
import { TankFilter } from "@/components/features/TankFilter";
import { Bluefish } from "@/components/features/Bluefish";
import { Orangefish } from "@/components/features/Orangefish";
import { Shipwreck } from "@/components/features/Shipwreck";
import { Plant } from "@/components/features/Plant";
import { Pebbles } from "@/components/features/Pebbles";

function AquariumContent() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 3, 2]} intensity={1.2} castShadow />
      <pointLight position={[-2, 2, 2]} intensity={0.5} />
      <Environment preset="city" />
      <group position={[0, 0, 0]}>
        <mesh>
          <boxGeometry args={[4, 2.5, 2.5]} />
          <meshPhysicalMaterial
            color="#87CEEB"
            transparent
            opacity={0.2}
            roughness={0.05}
            metalness={0}
            transmission={0.9}
            thickness={0.3}
          />
        </mesh>
        <Waterline />
        <TankFilter />
        <Bluefish />
        <Orangefish />
        <Shipwreck />
        <Plant />
        <Pebbles />
      </group>
      <OrbitControls
        enablePan
        enableZoom
        minDistance={3}
        maxDistance={10}
        maxPolarAngle={Math.PI / 2 - 0.1}
      />
    </>
  );
}

export function AquariumScene() {
  return (
    <div className="h-screen w-full bg-[#F7F9FB]">
      <Canvas
        shadows
        camera={{ position: [0, 0, 4], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <AquariumContent />
      </Canvas>
    </div>
  );
}
