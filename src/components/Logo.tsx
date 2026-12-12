"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MONOGRAM } from "@/lib/monogram";

const ease = [0.65, 0, 0.35, 1] as const;

/** Draws itself on load. On hover a gold line retraces it. */
export default function Logo() {
  return (
    <MotionLink
      href="/"
      aria-label="Vidhi Markana, home"
      initial="rest"
      animate="rest"
      whileHover="hover"
      className="flex items-center gap-3"
    >
      <svg viewBox="0 0 44 24" fill="none" aria-hidden="true" className="h-[18px] w-auto overflow-visible sm:h-5">
        <motion.path
          d={MONOGRAM}
          stroke="#f1ede4"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease, delay: 0.3 }}
        />
        <motion.path
          d={MONOGRAM}
          stroke="#f3c567"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{ rest: { pathLength: 0, opacity: 0 }, hover: { pathLength: 1, opacity: 1 } }}
          transition={{ pathLength: { duration: 0.7, ease }, opacity: { duration: 0.2 } }}
        />
      </svg>
      <span className="whitespace-nowrap font-display text-base font-medium tracking-tight text-[#f1ede4] md:hidden lg:inline">
        Vidhi Markana
      </span>
    </MotionLink>
  );
}

const MotionLink = motion.create(Link);
