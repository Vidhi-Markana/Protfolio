"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import { Code2, BrainCircuit, Lightbulb, Download } from "lucide-react";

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

/* ── Skill items config ───────────────────────────────────────── */
const skillItems = [
  {
    icon: <Code2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />,
    bg: "from-violet-600 to-violet-800",
    title: "Web Development",
    desc: "Creating responsive and user-friendly web applications.",
  },
  {
    icon: <BrainCircuit className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />,
    bg: "from-sky-600 to-sky-800",
    title: "IoT Solutions",
    desc: "Building smart embedded systems and sensor controllers.",
  },
  {
    icon: <Lightbulb className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />,
    bg: "from-emerald-600 to-emerald-800",
    title: "Data & AI Engineering",
    desc: "Managing intelligent pipelines and ML models.",
  },
];

/* ── Bottom stats config ──────────────────────────────────────── */
const stats = [
  { icon: "🎓", label: "Education",   value: "B.Tech CSE",  sub: "PSE (8.01 CGPA)" },
  { icon: "🚀", label: "Projects",    value: 10,            sub: "Completed", suffix: "+" },
  { icon: "💼", label: "Experience",  value: "6+",          sub: "Months Exp", suffix: "m" },
  { icon: "🏆", label: "Specialization", value: 4,          sub: "Core Areas", suffix: "+" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-40px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftXRaw = useTransform(scrollYProgress, [0, 0.4], [-40, 0]);
  const leftX = useSpring(leftXRaw, { stiffness: 90, damping: 20 });

  const rightXRaw = useTransform(scrollYProgress, [0, 0.4], [40, 0]);
  const rightX = useSpring(rightXRaw, { stiffness: 90, damping: 20 });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.35], [0, 1]);

  const statsYRaw = useTransform(scrollYProgress, [0.1, 0.45], [25, 0]);
  const statsY = useSpring(statsYRaw, { stiffness: 90, damping: 20 });
  const statsOpacity = useTransform(scrollYProgress, [0.1, 0.38], [0, 1]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 w-full min-h-screen py-14 xs:py-16 sm:py-20 lg:py-24 px-3.5 xs:px-4 sm:px-8 md:px-14 lg:px-20 overflow-hidden select-none bg-black flex flex-col justify-between"
    >
      {/* Background ambient glow */}
      <div className="absolute top-1/4 right-10 w-[240px] h-[240px] sm:w-[350px] sm:h-[350px] rounded-full bg-violet-600/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] rounded-full bg-amber-500/5 blur-[90px] pointer-events-none" />

      {/* ── Top Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-1 text-center mb-6 sm:mb-12"
      >
        <div className="flex items-center gap-2">
          <div className="h-px w-6 sm:w-8 bg-neutral-800" />
          <span className="text-[8.5px] xs:text-[9px] sm:text-[10px] font-mono tracking-[0.3em] text-neutral-500 uppercase">About Me</span>
          <div className="h-px w-6 sm:w-8 bg-neutral-800" />
        </div>
        <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white">
          Get To Know <span className="text-amber-400">Me</span>
        </h2>
        <div className="w-8 h-0.5 bg-amber-500 rounded-full mt-1.5" />
      </motion.div>

      {/* ── Main Content Grid ── */}
      <div className="flex-1 flex items-center py-2 sm:py-6">
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">

          {/* Left Column: Information Card */}
          <motion.div
            style={{ x: leftX, opacity: contentOpacity }}
            className="lg:col-span-6 flex flex-col gap-4"
          >
            <div className="bg-neutral-900/30 border border-neutral-800/60 rounded-2xl p-4 xs:p-5 sm:p-6 backdrop-blur-md flex flex-col gap-3.5 sm:gap-4">
              <div>
                <p className="text-neutral-500 text-[8.5px] xs:text-[9px] sm:text-[10px] font-mono mb-0.5 uppercase tracking-wider">Hi, I&apos;m</p>
                <h3 className="text-xl xs:text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
                  Vidhi Markana <span className="inline-block animate-bounce">👋</span>
                </h3>
                <span className="inline-block text-[8.5px] xs:text-[9px] sm:text-[10px] font-mono px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400/90 tracking-wider mt-1.5">
                  B.Tech CSE · Final Year Student
                </span>
              </div>

              <p className="text-neutral-300 text-[11px] xs:text-xs sm:text-[13px] leading-relaxed">
                I am a dedicated Computer Engineering student with a passion for creating innovative solutions. 
                My expertise spans Web Development, IoT, and Data Engineering, allowing me to approach problems from multiple perspectives.
              </p>

              {/* Stacked Skill highlights */}
              <div className="flex flex-col gap-2.5 mt-1">
                {skillItems.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center gap-2.5 sm:gap-3 group"
                  >
                    <div className={`w-7 h-7 xs:w-8 xs:h-8 rounded-lg bg-gradient-to-br ${item.bg} flex items-center justify-center flex-shrink-0 shadow`}>
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-display font-bold text-white group-hover:text-amber-400 transition-colors">
                        {item.title}
                      </div>
                      <div className="text-[9.5px] xs:text-[10px] text-neutral-400 mt-0.5 leading-tight">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resume button */}
            <motion.a
              href="/assets/Vidhi_Markana_Resume.pdf"
              target="_blank"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 self-start px-4 xs:px-5 py-2 xs:py-2.5 border border-neutral-800 rounded-full text-[11px] xs:text-xs font-mono text-neutral-300 hover:text-white hover:border-amber-500/40 hover:bg-amber-500/10 transition-all duration-300 group"
            >
              <span>Download Resume</span>
              <Download className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
            </motion.a>
          </motion.div>

          {/* Right Column: 3D Illustration */}
          <motion.div
            style={{ x: rightX, opacity: contentOpacity }}
            className="lg:col-span-6 flex justify-center items-center relative h-[210px] xs:h-[260px] sm:h-[340px] lg:h-[400px] w-full"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-600/5 via-transparent to-amber-500/5 blur-xl scale-95 pointer-events-none" />

            <div className="relative w-full h-full max-w-[480px]">
              <Image
                src="/assets/about.png"
                alt="Vidhi Markana Desk Render"
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 500px, 480px"
                className="object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
                priority
              />

              {/* Floating micro tagline */}
              <div className="absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 z-20 px-3 xs:px-3.5 py-1 rounded-full border border-neutral-800/80 bg-neutral-950/85 backdrop-blur-md shadow-lg shadow-black/50 whitespace-nowrap">
                <span className="text-[7.5px] xs:text-[8.5px] sm:text-[9px] font-mono tracking-[0.2em] text-amber-400/90 uppercase leading-none">
                  Focus · Plan · Code · Repeat
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── Bottom Stats Bar ── */}
      <motion.div
        style={{ y: statsY, opacity: statsOpacity }}
        className="w-full max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-2 xs:gap-2.5 sm:gap-3.5 mt-6 sm:mt-8"
      >
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-2 xs:gap-2.5 sm:gap-3 bg-neutral-900/20 border border-neutral-800/40 rounded-xl px-2.5 xs:px-3 sm:px-4 py-2 xs:py-2.5 backdrop-blur-sm hover:border-amber-500/20 transition-all duration-300 group"
          >
            <span className="text-sm xs:text-base sm:text-lg flex-shrink-0">{s.icon}</span>
            <div className="min-w-0 flex-1">
              <div className="text-[7px] xs:text-[7.5px] sm:text-[8px] font-mono text-neutral-400 uppercase tracking-wider leading-none truncate">{s.label}</div>
              <div className="text-xs xs:text-sm font-display font-extrabold text-white group-hover:text-amber-400 transition-colors mt-0.5 sm:mt-1 leading-none">
                <CountUp target={s.value} suffix={s.suffix} />
              </div>
              <div className="text-[7px] xs:text-[7.5px] sm:text-[8px] text-neutral-500 mt-0.5 sm:mt-1 leading-none truncate">{s.sub}</div>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
