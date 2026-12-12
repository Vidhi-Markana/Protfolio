"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SkillCube, { type SkillCubeHandle } from "./SkillCube";
import { skillGroups, type SkillGroup } from "@/data/cube";

const strengths = [
  { title: "Problem solving", desc: "Breaking complex systems into parts that can be reasoned about and improved." },
  { title: "Team collaboration", desc: "Working through Git, code reviews and shared engineering goals." },
  { title: "Adaptability", desc: "Quick to pick up new frameworks, hardware and AI techniques." },
  { title: "Product ownership", desc: "Caring about the interface, the documentation and the API alike." },
  { title: "Time management", desc: "Putting the most important work first and meeting deadlines." },
  { title: "Continuous learning", desc: "Following new research and trying it out in real projects." },
];

const ease = [0.16, 1, 0.3, 1] as const;
const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease } },
};
const riseMasked: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1.1, ease } },
};

export default function Skills() {
  const cubeRef = useRef<SkillCubeHandle>(null);
  const [chosen, setChosen] = useState<SkillGroup | null>(null);

  const choose = (group: SkillGroup) => {
    const next = chosen === group ? null : group;
    setChosen(next);
    if (next) cubeRef.current?.show(next);
  };

  return (
    <section id="skills" className="relative z-10 w-full overflow-hidden bg-black px-4 py-24 sm:px-8 sm:py-32 md:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          className="overflow-hidden pb-2 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-7xl"
        >
          <motion.span variants={riseMasked} className="block">
            Skills and <span className="text-gold">expertise</span>
          </motion.span>
        </motion.h2>

        <div className="mt-12 grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <SkillCube ref={cubeRef} highlight={chosen} />

          {/* One row per colour: choosing it turns the cube to that edge and lights it */}
          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="border-t border-white/10"
          >
            {skillGroups.map((group) => {
              const active = chosen === group;
              return (
                <motion.li key={group.title} variants={rise} className="border-b border-white/10">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => choose(group)}
                    className="group flex w-full cursor-pointer items-center gap-6 py-6 text-left"
                  >
                    <span
                      className="h-10 w-10 shrink-0 rounded-lg bg-[#0a0a0c] transition-[background-color,box-shadow] duration-500"
                      style={{
                        border: `1.5px solid ${group.color}`,
                        boxShadow: `inset 0 0 12px ${group.color}66`,
                        backgroundColor: active ? group.color : undefined,
                      }}
                    />
                    <span className="min-w-0">
                      <span
                        className={`block font-display text-2xl tracking-tight transition-[font-weight,color] duration-500 sm:text-3xl ${
                          active ? "font-semibold text-white" : "font-light text-neutral-300 group-hover:text-white"
                        }`}
                      >
                        {group.title}
                      </span>
                      <span className="mt-1 block text-base leading-relaxed text-neutral-400">
                        {[...Object.values(group.near), ...Object.values(group.far)].map((t) => t.name).join(", ")}
                      </span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>

        {/* How I work */}
        <div className="mt-24 grid gap-10 border-t border-white/10 pt-12 sm:mt-32 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
          <div>
            <h3 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">How I work</h3>
            <Link
              href="/skills"
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-opacity duration-300 hover:opacity-85"
            >
              See where I&apos;ve used my skills
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-x-12 gap-y-9 sm:grid-cols-2"
          >
            {strengths.map((s) => (
              <motion.li key={s.title} variants={rise}>
                <h4 className="font-display text-xl font-semibold text-white">{s.title}</h4>
                <p className="mt-2 text-base leading-relaxed text-neutral-400">{s.desc}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
