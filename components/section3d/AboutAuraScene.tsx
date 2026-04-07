"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Line, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export function AboutAuraScene() {
  const root = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!root.current) return;
    const t = state.clock.elapsedTime;
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, state.pointer.x * 0.18, Math.min(1, delta * 1.8));
    root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, state.pointer.y * 0.1, Math.min(1, delta * 1.8));
    root.current.position.y = Math.sin(t * 0.35) * 0.08;
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 3]} intensity={0.95} color="#f59e0b" />
      <pointLight position={[-3, -2, 2]} intensity={0.62} color="#22c55e" />
      <fog attach="fog" args={["#0f172a", 7, 20]} />
      <group ref={root} position={[2.8, 0.2, 0]}>
        <Float speed={1.4} rotationIntensity={0.26} floatIntensity={0.45}>
          <mesh rotation={[0.6, 0.4, 0.2]}>
            <icosahedronGeometry args={[1.18, 1]} />
            <meshStandardMaterial color="#f8fafc" wireframe transparent opacity={0.22} emissive="#f59e0b" emissiveIntensity={0.2} />
          </mesh>
        </Float>
        <Line points={[[0, 0, 0], [1.8, 0.65, -0.5], [2.5, -0.2, -1.2], [1.2, -1, -0.8], [-0.1, -0.2, 0]]} color="#f59e0b" transparent opacity={0.55} lineWidth={1.3} />
        <Line points={[[0, 0, 0], [-1.4, 0.9, -0.7], [-2.1, 0.15, -1.3], [-1, -0.95, -0.8], [0.1, -0.15, 0]]} color="#22c55e" transparent opacity={0.44} lineWidth={1.15} />
      </group>
      <Sparkles count={56} scale={[14, 7, 10]} position={[1.5, 0.8, 0]} size={2.6} speed={0.32} opacity={0.45} color="#f8fafc" />
    </>
  );
}
