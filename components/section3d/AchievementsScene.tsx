"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Line, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export function AchievementsScene() {
  const root = useRef<THREE.Group>(null);
  const bars = useMemo(() => [-2.6, -1.3, 0, 1.3, 2.6], []);

  useFrame((state, delta) => {
    if (!root.current) return;
    const t = state.clock.elapsedTime;
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, -0.18 + state.pointer.x * 0.08, Math.min(1, delta * 1.6));
    root.current.position.y = Math.sin(t * 0.3) * 0.05;
  });

  return (
    <>
      <ambientLight intensity={0.54} />
      <pointLight position={[4, 3, 4]} intensity={0.82} color="#f59e0b" />
      <pointLight position={[-4, 2, 3]} intensity={0.58} color="#22c55e" />
      <fog attach="fog" args={["#0f172a", 7, 24]} />
      <group ref={root} position={[0, 0, 0]}>
        {bars.map((x, index) => (
          <Float key={x} speed={1.3 + index * 0.08} rotationIntensity={0.2} floatIntensity={0.3}>
            <mesh position={[x, -1 + index * 0.22, -2 - index * 0.4]} rotation={[0.4, 0.25, 0]}>
              <boxGeometry args={[0.42, 1.8 + index * 0.28, 0.12]} />
              <meshStandardMaterial color={index % 2 === 0 ? "#f59e0b" : "#22c55e"} transparent opacity={0.26} emissive={index % 2 === 0 ? "#f59e0b" : "#166534"} emissiveIntensity={0.24} metalness={0.45} roughness={0.28} />
            </mesh>
          </Float>
        ))}
        <Line points={[[-4, -1.8, -3.5], [-2, -0.8, -2.8], [0, -0.1, -2.2], [1.8, 0.95, -1.7], [4, 1.7, -1.1]]} color="#f8fafc" transparent opacity={0.34} lineWidth={1.15} />
      </group>
      <Sparkles count={64} scale={[15, 8, 11]} position={[0, 0.8, -1.5]} size={2.4} speed={0.3} opacity={0.38} color="#f59e0b" />
    </>
  );
}
