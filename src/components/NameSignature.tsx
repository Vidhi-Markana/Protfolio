"use client";

import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";

const NAME = "Vidhi Markana";
const THIN = 200;
const HEAVY = 620;
/** How far the cursor's influence reaches, as a share of the name's width. */
const REACH = 0.11;

function Letter({
  char,
  index,
  shown,
  cursor,
  centers,
}: {
  char: string;
  index: number;
  shown: boolean;
  cursor: MotionValue<number>;
  centers: React.RefObject<number[]>;
}) {
  const target = useTransform(cursor, (x) => {
    const d = (x - (centers.current[index] ?? 99)) / REACH;
    return THIN + (HEAVY - THIN) * Math.exp(-d * d);
  });
  const fontWeight = useSpring(target, { stiffness: 110, damping: 20, mass: 0.5 });

  return (
    <motion.span
      style={{ fontWeight }}
      className="inline-block"
      initial={{ y: "105%" }}
      animate={shown ? { y: "0%" } : undefined}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.045 }}
    >
      {char}
    </motion.span>
  );
}

/**
 * Closing signature for the footer. The name runs margin to margin in a thin weight, and the
 * letters swell as the cursor passes. Nothing animates while it is left alone, so it costs
 * nothing during scrolling.
 */
export default function NameSignature() {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref, { once: true, amount: 0.4 });
  const cursor = useMotionValue(-9);
  const centers = useRef<number[]>([]);

  const measure = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    centers.current = Array.from(e.currentTarget.children, (el) => {
      const r = el.getBoundingClientRect();
      return (r.left + r.width / 2 - box.left) / box.width;
    });
  };
  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    cursor.set((e.clientX - box.left) / box.width);
  };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      onPointerEnter={measure}
      onPointerMove={handleMove}
      onPointerLeave={() => cursor.set(-9)}
      className="mt-20 flex select-none justify-between overflow-hidden font-display text-[13.6vw] leading-[1.05] text-[#f1ede4] [contain:layout_paint] sm:mt-28"
    >
      {Array.from(NAME, (char, i) =>
        char === " " ? (
          <span key={i} className="w-[0.16em] shrink-0" />
        ) : (
          <Letter key={i} char={char} index={i} shown={shown} cursor={cursor} centers={centers} />
        )
      )}
    </div>
  );
}
