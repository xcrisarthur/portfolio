"use client";

import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { useInView } from "framer-motion";
import { TrailScene } from "./TrailScene";

export function HeroCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const visible = useInView(wrapRef, { amount: 0.08, margin: "0px 0px -12% 0px" });

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <Canvas
        frameloop={visible ? "always" : "demand"}
        camera={{ position: [0, 1.35, 8.8], fov: 47, near: 0.1, far: 120 }}
        gl={{
          alpha: false,
          antialias: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, 2]}
        onCreated={({ gl }) => gl.setClearColor("#0f172a", 1)}
      >
        <Suspense fallback={null}>
          <TrailScene />
        </Suspense>
      </Canvas>
    </div>
  );
}
