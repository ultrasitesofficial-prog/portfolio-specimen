"use client";

import { Reveal } from "@/components/motion/Reveal";
import Counter from "@/components/motion/Counter";
import SectionHeading from "@/components/ui/SectionHeading";
import { Logo } from "@/components/ui/Wordmark";
import { site } from "@/lib/site";

const PRINCIPLES = [
  {
    title: "Performance is design",
    text: "A beautiful page that loads slowly is a broken page. Speed budgets are set before moodboards.",
  },
  {
    title: "Grayscale first",
    text: "Layouts must work with no color at all. Color is the last, loudest decision — used once per view.",
  },
  {
    title: "Details are the product",
    text: "Easing curves, focus rings, empty states. The parts nobody lists are the parts everybody feels.",
  },
];

const FACTS = [
  { value: 2026, label: "Founded", plain: true },
  { value: 2, label: "Founders, no handoffs" },
  { value: 4, label: "In-house editions shipped" },
  { value: 0, label: "Templates ever used" },
];

export default function Studio() {
  return (
    <section id="studio" className="scroll-mt-24 py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="The studio"
          title="Two founders, one standard."
          description={
            <>
              {site.name} is a new studio and says so plainly: founded in{" "}
              {site.founded}, based in Beirut, no client work to show yet.
              What we have is the work itself — four editions of our own site,
              each built like it was billed.
            </>
          }
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {site.founders.map((founder, i) => (
            <Reveal key={founder.name} delay={0.08 * i} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-panel p-7 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow !text-[10px]">Co-founder</p>
                    <h3 className="display mt-2.5 text-2xl md:text-[1.7rem]">
                      {founder.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted">
                      {founder.role.replace("Co-founder — ", "")}
                    </p>
                  </div>
                  <span className="flex size-12 items-center justify-center rounded-full border border-line text-accent">
                    <Logo className="h-5" />
                  </span>
                </div>
                <p className="mt-6 text-sm leading-relaxed text-muted">
                  {i === 0
                    ? "Writes the code and sweats the type. Owns everything from design tokens to deployment — the reason the design survives the build."
                    : "Draws the direction and stays until it ships. Owns identity, layout, and motion — the reason the build has something worth surviving."}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {PRINCIPLES.map((principle, i) => (
            <Reveal key={principle.title} delay={0.07 * i} className="h-full">
              <div className="h-full rounded-2xl border border-line p-7">
                <p className="eyebrow !text-accent">0{i + 1}</p>
                <h3 className="mt-3 text-lg font-bold tracking-tight">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {principle.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-6">
          <dl className="grid grid-cols-2 gap-y-10 rounded-2xl border border-line bg-panel px-7 py-10 md:grid-cols-4">
            {FACTS.map((fact) => (
              <div key={fact.label} className="text-center">
                <dt className="sr-only">{fact.label}</dt>
                <dd className="display text-4xl text-fg md:text-5xl">
                  {fact.plain ? (
                    fact.value
                  ) : (
                    <Counter value={fact.value} />
                  )}
                </dd>
                <dd className="mt-2 text-xs text-faint">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
