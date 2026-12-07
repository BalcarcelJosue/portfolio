// All portfolio content lives here. Edit this file to update copy —
// no need to touch component code.

export const profile = {
  name: "Josué Balcárcel",
  firstName: "Josué",
  lastName: "Balcárcel",
  tagline:
    "I design, machine, and break things on purpose. Then I fix them better.",
  subtagline:
    "Combat robotics, CAD, and production engineering, documented like a lab notebook.",
  eyebrow: "MECHANICAL ENGINEERING — CASE WESTERN RESERVE UNIVERSITY",
  email: "jdb305@case.edu",
  linkedin: "https://www.linkedin.com/in/josuebalcarcel",
  resumeUrl: "/resume.pdf",
  location: "Cleveland, OH / Darien, CT",
  availability:
    "Seeking Spring/Summer 2027 co-ops and full-time roles starting after May 2027 graduation.",
  heroPhotoLabel: "Josué in the shop, holding a gear assembly",
  heroPhotoSrc: "/images/hero-portrait.jpg",
};

export const heroSpecs = [
  {
    label: "TOOLS",
    value: "SolidWorks (CSWA) · Fusion 360 · Onshape · Inventor · AutoCAD",
  },
  {
    label: "FABRICATION",
    value: "CNC, plasma cutting, FDM/PETG/TPU printing, hand assembly",
  },
  {
    label: "CURRENTLY",
    value:
      "Undergraduate researcher at Cleveland Clinic. Seeking Spring/Summer 2027 co-ops and full-time roles starting after May 2027 graduation.",
  },
];

export type FeaturedProject = {
  id: string;
  kicker: string;
  title: string;
  lede: string;
  facts: { label: string; value: string }[];
  linkLabel: string;
  linkHref: string;
  figTag: string;
  photoLabel: string;
  photoSrc?: string;
  photoAspect?: "square" | "tall" | "wide" | "box";
  draft: boolean;
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "melvin",
    kicker: "NHRL COMBAT ROBOTICS — TEAM LEAD",
    title: "Melvin",
    lede: "A 3lb combat robot rebuilt across seven iterations, from a first Fusion 360 model that never left the CAD file to a wheel-less shuffler version whose TPU chassis snagged an opponent's weapon and set their motor on fire.",
    facts: [
      { label: "Weight class", value: "2 lb 15.9 oz (3lb limit)" },
      { label: "Weapon", value: "Spinning drum, 1200kV brushless" },
      { label: "Drive", value: "2× Fingertech Mega Spark 2300kV" },
      { label: "Material evolution", value: "Aluminum → 3D-printed TPU" },
    ],
    linkLabel: "Read the full build log",
    linkHref: "#combat",
    figTag: "FIG. 1 — MELVIN V5, NHRL 3LB CLASS",
    photoLabel: "Melvin V5 — orange TPU chassis, shufflers + AR500 blades",
    photoSrc: "/images/melvin-hero.jpg",
    photoAspect: "box",
    draft: false,
  },
  {
    id: "solar-tracker",
    kicker: "TEAM DESIGN PROJECT — JAN–APR 2025",
    title: "Dual-Axis Solar Tracker",
    lede: "A two-axis solar tracking system co-developed in SolidWorks that follows the sun across both azimuth and elevation, increasing solar capture efficiency by an estimated 34% over a fixed-panel baseline. An Arduino compares readings from light sensors and drives the panel toward the brightest point in the sky. My focus was the mechanical design: drive assemblies, structural mounts, and a full GD&T-compliant drawing package ready for fabrication.",
    facts: [
      { label: "Axes", value: "2 (azimuth + elevation)" },
      { label: "Est. efficiency gain", value: "+34% vs. fixed panel" },
      { label: "Control", value: "Arduino + light sensors" },
      { label: "CAD", value: "SolidWorks assembly" },
      { label: "Documentation", value: "GD&T-compliant drawings" },
    ],
    linkLabel: "Get in touch about this build",
    linkHref: "#contact",
    figTag: "FIG. 2 — DUAL-AXIS TRACKER, SCHEMATIC VIEW",
    photoLabel: "Dual-axis solar tracker schematic illustration",
    photoSrc: "/images/solar-tracker-schematic.svg",
    draft: false,
  },
];

