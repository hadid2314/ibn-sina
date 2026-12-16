"use client";

import "./patient.css";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import { Tag3D, TagStage } from "./TagLayer";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  arms,
  faceMarks,
  head,
  lowerBody,
  palette,
  torso,
  tubeCells,
  type Face,
  type Pose,
  type Vox,
} from "@/lib/voxelPatient";

/**
 * Interactive 3D patient, reusable for any condition.
 *
 * A "vinyl toy" figure built from voxels (see src/lib/voxelPatient.ts). The
 * condition supplies its organs (simple tubes in body coordinates) and, per
 * stage, a look: posture, face, skin, breathing, pulse, props and which organs
 * glow. "See inside" makes the body translucent so the organs show through.
 * Drag to turn. Idle sway and breathing stop when motion is paused.
 */

export type OrganSpec = {
  id: string;
  label: string;
  colour: string;
  /** Centre line in body coordinates (relative to the hips; y up, +z towards the viewer, -x is the patient's right). */
  points: [number, number, number][];
  radius: number;
  /** Hidden unless a stage lists it (a stone, a collection). */
  onlyWhenFocused?: boolean;
  /** Where to place its label, if shown. */
  labelAt?: [number, number, number];
};

export type Patient3DLook = {
  pose: Pose;
  face: Face;
  skin: "normal" | "flushed" | "pale";
  breath: "normal" | "fast";
  pulse: "normal" | "fast";
  props: string[];
};

type Props = {
  look: Patient3DLook;
  organs: OrganSpec[];
  focus: readonly string[];
  xray: boolean;
  moving: boolean;
};

const HIP_Y = 11;
const LEGS = lowerBody();
const TORSO = torso();
const HEAD = head();
const box = new RoundedBoxGeometry(0.96, 0.96, 0.96, 1, 0.16);
const fine = new RoundedBoxGeometry(0.48, 0.48, 0.48, 1, 0.1);

function Voxels({
  vox,
  skin,
  opacity,
}: {
  vox: Vox[];
  skin: string;
  opacity: number;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const c = new THREE.Color();
    vox.forEach((v, i) => {
      m.makeTranslation(v.x, v.y, v.z);
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, c.set(v.c === palette.skin ? skin : v.c));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [vox, skin]);
  return (
    <instancedMesh ref={ref} args={[box, undefined, vox.length]} castShadow>
      <meshPhysicalMaterial
        key={opacity < 1 ? "see-through" : "solid"}
        roughness={0.42}
        clearcoat={0.7}
        clearcoatRoughness={0.25}
        transparent={opacity < 1}
        opacity={opacity}
        depthWrite={opacity >= 1}
      />
    </instancedMesh>
  );
}

function Organ({
  spec,
  hot,
  show,
}: {
  spec: OrganSpec;
  hot: boolean;
  show: boolean;
}) {
  const cells = useMemo(() => tubeCells(spec.points, spec.radius), [spec]);
  const ref = useRef<THREE.InstancedMesh>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    cells.forEach(([x, y, z], i) =>
      mesh.setMatrixAt(i, m.makeTranslation(x, y, z)),
    );
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [cells, show]);
  useFrame(({ clock }) => {
    if (mat.current)
      mat.current.emissiveIntensity = hot
        ? 0.55 + 0.35 * Math.sin(clock.elapsedTime * 3)
        : 0;
  });
  if (!show) return null;
  return (
    <group>
      <instancedMesh
        ref={ref}
        args={[fine, undefined, cells.length]}
        renderOrder={2}
      >
        <meshStandardMaterial
          ref={mat}
          color={hot ? "#e58a8a" : spec.colour}
          emissive="#c03252"
          emissiveIntensity={0}
          roughness={0.5}
          depthTest={false}
          transparent
          opacity={0.95}
        />
      </instancedMesh>
      {hot && spec.label && spec.labelAt && (
        <Tag3D position={spec.labelAt} center zIndexRange={[10, 0]}>
          <span className="o3-tag hot">{spec.label}</span>
        </Tag3D>
      )}
    </group>
  );
}

