"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";

/* ─────────────────────────── Data ─────────────────────────── */

interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credUrl: string;
  logo: React.ReactNode;
  glowColor: string;
  accentTop: string;
}

/* ─── Inline SVG Logos ─────────────────────────────────────── */
function AwsLogo() {
  return (
    <svg viewBox="0 0 80 48" fill="none" className="w-14 h-9">
      <text x="2" y="32" fontSize="26" fontWeight="900" fill="white" fontFamily="Arial Black,sans-serif">aws</text>
      <path d="M28 38 Q40 44 52 38" stroke="#FF9900" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <polygon points="25,34 28,38 31,34" fill="#FF9900"/>
      <polygon points="49,34 52,38 55,34" fill="#FF9900"/>
    </svg>
  );
}

function GoogleLogo() {
  return (
    <svg viewBox="0 0 46 46" className="w-11 h-11">
      <path d="M44.5 20H24v6h11.8C34.7 31.9 30.1 35 24 35c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.1 8.1 3l4.7-4.7C33.6 6.1 29.1 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 19.7-8 19.7-20 0-1.3-.1-2.7-.2-4z" fill="#FFC107"/>
      <path d="M6.3 14.7l5.5 4c1.5-4.5 5.7-7.7 10.7-7.7 3.1 0 5.9 1.1 8.1 3l4.7-4.7C33.6 6.1 29.1 4 24 4c-7.7 0-14.4 4.4-17.7 10.7z" fill="#FF3D00"/>
      <path d="M24 44c5 0 9.5-1.9 12.9-5l-5.9-5c-2 1.4-4.5 2.2-7 2.2-6 0-11.1-4-12.9-9.6l-5.6 4.3C8 39.4 15.5 44 24 44z" fill="#4CAF50"/>
      <path d="M44.5 20H24v6h11.8c-.9 2.6-2.6 4.8-4.9 6.3l5.9 5C40.7 34.2 44 29.5 44 24c0-1.3-.2-2.7-.5-4z" fill="#1976D2"/>
    </svg>
  );
}

function SapLogo() {
  return (
    <svg viewBox="0 0 60 36" className="w-14 h-9">
      <rect x="0" y="0" width="60" height="36" rx="4" fill="#009CDE"/>
      <text x="6" y="27" fontSize="22" fontWeight="900" fill="white" fontFamily="Arial Black,sans-serif">SAP</text>
    </svg>
  );
}

function PythonLogo() {
  return (
    <svg viewBox="0 0 110 110" className="w-11 h-11">
      <path d="M54.9 7C37.8 7 38.9 14.3 38.9 14.3l0 7.6h16.4v2.3H32.5S22 22.7 22 40c0 17.3 9.6 16.7 9.6 16.7h5.7v-8s-.3-9.6 9.4-9.6h16.2s9.1.1 9.1-8.8V17c0 0 1.4-10-17.1-10zM45.7 13c1.6 0 2.9 1.3 2.9 2.9 0 1.6-1.3 2.9-2.9 2.9-1.6 0-2.9-1.3-2.9-2.9C42.8 14.3 44.1 13 45.7 13z" fill="#3776AB"/>
      <path d="M55.3 103C72.4 103 71.3 95.7 71.3 95.7l0-7.6H54.9v-2.3h22.8S88.2 87.3 88.2 70c0-17.3-9.6-16.7-9.6-16.7h-5.7v8s.3 9.6-9.4 9.6H47.3s-9.1-.1-9.1 8.8V93c0 0-1.4 10 17.1 10zM64.5 97c-1.6 0-2.9-1.3-2.9-2.9 0-1.6 1.3-2.9 2.9-2.9 1.6 0 2.9 1.3 2.9 2.9C67.4 95.7 66.1 97 64.5 97z" fill="#FFC107"/>
    </svg>
  );
}

function TfLogo() {
  return (
    <svg viewBox="0 0 60 70" className="w-10 h-12">
      <polygon points="30,2 55,16 55,44 42,51 42,23 30,30 30,58 5,44 5,16" fill="#FF6F00"/>
      <polygon points="30,2 30,30 17,23 17,51 5,44 5,16" fill="#FFA726"/>
    </svg>
  );
}

