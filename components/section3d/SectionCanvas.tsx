"use client";

import { PropsWithChildren, Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { useInView } from "framer-motion";

type SectionCanvasProps = PropsWithChildren<{
  clearColor?: string;
  className?: string;
  camera?: {
    position: [number, number, number];
    fov: number;
    near?: number;
    far?: number;
  };
}>;

export function SectionCanvas({
  children,
  clearColor = "#0f172a",
  className = "absolute inset-0 opacity-70 pointer-events-none",
  camera = { position: [0, 0, 8], fov: 45, near: 0.1, far: 100 },
}: SectionCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const visible = useInView(wrapRef, { amount: 0.08, margin: "0px 0px -10% 0px" });

  return (
    <div ref={wrapRef} className={className}>
      <Canvas
        frameloop={visible ? "always" : "demand"}
        camera={camera}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, 1.75]}
        onCreated={({ gl }) => gl.setClearColor(clearColor, 0)}
      >
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  );
}
