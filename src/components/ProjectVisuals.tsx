"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import { Check, ChefHat, Moon, Music2, ScanLine, Sun } from "lucide-react";

/* Illustrative demos: each one acts out how the project works. They only run while on screen. */

/** Steps 0 → count-1 on a loop while `active`. */
function useCycle(count: number, ms: number, active: boolean) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => setStep((s) => (s + 1) % count), ms);
    return () => clearInterval(timer);
  }, [count, ms, active]);
  return step;
}

function useActive() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  return { ref, active: inView && !reduced };
}

const ease = [0.16, 1, 0.3, 1] as const;

function ScanBeam({ accent, duration }: { accent: string; duration: number }) {
  return (
    <motion.div
      className="absolute inset-x-0 top-0 h-full"
      initial={{ y: "-100%" }}
      animate={{ y: "0%" }}
      transition={{ duration, ease: "easeInOut" }}
      style={{
        background: `linear-gradient(to bottom, transparent 70%, ${accent}40)`,
        borderBottom: `2px solid ${accent}`,
      }}
    />
  );
}

/* ── HireSense AI: parse → match → rank ───────────────────────── */
const phases = ["Reading resumes", "Matching skills", "Ranking candidates"];
const candidates = [
  { id: "A", name: "Candidate A", fit: 0.48 },
  { id: "B", name: "Candidate B", fit: 0.92 },
  { id: "C", name: "Candidate C", fit: 0.71 },
];
const ranked = [...candidates].sort((a, b) => b.fit - a.fit);
const resumeLines = [
  { w: "82%", skill: false },
  { w: "46%", skill: true },
  { w: "94%", skill: false },
  { w: "62%", skill: true },
  { w: "74%", skill: false },
  { w: "38%", skill: true },
];

