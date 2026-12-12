import type { Metadata } from "next";
import About from "@/components/About";
import PageShell from "@/components/PageShell";
import Story from "@/components/Story";

const title = "About | Vidhi Markana";
const description =
  "Vidhi Markana is an AI/ML Engineer at Dual Life Quant, building AI for genomics, healthcare and speech.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: "profile", title, description },
  twitter: { card: "summary", title, description },
};

export default function AboutPage() {
  return (
    <PageShell>
      <div className="bg-black pt-8">
        <About asPage />
      </div>
      <Story />
    </PageShell>
  );
}
