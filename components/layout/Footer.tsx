"use client";

import { useLenis } from "@/components/providers/Providers";
import { Reveal } from "@/components/motion/Reveal";
import Magnetic from "@/components/ui/Magnetic";
import { Wordmark } from "@/components/ui/Wordmark";
import { ArrowDown } from "@/components/ui/icons";
import { site } from "@/lib/site";

export default function Footer() {
  const lenis = useLenis();

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="container-x pb-10 pt-20">
        <Reveal amount={0.1}>
          <Wordmark className="mx-auto h-auto w-[min(560px,72vw)] text-white/[0.09] transition-colors duration-700 hover:text-white/[0.16]" />
        </Reveal>

        <div className="mt-16 flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div>
            <p className="text-sm text-muted">Have a project worth building?</p>
            <a
              href={`mailto:${site.email}`}
              className="link-underline mt-1 inline-block text-lg font-semibold text-fg"
            >
              {site.email}
            </a>
          </div>

          <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                  className="link-underline text-sm font-medium text-muted transition-colors duration-300 hover:text-fg"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <Magnetic strength={0.35}>
            <button
              type="button"
              onClick={toTop}
              aria-label="Back to top"
              className="group flex size-12 items-center justify-center rounded-full border border-line-strong transition-colors duration-300 hover:border-accent hover:bg-white/5"
            >
              <ArrowDown className="size-4 rotate-180 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </Magnetic>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center">
          <p>
            © {site.founded} {site.name} — founded by {site.founders[0].name} &amp;{" "}
            {site.founders[1].name}.
          </p>
          <p>Designed &amp; built in-house — Next.js, Tailwind, Motion.</p>
        </div>
      </div>
    </footer>
  );
}
