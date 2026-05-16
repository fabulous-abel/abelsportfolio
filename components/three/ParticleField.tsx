"use client";

import { Points, PointMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

export function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const particles = useMemo(() => {
    const positions = new Float32Array(1800);
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] = (Math.random() - 0.5) * 16;
      positions[i + 1] = (Math.random() - 0.5) * 10;
      positions[i + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, []);

  useFrame(({ clock, mouse }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.025 + mouse.x * 0.08;
    ref.current.rotation.x = mouse.y * 0.04;
  });

  return (
    <Points ref={ref} positions={particles} stride={3} frustumCulled>
      <PointMaterial transparent color="#818CF8" size={0.018} sizeAttenuation depthWrite={false} opacity={0.72} />
    </Points>
  );
}
