"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "motion/react";
import { useEffect, useState, type MouseEvent } from "react";
import { useAppReady, useScrollTo } from "@/components/providers/Providers";
import Magnetic from "@/components/ui/Magnetic";
import { Wordmark } from "@/components/ui/Wordmark";
import { site } from "@/lib/site";
import { cn, EASE } from "@/lib/utils";

function useActiveSection(ids: readonly string[], enabled: boolean) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!enabled) {
      setActive("");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-38% 0px -56% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids, enabled]);
  return active;
}

const NAV_IDS = site.nav.map((n) => n.id);

export default function Navbar() {
  const ready = useAppReady();
  const scrollTo = useScrollTo();
  const router = useRouter();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV_IDS, isHome);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (document.getElementById(id)) {
      scrollTo(`#${id}`);
    } else {
      router.push(`/#${id}`);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open
            ? "border-b border-line bg-night/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-accent"
        />
        <nav
          aria-label="Main"
          className={cn(
            "container-x flex items-center justify-between transition-[height] duration-500",
            scrolled ? "h-16" : "h-20",
          )}
        >
          <Magnetic strength={0.2}>
            <Link
              href="/"
              onClick={isHome ? go("home") : undefined}
              aria-label={`${site.name} — home`}
              className="block text-fg transition-colors duration-300 hover:text-accent"
            >
              <Wordmark className="h-7" />
            </Link>
          </Magnetic>

          <ul className="hidden items-center gap-1 md:flex">
            {site.nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`/#${item.id}`}
                    onClick={go(item.id)}
                    className={cn(
                      "relative block px-3.5 py-2 text-sm transition-colors duration-300",
                      isActive ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3.5 -bottom-px h-px bg-accent"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <Magnetic strength={0.25}>
              <a
                href="/#contact"
                onClick={go("contact")}
                className="inline-flex items-center rounded-full bg-fg px-5 py-2.5 text-xs font-semibold text-ink transition-colors duration-300 hover:bg-gold"
              >
                Start a project
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative flex size-10 items-center justify-center rounded-full border border-line md:hidden"
            >
              <span
                className={cn(
                  "absolute h-px w-4 bg-fg transition-transform duration-300",
                  open ? "rotate-45" : "-translate-y-[3.5px]",
                )}
              />
              <span
                className={cn(
                  "absolute h-px w-4 bg-fg transition-transform duration-300",
                  open ? "-rotate-45" : "translate-y-[3.5px]",
                )}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-night/95 pb-10 pt-28 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile" className="container-x">
              <ul className="space-y-2">
                {site.nav.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, delay: 0.06 + i * 0.06, ease: EASE }}
                  >
                    <a
                      href={`/#${item.id}`}
                      onClick={go(item.id)}
                      className="display flex items-baseline gap-4 py-2 text-4xl text-fg"
                    >
                      <span className="eyebrow !text-accent">0{i + 1}</span>
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="container-x flex items-center justify-between border-t border-line pt-6"
            >
              <span className="text-xs text-muted">{site.email}</span>
              <span className="eyebrow">{site.founded}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
