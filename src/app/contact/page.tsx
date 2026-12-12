import type { Metadata } from "next";
import Contact from "@/components/Contact";
import PageShell from "@/components/PageShell";

const title = "Contact | Vidhi Markana";
const description = "Get in touch with Vidhi Markana, AI/ML Engineer at Dual Life Quant.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: "website", title, description },
  twitter: { card: "summary", title, description },
};

export default function ContactPage() {
  return (
    <PageShell>
      <div className="bg-[radial-gradient(70%_80%_at_85%_0%,#33260d,#09090b_75%)] pt-14 sm:pt-16">
        <Contact asPage />
      </div>
    </PageShell>
  );
}
