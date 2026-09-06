"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MotionValue } from "framer-motion";
import * as THREE from "three";

// Clean technical grid and slow ambient dust background
function TechBackground({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const pointsRef = useRef<THREE.Points>(null);
  const gridRef = useRef<THREE.GridHelper>(null);

  // Generate deterministic coordinates for 120 slow-moving ambient dust particles
  const positions = useMemo(() => {
    const count = 120;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random generation based on index
      const sin1 = Math.sin(i * 12.9898 + 78.233);
      const sin2 = Math.sin(i * 45.164 + 19.827);
      const sin3 = Math.sin(i * 93.412 + 43.192);
      pos[i * 3] = ((sin1 * 43758.5453) % 1) * 10 - 5;
      pos[i * 3 + 1] = ((sin2 * 43758.5453) % 1) * 8 - 4;
      pos[i * 3 + 2] = ((sin3 * 43758.5453) % 1) * 8 - 4;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const scrollVal = scrollProgress.get();
    const time = state.clock.getElapsedTime();

    if (pointsRef.current) {
      // Extremely slow, constant ambient drift
      pointsRef.current.rotation.y = time * 0.012;
      pointsRef.current.rotation.x = Math.sin(time * 0.008) * 0.015;
    }

    if (gridRef.current) {
      // Slowly rotate grid with scroll depth for organic perspective
      gridRef.current.rotation.y = scrollVal * 0.12;
    }
  });

  return (
    <group>
      {/* Clean Developer Grid Floor */}
      <gridHelper
        ref={gridRef}
        args={[22, 22, "#27272a", "#18181b"]} // Zinc-800 lines & Zinc-900 grid subdivisions
        position={[0, -1.8, 0]}
        rotation={[0.08, 0, 0]}
      />
      
      {/* Subtle background bokeh dust */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.018}
          color="#71717a" // Zinc-500
          transparent
          opacity={0.12}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

// Cinematic lighting rig
function LightingRig({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const lightRef = useRef<THREE.SpotLight>(null);

  useFrame((state) => {
    const scrollVal = scrollProgress.get();
    const time = state.clock.getElapsedTime();
    const driftX = Math.sin(time * 0.5) * 0.3;
    const driftY = Math.cos(time * 0.5) * 0.2;

    if (lightRef.current) {
      // Dim lighting on scroll
      lightRef.current.intensity = THREE.MathUtils.lerp(35, 6, scrollVal);
      lightRef.current.position.set(
        5 + driftX,
        3 + driftY,
        2.5 - scrollVal * 3
      );
    }
  });

  return (
    <group>
      {/* Ambient background glow */}
      <ambientLight intensity={0.08} />
      
      {/* Soft cool fill light from the left */}
      <directionalLight position={[-4, 2, 2]} intensity={0.4} color="#e2e8f0" />

      {/* Main studio spotlight */}
      <spotLight
        ref={lightRef}
        position={[5, 3, 2.5]}
        angle={0.6}
        penumbra={0.8}
        intensity={35}
        color="#fffbeb" // Warm white
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
    </group>
  );
}

// Camera rig shifts perspective during the first scroll transition, then stays stable
function SceneController({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  useFrame((state) => {
    const scrollVal = scrollProgress.get();

    // The shift completes between 0 and 0.25 (Hero -> About)
    const shiftFactor = Math.min(1.0, scrollVal / 0.22);

    const targetX = THREE.MathUtils.lerp(0, -1.4, shiftFactor);
    const targetY = THREE.MathUtils.lerp(0, 0.1, shiftFactor);
    const targetZ = THREE.MathUtils.lerp(4.8, 3.6, shiftFactor);

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.08);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.08);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.08);

    const targetLookAtX = THREE.MathUtils.lerp(0, 0.6, shiftFactor);
    state.camera.lookAt(targetLookAtX, 0, 0);
  });

  return null;
}

export default function Canvas3D({
  scrollProgress,
}: {
  scrollProgress: MotionValue<number>;
}) {
  return (
    <div className="fixed inset-0 w-full h-screen pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#09090b"]} />
        <fog attach="fog" args={["#09090b", 5, 12]} />
        
        {/* Lights */}
        <LightingRig scrollProgress={scrollProgress} />
        
        {/* Clean grid floor background */}
        <TechBackground scrollProgress={scrollProgress} />

        {/* Camera controller mapping scroll */}
        <SceneController scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
