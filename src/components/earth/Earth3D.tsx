"use client";

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Stars } from '@react-three/drei';
import * as THREE from 'three';

export function Earth3D() {
  const earthRef = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (earthRef.current) {
      earthRef.current.rotation.y = t * 0.05;
    }
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y = t * 0.05;
      atmosphereRef.current.rotation.z = t * 0.02;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 3, 5]} intensity={1.5} color="#1DA1F2" />
      <directionalLight position={[-5, 3, -5]} intensity={0.5} color="#A855F7" />
      
      {/* Background Stars */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      {/* Earth Core */}
      <Sphere ref={earthRef} args={[2.5, 64, 64]}>
        <meshStandardMaterial 
          color="#0B1220"
          roughness={0.7}
          metalness={0.3}
          wireframe={true}
          transparent
          opacity={0.3}
        />
      </Sphere>

      {/* Atmospheric Glowing Shell */}
      <Sphere ref={atmosphereRef} args={[2.6, 64, 64]}>
        <MeshDistortMaterial
          color="#1DA1F2"
          attach="material"
          distort={0.2}
          speed={1}
          roughness={0}
          transparent
          opacity={0.15}
        />
      </Sphere>

      {/* Environmental Particle Rings (Simulating Data Layers) */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <ringGeometry args={[3, 3.02, 64]} />
        <meshBasicMaterial color="#FF8C42" transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>
      
      <mesh rotation={[-Math.PI / 4, 0, 0]}>
        <ringGeometry args={[3.2, 3.22, 64]} />
        <meshBasicMaterial color="#A855F7" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
