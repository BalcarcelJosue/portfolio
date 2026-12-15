/**
 * Draws the machine the way a drawing set would: flat faces, edge lines, a
 * pixel-wide silhouette, and one coloured part (the stylus carriage and its
 * tip). Applied to whatever the loader returns (the procedural T1 or an Onshape
 * GLB), so a new model gets the same look with no further work.
 * Ported from the old Torxel Robotics site (gantry-site, lib/gantry/ink.ts),
 * recoloured for the portfolio.
 */
import * as THREE from "three";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { PART } from "./model";

export type InkTheme = "paper" | "ink";

/**
 * Per-tone colours, taken from the portfolio's tokens in app/globals.css.
 * "paper" sits on the cream page; "ink" sits on a dark (--ink) band.
 */
export const INK_THEMES = {
  paper: {
    face: "#2b2f35", // charcoal body (the T1 is printed in matte charcoal)
    line: "#8b8d93", // --steel, so edges read on the faces and the silhouette holds on paper
    accent: "#2e6da4", // --blueprint-bright, the one coloured part (stylus carriage + tip)
    grid: ["#d8d5cc", "#eae7df"] as const, // --steel-line / --paper-dim
  },
  ink: {
    face: "#1d2128",
    line: "#8b8d93",
    accent: "#e8a93d", // --hazard reads better than blueprint on ink
    grid: ["#2a2f37", "#1a1e24"] as const,
  },
} as const;

export const INK = {
  /** Line width in CSS pixels. */
  line: 1.25,
  /** Faces meeting at more than this angle get an edge line. */
  edgeAngle: 30,
} as const;

/** A node named like "stylus_tip", "Tip <1>" or "tip". */
const TIP = /(^|[\s_-])tip($|[\s_<-])/i;

/**
 * Which meshes are filled cobalt: everything in the stylus carriage, and the
 * stylus tip (a node with "tip" in its name; name it so in the Onshape export).
 */
function isAccent(mesh: THREE.Object3D) {
  for (let o: THREE.Object3D | null = mesh; o; o = o.parent) {
    if (o.name === PART.carriage || TIP.test(o.name)) return true;
  }
  return false;
}

/**
 * Outline (silhouette) material: the back faces of each part, pushed out by a
 * fixed number of screen pixels, drawn in ink. Edge lines only catch creases,
 * so without this a round rod or shaft would be drawn as two end circles.
 */
export function makeOutlineMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      color: { value: new THREE.Color(INK_THEMES.paper.line) },
      thickness: { value: INK.line },
      resolution: { value: new THREE.Vector2(1, 1) },
    },
    vertexShader: /* glsl */ `
      uniform float thickness;
      uniform vec2 resolution;
      void main() {
        vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vec2 dir = (projectionMatrix * vec4(normalize(normalMatrix * normal), 0.0)).xy;
        float len = length(dir);
        if (len > 1e-5) clip.xy += dir / len * thickness * 2.0 / resolution * clip.w;
        gl_Position = clip;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 color;
      void main() { gl_FragColor = vec4(color, 1.0); }`,
    side: THREE.BackSide,
  });
}

/** A copy of the geometry with shared, smoothed normals, so the outline has no gaps at corners. */
function outlineGeometry(g: THREE.BufferGeometry) {
  const pos = new THREE.BufferGeometry();
  pos.setAttribute("position", g.getAttribute("position").clone());
  if (g.index) pos.setIndex(g.index.clone());
  const merged = mergeVertices(pos, 1e-3);
  merged.computeVertexNormals();
  pos.dispose();
  return merged;
}

/**
 * Restyle every mesh under `root` in place. Meshes named in `skip` keep their
 * own material (the tablet's screen, which shows the kiosk). The ink is sized
 * in screen pixels: call setInkResolution whenever the canvas size changes.
 */
export function applyInkStyle(root: THREE.Object3D, opts: { skip?: string[]; theme?: InkTheme } = {}) {
  const t = INK_THEMES[opts.theme ?? "paper"];
  const line = new LineMaterial({ color: t.line, linewidth: INK.line, worldUnits: false, toneMapped: false });
  line.userData.inkRole = "line";
  const outline = makeOutlineMaterial();
  outline.userData.inkRole = "outline";
  const paper = new THREE.MeshBasicMaterial({ color: t.face, toneMapped: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  paper.userData.inkRole = "face";
  const signal = new THREE.MeshBasicMaterial({ color: t.accent, toneMapped: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  signal.userData.inkRole = "accent";

  const meshes: THREE.Mesh[] = [];
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh && !opts.skip?.includes(m.name) && !m.userData.ink) meshes.push(m);
  });
  for (const m of meshes) {
    m.material = isAccent(m) ? signal : paper;
    m.castShadow = false;
    m.receiveShadow = false;
    const edges = new THREE.EdgesGeometry(m.geometry, INK.edgeAngle);
    const geo = new LineSegmentsGeometry().fromEdgesGeometry(edges);
    edges.dispose();
    const lines = new LineSegments2(geo, line);
    lines.userData.ink = true;
    lines.raycast = () => {};
    const hull = new THREE.Mesh(outlineGeometry(m.geometry), outline);
    hull.userData.ink = true;
    hull.raycast = () => {};
    m.add(lines, hull);
  }
  return { line, outline };
}

/** Keep the pixel-sized ink in step with the canvas size. */
export function setInkResolution(root: THREE.Object3D, width: number, height: number) {
  root.traverse((o) => {
    const m = (o as THREE.Mesh).material;
    if (m instanceof LineMaterial) m.resolution.set(width, height);
    else if (m instanceof THREE.ShaderMaterial && m.uniforms.resolution) (m.uniforms.resolution.value as THREE.Vector2).set(width, height);
  });
}

/** Recolour an inked model for a tone. */
export function setInkTheme(root: THREE.Object3D, theme: InkTheme) {
  const t = INK_THEMES[theme];
  const seen = new Set<THREE.Material>();
  root.traverse((o) => {
    const mat = (o as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
    for (const m of Array.isArray(mat) ? mat : mat ? [mat] : []) {
      if (seen.has(m)) continue;
      seen.add(m);
      const role = m.userData.inkRole as string | undefined;
      if (role === "face") (m as THREE.MeshBasicMaterial).color.set(t.face);
      else if (role === "accent") (m as THREE.MeshBasicMaterial).color.set(t.accent);
      else if (role === "line") (m as LineMaterial).color.set(t.line);
      else if (role === "outline") ((m as THREE.ShaderMaterial).uniforms.color!.value as THREE.Color).set(t.line);
    }
  });
}
