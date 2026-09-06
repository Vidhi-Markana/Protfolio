"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useInView, useScroll, useTransform } from "framer-motion";
import {
  Brain,
  Users,
  Compass,
  Zap,
  Sparkles,
  RefreshCw,
  Shuffle,
  RotateCw,
} from "lucide-react";

interface SkillNode {
  name: string;
  level: string;
  icon: React.ReactNode;
  color: string;
}

interface SubCube {
  id: number; // unique identifier to track identity during shuffles
  posX: number;
  posY: number;
  posZ: number;
  borderColor: string;
  glowColor: string;
  front?: SkillNode;
  right?: SkillNode;
  back?: SkillNode;
  left?: SkillNode;
  top?: SkillNode;
  bottom?: SkillNode;
}

interface SoftSkill {
  title: string;
  desc: string;
  stat: string;
  statLabel: string;
  icon: React.ReactNode;
  gradient: string;
}

const softSkills: SoftSkill[] = [
  {
    title: "Problem Solving",
    desc: "Analytical approach to dissecting complex system logic and optimization challenges.",
    stat: "98%",
    statLabel: "Resolution Efficiency",
    icon: <Brain className="w-5 h-5 text-amber-400" />,
    gradient: "from-amber-500/10 to-transparent",
  },
  {
    title: "Team Collaboration",
    desc: "Experienced in git workflows, peer code reviews, and aligning engineering outcomes.",
    stat: "Active",
    statLabel: "Peer Alignment",
    icon: <Users className="w-5 h-5 text-violet-400" />,
    gradient: "from-violet-500/10 to-transparent",
  },
  {
    title: "Adaptability",
    desc: "Fast learner eager to master emerging frameworks, hardware components, and AI trends.",
    stat: "High",
    statLabel: "Framework Transition",
    icon: <Compass className="w-5 h-5 text-cyan-400" />,
    gradient: "from-cyan-500/10 to-transparent",
  },
  {
    title: "Product Ownership",
    desc: "Dedicated to delivering high-fidelity interfaces, clean documentation, and reliable APIs.",
    stat: "100%",
    statLabel: "Sprint Delivery",
    icon: <Zap className="w-5 h-5 text-rose-400" />,
    gradient: "from-rose-500/10 to-transparent",
  },
  {
    title: "Time Management",
    desc: "Structured task prioritization and agile focus to meet sprint execution deadlines.",
    stat: "Top Tier",
    statLabel: "Sprint Execution",
    icon: <Sparkles className="w-5 h-5 text-emerald-400" />,
    gradient: "from-emerald-500/10 to-transparent",
  },
  {
    title: "Continuous Learning",
    desc: "Staying ahead of technological shifts, exploring new frameworks, and active research.",
    stat: "Daily",
    statLabel: "Knowledge Velocity",
    icon: <Brain className="w-5 h-5 text-rose-400" />,
    gradient: "from-rose-500/10 to-transparent",
  },
];

// High-fidelity SVG Logos for technologies
const PythonLogo = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M12 2c-5.5 0-5 2-5 4v2h5v1H7c-2 0-4 .5-4 3v5c0 2.5 2 3 4 3h2v-2c0-1.5 1-3 3-3h3c1.5 0 2-1 2-2V8c0-2.5-1.5-6-7-6zm-2 2.5c.5 0 .8.3.8.8s-.3.8-.8.8-.8-.3-.8-.8.3-.8.8-.8zm4 15c-.5 0-.8-.3-.8-.8s.3-.8.8-.8.8.3.8.8-.3.8-.8.8z" />
  </svg>
);

const ReactLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(30 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(90 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(150 12 12)" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
  </svg>
);

const NodeLogo = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M12 2L3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2zm6.7 13.8l-6.7 3.9-6.7-3.9V8.2l6.7-3.9 6.7 3.9v7.6z" />
  </svg>
);

