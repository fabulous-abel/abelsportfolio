"use client";

import { OrbitControls, Stars, shaderMaterial } from "@react-three/drei";
import { Canvas, extend, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { FloatingGeometry } from "@/components/three/FloatingGeometry";
import { ParticleField } from "@/components/three/ParticleField";

const DistortionMaterial = shaderMaterial(
  { uTime: 0, uMouse: new THREE.Vector2(0, 0), uColorA: new THREE.Color("#0A0F1E"), uColorB: new THREE.Color("#6366F1") },
  `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    varying vec2 vUv;
    void main() {
      float d = distance(vUv, uMouse * 0.5 + 0.5);
      float wave = sin((vUv.x + vUv.y + uTime * 0.08) * 10.0) * 0.045;
      float glow = smoothstep(0.72, 0.0, d + wave);
      vec3 color = mix(uColorA, uColorB, glow * 0.5);
      gl_FragColor = vec4(color, 0.55);
    }
  `
);

extend({ DistortionMaterial });

declare global {
  namespace JSX {
    interface IntrinsicElements {
      distortionMaterial: {
        ref?: React.RefObject<THREE.ShaderMaterial>;
        transparent?: boolean;
        depthWrite?: boolean;
      };
    }
  }
}

function DistortionPlane() {
  const material = useRef<THREE.ShaderMaterial>(null);
  const geometry = useMemo(() => new THREE.PlaneGeometry(18, 10, 64, 64), []);

  useFrame(({ clock, mouse }) => {
    if (!material.current) return;
    material.current.uniforms.uTime.value = clock.elapsedTime;
    material.current.uniforms.uMouse.value.set(mouse.x, mouse.y);
  });

  return (
    <mesh geometry={geometry} position={[0, 0, -5]}>
      <distortionMaterial ref={material} transparent depthWrite={false} />
    </mesh>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas dpr={[1, 2]} camera={{ fov: 75, position: [0, 0, 5] }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.45} />
      <pointLight position={[4, 3, 4]} intensity={1.2} color="#818CF8" />
      <DistortionPlane />
      <Stars radius={42} depth={18} count={1400} factor={3.6} saturation={0} fade speed={0.42} />
      <ParticleField />
      <FloatingGeometry />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} maxPolarAngle={Math.PI / 1.8} minPolarAngle={Math.PI / 3} />
    </Canvas>
  );
}
