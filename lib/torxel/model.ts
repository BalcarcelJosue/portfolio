/**
 * Torxel T1 gantry, built from primitives in millimetres.
 * Ported from the old Torxel Robotics site (gantry-site, lib/gantry/model.ts).
 *
 * Coordinates: X = gantry beam direction (220 mm travel), Z = rail direction
 * (300 mm travel, -Z is the back of the machine), Y = up. The base plate's top
 * face is at y = 8.
 *
 * Every part is a top-level child of the returned root, named with one of the
 * PART ids below. The exploded view only ever looks parts up BY NAME, so the
 * real Onshape model plugs in by exporting a GLB whose nodes carry these names
 * (or by filling GLB_NAME_MAP in ./glb.ts). See docs/torxel-exploded-view.md.
 */
import * as THREE from "three";

export const PART = {
  base: "base_plate",
  supports: "rail_supports",
  railL: "y_rail_left",
  railR: "y_rail_right",
  carL: "y_carriage_left",
  carR: "y_carriage_right",
  xRails: "x_beam",
  carriage: "stylus_carriage",
  servo: "servo",
  stylus: "stylus",
  motorX: "motor_x",
  motorY: "motor_y",
  shaft: "y_drive_shaft",
  belts: "belts_pulleys",
  esp32: "controller_esp32",
} as const;
export type PartId = (typeof PART)[keyof typeof PART];

/** Geometry constants (mm) the animation needs. */
export const DIM = {
  travelX: 220,
  travelZ: 300,
  baseTop: 8,
  railX: 175,
  railY: 90,
  beamY: 116,
  /** Stylus axis sits this far in front (+Z) of the carriage centre. */
  stylusOffsetZ: 30,
  /** Tip height above the base top when raised / lowered (iPad glass at +7). */
  tipUp: 7 + 9,
  tipDown: 7 + 0.6,
  stylusLength: 96,
  ipad: { w: 180, d: 250, h: 7, screenW: 158, screenD: 228 },
} as const;

/** How each part moves with the machine: fixed, with the Y axis, or with Y and X. */
export type Motion = "fixed" | "y" | "xy" | "stylus";

export interface PartSpec {
  id: PartId;
  motion: Motion;
  /** Where the part sits at carriage (0, 0), mm. */
  home: [number, number, number];
  /** Exploded-view displacement, mm. */
  explode: [number, number, number];
  /** Exploded-view sequence, top of the machine first. */
  order: number;
}

// Exploded view: the base stays put and everything lifts off it, top part
// first (`order` 0 = first to fly), so nothing ever drops through the floor.
export const PART_SPECS: PartSpec[] = [
  { id: PART.base, motion: "fixed", home: [0, 0, 0], explode: [0, 0, 0], order: 9 },
  { id: PART.supports, motion: "fixed", home: [0, 0, 0], explode: [0, 50, 0], order: 7 },
  { id: PART.esp32, motion: "fixed", home: [118, DIM.baseTop, 190], explode: [70, 40, 130], order: 8 },
  { id: PART.railL, motion: "fixed", home: [-DIM.railX, DIM.railY, 0], explode: [-120, 120, 0], order: 6 },
  { id: PART.railR, motion: "fixed", home: [DIM.railX, DIM.railY, 0], explode: [120, 120, 0], order: 6 },
  { id: PART.shaft, motion: "fixed", home: [0, 0, 0], explode: [0, 110, -150], order: 5 },
  { id: PART.motorY, motion: "fixed", home: [0, 0, 0], explode: [-70, 150, -240], order: 5 },
  { id: PART.belts, motion: "fixed", home: [0, 0, 0], explode: [0, 175, 0], order: 4 },
  { id: PART.carL, motion: "y", home: [-DIM.railX, DIM.railY + 8, 0], explode: [-70, 215, 0], order: 3 },
  { id: PART.carR, motion: "y", home: [DIM.railX, DIM.railY + 8, 0], explode: [70, 215, 0], order: 3 },
  { id: PART.motorX, motion: "y", home: [-DIM.railX - 44, DIM.beamY, 0], explode: [-190, 245, 0], order: 3 },
  { id: PART.xRails, motion: "y", home: [0, DIM.beamY, 0], explode: [0, 275, 0], order: 2 },
  { id: PART.carriage, motion: "xy", home: [0, DIM.beamY, 0], explode: [0, 345, 0], order: 1 },
  { id: PART.servo, motion: "xy", home: [30, DIM.beamY + 30, 12], explode: [110, 375, 0], order: 1 },
  { id: PART.stylus, motion: "stylus", home: [0, DIM.baseTop + DIM.tipUp, DIM.stylusOffsetZ], explode: [0, 430, 70], order: 0 },
];
export const EXPLODE_GROUPS = 10;

