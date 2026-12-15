"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { heartState } from "@/lib/model";

const healthy = new THREE.Color("#a3283a");
const failing = new THREE.Color("#6b4a5c");

function Ventricle({ t }: { t: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    const { hr, ef, edv } = heartState(t);
    const beat = Math.max(0, Math.sin(clock.elapsedTime * (hr / 60) * Math.PI * 2));
    const size = Math.cbrt(edv / 120); // volume scales with radius cubed
    const squeeze = 1 - 0.35 * ef * beat;
    mesh.current?.scale.set(size * squeeze, size * 1.3 * (1 - 0.15 * ef * beat), size * squeeze);
    material.current?.color.copy(healthy).lerp(failing, t);
  });

  return (
    <mesh ref={mesh} rotation={[0, 0, 0.35]}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial ref={material} roughness={0.55} metalness={0.05} />
    </mesh>
  );
}

/** Left ventricle as a beating ellipsoid: size tracks EDV, squeeze tracks ejection fraction. */
export default function Heart3D({ t }: { t: number }) {
  return (
    <Canvas camera={{ position: [0, 0, 5.4], fov: 45 }} dpr={[1, 2]} aria-label="3D left ventricle">
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <directionalLight position={[-4, -2, -3]} intensity={0.4} color="#9fb4d8" />
      <Ventricle t={t} />
      <OrbitControls enablePan={false} enableZoom={false} />
    </Canvas>
  );
}
