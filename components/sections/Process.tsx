"use client";

import { motion, useScroll } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const STEPS = [
  {
    title: "Discover",
    text: "The goal, the audience, the constraint that actually matters — before anything is drawn or written.",
  },
  {
    title: "Direct",
    text: "One clear creative direction, argued for and agreed on, so every later decision has something to answer to.",
  },
  {
    title: "Design",
    text: "Layout, type, and motion designed against real content — reviewed with you at every step.",
  },
  {
    title: "Build",
    text: "Clean, typed, fast code. The design survives contact with the browser because the same people ship both.",
  },
  {
    title: "Ship & sharpen",
    text: "Launch, measure, refine. The site keeps improving after the confetti settles.",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.35"],
  });

  return (
    <section id="process" className="scroll-mt-24 py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Process"
          title="Five phases, no mystery."
          description="The same method whether the deliverable is a marketing site, a web app, or an interactive experience."
        />

        <div ref={ref} className="relative">
          <div aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-white/[0.08] lg:block" />
          <motion.div
            aria-hidden
            style={{ scaleX: scrollYProgress }}
            className="absolute left-0 right-0 top-[7px] hidden h-px origin-left bg-accent lg:block"
          />

          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={0.1 * i} amount={0.4} className="group">
                  <span
                    aria-hidden
                    className="relative z-[1] mb-7 hidden size-[15px] items-center justify-center lg:flex"
                  >
                    <span className="absolute size-[15px] rounded-full bg-night ring-1 ring-line-strong transition-all duration-500 group-hover:ring-accent" />
                    <span className="relative size-[7px] rounded-full bg-accent" />
                  </span>
                  <p
                    aria-hidden
                    className="display text-5xl text-white/[0.13] transition-colors duration-500 group-hover:text-accent/80"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 text-lg font-bold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {step.text}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
