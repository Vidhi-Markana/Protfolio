import type { Metadata } from "next";
import ExperienceDetail from "@/components/ExperienceDetail";
import PageShell from "@/components/PageShell";

const title = "Experience | Vidhi Markana";
const description =
  "Vidhi Markana's work as an AI/ML Engineer at Dual Life Quant, plus earlier internships, education and training.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: "profile", title, description },
  twitter: { card: "summary", title, description },
};

export default function ExperiencePage() {
  return (
    <PageShell>
      <ExperienceDetail />
    </PageShell>
  );
}
