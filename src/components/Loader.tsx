"use client";

import { useEffect } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";

const NAME = "Vidhi Markana";
const THIN = 100;
const HEAVY = 600;

const lift = [0.76, 0, 0.24, 1] as const;

/** Gains weight as the progress wave passes over its place in the name. */
function Letter({ char, index, progress }: { char: string; index: number; progress: MotionValue<number> }) {
  const start = (index / NAME.length) * 0.65;
  const fontWeight = useTransform(progress, [start, start + 0.35], [THIN, HEAVY]);
  const opacity = useTransform(progress, [start, start + 0.25], [0.35, 1]);

  return (
    <motion.span className="inline-block whitespace-pre" style={{ fontWeight, opacity }}>
      {char}
    </motion.span>
  );
}

/**
 * Opening screen: the name fills with weight, then the whole screen lifts away by itself.
 * Must be rendered inside AnimatePresence, which plays the exit. A click skips ahead.
 */
export default function Loader({ onComplete }: { onComplete: () => void }) {
  const reduced = useReducedMotion();
  const progress = useMotionValue(0);

  useEffect(() => {
    let cancelled = false;
    const controls = animate(progress, 1, { duration: reduced ? 0.3 : 1.9, ease: [0.65, 0, 0.35, 1] });
    controls.then(() => {
      if (!cancelled) onComplete();
    });
    return () => {
      cancelled = true;
      controls.stop();
    };
    // Runs once: onComplete only flips a flag in the parent
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div className="fixed inset-0 z-[99999]" onClick={onComplete} exit={{ transition: { duration: 1.25 } }}>
      {/* Second layer, trailing the first for depth */}
      <motion.div
        className="absolute inset-0 bg-[#2a2113]"
        exit={reduced ? { opacity: 0 } : { y: "-100%" }}
        transition={{ duration: 1.05, ease: lift, delay: 0.14 }}
      />

      <motion.div
        className="absolute inset-0 overflow-hidden bg-[#0a0a0b]"
        exit={reduced ? { opacity: 0 } : { y: "-100%" }}
        transition={{ duration: 1.05, ease: lift }}
      >
        {/* Moves down while its screen moves up, so the name seems to stay behind */}
        <motion.div
          className="flex h-full w-full flex-col items-center justify-center"
          exit={reduced ? undefined : { y: "55%" }}
          transition={{ duration: 1.05, ease: lift }}
        >
          <p
            aria-label="Vidhi Markana"
            className="select-none whitespace-nowrap font-display text-[11.5vw] leading-[1.1] tracking-tight text-[#f1ede4]"
          >
            {Array.from(NAME, (char, i) => (
              <Letter key={i} char={char} index={i} progress={progress} />
            ))}
          </p>
          <div className="mt-[3vw] h-px w-[min(60vw,420px)] bg-white/10">
            <motion.div className="h-full origin-left bg-[#f1ede4]" style={{ scaleX: progress }} />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