export type OtherProject = {
  id: string;
  kicker: string;
  title: string;
  lede: string;
  facts: { label: string; value: string }[];
  figTag: string;
  photoLabel: string;
  photoSrc?: string;
  photoAspect?: "square" | "tall" | "wide" | "box";
  /** Optional link to a full case-study page */
  linkLabel?: string;
  linkHref?: string;
};

export const otherProjects: OtherProject[] = [
  {
    id: "gantry-tester",
    kicker: "PERSONAL PROJECT — 2026 · HARDWARE, FIRMWARE, SOFTWARE",
    title: "Gantry Tester — Touchscreen Test Robot",
    lede: "A desktop XY gantry robot built to tap and swipe a tablet's screen through a spring-loaded capacitive stylus, so the device under test runs with nothing installed on it. I designed the mechanics, wired the electronics, and wrote both the ESP32 firmware and the Mac control app. v1 is built and working; v2 is in Onshape.",
    facts: [
      { label: "Motion", value: "Cartesian XY, 2× NEMA 17 on GT2 belts" },
      { label: "Controller", value: "ESP32 + TMC2209 drivers" },
      { label: "Software", value: "Tauri 2 + React desktop app" },
      { label: "Status", value: "v1 built · v2 in Onshape" },
    ],
    figTag: "FIG. 3 — CONTROL SOFTWARE, SIMULATED ROBOT",
    photoLabel: "Gantry Tester control software: live stylus position over an iPad outline",
    photoSrc: "/images/gantry/sw-control.jpg",
    photoAspect: "square",
    linkLabel: "Read the case study",
    linkHref: "/projects/gantry-tester",
  },
  {
    id: "b18-spectre",
    kicker: "TEAM DESIGN PROJECT — FALL 2026 · EMAE 360",
    title: "B18 Spectre — Flat-Twin Motorcycle Engine",
    lede: "Team design of a flat-twin motorcycle engine in Onshape. Calculated crankshaft design parameters and modeled a three-main-bearing crankshaft with 180° crankpin phasing, then designed the cylinder head.",
    facts: [
      { label: "Configuration", value: "Flat-twin" },
      { label: "Crankshaft", value: "3 main bearings, 180° crankpin phasing" },
      { label: "CAD", value: "Onshape" },
      { label: "My role", value: "Crankshaft + cylinder head" },
    ],
    figTag: "FIG. 4 — 180° FLAT-TWIN CRANKSHAFT, SCHEMATIC VIEW",
    photoLabel: "Schematic of a three-main-bearing flat-twin crankshaft with 180° crankpin phasing",
    photoSrc: "/images/flat-twin-crankshaft-schematic.svg",
    photoAspect: "square",
  },
];

export type BuildLogStatus = "competed" | "failed" | "shelved" | "in-progress";

export type BuildLogEntry = {
  rev: string;
  title: string;
  status: BuildLogStatus;
  statusLabel: string;
  photoLabel: string;
  photoSrc?: string;
  photoAspect?: "square" | "tall" | "wide" | "box";
  photoAspectRatio?: string;
  photoLabel2?: string;
  photoSrc2?: string;
  videoSrc?: string;
  videoPoster?: string;
  videoLabel?: string;
  videoPosition?: string;
  body: string[];
  detailLabel?: string;
  list?: string[];
  detailBody?: string;
};

