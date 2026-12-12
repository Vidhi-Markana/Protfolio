"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView, useTransform, MotionValue } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Volume2, VolumeX } from "lucide-react";

const MotionLink = motion.create(Link);

export default function Hero({
  scrollProgress,
  startAnimation,
}: {
  scrollProgress: MotionValue<number>;
  startAnimation: boolean;
}) {
  // Fade out hero overlays as the user scrolls down
  const opacity = useTransform(scrollProgress, [0, 0.22], [1, 0]);
  const y = useTransform(scrollProgress, [0, 0.22], [0, -40]);

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  // Decoding the video off screen would take time away from scrolling
  const videoVisible = useInView(videoRef);
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !startAnimation) return;
    if (videoVisible) video.play().catch(() => {});
    else video.pause();
  }, [videoVisible, startAnimation]);

  const toggleMute = () => {
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  
  const fullText1 = "Er. Vidhi";
  const fullText2 = "Markana";

  useEffect(() => {
    if (!startAnimation) return;

    let index1 = 0;
    let index2 = 0;
    let isTyping1 = true;
    
    const interval = setInterval(() => {
      if (isTyping1) {
        if (index1 < fullText1.length) {
          setText1(fullText1.substring(0, index1 + 1));
          index1++;
        } else {
          isTyping1 = false;
        }
      } else {
        if (index2 < fullText2.length) {
          setText2(fullText2.substring(0, index2 + 1));
          index2++;
        } else {
          clearInterval(interval);
        }
      }
    }, 160);

    return () => clearInterval(interval);
  }, [startAnimation]);

  return (
    <motion.section
      style={{ opacity, y }}
      className="relative z-10 w-full h-[100dvh] min-h-[520px] flex flex-col justify-between p-3 xs:p-4 sm:p-6 md:p-12 pointer-events-none select-none overflow-hidden"
    >
      {/* Background walking character video - responsive scaling */}
      <div className="absolute inset-y-0 left-0 w-full md:w-1/2 flex items-end justify-center md:justify-start pointer-events-none z-0 pb-0 md:pl-[4vw] lg:pl-[7vw] opacity-75 sm:opacity-85 md:opacity-100">
        <video
          ref={videoRef}
          src="/assets/waling_video_bgremove.webm"
          loop
          muted={isMuted}
          playsInline
          className="h-[46vh] xs:h-[50vh] sm:h-[62vh] md:h-[82vh] lg:h-[86vh] max-h-[780px] w-auto object-contain mix-blend-screen select-none"
          style={{ filter: "contrast(1.35) brightness(0.85)" }}
        />
      </div>

      {/* Spacer for floating navbar */}
      <div className="w-full h-10 sm:h-14 md:h-16" />

      {/* Hero Layout: Name and Tagline */}
      <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center pointer-events-auto z-10">
        {/* Left spacer matching character width on desktop */}
        <div className="hidden md:block md:col-span-5 lg:col-span-6" />

        {/* Right Column: Name & Role */}
        <div className="col-span-12 md:col-span-7 lg:col-span-6 flex flex-col justify-center items-center md:items-start text-center md:text-left gap-2.5 sm:gap-4 md:pl-4 lg:pl-8">
          
          {/* Animated Name Title */}
          <div className="overflow-hidden">
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-extrabold tracking-tight leading-[1.08] text-white">
              {text1}
              {text1.length < fullText1.length && (
                <span className="text-amber-500 font-light ml-1 animate-pulse">|</span>
              )}
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-200 via-neutral-400 to-neutral-700">
                {text2}
              </span>
              {text1.length === fullText1.length && (
                <span className="text-amber-500 font-light ml-1 animate-pulse">|</span>
              )}
            </h1>
          </div>

          {/* Subtitle Tagline */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={startAnimation ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-1 sm:mt-2"
          >
            <p className="font-display text-2xl sm:text-3xl text-[#f3c567]">AI/ML Engineer</p>
            <p className="mt-2 max-w-md text-sm sm:text-lg leading-relaxed text-neutral-300">
              Building AI for genomics, healthcare and speech.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Footer / Controls */}
      <footer className="w-full flex justify-between items-end pointer-events-auto z-10 pb-1 sm:pb-0">
        {/* Social Links & Audio Toggle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={startAnimation ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex items-center gap-2 xs:gap-2.5 sm:gap-3.5"
        >
          <a
            href="https://github.com/Vidhi-Markana"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="w-7.5 h-7.5 xs:w-8 xs:h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-neutral-950/80 hover:bg-neutral-900 border border-neutral-800/90 text-neutral-400 hover:text-white transition-all backdrop-blur-sm"
          >
            <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>
          <a
            href="https://linkedin.com/in/vidhi-markana"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="w-7.5 h-7.5 xs:w-8 xs:h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-neutral-950/80 hover:bg-neutral-900 border border-neutral-800/90 text-neutral-400 hover:text-white transition-all backdrop-blur-sm"
          >
            <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>
          <a
            href="mailto:vidhimarkana@gmail.com"
            aria-label="Email Vidhi"
            className="w-7.5 h-7.5 xs:w-8 xs:h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-neutral-950/80 hover:bg-neutral-900 border border-neutral-800/90 text-neutral-400 hover:text-white transition-all backdrop-blur-sm"
          >
            <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>

          <button
            onClick={toggleMute}
            className="w-7.5 h-7.5 xs:w-8 xs:h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-neutral-950/80 hover:bg-neutral-900 border border-neutral-800/90 text-neutral-400 hover:text-white transition-all backdrop-blur-sm cursor-pointer"
            title={isMuted ? "Unmute Audio" : "Mute Audio"}
            aria-label={isMuted ? "Unmute Audio" : "Mute Audio"}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />}
          </button>
        </motion.div>

        {/* Scroll Down Trigger */}
        <MotionLink
          href="/#about"
          initial={{ opacity: 0 }}
          animate={startAnimation ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col items-center gap-1 cursor-pointer border-none bg-transparent outline-none"
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center text-neutral-400 font-mono tracking-widest text-[7.5px] xs:text-[8.5px] sm:text-[9px] uppercase hover:text-white transition-colors"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 mt-0.5 text-amber-500/80" />
          </motion.div>
        </MotionLink>

        {/* Current Role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={startAnimation ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="hidden sm:flex flex-col text-right text-sm text-neutral-400"
        >
          <span>Currently at</span>
          <span className="text-white mt-0.5">Dual Life Quant</span>
        </motion.div>
      </footer>
    </motion.section>
  );
}
