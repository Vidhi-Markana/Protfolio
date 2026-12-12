"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Mode = "idle" | "link" | "text";

/** What the ring looks like over plain page, something clickable, and a text field. */
const ring: Record<Mode, { width: number; height: number; backgroundColor: string }> = {
  idle: { width: 30, height: 30, backgroundColor: "rgba(255,255,255,0)" },
  link: { width: 52, height: 52, backgroundColor: "rgba(255,255,255,0.14)" },
  text: { width: 3, height: 34, backgroundColor: "rgba(255,255,255,1)" },
};

export default function CustomCursor({ active = true }: { active?: boolean }) {
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<Mode>("idle");
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // Stiff enough that the ring stays around the dot, soft enough to feel like it glides
  const ringX = useSpring(x, { stiffness: 900, damping: 55, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 900, damping: 55, mass: 0.5 });

  useEffect(() => {
    // Only where there is a mouse; the matching CSS hides the system cursor from 1024px
    if (!active || !window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    root.classList.add("custom-cursor-enabled");

    let seen = false;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!seen) {
        // Arrive at the pointer instead of flying in from the corner
        ringX.jump(e.clientX);
        ringY.jump(e.clientY);
        seen = true;
        setVisible(true);
      }
      const el = e.target instanceof Element ? e.target : null;
      setMode(
        el?.closest("textarea, input:not([type=range]):not([type=radio])")
          ? "text"
          : el?.closest("a, button, label, input, [role='button']")
            ? "link"
            : "idle"
      );
    };
    const leave = () => {
      seen = false;
      setVisible(false);
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    root.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("custom-cursor-enabled");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      root.removeEventListener("pointerleave", leave);
    };
  }, [active, x, y, ringX, ringY]);

  if (!active) return null;

  return (
    <div className="pointer-events-none hidden mix-blend-difference lg:fixed lg:inset-0 lg:z-[9999] lg:block" aria-hidden="true">
      <motion.div
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70"
        style={{ x: ringX, y: ringY }}
        initial={false}
        animate={{ ...ring[mode], opacity: visible ? 1 : 0, scale: pressed ? 0.8 : 1 }}
        transition={{ type: "spring", stiffness: 420, damping: 32 }}
      />
      <motion.div
        className="absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
        style={{ x, y }}
        initial={false}
        animate={{ opacity: visible && mode !== "text" ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
