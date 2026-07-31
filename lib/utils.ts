export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Shared easing curves for the whole motion system. */
export const EASE = [0.16, 1, 0.3, 1] as const;
export const EASE_IO = [0.83, 0, 0.17, 1] as const;
