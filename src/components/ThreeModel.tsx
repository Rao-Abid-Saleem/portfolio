"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center, Environment, Lightformer, OrbitControls, useGLTF } from "@react-three/drei";
import type { Group } from "three";

function Model() {
  const { scene } = useGLTF("/models/desk.glb");
  const ref = useRef<Group>(null);

  useFrame(({ clock, pointer }) => {
    const group = ref.current;
    if (!group) return;
    group.position.y = Math.sin(clock.elapsedTime * 1.5) * 0.1;
    group.rotation.y += (pointer.x * 0.1 - group.rotation.y) * 0.05;
    group.rotation.x += (-pointer.y * 0.1 - group.rotation.x) * 0.05;
  });

  return (
    <group ref={ref}>
      <Center>
        <primitive object={scene} scale={0.62} />
      </Center>
    </group>
  );
}

export default function ThreeModel() {
  return (
    <Canvas camera={{ position: [0, 1.4, 4.4], fov: 45 }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.4} />
        <Model />
        {/* Reflections from local lights, so nothing is downloaded from a CDN. */}
        <Environment resolution={64}>
          <Lightformer intensity={2} position={[0, 5, 2]} scale={[10, 4, 1]} />
          <Lightformer intensity={1.2} color="#22d3ee" position={[-5, 1, 2]} scale={[3, 5, 1]} />
          <Lightformer intensity={1.2} color="#8b5cf6" position={[5, 1, 2]} scale={[3, 5, 1]} />
        </Environment>
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 3} />
      </Suspense>
    </Canvas>
  );
}
