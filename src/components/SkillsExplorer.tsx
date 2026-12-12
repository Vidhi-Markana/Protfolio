"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { groups, skills, type Group } from "@/data/skills";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Every skill as one wall of type. Choosing a group dims the rest; pointing at or tapping
 * a skill makes it heavier and shows where it was used.
 */
export default function SkillsExplorer() {
  const [group, setGroup] = useState<Group | null>(null);
  const [activeName, setActiveName] = useState("Python");
  const active = skills.find((s) => s.name === activeName) ?? skills[0];

  const chooseGroup = (g: Group | null) => {
    setGroup(g);
    const first = skills.find((s) => !g || s.group === g);
    if (first) setActiveName(first.name);
  };

  return (
    <section className="px-4 pb-24 sm:px-8 sm:pb-32 md:px-12" aria-label="Skills">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter skills">
          {[null, ...groups].map((g) => (
            <button
              key={g ?? "all"}
              type="button"
              aria-pressed={group === g}
              onClick={() => chooseGroup(g)}
              className="cursor-pointer rounded-full border border-white/20 px-5 py-2.5 text-sm text-neutral-200 transition-colors duration-300 hover:border-white aria-pressed:border-[#f1ede4] aria-pressed:bg-[#f1ede4] aria-pressed:text-black"
            >
              {g ?? "Everything"}
            </button>
          ))}
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-20">
          <ul className="flex flex-wrap content-start gap-x-7 gap-y-1 sm:gap-x-10 sm:gap-y-2">
            {skills.map((s) => {
              const on = !group || s.group === group;
              const selected = s.name === active.name;
              return (
                <li key={s.name}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onPointerEnter={(e) => e.pointerType === "mouse" && on && setActiveName(s.name)}
                    onFocus={() => setActiveName(s.name)}
                    onClick={() => {
                      if (!on) setGroup(null);
                      setActiveName(s.name);
                    }}
                    className="grid cursor-pointer text-left font-display text-4xl leading-tight tracking-tight transition-[color,opacity] duration-500 sm:text-6xl"
                    style={{ color: selected ? "#f3c567" : "#f1ede4", opacity: on ? 1 : 0.16 }}
                  >
                    {/* Hidden heavy copy reserves the width, so nothing shifts when the weight changes */}
                    <span aria-hidden="true" className="invisible col-start-1 row-start-1 font-semibold">
                      {s.name}
                    </span>
                    <span
                      className="col-start-1 row-start-1 transition-[font-weight] duration-500 ease-out"
                      style={{ fontWeight: selected ? 600 : 250 }}
                    >
                      {s.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Where the chosen skill was used */}
          <div
            aria-live="polite"
            className="sticky bottom-4 h-fit rounded-3xl border border-white/10 bg-[#141416] p-6 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)] lg:bottom-auto lg:top-32 lg:p-8"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease }}
                className="lg:min-h-[230px]"
              >
                <p className="text-sm text-neutral-400">{active.group}</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-white lg:text-3xl">{active.name}</h2>
                {active.usedIn.length > 0 ? (
                  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 lg:block lg:border-t lg:border-white/10 lg:pt-3">
                    {active.usedIn.map((u) => (
                      <li key={u.label}>
                        <Link
                          href={u.href}
                          className="flex items-center justify-between gap-2 py-1.5 text-base text-neutral-200 transition-colors duration-300 hover:text-[#f3c567]"
                        >
                          {u.label} <ArrowUpRight className="h-4 w-4 shrink-0" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 text-base leading-relaxed text-neutral-400">Part of my everyday toolkit.</p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