/* ── Materials ───────────────────────────────────────────────────────────── */

function mats() {
  return {
    plate: new THREE.MeshStandardMaterial({ color: "#9b9ea2", roughness: 0.45, metalness: 0.55 }),
    printed: new THREE.MeshStandardMaterial({ color: "#2a2a28", roughness: 0.78, metalness: 0.02 }),
    accent: new THREE.MeshStandardMaterial({ color: "#1f57e0", roughness: 0.55, metalness: 0.0 }),
    steel: new THREE.MeshStandardMaterial({ color: "#c9ccd1", roughness: 0.22, metalness: 0.9 }),
    motor: new THREE.MeshStandardMaterial({ color: "#1b1c1e", roughness: 0.5, metalness: 0.35 }),
    motorCap: new THREE.MeshStandardMaterial({ color: "#9a9ea6", roughness: 0.35, metalness: 0.85 }),
    belt: new THREE.MeshStandardMaterial({ color: "#111111", roughness: 0.9, transparent: true }),
    pcb: new THREE.MeshStandardMaterial({ color: "#3a3d36", roughness: 0.6 }),
    chip: new THREE.MeshStandardMaterial({ color: "#b7bbc2", roughness: 0.3, metalness: 0.8 }),
    tip: new THREE.MeshStandardMaterial({ color: "#3b3b3b", roughness: 0.95 }),
    servo: new THREE.MeshStandardMaterial({ color: "#2a2a28", roughness: 0.6 }),
    driver: new THREE.MeshStandardMaterial({ color: "#5c5a54", roughness: 0.6 }),
  };
}
type Mats = ReturnType<typeof mats>;

function box(w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function cyl(r: number, len: number, m: THREE.Material, axis: "x" | "y" | "z", x = 0, y = 0, z = 0, seg = 20) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), m);
  if (axis === "x") mesh.rotation.z = Math.PI / 2;
  if (axis === "z") mesh.rotation.x = Math.PI / 2;
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  return mesh;
}

function nema17(m: Mats, axis: "x" | "z") {
  // 42.3 × 42.3 × 40 mm body, silver end caps, 5 mm shaft.
  const g = new THREE.Group();
  const body = box(42.3, 42.3, 30, m.motor);
  const capA = box(42.3, 42.3, 5, m.motorCap, 0, 0, 17.5);
  const capB = box(42.3, 42.3, 5, m.motorCap, 0, 0, -17.5);
  const boss = cyl(11, 2, m.motorCap, "z", 0, 0, 21);
  const shaft = cyl(2.5, 22, m.steel, "z", 0, 0, 31);
  const pulley = cyl(6.5, 8, m.motorCap, "z", 0, 0, 36);
  g.add(body, capA, capB, boss, shaft, pulley);
  if (axis === "x") g.rotation.y = Math.PI / 2;
  return g;
}

/* ── Parts ───────────────────────────────────────────────────────────────── */