function FaceMarks({ face }: { face: Face }) {
  return (
    <group>
      {faceMarks(face).map((f, i) => (
        <mesh key={i} position={[f.x, f.y, 4.55]}>
          <boxGeometry args={[f.w, f.h, 0.25]} />
          <meshStandardMaterial color={f.c} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function Heart({ fast, moving }: { fast: boolean; moving: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current || !moving) return;
    const rate = fast ? 2.2 : 1.1; // beats per second, illustrative only
    const p = (clock.elapsedTime * rate) % 1;
    const s = 1 + (p < 0.15 ? Math.sin((p / 0.15) * Math.PI) * 0.28 : 0);
    ref.current.scale.setScalar(s);
  });
  return (
    <group ref={ref} position={[9.5, 31, 0]}>
      <mesh position={[-0.55, 0.3, 0]}>
        <sphereGeometry args={[0.75, 16, 12]} />
        <meshStandardMaterial color="#c03252" roughness={0.4} />
      </mesh>
      <mesh position={[0.55, 0.3, 0]}>
        <sphereGeometry args={[0.75, 16, 12]} />
        <meshStandardMaterial color="#c03252" roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.55, 0]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[1.25, 1.25, 1.1]} />
        <meshStandardMaterial color="#c03252" roughness={0.4} />
      </mesh>
      <Tag3D position={[0, -2.2, 0]} center zIndexRange={[10, 0]}>
        <span className="o3-tag">{fast ? "Pulse fast" : "Pulse"}</span>
      </Tag3D>
    </group>
  );
}

function Sweat({ moving }: { moving: boolean }) {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!moving) return;
    const t = clock.elapsedTime;
    if (a.current) a.current.position.y = 23 - ((t * 1.6) % 2.4);
    if (b.current) b.current.position.y = 23.4 - ((t * 1.6 + 1.1) % 2.4);
  });
  return (
    <>
      <mesh ref={a} position={[-4.4, 23, 2]}>
        <sphereGeometry args={[0.38, 12, 10]} />
        <meshStandardMaterial color="#8ec3ea" roughness={0.1} />
      </mesh>
      <mesh ref={b} position={[4.4, 23.4, 2]}>
        <sphereGeometry args={[0.38, 12, 10]} />
        <meshStandardMaterial color="#8ec3ea" roughness={0.1} />
      </mesh>
    </>
  );
}

