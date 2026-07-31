"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { useScrollTo } from "@/components/providers/Providers";
import { cn } from "@/lib/utils";
import Magnetic from "./Magnetic";
import { ArrowUpRight } from "./icons";

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  icon = true,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  icon?: boolean;
  className?: string;
}) {
  const scrollTo = useScrollTo();
  const isHash = href.startsWith("#");

  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,border-color,color,transform] duration-300",
    size === "md" ? "px-7 py-3.5 text-sm" : "px-5 py-2.5 text-xs",
    variant === "primary"
      ? "bg-fg text-ink hover:bg-gold"
      : "border border-line-strong text-fg hover:border-white/45 hover:bg-white/5",
    className,
  );

  const onHashClick = (e: MouseEvent) => {
    e.preventDefault();
    scrollTo(href);
  };

  const inner = (
    <>
      {children}
      {icon && (
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  return (
    <Magnetic>
      {isHash ? (
        <a href={href} onClick={onHashClick} className={classes}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={classes}>
          {inner}
        </Link>
      )}
    </Magnetic>
  );
}