export const buildLog: BuildLogEntry[] = [
  {
    rev: "REV 0",
    title: "Pre-Melvin",
    status: "shelved" as BuildLogStatus,
    statusLabel: "Never competed",
    photoLabel: "Pre-Melvin — Fusion 360 CAD model",
    photoSrc: "/images/pre-melvin-cad.jpg",
    photoAspect: "wide" as const,
    body: [
      "First combat robot design, and the first time I ever opened a CAD package. Fusion 360's interface was intuitive enough to self-teach the fundamentals (sketches, constraints, basic assemblies) while building this. Never manufactured: I didn't have the shop access or know-how yet to take it from screen to metal. But turning sketches into a working 3D model was the moment that confirmed mechanical engineering was the right call. The image is a screenshot straight from the working file, construction geometry, stray 55° dimension callout and all.",
    ],
  },
  {
    rev: "REV 1",
    title: "Melvin V1",
    status: "competed" as BuildLogStatus,
    statusLabel: "NHRL — January 2023",
    photoLabel: "Melvin V1 on the scale — 2 lb 15.9 oz, under the 3lb cap",
    photoSrc: "/images/melvin-v1-scale.jpg",
    body: [
      "First iteration to actually reach competition. Drive came from two Fingertech Mega Spark brushless motors (2300kV); the weapon, a spinning drum inspired by BattleBots' Minotaur, ran off a 1200kV brushless motor. Every motor, ESC, and the battery connected through bullet connectors for fast field repairs. Final weigh-in: 2 lb 15.9 oz, under the 3lb cap after trimming the weapon and bottom plate.",
    ],
    detailLabel: "DESIGN PROCESS",
    list: [
      "Aluminum sheet chassis: light, and easy to cut on my high school's laser CNC",
      "Simple rectangular chassis, prioritizing assembly speed over optimization",
      "All components sketched and modeled in Fusion 360",
    ],
  },
  {
    rev: "REV 2",
    title: "Melvin V2",
    status: "competed" as BuildLogStatus,
    statusLabel: "NHRL — March 2023",
    photoLabel: 'Melvin V2 head-on — yellow "MELVIN" nameplate',
    photoSrc: "/images/melvin-v2-front.jpg",
    photoLabel2: "Melvin V2 three-quarter view, drum forward",
    photoSrc2: "/images/melvin-v2-angle.jpg",
    body: [
      "This round the robot got its name and its color scheme: bright yellow, a nod to its minion-like proportions. Chassis geometry moved to a pentagon profile with a smaller front cutout for a tighter weapon envelope; bearing holders were redesigned to match the new side-panel angles. Switched to rubber wheels for better traction over the previous iteration.",
    ],
  },
  {
    rev: "REV 3",
    title: "Melvin V3",
    status: "failed" as BuildLogStatus,
    statusLabel: "NHRL — May 2023",
    photoLabel: "Melvin V3 with the drum removed, 3D-printed bearing holders visible",
    photoSrc: "/images/melvin-v3.jpg",
    body: [
      "Chassis panels were cut the same way as before, on the plasma CNC, but the side panels ran longer so they could be bent around the redesigned bearing holders. Same drum weapon, trimmed to fit on a bandsaw. Complete and ready for competition with no pre-battle issues.",
    ],
    detailLabel: "WHAT WENT WRONG",
    detailBody:
      "On weapon spin-up and first contact, both 3D-printed bearing holders cracked, loosening the weapon and taking it out of the fight. The aluminum chassis picked up bends and dents too, a clear signal that the material and design margin weren't enough for what combat actually demands.",
  },
  {
    rev: "REV 4",
    title: "Melvin V4",
    status: "competed" as BuildLogStatus,
    statusLabel: "NHRL — June 2023",
    photoLabel: "Melvin V4 — yellow TPU chassis with carbon fiber plates",
    photoSrc: "/images/melvin-v4.jpg",
    photoLabel2: "Bare V4 TPU chassis fresh off the print bed",
    photoSrc2: "/images/melvin-v4-chassis-print.jpg",
    body: [
      "The direct answer to V3's failure: chassis material switched from aluminum to 3D-printed TPU, trading rigidity for impact absorption. TPU flexes and dissipates energy instead of cracking. The weapon system got upgraded this round too. The material change proved itself in combat and set the template every version since has built on.",
    ],
  },
  {
    rev: "REV 5",
    title: "Melvin V5",
    status: "competed" as BuildLogStatus,
    statusLabel: "NHRL — August 2023",
    photoLabel: "Shuffler locomotion bench test",
    videoSrc: "/videos/melvin-v5-shuffler.mp4",
    videoPoster: "/images/shuffler-poster.jpg",
    videoLabel: "Shuffler locomotion bench test",
    videoPosition: "50% 22%",
    body: [
      "The headline change: wheels were gone entirely, replaced by a shuffler locomotion system. NHRL awards a weight bonus for non-traditional locomotion, and Melvin cashed it in on thicker AR500 steel weapon blades with more strike surface, cut by SendCutSend and mounted on a timing pulley between the two blades.",
      "The chassis kept V4's proven approach, printed as a single piece in 95A High-Speed TPU, with the inner back corners re-engineered so the shufflers slide in as self-contained modules. With no clear shuffler reference designs online, the mechanism took round after round of design-build-test, prototyped in PLA, with the final shuffler feet printed in TPU for traction in the arena.",
    ],
    detailLabel: "AN UNPLANNED WIN",
    detailBody:
      'The TPU chassis took multiple hits with only minimal damage, and a print imperfection did the rest. The outer walls came out with a stringy, "spaghetti" texture; mid-fight, an opponent struck Melvin\'s side and their weapon snagged on the loose strands, which wound into their weapon motor, overheated it, and set it on fire. Sometimes the defect is the feature.',
  },
  {
    rev: "REV 6",
    title: "Melvin V6",
    status: "in-progress" as BuildLogStatus,
    statusLabel: "In progress — current build",
    photoLabel: "Melvin V6 module layout, top view with drive, electronics, and weapon zones",
    photoSrc: "/images/melvin-v6-concept.png",
    photoAspectRatio: "484 / 337",
    body: [
      "The current build, and the first clean-sheet redesign since the original. Instead of another patch on the existing architecture, V6 is built around a brand-new modular system: subsystems designed to be swapped independently, so a damaged section means replacing a module between matches instead of rebuilding the robot. The same idea changes strategy, since one chassis can run different configurations depending on the opponent: wheels when a matchup calls for speed, shufflers when the weight bonus buys more armor or blade, weapon swaps to counter whatever is across the arena. Every previous rev's lesson feeds into the platform, from V3's cracked bearing holders to V4's energy-absorbing TPU.",
    ],
  },
];

