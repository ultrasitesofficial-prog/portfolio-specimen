<p align="center"><img src="preview.png" alt="Ultra Sites - Specimen Edition" width="100%"></p>

# UltraSite â€” Specimen Edition

The type-specimen edition of UltraSite's portfolio suite: a web design &
development studio founded in 2026 by Mohamad Masri and Khalil Badawi.
Built with Next.js 15, TypeScript, Tailwind CSS v4, Motion, and Lenis.
Typography is Mona Sans variable (weight + width axes), self-hosted via
Fontsource under the SIL Open Font License.

Design language: deep indigo fields, off-white type, lavender body copy,
periwinkle accent, one gold spark â€” flat poster color, hairline rules, and
the typeface's own variable axes doing the animation work.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Where to edit content

| What | File |
| --- | --- |
| Studio identity, founders, email, nav | `lib/site.ts` |
| Case files (the four editions) | `lib/editions.ts` |
| Services | `components/sections/Services.tsx` |
| Process phases | `components/sections/Process.tsx` |
| Studio principles & facts | `components/sections/Studio.tsx` |
| Founder letters | `components/sections/Voices.tsx` |
| FAQ | `components/sections/Faq.tsx` |
| Contact details | `components/sections/Contact.tsx` |

## Honest-content notes

- The studio has **no client work yet** and the copy says so. Case files
  are the four in-house editions; Voices are founder letters, not client
  quotes. Replace them with real client words when the first projects ship.
- Social links in `lib/site.ts` are `#` placeholders.
- The contact form validates and simulates a send â€” wire `onSubmit` in
  `components/sections/Contact.tsx` to an API route or form service.
- Set `NEXT_PUBLIC_SITE_URL` (or edit `lib/site.ts`) when the real domain
  replaces `https://ultrasite.dev`.

## Architecture notes

- `components/providers/Providers.tsx` â€” Lenis smooth scroll + "app ready"
  intro state + `MotionConfig reducedMotion="user"`.
- `components/ui/Wordmark.tsx` â€” the UltraSite lockup ("site" nested in the
  U's cup, "ltra" trailing) in `currentColor`; compact `Logo` icon form.
- `components/ui/EditionVisual.tsx` â€” flat SVG poster art per edition; the
  site ships no raster images.
- Motion system: one easing curve (`EASE` in `lib/utils.ts`), masked text
  reveals, a scroll-linked variable-width hero, marquee band, magnetic
  buttons, cursor with labels. Reduced motion is respected globally.
- GSAP and Three.js are intentionally omitted in this edition; the
  Storytelling Edition covers that ground.

