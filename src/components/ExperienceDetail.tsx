"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PageHero from "./PageHero";
import TimelineList from "./TimelineList";
import { education, focusAreas, work } from "@/data/experience";

const ease = [0.16, 1, 0.3, 1] as const;
const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease } },
};

const headingClass = "font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl";

export default function ExperienceDetail() {
  return (
    <>
      <PageHero
        title="Experience"
        lead="I started by making static websites dynamic. Today I build AI for genomics, healthcare and speech."
        tint="#3d2d10"
      />

      <div className="mx-auto box-content max-w-6xl px-4 sm:px-8 md:px-12">
        <section className="pb-24 pt-8 sm:pb-32" aria-label="Work">
          <TimelineList items={work} detailed />
        </section>

        <section className="border-t border-white/10 py-20 sm:py-28">
          <h2 className={`${headingClass} max-w-3xl text-balance`}>What I work on at Dual Life Quant</h2>
          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
          >
            {focusAreas.map((area) => (
              <motion.li key={area.title} variants={rise}>
                <h3 className="font-display text-2xl font-semibold text-white">{area.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-neutral-400">{area.desc}</p>
              </motion.li>
            ))}
          </motion.ul>
        </section>

        <section className="border-t border-white/10 py-20 sm:py-28">
          <h2 className={`${headingClass} mb-16`}>Education and training</h2>
          <TimelineList items={education} detailed />
        </section>

        <section className="flex flex-col items-start gap-8 border-t border-white/10 py-20 sm:flex-row sm:items-center sm:justify-between sm:py-28">
          <h2 className={headingClass}>See what I&apos;ve built</h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="group flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-opacity duration-300 hover:opacity-85"
            >
              View projects
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-black"
            >
              Contact me
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
