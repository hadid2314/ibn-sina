"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";

/**
 * The landing page's night scene: red cells as glass, drifting through dark
 * plasma. Decorative only (aria-hidden by its parent). The cell outline uses
 * the Evans and Fung (1972) thickness profile for a resting erythrocyte, scaled
 * to a radius of 1, so the dimple reads correctly. Sizes and speeds are not to
 * scale and do not model flow.
 */

/** Half-thickness of a resting red cell at radius r (0 to 1), Evans–Fung form, in units of the radius. */
function halfThickness(r: number) {
  const R = 3.91; // µm, cell radius in the original fit
  const x = Math.min(r, 0.9999);
  const t = Math.sqrt(1 - x * x) * (0.81 + 7.83 * x * x - 4.39 * x ** 4); // µm, full thickness
  return t / 2 / R;
}

function cellGeometry() {
  const pts: THREE.Vector2[] = [];
  const n = 48;
  // Top surface from centre outwards, then the bottom surface back to the centre.
  for (let i = 0; i <= n; i++) {
    const r = Math.sin((i / n) * (Math.PI / 2));
    pts.push(new THREE.Vector2(r, halfThickness(r) + 0.004));
  }
  for (let i = n; i >= 0; i--) {
    const r = Math.sin((i / n) * (Math.PI / 2));
    pts.push(new THREE.Vector2(r, -halfThickness(r) - 0.004));
  }
  const g = new THREE.LatheGeometry(pts, 96);
  g.computeVertexNormals();
  return g;
}

/** A soft glow painted once into a canvas, used as the backdrop the glass refracts. */
function plasmaTexture() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = "#040706";
  g.fillRect(0, 0, c.width, c.height);
  const glow = (x: number, y: number, r: number, colour: string, a: number) => {
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, colour.replace("A", String(a)));
    grd.addColorStop(1, colour.replace("A", "0"));
    g.fillStyle = grd;
    g.fillRect(0, 0, c.width, c.height);
  };
  glow(700, 250, 420, "rgba(170,24,40,A)", 0.85);
  glow(860, 140, 240, "rgba(224,130,82,A)", 0.55);
  glow(520, 400, 280, "rgba(40,110,100,A)", 0.4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

type Cell = { x: number; y: number; z: number; s: number; speed: number; spin: THREE.Vector3; phase: number };

function seeded(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

function Cells({ count, light }: { count: number; light: boolean }) {
  const geometry = useMemo(() => cellGeometry(), []);
  const material = useMemo(
    () =>
      // Phones get the same glass without iridescence and clearcoat, the two
      // most expensive extras, so the scene fits in their graphics memory.
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#ffe3da"),
        transmission: 1,
        thickness: 0.55,
        roughness: 0.06,
        ior: 1.42,
        attenuationColor: new THREE.Color("#9c1426"),
        attenuationDistance: 1.6,
        clearcoat: light ? 0 : 1,
        clearcoatRoughness: 0.08,
        iridescence: light ? 0 : 0.35,
        iridescenceIOR: 1.3,
        specularIntensity: 1,
        envMapIntensity: 1.25,
      }),
    [light],
  );
  const cells = useMemo<Cell[]>(() => {
    const rnd = seeded(7);
    return Array.from({ length: count }, (_, i) => ({
      x: -9 + (18 * i) / count + rnd() * 1.2,
      y: -1.9 + rnd() * 4.2,
      z: -3.5 + rnd() * 5,
      s: 0.55 + rnd() * 0.45,
      speed: 0.12 + rnd() * 0.12,
      spin: new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(0.5),
      phase: rnd() * Math.PI * 2,
    }));
  }, [count]);
  const refs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }, dt) => {
    const t = clock.getElapsedTime();
    const step = Math.min(dt, 0.05);
    cells.forEach((c, i) => {
      const m = refs.current[i];
      if (!m) return;
      c.x += c.speed * step;
      if (c.x > 9.5) c.x = -9.5;
      m.position.set(c.x, c.y + Math.sin(t * 0.35 + c.phase) * 0.18, c.z);
      m.rotation.x += c.spin.x * step;
      m.rotation.y += c.spin.y * step;
      m.rotation.z += c.spin.z * step;
    });
  });

  return (
    <group>
      {cells.map((c, i) => (
        <mesh
          key={i}
          ref={(m) => {
            refs.current[i] = m;
          }}
          geometry={geometry}
          material={material}
          position={[c.x, c.y, c.z]}
          rotation={[c.phase, c.phase * 0.7, 0.4]}
          scale={c.s}
        />
      ))}
    </group>
  );
}

function Backdrop() {
  const texture = useMemo(() => plasmaTexture(), []);
  return (
    <mesh position={[0, 0, -8]}>
      <planeGeometry args={[40, 20]} />
      <meshBasicMaterial map={texture} toneMapped={false} fog={false} />
    </mesh>
  );
}

/** Leans the camera a little towards the pointer. */
function Parallax({ moving }: { moving: boolean }) {
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  useFrame(({ camera }) => {
    if (!moving) return;
    camera.position.x += (target.current.x * 0.6 - camera.position.x) * 0.03;
    camera.position.y += (-target.current.y * 0.35 - camera.position.y) * 0.03;
    camera.lookAt(1.2, 0, 0);
  });
  return null;
}

/** Graphics drawn by the processor instead of a graphics card (no GPU, or one that is blocked). */
function softwareRenderer() {
  try {
    const gl = document.createElement("canvas").getContext("webgl");
    const info = gl?.getExtension("WEBGL_debug_renderer_info");
    const name = info && gl ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    return /swiftshader|llvmpipe|software/i.test(name);
  } catch {
    return false;
  }
}

/** Phones, small tablets and machines without a usable graphics card get the lighter scene. */
function isLightDevice() {
  return window.matchMedia("(pointer: coarse), (max-width: 760px)").matches || softwareRenderer();
}

export default function GlassScene({
  moving,
  onReady,
  onLost,
}: {
  moving: boolean;
  onReady?: () => void;
  onLost?: () => void;
}) {
  const light = useMemo(() => isLightDevice(), []);
  return (
    <Canvas
      dpr={light ? 1 : [1, 1.75]}
      frameloop={moving ? "always" : "demand"}
      camera={{ position: [0, 0, 9], fov: 34 }}
      gl={{ antialias: !light, alpha: false, powerPreference: light ? "default" : "high-performance" }}
      onCreated={({ gl, camera }) => {
        // If the browser takes the graphics context back (common on iPhones under
        // memory pressure), drop the scene and keep the dark backdrop.
        gl.domElement.addEventListener("webglcontextlost", () => onLost?.(), { once: true });
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        camera.lookAt(1.2, 0, 0);
        onReady?.();
      }}
    >
      <color attach="background" args={["#040706"]} />
      <fog attach="fog" args={["#040706", 10, 16]} />
      <Backdrop />
      <Cells count={light ? 8 : 16} light={light} />
      <Parallax moving={moving} />
      <Environment resolution={light ? 64 : 256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#f6d3c0" position={[4, 4, 3]} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#d56a3e" position={[-5, -2, 2]} scale={[4, 6, 1]} />
        <Lightformer form="ring" intensity={2.2} color="#ffffff" position={[0, 0, 8]} scale={3} />
        <Lightformer form="rect" intensity={0.8} color="#2f7a6f" position={[0, -5, -2]} scale={[10, 2, 1]} />
      </Environment>
    </Canvas>
  );
}
