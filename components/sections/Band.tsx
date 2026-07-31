import Marquee from "@/components/ui/Marquee";

const ITEMS = [
  "UltraSite",
  "Web design",
  "Development",
  "Creative development",
  "Beirut",
  "Est. 2026",
];

/** Specimen ribbon between hero and work — repeated studio facts. */
export default function Band() {
  return (
    <div className="border-y border-line py-5" aria-hidden>
      <Marquee>
        {ITEMS.map((item) => (
          <span key={item} className="flex items-center gap-8 whitespace-nowrap pr-8">
            <span className="display text-2xl text-fg/90 md:text-3xl">{item}</span>
            <svg viewBox="0 0 24 24" className="size-4 text-gold" aria-hidden>
              <path
                d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4Z"
                fill="currentColor"
              />
            </svg>
          </span>
        ))}
      </Marquee>
    </div>
  );
}