export type ExperienceEntry = {
  id: string;
  meta: string;
  company: string;
  photoLabel: string;
  photoSrc?: string;
  photoAspect?: "square" | "tall" | "wide" | "box";
  photoAspectRatio?: string;
  body: string;
  tags: string[];
};

export const experience: ExperienceEntry[] = [
  {
    id: "cleveland-clinic",
    meta: "FALL 2026 – PRESENT · CLEVELAND, OH",
    company: "Cleveland Clinic — Undergraduate Researcher",
    photoLabel: "Illustrative schematic of a two-channel microfluidic chip with a porous membrane",
    photoSrc: "/images/microfluidic-chip-schematic.svg",
    photoAspect: "square" as const,
    body: "Undergraduate researcher in Dr. Hyun Jung Kim's lab, working alongside Dr. Domin Koh, Dr. Chao Liu, and Dr. Nam Than on microfluidic organ-on-a-chip devices: small platforms that recreate human organ function, such as the gut, to support biomedical research. Gaining hands-on experience in microfabrication, including photolithography and 3D printing, and applying mechanical design and CAD skills to device development.",
    tags: ["Microfluidics", "Organ-on-a-Chip", "Microfabrication", "Photolithography"],
  },
  {
    id: "cottrell",
    meta: "SUMMER 2024 · GAINESVILLE, GA",
    company: "Cottrell Trailers",
    photoLabel: "Cottrell production floor, car-hauler trailers on the line",
    photoSrc: "/images/cottrell-floor.jpg",
    photoAspect: "square" as const,
    body: "Mechanical engineering internship at the world's largest manufacturer of over-the-road auto transport equipment. Redesigned parts in Inventor to cut assembly time 15%, and implemented inspection-driven design fixes that reduced recurring defects 17%. Work also included a round-tube component with slot, through-hole, and bracket-aligned notches, full assembly drawings with exploded views, and technical drawings for a switch from painted to non-skid tape trailer surfaces. All 3D modeling and 2D drafting was in Autodesk Inventor and AutoCAD, both new tools at the time.",
    tags: ["Inventor", "AutoCAD", "2D Drafting", "DFM"],
  },
  {
    id: "rocket-team",
    meta: "2023–2024 · CWRU, CLEVELAND, OH",
    company: "CASE Rocket Team",
    photoLabel: "L1 certification rocket, fresh paint in the spray booth",
    photoSrc: "/images/rocket-l1.jpg",
    photoAspect: "tall" as const,
    body: "Team member on CWRU's student rocketry team. Designed and assembled an L1 certification rocket to NAR (National Association of Rocketry) specifications, and helped with the team's mechanical fabrication work.",
    tags: ["Rocketry", "NAR L1 Spec", "Mechanical Fabrication", "Assembly"],
  },
  {
    id: "guardbot",
    meta: "SUMMER 2023 · STAMFORD, CT",
    company: "GuardBot Inc.",
    photoLabel: "GuardBot amphibious robot lineup on the Stamford shoreline",
    photoSrc: "/images/guardbot-family.jpg",
    photoAspect: "square" as const,
    body: 'First internship post-high-school. Designed the outer shell for HARV-18, an autonomous amphibious robot with 18" wheels and a near-spherical body for land-to-water transitions, 3D printed in PETG with O-ring grooves for a watertight seal. Kept the print farm running (bed leveling, belt tension, reinstalls) and handled robot teardown/repair/reassembly.',
    tags: ["3D Printing", "PETG", "Amphibious Robotics", "Maintenance"],
  },
  {
    id: "first-robotics",
    meta: "2022–2023 · DARIEN, CT",
    company: "FIRST Robotics — Co-Founder, D.A.R.T. #9216",
    photoLabel: "D.A.R.T. team mid-repair on the #9216 robot — Charged Up season",
    photoSrc: "/images/first-robotics-team.jpg",
    photoAspect: "square" as const,
    photoAspectRatio: "1660 / 1370",
    body: 'Co-founded Darien High School\'s first-ever robotics team in a school culture built around sports and the arts, and got it funded by the board of education. Competed in the 2023 "Charged Up" season as a rookie team, winning the Rookie All-Star Award. Modeled the swerve-drive chassis (pivoted from an initial 4-wheel direct-drive concept) and a pneumatic grabber mechanism in Fusion 360.',
    tags: ["FIRST Rookie All-Star Award", "Team Founding", "Swerve Drive", "Fusion 360"],
  },
];

