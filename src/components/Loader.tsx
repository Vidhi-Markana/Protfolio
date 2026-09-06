"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isPulled, setIsPulled] = useState(false);
  const constraintsRef = useRef<HTMLDivElement>(null);

  // Rope grows from 8vh (start) to 45vh (at 100%)
  const ropeHeight = 8 + (progress / 100) * 37;

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 2) + 1;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        setIsLoaded(true);
        clearInterval(interval);
      } else {
        setProgress(current);
      }
    }, 40);
    return () => clearInterval(interval);
  }, []);

  const triggerOpen = () => {
    if (isPulled || !isLoaded) return;
    setIsPulled(true);
    setTimeout(() => onComplete(), 1100);
  };

  return (
    <>
      {/* Left Curtain */}
      <motion.div
        className="fixed inset-y-0 left-0 w-1/2 bg-neutral-950 z-[99998] border-r border-neutral-900 flex flex-col justify-between p-8 md:p-16 select-none"
        animate={isPulled ? { x: "-100%" } : { x: 0 }}
        transition={{ duration: 1.0, ease: [0.85, 0, 0.15, 1] }}
      >
        <div className="text-[10px] font-mono text-neutral-600 tracking-widest uppercase">
          Er. Vidhi Markana
        </div>
        <div className="font-mono text-[9px] text-neutral-600 tracking-wider uppercase">
          STDOUT // STABLE
        </div>
      </motion.div>

      {/* Right Curtain */}
      <motion.div
        className="fixed inset-y-0 right-0 w-1/2 bg-neutral-950 z-[99998] border-l border-neutral-900 flex flex-col justify-between p-8 md:p-16 select-none"
        animate={isPulled ? { x: "100%" } : { x: 0 }}
        transition={{ duration: 1.0, ease: [0.85, 0, 0.15, 1] }}
      >
        <div className="text-right text-[10px] font-mono text-neutral-600 tracking-widest uppercase">
          Portfolio 2026
        </div>
        <div className="w-full flex justify-end font-mono text-[9px] text-neutral-600 tracking-wider uppercase">
          CPU // STABLE
        </div>
      </motion.div>

      {/* Full-height drag constraint container */}
      <div
        ref={constraintsRef}
        className="fixed inset-0 z-[99999] pointer-events-none"
      />

      {/* The entire rope assembly — draggable as one unit */}
      <div
        style={{ display: isPulled ? "none" : "flex" }}
        className="fixed top-0 left-1/2 -translate-x-1/2 z-[99999] flex flex-col items-center"
      >
        <motion.div
          drag={isLoaded ? "y" : false}
          dragConstraints={{ top: 0, bottom: 130 }}
          dragElastic={0.08}
          dragMomentum={false}
          onDragEnd={(_, info) => {
            if (info.offset.y > 60) triggerOpen();
          }}
          onClick={triggerOpen}
          className="flex flex-col items-center"
          style={{
            cursor: isLoaded ? "grab" : "default",
            touchAction: "none",
          }}
          whileTap={isLoaded ? { cursor: "grabbing" } : {}}
        >
          {/* Rope cord — grows as progress increases */}
          <motion.div
            className="w-[2px] origin-top"
            style={{
              height: `${ropeHeight}vh`,
              background: isLoaded
                ? "linear-gradient(to bottom, #92400e, #f59e0b, #fde68a)"
                : "linear-gradient(to bottom, #525252, #737373, #a3a3a3)",
              boxShadow: isLoaded
                ? "0 0 10px rgba(245,158,11,0.45)"
                : "none",
              transition: "background 0.6s ease, box-shadow 0.6s ease",
            }}
          />

          {/* Ring at the end of the rope */}
          <div className="relative flex items-center justify-center mt-0">
            {/* Pulsing ping — only when loaded */}
            {isLoaded && (
              <motion.div
                className="absolute rounded-full border border-amber-500/50"
                style={{ width: 54, height: 54, top: -7, left: -7 }}
                animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
            )}

            {/* Ring */}
            <div
              className="w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-500"
              style={{
                borderColor: isLoaded ? "#f59e0b" : "#525252",
                backgroundColor: "#090909",
                boxShadow: isLoaded ? "0 0 22px rgba(245,158,11,0.4)" : "none",
              }}
            >
              <div
                className="w-3 h-3 rounded-full transition-colors duration-500"
                style={{ backgroundColor: isLoaded ? "#f59e0b" : "#404040" }}
              />
            </div>
          </div>

          {/* Percentage counter below ring */}
          <div className="flex flex-col items-center mt-4 gap-1.5">
            <span
              className="font-display font-extrabold tabular-nums tracking-tight leading-none"
              style={{
                fontSize: "clamp(2.8rem, 9vw, 5.5rem)",
                color: isLoaded ? "#f59e0b" : "#ffffff",
                textShadow: isLoaded
                  ? "0 0 40px rgba(245,158,11,0.55)"
                  : "none",
                transition: "color 0.5s ease, text-shadow 0.5s ease",
              }}
            >
              {progress}%
            </span>

            <AnimatePresence mode="wait">
              {!isLoaded ? (
                <motion.span
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  exit={{ opacity: 0 }}
                  className="text-[9px] font-mono tracking-[0.3em] text-neutral-500 uppercase"
                >
                  Loading…
                </motion.span>
              ) : (
                <motion.div
                  key="ready"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center gap-1"
                >
                  <span className="text-[9px] font-mono tracking-[0.28em] text-amber-500 uppercase">
                    Pull rope to enter
                  </span>
                  <motion.span
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                    className="text-amber-500 text-sm"
                  >
                    ↓
                  </motion.span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </>
  );
}
