"use client";

import { useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { ProjectVisual } from "./ProjectVisuals";
import { projects, type Project } from "@/data/projects";

/* Must match the .project-card media query in globals.css */
const STACK_QUERY =
  "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

function subscribeToStack(callback: () => void) {
  const mq = window.matchMedia(STACK_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function useStacked() {
  return useSyncExternalStore(
    subscribeToStack,
    () => window.matchMedia(STACK_QUERY).matches,
    () => false
  );
}

const ease = [0.16, 1, 0.3, 1] as const;
const outlineButton =
  "flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black";
const spring = { stiffness: 90, damping: 20, mass: 0.6 };

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease } },
};
const riseMasked: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1.1, ease } },
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { slug, title, category, desc, tech, accent, glow, base, flat, github, live } = project;
  const stacked = useStacked();
  const endRef = useRef<HTMLDivElement>(null);

  // endRef sits in normal flow just after this card, so its trip up the screen
  // is the time the next card takes to slide over this one.
  const { scrollYProgress } = useScroll({ target: endRef, offset: ["start end", "start start"] });
  const depth = projects.length - 1 - index;
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - depth * 0.03]);
  const dim = useTransform(scrollYProgress, [0.25, 1], [0, depth ? 0.6 : 0]);

  // Cursor position within the card, 0 → 1: moves a soft light and tilts the demo.
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);
  const rotateY = useTransform(sx, [0, 1], [-7, 7]);
  const rotateX = useTransform(sy, [0, 1], [6, -6]);
  const lightX = useTransform(sx, [0, 1], ["0%", "100%"]);
  const lightY = useTransform(sy, [0, 1], ["0%", "100%"]);
  const light = useMotionTemplate`radial-gradient(520px circle at ${lightX} ${lightY}, ${accent}1f, transparent 70%)`;

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!stacked || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <>
      <div className="project-card" style={{ "--i": index } as React.CSSProperties}>
        <motion.article
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
          style={{
            scale: stacked ? scale : 1,
            background: `radial-gradient(110% 130% at 85% 0%, ${glow}, ${base} 68%)`,
          }}
          className="grain relative grid h-full origin-top will-change-transform overflow-hidden rounded-[28px] shadow-[0_-24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.16)] lg:grid-cols-[1fr_1.25fr] lg:rounded-[36px]"
        >
          {stacked && <motion.div style={{ background: light }} className="pointer-events-none absolute inset-0" />}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="relative flex flex-col justify-between gap-8 p-7 pb-2 sm:p-11 sm:pb-2 lg:p-14"
          >
            <motion.p variants={rise} className="text-base" style={{ color: accent }}>
              {category}
            </motion.p>

            <div>
              <h3 className="overflow-hidden pb-2 font-display text-5xl font-semibold leading-none tracking-tight text-white sm:text-6xl xl:text-7xl">
                <motion.span variants={riseMasked} className="block">
                  {title}
                </motion.span>
              </h3>
              <motion.p
                variants={rise}
                className="mt-5 max-w-md text-base leading-relaxed text-white/80 sm:text-lg"
              >
                {desc}
              </motion.p>
              <motion.p variants={rise} className="mt-5 max-w-md text-sm leading-relaxed text-white/60">
                Built with {tech.join(", ")}
              </motion.p>
              <motion.div variants={rise} className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`/projects/${slug}`}
                  aria-label={`View more about ${title}`}
                  className="group flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-opacity duration-300 hover:opacity-85"
                >
                  View more
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                {live && (
                  <a href={live} target="_blank" rel="noopener noreferrer" className={outlineButton}>
                    Live demo <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                {github && (
                  <a href={github} target="_blank" rel="noopener noreferrer" className={outlineButton}>
                    <Github className="h-4 w-4" /> View code
                  </a>
                )}
              </motion.div>
            </div>
          </motion.div>

          <div className="relative h-[400px] [perspective:1400px] sm:h-[480px] lg:h-auto">
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.3, ease }}
              style={flat ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
            >
              <ProjectVisual slug={slug} accent={accent} />
            </motion.div>
          </div>

          {stacked && (
            <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-10 bg-black" />
          )}
        </motion.article>
      </div>
      <div ref={endRef} aria-hidden="true" />
    </>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative w-full px-4 py-24 sm:px-8 sm:py-32 md:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="mx-auto mb-14 flex max-w-6xl flex-col gap-6 sm:mb-20 lg:flex-row lg:items-end lg:justify-between"
        >
          <h2 className="overflow-hidden pb-2 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-7xl">
            <motion.span variants={riseMasked} className="block">
              Projects I&apos;ve <span className="text-gold">built</span>
            </motion.span>
          </h2>
          <motion.p variants={rise} className="max-w-sm text-base leading-relaxed text-neutral-400">
            From language models to embedded hardware, with a small demo of how each one works.
          </motion.p>
        </motion.div>

        <div>
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/projects"
            className="group flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-opacity duration-300 hover:opacity-85"
          >
            All projects
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <a
            href="https://github.com/Vidhi-Markana"
            target="_blank"
            rel="noopener noreferrer"
            className={outlineButton}
          >
            <Github className="h-4 w-4" /> More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
