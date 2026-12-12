"use client";

import { Fragment, useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINES = ["Er. Vidhi", "Markana"];
const TOTAL = LINES.join("").length;

/** Seconds from `start` until the last letter, for timing what follows. */
export const TYPING_TIME = 1.85;

function Caret({ done }: { done: boolean }) {
  return (
    <span className="relative">
      <motion.span
        className="absolute -right-[0.14em] bottom-[0.2em] h-[0.8em] w-[0.055em] rounded-full bg-[#f3c567]"
        animate={done ? { opacity: [1, 0, 1, 0, 1, 0] } : { opacity: 1 }}
        transition={done ? { duration: 2.6, times: [0, 0.18, 0.36, 0.54, 0.72, 1], delay: 0.3 } : { duration: 0 }}
      />
    </span>
  );
}

/**
 * The name, typed out with a gold caret that blinks and leaves when it is done. Every letter
 * holds its place from the start, so nothing around it moves.
 */
export default function TypedName({ start, className }: { start: boolean; className: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: ReturnType<typeof setTimeout>;
    let typed = 0;
    const type = () => {
      typed = instant ? TOTAL : typed + 1;
      setCount(typed);
      if (typed >= TOTAL) return;
      // Slightly uneven, with a breath between the two lines, like a person typing
      timer = setTimeout(type, typed === LINES[0].length ? 190 : 58 + ((typed * 7) % 4) * 12);
    };
    timer = setTimeout(type, instant ? 0 : 560);
    return () => clearTimeout(timer);
  }, [start]);

  return (
    <h1 aria-label={LINES.join(" ")} className={className}>
      {LINES.map((line, l) => {
        const before = l === 0 ? 0 : LINES[0].length;
        return (
          <span key={line} aria-hidden="true" className="block whitespace-nowrap pb-[0.06em]">
            {Array.from(line, (char, i) => {
              const position = before + i + 1;
              return (
                <Fragment key={i}>
                  <span style={{ opacity: position <= count ? 1 : 0 }}>{char}</span>
                  {position === count && <Caret done={count === TOTAL} />}
                </Fragment>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
}
