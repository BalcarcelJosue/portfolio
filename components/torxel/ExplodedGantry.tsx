"use client";

/**
 * <ExplodedGantry> — the Torxel T1 drawn like a CAD exploded view: the machine
 * comes apart part by part, top first, and numbered callouts say what each
 * part does. Auto-plays a loop (assemble → explode → hold → reassemble); the
 * slider scrubs it by hand and dragging turns the machine.
 *
 * Drop-in: no imports outside components/torxel and lib/torxel. three.js is
 * lazy-loaded in the browser only (next/dynamic, ssr: false). With
 * prefers-reduced-motion it shows a still, fully exploded drawing (the slider
 * still works, nothing moves on its own). If WebGL is unavailable it shows a
 * saved PNG instead. See docs/torxel-exploded-view.md.
 */
import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { CALLOUTS } from "@/lib/torxel/callouts";
import { clamp, LOOP, timeForQ } from "@/lib/torxel/timing";
import type { ExplodedControl, ExplodedDom } from "./ExplodedGantryScene";

const Scene = dynamic(() => import("./ExplodedGantryScene"), { ssr: false });

export interface ExplodedGantryProps {
  /** "paper" for the cream page (default), "ink" for a dark band. */
  tone?: "paper" | "ink";
  /** Loop the explode on its own (default true). Off: holds at `initialExplode`. */
  autoPlay?: boolean;
  /** Show the play/pause button and explode slider (default true). */
  controls?: boolean;
  /** Starting explode amount, 0 (assembled) to 1 (exploded). Default 0. */
  initialExplode?: number;
  /** Caption under the drawing. Pass null to hide it. */
  caption?: ReactNode;
  /** Image shown if WebGL can't start (default: the saved exploded still). */
  fallbackSrc?: string;
  /** Extra classes on the outer <figure>. */
  className?: string;
  /** Installs window.__torxelExploded = { set(q), play(), pause() } (used to record the stills/video). */
  testHandle?: boolean;
}

const TONES = {
  paper: {
    text: "text-ink",
    muted: "text-steel-text",
    rule: "border-steel-line",
    strongRule: "border-steel",
    badge: "bg-ink text-paper",
    balloon: "border-steel bg-paper text-ink",
    leader: "var(--steel)",
    accent: "accent-blueprint-bright",
    button: "border-ink text-ink hover:border-blueprint hover:text-blueprint",
  },
  ink: {
    text: "text-paper",
    muted: "text-steel",
    rule: "border-[#2a2f37]",
    strongRule: "border-steel",
    badge: "bg-paper text-ink",
    balloon: "border-steel bg-ink text-paper",
    leader: "var(--steel)",
    accent: "accent-hazard",
    button: "border-paper text-paper hover:border-hazard hover:text-hazard",
  },
} as const;

/** Width below which labels turn into numbered balloons plus a legend. */
const COMPACT_BELOW = 760;

function useMedia(query: string) {
  const [v, setV] = useState<boolean | null>(null);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setV(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [query]);
  return v;
}

/** WebGL failed (old device, GPU blocklisted): show the saved still instead. */
class WebGLBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(e: unknown) {
    console.warn("[torxel] 3D view failed, showing the still image", e);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

const SORTED = [...CALLOUTS].sort((a, b) => a.n.localeCompare(b.n));

export default function ExplodedGantry({
  tone = "paper",
  autoPlay = true,
  controls = true,
  initialExplode = 0,
  caption = "Torxel T1 · exploded view · illustration, the 3D model is simplified",
  fallbackSrc = "/images/torxel/torxel-t1-exploded.png",
  className = "",
  testHandle = false,
}: ExplodedGantryProps) {
  const t = TONES[tone];
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const stageRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playingState, setPlaying] = useState(autoPlay);
  const startQ = autoPlay ? 0 : clamp(initialExplode);
  // Reduced motion: a still, fully exploded unless told otherwise; the slider moves it.
  const [stillQ, setStillQ] = useState(autoPlay ? 1 : clamp(initialExplode));

