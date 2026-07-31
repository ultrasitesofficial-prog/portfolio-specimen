import type { Edition, EditionKind } from "@/lib/editions";
import { cn } from "@/lib/utils";

/**
 * Flat poster art for each edition — original vector compositions in the
 * edition's own palette. Print energy: solid fills, hairlines, big type.
 * Deterministic and SSR-safe (no randomness).
 */

type Poster = Edition["poster"];

interface Art {
  poster: Poster;
  variant: "cover" | "alt";
}

function LightArt({ poster, variant }: Art) {
  const { ink, accent } = poster;
  if (variant === "alt") {
    return (
      <g>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={90 + i * 220} y="120" width="180" height="120" rx="60" fill="none" stroke={ink} strokeWidth="3" opacity={0.85 - i * 0.2} />
        ))}
        <rect x="90" y="280" width="400" height="96" rx="48" fill={ink} />
        <text x="130" y="342" fill={poster.bg} style={{ fontSize: "44px", fontWeight: 750, letterSpacing: "-0.01em" }}>modular studio</text>
        <circle cx="580" cy="328" r="34" fill="#F2CF63" />
        <rect x="90" y="404" width="240" height="14" rx="7" fill={accent} />
        <rect x="346" y="404" width="120" height="14" rx="7" fill={ink} opacity="0.25" />
      </g>
    );
  }
  return (
    <g>
      <text x="88" y="218" fill={ink} style={{ fontSize: "150px", fontWeight: 800, letterSpacing: "-0.02em" }}>Ultra</text>
      <text x="88" y="352" fill={ink} style={{ fontSize: "150px", fontWeight: 800, letterSpacing: "-0.02em" }}>Site</text>
      <circle cx="560" cy="310" r="42" fill="none" stroke={accent} strokeWidth="4" />
      <circle cx="640" cy="130" r="16" fill="#F2CF63" />
      <rect x="88" y="396" width="380" height="42" rx="21" fill="none" stroke={ink} strokeWidth="2.5" />
      <rect x="100" y="408" width="180" height="18" rx="9" fill={accent} opacity="0.9" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={520 + i * 40} y="404" width="26" height="26" rx="13" fill={ink} opacity={0.16 + i * 0.14} />
      ))}
    </g>
  );
}

function DarkArt({ poster, variant }: Art) {
  const { ink, accent } = poster;
  if (variant === "alt") {
    return (
      <g>
        <rect x="100" y="100" width="600" height="300" rx="8" fill="none" stroke={ink} strokeWidth="2" opacity="0.5" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="130" y={140 + i * 62} width={i % 2 ? 250 : 330} height="12" rx="6" fill={ink} opacity="0.55" />
            <rect x="530" y={140 + i * 62} width="140" height="12" rx="6" fill={i === 1 ? accent : ink} opacity={i === 1 ? 1 : 0.25} />
          </g>
        ))}
        <line x1="100" y1="360" x2="700" y2="360" stroke={accent} strokeWidth="3" />
        <text x="130" y="390" fill={ink} style={{ fontSize: "16px", fontWeight: 600, letterSpacing: "0.28em" }} opacity="0.8">DOSSIER — 02</text>
      </g>
    );
  }
  return (
    <g>
      <text x="88" y="200" fill={ink} style={{ fontSize: "118px", fontWeight: 780, letterSpacing: "-0.015em" }}>Dossier</text>
      <line x1="90" y1="238" x2="710" y2="238" stroke={ink} strokeWidth="1.5" opacity="0.4" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="90" y={266 + i * 44} width={i === 1 ? 300 : 380} height="11" rx="5.5" fill={ink} opacity="0.5" />
          <rect x={i === 1 ? 410 : 490} y={266 + i * 44} width="80" height="11" rx="5.5" fill={ink} opacity="0.22" />
        </g>
      ))}
      <circle cx="622" cy="322" r="58" fill="none" stroke={accent} strokeWidth="3" />
      <text x="622" y="316" textAnchor="middle" fill={accent} style={{ fontSize: "26px", fontWeight: 800 }}>U</text>
      <text x="622" y="342" textAnchor="middle" fill={accent} style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.22em" }}>EST 2026</text>
      <rect x="90" y="420" width="180" height="14" rx="7" fill={accent} />
    </g>
  );
}

