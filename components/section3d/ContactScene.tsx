"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export function ContactScene() {
  const root = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (root.current) {
      root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, state.pointer.x * 0.16, Math.min(1, delta * 1.7));
      root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, state.pointer.y * 0.08, Math.min(1, delta * 1.7));
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.16;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.13;
  });

  return (
    <>
      <ambientLight intensity={0.42} />
      <pointLight position={[3, 3, 5]} intensity={0.58} color="#f59e0b" />
      <pointLight position={[-3, 1, 4]} intensity={0.35} color="#22c55e" />
      <fog attach="fog" args={["#0f172a", 8, 22]} />
      <group ref={root} position={[3.8, 0, -1]}>
        <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.25}>
          <mesh>
            <sphereGeometry args={[0.32, 20, 20]} />
            <meshStandardMaterial color="#f8fafc" emissive="#f59e0b" emissiveIntensity={0.14} transparent opacity={0.72} />
          </mesh>
        </Float>
        <mesh ref={ringA} rotation={[1.1, 0.3, 0.2]}>
          <torusGeometry args={[1.2, 0.03, 16, 100]} />
          <meshStandardMaterial color="#f59e0b" emissive="#ea580c" emissiveIntensity={0.18} transparent opacity={0.35} />
        </mesh>
        <mesh ref={ringB} rotation={[0.4, 0.8, 1.3]}>
          <torusGeometry args={[1.75, 0.025, 16, 100]} />
          <meshStandardMaterial color="#22c55e" emissive="#166534" emissiveIntensity={0.16} transparent opacity={0.22} />
        </mesh>
      </group>
      <Sparkles count={28} scale={[12, 5, 7]} position={[2.5, 0.8, -1]} size={2} speed={0.24} opacity={0.26} color="#f8fafc" />
    </>
  );
}