/* ─────────────────────────── Cert Data ─────────────────────── */
const certsData: Certification[] = [
  {
    id: "01",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon",
    date: "Jan 2025",
    credUrl: "#",
    logo: <AwsLogo />,
    glowColor: "rgba(255,153,0,0.8)",
    accentTop: "linear-gradient(90deg,#FF9900,#FF6600)",
  },
  {
    id: "02",
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google",
    date: "Feb 2024",
    credUrl: "#",
    logo: <GoogleLogo />,
    glowColor: "rgba(66,133,244,0.8)",
    accentTop: "linear-gradient(90deg,#4285F4,#34A853)",
  },
  {
    id: "03",
    title: "SAP Certified Development Associate",
    issuer: "SAP SE",
    date: "Jan 2024",
    credUrl: "#",
    logo: <SapLogo />,
    glowColor: "rgba(180,100,255,0.95)",
    accentTop: "linear-gradient(90deg,#9333EA,#A855F7,#7C3AED)",
  },
  {
    id: "04",
    title: "PCAP — Python Certified Associate",
    issuer: "Python Institute",
    date: "Dec 2023",
    credUrl: "#",
    logo: <PythonLogo />,
    glowColor: "rgba(55,118,171,0.8)",
    accentTop: "linear-gradient(90deg,#3776AB,#FFC107)",
  },
  {
    id: "05",
    title: "TensorFlow Developer Certificate",
    issuer: "Google",
    date: "Oct 2023",
    credUrl: "#",
    logo: <TfLogo />,
    glowColor: "rgba(255,111,0,0.8)",
    accentTop: "linear-gradient(90deg,#FF6F00,#FFA726)",
  },
];

