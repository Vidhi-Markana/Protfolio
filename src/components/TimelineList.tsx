"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Milestone } from "@/data/experience";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** `detailed` shows points and tags for every entry; otherwise only for the current role. */
export default function TimelineList({ items, detailed = false }: { items: Milestone[]; detailed?: boolean }) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia(listRef);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Gold line draws down the list as the visitor scrolls
      gsap.fromTo(
        ".timeline-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 65%",
            end: "bottom 65%",
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".timeline-row").forEach((row) => {
        gsap.from(row.querySelectorAll(".timeline-reveal"), {
          opacity: 0,
          y: 32,
          duration: 1,
          stagger: 0.08,
          ease: "expo.out",
          scrollTrigger: { trigger: row, start: "top 82%" },
        });
        gsap.from(row.querySelector(".timeline-node"), {
          scale: 0,
          duration: 0.7,
          ease: "expo.out",
          scrollTrigger: { trigger: row, start: "top 65%" },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={listRef} className="relative">
      <div className="absolute bottom-0 left-[5px] top-3 w-px bg-white/10 md:left-[225px]">
        <div className="timeline-progress h-full w-full origin-top bg-[#f3c567]" />
      </div>

      <ol className="space-y-16 sm:space-y-20">
        {items.map((ms) => {
          const expanded = detailed || ms.current;
          return (
            <li
              key={`${ms.role}-${ms.company}`}
              className="timeline-row relative pl-9 md:grid md:grid-cols-[220px_1fr] md:gap-x-16 md:pl-0"
            >
              <span
                className={`timeline-node absolute left-0 top-2 h-[11px] w-[11px] rounded-full md:left-[220px] md:top-3 ${
                  ms.current
                    ? "bg-[#f3c567] shadow-[0_0_0_6px_rgba(243,197,103,0.18)]"
                    : "border-2 border-[#f3c567] bg-[#09090b]"
                }`}
              />

              <p
                className={`timeline-reveal mb-2 text-base md:mb-0 md:pt-1.5 ${
                  ms.current ? "text-gold font-semibold" : "text-neutral-400"
                }`}
              >
                {ms.period}
              </p>

              <div>
                <h3
                  className={`timeline-reveal font-display font-semibold tracking-tight text-white ${
                    ms.current ? "text-4xl leading-[1.05] sm:text-6xl" : "text-2xl leading-tight sm:text-3xl"
                  }`}
                >
                  {ms.role}
                </h3>
                <p className="timeline-reveal mt-2 text-base text-neutral-300">{ms.company}</p>
                <p className="timeline-reveal mt-4 max-w-2xl text-base leading-relaxed text-neutral-400">
                  {ms.desc}
                </p>

                {expanded && ms.points && (
                  <ul className="mt-6 grid max-w-3xl gap-x-10 gap-y-4 sm:grid-cols-2">
                    {ms.points.map((point) => (
                      <li
                        key={point}
                        className="timeline-reveal border-t border-white/10 pt-4 text-base leading-relaxed text-neutral-200"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
                {expanded && ms.tags && (
                  <p className="timeline-reveal mt-6 max-w-3xl text-sm leading-relaxed text-neutral-400">
                    {ms.tags.join(", ")}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
