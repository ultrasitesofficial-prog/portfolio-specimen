import Link from "next/link";
import { ArrowLeft } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <section className="indigo-field flex min-h-[100svh] items-center">
      <div className="container-x py-32 text-center">
        <p className="mega text-[clamp(5rem,20vw,12rem)] text-fg">404</p>
        <h1 className="mt-4 text-2xl font-bold tracking-tight md:text-3xl">
          This page isn&apos;t in the specimen.
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-muted">
          The address doesn&apos;t match anything on this site.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-fg px-7 py-3.5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-gold"
        >
          <ArrowLeft className="size-4" />
          Back home
        </Link>
      </div>
    </section>
  );
}
