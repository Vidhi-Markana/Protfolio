"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, MotionConfig, useInView, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, Volume2, VolumeX } from "lucide-react";

const VIDEO = "/assets/waling_video_bgremove.webm";
/** Last frame of the video, for browsers that can't show its transparency (Safari) and for reduced motion. */
const STILL = "/assets/hero_portrait.webp";
/** The walk ends and the camera moves in from here on. */
const CLOSE_UP_AT = 6;

const ease = [0.16, 1, 0.3, 1] as const;
const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease } },
};
const riseMasked: Variants = {
  hidden: { y: "108%" },
  show: { y: "0%", transition: { duration: 1.2, ease } },
};

const iconClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/30 text-neutral-200 transition-colors duration-300 hover:border-white hover:bg-white hover:text-black";
const outlineClass =
  "flex items-center gap-2 rounded-full border border-white/35 bg-black/20 px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black";

const socials = [
  { icon: Github, label: "GitHub profile", href: "https://github.com/Vidhi-Markana" },
  { icon: Linkedin, label: "LinkedIn profile", href: "https://linkedin.com/in/vidhi-markana" },
  { icon: Mail, label: "Email Vidhi", href: "mailto:vidhimarkana@gmail.com" },
];

/** True if the top left pixel, which should be see-through, was drawn solid. */
function losesTransparency(video: HTMLVideoElement) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;
  ctx.drawImage(video, 0, 0, 8, 8, 0, 0, 1, 1);
  return ctx.getImageData(0, 0, 1, 1).data[3] > 128;
}

export default function Hero({ startAnimation }: { startAnimation: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const visible = useInView(videoRef);
  const [isMuted, setIsMuted] = useState(true);
  const [closeUp, setCloseUp] = useState(false);
  const [showStill, setShowStill] = useState(false);

  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  const figureY = useTransform(scrollY, [0, 800], [0, 90]);

  // Plays once and rests on the close-up. Off screen it pauses, so scrolling stays smooth.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !startAnimation) return;
    if (!visible) video.pause();
    else if (!video.ended) video.play().catch(() => setShowStill(true));
  }, [visible, startAnimation]);

  const handleLoaded = () => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || (videoRef.current && losesTransparency(videoRef.current))) setShowStill(true);
  };
  // The video can be ready before React is listening
  useEffect(() => {
    if (videoRef.current && videoRef.current.readyState >= 2) handleLoaded();
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    if (!video.muted && video.ended) {
      video.currentTime = 0;
      setCloseUp(false);
      video.play().catch(() => {});
    }
  };

  const figureClass =
    "absolute left-1/2 top-[7svh] h-[76svh] w-auto max-w-none -translate-x-1/2 wide:bottom-0 wide:top-auto wide:h-[98svh]";

  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        style={{ opacity }}
        className="relative z-10 h-[100svh] min-h-[480px] w-full overflow-hidden wide:min-h-[360px]"
      >
        {/* Vidhi, lit from behind. On wide screens this fills the half left of centre. */}
        <motion.div style={{ y: figureY }} className="absolute inset-0 wide:right-[52%] wide:left-auto wide:w-[46%] wide:min-w-[60svh]">
          <motion.div
            aria-hidden="true"
            className="absolute left-1/2 top-[-4svh] h-[86svh] w-[86svh] -translate-x-1/2 bg-[radial-gradient(closest-side,#d79a41_0%,#9a6523_28%,#4b300f_56%,transparent_100%)] wide:top-[2svh] wide:h-[104svh] wide:w-[104svh]"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={startAnimation ? { opacity: 0.85, scale: 1 } : undefined}
            transition={{ duration: 2, ease }}
          />
          {showStill ? (
            // eslint-disable-next-line @next/next/no-img-element -- already a small, final-size WebP
            <img src={STILL} alt="Vidhi Markana" className={figureClass} />
          ) : (
            <video
              ref={videoRef}
              src={VIDEO}
              aria-label="Vidhi Markana walks in and smiles"
              muted
              playsInline
              preload="auto"
              onLoadedData={handleLoaded}
              onTimeUpdate={(e) => setCloseUp(e.currentTarget.currentTime > CLOSE_UP_AT)}
              className={figureClass}
            />
          )}
          {/* Grounds the close-up, where the picture is cut off at the bottom */}
          <div
            aria-hidden="true"
            className={`absolute inset-x-[-20%] bottom-0 hidden h-[34%] bg-[linear-gradient(to_top,#09090b_26%,transparent)] transition-opacity duration-1000 wide:block ${
              closeUp || showStill ? "opacity-100" : "opacity-0"
            }`}
          />
        </motion.div>

        {/* Phones and upright tablets: the text sits over the lower part of the picture */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(to_top,#09090b_52%,rgba(9,9,11,0.75)_72%,transparent)] wide:hidden"
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={startAnimation ? "show" : "hidden"}
          className="relative mx-auto flex h-full max-w-6xl flex-col justify-end px-4 pb-6 sm:px-8 sm:pb-10 md:px-12 wide:ml-[50%] wide:mr-0 wide:max-w-[36rem] wide:justify-center wide:pb-0 wide:pl-0 wide:pt-[8svh]"
        >
          <h1 className="font-display text-[clamp(3rem,17.5vw,8.5rem)] font-semibold leading-[0.95] tracking-tight text-[#f1ede4] wide:text-[clamp(3rem,min(8vw,16svh),8.5rem)] flat:flex flat:gap-[0.25em] flat:text-[min(6.4vw,15svh)]">
            {["Er. Vidhi", "Markana"].map((word) => (
              <span key={word} className="block overflow-hidden pb-[0.06em]">
                <motion.span variants={riseMasked} className="block">
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={rise} className="mt-3 font-display text-2xl text-[#f3c567] sm:text-3xl">
            AI/ML Engineer
          </motion.p>
          <motion.p variants={rise} className="mt-2 max-w-md text-base leading-relaxed text-neutral-200 sm:text-lg">
            Building AI for genomics, healthcare and speech.
          </motion.p>

          <motion.div variants={rise} className="mt-6 flex flex-wrap gap-2.5 wide:mt-7 compact:mt-5">
            <Link
              href="/projects"
              className="group flex items-center gap-2 rounded-full bg-[#f1ede4] px-5 py-3.5 sm:px-6 text-sm font-semibold text-black transition-colors duration-300 hover:bg-[#f3c567]"
            >
              View my work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            {process.env.RESUME_URL ? (
              <a href={process.env.RESUME_URL} target="_blank" className={outlineClass}>
                Resume <Download className="h-4 w-4" />
              </a>
            ) : (
              <Link href="/contact" className={outlineClass}>
                Contact me
              </Link>
            )}
          </motion.div>

          <motion.div variants={rise} className="mt-6 flex items-center gap-2.5 wide:mt-8 compact:hidden flat:hidden">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={href}
                href={href}
                {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                aria-label={label}
                className={iconClass}
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
            {!showStill && (
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Turn video sound on" : "Turn video sound off"}
                className={`${iconClass} cursor-pointer`}
              >
                {isMuted ? <VolumeX className="h-[18px] w-[18px]" /> : <Volume2 className="h-[18px] w-[18px]" />}
              </button>
            )}
          </motion.div>
        </motion.div>
      </motion.section>
    </MotionConfig>
  );
}
