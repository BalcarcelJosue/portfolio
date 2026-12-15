"use client";
/* eslint-disable react-hooks/immutability -- a three.js frame loop mutates the camera, parts and scratch objects every frame by design (react-three-fiber's standard pattern); nothing here feeds React state. */

/**
 * The 3D half of <ExplodedGantry>. Loaded lazily (next/dynamic, ssr: false) so
 * three.js only downloads in the browser, once the section is on the page.
 *
 * One "director" runs every frame: it reads the explode amount `q` (0 =
 * assembled, 1 = fully exploded; from the auto-play loop or the slider) and
 * sets the camera, every part's position, and the DOM labels (callouts,
 * leader lines, phone balloons) from that single number.
 *
 * Ported from the old Torxel Robotics site (gantry-site, components/home/scene.tsx),
 * with the scroll story, tablet and kiosk test run taken out.
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { CALLOUTS } from "@/lib/torxel/callouts";
import { applyInkStyle, INK_THEMES, setInkResolution, setInkTheme, type InkTheme } from "@/lib/torxel/ink";
import { buildProceduralGantry, PART_SPECS } from "@/lib/torxel/model";
import { torxelSource } from "@/lib/torxel/source";
import { easeInOutCubic, PH, qAt, seg, smooth } from "@/lib/torxel/timing";

export interface ExplodedDom {
  callouts: (HTMLElement | null)[];
  leaders: (SVGPathElement | null)[];
  balloons: (HTMLElement | null)[];
  slider: HTMLInputElement | null;
}

export interface ExplodedControl {
  /** Explode amount, 0..1. */
  q: number;
  /** Auto-play running. */
  playing: boolean;
  /** Seconds into the auto-play loop. */
  time: number;
  /** Drag-to-turn state. */
  drag: { active: boolean; vel: number; rot: number };
}

type Vec = [number, number, number];
interface Cam { pos: Vec; target: Vec; fov: number }

// Units in the scene: 1 = 100 mm (the model is built in mm and scaled 0.01).
const CAM_ASSEMBLED: Cam = { pos: [6.7, 5.15, 12.4], target: [0, 0.45, 0], fov: 30 };
const CAM_EXPLODED: Cam = { pos: [8.6, 9.4, 11.8], target: [0, 2.55, 0], fov: 30 };
/** The machine's resting drawing angle (radians); it turns square-on as it comes apart. */
const DRAWING_ANGLE = 0.65;
/** Width of the label columns either side, CSS px (matches the label markup). */
export const LABEL_W = 216;

const lerp3 = (a: Vec, b: Vec, k: number): Vec => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

function useGantryRoot(theme: InkTheme) {
  const [root, setRoot] = useState<THREE.Group | null>(null);
  const themeAtLoad = useRef(theme);
  useEffect(() => {
    let alive = true;
    const use = (r: THREE.Group) => {
      if (!alive) return;
      applyInkStyle(r, { theme: themeAtLoad.current });
      setRoot(r);
    };
    const src = torxelSource;
    if (src.kind === "glb") {
      // The loader is only downloaded when a real CAD export is switched on.
      import("@/lib/torxel/glb")
        .then(({ loadGantryGlb }) => loadGantryGlb(src.src, src.scaleToMm))
        .then(use, (e) => {
          console.warn("[torxel] GLB failed to load, showing the procedural model", e);
          use(buildProceduralGantry());
        });
    } else use(buildProceduralGantry());
    return () => {
      alive = false;
    };
  }, []);
  return root;
}