export const about = {
  photoLabel: "3D-printed guitar body, honeycomb infill, clamped up in the shop",
  photoSrc: "/images/guitar-print.jpg",
  paragraphs: [
    "I'm a Mechanical Engineering student at Case Western Reserve University (Business Management minor), graduating May 2027. CSWA-certified in SolidWorks, bilingual in English and Spanish. The Spanish got a real workout in Fall 2025, studying abroad at Universidad Carlos III de Madrid and serving as Resident Assistant for CWRU's Madrid program. Since Fall 2026 I've been an undergraduate researcher in Dr. Hyun Jung Kim's lab at Cleveland Clinic, applying CAD and microfabrication to microfluidic organ-on-a-chip devices.",
    "Outside the shop: running my own NHRL combat robotics team as a personal project, lead pianist and drummer at my church, and hands-on in my family's construction business, which means my engineering instincts get tested against real jobsites, not just tolerances on a drawing. Sometimes the worlds collide: the guitar body in the photo is 3D-printed, honeycomb infill and all.",
  ],
  skillGroups: [
    {
      label: "CAD & DESIGN",
      value: "SolidWorks (CSWA) · Fusion 360 · Onshape · Autodesk Inventor · AutoCAD",
    },
    {
      label: "FABRICATION",
      value: "CNC / plasma cutting · FDM 3D printing (PETG, TPU) · Cura · hand assembly",
    },
    {
      label: "OTHER",
      value: "MATLAB · Microsoft Office · Google Workspace · woodworking",
    },
  ],
};

export const navLinks = [
  { num: "01", label: "Projects", href: "#projects" },
  { num: "02", label: "Combat Robotics", href: "#combat" },
  { num: "03", label: "Experience", href: "#experience" },
  { num: "04", label: "About", href: "#about" },
];

// ── Gantry Tester case study (/projects/gantry-tester) ─────────────────────
// Truth rules: only claims cleared as "OK" in ~/projects/gantry-business/marketing/claims-check.md.
// No prices, no measured performance (speed, accuracy, hours), no customers. Every app screenshot is
// the control software running against its built-in simulated robot and must be captioned that way.

export type CaseStudyMedia = {
  /** File under public/ — the slot only renders once this file exists (checked at build time). */
  src: string;
  /** For video slots: the file under public/ that must exist; `src` is then the poster image. */
  videoSrc?: string;
  alt: string;
  figTag: string;
};

export type CaseStudyFigure = {
  src: string;
  alt: string;
  figTag: string;
  caption: string;
  aspectRatio: string;
};

