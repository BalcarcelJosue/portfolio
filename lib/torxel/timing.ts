/**
 * Exploded-view timing. Everything is driven by one number, `q`: 0 = assembled,
 * 1 = fully exploded with every label showing. The old site drove the same
 * motion from scroll position; here it comes from the slider or the auto-play
 * loop (`qAt`).
 */
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const seg = (t: number, r: readonly [number, number]) => clamp((t - r[0]) / (r[1] - r[0]));
export const smooth = (t: number, r: readonly [number, number]) => {
  const x = seg(t, r);
  return x * x * (3 - 2 * x);
};
export const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export const PH = {
  /** The machine turns from its drawing angle to square-on as it comes apart. */
  rotateHome: [0, 0.32],
  /** Camera rises and pulls back to fit the stack. */
  camera: [0, 0.6],
  /** Part group n (top of the machine first) flies over [explode[0] + n × stagger, explode[1] + n × stagger]. */
  explode: [0.06, 0.42],
  explodeStagger: 0.045,
  /** Callout i fades in over [callouts[0] + i × stagger, callouts[1] + i × stagger]. */
  callouts: [0.74, 0.86],
  calloutStagger: 0.016,
} as const;

/** Auto-play loop, in seconds: hold assembled → explode → hold → reassemble. */
export const LOOP = { holdIn: 1.2, explode: 3.0, holdOut: 3.6, reassemble: 2.4 } as const;
export const LOOP_TOTAL = LOOP.holdIn + LOOP.explode + LOOP.holdOut + LOOP.reassemble;

/** Explode amount at `t` seconds into the auto-play loop. */
export function qAt(t: number): number {
  const x = ((t % LOOP_TOTAL) + LOOP_TOTAL) % LOOP_TOTAL;
  if (x < LOOP.holdIn) return 0;
  if (x < LOOP.holdIn + LOOP.explode) return (x - LOOP.holdIn) / LOOP.explode;
  if (x < LOOP.holdIn + LOOP.explode + LOOP.holdOut) return 1;
  // Reassembly runs the explode backwards, so the base group lands first.
  return 1 - (x - LOOP.holdIn - LOOP.explode - LOOP.holdOut) / LOOP.reassemble;
}

/** Where in the loop to resume so playback continues from the explode amount `q`. */
export function timeForQ(q: number): number {
  return LOOP.holdIn + clamp(q) * LOOP.explode;
}