function HireSenseVisual({ accent }: { accent: string }) {
  const { ref, active } = useActive();
  const phase = useCycle(3, 2200, active);
  const list = phase === 2 ? ranked : candidates;

  return (
    <div ref={ref} className="mx-auto flex h-full w-full max-w-2xl flex-col justify-center gap-7 p-6 [transform-style:preserve-3d] sm:p-12">
      <div className="grid grid-cols-[0.85fr_1fr] items-center gap-5 [transform-style:preserve-3d] sm:gap-9">
        {/* Stack of resumes */}
        <div className="relative">
          <div className="absolute inset-0 -rotate-6 rounded-xl bg-neutral-400" />
          <div className="absolute inset-0 -rotate-3 rounded-xl bg-neutral-300" />
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-neutral-50 p-4 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <div className="h-7 w-7 shrink-0 rounded-full bg-neutral-300 sm:h-9 sm:w-9" />
            <div className="flex-1 space-y-1.5">
              <div className="h-2 w-3/4 rounded-full bg-neutral-700" />
              <div className="h-1.5 w-1/2 rounded-full bg-neutral-300" />
            </div>
          </div>
          <div className="space-y-2.5 sm:space-y-3">
            {resumeLines.map((line, i) => (
              <motion.div
                key={i}
                className="h-2 rounded-full"
                style={{ width: line.w }}
                initial={false}
                animate={{ backgroundColor: line.skill && phase > 0 ? accent : "#d4d4d4" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              />
            ))}
          </div>
          {active && phase === 0 && <ScanBeam accent={accent} duration={2} />}
          </div>
        </div>

        {/* Ranking */}
        <div className="flex flex-col gap-3 [transform:translateZ(50px)] sm:gap-4">
          {list.map((c) => {
            const top = phase === 2 && c.id === ranked[0].id;
            return (
              <motion.div
                key={c.id}
                layout="position"
                transition={{ layout: { duration: 0.8, ease } }}
                className="rounded-2xl border bg-black/45 p-3.5 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.6)] sm:p-5"
                style={{ borderColor: top ? accent : "rgba(255,255,255,0.08)" }}
              >
                <div className="mb-3 flex items-center justify-between text-xs font-medium text-white sm:text-base">
                  {c.name}
                  <Check
                    className="h-4 w-4 transition-opacity duration-500"
                    style={{ color: accent, opacity: top ? 1 : 0 }}
                  />
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full origin-left rounded-full"
                    style={{ background: accent }}
                    initial={false}
                    animate={{ scaleX: phase === 0 ? 0.04 : c.fit }}
                    transition={{ duration: 1.1, ease }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Current step */}
      <div className="relative h-6 overflow-hidden text-center">
        <AnimatePresence initial={false}>
          <motion.p
            key={phase}
            className="absolute inset-0 text-base text-white/70"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            {phases[phase]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ── MoodSence AI: voice → emotion → playlist ─────────────────── */
const moods = [
  { name: "Happy", playlist: "Upbeat tracks", energy: 0.8, speed: 0.75 },
  { name: "Calm", playlist: "Soft acoustic", energy: 0.35, speed: 1.6 },
  { name: "Energetic", playlist: "High-tempo mix", energy: 1, speed: 0.5 },
  { name: "Sad", playlist: "Slow piano", energy: 0.25, speed: 2 },
];
// Rounded so server and browser render the same value.
const bars = Array.from({ length: 33 }, (_, i) => {
  const envelope = Math.sin((Math.PI * (i + 1)) / 34);
  const ripple = 0.55 + 0.45 * Math.abs(Math.sin(i * 1.7));
  return Math.round(envelope * ripple * 100) / 100;
});

function MoodSenceVisual({ accent }: { accent: string }) {
  const { ref, active } = useActive();
  const mood = moods[useCycle(moods.length, 3000, active)];

  return (
    <div
      ref={ref}
      className="flex h-full w-full flex-col items-center justify-center gap-7 p-6 [transform-style:preserve-3d] sm:gap-9 sm:p-12"
    >
      <div className="relative h-20 w-full overflow-hidden text-center [transform:translateZ(40px)] sm:h-28">
        <AnimatePresence initial={false}>
          <motion.p
            key={mood.name}
            className="absolute inset-0 font-display text-6xl font-light leading-tight tracking-tight sm:text-8xl"
            style={{ color: accent }}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            {mood.name}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="flex h-32 w-full max-w-lg items-center justify-between sm:h-44">
        {bars.map((b, i) => {
          const peak = Math.max(0.06, b * mood.energy);
          return (
            <motion.span
              key={i}
              className="h-full w-1 rounded-full sm:w-1.5"
              style={{ background: accent }}
              initial={false}
              animate={{ scaleY: active ? [peak * 0.35, peak, peak * 0.35] : peak }}
              transition={
                active
                  ? { duration: mood.speed, repeat: Infinity, ease: "easeInOut", delay: (i % 7) * 0.07 }
                  : { duration: 0.4 }
              }
            />
          );
        })}
      </div>

      <div className="flex items-center gap-3 rounded-full border border-white/10 bg-black/45 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.12)] py-2 pl-2 pr-6 [transform:translateZ(60px)]">
        <span
          className="flex h-9 w-9 items-center justify-center rounded-full text-black"
          style={{ background: accent }}
        >
          <Music2 className="h-4 w-4" />
        </span>
        <span className="text-base text-white">Suggested: {mood.playlist}</span>
      </div>
    </div>
  );
}

/* ── Smart Canteen: scan → order → cook → ready ───────────────── */
const stages = ["QR scanned", "Order placed", "Being prepared", "Ready to collect"];
const QR = 21;
const finders = [
  [0, 0],
  [QR - 7, 0],
  [0, QR - 7],
];
// Decorative QR-style pattern, not a real code.
const qrCells = Array.from({ length: QR * QR }, (_, i) => ({ x: i % QR, y: Math.floor(i / QR) })).filter(
  ({ x, y }) => {
    const inFinder = (x < 8 && y < 8) || (x > QR - 9 && y < 8) || (x < 8 && y > QR - 9);
    return !inFinder && (x * x * 7 + y * 13 + x * y * 5) % 11 < 5;
  }
);

function CanteenVisual({ accent }: { accent: string }) {
  const { ref, active } = useActive();
  const stage = useCycle(stages.length, 1700, active);

  return (
    <div
      ref={ref}
      className="mx-auto grid h-full w-full max-w-2xl grid-cols-[0.9fr_1fr] items-center p-5 [transform-style:preserve-3d] sm:p-12"
    >
      <div className="relative -rotate-3 overflow-hidden rounded-3xl bg-neutral-50 p-4 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] sm:p-7">
        <svg viewBox={`0 0 ${QR} ${QR}`} shapeRendering="crispEdges" className="w-full" aria-hidden="true">
          {finders.map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <rect
                x={x + 0.5}
                y={y + 0.5}
                width="6"
                height="6"
                fill="none"
                stroke="#171717"
                strokeWidth="1"
              />
              <rect x={x + 2} y={y + 2} width="3" height="3" fill="#171717" />
            </g>
          ))}
          {qrCells.map(({ x, y }) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#171717" />
          ))}
        </svg>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-xs font-semibold sm:text-sm text-neutral-800">
          <ScanLine className="h-3.5 w-3.5" /> Scan to order
        </p>
        {active && stage === 0 && <ScanBeam accent={accent} duration={1.4} />}
      </div>

      <div className="relative -ml-3 rounded-3xl border border-white/10 bg-[#0a1f18] p-5 shadow-[0_30px_60px_-12px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.14)] [transform:translateY(24px)_translateZ(60px)] sm:-ml-6 sm:p-8">
        <p className="mb-6 flex items-center gap-2 text-sm font-semibold text-white sm:text-lg">
          <ChefHat className="h-4 w-4" style={{ color: accent }} /> Kitchen ticket
        </p>
        <div className="relative">
          <div className="absolute bottom-2 left-[9px] top-2 w-0.5 bg-white/10">
            <motion.div
              className="h-full w-full origin-top"
              style={{ background: accent }}
              initial={false}
              animate={{ scaleY: stage / (stages.length - 1) }}
              transition={{ duration: 0.8, ease }}
            />
          </div>
          <ol className="relative space-y-5 sm:space-y-6">
            {stages.map((label, i) => {
              const done = i <= stage;
              return (
                <li key={label} className="flex items-center gap-3">
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-black transition-colors duration-500"
                    style={{
                      background: done ? accent : "#0a1f18",
                      borderColor: done ? accent : "#3d5a50",
                    }}
                  >
                    {done && <Check className="h-3 w-3" strokeWidth={3.5} />}
                  </span>
                  <span
                    className={`text-xs transition-colors duration-500 sm:text-base ${
                      done ? "text-white" : "text-white/50"
                    }`}
                  >
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}

/* ── Automatic Night Lamp: the visitor dims the room ──────────── */
const LAMP_THRESHOLD = 45;

function NightLampVisual({ accent }: { accent: string }) {
  const [light, setLight] = useState(20);
  const lampOn = light < LAMP_THRESHOLD;

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden">
      {/* Daylight */}
      <div
        className="lamp-daylight pointer-events-none absolute inset-0 bg-gradient-to-b from-sky-200 to-sky-400"
        style={{ opacity: (light / 100) * 0.55 }}
      />

      <svg
        viewBox="0 0 300 220"
        preserveAspectRatio="xMidYMin meet"
        className="relative min-h-0 w-full flex-1"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lamp-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={accent} stopOpacity="0.6" />
            <stop offset="1" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="150" y1="0" x2="150" y2="62" stroke="#737373" strokeWidth="2" />
        <path
          d="M118 100 L182 100 L262 220 L38 220 Z"
          fill="url(#lamp-beam)"
          className="transition-opacity duration-700"
          style={{ opacity: lampOn ? 1 : 0 }}
        />
        <circle
          cx="150"
          cy="101"
          r="13"
          className="transition-all duration-700"
          style={{
            fill: lampOn ? "#fef3c7" : "#525252",
            filter: lampOn ? `drop-shadow(0 0 14px ${accent})` : "none",
          }}
        />
        <path
          d="M150 58 C126 60 112 80 108 102 L192 102 C188 80 174 60 150 58 Z"
          fill="#262626"
          stroke="#525252"
        />
      </svg>

      <div className="relative mx-auto w-full max-w-xl p-5 sm:p-10">
        <div className="rounded-3xl border border-white/10 bg-black/70 p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-3 text-sm sm:text-base">
            <label htmlFor="room-light" className="text-white">
              Drag to change the room light
            </label>
            <span className="shrink-0 font-semibold" style={{ color: lampOn ? accent : "#a3a3a3" }}>
              Lamp {lampOn ? "on" : "off"}
            </span>
          </div>
          <div className="flex items-center gap-3 text-neutral-400">
            <Moon className="h-4 w-4 shrink-0" />
            <input
              id="room-light"
              type="range"
              min={0}
              max={100}
              value={light}
              onChange={(e) => setLight(Number(e.target.value))}
              className="lamp-range"
              style={{ "--fill": `${light}%` } as React.CSSProperties}
            />
            <Sun className="h-4 w-4 shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
}

const visuals: Record<string, React.ComponentType<{ accent: string }>> = {
  "hiresense-ai": HireSenseVisual,
  "moodsence-ai": MoodSenceVisual,
  "smart-canteen": CanteenVisual,
  "automatic-night-lamp": NightLampVisual,
};

/** The demo for a project, looked up by its slug in src/data/projects.ts. */
export function ProjectVisual({ slug, accent }: { slug: string; accent: string }) {
  const Visual = visuals[slug];
  return Visual ? <Visual accent={accent} /> : null;
}
