export const site = {
  name: "UltraSite",
  legalName: "UltraSite — Web Design & Development Studio",
  role: "Web Design & Development Studio",
  tagline: "Websites with the craft turned all the way up.",
  description:
    "UltraSite is a web design & development studio founded in 2026 by Mohamad Masri and Khalil Badawi. Design-led, performance-obsessed websites — built in Beirut, shipped worldwide.",
  founded: "2026",
  founders: [
    { name: "Mohamad Masri", role: "Co-founder — developer who designs" },
    { name: "Khalil Badawi", role: "Co-founder — designer who ships" },
  ],
  email: "mohamadmasri085@gmail.com",
  base: "Beirut, Lebanon · working worldwide",
  availability: "Booking founding clients",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ultrasite.dev",
  // TODO: replace with real profile URLs when they exist
  socials: [
    { label: "GitHub", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Email", href: "mailto:mohamadmasri085@gmail.com" },
  ],
  nav: [
    { id: "work", label: "Work" },
    { id: "services", label: "Services" },
    { id: "process", label: "Process" },
    { id: "studio", label: "Studio" },
    { id: "contact", label: "Contact" },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
