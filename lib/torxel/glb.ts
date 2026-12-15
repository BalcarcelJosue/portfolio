/**
 * Swapping in the real CAD (Onshape → GLB).
 *
 * 1. In Onshape, export the assembly as GLTF/GLB (units: millimetres, Y up).
 * 2. Put the file at public/models/torxel-t1.glb.
 * 3. In lib/torxel/source.ts set `gantrySource = { kind: "glb", src: "/models/torxel-t1.glb" }`.
 * 4. Fill GLB_NAME_MAP below: for each of our part ids, the name of the matching
 *    node in his assembly (Onshape names nodes after the part/sub-assembly,
 *    e.g. "Y Rail Left <1>"). Parts left out simply don't move or explode.
 *
 * The exported model must be positioned like the placeholder: carriage at the
 * centre of travel, base plate top at y = 8 mm. Exploded-view directions and
 * callout anchors come from PART_SPECS / CALLOUTS and keep working.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { PART, type PartId } from "./parts";

export const GLB_NAME_MAP: Partial<Record<PartId, string>> = {
  [PART.base]: "base_plate",
  [PART.supports]: "rail_supports",
  [PART.railL]: "y_rail_left",
  [PART.railR]: "y_rail_right",
  [PART.carL]: "y_carriage_left",
  [PART.carR]: "y_carriage_right",
  [PART.xRails]: "x_beam",
  [PART.carriage]: "stylus_carriage",
  [PART.servo]: "servo",
  [PART.stylus]: "stylus",
  [PART.motorX]: "motor_x",
  [PART.motorY]: "motor_y",
  [PART.shaft]: "y_drive_shaft",
  [PART.belts]: "belts_pulleys",
  [PART.esp32]: "controller_esp32",
};

/**
 * Load a GLB and return a root whose top-level children are named by our part
 * ids, i.e. the same shape buildProceduralGantry() returns.
 */
export async function loadGantryGlb(src: string, scaleToMm = 1): Promise<THREE.Group> {
  const gltf = await new GLTFLoader().loadAsync(src);
  const scene = gltf.scene;
  scene.scale.setScalar(scaleToMm);
  scene.updateMatrixWorld(true);
  const root = new THREE.Group();
  root.name = "gantry";
  for (const [id, nodeName] of Object.entries(GLB_NAME_MAP) as [PartId, string][]) {
    const node = scene.getObjectByName(nodeName);
    if (!node) {
      console.warn(`[torxel] GLB has no node named "${nodeName}" for part ${id}`);
      continue;
    }
    // Re-parent under the root while keeping its world placement, then wrap it
    // in a group named by our id so the animation can offset it.
    const wrapper = new THREE.Group();
    wrapper.name = id;
    wrapper.userData.homeBaked = true;
    root.add(wrapper);
    wrapper.attach(node);
    node.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = (o as THREE.Mesh).receiveShadow = true;
    });
  }
  return root;
}
