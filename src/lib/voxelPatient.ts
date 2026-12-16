/**
 * Builds an original "vinyl toy" patient out of voxels (small cubes), so the
 * whole figure is real 3D, can lean, and can be lit and turned. Shapes are
 * simple solids (sphere head, elliptical torso, capsule limbs) sampled on a
 * grid, which keeps the code small and lets any condition reuse the same body.
 *
 * Units: one voxel = 1. The figure stands on y = 0, faces +z, about 36 tall.
 * Patient's right is -x (viewer's left when facing them), as in an anatomy plate.
 */

export type Vox = { x: number; y: number; z: number; c: string };
export type Pose = "upright" | "clutch" | "forward";

export const palette = {
  skin: "#c98e6b",
  skinFlushed: "#d27a60",
  skinPale: "#dcc6b7",
  hair: "#3a2a22",
  gown: "#7fb3ab",
  gownDark: "#4f8e85",
  slipper: "#5d6966",
  ink: "#241a16",
};

const key = (x: number, y: number, z: number) => `${x},${y},${z}`;

function addEllipsoid(out: Map<string, Vox>, cx: number, cy: number, cz: number, rx: number, ry: number, rz: number, colour: (x: number, y: number, z: number) => string) {
  for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++)
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
      for (let z = Math.floor(cz - rz); z <= Math.ceil(cz + rz); z++) {
        const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + ((z - cz) / rz) ** 2;
        if (d <= 1) out.set(key(x, y, z), { x, y, z, c: colour(x, y, z) });
      }
}

function addCapsule(out: Map<string, Vox>, pts: [number, number, number][], r: number, c: string) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay, az] = pts[i];
    const [bx, by, bz] = pts[i + 1];
    const len = Math.hypot(bx - ax, by - ay, bz - az);
    const steps = Math.max(1, Math.ceil(len * 2));
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      addEllipsoid(out, ax + (bx - ax) * t, ay + (by - ay) * t, az + (bz - az) * t, r, r, r, () => c);
    }
  }
}

/** Keep only voxels with at least one empty neighbour, so a see-through body shows two thin shells, not a solid block. */
function surface(m: Map<string, Vox>): Vox[] {
  return [...m.values()].filter(({ x, y, z }) =>
    [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1],
    ].some(([dx, dy, dz]) => !m.has(key(x + dx, y + dy, z + dz))),
  );
}

/** Legs and slippers: never move. */
export function lowerBody(): Vox[] {
  const m = new Map<string, Vox>();
  for (const sx of [-2.6, 2.6]) {
    addCapsule(m, [[sx, 1.5, 0], [sx, 11, 0]], 1.6, palette.skin);
    addEllipsoid(m, sx, 0.8, 0.8, 1.9, 0.9, 2.6, () => palette.slipper);
  }
  return surface(m);
}

/** Torso in a gown, pivoting at the hips (y = 11), so the patient can lean forward. Coordinates are relative to the pivot. */
export function torso(): Vox[] {
  const m = new Map<string, Vox>();
  for (let y = 0; y <= 14; y++) {
    const w = y > 11 ? 6.4 - (y - 11) * 0.9 : 5.6 + Math.min(y, 11) * 0.08; // shoulders round off
    const d = 3.4;
    for (let x = -Math.ceil(w); x <= Math.ceil(w); x++)
      for (let z = -Math.ceil(d); z <= Math.ceil(d); z++) {
        if ((x / w) ** 2 + (z / d) ** 2 > 1) continue;
        // a V collar and a few darker dots on the gown
        const collar = y >= 12 && Math.abs(x) <= 14 - y && z > 1;
        const dot = z >= 3 && (x + y * 3) % 7 === 0 && y % 3 === 0;
        m.set(key(x, y, z), { x, y, z, c: collar ? palette.skin : dot ? palette.gownDark : palette.gown });
      }
  }
  addCapsule(m, [[0, 14, 0], [0, 16, 0]], 1.4, palette.skin); // neck
  return surface(m);
}

/** Arms, relative to the hip pivot. */
export function arms(pose: Pose): Vox[] {
  const m = new Map<string, Vox>();
  for (const s of [-1, 1]) {
    if (pose === "upright") addCapsule(m, [[s * 6.6, 12.5, 0], [s * 7.6, 7, 0.4], [s * 7.4, 1.5, 0.8]], 1.3, palette.skin);
    else addCapsule(m, [[s * 6.6, 12.5, 0], [s * 7.4, 8, 1.5], [s * 4, 6.2, 4.2], [s * 1.6, 7.2, 4.4]], 1.3, palette.skin);
  }
  return surface(m);
}

