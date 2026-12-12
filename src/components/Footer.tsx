"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import NameSignature from "./NameSignature";

const explore = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

const connect = [
  { label: "LinkedIn", href: "https://linkedin.com/in/vidhi-markana" },
  { label: "GitHub", href: "https://github.com/Vidhi-Markana" },
  { label: "Instagram", href: "https://www.instagram.com/vidhu_markana06" },
];

const linkClass = "text-base text-neutral-300 transition-colors duration-300 hover:text-[#f3c567]";

export default function Footer() {
  const pathname = usePathname();

  return (
    <footer className="relative z-10 w-full overflow-hidden border-t border-white/10 bg-black px-4 pb-8 pt-16 sm:px-8 sm:pt-20 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-[2fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <p className="max-w-sm font-display text-2xl leading-snug text-white sm:text-3xl">
              AI/ML Engineer <br /> at Dual Life Quant
            </p>
            <a
              href="mailto:vidhimarkana@gmail.com"
              className="mt-5 inline-block text-base text-[#f3c567] underline decoration-[#f3c567]/40 underline-offset-8 transition-colors duration-300 hover:decoration-[#f3c567]"
            >
              vidhimarkana@gmail.com
            </a>
          </div>

          <nav aria-label="Footer">
            <h2 className="mb-4 text-sm text-neutral-400">Explore</h2>
            <ul className="space-y-3">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-sm text-neutral-400">Connect</h2>
            <ul className="space-y-3">
              {connect.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* Margin to margin, wider than the text column */}
      <NameSignature />

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8">
          <p className="text-sm text-neutral-400">© {new Date().getFullYear()} Vidhi Markana</p>
          <Link
            href={pathname}
            className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm text-white transition-colors duration-300 hover:bg-white hover:text-black"
          >
            Back to top <ArrowUp className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
