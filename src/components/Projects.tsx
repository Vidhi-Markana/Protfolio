"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Github, ChevronLeft, ChevronRight,
  Activity, Lightbulb, Mic, Play, Pause, X,
  Store, Brain, Briefcase
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface StatusItem { label: string; value: string; valueColor?: string; }
interface HowItWorksStep { icon: string; title: string; desc: string; }
interface FooterStat { icon: React.ReactNode | string; label: string; value: string; }

interface Project {
  id: string;
  projectNum: string;
  navIcon: React.ReactNode;
  tag: string;
  subCategory: string;
  titleLine1: string;
  titleLine2: string;
  fullTitle: string;
  desc: string;
  features: string[];
  tech: string[];
  github: string;
  live: string;
  accentColor: string;
  statusItems: StatusItem[];
  howItWorks: HowItWorksStep[];
  footerStats: FooterStat[];
}

const projectsData: Project[] = [
  {
    id: "01",
    projectNum: "PROJECT 01",
    navIcon: <Lightbulb className="w-8 h-8 sm:w-10 sm:h-10 text-amber-300 drop-shadow-[0_0_16px_rgba(251,191,36,0.9)]" />,
    tag: "IOT",
    subCategory: "IoT / Embedded System",
    titleLine1: "AUTOMATIC",
    titleLine2: "NIGHT LAMP",
    fullTitle: "AUTOMATIC NIGHT LAMP",
    desc: "Smart ambient lighting controller using ESP32 that automatically detects darkness via LDR sensor and controls high-voltage relay to turn ON the lamp.",
    features: ["Real-time Light Detection", "Automatic Relay Control", "Low Power Optimized", "Smart & Efficient"],
    tech: ["ESP32", "LDR Sensor", "Relay Module", "Arduino", "C++"],
    github: "https://github.com/Vidhi-Markana",
    live: "#",
    accentColor: "#f59e0b",
    statusItems: [
      { label: "Light Level", value: "221 lux", valueColor: "#f59e0b" },
      { label: "Lamp Status", value: "ON", valueColor: "#22c55e" },
      { label: "Relay Status", value: "ACTIVE", valueColor: "#22c55e" },
      { label: "Power Usage", value: "0.45 W", valueColor: "#e5e5e5" },
    ],
    howItWorks: [
      { icon: "💡", title: "LDR reads ambient light", desc: "Continuously monitors surrounding light level." },
      { icon: "⚙️", title: "ESP32 processes data", desc: "Checks if light level is below threshold." },
      { icon: "⚡", title: "Relay activates", desc: "High-voltage relay is triggered." },
      { icon: "🔆", title: "Lamp turns ON", desc: "Illumination is provided automatically." },
    ],
    footerStats: [
      { icon: "⚡", label: "Real-time Response", value: "< 500ms" },
      { icon: "🌱", label: "Low Power Design", value: "Optimized for efficiency" },
      { icon: "🛡️", label: "Reliable & Safe", value: "Isolated relay protection" },
      { icon: "</>", label: "Open Source", value: "Code available on GitHub" },
    ],
  },
  {
    id: "02",
    projectNum: "PROJECT 02",
    navIcon: (
      <div className="flex flex-col items-center justify-center">
        <span className="text-[8px] sm:text-[9px] font-mono font-black text-emerald-300 bg-emerald-950/90 px-1 py-0.2 rounded border border-emerald-500/40 mb-0.5">24 H</span>
        <Store className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-400 drop-shadow-[0_0_14px_rgba(52,211,153,0.8)]" />
      </div>
    ),
    tag: "FULL STACK",
    subCategory: "Full Stack / Web App",
    titleLine1: "SMART",
    titleLine2: "CANTEEN",
    fullTitle: "SMART CANTEEN",
    desc: "A digital canteen management platform offering frictionless QR ordering, real-time ticket fulfillment tracking for chefs, and a clean administrative dashboard for metrics.",
    features: ["Secured QR code menu ordering", "Live order telemetry for chefs", "Admin sales metrics dashboard", "MongoDB database sync"],
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/Vidhi-Markana/smart_canteen",
    live: "#",
    accentColor: "#10b981",
    statusItems: [
      { label: "Active Orders", value: "128", valueColor: "#10b981" },
      { label: "Today Revenue", value: "₹4,250", valueColor: "#22c55e" },
      { label: "Queue Status", value: "LIVE", valueColor: "#22c55e" },
      { label: "DB Sync", value: "Online", valueColor: "#e5e5e5" },
    ],
    howItWorks: [
      { icon: "📱", title: "Customer scans QR", desc: "Opens menu instantly in the browser." },
      { icon: "🛒", title: "Places order", desc: "Order pushed to chef queue in real time." },
      { icon: "👨‍🍳", title: "Chef fulfills", desc: "Status updates tracked on dashboard." },
      { icon: "📊", title: "Admin monitors", desc: "Revenue and queue metrics visualised." },
    ],
    footerStats: [
      { icon: "⚡", label: "Real-time Queue", value: "WebSocket push" },
      { icon: "🌱", label: "No App Install", value: "100% browser-based" },
      { icon: "🛡️", label: "Secure Auth", value: "JWT + bcrypt" },
      { icon: "</>", label: "Open Source", value: "Code available on GitHub" },
    ],
  },
  {
    id: "03",
    projectNum: "PROJECT 03",
    navIcon: <Brain className="w-8 h-8 sm:w-10 sm:h-10 text-pink-400 drop-shadow-[0_0_16px_rgba(244,114,182,0.8)]" />,
    tag: "AI / MENTAL HEALTH",
    subCategory: "AI / Speech Emotion Recognition",
    titleLine1: "MOODSENCE",
    titleLine2: "AI",
    fullTitle: "MOODSENCE AI",
    desc: "Speech and audio emotion recognition platform. Uses deep learning to capture client sentiment and recommend music playlists corresponding to their mood.",
    features: ["Speech emotion recognition pipelines", "Personalised Spotify recommendations", "Audio frequency waveform tracking", "Real-time mood analytics logging"],
    tech: ["Python", "Gradio", "Whisper", "MusicGen", "Audiocraft", "Librosa"],
    github: "https://github.com/Vidhi-Markana",
    live: "#",
    accentColor: "#f43f5e",
    statusItems: [
      { label: "Detected Mood", value: "Happy", valueColor: "#f43f5e" },
      { label: "Confidence", value: "92.4%", valueColor: "#22c55e" },
      { label: "Model Status", value: "RUNNING", valueColor: "#22c55e" },
      { label: "Latency", value: "1.2 s", valueColor: "#e5e5e5" },
    ],
    howItWorks: [
      { icon: "🎙️", title: "User speaks", desc: "Whisper transcribes audio in real time." },
      { icon: "🧠", title: "Model classifies", desc: "Deep learning predicts emotional state." },
      { icon: "🎵", title: "Playlist generated", desc: "MusicGen creates matching tracks." },
      { icon: "📈", title: "Analytics logged", desc: "Mood history stored for insights." },
    ],
    footerStats: [
      { icon: "⚡", label: "Inference Speed", value: "~1.2 seconds" },
      { icon: "🌱", label: "Model", value: "Whisper + MusicGen" },
      { icon: "🛡️", label: "Privacy", value: "Local processing" },
      { icon: "</>", label: "Open Source", value: "Code available on GitHub" },
    ],
  },
  {
    id: "04",
    projectNum: "PROJECT 04",
    navIcon: <Briefcase className="w-8 h-8 sm:w-10 sm:h-10 text-cyan-400 drop-shadow-[0_0_16px_rgba(34,211,238,0.8)]" />,
    tag: "AI / RECRUITMENT",
    subCategory: "AI / LLM Candidate Matching",
    titleLine1: "HIRESENSE",
    titleLine2: "AI",
    fullTitle: "HIRESENSE AI",
    desc: "AI-powered resume screening platform that parses and evaluates candidates using LLM pipelines to find the best match candidates for a job description.",
    features: ["Automated Resume Parsing", "Semantic Skill Matching", "Candidate Fit Indexing", "Fast Evaluation Pipelines"],
    tech: ["React", "Python", "FastAPI", "LLM", "NLP"],
    github: "https://github.com/Vidhi-Markana/HireSenseAI",
    live: "#",
    accentColor: "#06b6d4",
    statusItems: [
      { label: "Evaluation Model", value: "GPT-4o / LLaMA 3", valueColor: "#06b6d4" },
      { label: "Match Precision", value: "94.8%", valueColor: "#22c55e" },
      { label: "API Sync", value: "Active", valueColor: "#22c55e" },
      { label: "Index Engine", value: "FastAPI", valueColor: "#e5e5e5" },
    ],
    howItWorks: [
      { icon: "📄", title: "Upload Resume", desc: "PDF content extracted and segmented automatically." },
      { icon: "⚙️", title: "Analyze Job Desc", desc: "Keywords and semantic expectations parsed." },
      { icon: "🧠", title: "AI Scoring Match", desc: "LLM computes suitability and scores profile." },
      { icon: "📈", title: "Rank Candidates", desc: "Recruiters get visual rank indexing." },
    ],
    footerStats: [
      { icon: "⚡", label: "Analysis Speed", value: "< 900ms" },
      { icon: "🌱", label: "Vector DB", value: "ChromaDB/Local" },
      { icon: "🛡️", label: "Secure Data", value: "GDPR Compliant" },
      { icon: "</>", label: "Open Source", value: "Code available on GitHub" },
    ],
  },
];

