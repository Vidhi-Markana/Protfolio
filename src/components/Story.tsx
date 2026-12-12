"use client";

import { Fragment, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";

const story =
  "I studied computer engineering and built things along the way: a lamp that switches itself on, a canteen you can order from by phone, software that hears how people feel. At Picode Infotech I turned static websites into working applications. At Dual Life Quant I went from intern to AI/ML Engineer. Now I build AI for genomics, healthcare and speech.";
const words = story.split(" ");

const pages = [
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
];

function Word({ word, index, progress }: { word: string; index: number; progress: MotionValue<number> }) {
  const start = (index / words.length) * 0.88;
  const opacity = useTransform(progress, [start, start + 0.12], [0.16, 1]);
  return <motion.span style={{ opacity }}>{word}</motion.span>;
}

/** My path so far. The text holds still and lights up word by word as the visitor scrolls. */
export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <>
      <section ref={ref} className="relative h-[280vh] motion-reduce:h-auto" aria-label="My story">
        <div className="sticky top-0 flex h-screen items-center px-4 motion-reduce:static motion-reduce:h-auto motion-reduce:py-24 sm:px-8 md:px-12">
          <p className="mx-auto max-w-6xl font-display text-[clamp(1.55rem,min(4vw,6.2vh),3.5rem)] font-medium leading-[1.22] tracking-tight text-[#f1ede4]">
            {words.map((word, i) => (
              <Fragment key={i}>
                {reduced ? word : <Word word={word} index={i} progress={scrollYProgress} />}{" "}
              </Fragment>
            ))}
          </p>
        </div>
      </section>

      <nav aria-label="More about my work" className="px-4 pb-24 sm:px-8 sm:pb-32 md:px-12">
        <ul className="mx-auto max-w-6xl border-t border-white/10">
          {pages.map((p) => (
            <li key={p.href} className="border-b border-white/10">
              <Link href={p.href} className="group flex items-center justify-between py-7 sm:py-9">
                <span className="font-display text-4xl font-semibold tracking-tight text-white transition-transform duration-500 ease-out group-hover:translate-x-4 sm:text-6xl">
                  {p.label}
                </span>
                <ArrowRight className="h-7 w-7 text-neutral-500 transition-colors duration-300 group-hover:text-white" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
