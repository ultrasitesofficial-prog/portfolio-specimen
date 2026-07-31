"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn, EASE } from "@/lib/utils";

const FAQS = [
  {
    q: "How does a project start?",
    a: "With a short intro call. We turn it into a one-page plan — goals, scope, timeline, and a fixed price — before any work begins. You approve the plan, not a vague estimate.",
  },
  {
    q: "What does a website cost?",
    a: "It depends on scope, so we quote fixed prices after discovery rather than hourly surprises. While we build our founding client list, pricing is deliberately generous for the level of craft involved.",
  },
  {
    q: "How long does a build take?",
    a: "A focused marketing site typically runs three to six weeks from kickoff to launch. Larger builds get a phased plan so something real ships early.",
  },
  {
    q: "Who will we actually work with?",
    a: "The two founders — the same people on the call design and build the site. Nothing is handed off, outsourced, or templated.",
  },
  {
    q: "You're a new studio. Why trust you?",
    a: "Judge the work, not the age: the four editions on this page are the standard we hold with no client watching. Founding clients get that same obsession plus disproportionate care — your project is our reputation.",
  },
  {
    q: "Do you stay on after launch?",
    a: "Yes — that's the Continuing care service: updates, measurement, and steady sharpening. We'd rather grow sites than abandon them.",
  },
];

function Item({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const id = `faq-${index}`;
  return (
    <div className="border-b border-line">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className="group flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className="flex items-baseline gap-4">
          <span className="eyebrow !text-accent">{String(index + 1).padStart(2, "0")}</span>
          <span className="text-base font-semibold tracking-tight md:text-lg">
            {q}
          </span>
        </span>
        <span
          aria-hidden
          className={cn(
            "relative flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-300 group-hover:border-accent",
            open && "border-accent",
          )}
        >
          <span className="absolute h-px w-3.5 bg-current" />
          <span
            className={cn(
              "absolute h-3.5 w-px bg-current transition-transform duration-300",
              open && "rotate-90 scale-y-0",
            )}
          />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-7 pl-0 text-sm leading-relaxed text-muted md:pl-12 md:text-base">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="06"
          eyebrow="Questions"
          title="Asked, answered."
        />
        <Reveal amount={0.15}>
          <div className="border-t border-line">
            {FAQS.map((faq, i) => (
              <Item key={faq.q} q={faq.q} a={faq.a} index={i} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
