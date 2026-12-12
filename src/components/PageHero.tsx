"use client";

import { motion } from "framer-motion";
import { usePageReady } from "@/lib/pageReady";

const ease = [0.16, 1, 0.3, 1] as const;

/** Opening of a top-level page: a large title and one line, on that page's own colour. */
export default function PageHero({ title, lead, tint }: { title: string; lead: string; tint: string }) {
  const ready = usePageReady();

  return (
    <section
      className="px-4 pb-20 pt-40 sm:px-8 sm:pb-28 sm:pt-52 md:px-12"
      style={{
        background: `linear-gradient(to bottom, transparent 40%, #09090b), radial-gradient(80% 120% at 85% 0%, ${tint}, #0b0b0c 70%)`,
      }}
    >
      <div className="mx-auto max-w-6xl">
        <h1 className="overflow-hidden pb-3 font-display text-6xl font-semibold leading-none tracking-tight text-white sm:text-8xl">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            animate={ready ? { y: "0%" } : undefined}
            transition={{ duration: 1.1, ease }}
          >
            {title}
          </motion.span>
        </h1>
        <motion.p
          className="mt-8 max-w-2xl text-balance font-display text-2xl leading-snug text-neutral-200 sm:text-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1, ease, delay: 0.1 }}
        >
          {lead}
        </motion.p>
      </div>
    </section>
  );
}