export type CaseStudySection = {
  num: string;
  id: string;
  title: string;
  body: string[];
  groups?: { label: string; items: string[] }[];
  figure?: CaseStudyFigure;
};

export const gantryCaseStudy = {
  slug: "gantry-tester",
  kicker: "PERSONAL PROJECT — 2026 · HARDWARE, FIRMWARE, SOFTWARE",
  title: "Gantry Tester",
  subtitle: "A desktop robot that tests touchscreens by touching them.",
  lede: "A Cartesian XY gantry that moves a spring-loaded capacitive stylus over a mounted tablet to tap, press and swipe its screen from a scripted test. I designed the mechanics and electronics and wrote the ESP32 firmware and the Mac control app. The v1 robot is built and working; v2 is being designed in Onshape.",
  facts: [
    { label: "Mechanism", value: "Cartesian XY gantry, servo-actuated stylus" },
    { label: "Motion", value: "2× NEMA 17, TMC2209 drivers, GT2 belts, 8 mm rods" },
    { label: "Controller", value: "ESP32 over USB serial" },
    { label: "Firmware", value: "C++ on PlatformIO (Arduino)" },
    { label: "Desktop app", value: "Tauri 2 · React · TypeScript, plus a Swift screen agent" },
    { label: "CAD", value: "Onshape" },
    { label: "My role", value: "Everything: design, build, firmware, software" },
  ],
  /**
   * Hardware photo/video slots. Josue supplies these; each one stays hidden until its file is in public/.
   * Drop the file in with the exact name and redeploy — nothing else changes.
   *   v1-hero.jpg          whole v1 robot, three-quarter view, iPad mounted (landscape, ~1600 px wide)
   *   v1-stylus-head.jpg   carriage close-up: servo + spring-loaded capacitive stylus tip
   *   v1-electronics.jpg   ESP32, TMC2209 drivers, wiring
   *   v1-frame.jpg         frame, belts and rods from above (or the printed parts laid out)
   *   v2-onshape.png       the v2 assembly in Onshape
   *   v1-run.mp4 (+ v1-run-poster.jpg)  10–20 s real-time clip of v1 running a sequence (muted H.264, < 8 MB)
   */
  heroMedia: {
    src: "/images/gantry/v1-hero.jpg",
    alt: "The v1 Gantry Tester robot with a tablet mounted under the gantry",
    figTag: "FIG. 1 — GANTRY TESTER V1",
  } as CaseStudyMedia,
  hardwareMedia: [
    {
      src: "/images/gantry/v1-run-poster.jpg",
      videoSrc: "/images/gantry/v1-run.mp4",
      alt: "The v1 robot running a scripted test sequence, real time",
      figTag: "V1 RUNNING A SCRIPTED SEQUENCE, REAL TIME",
    },
    {
      src: "/images/gantry/v1-stylus-head.jpg",
      alt: "Close-up of the carriage: servo and spring-loaded capacitive stylus",
      figTag: "V1 STYLUS HEAD",
    },
    {
      src: "/images/gantry/v1-electronics.jpg",
      alt: "ESP32, TMC2209 stepper drivers and wiring",
      figTag: "V1 ELECTRONICS",
    },
    {
      src: "/images/gantry/v1-frame.jpg",
      alt: "Gantry frame, belts and guide rods from above",
      figTag: "V1 FRAME AND MOTION SYSTEM",
    },
    {
      src: "/images/gantry/v2-onshape.png",
      alt: "The v2 assembly in Onshape",
      figTag: "V2 IN ONSHAPE",
    },
  ] as CaseStudyMedia[],
  /** Shown in the hero slot until v1-hero.jpg exists. */
  heroFallback: {
    src: "/images/gantry/sw-control.jpg",
    alt: "Gantry Tester control app: live stylus position drawn over an iPad Pro 11-inch outline",
    figTag: "FIG. 1 — CONTROL SOFTWARE, SIMULATED ROBOT",
    caption: "The Control page, driving the app's built-in simulated robot.",
    aspectRatio: "1800 / 1125",
  } as CaseStudyFigure,
  sections: [
    {
      num: "01",
      id: "problem",
      title: "The problem",
      body: [
        "Teams that ship touchscreen products, like iPad point-of-sale apps and ordering kiosks, often run the same checks by hand: tap through an order, check the screen, do it again. Automating that from inside the device usually means adding test code to the app or changing the device's settings, and then you are no longer testing exactly what customers get.",
        "A robot that touches the glass sidesteps that. The device under test runs its normal build with nothing installed on it, and the test drives it the same way a person does, through the screen. The engineering problem is making a small machine that does this repeatably, safely around someone's expensive tablet, and with software a test engineer would actually want to use.",
      ],
    },
    {
      num: "02",
      id: "mechanical",
      title: "Mechanical + electronics",
      body: [
        "The robot is a compact Cartesian gantry: one belt-driven axis carried by another, positioning a touch head over a tablet held in a fixed mount underneath. A micro servo lowers and lifts a capacitive stylus, and the stylus rides on a spring, so the press depth is set by compliance rather than by driving a rigid tip into the glass.",
        "Electronics are deliberately standard, off-the-shelf parts. A 12 V supply feeds the stepper drivers, a buck converter steps down to 5 V for the servo, the ESP32 is powered over the same USB cable that carries commands, and all grounds are common.",
      ],
      groups: [
        {
          label: "MOTION",
          items: [
            "2× NEMA 17 steppers on TMC2209 drivers",
            "GT2 belts and pulleys on both axes",
            "8 mm smooth rods with LM8UU linear bearings",
            "3D-printed frame parts and carriages",
          ],
        },
        {
          label: "TOUCH + SENSING",
          items: [
            "Micro servo for press / release, with configurable, bounded angles",
            "Spring-compliant capacitive stylus head",
            "One limit switch per axis for homing",
          ],
        },
        {
          label: "POWER + CONTROL",
          items: [
            "ESP32 per robot, USB serial to the computer",
            "12 V for the steppers, 12 V → 5 V buck for the servo",
            "Every pin, steps/mm value and servo angle lives in one config file",
          ],
        },
      ],
    },
    {
      num: "03",
      id: "firmware",
      title: "Firmware",
      body: [
        "The ESP32 firmware is intentionally simple: it moves, it taps, and it keeps the machine safe. Device profiles, calibration and test logic all live on the desktop. That split keeps the part that touches hardware small enough to reason about and test thoroughly.",
        "Motion runs on a hardware timer interrupt with trapezoidal acceleration and coordinated X/Y moves, so the serial line stays responsive mid-move. Homing is a two-pass routine: fast approach to the switch, back off, slow re-approach, then zero. The protocol is plain text lines over USB, and the motion, homing, limit and stop logic are covered by host-side tests that run on the computer without a board attached.",
      ],
    },
    {
      num: "04",
      id: "software",
      title: "Desktop control software",
      body: [
        "The Mac app is built with Tauri 2, React and TypeScript, with a thin Rust layer that only moves bytes to and from the serial port. Above it sits a command queue that keeps exactly one command in flight, a protocol layer that is the only code allowed to read wire text, and the pages: live control, a calibration wizard, device profiles and a test-sequence builder.",
        "It also ships with a simulated robot that speaks the exact same protocol as the firmware, with the same timing model and error codes. Everything above the transport layer is identical whether it is talking to the simulator or the real ESP32, which is how the software was developed and tested ahead of, and alongside, the hardware.",
        "Tests are plain JSON files: home, move, tap, press, release, swipe, drag, wait and repeat steps, built by drag-and-drop, with pause, stop and run-from-any-step. Every run is saved to disk with a timestamped log.",
      ],
      figure: {
        src: "/images/gantry/sw-calibration.jpg",
        alt: "Four-corner calibration wizard showing the measured screen outline tilted against the datasheet outline",
        figTag: "FIG. 2 — 4-CORNER CALIBRATION, SIMULATED ROBOT",
        caption: "The calibration wizard on a deliberately tilted simulated screen. The fit reports how well the four corners agree, plus tilt and out-of-square.",
        aspectRatio: "1800 / 1175",
      },
    },
    {
      num: "05",
      id: "calibration",
      title: "4-corner calibration",
      body: [
        "Tests are written in screen percentages, not millimetres, so a test describes the screen rather than where the machine happens to be. Calibration is what turns a percentage into a machine position.",
        "You jog the stylus to each corner of the active display and the app solves a least-squares affine fit across all four. That corrects a tablet sitting slightly crooked, a frame that is a little out of square, and a steps-per-mm error on either axis. I chose affine over a perspective map on purpose: the screen is a flat rectangle parallel to the gantry, so it can only appear as a parallelogram in machine coordinates. Four corners give eight numbers for six unknowns, and the two left over become a consistency check, so a badly recorded corner gets caught and refused instead of silently skewing every tap. A perspective map would pass through any four points exactly and could never flag one.",
      ],
    },
    {
      num: "06",
      id: "screen-reading",
      title: "Reading the screen",
      body: [
        "Blind tapping only proves the taps happened. So the app can read the tablet's screen over its own cable: a separate Swift process captures the screen and runs Apple's Vision text recognition, which adds Wait for Text, Check Text and Tap Text steps, a screenshot with every step, and a pass/fail verdict per run.",
        "Tap Text goes through the same path as every other tap (screen % → calibration → machine mm → travel limits), and it refuses rather than guesses when a label appears twice. Checks only accept frames captured after the robot's last move has settled, so a stale picture can't pass a test. This part is verified against simulated screens so far; capturing from a real iPad is the next step on the bench.",
      ],
      figure: {
        src: "/images/gantry/sw-screen-checks.jpg",
        alt: "Test sequence of Wait for Text, Tap Text and Check Text steps for a sample café ordering app, all checks passed",
        figTag: "FIG. 3 — SCREEN-CHECK SEQUENCE, SIMULATED ROBOT + SAMPLE SCREENS",
        caption: "A sample ordering flow built from screen-reading steps, run against the simulator and recorded sample screens.",
        aspectRatio: "1800 / 1175",
      },
    },
    {
      num: "07",
      id: "safety",
      title: "Safety design",
      body: [
        "The robot works a few millimetres above someone's tablet, so the core safety rules live in the firmware, where a bug in the app can't bypass them, and the app adds its own layer on top:",
      ],
      groups: [
        {
          label: "IN FIRMWARE",
          items: [
            "STOP bypasses the command queue, halts step generation, lifts the stylus if possible and drops the robot out of its homed state",
            "No absolute moves until the machine has homed against its limit switches",
            "Configured travel limits: a move outside them is refused, never clamped",
            "Servo press and release angles are configurable but bounded",
            "An unexpected limit-switch hit or board reset is reported, never ignored",
          ],
        },
        {
          label: "IN THE APP",
          items: [
            "Esc is STOP from every page, and the STOP button never leaves the screen",
            "Screen capture runs in its own process, so a capture hang can't freeze the app or its STOP button",
            "Losing the screen feed mid-test lifts the stylus and pauses; it never moves the robot",
            "Every error surfaces with a reason: timeout, disconnect, not homed, out of range",
          ],
        },
      ],
    },
    {
      num: "08",
      id: "testing",
      title: "Soak testing + reports",
      body: [
        "Reliability claims need data, so the runner has a soak mode: loop a sequence for a set time or number of iterations, log every command and check as it happens, lift the stylus and move on when one iteration fails, and end the soak at once on a real robot fault like an unexpected limit hit. Nothing in memory grows with the iteration count, so a long run doesn't slow down or crash the app.",
        "When a run ends, the app writes a single-file HTML report and a JUnit XML file that CI tools can read: per-step results, every failure with the screenshot that caught it, and the hardware and firmware the run used. Runs against the simulator are clearly stamped as simulator data.",
      ],
      figure: {
        src: "/images/gantry/sw-report.jpg",
        alt: "Generated test report for a three-iteration simulated soak, stamped SIMULATOR, with one failed iteration",
        figTag: "FIG. 4 — TEST REPORT FROM A SIMULATED SOAK",
        caption: "A generated report from a short simulator soak with a deliberate failure, stamped as simulator data.",
        aspectRatio: "1470 / 745",
      },
    },
    {
      num: "09",
      id: "next",
      title: "What's next",
      body: [
        "v1 is built and working on the bench. v2 is being designed in Onshape, and the next round of work is about proving the machine with measurements rather than describing it: real tap accuracy and repeatability on a printed grid, long unattended runs logged with the soak tooling, and the first screen capture from a real iPad. Numbers go on this page when they've been measured, not before.",
      ],
    },
  ] as CaseStudySection[],
};
