import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import SkillsExplorer from "@/components/SkillsExplorer";

const title = "Skills | Vidhi Markana";
const description =
  "The AI, backend, frontend, data and hardware skills Vidhi Markana works with, and where each was used.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: "website", title, description },
  twitter: { card: "summary", title, description },
};

export default function SkillsPage() {
  return (
    <PageShell>
      <PageHero title="Skills" lead="Pick a skill to see where I've used it." tint="#1d3346" />
      <SkillsExplorer />
    </PageShell>
  );
}