function StoryArt({ poster, variant }: Art) {
  const { ink, accent } = poster;
  if (variant === "alt") {
    return (
      <g>
        <path d="M 120 360 Q 260 180 400 250 T 680 160" fill="none" stroke={ink} strokeWidth="2.5" strokeDasharray="2 14" strokeLinecap="round" opacity="0.7" />
        {[[120, 360], [400, 250], [680, 160]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="26" fill={poster.bg} stroke={i === 1 ? accent : ink} strokeWidth="3" />
            <text x={x} y={y + 7} textAnchor="middle" fill={i === 1 ? accent : ink} style={{ fontSize: "20px", fontWeight: 750 }}>{i + 1}</text>
          </g>
        ))}
        <ellipse cx="230" cy="430" rx="46" ry="38" fill={ink} />
        <circle cx="216" cy="424" r="5.5" fill={poster.bg} />
        <circle cx="244" cy="424" r="5.5" fill={poster.bg} />
        <path d="M 222 442 Q 230 448 238 442" fill="none" stroke={poster.bg} strokeWidth="3" strokeLinecap="round" />
        <path d="M 640 300 l 6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6 Z" fill={accent} />
      </g>
    );
  }
  return (
    <g>
      <ellipse cx="250" cy="330" rx="110" ry="96" fill={ink} />
      <circle cx="215" cy="312" r="13" fill={poster.bg} />
      <circle cx="285" cy="312" r="13" fill={poster.bg} />
      <circle cx="219" cy="316" r="5" fill={ink} />
      <circle cx="289" cy="316" r="5" fill={ink} />
      <path d="M 228 362 Q 250 378 272 362" fill="none" stroke={poster.bg} strokeWidth="5" strokeLinecap="round" />
      <path d="M 250 234 q -8 -26 12 -38" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      <g>
        <rect x="380" y="120" width="300" height="132" rx="28" fill={poster.bg} stroke={ink} strokeWidth="3" />
        <path d="M 420 252 l -18 34 44 -24 Z" fill={poster.bg} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        <rect x="412" y="152" width="220" height="13" rx="6.5" fill={ink} opacity="0.85" />
        <rect x="412" y="180" width="170" height="13" rx="6.5" fill={ink} opacity="0.5" />
        <rect x="412" y="208" width="120" height="13" rx="6.5" fill={accent} />
      </g>
      <path d="M 600 330 l 7 16 16 7 -16 7 -7 16 -7 -16 -16 -7 16 -7 Z" fill={accent} />
      <path d="M 660 420 l 5 11 11 5 -11 5 -5 11 -5 -11 -11 -5 11 -5 Z" fill={poster.bg} opacity="0.7" />
    </g>
  );
}

function SpecimenArt({ poster, variant }: Art) {
  const { ink, accent } = poster;
  if (variant === "alt") {
    return (
      <g>
        {["U", "L", "T", "R", "A", "S", "I", "T", "E", "→"].map((ch, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          return (
            <g key={i}>
              <rect x={70 + col * 132} y={104 + row * 148} width="132" height="148" fill="none" stroke={ink} strokeWidth="1.5" opacity="0.35" />
              <text x={136 + col * 132} y={200 + row * 148} textAnchor="middle" fill={ink} style={{ fontSize: "64px", fontWeight: 700 }}>{ch}</text>
            </g>
          );
        })}
      </g>
    );
  }
  return (
    <g>
      <text x="88" y="330" fill={ink} style={{ fontSize: "260px", fontWeight: 850, letterSpacing: "-0.03em" }}>Aa</text>
      <text x="470" y="150" fill={ink} style={{ fontSize: "20px", fontWeight: 650, letterSpacing: "0.24em" }}>WGHT</text>
      <rect x="470" y="170" width="220" height="6" rx="3" fill={ink} opacity="0.25" />
      <rect x="470" y="170" width="150" height="6" rx="3" fill={ink} />
      <circle cx="620" cy="173" r="13" fill={accent} />
      <text x="470" y="240" fill={ink} style={{ fontSize: "20px", fontWeight: 650, letterSpacing: "0.24em" }}>WDTH</text>
      <rect x="470" y="260" width="220" height="6" rx="3" fill={ink} opacity="0.25" />
      <rect x="470" y="260" width="96" height="6" rx="3" fill={ink} />
      <circle cx="566" cy="263" r="13" fill={accent} />
      <line x1="88" y1="392" x2="710" y2="392" stroke={ink} strokeWidth="2" />
      <text x="88" y="432" fill={ink} style={{ fontSize: "17px", fontWeight: 600, letterSpacing: "0.3em" }}>ONE TYPEFACE — TWO AXES — EST 2026</text>
    </g>
  );
}

const ART: Record<EditionKind, (a: Art) => React.ReactElement> = {
  light: LightArt,
  dark: DarkArt,
  story: StoryArt,
  specimen: SpecimenArt,
};

export default function EditionVisual({
  kind,
  poster,
  variant = "cover",
  className,
}: {
  kind: EditionKind;
  poster: Poster;
  variant?: "cover" | "alt";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className={cn("h-full w-full", className)}
      role="img"
      aria-label={`${kind} edition poster`}
    >
      <rect width="800" height="500" fill={poster.bg} />
      {ART[kind]({ poster, variant })}
    </svg>
  );
}