const DatabaseLogo = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M12 2C6.48 2 2 4.48 2 7v10c0 2.52 4.48 5 10 5s10-2.48 10-5V7c0-2.52-4.48-5-10-5zm0 3c4.13 0 7 1.57 7 2s-2.87 2-7 2-7-1.57-7-2 2.87-2 7-2zm0 14c-4.13 0-7-1.57-7-2v-2.5c1.67 1 4.25 1.5 7 1.5s5.33-.5 7-1.5V17c0 .43-2.87 2-7 2zm0-5c-4.13 0-7-1.57-7-2v-2.5c1.67 1 4.25 1.5 7 1.5s5.33-.5 7-1.5V12c0 .43-2.87 2-7 2z" />
  </svg>
);

const BrainLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1 0-3.12 3 3 0 0 1 0-4.88 2.5 2.5 0 0 1 0-3.12A2.5 2.5 0 0 1 9.5 2z" />
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 0-3.12 3 3 0 0 0 0-4.88 2.5 2.5 0 0 0 0-3.12A2.5 2.5 0 0 0 14.5 2z" />
  </svg>
);

const FastApiLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);

const GitLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
    <circle cx="18" cy="18" r="3" />
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M18 15V9a4 4 0 0 0-4-4H9" />
    <line x1="6" y1="9" x2="6" y2="15" />
  </svg>
);

const SparklesLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
    <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m10.607 10.607l.707-.707" />
  </svg>
);

const CpuLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <line x1="9" y1="9" x2="9" y2="15" />
    <line x1="15" y1="9" x2="15" y2="15" />
  </svg>
);

const CodeLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const TSLogo = () => (
  <div className="font-sans font-black text-[9px] bg-cyan-500 text-black px-1.5 py-0.5 rounded border border-cyan-400 leading-none">TS</div>
);

const JSLogo = () => (
  <div className="font-sans font-black text-[9px] bg-yellow-400 text-black px-1.5 py-0.5 rounded border border-yellow-300 leading-none">JS</div>
);

const CPPSvg = () => (
  <div className="font-sans font-black text-[9px] bg-violet-600 text-white px-1.5 py-0.5 rounded border border-violet-500 leading-none">C++</div>
);

