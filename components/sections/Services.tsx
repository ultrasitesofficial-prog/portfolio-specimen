"use client";

import { Reveal } from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowUpRight } from "@/components/ui/icons";
import { useScrollTo } from "@/components/providers/Providers";

const SERVICES = [
  {
    title: "Web design",
    text: "Identity, layout, and typography decided on purpose — a visual language your product can grow into, not a template it will outgrow.",
    includes: ["Art direction", "Design systems", "Prototypes"],
  },
  {
    title: "Web development",
    text: "Fast, accessible, search-friendly builds on modern foundations. The craft you can't see is the part we care about most.",
    includes: ["Next.js builds", "CMS integration", "Performance & SEO"],
  },
  {
    title: "Creative development",
    text: "The layer most sites skip: motion, interaction, WebGL, and typographic play that make a page feel alive without slowing it down.",
    includes: ["Motion systems", "WebGL & canvas", "Interactive stories"],
  },
  {
    title: "Continuing care",
    text: "Launch is the start. We stay on for updates, measurement, and the steady sharpening that keeps a site fast and current.",
    includes: ["Maintenance", "Analytics & iteration", "Content updates"],
  },
];

export default function Services() {
  const scrollTo = useScrollTo();
  return (
    <section id="services" className="scroll-mt-24 py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Services"
          title="What we build for you."
        />

        <div className="border-t border-line">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} amount={0.3}>
              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                data-cursor="Start"
                aria-label={`${service.title} — go to contact`}
                className="group grid w-full grid-cols-1 items-start gap-4 border-b border-line py-8 text-left transition-colors duration-500 hover:bg-white/[0.02] md:grid-cols-[64px_1.1fr_1fr_48px] md:items-center md:gap-8 md:py-10"
              >
                <span className="eyebrow !text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display text-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 md:text-3xl">
                  {service.title}
                </h3>
                <div>
                  <p className="text-sm leading-relaxed text-muted">
                    {service.text}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                    {service.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-1.5 text-xs text-faint"
                      >
                        <span aria-hidden className="size-1 rounded-full bg-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="hidden size-11 items-center justify-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:text-accent md:flex">
                  <ArrowUpRight className="size-4" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
