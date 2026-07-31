"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const LenisContext = createContext<Lenis | null>(null);
const ReadyContext = createContext(false);
const SetReadyContext = createContext<(v: boolean) => void>(() => {});

export function useLenis() {
  return useContext(LenisContext);
}

/** True once the intro preloader has finished (or been skipped). */
export function useAppReady() {
  return useContext(ReadyContext);
}

export function useSetAppReady() {
  return useContext(SetReadyContext);
}

/** Smooth-scroll to a CSS selector, through Lenis when available. */
export function useScrollTo() {
  const lenis = useLenis();
  return useCallback(
    (target: string) => {
      const el = document.querySelector<HTMLElement>(target);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { offset: -84, duration: 1.35 });
      else el.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [lenis],
  );
}

export default function Providers({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const [ready, setReady] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ lerp: 0.11 });
    let raf = 0;
    const loop = (time: number) => {
      instance.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    setLenis(instance);
    return () => {
      cancelAnimationFrame(raf);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  // Keep scroll position sane across client-side navigations.
  useEffect(() => {
    if (!lenis) return;
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector<HTMLElement>(hash);
      if (el) {
        lenis.scrollTo(el, { offset: -84, immediate: true });
        return;
      }
    }
    lenis.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  return (
    <MotionConfig reducedMotion="user">
      <LenisContext.Provider value={lenis}>
        <ReadyContext.Provider value={ready}>
          <SetReadyContext.Provider value={setReady}>
            {children}
          </SetReadyContext.Provider>
        </ReadyContext.Provider>
      </LenisContext.Provider>
    </MotionConfig>
  );
}
