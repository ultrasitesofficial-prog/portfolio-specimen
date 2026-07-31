import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Infinite horizontal marquee. Pauses on hover; falls back to a static
 * wrapped row when the user prefers reduced motion.
 */
export default function Marquee({
  children,
  reverse = false,
  className,
}: {
  children: ReactNode;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("group edge-fade-x flex overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max shrink-0",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          "group-hover:[animation-play-state:paused]",
          "motion-reduce:w-full motion-reduce:animate-none",
        )}
      >
        <div className="flex items-center gap-4 pr-4 motion-reduce:flex-wrap">
          {children}
        </div>
        <div
          aria-hidden
          className="flex items-center gap-4 pr-4 motion-reduce:hidden"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
