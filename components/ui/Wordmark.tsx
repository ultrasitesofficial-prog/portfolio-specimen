import { cn } from "@/lib/utils";

/**
 * UltraSite lockup — kept in sync with `portfolio/brand/ultrasite-wordmark.svg`:
 * the big "U" doubles as the U in "Ultra" ("ltra" trails it) while "site"
 * nests inside the U's cup, so one mark spells "UltraSite". Draws in
 * currentColor; per the brand notes, the live text picks up this edition's
 * display font (Mona Sans here).
 */
export function Wordmark({
  className,
  title = "UltraSite",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 132 58"
      fill="none"
      role="img"
      aria-label={title}
      className={cn("h-8 w-auto", className)}
    >
      <path
        d="M11 6 L11 31 A20 20 0 0 0 51 31 L51 6"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="31"
        y="23"
        textAnchor="middle"
        fill="currentColor"
        style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "-0.3px" }}
      >
        site
      </text>
      <text
        x="56"
        y="51"
        fill="currentColor"
        style={{ fontSize: "43px", fontWeight: 800, letterSpacing: "-1.5px" }}
      >
        ltra
      </text>
    </svg>
  );
}

/** Compact icon form (drops "ltra") — `brand/ultrasite-icon.svg`. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 62 58"
      fill="none"
      role="img"
      aria-label="UltraSite"
      className={cn("h-8 w-auto", className)}
    >
      <path
        d="M11 6 L11 31 A20 20 0 0 0 51 31 L51 6"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="31"
        y="23"
        textAnchor="middle"
        fill="currentColor"
        style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "-0.3px" }}
      >
        site
      </text>
    </svg>
  );
}
