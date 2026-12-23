import React, { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, MeshDistortMaterial } from "@react-three/drei";

class SceneErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? <div className="scene-fallback" /> : this.props.children;
  }
}

function Orb() {
  const group = useRef();
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.12;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12;
    }
  });
  return (
    <group ref={group}>
      <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.65}>
        <mesh>
          <icosahedronGeometry args={[1.42, 5]} />
          <MeshDistortMaterial color="#8358ed" roughness={0.18} metalness={0.72} distort={0.32} speed={1.5} />
        </mesh>
        <mesh scale={1.22}>
          <icosahedronGeometry args={[1.42, 2]} />
          <meshBasicMaterial color="#b8a1ff" wireframe transparent opacity={0.2} />
        </mesh>
        <mesh position={[1.8, 0.85, 0.25]} scale={0.18}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#5fe0ff" emissive="#1c8cae" emissiveIntensity={1.8} metalness={0.7} />
        </mesh>
        <mesh position={[-1.85, -0.75, -0.3]} scale={0.12}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#c2b2ff" emissive="#6b45d5" emissiveIntensity={1.2} />
        </mesh>
      </Float>
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="scene" aria-label="Animated three-dimensional violet technology sculpture">
      <SceneErrorBoundary>
        <Canvas camera={{ position: [0, 0, 6.1], fov: 38 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={1.1} />
          <directionalLight position={[4, 5, 5]} intensity={2.5} color="#d9ceff" />
          <pointLight position={[-4, -2, 2]} intensity={18} color="#6c43ec" />
          <pointLight position={[3, 1, -2]} intensity={8} color="#31c8ed" />
          <Suspense fallback={null}>
            <Orb />
            <Environment preset="city" />
            <ContactShadows position={[0, -2.2, 0]} opacity={0.25} scale={5} blur={2.5} />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
      <div className="scene-glow" />
    </div>
  );
}