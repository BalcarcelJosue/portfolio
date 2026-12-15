/**
 * Part ids of the T1. Kept free of three.js so labels and legends can import
 * them without pulling the 3D engine into the first page load.
 */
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
