import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CaseStudy from "@/components/CaseStudy";
import { gantryCaseStudy, type CaseStudyMedia } from "@/lib/content";

const description =
  "Engineering case study: a desktop XY gantry robot for touchscreen testing — mechanics, ESP32 firmware, a Tauri/React control app, 4-corner calibration, screen reading and safety design.";

export const metadata: Metadata = {
  title: "Gantry Tester — Josué Balcárcel",
  description,
  alternates: { canonical: `/projects/${gantryCaseStudy.slug}` },
  openGraph: {
    type: "article",
    url: `/projects/${gantryCaseStudy.slug}`,
    siteName: "Josué Balcárcel — Portfolio",
    title: "Gantry Tester — Touchscreen Test Robot",
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Josué Balcárcel — Mechanical Engineering Portfolio" }],
  },
};

// Hardware photo/video slots stay hidden until Josué adds the file to public/.
// Checked at build time, so adding a photo only needs a redeploy.
function exists(publicPath: string) {
  return fs.existsSync(path.join(process.cwd(), "public", publicPath.replace(/^\//, "")));
}

function available(media: CaseStudyMedia) {
  return media.videoSrc ? exists(media.videoSrc) : exists(media.src);
}

export default function GantryTesterPage() {
  const hero = available(gantryCaseStudy.heroMedia) ? gantryCaseStudy.heroMedia : null;
  const hardware = gantryCaseStudy.hardwareMedia
    .filter(available)
    .map((m) => (m.videoSrc && !exists(m.src) ? { ...m, src: "" } : m));

  return (
    <>
      <Nav linkPrefix="/" />
      <main id="top">
        <CaseStudy study={gantryCaseStudy} hero={hero} hardware={hardware} />
      </main>
      <Footer />
    </>
  );
}