// Initial Solved State of the 2x2x2 Rubik sub-cubes
const initialSubCubes: SubCube[] = [
  {
    id: 0, posX: -45, posY: -45, posZ: 45,
    borderColor: "border-amber-500/50",
    glowColor: "rgba(245, 158, 11, 0.3)",
    front: { name: "Python", level: "92%", icon: <PythonLogo />, color: "text-amber-400" },
    left: { name: "FastAPI", level: "83%", icon: <FastApiLogo />, color: "text-amber-400" },
    top: { name: "PyTorch", level: "88%", icon: <BrainLogo />, color: "text-amber-400" },
  },
  {
    id: 1, posX: 45, posY: -45, posZ: 45,
    borderColor: "border-cyan-500/50",
    glowColor: "rgba(6, 182, 212, 0.3)",
    front: { name: "React.js", level: "88%", icon: <ReactLogo />, color: "text-cyan-400" },
    right: { name: "TypeScript", level: "84%", icon: <TSLogo />, color: "text-cyan-400" },
    top: { name: "JavaScript", level: "90%", icon: <JSLogo />, color: "text-cyan-400" },
  },
  {
    id: 2, posX: -45, posY: 45, posZ: 45,
    borderColor: "border-emerald-500/50",
    glowColor: "rgba(16, 185, 129, 0.3)",
    front: { name: "Node.js", level: "82%", icon: <NodeLogo />, color: "text-emerald-400" },
    left: { name: "Docker", level: "78%", icon: <SparklesLogo />, color: "text-emerald-400" },
    bottom: { name: "Linux OS", level: "80%", icon: <CpuLogo />, color: "text-emerald-400" },
  },
  {
    id: 3, posX: 45, posY: 45, posZ: 45,
    borderColor: "border-violet-500/50",
    glowColor: "rgba(139, 92, 246, 0.3)",
    front: { name: "MongoDB", level: "80%", icon: <DatabaseLogo />, color: "text-violet-400" },
    right: { name: "SQL DBs", level: "81%", icon: <DatabaseLogo />, color: "text-violet-400" },
    bottom: { name: "C++ / IoT", level: "76%", icon: <CPPSvg />, color: "text-violet-400" },
  },
  {
    id: 4, posX: -45, posY: -45, posZ: -45,
    borderColor: "border-amber-500/50",
    glowColor: "rgba(245, 158, 11, 0.3)",
    back: { name: "ML Core", level: "86%", icon: <BrainLogo />, color: "text-amber-400" },
    left: { name: "Algorithms", level: "82%", icon: <CpuLogo />, color: "text-amber-400" },
    top: { name: "Analytics", level: "84%", icon: <SparklesLogo />, color: "text-amber-400" },
  },
  {
    id: 5, posX: 45, posY: -45, posZ: -45,
    borderColor: "border-cyan-500/50",
    glowColor: "rgba(6, 182, 212, 0.3)",
    back: { name: "Next.js", level: "85%", icon: <ReactLogo />, color: "text-cyan-400" },
    right: { name: "Tailwind", level: "90%", icon: <CodeLogo />, color: "text-cyan-400" },
    top: { name: "Web API", level: "92%", icon: <CodeLogo />, color: "text-cyan-400" },
  },
  {
    id: 6, posX: -45, posY: 45, posZ: -45,
    borderColor: "border-emerald-500/50",
    glowColor: "rgba(16, 185, 129, 0.3)",
    back: { name: "Git/GitHub", level: "85%", icon: <GitLogo />, color: "text-emerald-400" },
    left: { name: "Express", level: "80%", icon: <NodeLogo />, color: "text-emerald-400" },
    bottom: { name: "Bash Shell", level: "78%", icon: <CpuLogo />, color: "text-emerald-400" },
  },
  {
    id: 7, posX: 45, posY: 45, posZ: -45,
    borderColor: "border-violet-500/50",
    glowColor: "rgba(139, 92, 246, 0.3)",
    back: { name: "ESP32/IoT", level: "82%", icon: <CpuLogo />, color: "text-violet-400" },
    right: { name: "Arduino ID", level: "80%", icon: <CpuLogo />, color: "text-violet-400" },
    bottom: { name: "Sensors", level: "85%", icon: <SparklesLogo />, color: "text-violet-400" },
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.92, 1, 1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.3, 1, 1, 0.4]);
  const rotateXTransform = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [12, 0, 0, -8]);

  // 3D Motion values for global cube rotation
  const x = useMotionValue(-15);
  const y = useMotionValue(45);

  const rotateX = useSpring(x, { stiffness: 60, damping: 15 });
  const rotateY = useSpring(y, { stiffness: 60, damping: 15 });

  const [isDragging, setIsDragging] = useState(false);

  // Rubik Cube Interactive Play States
  const [subCubes, setSubCubes] = useState<SubCube[]>(initialSubCubes);
  const [activeMove, setActiveMove] = useState<{ layer: string; angle: number } | null>(null);

  // Auto-rotating animation
  useEffect(() => {
    let animationFrame: number;
    let angleY = 45;
    let angleX = -15;

    const animate = () => {
      if (!isDragging && !activeMove) {
        angleY += 0.25;
        angleX = -15 + Math.sin(angleY * 0.05) * 5;
        y.set(angleY);
        x.set(angleX);
      }
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isDragging, activeMove, x, y]);

  const handlePointerDown = () => {
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    x.set(x.get() - e.movementY * 0.45);
    y.set(y.get() + e.movementX * 0.45);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  // Face rotation helpers
  const rotateCubeY = (c: SubCube): SubCube => ({
    ...c,
    front: c.left,
    right: c.front,
    back: c.right,
    left: c.back,
  });

  const rotateCubeX = (c: SubCube): SubCube => ({
    ...c,
    front: c.bottom,
    top: c.front,
    back: c.top,
    bottom: c.back,
  });

  // Execute actual state permutation after layer animation completes
  const performMoveStateChange = (layer: string) => {
    setSubCubes((prev) => {
      const next = [...prev];

      if (layer === "top") {
        // U Clockwise: Cubes 0, 1, 5, 4 are affected.
        // Index swaps: 1 gets 0, 5 gets 1, 4 gets 5, 0 gets 4.
        const c0 = next[0];
        const c1 = next[1];
        const c4 = next[4];
        const c5 = next[5];

        next[1] = rotateCubeY(c0);
        next[5] = rotateCubeY(c1);
        next[4] = rotateCubeY(c5);
        next[0] = rotateCubeY(c4);
      } else if (layer === "bottom") {
        // D Clockwise: Cubes 2, 3, 7, 6 are affected.
        // Index swaps: 3 gets 2, 7 gets 3, 6 gets 7, 2 gets 6.
        const c2 = next[2];
        const c3 = next[3];
        const c6 = next[6];
        const c7 = next[7];

        next[3] = rotateCubeY(c2);
        next[7] = rotateCubeY(c3);
        next[6] = rotateCubeY(c7);
        next[2] = rotateCubeY(c6);
      } else if (layer === "right") {
        // R Clockwise: Cubes 1, 3, 7, 5 are affected.
        // Index swaps: 3 gets 1, 7 gets 3, 5 gets 7, 1 gets 5.
        const c1 = next[1];
        const c3 = next[3];
        const c5 = next[5];
        const c7 = next[7];

        next[3] = rotateCubeX(c1);
        next[7] = rotateCubeX(c3);
        next[5] = rotateCubeX(c7);
        next[1] = rotateCubeX(c5);
      } else if (layer === "left") {
        // L Clockwise: Cubes 0, 2, 6, 4 are affected.
        // Index swaps: 2 gets 0, 6 gets 2, 4 gets 6, 0 gets 4.
        const c0 = next[0];
        const c2 = next[2];
        const c4 = next[4];
        const c6 = next[6];

        next[2] = rotateCubeX(c0);
        next[6] = rotateCubeX(c2);
        next[4] = rotateCubeX(c6);
        next[0] = rotateCubeX(c4);
      }

      return next;
    });
  };

  const triggerMove = (layer: string) => {
    if (activeMove) return;
    // 1. Trigger transition angle
    setActiveMove({ layer, angle: 90 });
    // 2. Wait for 400ms animation curve, then swap state
    setTimeout(() => {
      performMoveStateChange(layer);
      setActiveMove(null);
    }, 400);
  };

  // Scramble sequence player
  const scrambleCube = () => {
    if (activeMove) return;
    const moves = ["top", "bottom", "left", "right"];
    let i = 0;
    const interval = setInterval(() => {
      if (i < 6) {
        const randomMove = moves[Math.floor(Math.random() * moves.length)];
        triggerMove(randomMove);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 550);
  };

  const solveCube = () => {
    if (activeMove) return;
    setSubCubes(initialSubCubes);
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      style={{ perspective: "1000px" }}
      className="relative z-10 w-full min-h-screen py-16 sm:py-20 px-3.5 xs:px-4 sm:px-8 md:px-12 lg:px-24 bg-black overflow-hidden flex flex-col justify-between select-none"
    >
      {/* Background neon glows */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-amber-500/4 blur-[110px] pointer-events-none" />

      <motion.div
        style={{
          scale,
          opacity,
          rotateX: rotateXTransform,
          transformStyle: "preserve-3d",
        }}
        className="w-full flex-1 flex flex-col justify-between max-w-6xl mx-auto"
      >
        {/* ── Top Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-1.5 text-center mb-8 sm:mb-12"
      >
        <div className="flex items-center gap-2">
          <div className="h-px w-6 bg-neutral-800" />
          <span className="text-[8.5px] xs:text-[9px] sm:text-[10px] font-mono tracking-[0.35em] text-neutral-500 uppercase">Capabilities</span>
          <div className="h-px w-6 bg-neutral-800" />
        </div>
        <h2 className="text-2xl xs:text-3xl lg:text-4xl font-display font-extrabold text-white">
          Skills & <span className="text-amber-500">Expertise</span>
        </h2>
        <div className="w-8 h-0.5 bg-amber-500 rounded-full mt-2" />
      </motion.div>

      {/* ── Main Layout Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start flex-1">
        
        {/* Left Column: Interactive 2x2x2 Rubik Cube */}
        <div className="lg:col-span-6 flex flex-col items-center justify-start gap-4 relative min-h-[380px] sm:min-h-[420px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 justify-center mb-4 sm:mb-6 animate-pulse"
          >
            <Sparkles className="w-4 h-4 text-violet-500" />
            <span className="text-xs sm:text-sm font-display font-bold text-white uppercase tracking-wider">
              Technical Skills
            </span>
          </motion.div>

          {/* 3D Viewport container with responsive scaling */}
          <div
            style={{ perspective: "1000px", touchAction: "none" }}
            className="w-[240px] h-[240px] xs:w-[280px] xs:h-[280px] sm:w-[320px] sm:h-[320px] flex items-center justify-center cursor-grab active:cursor-grabbing pointer-events-auto scale-[0.82] xs:scale-90 sm:scale-100 transition-transform"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          >
            {/* Global Rotator block (Solid 3D Cube container) */}
            <motion.div
              style={{
                width: 170,
                height: 170,
                transformStyle: "preserve-3d",
                rotateX,
                rotateY,
              }}
              className="relative"
            >
              {subCubes.map((cube, idx) => {
                // Determine slot coordinates based on the sub-cube's ID configuration
                // Slots are absolute 3D target coordinates
                const isLeft = idx === 0 || idx === 2 || idx === 4 || idx === 6;
                const isTop = idx === 0 || idx === 1 || idx === 4 || idx === 5;
                const isBack = idx >= 4;

                const posX = isLeft ? -45 : 45;
                const posY = isTop ? -45 : 45;
                const posZ = isBack ? -45 : 45;

                // Check if this sub-cube is currently rotating in the active layer move animation
                let rotateTransform = "";
                let isCubeInMovingLayer = false;

                if (activeMove) {
                  if (activeMove.layer === "top" && isTop) {
                    isCubeInMovingLayer = true;
                    rotateTransform = `rotateY(${activeMove.angle}deg)`;
                  } else if (activeMove.layer === "bottom" && !isTop) {
                    isCubeInMovingLayer = true;
                    rotateTransform = `rotateY(${activeMove.angle}deg)`;
                  } else if (activeMove.layer === "right" && !isLeft) {
                    isCubeInMovingLayer = true;
                    rotateTransform = `rotateX(${-activeMove.angle}deg)`;
                  } else if (activeMove.layer === "left" && isLeft) {
                    isCubeInMovingLayer = true;
                    rotateTransform = `rotateX(${-activeMove.angle}deg)`;
                  }
                }

                return (
                  <div
                    key={cube.id} // key stays linked to the unique sub-cube ID to let React keep its state/identity
                    style={{
                      position: "absolute",
                      width: 80,
                      height: 80,
                      top: "50%",
                      left: "50%",
                      transform: isCubeInMovingLayer
                        ? `${rotateTransform} translate3d(calc(${posX}px - 40px), calc(${posY}px - 40px), ${posZ}px)`
                        : `translate3d(calc(${posX}px - 40px), calc(${posY}px - 40px), ${posZ}px)`,
                      transformStyle: "preserve-3d",
                      transition: isCubeInMovingLayer ? "transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)" : "none",
                    }}
                  >
                    {/* Front Face */}
                    <div
                      style={{
                        position: "absolute",
                        width: 80,
                        height: 80,
                        transform: "rotateY(0deg) translateZ(40px)",
                        boxShadow: cube.front ? `inset 0 0 12px ${cube.glowColor}, 0 0 5px ${cube.glowColor}` : "none",
                        backfaceVisibility: "hidden",
                      }}
                      className={`bg-neutral-950/98 border ${cube.front ? cube.borderColor : "border-neutral-900/60"} rounded-lg p-1.5 flex flex-col justify-around items-center text-center`}
                    >
                      <div className={`w-full h-full flex flex-col justify-around items-center transition-opacity duration-300 ${cube.front ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                        <div className="p-1 bg-neutral-900/60 rounded border border-neutral-800/40">
                          {cube.front?.icon}
                        </div>
                        <div>
                          <div className="text-[7.5px] font-display font-black text-white leading-none truncate w-[72px] uppercase">
                            {cube.front?.name}
                          </div>
                          <span className={`text-[7.5px] font-mono font-bold mt-0.5 block ${cube.front?.color || ""}`}>
                            {cube.front?.level}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Back Face */}
                    <div
                      style={{
                        position: "absolute",
                        width: 80,
                        height: 80,
                        transform: "rotateY(180deg) translateZ(40px)",
                        boxShadow: cube.back ? `inset 0 0 12px ${cube.glowColor}, 0 0 5px ${cube.glowColor}` : "none",
                        backfaceVisibility: "hidden",
                      }}
                      className={`bg-neutral-950/98 border ${cube.back ? cube.borderColor : "border-neutral-900/60"} rounded-lg p-1.5 flex flex-col justify-around items-center text-center`}
                    >
                      <div className={`w-full h-full flex flex-col justify-around items-center transition-opacity duration-300 ${cube.back ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                        <div className="p-1 bg-neutral-900/60 rounded border border-neutral-800/40">
                          {cube.back?.icon}
                        </div>
                        <div>
                          <div className="text-[7.5px] font-display font-black text-white leading-none truncate w-[72px] uppercase">
                            {cube.back?.name}
                          </div>
                          <span className={`text-[7.5px] font-mono font-bold mt-0.5 block ${cube.back?.color || ""}`}>
                            {cube.back?.level}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Left Face */}
                    <div
                      style={{
                        position: "absolute",
                        width: 80,
                        height: 80,
                        transform: "rotateY(-90deg) translateZ(40px)",
                        boxShadow: cube.left ? `inset 0 0 12px ${cube.glowColor}, 0 0 5px ${cube.glowColor}` : "none",
                        backfaceVisibility: "hidden",
                      }}
                      className={`bg-neutral-950/98 border ${cube.left ? cube.borderColor : "border-neutral-900/60"} rounded-lg p-1.5 flex flex-col justify-around items-center text-center`}
                    >
                      <div className={`w-full h-full flex flex-col justify-around items-center transition-opacity duration-300 ${cube.left ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                        <div className="p-1 bg-neutral-900/60 rounded border border-neutral-800/40">
                          {cube.left?.icon}
                        </div>
                        <div>
                          <div className="text-[7.5px] font-display font-black text-white leading-none truncate w-[72px] uppercase">
                            {cube.left?.name}
                          </div>
                          <span className={`text-[7.5px] font-mono font-bold mt-0.5 block ${cube.left?.color || ""}`}>
                            {cube.left?.level}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right Face */}
                    <div
                      style={{
                        position: "absolute",
                        width: 80,
                        height: 80,
                        transform: "rotateY(90deg) translateZ(40px)",
                        boxShadow: cube.right ? `inset 0 0 12px ${cube.glowColor}, 0 0 5px ${cube.glowColor}` : "none",
                        backfaceVisibility: "hidden",
                      }}
                      className={`bg-neutral-950/98 border ${cube.right ? cube.borderColor : "border-neutral-900/60"} rounded-lg p-1.5 flex flex-col justify-around items-center text-center`}
                    >
                      <div className={`w-full h-full flex flex-col justify-around items-center transition-opacity duration-300 ${cube.right ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                        <div className="p-1 bg-neutral-900/60 rounded border border-neutral-800/40">
                          {cube.right?.icon}
                        </div>
                        <div>
                          <div className="text-[7.5px] font-display font-black text-white leading-none truncate w-[72px] uppercase">
                            {cube.right?.name}
                          </div>
                          <span className={`text-[7.5px] font-mono font-bold mt-0.5 block ${cube.right?.color || ""}`}>
                            {cube.right?.level}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Top Face */}
                    <div
                      style={{
                        position: "absolute",
                        width: 80,
                        height: 80,
                        transform: "rotateX(90deg) translateZ(40px)",
                        boxShadow: cube.top ? `inset 0 0 12px ${cube.glowColor}, 0 0 5px ${cube.glowColor}` : "none",
                        backfaceVisibility: "hidden",
                      }}
                      className={`bg-neutral-950/98 border ${cube.top ? cube.borderColor : "border-neutral-900/60"} rounded-lg p-1.5 flex flex-col justify-around items-center text-center`}
                    >
                      <div className={`w-full h-full flex flex-col justify-around items-center transition-opacity duration-300 ${cube.top ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                        <div className="p-1 bg-neutral-900/60 rounded border border-neutral-800/40">
                          {cube.top?.icon}
                        </div>
                        <div>
                          <div className="text-[7.5px] font-display font-black text-white leading-none truncate w-[72px] uppercase">
                            {cube.top?.name}
                          </div>
                          <span className={`text-[7.5px] font-mono font-bold mt-0.5 block ${cube.top?.color || ""}`}>
                            {cube.top?.level}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Face */}
                    <div
                      style={{
                        position: "absolute",
                        width: 80,
                        height: 80,
                        transform: "rotateX(-90deg) translateZ(40px)",
                        boxShadow: cube.bottom ? `inset 0 0 12px ${cube.glowColor}, 0 0 5px ${cube.glowColor}` : "none",
                        backfaceVisibility: "hidden",
                      }}
                      className={`bg-neutral-950/98 border ${cube.bottom ? cube.borderColor : "border-neutral-900/60"} rounded-lg p-1.5 flex flex-col justify-around items-center text-center`}
                    >
                      <div className={`w-full h-full flex flex-col justify-around items-center transition-opacity duration-300 ${cube.bottom ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                        <div className="p-1 bg-neutral-900/60 rounded border border-neutral-800/40">
                          {cube.bottom?.icon}
                        </div>
                        <div>
                          <div className="text-[7.5px] font-display font-black text-white leading-none truncate w-[72px] uppercase">
                            {cube.bottom?.name}
                          </div>
                          <span className={`text-[7.5px] font-mono font-bold mt-0.5 block ${cube.bottom?.color || ""}`}>
                            {cube.bottom?.level}
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* ── Rubik Interactive Controls ── */}
          <div className="flex flex-col gap-2.5 sm:gap-3 w-full max-w-xs mt-2 sm:mt-4">
            
            {/* Scramble & Reset Actions */}
            <div className="flex gap-2">
              <button
                onClick={scrambleCube}
                disabled={!!activeMove}
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 xs:py-2 px-2.5 xs:px-3 rounded-full border border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/10 text-amber-400 text-[9px] xs:text-[10px] font-mono font-bold uppercase transition-all tracking-wider disabled:opacity-40 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Scramble</span>
              </button>
              <button
                onClick={solveCube}
                disabled={!!activeMove}
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 xs:py-2 px-2.5 xs:px-3 rounded-full border border-neutral-800 bg-neutral-900/40 hover:bg-neutral-900/80 hover:border-neutral-700 text-neutral-400 hover:text-white text-[9px] xs:text-[10px] font-mono uppercase transition-all tracking-wider disabled:opacity-40 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Cube</span>
              </button>
            </div>

            {/* Individual Layer Rotations */}
            <div className="bg-neutral-900/20 border border-neutral-800/50 rounded-2xl p-2.5 sm:p-3 flex flex-col gap-2">
              <span className="text-[7px] xs:text-[7.5px] font-mono text-neutral-500 uppercase tracking-widest text-center block">
                Manual Layer Rotations
              </span>
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                <button
                  onClick={() => triggerMove("top")}
                  disabled={!!activeMove}
                  className="flex items-center justify-center gap-1.5 py-1.5 px-2 bg-neutral-900/50 hover:bg-neutral-950 border border-neutral-800 rounded-lg text-[8.5px] xs:text-[9px] font-mono text-neutral-300 hover:text-white disabled:opacity-40 cursor-pointer"
                >
                  <RotateCw className="w-3 h-3 text-cyan-400 flex-shrink-0" />
                  <span>Top Layer</span>
                </button>
                <button
                  onClick={() => triggerMove("bottom")}
                  disabled={!!activeMove}
                  className="flex items-center justify-center gap-1.5 py-1.5 px-2 bg-neutral-900/50 hover:bg-neutral-950 border border-neutral-800 rounded-lg text-[8.5px] xs:text-[9px] font-mono text-neutral-300 hover:text-white disabled:opacity-40 cursor-pointer"
                >
                  <RotateCw className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                  <span>Bottom Layer</span>
                </button>
                <button
                  onClick={() => triggerMove("left")}
                  disabled={!!activeMove}
                  className="flex items-center justify-center gap-1.5 py-1.5 px-2 bg-neutral-900/50 hover:bg-neutral-950 border border-neutral-800 rounded-lg text-[8.5px] xs:text-[9px] font-mono text-neutral-300 hover:text-white disabled:opacity-40 cursor-pointer"
                >
                  <RotateCw className="w-3 h-3 text-amber-400 flex-shrink-0" />
                  <span>Left Layer</span>
                </button>
                <button
                  onClick={() => triggerMove("right")}
                  disabled={!!activeMove}
                  className="flex items-center justify-center gap-1.5 py-1.5 px-2 bg-neutral-900/50 hover:bg-neutral-950 border border-neutral-800 rounded-lg text-[8.5px] xs:text-[9px] font-mono text-neutral-300 hover:text-white disabled:opacity-40 cursor-pointer"
                >
                  <RotateCw className="w-3 h-3 text-violet-400 flex-shrink-0" />
                  <span>Right Layer</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Soft Skills (Dashboard-style Grid Cards) */}
        <div className="lg:col-span-6 flex flex-col justify-start gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-1 sm:mb-2"
          >
            <Sparkles className="w-4 h-4 text-violet-500" />
            <span className="text-xs sm:text-sm font-display font-bold text-white uppercase tracking-wider">
              Professional Value
            </span>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 xs:gap-3.5 sm:gap-4">
            {softSkills.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3, scale: 1.01 }}
                className={`bg-neutral-900/20 border border-neutral-800/50 rounded-2xl p-3.5 xs:p-4 sm:p-4.5 backdrop-blur-md bg-gradient-to-br ${card.gradient} flex flex-col justify-between gap-3 sm:gap-4`}
              >
                <div className="flex items-start justify-between">
                  <span className="w-7.5 h-7.5 xs:w-8 xs:h-8 rounded-lg bg-neutral-950 border border-neutral-900 flex items-center justify-center">
                    {card.icon}
                  </span>
                  <div className="text-right">
                    <span className="text-[6.5px] xs:text-[7px] font-mono text-neutral-500 uppercase tracking-widest block">
                      {card.statLabel}
                    </span>
                    <span className="text-[11px] xs:text-xs font-mono font-bold text-white block mt-0.5">
                      {card.stat}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-[11px] xs:text-xs font-display font-bold text-white tracking-wide">
                    {card.title}
                  </h4>
                  <p className="text-[9.5px] xs:text-[10px] text-neutral-500 leading-normal mt-0.5 sm:mt-1">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
      </motion.div>
    </section>
  );
}
