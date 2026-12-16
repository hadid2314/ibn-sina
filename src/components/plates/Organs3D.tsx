"use client";

import { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Tag3D, TagStage } from "@/components/patient3d/TagLayer";
import * as THREE from "three";
import type { OrganFocus } from "@/content/gastro/plates/acute-pancreatitis";

/**
 * A simple, original 3D model of the upper abdomen built from primitive shapes:
 * pancreas, duodenum, bile ducts, gallbladder, stomach (ghosted), kidneys and the
 * spine behind. Not anatomical data: a schematic to show where the pancreas sits,
 * that it lies at the back, and which part a stage involves. Drag to turn it.
 */

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const curve = (pts: THREE.Vector3[]) =>
  new THREE.CatmullRomCurve3(pts, false, "centripetal");

const C = {
  pancreas: "#e8b98f",
  hot: "#c03252",
  duodenum: "#e4b7a0",
  bile: "#6f8a2f",
  gall: "#b9cf86",
  stone: "#d4a52b",
  bone: "#ece6d6",
  kidney: "#a65a4e",
  fat: "#f2dc8c",
  dark: "#3d2f2a",
  fluid: "#7fb1de",
};

function Tube({
  points,
  radius,
  color,
  emissive = false,
  opacity = 1,
}: {
  points: THREE.Vector3[];
  radius: number;
  color: string;
  emissive?: boolean;
  opacity?: number;
}) {
  const geo = useMemo(
    () => new THREE.TubeGeometry(curve(points), 64, radius, 16, false),
    [points, radius],
  );
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial
        color={emissive ? "#e58a8a" : color}
        roughness={0.6}
        emissive={emissive ? C.hot : "#000"}
        emissiveIntensity={emissive ? 0.7 : 0}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  );
}

function Blob({
  position,
  scale,
  color,
  emissive = false,
  opacity = 1,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
  emissive?: boolean;
  opacity?: number;
  rotation?: [number, number, number];
}) {
  return (
    <mesh position={position} scale={scale} rotation={rotation}>
      <sphereGeometry args={[1, 32, 24]} />
      <meshStandardMaterial
        color={emissive ? "#e58a8a" : color}
        roughness={0.6}
        emissive={emissive ? C.hot : "#000"}
        emissiveIntensity={emissive ? 0.7 : 0}
        transparent={opacity < 1}
        opacity={opacity}
        depthWrite={opacity >= 1}
      />
    </mesh>
  );
}

function Tag({
  at,
  children,
  hot,
}: {
  at: [number, number, number];
  children: string;
  hot?: boolean;
}) {
  return (
    <Tag3D position={at} center zIndexRange={[10, 0]}>
      <span className={`o3-tag${hot ? " hot" : ""}`}>{children}</span>
    </Tag3D>
  );
}

const duodenumPts = [
  v(0.7, 1.0, 0.1),
  v(-0.3, 1.05, 0.2),
  v(-0.95, 0.6, 0.2),
  v(-1.05, -0.1, 0.15),
  v(-0.75, -0.65, 0.1),
  v(0.05, -0.8, 0),
  v(0.7, -0.65, -0.1),
];
const pancreasPts = [
  v(-0.55, -0.1, 0),
  v(-0.2, 0.15, -0.1),
  v(0.5, 0.35, -0.25),
  v(1.2, 0.55, -0.35),
  v(1.75, 0.72, -0.4),
];
const ductPts = [
  v(1.7, 0.72, -0.4),
  v(1.2, 0.56, -0.35),
  v(0.5, 0.36, -0.25),
  v(-0.2, 0.16, -0.1),
  v(-0.6, 0.05, 0.05),
  v(-0.85, 0.08, 0.15),
];
const cbdPts = [
  v(-0.35, 2.1, 0.15),
  v(-0.45, 1.3, 0.2),
  v(-0.62, 0.5, 0.18),
  v(-0.85, 0.1, 0.16),
];
const cysticPts = [
  v(-0.85, 1.45, 0.35),
  v(-0.6, 1.45, 0.25),
  v(-0.44, 1.4, 0.2),
];

