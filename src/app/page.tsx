"use client";

import { useEffect, useState } from "react";
import { useScroll, useTransform, motion, AnimatePresence } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Canvas3D from "@/components/Canvas3D";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Timeline from "@/components/Timeline";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Loader from "@/components/Loader";
import Skills from "@/components/Skills";
// import Certifications from "@/components/Certifications";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const [isLoading, setIsLoading] = useState(true);

  // Scroll transforms to fade out hero specific layers quickly
  // Total scroll length is now 5 sections, so Hero is the first ~15%
  const spotlightOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  useEffect(() => {
    // Refresh ScrollTrigger to ensure all coordinates are computed correctly after layout settling
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative bg-black min-h-screen text-white overflow-hidden selection:bg-white selection:text-black">
      {/* Preloader Overlay Screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Lenis Smooth Scroll Initializer */}
      <SmoothScroll />

      {/* Persistent Glassmorphic Navbar */}
      <Navbar />

      {/* Premium Trailing Cursor */}
      <CustomCursor active={!isLoading} />



      {/* Cinematic HTML Spotlight Glow (fades on scroll) */}
      <motion.div 
        style={{ opacity: spotlightOpacity }} 
        className="spotlight-glow" 
      />

      {/* 3D WebGL Background Scene (contains reflective metallic text & particles) */}
      <Canvas3D scrollProgress={scrollYProgress} />



      {/* HTML Content Overlay */}
      <div className="relative z-10 w-full">
        {/* Hero Section */}
        <div className="h-screen w-full relative">
          <Hero scrollProgress={scrollYProgress} startAnimation={!isLoading} />
        </div>

        {/* About Section */}
        <About />

        {/* Professional Timeline Section */}
        <Timeline />

        {/* Skills Section */}
        <Skills />

        {/* Pinned Horizontal Projects Section */}
        <Projects />

        {/* Certifications Section (Temporarily hidden)
        <Certifications />
        */}

        {/* Contact Form & Footer Section */}
        <Contact />
      </div>
    </main>
  );
}