/* ─── Interactive Sandbox Previews for Modal ─── */
function NightLampWidget({ accent }: { accent: string }) {
  const [ldrVal, setLdrVal] = useState(221);
  const lampOn = ldrVal < 235;
  return (
    <div className="flex flex-col items-center justify-center gap-3 w-full h-full">
      <div className="relative flex items-center justify-center">
        {lampOn && (
          <div className="absolute w-24 h-24 rounded-full blur-3xl opacity-30 pointer-events-none"
            style={{ background: accent }} />
        )}
        <Lightbulb
          className={`w-20 h-20 transition-all duration-700 ${lampOn ? "text-yellow-300" : "text-neutral-700"}`}
          style={lampOn ? { filter: `drop-shadow(0 0 20px ${accent})` } : {}}
        />
      </div>
      <div className="flex gap-4 text-center">
        <div className="rounded-lg px-2.5 py-1.5 bg-black/60 border border-white/10">
          <div className="text-[8px] font-mono text-neutral-400 uppercase tracking-wider">LDR Sensor</div>
          <div className="text-xs font-mono font-bold mt-0.5" style={{ color: accent }}>{ldrVal} lux</div>
        </div>
        <div className="rounded-lg px-2.5 py-1.5 bg-black/60 border border-white/10">
          <div className="text-[8px] font-mono text-neutral-400 uppercase tracking-wider">Lamp</div>
          <div className={`text-xs font-mono font-bold mt-0.5 ${lampOn ? "text-green-400" : "text-neutral-600"}`}>{lampOn ? "ON" : "OFF"}</div>
        </div>
      </div>
      <div className="w-full max-w-xs flex flex-col gap-1">
        <div className="flex justify-between text-[8px] font-mono text-neutral-400">
          <span>☀️ BRIGHT</span>
          <span className="font-bold" style={{ color: accent }}>LIGHT LEVEL: {ldrVal} lux</span>
          <span>🌙 DARK</span>
        </div>
        <input
          type="range" min={100} max={400} value={ldrVal}
          onChange={(e) => setLdrVal(Number(e.target.value))}
          className="w-full h-1.5 rounded-full cursor-pointer appearance-none bg-neutral-700"
          style={{ accentColor: accent }}
        />
      </div>
    </div>
  );
}

