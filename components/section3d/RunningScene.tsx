"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Line, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function makePath(offsetY: number, depth: number) {
  return [
    [-6, -1.8 + offsetY, depth],
    [-3, -1 + offsetY, depth - 0.6],
    [0, -0.4 + offsetY, depth - 1.2],
    [2.8, 0.5 + offsetY, depth - 1.9],
    [5.5, 1.1 + offsetY, depth - 2.4],
  ] as [number, number, number][];
}

export function RunningScene() {
  const root = useRef<THREE.Group>(null);
  const backPath = useMemo(() => makePath(-0.3, -2.2), []);
  const frontPath = useMemo(() => makePath(0.2, -0.8), []);

  useFrame((state, delta) => {
    if (!root.current) return;
    const t = state.clock.elapsedTime;
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, state.pointer.x * 0.12, Math.min(1, delta * 1.5));
    root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, state.pointer.y * 0.05, Math.min(1, delta * 1.5));
    root.current.position.y = Math.sin(t * 0.22) * 0.08;
  });

  return (
    <>
      <ambientLight intensity={0.46} />
      <pointLight position={[3, 4, 4]} intensity={0.78} color="#f59e0b" />
      <pointLight position={[-4, 2, 3]} intensity={0.52} color="#22c55e" />
      <fog attach="fog" args={["#0f172a", 8, 28]} />
      <group ref={root} position={[0, -0.2, 0]}>
        <Line points={backPath} color="#166534" transparent opacity={0.52} lineWidth={1.35} />
        <Line points={frontPath} color="#f59e0b" transparent opacity={0.72} lineWidth={1.8} />
        <Float speed={1.7} rotationIntensity={0.24} floatIntensity={0.48}>
          <mesh position={[3.8, 1.7, -1.5]} rotation={[0.8, 0.2, 0.5]}>
            <torusGeometry args={[0.7, 0.08, 16, 64]} />
            <meshStandardMaterial color="#f59e0b" transparent opacity={0.32} emissive="#ea580c" emissiveIntensity={0.3} wireframe />
          </mesh>
        </Float>
        <Float speed={1.35} rotationIntensity={0.16} floatIntensity={0.4}>
          <mesh position={[-4.2, 1.2, -2.1]} rotation={[0.4, 0.8, 0.1]}>
            <octahedronGeometry args={[0.7, 0]} />
            <meshStandardMaterial color="#22c55e" transparent opacity={0.26} emissive="#166534" emissiveIntensity={0.24} wireframe />
          </mesh>
        </Float>
      </group>
      <Sparkles count={58} scale={[15, 8, 11]} position={[0, 1, -1.5]} size={2.4} speed={0.34} opacity={0.34} color="#fde68a" />
    </>
  );
}