function Model({ focus }: { focus: ReadonlySet<string> }) {
  const hot = (k: string) => focus.has(k);
  return (
    <group rotation={[0.1, 0, 0]}>
      {/* spine at the back */}
      {[-1.6, -1.05, -0.5, 0.05, 0.6, 1.15, 1.7].map((y) => (
        <mesh key={y} position={[0.15, y, -1.15]}>
          <cylinderGeometry args={[0.28, 0.28, 0.42, 20]} />
          <meshStandardMaterial
            color={C.bone}
            roughness={0.8}
            emissive={hot("spine") ? C.hot : "#000"}
            emissiveIntensity={hot("spine") ? 0.35 : 0}
          />
        </mesh>
      ))}
      <Blob
        position={[-1.15, -0.25, -0.85]}
        scale={[0.32, 0.55, 0.25]}
        color={C.kidney}
        emissive={hot("kidneys")}
        opacity={hot("kidneys") ? 1 : 0.45}
      />
      <Blob
        position={[1.45, 0.05, -0.85]}
        scale={[0.32, 0.55, 0.25]}
        color={C.kidney}
        emissive={hot("kidneys")}
        opacity={hot("kidneys") ? 1 : 0.45}
      />
      {/* stomach, ghosted in front */}
      <Blob
        position={[0.55, 1.65, 0.75]}
        scale={[1.05, 0.62, 0.45]}
        color="#d9b2a2"
        opacity={0.16}
        rotation={[0, 0, -0.25]}
      />

      <Tube
        points={duodenumPts}
        radius={0.2}
        color={C.duodenum}
        emissive={hot("duodenum")}
      />
      <Tube
        points={pancreasPts}
        radius={0.24}
        color={C.pancreas}
        emissive={hot("pancreas")}
        opacity={0.9}
      />
      <Blob
        position={[-0.58, -0.12, 0.02]}
        scale={[0.36, 0.44, 0.3]}
        color={C.pancreas}
        emissive={hot("pancreas")}
        opacity={0.9}
      />
      <Tube
        points={ductPts}
        radius={0.05}
        color="#8a5a3c"
        emissive={hot("duct")}
      />
      <Tube
        points={cbdPts}
        radius={0.07}
        color={C.bile}
        emissive={hot("gallbladder")}
      />
      <Tube points={cysticPts} radius={0.05} color={C.bile} />
      <Blob
        position={[-1.0, 1.6, 0.42]}
        scale={[0.22, 0.38, 0.22]}
        color={C.gall}
        emissive={hot("gallbladder")}
        rotation={[0, 0, -0.5]}
      />

      {hot("stone") && (
        <Blob
          position={[-0.86, 0.09, 0.18]}
          scale={[0.11, 0.09, 0.09]}
          color={C.stone}
        />
      )}
      {hot("fat") &&
        [
          [1.3, 0.3, -0.1],
          [0.9, 0.15, 0.05],
          [1.6, 0.45, -0.2],
        ].map((p, i) => (
          <Blob
            key={i}
            position={p as [number, number, number]}
            scale={[0.14, 0.12, 0.12]}
            color={C.fat}
          />
        ))}
      {hot("necrosis") && (
        <>
          <Blob
            position={[0.55, 0.42, -0.05]}
            scale={[0.16, 0.12, 0.12]}
            color={C.dark}
          />
          <Blob
            position={[1.15, 0.62, -0.15]}
            scale={[0.14, 0.1, 0.1]}
            color={C.dark}
          />
        </>
      )}
      {hot("collection") && (
        <Blob
          position={[0.9, -0.15, 0.35]}
          scale={[0.42, 0.3, 0.3]}
          color={C.fluid}
          opacity={0.55}
        />
      )}

      <Tag at={[1.95, 0.95, -0.4]} hot={hot("pancreas")}>
        Pancreas
      </Tag>
      <Tag at={[-1.4, -0.4, 0.3]} hot={hot("duodenum")}>
        Duodenum
      </Tag>
      <Tag at={[-1.35, 1.95, 0.45]} hot={hot("gallbladder")}>
        Gallbladder
      </Tag>
      <Tag at={[0.15, -2.05, -1.15]} hot={hot("spine")}>
        Spine (back)
      </Tag>
      {hot("stone") && (
        <Tag at={[-1.25, 0.25, 0.4]} hot>
          Stone at ampulla
        </Tag>
      )}
      {hot("kidneys") && (
        <Tag at={[1.95, -0.4, -0.85]} hot>
          Kidneys
        </Tag>
      )}
      {hot("collection") && (
        <Tag at={[1.0, -0.6, 0.5]} hot>
          Fluid collection
        </Tag>
      )}
    </group>
  );
}

export default function Organs3D({
  focus,
  turning,
}: {
  focus: OrganFocus;
  turning: boolean;
}) {
  const set = useMemo(() => new Set<string>(focus), [focus]);
  return (
    <TagStage>
      <Canvas
        camera={{ position: [0.6, 0.6, 5.2], fov: 42 }}
        dpr={[1, 2]}
        frameloop={turning ? "always" : "demand"}
      >
        <color attach="background" args={["#ffffff"]} />
        <ambientLight intensity={0.65} />
        <directionalLight position={[3, 4, 5]} intensity={1.5} />
        <directionalLight
          position={[-4, -2, -3]}
          intensity={0.5}
          color="#b8c8e8"
        />
        <Model focus={set} />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate={turning}
          autoRotateSpeed={1.2}
          target={[0.3, 0.3, -0.2]}
        />
      </Canvas>
    </TagStage>
  );
}
