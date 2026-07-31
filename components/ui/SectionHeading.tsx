"use client";

import type { ReactNode } from "react";
import { Reveal, WordReveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

/**
 * Specimen-table section opener: a hairline rule with the section's
 * index and label at either end, then a large masked headline.
 */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-14 md:mb-20", className)}>
      <Reveal y={10} className="border-t border-line pt-4">
        <div className="flex items-baseline justify-between">
          <span className="eyebrow text-accent">{index}</span>
          <span className="eyebrow">{eyebrow}</span>
        </div>
      </Reveal>
      <h2 className="display mt-8 max-w-3xl text-[2.1rem] leading-[1.04] sm:text-5xl lg:text-[3.5rem]">
        <WordReveal text={title} delay={0.08} />
      </h2>
      {description && (
        <Reveal
          delay={0.22}
          y={16}
          className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
        >
          {description}
        </Reveal>
      )}
    </div>
  );
}
