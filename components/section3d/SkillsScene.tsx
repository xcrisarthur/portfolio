"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Line, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export function SkillsScene() {
  const root = useRef<THREE.Group>(null);
  const nodes = useMemo(
    () => [
      [-3.2, 1.4, -1.8],
      [-1.2, 0.2, -1.2],
      [1.1, 1.2, -1.5],
      [3.1, -0.3, -1.9],
      [0.2, -1.3, -0.8],
    ] as [number, number, number][],
    []
  );

  useFrame((state, delta) => {
    if (!root.current) return;
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, state.pointer.x * 0.16, Math.min(1, delta * 1.7));
    root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, state.pointer.y * 0.08, Math.min(1, delta * 1.7));
  });

  return (
    <>
      <ambientLight intensity={0.38} />
      <pointLight position={[4, 3, 4]} intensity={0.5} color="#22c55e" />
      <pointLight position={[-3, -1, 3]} intensity={0.35} color="#f59e0b" />
      <fog attach="fog" args={["#0f172a", 8, 22]} />
      <group ref={root} position={[0, 0.1, 0]}>
        <Line points={nodes} color="#22c55e" transparent opacity={0.24} lineWidth={1} />
        <Line points={[nodes[0], nodes[2], nodes[4], nodes[1], nodes[3]]} color="#f59e0b" transparent opacity={0.18} lineWidth={1} />
        {nodes.map((node, index) => (
          <Float key={`${node.join("-")}-${index}`} speed={1.2 + index * 0.1} rotationIntensity={0.24} floatIntensity={0.32}>
            <mesh position={node as [number, number, number]}>
              <boxGeometry args={[0.45, 0.45, 0.45]} />
              <meshStandardMaterial color={index % 2 === 0 ? "#22c55e" : "#f59e0b"} transparent opacity={0.2} wireframe emissive={index % 2 === 0 ? "#166534" : "#ea580c"} emissiveIntensity={0.16} />
            </mesh>
          </Float>
        ))}
      </group>
      <Sparkles count={30} scale={[12, 6, 8]} position={[0, 0.8, -1]} size={1.8} speed={0.22} opacity={0.22} color="#f8fafc" />
    </>
  );
}
