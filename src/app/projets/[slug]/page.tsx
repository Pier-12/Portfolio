import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { missions } from "@/data/missions";
import CaseStudy from "@/components/CaseStudy";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return missions.map((mission) => ({ slug: mission.slug }));
}

// Les métadonnées sont générées au build : elles restent en français
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const mission = missions.find((item) => item.slug === slug);
  if (!mission) return {};

  return {
    title: `${mission.title.fr} — Étude de cas · Pierre Peschard`,
    description: mission.objective.fr,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = missions.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const mission = missions[index];
  const next = missions[(index + 1) % missions.length];

  return (
    <CaseStudy
      mission={mission}
      next={{ slug: next.slug, number: next.number, title: next.title }}
    />
  );
}
