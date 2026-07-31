"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { useAppReady } from "@/components/providers/Providers";
import Button from "@/components/ui/Button";
import { site } from "@/lib/site";
import { EASE } from "@/lib/utils";

function MaskedLine({
  children,
  delay,
  ready,
}: {
  children: React.ReactNode;
  delay: number;
  ready: boolean;
}) {
  return (
    <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
      <motion.span
        className="block will-change-transform"
        initial={{ y: "104%" }}
        animate={ready ? { y: "0%" } : {}}
        transition={{ duration: 1.05, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ready = useAppReady();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const markRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  // The signature move: the wordmark's width axis rides the scroll.
  const wdth = useSpring(useTransform(scrollYProgress, [0, 0.9], [118, 78]), {
    stiffness: 110,
    damping: 26,
  });
  useMotionValueEvent(wdth, "change", (v) => {
    if (reduce || !markRef.current) return;
    markRef.current.style.fontVariationSettings = `"wght" 850, "wdth" ${v}`;
  });

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section
      ref={ref}
      id="home"
      aria-label="Introduction"
      className="indigo-field relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-x pb-24 pt-36 text-center"
      >
        <motion.p {...fade(0.1)} className="eyebrow">
          A WEB DESIGN &amp; DEVELOPMENT STUDIO <span className="lowercase tracking-normal">from</span> BEIRUT
        </motion.p>

        <h1
          ref={markRef}
          className="mega mx-auto mt-10 text-[clamp(4.2rem,17.5vw,15rem)] text-fg"
        >
          <MaskedLine delay={0.22} ready={ready}>
            Ultra
          </MaskedLine>
          <MaskedLine delay={0.34} ready={ready}>
            Site
          </MaskedLine>
        </h1>

        <motion.p
          {...fade(0.62)}
          className="mx-auto mt-10 max-w-xl text-base leading-relaxed text-muted md:text-lg"
        >
          {site.tagline} Founded in {site.founded} by{" "}
          <span className="text-fg">{site.founders[0].name}</span> &amp;{" "}
          <span className="text-fg">{site.founders[1].name}</span> — now{" "}
          <span className="text-fg">booking founding clients</span>.
        </motion.p>

        <motion.div
          {...fade(0.76)}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="#work">See the case files</Button>
          <Button href="#contact" variant="ghost" icon={false}>
            Start a project
          </Button>
        </motion.div>

        <motion.p
          {...fade(0.9)}
          className="mt-12 inline-flex items-center gap-2.5 text-xs font-medium text-faint"
        >
          <span className="animate-pulse-dot size-1.5 rounded-full bg-gold" />
          {site.base}
        </motion.p>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        aria-hidden
      >
        <span className="relative h-12 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute left-0 top-0 h-4 w-px bg-fg"
            animate={{ y: [-16, 48] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
              repeatDelay: 0.4,
            }}
          />
        </span>
      </motion.div>
    </section>
  );
}
