import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found — Josué Balcárcel",
  description: "This page doesn’t exist. Head back to Josué Balcárcel’s portfolio.",
};

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="relative flex min-h-screen items-center overflow-hidden px-6 py-24 outline-none md:px-18"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(#D8D5CC 1px, transparent 1px), linear-gradient(90deg, #D8D5CC 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          WebkitMaskImage: "radial-gradient(ellipse 520px 400px at 30% 45%, black 40%, transparent 90%)",
          maskImage: "radial-gradient(ellipse 520px 400px at 30% 45%, black 40%, transparent 90%)",
        }}
      />
      <div className="relative mx-auto w-full max-w-[1180px]">
        <p className="mb-5 font-mono text-xs tracking-[0.12em] text-blueprint">ERROR 404 — PAGE NOT FOUND</p>
        <h1 className="mb-6 font-display text-[clamp(44px,8vw,88px)] leading-[0.95] font-bold tracking-tight">
          Nothing on this drawing.
        </h1>
        <p className="mb-9 max-w-[46ch] text-[clamp(16px,1.6vw,19px)] text-[#3A3D44]">
          The page you’re looking for doesn’t exist or has moved. The projects, build log, and
          résumé are all on the home page.
        </p>
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 border-[1.5px] border-ink bg-ink px-6 py-3.5 font-mono text-sm tracking-wide text-paper transition hover:border-blueprint hover:bg-blueprint active:scale-[0.98] active:border-[#163f5c] active:bg-[#163f5c]"
        >
          <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span>
          Back to home
        </Link>
        <span className="mt-12 block font-mono text-[11px] tracking-wide text-steel-text">
          FIG. 404 — MISSING PART
        </span>
      </div>
    </main>
  );
}
