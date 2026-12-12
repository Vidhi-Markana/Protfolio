import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

// Only the projects in src/data/projects.ts exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.title} | Vidhi Markana`;
  return {
    title,
    description: project.desc,
    openGraph: { type: "article", title, description: project.desc },
    twitter: { card: "summary", title, description: project.desc },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  return <ProjectDetail project={projects[index]} next={projects[(index + 1) % projects.length]} />;
}
