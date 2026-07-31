"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Mode = "default" | "hover" | "label";

const INTERACTIVE =
  'a, button, [role="button"], input, textarea, select, label, summary';

/**
 * Custom cursor: instant dot + interpolated ring. Grows over interactive
 * elements and shows a label over elements with [data-cursor].
 * Disabled for touch devices and reduced-motion users.
 */
export default function CursorFX() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    setEnabled(true);
    document.documentElement.classList.add("cursor-fx");

    let mx = innerWidth / 2;
    let my = innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;
    let shown = false;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!shown) {
        shown = true;
        rx = mx;
        ry = my;
        setVisible(true);
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }
    };

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const labelled = target.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        setMode("label");
        setLabel(labelled.dataset.cursor ?? "");
        return;
      }
      setLabel("");
      setMode(target.closest(INTERACTIVE) ? "hover" : "default");
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("cursor-fx");
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  if (!enabled) return null;

  const ringSize = mode === "label" ? 78 : mode === "hover" ? 54 : 36;

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-0 z-[120] transition-opacity duration-300",
        visible ? "opacity-100" : "opacity-0",
      )}
    >
      <div ref={dotRef} className="absolute left-0 top-0 will-change-transform">
        <div
          className={cn(
            "-ml-[3px] -mt-[3px] size-1.5 rounded-full bg-white mix-blend-difference transition-[transform,opacity] duration-300",
            mode === "label" && "opacity-0",
            pressed && "scale-50",
          )}
        />
      </div>
      <div ref={ringRef} className="absolute left-0 top-0 will-change-transform">
        <div
          style={{
            width: ringSize,
            height: ringSize,
            marginLeft: -ringSize / 2,
            marginTop: -ringSize / 2,
          }}
          className={cn(
            "flex items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color,transform] duration-300 ease-out",
            mode === "label"
              ? "border-transparent bg-fg text-[10px] font-bold uppercase tracking-[0.14em] text-ink"
              : "border-white/50 mix-blend-difference",
            mode === "hover" && "bg-white/10",
            pressed && "scale-90",
          )}
        >
          {mode === "label" ? label : null}
        </div>
      </div>
    </div>
  );
}