function buildPart(id: PartId, m: Mats): THREE.Object3D {
  const g = new THREE.Group();
  const { railX, railY, baseTop, beamY } = DIM;
  const railLen = 470;
  switch (id) {
    case PART.base: {
      g.add(box(400, baseTop, 500, m.plate, 0, baseTop / 2, 0));
      // Four rubber feet.
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(cyl(9, 4, m.printed, "y", sx * 180, -2, sz * 230));
      // Device stop rails (where the tablet butts against), printed.
      g.add(box(150, 6, 6, m.accent, 0, baseTop + 3, -DIM.ipad.d / 2 - 5));
      break;
    }
    case PART.supports: {
      for (const sx of [-1, 1])
        for (const sz of [-1, 1]) {
          const h = railY + 12 - baseTop;
          g.add(box(30, h, 26, m.printed, sx * railX, baseTop + h / 2, sz * (railLen / 2 - 8)));
        }
      break;
    }
    case PART.railL:
    case PART.railR: {
      g.add(cyl(4, railLen, m.steel, "z"));
      break;
    }
    case PART.carL:
    case PART.carR: {
      g.add(box(36, 30, 58, m.printed, 0, 0, 0));
      g.add(box(36.2, 4, 20, m.accent, 0, 13.5, 0));
      // Riser up to the beam.
      g.add(box(22, 26, 46, m.printed, id === PART.carL ? 6 : -6, 24, 0));
      break;
    }
    case PART.xRails: {
      const len = railX * 2 + 10;
      g.add(cyl(4, len, m.steel, "x", 0, 0, -13));
      g.add(cyl(4, len, m.steel, "x", 0, 0, 13));
      break;
    }
    case PART.carriage: {
      g.add(box(56, 38, 46, m.printed));
      g.add(box(56.2, 6, 46.2, m.accent, 0, 16, 0));
      // Stylus holder bracket in front.
      g.add(box(22, 34, 14, m.printed, 0, -4, DIM.stylusOffsetZ - 12));
      break;
    }
    case PART.servo: {
      // SG90-class servo body + horn.
      g.add(box(12, 22.5, 23, m.servo));
      g.add(cyl(2.5, 4, m.motorCap, "x", -8, 6, 0));
      g.add(box(2, 3, 18, m.motorCap, -10, 6, 0));
      break;
    }
    case PART.stylus: {
      const L = DIM.stylusLength;
      // Origin at the tip.
      const tip = new THREE.Mesh(new THREE.SphereGeometry(4.5, 20, 12), m.tip);
      tip.position.y = 4.5;
      tip.castShadow = true;
      tip.name = "stylus_tip";
      g.add(tip);
      const tipBody = cyl(4.5, 14, m.tip, "y", 0, 11, 0);
      tipBody.name = "stylus_tip_body";
      g.add(tipBody);
      g.add(cyl(4, L - 34, m.steel, "y", 0, 18 + (L - 34) / 2, 0));
      // Spring: a helix tube around the upper barrel.
      const pts: THREE.Vector3[] = [];
      const turns = 9, h = 22, r = 6.2;
      for (let i = 0; i <= turns * 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * r, L - 34 + (i / (turns * 24)) * h, Math.sin(a) * r));
      }
      const spring = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 260, 0.8, 6), m.accent);
      g.add(spring);
      g.add(box(16, 4, 16, m.printed, 0, L - 10, 0));
      break;
    }
    case PART.motorX: {
      g.add(nema17(m, "x"));
      break;
    }
    case PART.motorY: {
      const mot = nema17(m, "x");
      mot.position.set(-railX - 44, railY - 30, -railLen / 2 + 8);
      g.add(mot);
      break;
    }
    case PART.shaft: {
      g.add(cyl(4, railX * 2 + 40, m.steel, "x", 0, railY - 30, -railLen / 2 + 8));
      break;
    }
    case PART.belts: {
      // Y belts: a loop beside each rail (upper + lower strand), pulleys at the ends.
      const t = 1.5, w = 6;
      for (const sx of [-1, 1]) {
        const x = sx * (railX - 22);
        g.add(box(w, t, railLen - 20, m.belt, x, railY + 6, 0));
        g.add(box(w, t, railLen - 20, m.belt, x, railY - 30 + 6.5, 0));
        g.add(cyl(8, 9, m.motorCap, "x", x, railY - 12, -railLen / 2 + 8));
        g.add(cyl(8, 9, m.motorCap, "x", x, railY - 12, railLen / 2 - 8));
      }
      // X belt along the beam.
      g.add(box(railX * 2 - 30, t, w, m.belt, 0, beamY + 8, -26));
      g.add(box(railX * 2 - 30, t, w, m.belt, 0, beamY - 8, -26));
      break;
    }
    case PART.esp32: {
      g.add(box(56, 1.6, 30, m.pcb, 0, 6, 0));
      g.add(box(18, 3, 25, m.chip, 10, 8.3, 0));
      g.add(box(8, 3.5, 7, m.motorCap, -28, 8, 0));
      // Standoffs.
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(cyl(1.8, 5, m.chip, "y", sx * 24, 2.5, sz * 11));
      // Two driver boards beside it (TMC2209).
      g.add(box(15, 1.6, 20, m.driver, -48, 6, 0));
      g.add(box(15, 1.6, 20, m.driver, -68, 6, 0));
      g.add(box(9, 6, 9, m.chip, -48, 10, 0));
      g.add(box(9, 6, 9, m.chip, -68, 10, 0));
      break;
    }
  }
  g.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) {
      (o as THREE.Mesh).castShadow = true;
      (o as THREE.Mesh).receiveShadow = true;
    }
  });
  return g;
}

/** Build the placeholder machine. Parts are top-level children named by PART id. */
export function buildProceduralGantry(): THREE.Group {
  const m = mats();
  const root = new THREE.Group();
  root.name = "gantry";
  for (const spec of PART_SPECS) {
    const part = buildPart(spec.id, m);
    part.name = spec.id;
    root.add(part);
  }
  return root;
}