function Figure({ look, organs, focus, xray, moving }: Props) {
  const upper = useRef<THREE.Group>(null);
  const chest = useRef<THREE.Group>(null);
  const sway = useRef<THREE.Group>(null);
  const pain = useRef<THREE.Mesh>(null);
  const lean = look.pose === "forward" ? 0.3 : 0;
  const skin =
    look.skin === "flushed"
      ? palette.skinFlushed
      : look.skin === "pale"
        ? palette.skinPale
        : palette.skin;
  const legs = LEGS;
  const body = TORSO;
  const theHead = HEAD;
  const theArms = useMemo(() => arms(look.pose), [look.pose]);
  const focusSet = useMemo(() => new Set(focus), [focus]);
  const opacity = xray ? 0.16 : 1;

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    if (upper.current)
      upper.current.rotation.x +=
        (lean - upper.current.rotation.x) * Math.min(1, dt * 4);
    if (!moving) return;
    if (sway.current) sway.current.rotation.y = Math.sin(t / 2.1) * 0.22;
    const br = look.breath === "fast" ? 4.2 : 1.6;
    if (chest.current)
      chest.current.scale.set(
        1 + Math.sin(t * br) * 0.012,
        1 + Math.sin(t * br) * 0.02,
        1 + Math.sin(t * br) * 0.03,
      );
    if (pain.current)
      (pain.current.material as THREE.MeshStandardMaterial).opacity =
        0.35 + 0.25 * Math.sin(t * 4);
  });

  const has = (p: string) => look.props.includes(p);
  const painOn = look.pose !== "upright";

  return (
    <group ref={sway}>
      <Voxels vox={legs} skin={skin} opacity={opacity} />
      <group position={[0, HIP_Y, 0]}>
        <group ref={upper}>
          <group ref={chest}>
            <Voxels vox={body} skin={skin} opacity={opacity} />
          </group>
          <Voxels vox={theArms} skin={skin} opacity={opacity} />
          <Voxels vox={theHead} skin={skin} opacity={1} />
          <FaceMarks face={look.face} />
          {look.skin === "flushed" &&
            [-3, 3].map((x) => (
              <mesh key={x} position={[x, 19.6, 3.9]}>
                <boxGeometry args={[1.3, 0.8, 0.3]} />
                <meshStandardMaterial
                  color="#d8545f"
                  transparent
                  opacity={0.7}
                />
              </mesh>
            ))}
          {organs.map((o, i) => (
            <Organ
              key={`${o.id}-${i}`}
              spec={o}
              hot={focusSet.has(o.id)}
              show={
                (xray || focusSet.has(o.id)) &&
                (!o.onlyWhenFocused || focusSet.has(o.id))
              }
            />
          ))}
          {painOn && (
            <mesh ref={pain} position={[0, 8.4, 3.9]}>
              <sphereGeometry args={[1.5, 24, 16]} />
              <meshStandardMaterial
                color="#c03252"
                emissive="#c03252"
                emissiveIntensity={0.6}
                transparent
                opacity={0.45}
                depthWrite={false}
              />
            </mesh>
          )}
          {has("pain-back") && (
            <>
              <mesh position={[0, 8.4, -3.9]}>
                <sphereGeometry args={[1.3, 24, 16]} />
                <meshStandardMaterial
                  color="#c03252"
                  emissive="#c03252"
                  emissiveIntensity={0.6}
                  transparent
                  opacity={0.4}
                  depthWrite={false}
                />
              </mesh>
              <mesh position={[0, 8.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.22, 0.22, 7.8, 8]} />
                <meshStandardMaterial
                  color="#c03252"
                  emissive="#c03252"
                  emissiveIntensity={0.5}
                />
              </mesh>
              <Tag3D position={[0, 4.6, -4.6]} center zIndexRange={[10, 0]}>
                <span className="o3-tag hot">to the back</span>
              </Tag3D>
            </>
          )}
          {has("bowl") && (
            <mesh position={[0, 4.6, 5.6]} rotation={[Math.PI, 0, 0]}>
              <sphereGeometry
                args={[2.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]}
              />
              <meshStandardMaterial
                color="#b9c3c0"
                roughness={0.3}
                side={THREE.DoubleSide}
              />
            </mesh>
          )}
          {has("oxygen") && (
            <mesh position={[0, 19.1, 4.9]}>
              <boxGeometry args={[3.2, 2.4, 1.2]} />
              <meshPhysicalMaterial
                color="#9fd8c4"
                transparent
                opacity={0.6}
                roughness={0.1}
              />
            </mesh>
          )}
          {has("thermometer") && (
            <mesh position={[1.6, 18.7, 5.4]} rotation={[0, 0, -0.35]}>
              <cylinderGeometry args={[0.18, 0.18, 3.2, 8]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
          )}
          {has("sweat") && <Sweat moving={moving} />}
        </group>
      </group>
      {has("drip") && (
        <group position={[9.5, 0, -1]}>
          <mesh position={[0, 15, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 30, 8]} />
            <meshStandardMaterial
              color="#8d9693"
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 28, 0]}>
            <boxGeometry args={[2.2, 3.4, 1]} />
            <meshPhysicalMaterial
              color="#dbeef7"
              transparent
              opacity={0.8}
              roughness={0.1}
            />
          </mesh>
        </group>
      )}
      <Heart fast={look.pulse === "fast"} moving={moving} />
    </group>
  );
}

function Environment() {
  const gl = useThree((st) => st.gl);
  const tex = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const t = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    return t;
  }, [gl]);
  useEffect(() => () => tex.dispose(), [tex]);
  return <primitive object={tex} attach="environment" />;
}

export default function Patient3D(props: Props) {
  return (
    <TagStage>
      <Canvas
        camera={{ position: [0, 19, 66], fov: 36 }}
        dpr={[1, 1.5]}
        frameloop={props.moving ? "always" : "demand"}
        gl={{ antialias: true }}
      >
        <Environment />
        <ambientLight intensity={0.35} />
        <directionalLight position={[10, 30, 20]} intensity={1.2} />
        <Figure {...props} />
        <ContactShadows
          position={[0, -0.05, 0]}
          scale={34}
          blur={2.6}
          far={20}
          opacity={0.4}
          frames={1}
          resolution={256}
        />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          target={[0, 18, 0]}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.9}
        />
      </Canvas>
    </TagStage>
  );
}
