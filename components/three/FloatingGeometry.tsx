"use client";

import { Float, MeshDistortMaterial, MeshWobbleMaterial } from "@react-three/drei";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";

export function FloatingGeometry() {
  const knot = useRef<THREE.Mesh>(null);
  const ico = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ mouse, clock }) => {
    if (knot.current) {
      knot.current.rotation.x = clock.elapsedTime * 0.16 + mouse.y * 0.28;
      knot.current.rotation.y = clock.elapsedTime * 0.2 + mouse.x * 0.42;
      knot.current.position.x = mouse.x * 0.35;
      knot.current.position.y = mouse.y * 0.18;
    }
    if (ico.current) {
      ico.current.rotation.y = -clock.elapsedTime * 0.18 + mouse.x * 0.28;
    }
  });

  const pointer = (event: ThreeEvent<PointerEvent>, value: boolean) => {
    event.stopPropagation();
    setHovered(value);
    document.body.style.cursor = value ? "grab" : "auto";
  };

  return (
    <>
      <Float speed={1.8} rotationIntensity={0.45} floatIntensity={0.65}>
        <mesh ref={knot} position={[1.8, 0.4, -1.4]} onPointerOver={(e) => pointer(e, true)} onPointerOut={(e) => pointer(e, false)}>
          <torusKnotGeometry args={[0.72, 0.22, 220, 24]} />
          <MeshDistortMaterial
            color={hovered ? "#22D3EE" : "#6366F1"}
            emissive={hovered ? "#0e7490" : "#312e81"}
            emissiveIntensity={0.34}
            metalness={0.22}
            roughness={0.28}
            distort={hovered ? 0.28 : 0.16}
            speed={2}
          />
        </mesh>
      </Float>
      <Float speed={2.2} rotationIntensity={0.7} floatIntensity={0.8}>
        <mesh ref={ico} position={[-2.4, -0.9, -2.2]}>
          <icosahedronGeometry args={[0.58, 1]} />
          <MeshWobbleMaterial color="#22D3EE" factor={0.22} speed={1.6} transparent opacity={0.55} />
        </mesh>
      </Float>
    </>
  );
}
