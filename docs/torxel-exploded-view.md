# Torxel T1 exploded view

A 3D drawing of the Torxel T1 that comes apart part by part (top of the machine
first) and labels each part with what it does. It loops on its own, a slider
scrubs it by hand, and dragging turns the machine. Saved for a future
"Torxel Robotics" section of the portfolio.

Preview (hidden, noindex, not linked or in the sitemap): `/lab/torxel-exploded`.

## Drop it into a section

```tsx
import ExplodedGantry from "@/components/torxel/ExplodedGantry";

<section id="torxel" className="mx-auto max-w-[1180px] px-6 md:px-18">
  <ExplodedGantry />
</section>
```

`ExplodedGantry` is a client component; it can sit inside a server page as is.
Give it a parent at least ~760 px wide for the label columns; narrower than that
it switches to numbered balloons on the parts plus a legend under the drawing.

On a dark band use `tone="ink"`:

```tsx
<section className="bg-ink py-16 text-paper">
  <div className="mx-auto max-w-[1180px] px-6 md:px-18">
    <ExplodedGantry tone="ink" />
  </div>
</section>
```

When the section ships, delete `app/lab/torxel-exploded/` (or keep it; it is noindex).

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `tone` | `"paper"` | `"paper"` for the cream page (blueprint-blue carriage), `"ink"` for a dark band (hazard-amber carriage). |
| `autoPlay` | `true` | Loop: hold assembled 1.2 s, explode 3 s, hold 3.6 s, reassemble 2.4 s. Off: holds at `initialExplode`. |
| `controls` | `true` | Play/pause button and the Assembled to Exploded slider. |
| `initialExplode` | `0` | 0 = assembled, 1 = fully exploded with labels (used when `autoPlay` is off). |
| `caption` | `"Torxel T1 · exploded view · illustration, the 3D model is simplified"` | Caption under the drawing; `null` hides it. |
| `fallbackSrc` | `/images/torxel/torxel-t1-exploded.png` | Image shown if WebGL can't start. |
| `className` | `""` | Extra classes on the outer `<figure>`. |
| `testHandle` | `false` | Adds `window.__torxelExploded = { set(q), play(), pause() }`. Used to record the stills and the loop. |

Built-in behaviour:

- **Lazy, browser-only.** The 3D part (`ExplodedGantryScene`) loads through
  `next/dynamic` with `ssr: false`. A "Loading 3D model" line shows until the
  first frame, then the drawing fades in.
- **Reduced motion.** With `prefers-reduced-motion: reduce` it never auto-plays:
  it renders one still, fully exploded drawing with its labels (redrawn only
  when the slider moves).
- **Off screen** it stops rendering entirely (IntersectionObserver).
- **No WebGL**: an error boundary swaps in `fallbackSrc`.
- **Accessibility**: the slider is a native range input with a label; the part
  list is always in the page as an ordered list (visible on phones, screen-reader
  only on wide layouts); the canvas is `aria-hidden`.

## Files

| File | What it is |
| --- | --- |
| `components/torxel/ExplodedGantry.tsx` | The drop-in component: layout, labels, controls, reduced motion, fallback. |
| `components/torxel/ExplodedGantryScene.tsx` | The three.js canvas. One "director" sets camera, parts and label positions every frame from the explode amount. |
| `lib/torxel/model.ts` | The T1 built from boxes and cylinders, in mm; `PART_SPECS` gives each part's home and exploded offset and fly-out order. |
| `lib/torxel/parts.ts` | Part ids only (no three.js), so the labels don't pull the 3D engine into the first load. |
| `lib/torxel/callouts.ts` | The nine labels and where each one points. |
| `lib/torxel/ink.ts` | The drawing look: flat faces, edge lines, silhouette, one coloured part; tones use the portfolio's colours. |
| `lib/torxel/timing.ts` | Explode stagger, label fade-in, the auto-play loop. |
| `lib/torxel/source.ts`, `lib/torxel/glb.ts` | Switch to a real Onshape GLB export later (steps in `glb.ts`); the loader only downloads when switched on. |

Labels are the outcome-style wording the old site ended with (what each part
does, no rod or belt sizes). To change one, edit its `title`/`spec` in
`callouts.ts`; `anchor` is the point on the part (mm) the leader line ends at.

## Saved media (`public/images/torxel/`)

| File | Size | Notes |
| --- | --- | --- |
| `torxel-t1-assembled.png` | 2072 × 1360 | Assembled, drawing angle. |
| `torxel-t1-mid-explode.png` | 2072 × 1360 | Halfway apart. |
| `torxel-t1-exploded.png` | 2072 × 1360 | Fully exploded with labels (also the WebGL fallback). |
| `torxel-t1-exploded-ink.png` | 2072 × 1360 | Same, `tone="ink"` on the dark band. |
| `torxel-t1-explode-loop.mp4` | 1600 × 1050, 6 s, 30 fps, ~1.2 MB | H.264, loops cleanly (hold, explode, hold, reassemble). |
| `torxel-t1-explode-loop.webm` | 1600 × 1050, 6 s, ~0.95 MB | VP9 version of the same loop. |

For a section that should not ship 3D at all, the loop works as a plain video:

```tsx
<video autoPlay muted loop playsInline poster="/images/torxel/torxel-t1-assembled.png" className="w-full">
  <source src="/images/torxel/torxel-t1-explode-loop.webm" type="video/webm" />
  <source src="/images/torxel/torxel-t1-explode-loop.mp4" type="video/mp4" />
</video>
```

They were recorded from the preview page in one headless Chromium (Playwright,
1440 × 900 at 2× pixel density): stills via `window.__torxelExploded.set(q)`,
the loop as 180 stepped frames encoded with ffmpeg.

## Bundle size

Measured on the production build (`next build`, Next 16.2, Turbopack):

- **Pages that don't use it: nothing.** The home page loads none of it.
- **A page that uses it, up front:** about 12 KB (5 KB gzipped): the component,
  labels and controls.
- **Lazy, once the 3D drawing loads:** about 980 KB of JavaScript, **~256 KB
  gzipped** (three.js ~154 KB, react-three-fiber plus the scene ~102 KB).
  It downloads after the page is up, in the browser only.

Dependencies added: `three`, `@react-three/fiber`, and `@types/three` (dev).
drei is not used.

## Credits and source

Ported from the old Torxel Robotics site (`~/projects/gantry-site`, branch
`main`; the final label wording from commit `f026b1b`):
`components/home/scene.tsx`, `components/home/story.tsx`, `lib/gantry/*`.
The new site (`site/direction-a`) removed it. What changed in the port: the
scroll-pinned story became a self-contained loop + slider, the hero copy, the
tablet and the kiosk test run were dropped, colours follow the portfolio, and
the model was never a GLB (it is the procedural T1), so no model file was needed.
Design and model by Josué Balcárcel / Torxel Robotics.