/** Head with hair, relative to the hip pivot. */
export function head(): Vox[] {
  const m = new Map<string, Vox>();
  const cy = 20.5;
  addEllipsoid(m, 0, cy, 0, 4.6, 4.9, 4.4, (x, y, z) => (y >= cy + 1.5 || z <= -1.5 || (y >= cy && Math.abs(x) >= 4) ? palette.hair : palette.skin));
  return surface(m);
}

export type Face = "calm" | "uneasy" | "wince" | "nausea" | "unwell" | "grave";

/** Face marks as tiny flat blocks on the front of the head: [x, y, width, height]. */
export function faceMarks(face: Face): { x: number; y: number; w: number; h: number; c: string }[] {
  const ink = palette.ink;
  const eyes = (style: "dot" | "line" | "squint" | "half") =>
    [-1.7, 1.7].flatMap((x) =>
      style === "dot"
        ? [{ x, y: 21, w: 0.8, h: 0.9, c: ink }]
        : style === "line"
          ? [{ x, y: 21, w: 1.4, h: 0.35, c: ink }]
          : style === "half"
            ? [{ x, y: 20.9, w: 1.2, h: 0.5, c: ink }]
            : [
                { x: x - 0.3, y: 21.3, w: 1.0, h: 0.3, c: ink },
                { x: x + 0.3, y: 20.8, w: 1.0, h: 0.3, c: ink },
              ],
    );
  const brows = (angle: number) =>
    [-1.7, 1.7].map((x) => ({ x: x + (x < 0 ? -angle : angle) * 0.2, y: 22.4 + (x < 0 ? angle : angle) * 0.0, w: 1.4, h: 0.3, c: ink }));
  switch (face) {
    case "calm":
      return [...eyes("dot"), { x: 0, y: 18.6, w: 2.2, h: 0.35, c: ink }, { x: -1.2, y: 18.9, w: 0.4, h: 0.35, c: ink }, { x: 1.2, y: 18.9, w: 0.4, h: 0.35, c: ink }];
    case "uneasy":
      return [...eyes("dot"), ...brows(1), { x: 0, y: 18.6, w: 2.2, h: 0.35, c: ink }];
    case "wince":
      return [...eyes("squint"), ...brows(1), { x: 0, y: 18.5, w: 2.6, h: 0.5, c: ink }];
    case "nausea":
      return [...eyes("half"), { x: 0, y: 18.6, w: 2.4, h: 0.4, c: ink }, { x: -2.9, y: 19.7, w: 1.2, h: 0.8, c: "#8bbf6a" }, { x: 2.9, y: 19.7, w: 1.2, h: 0.8, c: "#8bbf6a" }];
    case "unwell":
      return [...eyes("half"), ...brows(1), { x: 0, y: 18.5, w: 1.2, h: 0.9, c: ink }];
    case "grave":
      return [...eyes("line"), { x: 0, y: 18.6, w: 0.9, h: 0.7, c: ink }];
  }
}

/** Voxelise a smooth tube (for an organ) at a finer grid. Returns centre points. */
export function tubeCells(points: [number, number, number][], radius: number, cell = 0.5): [number, number, number][] {
  const m = new Map<string, [number, number, number]>();
  for (let i = 0; i < points.length - 1; i++) {
    const [ax, ay, az] = points[i];
    const [bx, by, bz] = points[i + 1];
    const steps = Math.ceil(Math.hypot(bx - ax, by - ay, bz - az) / (cell / 2));
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const px = ax + (bx - ax) * t,
        py = ay + (by - ay) * t,
        pz = az + (bz - az) * t;
      for (let x = px - radius; x <= px + radius; x += cell)
        for (let y = py - radius; y <= py + radius; y += cell)
          for (let z = pz - radius; z <= pz + radius; z += cell) {
            const gx = Math.round(x / cell) * cell,
              gy = Math.round(y / cell) * cell,
              gz = Math.round(z / cell) * cell;
            if ((gx - px) ** 2 + (gy - py) ** 2 + (gz - pz) ** 2 <= radius * radius) m.set(key(gx, gy, gz), [gx, gy, gz]);
          }
    }
  }
  return [...m.values()];
}
