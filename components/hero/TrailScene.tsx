"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Grid, Line, Sparkles, Stars } from "@react-three/drei";
import * as THREE from "three";

function ridgePoints(seed: number, amp: number, segments = 72): [number, number, number][] {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const x = t * 30 - 15;
    const y =
      Math.sin(t * Math.PI * 4 + seed) * amp * 0.38 +
      Math.sin(t * Math.PI * 11 + seed * 2) * amp * 0.22 +
      Math.sin(t * Math.PI * 2 + seed * 0.5) * amp * 0.48;
    pts.push([x, Math.max(0.05, y), 0]);
  }
  return pts;
}

function shiftPoints(
  points: [number, number, number][],
  dy: number,
  dz: number,
  scaleY: number
): [number, number, number][] {
  return points.map(([x, y, z]) => [x, y * scaleY + dy, z + dz]);
}

export function TrailScene() {
  const root = useRef<THREE.Group>(null);
  const gridRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const g = root.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const idle = Math.sin(t * 0.11) * 0.028;
    const targetRy = state.pointer.x * 0.13 + idle;
    const targetRx = state.pointer.y * 0.055;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetRy, Math.min(1, delta * 2.4));
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetRx, Math.min(1, delta * 2.4));
    if (gridRef.current) {
      gridRef.current.position.z = -4 + Math.sin(t * 0.07) * 0.12;
    }
  });

  const backRidge = useMemo(() => ridgePoints(0, 3.4), []);
  const midRidge = useMemo(() => ridgePoints(1.1, 2.7), []);
  const frontRidge = useMemo(() => ridgePoints(2.05, 2.1), []);

  return (
    <>
      <fog attach="fog" args={["#0f172a", 10, 32]} />

      <ambientLight intensity={0.38} />
      <directionalLight position={[5, 10, 6]} intensity={0.55} color="#fef9c3" />
      <pointLight position={[-4, 3, 5]} intensity={0.45} color="#4ade80" />
      <pointLight position={[2, 1, 8]} intensity={0.25} color="#fb923c" />

      <group ref={root} position={[0, -0.55, 0]}>
        <group ref={gridRef} position={[0, 0, -4]}>
          <Grid
            args={[48, 48]}
            cellSize={0.42}
            cellThickness={0.35}
            cellColor="#1e3a2f"
            sectionSize={2.1}
            sectionThickness={0.85}
            sectionColor="#166534"
            fadeDistance={36}
            fadeStrength={1.15}
            infiniteGrid
            followCamera={false}
          />
        </group>

        <group position={[0, 0.15, -5.2]}>
          <Line
            points={backRidge}
            color="#14532d"
            lineWidth={1}
            transparent
            opacity={0.9}
          />
          <Line
            points={shiftPoints(midRidge, 0.2, -0.9, 0.9)}
            color="#166534"
            lineWidth={1.25}
            transparent
            opacity={0.72}
          />
          <Line
            points={shiftPoints(frontRidge, 0.42, -1.7, 0.82)}
            color="#22c55e"
            lineWidth={1.5}
            transparent
            opacity={0.58}
          />
        </group>

        <Sparkles
          count={100}
          scale={[24, 12, 16]}
          position={[0, 2.2, -1.5]}
          size={2.2}
          speed={0.28}
          opacity={0.5}
          color="#f59e0b"
        />

        <Stars radius={42} depth={36} count={900} factor={2.8} saturation={0} fade speed={0.35} />

        <Float speed={1.5} rotationIntensity={0.32} floatIntensity={0.45}>
          <mesh position={[6.2, 3.6, -2.2]} scale={0.42}>
            <torusKnotGeometry args={[1, 0.26, 100, 16]} />
            <meshStandardMaterial
              color="#ea580c"
              wireframe
              emissive="#f59e0b"
              emissiveIntensity={0.18}
              metalness={0.25}
              roughness={0.45}
            />
          </mesh>
        </Float>

        <Float speed={1.9} rotationIntensity={0.42} floatIntensity={0.38}>
          <mesh position={[-5.8, 2.9, -1.2]} scale={0.3}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#22c55e"
              wireframe
              emissive="#166534"
              emissiveIntensity={0.22}
              metalness={0.35}
              roughness={0.38}
            />
          </mesh>
        </Float>
      </group>
    </>
  );
}
