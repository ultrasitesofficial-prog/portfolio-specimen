"use client";

import { Reveal } from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

/**
 * Honest by design: no invented client quotes. Until the first projects
 * ship, the voices are the founders' own letters.
 */
const LETTERS = [
  {
    quote:
      "We started UltraSite because we kept meeting the same website: fast to buy, forgettable to use. The fix isn't a bigger agency — it's two people who refuse to ship the forgettable version. That refusal is the whole company.",
    name: "Mohamad Masri",
    role: "Co-founder — developer who designs",
  },
  {
    quote:
      "Every edition of this site is a promise about how we'd treat your project: no templates, no stock anything, no detail left to default. When the first client work ships, their words will replace ours right here.",
    name: "Khalil Badawi",
    role: "Co-founder — designer who ships",
  },
];

export default function Voices() {
  return (
    <section id="voices" className="scroll-mt-24 py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Voices"
          title="Founder letters, for now."
          description="Client voices will live here once the first projects ship. Until then — no borrowed praise, just what we stand for, signed."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {LETTERS.map((letter, i) => (
            <Reveal key={letter.name} delay={0.08 * i} className="h-full">
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-line bg-panel p-7 md:p-9">
                <blockquote className="text-lg font-medium leading-relaxed tracking-tight text-fg md:text-xl">
                  <span aria-hidden className="display mr-1 text-3xl text-gold">
                    &ldquo;
                  </span>
                  {letter.quote}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4 border-t border-line pt-6">
                  <span
                    aria-hidden
                    className="flex size-11 items-center justify-center rounded-full border border-line-strong text-sm font-bold text-accent"
                  >
                    {letter.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{letter.name}</span>
                    <span className="block text-xs text-muted">{letter.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-8 text-center text-xs text-faint">
            Your project could be the first voice here —{" "}
            <a href={`mailto:${site.email}`} className="link-underline text-muted">
              {site.email}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
