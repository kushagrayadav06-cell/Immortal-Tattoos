"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import type { GlassCapability } from "@/hooks/useGlassCapability";

function InkParticleCloud({ count }: { count: number }) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const { pointer } = useThree();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const arr: Array<{
      x: number;
      y: number;
      z: number;
      speed: number;
      offset: number;
      scale: number;
    }> = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: (Math.random() - 0.5) * 9.5,
        y: (Math.random() - 0.5) * 6.5,
        z: (Math.random() - 0.5) * 4.5 - 0.5,
        speed: 0.18 + Math.random() * 0.35,
        offset: Math.random() * Math.PI * 2,
        scale: 0.014 + Math.random() * 0.032,
      });
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = clock.getElapsedTime();
    const px = pointer.x * 0.75;
    const py = pointer.y * 0.55;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const waveX = Math.sin(t * p.speed + p.offset) * 0.32;
      const waveY = Math.cos(t * p.speed * 0.8 + p.offset) * 0.38;
      dummy.position.set(p.x + waveX + px * 0.5, p.y + waveY + py * 0.5, p.z);
      const pulse = 0.8 + Math.sin(t * 1.4 + p.offset) * 0.25;
      dummy.scale.setScalar(p.scale * pulse);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial
        color="#B37E24"
        emissive="#C8963E"
        emissiveIntensity={0.28}
        roughness={0.28}
        metalness={0.82}
        transparent
        opacity={0.78}
      />
    </instancedMesh>
  );
}

/**
 * Procedural 3D Hero Centerpiece: Stylized Ink-Drop & Sacred Brass Relic
 * TODO: To swap in a custom Blender GLB, use `useGLTF('/models/immortal-relic.glb')`
 * from `@react-three/drei` inside this component.
 */
function ImmortalSculpture() {
  const groupRef = useRef<THREE.Group | null>(null);
  const ringARef = useRef<THREE.Mesh | null>(null);
  const ringBRef = useRef<THREE.Mesh | null>(null);
  const { pointer } = useThree();

  const dropGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = (t - 0.42) * 2.25;
      // Smooth liquid droplet / needle-tip profile
      const r =
        Math.sin(t * Math.PI) *
        (1 - t * 0.55) *
        (0.78 + 0.14 * Math.sin(t * Math.PI * 2));
      pts.push(new THREE.Vector2(Math.max(0.001, r), y));
    }
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        t * 0.22 + pointer.x * 0.42,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * 0.2,
        0.05
      );
    }
    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.18;
      ringARef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.08;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.14;
      ringBRef.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.35) * 0.1;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.22} floatIntensity={0.45}>
      <group ref={groupRef} position={[0, 0.05, 0]}>
        {/* Obsidian liquid ink-drop core */}
        <mesh geometry={dropGeo}>
          <meshPhysicalMaterial
            color="#121215"
            roughness={0.14}
            metalness={0.85}
            clearcoat={1}
            clearcoatRoughness={0.08}
            reflectivity={0.9}
          />
        </mesh>

        {/* Fine gold needle-tip filament rising through core */}
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.012, 0.036, 2.55, 16]} />
          <meshStandardMaterial
            color="#D4A24B"
            metalness={0.95}
            roughness={0.16}
            emissive="#B37E24"
            emissiveIntensity={0.22}
          />
        </mesh>

        {/* Outer brushed brass rings */}
        <mesh ref={ringARef}>
          <torusGeometry args={[1.45, 0.014, 16, 96]} />
          <meshStandardMaterial
            color="#B37E24"
            metalness={0.92}
            roughness={0.2}
            emissive="#B8232E"
            emissiveIntensity={0.14}
          />
        </mesh>

        <mesh ref={ringBRef}>
          <torusGeometry args={[1.76, 0.009, 12, 96]} />
          <meshStandardMaterial color="#4A3CC9" metalness={0.78} roughness={0.26} transparent opacity={0.55} />
        </mesh>
      </group>
    </Float>
  );
}

interface InkHeroCanvasProps {
  inView: boolean;
  capability: GlassCapability;
}

export default function InkHeroCanvas({ inView, capability }: InkHeroCanvasProps) {
  const particleCount = capability === "full" ? 72 : 28;
  const sparkleCount = capability === "full" ? 36 : 16;

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.2], fov: 44 }}
      frameloop={inView ? "always" : "never"}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <hemisphereLight args={["#FFFFFF", "#E6D9C5", 1.1]} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 5, 4]} intensity={2.4} color="#FFFBF4" />
      <pointLight position={[-3.5, -2, 2.5]} intensity={1.9} color="#D4A24B" />
      <pointLight position={[2.8, -3, -1]} intensity={1.2} color="#B8232E" />

      <ImmortalSculpture />
      <InkParticleCloud count={particleCount} />
      <Sparkles
        count={sparkleCount}
        scale={[7, 5, 4]}
        size={1.7}
        speed={0.25}
        opacity={0.52}
        color="#B8232E"
      />

      {capability === "full" && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur luminanceThreshold={0.9} intensity={0.28} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
