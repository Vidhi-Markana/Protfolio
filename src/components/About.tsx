"use client";

import { Fragment, useRef, useState, useEffect } from "react";
import { motion, MotionConfig, useInView, useScroll, useTransform, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { usePageReady } from "@/lib/pageReady";

/* ── Animated stat counter ─────────────────────────────────────── */
function CountUp({ target, suffix = "" }: { target: number | string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });

  useEffect(() => {
    if (!inView || typeof target !== "number") return;
    let val = 0;
    const step = 16;
    const inc = (target / 700) * step;
    const timer = setInterval(() => {
      val += inc;
      if (val >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(val));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  if (typeof target === "string") return <span ref={ref}>{target}</span>;
  return <span ref={ref}>{count}{suffix}</span>;
}

const strengths = [
  { title: "Machine Learning", desc: "Predictive models for real-world data, including genomics." },
  { title: "Speech & Generative AI", desc: "Speech-to-text transcripts with AI-generated summaries." },
  { title: "Full-Stack Engineering", desc: "Databases, backends and web apps that put AI to work." },
];

const stats: { value: number | string; suffix?: string; label: string }[] = [
  { value: 3, label: "Internships in AI/ML and software" },
  { value: 10, suffix: "+", label: "Projects completed" },
  { value: "8.01", label: "CGPA, B.Tech Computer Engineering" },
];

const ease = [0.16, 1, 0.3, 1] as const;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease } },
};

/* ── Entrance: text loads in from the left, the picture arrives from the right ── */
const lead =
  "I'm Vidhi Markana, an AI/ML Engineer at Dual Life Quant. I turn complex data into AI that people can actually use.";

const leadWords: Variants = {
  hidden: {},
  show: { transition: { delayChildren: 0.25, staggerChildren: 0.045 } },
};
const wordFromLeft: Variants = {
  hidden: { opacity: 0, x: -90 },
  show: { opacity: 1, x: 0, transition: { duration: 1.2, ease } },
};
const headingFromLeft: Variants = {
  hidden: { x: "-105%" },
  show: { x: "0%", transition: { duration: 1.3, ease } },
};
// A soft-edged mask slides across, so the paragraph fills in from left to right
const wipeFromLeft: Variants = {
  hidden: { x: -50, maskPosition: "100% 0%" },
  show: {
    x: 0,
    maskPosition: "0% 0%",
    transition: { duration: 2, ease: [0.4, 0, 0.2, 1], delay: 0.9 },
  },
};
const buttonFromLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  show: { opacity: 1, x: 0, transition: { duration: 1, ease, delay: 1.7 } },
};
const pictureFromRight: Variants = {
  hidden: { opacity: 0, x: "65%", rotateY: -38, scale: 0.86 },
  show: {
    opacity: 1,
    x: "0%",
    rotateY: 0,
    scale: 1,
    transition: { duration: 1.9, ease, delay: 0.2 },
  },
};

/** `asPage`: used as the opening of /about, with the page's main heading. */
export default function About({ asPage = false }: { asPage?: boolean }) {
  const Heading = asPage ? "h1" : "h2";
  const ready = usePageReady();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <MotionConfig reducedMotion="user">
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 w-full overflow-hidden bg-black px-4 py-24 sm:px-8 sm:py-32 md:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <motion.div initial="hidden" whileInView={ready ? "show" : undefined} viewport={{ once: true, amount: 0.35 }}>
            <Heading className="overflow-hidden pb-2 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-7xl">
              <motion.span variants={headingFromLeft} className="block">
                Get to know <span className="text-gold">me</span>
              </motion.span>
            </Heading>

            <motion.p
              variants={leadWords}
              className="mt-8 max-w-xl text-balance font-display text-2xl leading-snug text-white sm:text-3xl"
            >
              {lead.split(" ").map((word, i) => (
                <Fragment key={i}>
                  <motion.span variants={wordFromLeft} className="inline-block">
                    {word}
                  </motion.span>{" "}
                </Fragment>
              ))}
            </motion.p>

            <motion.p
              variants={wipeFromLeft}
              className="mt-6 max-w-xl text-base leading-relaxed text-neutral-400 [mask-image:linear-gradient(to_right,#000_40%,transparent_60%)] [mask-size:250%_100%]"
            >
              My work runs from predictive genomics and hospital management systems to speech tools that
              transcribe conversations and summarise them automatically. I also build what surrounds the
              model, from the database to the interface, so an idea can become a working product.
            </motion.p>

            <motion.div variants={buttonFromLeft} className="mt-9 flex flex-wrap gap-3">
              {process.env.RESUME_URL && (
            <a
              href={process.env.RESUME_URL}
              target="_blank"
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors duration-300 hover:bg-[#f3c567]"
            >
              Download resume
              <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
              )}
              {!asPage && (
                <Link
                  href="/about"
                  className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-black"
                >
                  My story
                </Link>
              )}
            </motion.div>
          </motion.div>

          {/* The outer box stays still so it can detect when it is on screen */}
          <motion.div
            initial="hidden"
            whileInView={ready ? "show" : undefined}
            viewport={{ once: true, amount: 0.35 }}
            className="relative aspect-[4/3] w-full [perspective:1400px]"
          >
            <motion.div variants={pictureFromRight} className="absolute inset-0 will-change-transform">
            <motion.div style={{ y: imageY }} className="absolute inset-0 lg:-inset-x-8">
              <div className="absolute inset-0 bg-[radial-gradient(closest-side,rgba(243,197,103,0.17),transparent)]" />
              {/* screen blending drops the image's black backdrop, leaving only the figure */}
              <Image
                src="/assets/about.png"
                alt="Illustration of Vidhi working on a laptop at a desk"
                fill
                sizes="(max-width: 1024px) 95vw, 620px"
                className="object-contain mix-blend-screen"
                priority={asPage}
              />
            </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* What I do */}
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-20 grid gap-8 border-t border-white/10 pt-10 sm:mt-24 md:grid-cols-3 md:gap-12"
        >
          {strengths.map((s) => (
            <motion.li key={s.title} variants={rise}>
              <h3 className="font-display text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-neutral-400">{s.desc}</p>
            </motion.li>
          ))}
        </motion.ul>

        {/* Numbers */}
        <motion.dl
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-14 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-3 md:gap-12"
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={rise} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-sm text-neutral-400">{s.label}</dt>
              <dd className="text-gold font-display text-6xl font-light tabular-nums tracking-tight sm:text-7xl">
                <CountUp target={s.value} suffix={s.suffix} />
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
    </MotionConfig>
  );
}