/* ─────────────────────────── Helpers ───────────────────────── */
function getVisualOffset(index: number, center: number, total: number): number {
  let diff = index - center;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

function cardTransform(offset: number): React.CSSProperties {
  const absOff = Math.abs(offset);

  const scaleMap: Record<number, number> = { 0: 1, 1: 0.855, 2: 0.72 };
  const xMap: Record<number, number>     = { 0: 0, 1: 250, 2: 412 };
  const opacityMap: Record<number, number> = { 0: 1, 1: 0.78, 2: 0.5 };
  const rotateYMap: Record<number, number> = { 0: 0, 1: 18, 2: 28 };

  const scale   = scaleMap[absOff]   ?? 0.72;
  const xAbs    = xMap[absOff]       ?? 412;
  const opacity = opacityMap[absOff] ?? 0.5;
  const rotY    = rotateYMap[absOff] ?? 28;

  const translateX = offset < 0 ? -xAbs : xAbs;
  const rotateY    = offset < 0 ? rotY  : -rotY;
  const zIndex     = 10 - absOff * 3;

  return {
    position: "absolute",
    transform: `translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
    transformOrigin: "center center",
    zIndex,
    opacity,
    transition: "all 0.55s cubic-bezier(0.34,1.36,0.64,1)",
  };
}

/* ─────────────────────────── Component ─────────────────────── */
export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView     = useInView(sectionRef, { once: true, margin: "-80px" });
  const [centerIndex, setCenterIndex] = useState(2); // SAP starts centered
  const total = certsData.length;

  const prev = useCallback(() => setCenterIndex((i) => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setCenterIndex((i) => (i + 1) % total), [total]);

  /* Keyboard navigation */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft")  prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next]);

  /* Auto-advance */
  useEffect(() => {
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [next]);

  const activeCert = certsData[centerIndex];

  return (
    <section
      ref={sectionRef}
      id="certifications"
      className="relative w-full py-24 overflow-hidden select-none bg-black"
    >
      {/* ── Ambient background glows ── */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-violet-600/5 blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] rounded-full bg-amber-500/4 blur-[100px] pointer-events-none" />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at center, ${activeCert.glowColor.replace("0.8","0.06").replace("0.95","0.06")} 0%, transparent 70%)`,
          transition: "background 0.6s ease",
        }}
      />

      {/* ── Section header ── */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center gap-2 text-center mb-2 px-6"
      >
        <span className="text-[9px] font-mono tracking-[0.4em] text-neutral-500 uppercase">
          — Credentials —
        </span>
        <h2 className="text-3xl lg:text-4xl font-display font-extrabold text-white mt-1">
          My <span className="text-amber-400">Certifications</span>
        </h2>
        <div className="w-10 h-0.5 bg-amber-500 rounded-full mt-2" />
      </motion.div>

      {/* ── 3D Card Carousel ── */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative flex items-center justify-center mx-auto"
        style={{ height: 420, maxWidth: 1100, perspective: "1400px" }}
      >
        {certsData.map((cert, i) => {
          const offset = getVisualOffset(i, centerIndex, total);
          if (Math.abs(offset) > 2) return null;
          const isCenter = offset === 0;
          const cStyle   = cardTransform(offset);

          return (
            <div
              key={cert.id}
              onClick={() => !isCenter && setCenterIndex(i)}
              style={cStyle}
              className="w-[210px] rounded-2xl flex flex-col overflow-hidden cursor-pointer"
            >
              {/* Top accent bar */}
              <div
                className="w-full h-[3px] flex-shrink-0"
                style={{ background: isCenter ? cert.accentTop : "rgba(255,255,255,0.07)" }}
              />

              {/* Card body */}
              <div
                className="flex flex-col flex-1 p-5 gap-4"
                style={{
                  background: isCenter
                    ? "rgba(20,20,20,0.92)"
                    : "rgba(14,14,14,0.82)",
                  borderTop: "none",
                  borderRight: isCenter
                    ? "1px solid rgba(212,175,55,0.35)"
                    : "1px solid rgba(255,255,255,0.06)",
                  borderBottom: isCenter
                    ? "1px solid rgba(212,175,55,0.35)"
                    : "1px solid rgba(255,255,255,0.06)",
                  borderLeft: isCenter
                    ? "1px solid rgba(212,175,55,0.35)"
                    : "1px solid rgba(255,255,255,0.06)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  borderBottomLeftRadius: 16,
                  borderBottomRightRadius: 16,
                  boxShadow: isCenter
                    ? `0 0 55px 10px ${activeCert.glowColor}, 0 0 14px 2px ${activeCert.glowColor}`
                    : "none",
                }}
              >
                {/* Logo box */}
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center self-center"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: isCenter
                      ? `1px solid ${cert.glowColor.replace("0.8","0.35").replace("0.95","0.35")}`
                      : "1px solid rgba(255,255,255,0.07)",
                    boxShadow: isCenter
                      ? `0 0 20px ${cert.glowColor.replace("0.8","0.25").replace("0.95","0.25")}`
                      : "none",
                  }}
                >
                  {cert.logo}
                </div>

                {/* Text info */}
                <div className="flex flex-col gap-1 text-center">
                  <h3
                    className="text-[12.5px] font-display font-bold leading-snug"
                    style={{ color: isCenter ? "#ffffff" : "#888888" }}
                  >
                    {cert.title}
                  </h3>
                  <span
                    className="text-[10px] font-mono mt-0.5"
                    style={{ color: isCenter ? "rgba(212,175,55,0.9)" : "#4a4a4a" }}
                  >
                    {cert.issuer}
                  </span>
                  <span
                    className="text-[9px] font-mono mt-0.5"
                    style={{ color: isCenter ? "#777777" : "#3a3a3a" }}
                  >
                    {cert.date}
                  </span>
                </div>

                {/* View Credential button */}
                <a
                  href={cert.credUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center justify-center gap-1.5 py-2 rounded-full text-[10px] font-mono font-bold mt-auto transition-all duration-300"
                  style={
                    isCenter
                      ? {
                          background: "linear-gradient(135deg,#d4af37,#f4c542)",
                          color: "#0a0a0a",
                          boxShadow: "0 4px 20px rgba(212,175,55,0.45)",
                        }
                      : {
                          background: "rgba(255,255,255,0.04)",
                          color: "#555555",
                          border: "1px solid rgba(255,255,255,0.07)",
                        }
                  }
                >
                  View Credential
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* ── Navigation row ── */}
      <div className="flex items-center justify-center gap-6 mt-10">
        {/* Left arrow */}
        <button
          onClick={prev}
          aria-label="Previous certification"
          className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#aaaaaa",
          }}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Dot indicators */}
        <div className="flex items-center gap-2">
          {certsData.map((_, i) => (
            <button
              key={i}
              onClick={() => setCenterIndex(i)}
              aria-label={`Go to certification ${i + 1}`}
              className="rounded-full transition-all duration-300"
              style={{
                width:  i === centerIndex ? 20 : 6,
                height: 6,
                background: i === centerIndex ? "#d4af37" : "rgba(255,255,255,0.18)",
              }}
            />
          ))}
        </div>

        {/* Right arrow */}
        <button
          onClick={next}
          aria-label="Next certification"
          className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#aaaaaa",
          }}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* ── Active cert label ── */}
      <AnimatePresence mode="wait">
        <motion.p
          key={centerIndex}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
          className="text-center text-[10px] font-mono mt-4"
          style={{ color: "rgba(212,175,55,0.65)" }}
        >
          {activeCert.issuer} &middot; {activeCert.date}
        </motion.p>
      </AnimatePresence>
    </section>
  );
}
