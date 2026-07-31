"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useSetAppReady } from "@/components/providers/Providers";
import { site } from "@/lib/site";
import { EASE, EASE_IO } from "@/lib/utils";

const SEEN_KEY = "ultrasite:seen";

/**
 * First-load intro: the studio name rises through a mask and stretches
 * its width axis open, then the panel lifts away. Skipped on repeat
 * visits (per session) and for reduced-motion users.
 */
export default function Preloader() {
  const [show, setShow] = useState(true);
  const [exit, setExit] = useState(false);
  const setReady = useSetAppReady();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (sessionStorage.getItem(SEEN_KEY) || reduce) {
      setShow(false);
      setReady(true);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => {
      sessionStorage.setItem(SEEN_KEY, "1");
      setReady(true);
      setExit(true);
      document.documentElement.style.overflow = "";
    }, 1450);
    return () => {
      clearTimeout(t);
      document.documentElement.style.overflow = "";
    };
  }, [setReady]);

  if (!show) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-night"
      initial={false}
      animate={exit ? { y: "-100%" } : { y: "0%" }}
      transition={{ duration: 0.75, ease: EASE_IO }}
      onAnimationComplete={() => {
        if (exit) setShow(false);
      }}
      aria-hidden
    >
      <motion.div
        className="flex flex-col items-center px-6"
        animate={exit ? { opacity: 0, y: -24 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="mega block text-5xl text-fg sm:text-7xl"
            initial={{ y: "110%", fontVariationSettings: '"wght" 850, "wdth" 78' }}
            animate={{ y: "0%", fontVariationSettings: '"wght" 850, "wdth" 118' }}
            transition={{ duration: 1.1, delay: 0.1, ease: EASE }}
          >
            {site.name}
          </motion.span>
        </span>
        <motion.div
          className="mt-8 h-px w-56 origin-left bg-accent sm:w-72"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
        />
        <motion.p
          className="eyebrow mt-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Beirut · Est. {site.founded}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
