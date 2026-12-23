import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";

class SceneErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? <div className="scene-fallback" /> : this.props.children;
  }
}

function OrbitalRing({ radius = 2.05, tube = 0.016, color = "#a78bfa", speed = 0.35, tilt = [1.15, 0.2, 0] }) {
  const ringRef = useRef();
  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * speed;
    }
  });
  return (
    <group rotation={tilt}>
      <mesh ref={ringRef}>
        <torusGeometry args={[radius, tube, 16, 100]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.6} roughness={0.2} metalness={0.85} />
      </mesh>
    </group>
  );
}

function OrbitingNode({ radius = 2.1, speed = 0.8, offset = 0, size = 0.14, color = "#5fe0ff" }) {
  const nodeRef = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + offset;
    if (nodeRef.current) {
      nodeRef.current.position.set(
        Math.cos(t) * radius,
        Math.sin(t * 1.3) * 0.75,
        Math.sin(t) * radius
      );
      nodeRef.current.rotation.x += 0.02;
      nodeRef.current.rotation.y += 0.03;
    }
  });
  return (
    <mesh ref={nodeRef} scale={size}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.0} metalness={0.8} roughness={0.15} />
    </mesh>
  );
}

function Orb() {
  const group = useRef();
  const wireRef = useRef();

  useFrame((state, delta) => {
    const scrollY = window.scrollY || 0;
    const scrollFactor = Math.min(scrollY / 900, 1.5);
    if (group.current) {
      group.current.rotation.y += delta * 0.22;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.16 + scrollFactor * 0.6;
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.08 - scrollFactor * 0.25;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.18;
      wireRef.current.rotation.z += delta * 0.1;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.8} rotationIntensity={0.45} floatIntensity={0.8}>
        <mesh>
          <icosahedronGeometry args={[1.38, 5]} />
          <MeshDistortMaterial color="#8358ed" roughness={0.14} metalness={0.78} distort={0.38} speed={2.1} />
        </mesh>
        <mesh ref={wireRef} scale={1.24}>
          <icosahedronGeometry args={[1.38, 2]} />
          <meshBasicMaterial color="#b8a1ff" wireframe transparent opacity={0.28} />
        </mesh>
        <OrbitalRing radius={2.05} tube={0.014} color="#8b5cf6" speed={0.45} tilt={[1.18, 0.25, 0.2]} />
        <OrbitalRing radius={2.38} tube={0.011} color="#22d3ee" speed={-0.32} tilt={[0.92, -0.45, -0.3]} />
        <OrbitingNode radius={2.08} speed={0.9} offset={0} size={0.15} color="#5fe0ff" />
        <OrbitingNode radius={2.4} speed={-0.65} offset={2.2} size={0.12} color="#c4b5fd" />
        <OrbitingNode radius={1.9} speed={1.15} offset={4.4} size={0.09} color="#38bdf8" />
        <Sparkles count={48} scale={5.2} size={2.2} speed={0.5} color="#a78bfa" />
      </Float>
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="scene" aria-label="Animated three-dimensional violet and cyan technology sculpture">
      <SceneErrorBoundary>
        <Canvas camera={{ position: [0, 0, 6.2], fov: 38 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={1.15} />
          <directionalLight position={[4, 5, 5]} intensity={2.8} color="#d9ceff" />
          <pointLight position={[-4, -2, 2]} intensity={22} color="#6c43ec" />
          <pointLight position={[3.5, 1.5, -1.5]} intensity={14} color="#22d3ee" />
          <Suspense fallback={null}>
            <Orb />
            <Environment preset="city" />
            <ContactShadows position={[0, -2.35, 0]} opacity={0.3} scale={5.5} blur={2.4} />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
      <div className="scene-glow" />
    </div>
  );
}
