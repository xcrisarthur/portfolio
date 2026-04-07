"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Line, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export function ExperienceScene() {
  const root = useRef<THREE.Group>(null);
  const lines = useMemo(
    () => [
      [[-5, 1.8, -2.4], [-2.5, 1.2, -1.7], [0, 0.6, -1.3], [2.2, 0.1, -0.9], [5, -0.4, -0.4]],
      [[-5, 0.2, -3], [-2.2, -0.1, -2.2], [0.4, -0.45, -1.5], [2.5, -1.05, -1.1], [5, -1.4, -0.6]],
    ] as [number, number, number][][],
    []
  );

  useFrame((state, delta) => {
    if (!root.current) return;
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, state.pointer.x * 0.1, Math.min(1, delta * 1.5));
    root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, state.pointer.y * 0.05, Math.min(1, delta * 1.5));
  });

  return (
    <>
      <ambientLight intensity={0.36} />
      <pointLight position={[4, 3, 4]} intensity={0.46} color="#22c55e" />
      <pointLight position={[-3, 2, 4]} intensity={0.32} color="#f59e0b" />
      <fog attach="fog" args={["#0f172a", 9, 24]} />
      <group ref={root} position={[0, 0, 0]}>
        <Line points={lines[0]} color="#22c55e" transparent opacity={0.24} lineWidth={1.1} />
        <Line points={lines[1]} color="#f59e0b" transparent opacity={0.18} lineWidth={1} />
        <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.22}>
          <mesh position={[2.8, 1.5, -1.4]} rotation={[0.3, 0.6, 0.4]}>
            <boxGeometry args={[0.8, 0.35, 0.2]} />
            <meshStandardMaterial color="#22c55e" transparent opacity={0.16} emissive="#166534" emissiveIntensity={0.15} wireframe />
          </mesh>
        </Float>
        <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.28}>
          <mesh position={[-2.4, -0.8, -1.8]} rotation={[0.4, 0.2, 0.7]}>
            <boxGeometry args={[1.1, 0.42, 0.2]} />
            <meshStandardMaterial color="#f59e0b" transparent opacity={0.14} emissive="#ea580c" emissiveIntensity={0.15} wireframe />
          </mesh>
        </Float>
      </group>
      <Sparkles count={26} scale={[14, 6, 8]} position={[0, 0.4, -1.4]} size={1.8} speed={0.22} opacity={0.18} color="#f8fafc" />
    </>
  );
}
