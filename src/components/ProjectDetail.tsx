"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import PageShell from "./PageShell";
import { ProjectVisual } from "./ProjectVisuals";
import type { Project } from "@/data/projects";
import { usePageReady } from "@/lib/pageReady";

const ease = [0.16, 1, 0.3, 1] as const;
const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease } },
};
const riseMasked: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1.1, ease } },
};
const inView = {
  variants: stagger,
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.25 },
} as const;

const headingClass = "font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl";

export default function ProjectDetail({ project, next }: { project: Project; next: Project }) {
  const { slug, title, category, overview, features, steps, tech, accent, glow, base, github, live } = project;
  const ready = usePageReady();

  return (
    <PageShell>
      {/* Opening */}
      <section
        className="grain grain-fade relative px-4 pb-16 pt-32 sm:px-8 sm:pt-40 md:px-12 lg:pb-24"
        style={{
          background: `linear-gradient(to bottom, transparent 55%, #09090b), radial-gradient(90% 110% at 85% 0%, ${glow}, ${base} 70%)`,
        }}
      >
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 lg:min-h-[560px] lg:grid-cols-[1fr_1.15fr]">
          <motion.div variants={stagger} initial="hidden" animate={ready ? "show" : "hidden"}>
            <motion.div variants={rise}>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 py-2.5 text-base text-white/75 transition-colors duration-300 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                All projects
              </Link>
            </motion.div>
            <h1 className="mt-10 overflow-hidden pb-2 font-display text-5xl font-semibold leading-none tracking-tight sm:text-7xl">
              <motion.span variants={riseMasked} className="block">
                {title}
              </motion.span>
            </h1>
            <motion.p variants={rise} className="mt-5 text-xl sm:text-2xl" style={{ color: accent }}>
              {category}
            </motion.p>
            {(live || github) && (
              <motion.div variants={rise} className="mt-9 flex flex-wrap gap-3">
                {live && (
                  <a
                    href={live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-opacity duration-300 hover:opacity-85"
                  >
                    Live demo <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
                  >
                    <Github className="h-4 w-4" /> View code
                  </a>
                )}
              </motion.div>
            )}
          </motion.div>

          <motion.div
            className="relative h-[400px] overflow-hidden rounded-[28px] border border-white/10 bg-black/25 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.16)] sm:h-[520px]"
            initial={{ opacity: 0, y: 70 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.3, ease, delay: 0.15 }}
          >
            <ProjectVisual slug={slug} accent={accent} />
          </motion.div>
        </div>
      </section>

      <div className="mx-auto box-content max-w-6xl px-4 sm:px-8 md:px-12">
        {/* Overview */}
        <motion.section {...inView} className="grid gap-8 py-16 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <motion.h2 variants={rise} className={headingClass}>
            Overview
          </motion.h2>
          <div className="space-y-6">
            {overview.map((paragraph, i) => (
              <motion.p
                key={paragraph}
                variants={rise}
                className={
                  i === 0
                    ? "font-display text-2xl leading-snug text-white sm:text-3xl"
                    : "max-w-2xl text-lg leading-relaxed text-neutral-300"
                }
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </motion.section>

        {/* How it works */}
        <motion.section {...inView} className="border-t border-white/10 py-16 sm:py-24">
          <motion.h2 variants={rise} className={headingClass}>
            How it works
          </motion.h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <motion.li key={step.title} variants={rise}>
                <span className="font-display text-6xl font-light leading-none" style={{ color: accent }}>
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-neutral-400">{step.desc}</p>
              </motion.li>
            ))}
          </ol>
        </motion.section>

        {/* Features */}
        <motion.section
          {...inView}
          className="grid gap-8 border-t border-white/10 py-16 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-16"
        >
          <motion.h2 variants={rise} className={headingClass}>
            Key features
          </motion.h2>
          <ul className="space-y-8">
            {features.map((feature) => (
              <motion.li key={feature.title} variants={rise}>
                <h3 className="font-display text-2xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 max-w-2xl text-lg leading-relaxed text-neutral-400">{feature.desc}</p>
              </motion.li>
            ))}
          </ul>
        </motion.section>

        {/* Tech */}
        <motion.section
          {...inView}
          className="grid gap-8 border-t border-white/10 py-16 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-16"
        >
          <motion.h2 variants={rise} className={headingClass}>
            Built with
          </motion.h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {tech.map((t) => (
              <motion.li key={t} variants={rise} className="font-display text-2xl text-neutral-200 sm:text-3xl">
                {t}
              </motion.li>
            ))}
          </ul>
        </motion.section>
      </div>

      {/* Next project */}
      <div className="mx-auto box-content max-w-6xl px-4 pb-20 sm:px-8 sm:pb-28 md:px-12">
        <Link
          href={`/projects/${next.slug}`}
          className="grain group relative flex flex-col gap-8 overflow-hidden rounded-[28px] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] sm:flex-row sm:items-end sm:justify-between sm:p-12 lg:rounded-[36px] lg:p-16"
          style={{ background: `radial-gradient(110% 160% at 85% 0%, ${next.glow}, ${next.base} 70%)` }}
        >
          <span>
            <span className="text-base" style={{ color: next.accent }}>
              Next project
            </span>
            <span className="mt-4 block font-display text-4xl font-semibold leading-none tracking-tight text-white sm:text-6xl">
              {next.title}
            </span>
          </span>
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-500 ease-out group-hover:translate-x-2">
            <ArrowRight className="h-6 w-6" />
          </span>
        </Link>
      </div>
    </PageShell>
  );
}
