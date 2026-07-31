/**
 * UltraSite's case files.
 *
 * The studio is new and says so honestly: there is no client work yet.
 * These are the in-house portfolio editions — real, shipped builds that
 * stand in as the studio's experience until founding clients arrive.
 */

export type EditionKind = "light" | "dark" | "story" | "specimen";

export interface EditionFact {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export interface Edition {
  slug: string;
  kind: EditionKind;
  title: string;
  category: string;
  year: string;
  role: string;
  tagline: string;
  summary: string;
  overview: string[];
  direction: string;
  build: string;
  process: { title: string; text: string }[];
  facts: EditionFact[];
  stack: string[];
  /** Flat poster palette for covers & cards. */
  poster: { bg: string; ink: string; accent: string };
  gallery: { variant: "cover" | "alt"; caption: string }[];
  /** True for the edition you are currently reading. */
  here?: boolean;
}

export const editions: Edition[] = [
  {
    slug: "light-edition",
    kind: "light",
    title: "Light Edition",
    category: "In-house edition",
    year: "2026",
    role: "Design & build — both founders",
    tagline: "A warm, modular studio site on cream paper.",
    summary:
      "The studio's daylight face: cream paper ground, deep pine display type, periwinkle geometry, and one warm gold spark. Every element a pill or rounded plate.",
    overview: [
      "Light Edition is the version of UltraSite you'd meet in the morning: warm, open, and modular. Cream paper ground, deep pine display type, periwinkle geometry, and exactly one gold spark per view.",
      "It runs on a zero-dependency WebGL contour field behind the hero and flips document-wide between two material states — paper and ink — as you cross chapters. No raster images anywhere; every visual is type, vector, or shader.",
    ],
    direction:
      "Most studio sites are dark by default. We wanted the first edition to argue the opposite — that warmth and rigor can share a page — and to prove the studio's modular design language on a light ground where nothing can hide.",
    build:
      "Next.js App Router with Tailwind v4 design tokens, Motion for choreography, Lenis for scroll, and a hand-written WebGL shader with no library behind it. The paper/ink material flip is a single token swap, which is the whole point of the token system.",
    process: [
      { title: "Direction", text: "Named the language — modular studio — and set the cream / pine / periwinkle / gold palette before any layout." },
      { title: "Tokens", text: "Built the design-token system first; the paper/ink chapter flip fell out of it almost for free." },
      { title: "Shader", text: "Wrote the contour-field background in raw WebGL — no Three.js — to keep the bundle honest." },
      { title: "Polish", text: "Tuned every reveal and hover until the page felt like one continuous material." },
    ],
    facts: [
      { value: 0, label: "Raster images anywhere" },
      { value: 2, label: "Material states — paper & ink" },
      { value: 1, label: "Hand-written WebGL shader" },
    ],
    stack: ["Next.js 16", "Tailwind CSS v4", "Motion", "Lenis", "Raw WebGL"],
    poster: { bg: "#EDE6D8", ink: "#1E3A2F", accent: "#7A87FF" },
    gallery: [
      { variant: "cover", caption: "Hero — wordmark over the contour field" },
      { variant: "alt", caption: "Modular plates & the gold spark" },
    ],
  },
  {
    slug: "dark-edition",
    kind: "dark",
    title: "Dark Edition",
    category: "In-house edition",
    year: "2026",
    role: "Design & build — both founders",
    tagline: "An engineer's dossier in graphite and bronze.",
    summary:
      "The same architecture as Light, re-voiced: graphite ground, bone text, aged bronze accent. Proof that the studio's system separates language from structure.",
    overview: [
      "Dark Edition is Light's twin with a different temperament — an engineer's dossier. Graphite ground, bone text, aged bronze accents; the tone of a well-kept lab notebook rather than a showroom.",
      "Its file tree is byte-for-byte identical to Light Edition. Only the design tokens, typography, and component styling differ — one architecture wearing two languages, which is exactly the discipline we sell.",
    ],
    direction:
      "The brief was a constraint, not a look: change nothing but the voice. If the system is real, a complete re-skin should touch tokens and type only — and the diff should prove it.",
    build:
      "Same Next.js + Tailwind v4 + Motion + Lenis stack and the same WebGL contour field. The edition ships as its own deployment, and any behavior change made here is mirrored to Light — the pair is maintained as one.",
    process: [
      { title: "Constraint", text: "Froze the file tree. The re-voice had to live entirely in tokens and styling." },
      { title: "Palette", text: "Graphite, bone, aged bronze — picked to feel machined rather than moody." },
      { title: "Typography", text: "Re-tuned display weights and tracking for the darker ground." },
      { title: "Parity", text: "Verified the tree byte-for-byte against Light and wired mirrored maintenance." },
    ],
    facts: [
      { value: 100, suffix: "%", label: "File-tree parity with Light" },
      { value: 8, label: "Shared page sections" },
      { value: 0, label: "Raster images anywhere" },
    ],
    stack: ["Next.js 16", "Tailwind CSS v4", "Motion", "Lenis", "Raw WebGL"],
    poster: { bg: "#1F242C", ink: "#E9E4D8", accent: "#B08D57" },
    gallery: [
      { variant: "cover", caption: "Dossier hero — graphite & bone" },
      { variant: "alt", caption: "Spec plates with bronze rules" },
    ],
  },
  {
    slug: "storytelling-edition",
    kind: "story",
    title: "Storytelling Edition",
    category: "In-house edition",
    year: "2026",
    role: "Design & build — both founders",
    tagline: "Five characters narrate the studio's story.",
    summary:
      "An interactive, character-guided portfolio: five original animated guides walk visitors through UltraSite's story as a chaptered tale, with procedural WebAudio voices.",
    overview: [
      "Storytelling Edition asks what a studio site would feel like as a tale. Five original characters — each with their own personality, animation rig, and procedurally generated voice — guide visitors chapter by chapter through who we are and how we work.",
      "It's the studio's heaviest build: a Three.js hero scene, GSAP scroll choreography, a Zustand-driven guide engine, and speech synthesized in the browser — no audio files shipped at all.",
    ],
    direction:
      "Portfolios are usually monologues. We wanted a version that talks with you — a guide who reacts, blinks, and speaks — to show clients how far 'creative development' can actually go when it's engineered properly.",
    build:
      "Next.js with React Three Fiber for the 3D hero, GSAP ScrollTrigger for chapter choreography, and a custom guide engine in Zustand. Voices are procedural WebAudio — tones shaped into speech-like cadence — so the whole personality system weighs nothing.",
    process: [
      { title: "Characters", text: "Designed five original guides and a shared life rig — gaze, blink, idle — before any page layout." },
      { title: "Dialogue", text: "Wrote every guide line as data, so the story can grow without touching components." },
      { title: "Engine", text: "Built the guide system on Zustand: chapters, reactions, speech pacing, reduced-motion fallbacks." },
      { title: "Sound", text: "Synthesized voices with WebAudio — on by default, previewable, zero files." },
    ],
    facts: [
      { value: 5, label: "Original animated characters" },
      { value: 9, label: "Story chapters" },
      { value: 0, label: "Audio files shipped" },
    ],
    stack: ["Next.js 15", "Three.js / R3F", "GSAP", "Zustand", "Lenis", "WebAudio"],
    poster: { bg: "#2A2158", ink: "#EDEAFF", accent: "#F2CF63" },
    gallery: [
      { variant: "cover", caption: "A guide mid-sentence" },
      { variant: "alt", caption: "Chapter map & character select" },
    ],
  },
  {
    slug: "specimen-edition",
    kind: "specimen",
    title: "Specimen Edition",
    category: "In-house edition · You are here",
    year: "2026",
    role: "Design & build — both founders",
    tagline: "The site you're reading — set like a type specimen.",
    summary:
      "This very site: a type-specimen take on the studio, built around Mona Sans' variable weight and width axes, deep indigo fields, and flat poster color.",
    overview: [
      "Specimen Edition is the page you're on. It borrows the discipline of a type specimen — one variable typeface, hairline grids, flat poster color on deep indigo — and lets the font's own weight and width axes do the performing.",
      "It exists for the same reason as the others: UltraSite is new, and the honest way to show what we'd build for you is to keep building for ourselves, in public, at full quality.",
    ],
    direction:
      "Take the quietest possible ingredients — one typeface, two axes, a handful of flat colors — and make them feel alive. If the type carries the show, everything else can stay clean.",
    build:
      "Next.js App Router, Tailwind v4 tokens, Motion for masked reveals and scroll-linked axis animation, Lenis for scroll. Mona Sans variable (weight + width) is the entire type system; covers and art are inline SVG, so the site ships no raster images.",
    process: [
      { title: "Study", text: "Pulled the qualities of great specimen sites apart — rhythm, restraint, one loud moment per view." },
      { title: "System", text: "Tokens for indigo fields, lavender text, and poster colors; one easing curve for everything." },
      { title: "Type motion", text: "Wired the hero's width axis to scroll and kept every other animation compositor-only." },
      { title: "Case files", text: "Wrote the studio's honest story — four editions, no invented clients." },
    ],
    facts: [
      { value: 2, label: "Variable axes doing the work" },
      { value: 13, label: "Static routes at build" },
      { value: 0, label: "Raster images shipped" },
    ],
    stack: ["Next.js 15", "Tailwind CSS v4", "Motion", "Lenis", "Mona Sans Variable"],
    poster: { bg: "#F0D264", ink: "#15151B", accent: "#3D4CE0" },
    gallery: [
      { variant: "cover", caption: "Specimen grid & axis play" },
      { variant: "alt", caption: "Poster study — the loud moment" },
    ],
    here: true,
  },
];

export function getEdition(slug: string) {
  return editions.find((e) => e.slug === slug);
}

export function getNextEdition(slug: string) {
  const i = editions.findIndex((e) => e.slug === slug);
  if (i === -1) return editions[0];
  return editions[(i + 1) % editions.length];
}
