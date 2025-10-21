"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function SpinningKnot() {
  const mesh = useRef<THREE.Mesh>(null!);
  useFrame((_, dt) => {
    mesh.current.rotation.y += dt * 0.4;
    mesh.current.rotation.x += dt * 0.2;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.8} floatIntensity={1.2}>
      <mesh ref={mesh}>
        <torusKnotGeometry args={[1.1, 0.35, 256, 32]} />
        <meshStandardMaterial metalness={0.6} roughness={0.2} />
      </mesh>
    </Float>
  );
}

export default function CanvasHero() {
  return (
    <div className="h-[70vh] w-full rounded-2xl overflow-hidden">
      <Canvas camera={{ position: [3, 2, 4], fov: 60 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 6, 3]} intensity={1.2} />
        <SpinningKnot />
        <Environment preset="city" />
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}
