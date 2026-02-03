"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function AnimatedSphere() {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.x = time * 0.2;
            meshRef.current.rotation.y = time * 0.3;
        }
    });

    return (
        <Sphere args={[1.5, 64, 64]} ref={meshRef}>
            <MeshDistortMaterial
                color="#001524"
                attach="material"
                distort={0.4}
                speed={1.5}
                roughness={0.2}
                metalness={0.9}
                emissive="#004455"
                emissiveIntensity={0.6}
                wireframe={true}
            />
        </Sphere>
    );
}

function InnerCore() {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (meshRef.current) {
            const scale = 1 + Math.sin(time * 2) * 0.1;
            meshRef.current.scale.set(scale, scale, scale);
        }
    });

    return (
        <Sphere args={[0.8, 32, 32]} ref={meshRef}>
            <meshStandardMaterial
                color="#FFBF00"
                emissive="#FFBF00"
                emissiveIntensity={2}
                roughness={0}
                toneMapped={false}
            />
        </Sphere>
    );
}

export default function GravityOrb() {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 4] }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[2, 2, 5]} intensity={1} color="#00F0FF" />
                <AnimatedSphere />
                <InnerCore />
            </Canvas>
        </div>
    );
}
