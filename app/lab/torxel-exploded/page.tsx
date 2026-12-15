import type { Metadata } from "next";
import ExplodedGantry from "@/components/torxel/ExplodedGantry";

/*
 * Hidden preview of the Torxel T1 exploded view, saved for a future
 * "Torxel Robotics" section. Not linked anywhere, not in the sitemap, noindex.
 */
export const metadata: Metadata = {
  title: "Torxel T1 exploded view (preview)",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function TorxelExplodedLab() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <section className="mx-auto max-w-[1180px] px-6 pt-16 pb-12 md:px-18 md:pt-20">
        <div className="mb-10">
          <span className="mb-3 block font-mono text-sm tracking-wide text-blueprint">LAB · PREVIEW</span>
          <h1 className="mb-4 font-display text-[clamp(32px,4vw,48px)] font-bold tracking-tight">
            Torxel T1, part by part
          </h1>
          <p className="max-w-[60ch] text-base text-steel-text">
            Two motors, two axes, one spring-loaded stylus. Press play, drag the slider, or drag the
            machine to turn it.
          </p>
        </div>
        <ExplodedGantry testHandle />
      </section>

      <section className="bg-ink py-16 text-paper">
        <div className="mx-auto max-w-[1180px] px-6 md:px-18">
          <span className="mb-6 block font-mono text-sm tracking-wide text-hazard">TONE · INK</span>
          <ExplodedGantry tone="ink" autoPlay={false} initialExplode={1} />
        </div>
      </section>
    </main>
  );
}
