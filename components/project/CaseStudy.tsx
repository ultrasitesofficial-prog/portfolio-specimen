"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal, WordReveal } from "@/components/motion/Reveal";
import Counter from "@/components/motion/Counter";
import EditionVisual from "@/components/ui/EditionVisual";
import { ArrowLeft, ArrowUpRight } from "@/components/ui/icons";
import type { Edition } from "@/lib/editions";
import { EASE } from "@/lib/utils";

function Label({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow mb-3 !text-accent">{children}</p>;
}

export default function CaseStudy({
  edition,
  next,
}: {
  edition: Edition;
  next: Edition;
}) {
  const coverRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: coverRef,
    offset: ["start end", "end start"],
  });
  const coverScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);
  const coverY = useTransform(scrollYProgress, [0, 1], [26, -26]);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <article className="pt-32 md:pt-40">
      {/* ------------------------------------------------ hero */}
      <header className="container-x">
        <motion.div {...fade(0.05)}>
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-fg"
          >
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
            All case files
          </Link>
        </motion.div>

        <motion.div {...fade(0.14)} className="mt-8 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-accent/50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-fg">
            {edition.category}
          </span>
          <span className="rounded-full border border-line px-3.5 py-1.5 text-[11px] font-semibold text-muted">
            {edition.year}
          </span>
        </motion.div>

        <h1 className="display mt-6 max-w-4xl text-[clamp(2.6rem,8vw,6rem)] leading-[1.0]">
          <WordReveal text={edition.title} delay={0.22} amount={0.1} />
        </h1>

        <motion.p {...fade(0.4)} className="mt-5 max-w-2xl text-lg text-muted md:text-xl">
          {edition.tagline}
        </motion.p>

        <motion.dl
          {...fade(0.52)}
          className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-8 md:grid-cols-4"
        >
          {[
            ["Studio", "UltraSite"],
            ["Role", edition.role],
            ["Year", edition.year],
            ["Status", "Shipped"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="eyebrow !text-[10px]">{k}</dt>
              <dd className="mt-1.5 text-sm font-medium text-fg">{v}</dd>
            </div>
          ))}
        </motion.dl>
      </header>

      {/* ------------------------------------------------ cover */}
      <motion.div {...fade(0.6)} className="container-x mt-12 md:mt-16">
        <div
          ref={coverRef}
          className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line md:aspect-[21/9]"
        >
          <motion.div style={{ scale: coverScale, y: coverY }} className="h-full w-full">
            <EditionVisual kind={edition.kind} poster={edition.poster} />
          </motion.div>
        </div>
      </motion.div>

      {/* ------------------------------------------------ overview */}
      <section className="container-x mt-24 md:mt-32" aria-label="Overview">
        <div className="grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-20">
          <Reveal>
            <Label>Overview</Label>
            <h2 className="display text-2xl md:text-3xl">The story</h2>
          </Reveal>
          <div className="space-y-6">
            {edition.overview.map((paragraph, i) => (
              <Reveal key={i} delay={0.1 + i * 0.08}>
                <p className="text-lg leading-relaxed text-muted">{paragraph}</p>
              </Reveal>
            ))}
            <Reveal delay={0.25}>
              <ul className="flex flex-wrap gap-2 pt-2" aria-label="Stack">
                {edition.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-line px-3.5 py-1.5 text-xs font-medium text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ direction / build */}
      <section className="container-x mt-20 md:mt-24" aria-label="Direction and build">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full rounded-2xl border border-line bg-panel p-7 md:p-9">
              <Label>The direction</Label>
              <p className="leading-relaxed text-muted">{edition.direction}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <div className="h-full rounded-2xl border border-line bg-panel p-7 md:p-9">
              <Label>The build</Label>
              <p className="leading-relaxed text-muted">{edition.build}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ process */}
      <section className="container-x mt-24 md:mt-32" aria-label="Process">
        <div className="grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-20">
          <Reveal>
            <Label>Process</Label>
            <h2 className="display text-2xl md:text-3xl">How it was built</h2>
          </Reveal>
          <ol>
            {edition.process.map((step, i) => (
              <Reveal key={step.title} delay={0.06 * i}>
                <li className="grid grid-cols-[48px_1fr] gap-5 border-b border-line py-7 first:pt-0 md:gap-8">
                  <span className="display text-3xl text-white/[0.16]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-bold tracking-tight">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {step.text}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------ facts */}
      <section className="container-x mt-24 md:mt-32" aria-label="Build facts">
        <Reveal>
          <Label>Build facts</Label>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-3">
          {edition.facts.map((fact, i) => (
            <Reveal key={fact.label} delay={0.08 * i} className="h-full">
              <div className="h-full rounded-2xl border border-line bg-panel p-7 md:p-8">
                <p className="display text-4xl text-accent md:text-5xl">
                  <Counter
                    value={fact.value}
                    prefix={fact.prefix}
                    suffix={fact.suffix}
                    decimals={fact.decimals}
                  />
                </p>
                <p className="mt-3 text-sm text-muted">{fact.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ gallery */}
      <section className="container-x mt-24 md:mt-32" aria-label="Gallery">
        <Reveal>
          <Label>Gallery</Label>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {edition.gallery.map((item, i) => (
            <Reveal key={i} delay={0.08 * i}>
              <figure className="group overflow-hidden rounded-2xl border border-line">
                <div className="aspect-[8/5] overflow-hidden">
                  <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                    <EditionVisual
                      kind={edition.kind}
                      poster={edition.poster}
                      variant={item.variant}
                    />
                  </div>
                </div>
                <figcaption className="border-t border-line px-5 py-3.5 text-xs text-muted">
                  {item.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ next edition */}
      <section className="container-x mb-28 mt-24 md:mt-36" aria-label="Next case file">
        <Reveal amount={0.3}>
          <Link
            href={`/work/${next.slug}`}
            data-cursor="Next"
            className="group relative block overflow-hidden rounded-2xl border border-line transition-colors duration-500 hover:border-line-strong"
          >
            <div
              aria-hidden
              className="absolute inset-y-0 right-0 w-1/2 opacity-90 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] max-md:hidden"
            >
              <EditionVisual kind={next.kind} poster={next.poster} />
            </div>
            <div
              aria-hidden
              className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-r from-night to-transparent max-md:hidden"
            />
            <div className="relative flex items-center justify-between gap-6 px-7 py-14 md:w-3/5 md:px-12 md:py-20">
              <div>
                <p className="eyebrow">Next case file</p>
                <p className="display mt-3 text-3xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 md:text-5xl">
                  {next.title}
                </p>
                <p className="mt-2 text-sm text-muted">{next.tagline}</p>
              </div>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-line-strong transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:text-accent md:size-14">
                <ArrowUpRight className="size-5" />
              </span>
            </div>
          </Link>
        </Reveal>
      </section>
    </article>
  );
}
