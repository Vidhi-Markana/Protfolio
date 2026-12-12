import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import ProjectIndex from "@/components/ProjectIndex";

const title = "Projects | Vidhi Markana";
const description = "AI, full-stack and IoT projects by Vidhi Markana, with a demo of how each one works.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: "website", title, description },
  twitter: { card: "summary", title, description },
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHero
        title="Projects"
        lead="Software that reads resumes, hears emotion, takes lunch orders and turns on the lights."
        tint="#143d35"
      />
      <ProjectIndex />
    </PageShell>
  );
}
