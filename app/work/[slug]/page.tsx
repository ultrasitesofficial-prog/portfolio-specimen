import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/project/CaseStudy";
import { editions, getEdition, getNextEdition } from "@/lib/editions";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return editions.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const edition = getEdition(slug);
  if (!edition) return {};
  return {
    title: `${edition.title} — Case file`,
    description: edition.summary,
    openGraph: {
      title: `${edition.title} — Case file`,
      description: edition.summary,
      url: `/work/${edition.slug}`,
    },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const edition = getEdition(slug);
  if (!edition) notFound();
  return <CaseStudy edition={edition} next={getNextEdition(slug)} />;
}
