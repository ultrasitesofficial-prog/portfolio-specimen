"use client";

import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import EditionVisual from "@/components/ui/EditionVisual";
import { ArrowUpRight } from "@/components/ui/icons";
import { editions } from "@/lib/editions";

export default function Work() {
  return (
    <section id="work" className="scroll-mt-24 py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="Work — the case files"
          title="A new studio, judged by what it builds."
          description="UltraSite has no client logos to borrow yet — so the case files are our own four portfolio editions, built in-house at full quality. Honest, shipped, and open to inspection."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {editions.map((edition, i) => (
            <Reveal key={edition.slug} delay={0.08 * (i % 2)} amount={0.15} className="h-full">
              <Link
                href={`/work/${edition.slug}`}
                data-cursor="Open"
                aria-label={`${edition.title} — case file`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel transition-colors duration-500 hover:border-line-strong"
              >
                <div className="relative aspect-[8/5] overflow-hidden">
                  <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
                    <EditionVisual kind={edition.kind} poster={edition.poster} />
                  </div>
                  {edition.here && (
                    <span className="absolute right-4 top-4 rounded-full bg-black/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                      You are here
                    </span>
                  )}
                </div>

                <div className="flex flex-1 items-start justify-between gap-6 border-t border-line p-6 md:p-7">
                  <div>
                    <p className="eyebrow !text-[10px]">
                      {edition.category} · {edition.year}
                    </p>
                    <h3 className="display mt-2.5 text-2xl md:text-[1.7rem]">
                      {edition.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                      {edition.tagline}
                    </p>
                  </div>
                  <span className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:text-accent">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