function Director({
  dom,
  ctrl,
  compact,
  theme,
  staticQ,
  onFirstFrame,
}: {
  dom: RefObject<ExplodedDom>;
  ctrl: RefObject<ExplodedControl>;
  compact: boolean;
  theme: InkTheme;
  staticQ?: number;
  onFirstFrame?: () => void;
}) {
  const { camera, size } = useThree();
  const invalidate = useThree((t) => t.invalidate);
  const root = useGantryRoot(theme);
  const model = useRef<THREE.Group>(null);
  const firstFrame = useRef(false);

  // On-demand renders (reduced motion): draw again whenever the inputs change.
  useEffect(() => {
    if (staticQ !== undefined) ctrl.current.q = staticQ;
    invalidate();
  }, [staticQ, root, compact, invalidate, ctrl]);

  useEffect(() => {
    if (root) setInkTheme(root, theme);
    invalidate();
  }, [root, theme, invalidate]);

  // Ink is sized in CSS pixels, so it follows the canvas size.
  useEffect(() => {
    if (root) setInkResolution(root, size.width, size.height);
    invalidate();
  }, [root, size.width, size.height, invalidate]);

  const parts = useMemo(() => {
    if (!root) return [];
    return PART_SPECS.map((spec) => ({ spec, obj: root.getObjectByName(spec.id) ?? null }));
  }, [root]);
  const anchors = useMemo(
    () =>
      CALLOUTS.map((c) => {
        const spec = PART_SPECS.find((s) => s.id === c.part)!;
        const obj = root?.getObjectByName(c.part) ?? null;
        const local = new THREE.Vector3(...c.anchor);
        if (obj?.userData.homeBaked === true) local.add(new THREE.Vector3(...spec.home));
        return { obj, local };
      }),
    [root],
  );

  const balls = useMemo(() => CALLOUTS.map(() => ({ x: 0, y: 0, o: 0 })), []);
  const labelY = useMemo<(number | undefined)[]>(() => [], []);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const lastSlider = useRef(-1);

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const c = ctrl.current;
    const d = dom.current;
    const still = staticQ !== undefined;

    // 1. Explode amount: auto-play advances the loop; otherwise the slider sets it.
    if (!still && c.playing) {
      c.time += dt;
      c.q = qAt(c.time);
    }
    const q = c.q;
    if (d.slider && Math.abs(lastSlider.current - q) > 0.002) {
      lastSlider.current = q;
      d.slider.value = String(Math.round(q * 1000));
    }

    // 2. Drag to turn (with a little inertia); the turn eases out as it explodes,
    // so the exploded drawing always reads square-on.
    const g = c.drag;
    if (!g.active) {
      g.rot += g.vel;
      g.vel *= 0.93;
    }
    if (model.current) model.current.rotation.y = (DRAWING_ANGLE + g.rot) * (1 - smooth(q, PH.rotateHome));

    // 3. Parts: home + exploded offset, staggered top of the machine first.
    for (const { spec, obj } of parts) {
      if (!obj) continue;
      const a = spec.order * PH.explodeStagger;
      const e = smooth(q, [PH.explode[0] + a, PH.explode[1] + a]);
      const [hx, hy, hz] = obj.userData.homeBaked === true ? [0, 0, 0] : spec.home;
      obj.position.set(hx + spec.explode[0] * e, hy + spec.explode[1] * e, hz + spec.explode[2] * e);
    }

    // 4. Camera: rises and pulls back with the stack, then fits the free width
    // (the space between the label columns, or the whole width on phones).
    const k = easeInOutCubic(seg(q, PH.camera));
    const cam: Cam = {
      pos: lerp3(CAM_ASSEMBLED.pos, CAM_EXPLODED.pos, k),
      target: lerp3(CAM_ASSEMBLED.target, CAM_EXPLODED.target, k),
      fov: CAM_ASSEMBLED.fov,
    };
    const W = size.width, H = size.height;
    // Assembled, no labels show, so the machine can use most of the width; exploded,
    // it fits between the label columns. At distance 1 the exploded stack needs about
    // 0.97 × the frame height of free width, the assembled machine about 0.7 ×.
    const freeA = W - 48;
    const freeE = compact ? W - 24 : W - 2 * (LABEL_W + 40);
    const zA = Math.max(compact ? 0.95 : 0.8, (0.7 * H) / Math.max(160, freeA));
    const zE = Math.max(compact ? 1.12 : 0.9, (0.97 * H) / Math.max(160, freeE));
    const zoom = zA + (zE - zA) * k;
    for (let i = 0; i < 3; i++) cam.pos[i] = cam.target[i]! + (cam.pos[i]! - cam.target[i]!) * zoom;
    const pc = camera as THREE.PerspectiveCamera;
    camera.position.set(...cam.pos);
    camera.lookAt(...cam.target);
    if (pc.fov !== cam.fov) {
      pc.fov = cam.fov;
      pc.updateProjectionMatrix();
    }
    camera.updateMatrixWorld();

    if (root && !firstFrame.current) {
      firstFrame.current = true;
      onFirstFrame?.();
    }

    // 5. Labels. Project every anchor first.
    CALLOUTS.forEach((_c, i) => {
      const a = anchors[i];
      const o = seg(q, [PH.callouts[0] + i * PH.calloutStagger, PH.callouts[1] + i * PH.calloutStagger]);
      if (!a?.obj) return Object.assign(balls[i]!, { o: 0 });
      tmp.copy(a.local);
      a.obj.localToWorld(tmp);
      tmp.project(camera);
      Object.assign(balls[i]!, { x: (tmp.x * 0.5 + 0.5) * W, y: (-tmp.y * 0.5 + 0.5) * H, o });
    });

    if (compact) {
      // Phones: numbered balloons on the parts; push apart any two that overlap.
      const MIN = 27;
      for (let it = 0; it < 6; it++)
        for (let i = 0; i < balls.length; i++)
          for (let j = i + 1; j < balls.length; j++) {
            const a = balls[i]!, b = balls[j]!;
            if (a.o <= 0 || b.o <= 0) continue;
            let dx = b.x - a.x, dy = b.y - a.y;
            let dist = Math.hypot(dx, dy);
            if (dist >= MIN) continue;
            if (dist < 0.01) { dx = 1; dy = 0; dist = 1; }
            const push = (MIN - dist) / 2;
            a.x -= (dx / dist) * push; a.y -= (dy / dist) * push;
            b.x += (dx / dist) * push; b.y += (dy / dist) * push;
          }
      balls.forEach((b, i) => {
        const el = d.balloons[i];
        if (!el) return;
        const x = Math.min(W - 14, Math.max(14, b.x)), y = Math.min(H - 14, Math.max(14, b.y));
        el.style.opacity = String(b.o);
        el.style.transform = `translate3d(${x - 12}px, ${y - 12}px, 0)`;
      });
      return;
    }

    // Desktop: two label columns. Each column is ordered by where its parts sit
    // on screen, so leader lines never cross; labels glide to new rows.
    const top = 0.08 * H, bottom = 0.92 * H;
    for (const side of ["L", "R"] as const) {
      const idx = CALLOUTS.map((cc, i) => (cc.side === side ? i : -1)).filter((i) => i >= 0);
      idx.sort((a, b) => balls[a]!.y - balls[b]!.y);
      idx.forEach((i, rank) => {
        const want = top + (rank + 0.5) * ((bottom - top) / idx.length);
        labelY[i] = labelY[i] === undefined || still ? want : labelY[i]! + (want - labelY[i]!) * Math.min(1, dt * 10);
      });
    }
    CALLOUTS.forEach((cc, i) => {
      const el = d.callouts[i], path = d.leaders[i];
      const { x: sx, y: sy, o } = balls[i]!;
      const ly = labelY[i] ?? top;
      const lx = cc.side === "L" ? 0 : W - LABEL_W;
      if (el) {
        el.style.opacity = String(o);
        el.style.transform = `translate3d(${lx}px, ${ly - 22}px, 0)`;
      }
      if (path) {
        const edge = cc.side === "L" ? lx + LABEL_W : lx;
        const elbow = cc.side === "L" ? edge + 20 : edge - 20;
        path.setAttribute(
          "d",
          `M${edge} ${ly}H${elbow}L${elbow + (sx - elbow) * o} ${ly + (sy - ly) * o}` +
            (o > 0.98 ? `M${sx - 3.5} ${sy}a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0` : ""),
        );
        path.style.opacity = String(Math.min(1, o * 1.4));
      }
    });
  });

  // Flat faces and lines: no lights, no environment, no shadows.
  return (
    <>
      <group ref={model}>
        <group scale={0.01}>{root && <primitive object={root} />}</group>
      </group>
      <gridHelper key={theme} args={[40, 80, INK_THEMES[theme].grid[0], INK_THEMES[theme].grid[1]]} position-y={-0.05} />
    </>
  );
}

export default function ExplodedGantryScene({
  dom,
  ctrl,
  compact,
  theme,
  active,
  staticQ,
  onFirstFrame,
}: {
  dom: RefObject<ExplodedDom>;
  ctrl: RefObject<ExplodedControl>;
  compact: boolean;
  theme: InkTheme;
  /** False pauses rendering entirely (section off screen). */
  active: boolean;
  /** Set for a still (reduced motion): renders on demand at this explode amount. */
  staticQ?: number;
  onFirstFrame?: () => void;
}) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={staticQ !== undefined ? "demand" : active ? "always" : "never"}
      camera={{ fov: 30, near: 0.1, far: 120, position: [5, 4, 7] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: false }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden="true"
    >
      <Director dom={dom} ctrl={ctrl} compact={compact} theme={theme} staticQ={staticQ} onFirstFrame={onFirstFrame} />
    </Canvas>
  );
}
