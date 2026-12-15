/**
 * Which 3D model the exploded view shows. "procedural" = the T1 drawn from
 * boxes and cylinders (lib/torxel/model.ts). Switch to { kind: "glb", src } once
 * an Onshape export exists (steps in lib/torxel/glb.ts). The GLB loader is only
 * downloaded when this is set to "glb".
 */
export type TorxelSource = { kind: "procedural" } | { kind: "glb"; src: string; scaleToMm?: number };

export const torxelSource: TorxelSource = { kind: "procedural" };