  const dom = useRef<ExplodedDom>({ callouts: [], leaders: [], balloons: [], slider: null });
  const ctrl = useRef<ExplodedControl>({
    q: autoPlay ? 0 : clamp(initialExplode),
    playing: autoPlay,
    time: 0,
    drag: { active: false, vel: 0, rot: 0 },
  });
  const lastX = useRef(0);

  // Reduced motion never auto-plays.
  useEffect(() => {
    if (reduced) ctrl.current.playing = false;
  }, [reduced]);

  // Track the stage width (labels vs balloons) and whether it's on screen.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e?.contentRect.width ?? 0)));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { rootMargin: "200px 0px" });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const play = useCallback(() => {
    const c = ctrl.current;
    // From fully exploded, carry on with the hold before it reassembles.
    c.time = c.q >= 0.999 ? LOOP.holdIn + LOOP.explode : c.q <= 0.001 ? 0 : timeForQ(c.q);
    c.playing = true;
    setPlaying(true);
  }, []);
  const pause = useCallback(() => {
    ctrl.current.playing = false;
    setPlaying(false);
  }, []);
  const setQ = useCallback(
    (q: number) => {
      ctrl.current.q = clamp(q);
      if (reduced) setStillQ(clamp(q));
      else pause();
    },
    [reduced, pause],
  );

  useEffect(() => {
    if (!testHandle) return;
    const w = window as unknown as { __torxelExploded?: unknown };
    w.__torxelExploded = { set: setQ, play, pause };
    return () => {
      delete w.__torxelExploded;
    };
  }, [testHandle, setQ, play, pause]);

  const compact = width > 0 && width < COMPACT_BELOW;
  const still = reduced === true;
  const playing = playingState && !still;
  const showScene = reduced !== null && width > 0 && !failed;

  const down = (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest("button,input")) return;
    ctrl.current.drag.active = true;
    lastX.current = e.clientX;
  };
  const move = (e: PointerEvent) => {
    const g = ctrl.current.drag;
    if (!g.active) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    g.rot += dx * 0.008;
    g.vel = still ? 0 : dx * 0.008;
  };
  const up = () => {
    ctrl.current.drag.active = false;
  };

  const fallback = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={fallbackSrc} alt="Exploded view of the Torxel T1 touchscreen-testing robot" className="absolute inset-0 h-full w-full object-contain" />
  );

  return (
    <figure className={`${t.text} ${className}`}>
      <div
        ref={stageRef}
        className={`relative w-full touch-pan-y select-none ${compact ? "aspect-[4/5] max-h-[78vh]" : "h-[min(76vh,680px)] min-h-[460px]"} ${still ? "" : "cursor-grab active:cursor-grabbing"}`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerLeave={up}
      >
        <div
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${ready ? "opacity-100" : "opacity-0"}`}
          // The drawing grid fades out toward the edges instead of ending in a hard line.
          style={{ maskImage: "radial-gradient(ellipse 72% 62% at 50% 52%, #000 58%, transparent 100%)", WebkitMaskImage: "radial-gradient(ellipse 72% 62% at 50% 52%, #000 58%, transparent 100%)" }}
        >
          {showScene && (
            <WebGLBoundary
              fallback={
                <FailFlag onFail={() => setFailed(true)}>{fallback}</FailFlag>
              }
            >
              <Scene
                dom={dom}
                ctrl={ctrl}
                compact={compact}
                theme={tone}
                active={visible}
                staticQ={still ? stillQ : undefined}
                onFirstFrame={() => setReady(true)}
              />
            </WebGLBoundary>
          )}
        </div>
        {failed && fallback}

        {!ready && !failed && (
          <div role="status" className={`absolute inset-0 grid place-items-center font-mono text-xs tracking-[0.16em] uppercase ${t.muted}`}>
            Loading 3D model
          </div>
        )}

        {/* Desktop: leader lines + label columns. Positioned every frame by the scene. */}
        {!compact && !failed && (
          <>
            <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
              {CALLOUTS.map((c, i) => (
                <path
                  key={c.n}
                  ref={(el) => {
                    dom.current.leaders[i] = el;
                  }}
                  fill="none"
                  stroke={t.leader}
                  strokeWidth={1}
                  style={{ opacity: 0 }}
                />
              ))}
            </svg>
            {CALLOUTS.map((c, i) => (
              <div
                key={c.n}
                ref={(el) => {
                  dom.current.callouts[i] = el;
                }}
                aria-hidden="true"
                className={`pointer-events-none absolute top-0 left-0 grid w-[216px] grid-cols-[auto_1fr] gap-x-2.5 border-t border-b py-2 will-change-transform ${t.strongRule} [border-bottom-color:var(--steel-line)]`}
                style={{ opacity: 0 }}
              >
                <span className={`row-span-2 self-start rounded-[2px] px-1.5 py-px font-mono text-xs font-medium ${t.badge}`}>{c.n}</span>
                <span className="font-display text-[15px] leading-tight font-semibold">{c.title}</span>
                <span className={`mt-0.5 font-mono text-[11px] leading-snug ${t.muted}`}>{c.spec}</span>
              </div>
            ))}
          </>
        )}

        {/* Phones: numbered balloons on the parts. */}
        {compact &&
          !failed &&
          CALLOUTS.map((c, i) => (
            <span
              key={c.n}
              ref={(el) => {
                dom.current.balloons[i] = el;
              }}
              aria-hidden="true"
              className={`pointer-events-none absolute top-0 left-0 grid h-6 w-6 place-items-center rounded-full border-[1.5px] font-mono text-xs ${t.balloon}`}
              style={{ opacity: 0 }}
            >
              {c.n}
            </span>
          ))}
      </div>

      {controls && !failed && (
        <div className={`mt-4 flex items-center gap-4 border-t pt-4 ${t.rule}`}>
          {!still && (
            <button
              type="button"
              onClick={playing ? pause : play}
              className={`inline-flex min-w-[84px] items-center justify-center gap-2 border-b-[1.5px] pb-0.5 font-mono text-sm transition active:scale-[0.98] ${t.button}`}
              aria-label={playing ? "Pause the animation" : "Play the animation"}
            >
              <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
              {playing ? "Pause" : "Play"}
            </button>
          )}
          <label className={`flex flex-1 items-center gap-3 font-mono text-[11px] tracking-wide uppercase ${t.muted}`}>
            <span className={compact ? "sr-only" : "shrink-0"}>Assembled</span>
            <input
              ref={(el) => {
                dom.current.slider = el;
              }}
              type="range"
              min={0}
              max={1000}
              step={1}
              defaultValue={Math.round((still ? stillQ : startQ) * 1000)}
              onInput={(e) => setQ(Number((e.target as HTMLInputElement).value) / 1000)}
              onPointerDown={() => !still && pause()}
              aria-label="Explode the machine"
              className={`h-1 min-w-0 flex-1 cursor-pointer ${t.accent}`}
            />
            <span className={compact ? "sr-only" : "shrink-0"}>Exploded</span>
          </label>
        </div>
      )}

      {/* Phones get a legend for the balloons; everyone else gets it for screen readers. */}
      <ol className={compact ? `mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-sm min-[480px]:grid-cols-2` : "sr-only"}>
        {SORTED.map((c) => (
          <li key={c.n} className={compact ? `border-t pt-2 ${t.rule}` : undefined}>
            <b className={`mr-2 font-mono text-xs font-medium ${tone === "paper" ? "text-blueprint" : "text-hazard"}`}>{c.n}</b>
            <span className="font-semibold">{c.title}</span>
            <span className={`block font-mono text-[11px] ${t.muted}`}>{c.spec}</span>
          </li>
        ))}
      </ol>

      {caption !== null && (
        <figcaption className={`mt-3 font-mono text-[11px] tracking-wide ${t.muted}`}>{caption}</figcaption>
      )}
    </figure>
  );
}

/** Flags the failure up once, so the wrapper can hide the labels and controls. */
function FailFlag({ onFail, children }: { onFail: () => void; children: ReactNode }) {
  useEffect(() => {
    onFail();
  }, [onFail]);
  return <>{children}</>;
}
