import { PART, type PartId } from "./model";

/**
 * Engineering-drawing callouts for the exploded view. `anchor` is a point on the
 * part in the part's own millimetre coordinates (procedural model). Specs say what
 * each part does, never part numbers or sizes (Josue, 2026-12-13: no parts list on
 * the sales site). Ported verbatim from the old Torxel Robotics site's final
 * wording (gantry-site f026b1b, lib/gantry/callouts.ts).
 */
export interface Callout {
  n: string;
  part: PartId;
  anchor: [number, number, number];
  title: string;
  spec: string;
  side: "L" | "R";
  /** Initial slot; at run time each side is re-sorted by where its parts land on screen. */
  slot: number;
}

export const CALLOUTS: Callout[] = [
  { n: "07", part: PART.stylus, anchor: [6, 72, 0], title: "Spring-mounted stylus", spec: "Capacitive tip · spring takes up overtravel", side: "L", slot: 0 },
  { n: "04", part: PART.motorY, anchor: [-219, 81, -227], title: "Y motor", spec: "Drives the bridge front to back", side: "R", slot: 1 },
  { n: "03", part: PART.motorX, anchor: [0, 21, 0], title: "X motor", spec: "Drives the carriage side to side", side: "L", slot: 1 },
  { n: "01", part: PART.railL, anchor: [0, 0, 140], title: "Y guide rods", spec: "300 mm design travel, front to back", side: "L", slot: 2 },
  { n: "09", part: PART.base, anchor: [-150, 8, 215], title: "Base plate", spec: "Device stops", side: "L", slot: 3 },
  { n: "06", part: PART.carriage, anchor: [0, 19, 0], title: "Stylus carriage", spec: "Sets press depth", side: "R", slot: 0 },
  { n: "02", part: PART.xRails, anchor: [90, 0, 13], title: "X bridge beam", spec: "220 mm design travel, side to side", side: "R", slot: 2 },
  { n: "05", part: PART.belts, anchor: [153, 96, 120], title: "Belt drive", spec: "60 mm/s default · up to 200 mm/s", side: "R", slot: 3 },
  { n: "08", part: PART.esp32, anchor: [10, 9, 0], title: "Controller board", spec: "USB to the Mac · 12 V", side: "R", slot: 4 },
];
