import type { Metadata, Viewport } from "next";
import "@fontsource-variable/mona-sans/wdth.css";
import "./globals.css";
import Providers from "@/components/providers/Providers";
import Preloader from "@/components/layout/Preloader";
import CursorFX from "@/components/layout/CursorFX";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.legalName,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "UltraSite",
    "web design studio",
    "web development studio",
    "creative development",
    "Beirut",
    "Next.js",
    "Mohamad Masri",
    "Khalil Badawi",
  ],
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.legalName,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.legalName,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0e1c",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  description: site.description,
  email: `mailto:${site.email}`,
  url: site.url,
  foundingDate: site.founded,
  founder: site.founders.map((f) => ({ "@type": "Person", name: f.name })),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Beirut",
    addressCountry: "LB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <a
            href="#main"
            className="sr-only z-[300] rounded-full bg-fg px-5 py-2.5 text-xs font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to content
          </a>
          <Preloader />
          <CursorFX />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
