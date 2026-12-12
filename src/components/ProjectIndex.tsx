"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ProjectVisual } from "./ProjectVisuals";
import { projects } from "@/data/projects";

const ease = [0.16, 1, 0.3, 1] as const;

/** List of titles; on wide screens the panel beside it plays the demo of the one pointed at. */
export default function ProjectIndex() {
  const [index, setIndex] = useState(0);
  const active = projects[index];

  return (
    <section className="px-4 pb-24 sm:px-8 sm:pb-32 md:px-12" aria-label="All projects">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1fr_1.05fr]">
        <ul className="border-t border-white/10">
          {projects.map((p, i) => (
            <li key={p.slug} className="border-b border-white/10">
              <Link
                href={`/projects/${p.slug}`}
                onPointerEnter={() => setIndex(i)}
                onFocus={() => setIndex(i)}
                className="group flex items-center justify-between gap-6 py-8"
              >
                <span className="transition-transform duration-500 ease-out group-hover:translate-x-3">
                  <span className="text-base" style={{ color: p.accent }}>
                    {p.category}
                  </span>
                  <span className="mt-1 block font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
                    {p.title}
                  </span>
                  <span className="mt-3 block text-base leading-relaxed text-neutral-400 lg:hidden">{p.desc}</span>
                </span>
                <ArrowRight className="h-6 w-6 shrink-0 text-neutral-500 transition-colors duration-300 group-hover:text-white" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <div className="sticky top-28 h-[min(560px,calc(100vh-150px))] min-h-[400px] overflow-hidden rounded-[36px]">
            <AnimatePresence initial={false}>
              <motion.div
                key={active.slug}
                className="grain absolute inset-0"
                style={{ background: `radial-gradient(110% 130% at 85% 0%, ${active.glow}, ${active.base} 70%)` }}
                initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ opacity: 0.99 }}
                transition={{ duration: 0.8, ease }}
              >
                <ProjectVisual slug={active.slug} accent={active.accent} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