function CanteenWidget({ accent }: { accent: string }) {
  return (
    <div className="flex gap-2.5 w-full h-full items-stretch">
      <div className="flex-1 flex flex-col gap-1.5 rounded-xl p-2.5 bg-black/40 border border-white/10">
        <span className="text-[8px] font-mono text-neutral-400 uppercase tracking-widest">Dashboard Metrics</span>
        <div className="grid grid-cols-2 gap-1.5">
          {[{ l: "Active Orders", v: "128" }, { l: "Revenue", v: "₹4,250" }].map((s) => (
            <div key={s.l} className="rounded-lg p-1.5 bg-black/60 border border-white/5">
              <div className="text-[7px] text-neutral-400">{s.l}</div>
              <div className="text-xs font-mono font-bold text-white mt-0.5">{s.v}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-1 mt-0.5">
          {[{ n: "Veg Pizza #304", s: "Preparing", c: "#f59e0b" }, { n: "Burger #305", s: "Delivering", c: accent }].map((o) => (
            <div key={o.n} className="flex justify-between items-center px-2 py-1 rounded text-[8px] bg-black/50">
              <span className="text-neutral-300">{o.n}</span>
              <span className="font-mono font-bold" style={{ color: o.c }}>{o.s}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="w-24 flex flex-col gap-1 rounded-xl p-2 flex-shrink-0 bg-neutral-900 border border-white/10">
        <div className="flex justify-between text-[7px] pb-1 border-b border-white/10">
          <span className="font-bold text-white">Menu</span>
          <span style={{ color: accent }}>Cart(0)</span>
        </div>
        {[{ n: "Veg Pizza", p: "₹120" }, { n: "Burger", p: "₹80" }, { n: "Coffee", p: "₹60" }].map((f) => (
          <div key={f.n} className="p-1 rounded flex justify-between bg-black/50 border border-white/5">
            <span className="text-[7px] font-bold text-white truncate">{f.n}</span>
            <span className="text-[7px] font-mono" style={{ color: accent }}>{f.p}</span>
          </div>
        ))}
        <button className="w-full rounded py-0.5 text-[7px] font-mono font-bold text-black mt-auto" style={{ background: accent }}>ORDER</button>
      </div>
    </div>
  );
}

function FeelifyWidget({ accent }: { accent: string }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(35);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setProgress((p) => p >= 100 ? 0 : p + 1), 500);
    return () => clearInterval(t);
  }, [playing]);
  return (
    <div className="flex gap-2.5 w-full h-full items-stretch">
      <div className="flex-1 flex flex-col items-center justify-center gap-2 rounded-xl p-2.5 bg-black/40 border border-white/10">
        <span className="text-[8px] font-mono text-neutral-400 uppercase tracking-widest">Voice Emotion Analysis</span>
        <motion.button onClick={() => setPlaying(!playing)}
          className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
          style={{ background: `${accent}15`, border: `1px solid ${accent}40`, color: accent }}
          animate={playing ? { scale: [1, 1.1, 1] } : {}}
          transition={{ repeat: Infinity, duration: 1.5 }}>
          <Mic className="w-4 h-4" />
        </motion.button>
        <div className="flex items-center gap-1 h-6">
          {[1,2,3,4,5,6,7,8].map((b) => (
            <motion.div key={b}
              animate={playing ? { height: [4, 4 + (b * 2.5 % 14), 4] } : { height: 4 }}
              transition={{ repeat: Infinity, duration: 0.5 + b * 0.07, ease: "easeInOut" }}
              className="w-1 rounded-full" style={{ background: `${accent}99` }} />
          ))}
        </div>
        <span className="text-[8px] font-mono font-bold" style={{ color: accent }}>
          {playing ? "Classifying Mood..." : "Happy // 92.4% Conf."}
        </span>
      </div>
      <div className="flex-1 flex flex-col gap-1.5">
        <span className="text-[8px] font-mono text-neutral-400 uppercase tracking-widest">Recommended Playlists</span>
        {[{ t: "Happy Hits", s: "Recommended for you" }, { t: "Chill Vibes", s: "Relaxing acoustic" }].map((pl) => (
          <div key={pl.t} className="flex justify-between items-center p-1.5 rounded-lg bg-black/40 border border-white/10">
            <div>
              <div className="text-[8px] font-bold text-white">{pl.t}</div>
              <div className="text-[6px] text-neutral-400">{pl.s}</div>
            </div>
            <span className="text-[7px] font-mono" style={{ color: accent }}>Play</span>
          </div>
        ))}
        <div className="flex gap-2 items-center p-1.5 rounded-xl mt-auto bg-black/50 border border-white/10">
          <button onClick={() => setPlaying(!playing)}
            className="w-6 h-6 rounded-full flex items-center justify-center text-black flex-shrink-0 cursor-pointer"
            style={{ background: accent }}>
            {playing ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5 fill-black" />}
          </button>
          <div className="flex-1 min-w-0">
            <div className="text-[8px] font-bold text-white truncate">Happy Vibes</div>
            <div className="w-full h-1 rounded-full mt-1 overflow-hidden bg-white/10">
              <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, background: accent }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HireSenseWidget({ accent }: { accent: string }) {
  const [jobTitle, setJobTitle] = useState("React Developer");
  const candidates = [
    { name: "Vidhi Markana", match: "97%", role: "React Developer" },
    { name: "John Doe", match: "82%", role: "Full Stack" },
    { name: "Alice Smith", match: "64%", role: "Backend Dev" },
  ];
  return (
    <div className="flex flex-col gap-2 w-full h-full justify-center">
      <span className="text-[8px] font-mono text-neutral-400 uppercase tracking-widest text-center">Recruiter Match Engine</span>
      <div className="flex gap-1 justify-center">
        {["React Developer", "AI Engineer"].map((title) => (
          <button
            key={title}
            onClick={() => setJobTitle(title)}
            className="px-2 py-0.5 rounded text-[7px] font-mono font-bold cursor-pointer transition-all"
            style={jobTitle === title
              ? { background: accent, color: "#000" }
              : { background: "rgba(255,255,255,0.05)", color: "#888", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            {title}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-1.5 mt-0.5">
        {candidates.map((c, i) => {
          const score = jobTitle === "React Developer"
            ? c.match
            : (c.role === "AI Engineer" || c.name === "Vidhi Markana" ? "95%" : (i === 1 ? "91%" : "48%"));
          return (
            <div
              key={c.name}
              className="flex justify-between items-center p-1.5 rounded-lg bg-black/40 border border-white/5"
            >
              <div>
                <div className="text-[9px] font-bold text-white leading-none">{c.name}</div>
                <div className="text-[7px] text-neutral-400 mt-0.5">{c.role}</div>
              </div>
              <div
                className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded"
                style={{
                  color: parseInt(score) > 80 ? "#22c55e" : accent,
                  background: parseInt(score) > 80 ? "rgba(34,197,94,0.1)" : `${accent}15`
                }}
              >
                {score} Match
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Detail Modal Dialog ─── */
function DetailModal({ proj, onClose }: { proj: Project; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 15 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-neutral-950/98 border rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]"
        style={{
          borderColor: `${proj.accentColor}40`,
          boxShadow: `0 0 50px -10px ${proj.accentColor}30, 0 20px 40px -10px rgba(0,0,0,0.9)`,
        }}
      >
        <div
          className="h-1 w-full"
          style={{ background: `linear-gradient(90deg, transparent, ${proj.accentColor}, transparent)` }}
        />

        <motion.button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full flex items-center justify-center border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white transition-all cursor-pointer"
          whileHover={{ rotate: 90 }}
          whileTap={{ scale: 0.9 }}
        >
          <X className="w-3.5 h-3.5" />
        </motion.button>

        <div className="flex flex-col md:flex-row overflow-y-auto flex-1 min-h-0">
          <div
            className="flex-1 flex flex-col justify-center items-center p-5 relative min-h-[220px] border-b md:border-b-0 md:border-r border-white/5"
            style={{ background: "rgba(0,0,0,0.3)" }}
          >
            <div
              className="absolute inset-0 pointer-events-none filter blur-3xl opacity-20"
              style={{ background: `radial-gradient(circle at center, ${proj.accentColor} 0%, transparent 65%)` }}
            />
            <div className="relative z-10 w-full max-w-[260px]">
              <span className="text-[8px] font-mono tracking-widest text-neutral-400 uppercase block mb-4 text-center">
                Interactive Sandbox Preview
              </span>
              {proj.id === "01" && <NightLampWidget accent={proj.accentColor} />}
              {proj.id === "02" && <CanteenWidget accent={proj.accentColor} />}
              {proj.id === "03" && <FeelifyWidget accent={proj.accentColor} />}
              {proj.id === "04" && <HireSenseWidget accent={proj.accentColor} />}
            </div>
          </div>

          <div className="w-full md:w-[350px] p-5 flex flex-col gap-4 overflow-y-auto">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-wider">{proj.projectNum}</span>
                <span
                  className="text-[8px] font-mono tracking-wide px-2 py-0.5 rounded-full border uppercase font-semibold"
                  style={{
                    borderColor: `${proj.accentColor}40`,
                    color: proj.accentColor,
                    background: `${proj.accentColor}15`
                  }}
                >
                  {proj.tag}
                </span>
              </div>
              <h3 className="text-xl font-display font-black text-white tracking-wide">
                {proj.fullTitle}
              </h3>
              <p className="text-neutral-400 text-xs mt-2 leading-relaxed">
                {proj.desc}
              </p>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5 pb-1 border-b border-white/5">
                <span className="text-[8px] font-mono tracking-widest text-neutral-400 uppercase">Live Telemetry</span>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[8px] font-mono text-green-400 font-bold uppercase">Online</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-1.5 mt-1">
                {proj.statusItems.map((s, si) => (
                  <div key={si} className="p-2 rounded-lg border border-white/5 bg-white/[0.02]">
                    <div className="text-[7px] font-mono text-neutral-500 uppercase">{s.label}</div>
                    <div className="text-xs font-mono font-bold mt-0.5" style={{ color: s.valueColor ?? "#e5e5e5" }}>
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[8px] font-mono tracking-widest text-neutral-400 uppercase block mb-2 pb-1 border-b border-white/5">
                Architecture Flow
              </span>
              <div className="flex flex-col gap-2">
                {proj.howItWorks.map((step, si) => (
                  <div key={si} className="flex gap-2.5 items-start p-1.5 rounded-lg bg-white/[0.01]">
                    <div
                      className="w-6 h-6 rounded-md flex items-center justify-center text-[10px] flex-shrink-0 border"
                      style={{ background: `${proj.accentColor}10`, borderColor: `${proj.accentColor}30` }}
                    >
                      {step.icon}
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-white">{step.title}</div>
                      <div className="text-[9px] text-neutral-400 leading-tight">{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2 mt-1">
              <a
                href={proj.live}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-[10px] font-mono font-bold text-black transition-all hover:scale-[1.02]"
                style={{
                  background: `linear-gradient(135deg, ${proj.accentColor}, ${proj.accentColor}dd)`,
                  boxShadow: `0 4px 15px ${proj.accentColor}30`
                }}
              >
                LIVE DEMO <Activity className="w-3.5 h-3.5" />
              </a>
              <a
                href={proj.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-[10px] font-mono font-bold border transition-all hover:bg-white/5 hover:scale-[1.02]"
                style={{
                  borderColor: "rgba(255,255,255,0.15)",
                  color: "#e5e5e5",
                  background: "rgba(255,255,255,0.03)"
                }}
              >
                VIEW CODE <Github className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap border-t border-white/5 bg-black/40">
          {proj.footerStats.map((s, si) => (
            <div key={si} className="flex-1 flex items-center gap-2 px-4 py-2.5 min-w-[130px] border-r border-white/5 last:border-r-0">
              <span className="text-base">{s.icon}</span>
              <div>
                <div className="text-[7px] font-mono text-neutral-500 uppercase tracking-wide">{s.label}</div>
                <div className="text-[10px] font-mono text-neutral-300 font-bold">{s.value}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Mechanical Conveyor Belt Roller ─── */
function ConveyorRoller({ rotationDeg }: { rotationDeg: number }) {
  return (
    <div
      className="flex items-center justify-center relative w-6 h-6 rounded-full border border-neutral-700/80 bg-gradient-to-br from-neutral-800 to-neutral-950 shadow-inner flex-shrink-0"
      style={{ transform: `rotate(${rotationDeg}deg)` }}
    >
      <div className="w-4 h-4 rounded-full border border-neutral-600/70 flex items-center justify-center relative">
        <div className="flex items-center gap-0.5">
          <div className="w-1 h-1 rounded-full bg-neutral-400 shadow-[0_0_3px_rgba(255,255,255,0.5)]" />
          <div className="w-1 h-1 rounded-full bg-neutral-400 shadow-[0_0_3px_rgba(255,255,255,0.5)]" />
        </div>
      </div>
    </div>
  );
}

/* ─── Main Controlled Conveyor Belt Section with Pinning ─── */
export default function Projects() {
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const total = projectsData.length;

  // Float progress from 0.0 (Card 1) to (total - 1) (Card 4)
  const [currentFloat, setCurrentFloat] = useState(0);
  const [modalProj, setModalProj] = useState<Project | null>(null);

  const activeIdx = Math.min(total - 1, Math.max(0, Math.round(currentFloat)));
  const rollerRotation = currentFloat * 360; // Exact rotation linked to position

  // GSAP ScrollTrigger pinning & scroll scrubbing
  useEffect(() => {
    if (!pinContainerRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        id: "projects-conveyor-pin",
        trigger: pinContainerRef.current,
        start: "top top",
        end: `+=${(total - 1) * 650}`, // Scroll runway for 4 cards
        pin: sectionRef.current,
        scrub: 0.5, // Crisp 0.5s scrub that stops immediately when scroll stops
        anticipatePin: 1,
        onUpdate: (self) => {
          // self.progress smoothly goes from 0.0 to 1.0 during the pinned scroll
          const floatVal = self.progress * (total - 1);
          setCurrentFloat(floatVal);
        },
      });
    }, pinContainerRef);

    return () => ctx.revert();
  }, [total]);

  // Programmatic smooth scroll to project on click
  const scrollToProject = useCallback((targetIdx: number) => {
    const st = ScrollTrigger.getById("projects-conveyor-pin");
    if (st) {
      const targetScroll = st.start + (targetIdx / (total - 1)) * (st.end - st.start);
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    } else {
      setCurrentFloat(targetIdx);
    }
  }, [total]);

  const prevProject = useCallback(() => {
    scrollToProject(Math.max(0, activeIdx - 1));
  }, [activeIdx, scrollToProject]);

  const nextProject = useCallback(() => {
    scrollToProject(Math.min(total - 1, activeIdx + 1));
  }, [activeIdx, total, scrollToProject]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalProj) return;
      if (e.key === "ArrowLeft") prevProject();
      if (e.key === "ArrowRight") nextProject();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [prevProject, nextProject, modalProj]);

  // Touch swipe detection for mobile screens
  const touchStartX = useRef(0);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) {
      nextProject();
    } else if (diff < -45) {
      prevProject();
    }
  };

  return (
    // Outer scroll container that defines the pinned scroll runway
    <div
      ref={pinContainerRef}
      id="projects"
      className="relative w-full bg-transparent"
    >
      {/* Pinned Viewport Section that stays stationary while scrolling */}
      <section
        ref={sectionRef}
        className="w-full h-[100dvh] min-h-[520px] max-h-[100dvh] flex flex-col justify-between items-center py-3 sm:py-5 px-3 sm:px-6 overflow-hidden bg-transparent select-none relative"
      >
        {/* Ambient Glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[500px] sm:h-[500px] rounded-full blur-[140px] opacity-15 pointer-events-none"
            style={{ background: "#f59e0b" }}
          />
        </div>

        <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-between h-full max-h-[660px] py-1 relative z-10">
          {/* ─── Header Section ─── */}
          <div className="text-center relative z-10 flex flex-col items-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <div className="w-6 sm:w-12 h-px bg-neutral-700" />
              <span className="text-[7.5px] xs:text-[8.5px] sm:text-[10px] font-mono tracking-[0.25em] uppercase text-neutral-400 font-medium">
                FEATURED PROJECTS
              </span>
              <div className="w-6 sm:w-12 h-px bg-neutral-700" />
            </div>

            <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-display font-black tracking-tight text-white uppercase leading-tight">
              Horizontal <span className="text-amber-500 drop-shadow-[0_0_20px_rgba(245,158,11,0.5)]">Conveyor Belt</span>
            </h2>

            <p className="text-neutral-400 text-[9.5px] xs:text-[10px] sm:text-xs font-sans mt-0.5 max-w-md px-2">
              Scroll or swipe horizontally to explore detailed analytics.
            </p>
          </div>

          {/* ─── Conveyor Belt Rail ─── */}
          <div 
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative w-full flex items-center justify-center min-h-[280px] xs:min-h-[300px] sm:min-h-[340px] my-auto"
          >
            {/* Left Arrow */}
            <button
              onClick={prevProject}
              disabled={activeIdx === 0}
              aria-label="Previous project"
              className={`absolute left-0.5 xs:left-1 sm:left-2 md:-left-4 z-30 w-7.5 h-7.5 xs:w-8.5 xs:h-8.5 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border border-neutral-700/80 bg-neutral-950/90 text-neutral-300 shadow-[0_4px_15px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-300 ${
                activeIdx === 0
                  ? "opacity-25 cursor-not-allowed"
                  : "hover:bg-neutral-850 hover:text-white hover:border-amber-500/60 hover:shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:scale-105 cursor-pointer"
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
            </button>

            {/* Conveyor Cards Container */}
            <div className="relative w-full h-[270px] xs:h-[290px] sm:h-[330px] flex items-center justify-center overflow-visible">
              {projectsData.map((proj, idx) => {
                // Calculate position relative to scroll float
                const diff = idx - currentFloat;
                const dist = Math.abs(diff);
                const scale = Math.max(0.80, 1.0 - dist * 0.16);
                const opacity = Math.max(0.25, 1.0 - dist * 0.65);
                const zIndex = Math.round(20 - dist * 5);
                const isActive = idx === activeIdx;

                return (
                  <div
                    key={proj.id}
                    onClick={() => {
                      if (isActive) {
                        setModalProj(proj);
                      } else {
                        scrollToProject(idx);
                      }
                    }}
                    className={`absolute w-[190px] xs:w-[215px] sm:w-[245px] md:w-[270px] h-[260px] xs:h-[285px] sm:h-[315px] md:h-[335px] rounded-2xl p-3.5 xs:p-4 sm:p-5 flex flex-col justify-between cursor-pointer select-none transition-all duration-100 ease-out backdrop-blur-xl ${
                      isActive ? "bg-neutral-950/95" : "bg-neutral-950/80"
                    }`}
                    style={{
                      transform: `translateX(calc(${diff} * var(--conveyor-spacing, 245px))) scale(${scale})`,
                      opacity,
                      zIndex,
                      border: isActive
                        ? `2px solid ${proj.accentColor}`
                        : "1px solid rgba(255, 255, 255, 0.08)",
                      boxShadow: isActive
                        ? `0 0 30px -5px ${proj.accentColor}35, inset 0 0 20px ${proj.accentColor}08, 0 20px 40px -15px rgba(0,0,0,0.9)`
                        : "0 10px 25px -10px rgba(0,0,0,0.7)",
                    }}
                  >
                    {/* Header Number */}
                    <div className="text-center">
                      <span className="text-[8.5px] xs:text-[9px] sm:text-[10px] font-mono tracking-[0.2em] text-neutral-400 uppercase font-semibold">
                        {proj.projectNum}
                      </span>
                    </div>

                    {/* Center Icon Pod */}
                    <div className="flex flex-col items-center justify-center my-auto">
                      <div
                        className="relative w-14 h-14 xs:w-16 xs:h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center transition-transform duration-300"
                        style={{
                          background: isActive
                            ? `radial-gradient(circle, ${proj.accentColor}25 0%, rgba(15,15,18,0.9) 75%)`
                            : "radial-gradient(circle, rgba(255,255,255,0.03) 0%, rgba(10,10,12,0.9) 75%)",
                          border: isActive
                            ? `1px solid ${proj.accentColor}60`
                            : "1px solid rgba(255,255,255,0.06)",
                          boxShadow: isActive ? `0 0 20px ${proj.accentColor}20` : "none",
                        }}
                      >
                        {isActive && (
                          <div
                            className="absolute inset-0 rounded-full blur-xl opacity-35"
                            style={{ background: proj.accentColor }}
                          />
                        )}
                        <div className="relative z-10">
                          {proj.navIcon}
                        </div>
                      </div>
                    </div>

                    {/* Title & Category Tag */}
                    <div className="text-center">
                      <h3 className="text-xs xs:text-sm sm:text-base md:text-lg font-display font-black text-white tracking-wide uppercase leading-tight">
                        {proj.fullTitle}
                      </h3>
                      <p className="text-[7.5px] xs:text-[8px] sm:text-[9px] font-mono tracking-wider text-neutral-400 mt-0.5 uppercase font-semibold">
                        {proj.tag}
                      </p>
                    </div>

                    {/* Bottom CTA Text */}
                    <div className="text-center pt-1.5 xs:pt-2 border-t border-white/[0.06] mt-1.5 sm:mt-2">
                      <span
                        className={`text-[7.5px] xs:text-[8px] sm:text-[9px] font-mono tracking-[0.15em] uppercase font-bold transition-colors duration-300 ${
                          isActive ? "text-amber-400" : "text-neutral-500"
                        }`}
                        style={isActive ? { color: proj.accentColor } : {}}
                      >
                        {isActive ? "CLICK TO OPEN DETAILS" : "CLICK TO VIEW"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Arrow */}
            <button
              onClick={nextProject}
              disabled={activeIdx === total - 1}
              aria-label="Next project"
              className={`absolute right-0.5 xs:right-1 sm:right-2 md:-right-4 z-30 w-7.5 h-7.5 xs:w-8.5 xs:h-8.5 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border border-neutral-700/80 bg-neutral-950/90 text-neutral-300 shadow-[0_4px_15px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-300 ${
                activeIdx === total - 1
                  ? "opacity-25 cursor-not-allowed"
                  : "hover:bg-neutral-850 hover:text-white hover:border-amber-500/60 hover:shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:scale-105 cursor-pointer"
              }`}
            >
              <ChevronRight className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* ─── Mechanical Conveyor Belt Track ─── */}
          <div className="relative w-full max-w-3xl mx-auto px-2 sm:px-4 mt-0.5 sm:mt-1">
            <div className="relative w-full h-8 xs:h-9 sm:h-10 rounded-xl sm:rounded-full bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 border border-neutral-800 shadow-[0_10px_25px_rgba(0,0,0,0.8)] flex items-center justify-between px-3 xs:px-5 sm:px-8 overflow-hidden">
              {/* Top glowing laser rail */}
              <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-500 to-transparent shadow-[0_0_10px_#f59e0b]" />

              {/* Synchronized rollers that rotate strictly as you scroll */}
              <div className="flex items-center justify-between w-full">
                {[0, 1, 2, 3, 4, 5, 6].map((rollerIdx) => (
                  <ConveyorRoller
                    key={rollerIdx}
                    rotationDeg={rollerRotation}
                  />
                ))}
              </div>

              <div className="absolute bottom-0 inset-x-0 h-px bg-neutral-800/80" />
            </div>
          </div>

          {/* ─── Pagination Dots ─── */}
          <div className="flex items-center justify-center gap-2 xs:gap-2.5 mt-1.5 sm:mt-2">
            {projectsData.map((_, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={idx}
                  onClick={() => scrollToProject(idx)}
                  aria-label={`Go to project ${idx + 1}`}
                  className="relative p-1 cursor-pointer focus:outline-none"
                >
                  <div
                    className={`transition-all duration-300 rounded-full ${
                      isActive
                        ? "w-2.5 h-2.5 bg-amber-400 shadow-[0_0_10px_#f59e0b]"
                        : "w-1.5 h-1.5 sm:w-2 sm:h-2 border border-neutral-600 bg-neutral-900/60 hover:border-neutral-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Detailed Analytics Modal ─── */}
      <AnimatePresence>
        {modalProj && (
          <DetailModal
            proj={modalProj}
            onClose={() => setModalProj(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
