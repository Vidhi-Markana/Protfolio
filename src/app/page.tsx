"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Backdrop from "@/components/Backdrop";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Timeline from "@/components/Timeline";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Loader from "@/components/Loader";
import Skills from "@/components/Skills";
import { introSeen, markIntroSeen } from "@/lib/intro";
import { usePageReady } from "@/lib/pageReady";
// import Certifications from "@/components/Certifications";

export default function Home() {
  const ready = usePageReady();
  // Skip the opening curtain when coming back from a project page
  const [isLoading, setIsLoading] = useState(() => !introSeen());

  const handleIntroDone = () => {
    markIntroSeen();
    setIsLoading(false);
  };

  useEffect(() => {
    // Refresh ScrollTrigger to ensure all coordinates are computed correctly after layout settling
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative bg-black min-h-screen text-white overflow-x-clip selection:bg-white selection:text-black">
      {/* Preloader Overlay Screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader onComplete={handleIntroDone} />
        )}
      </AnimatePresence>

      {/* Lenis Smooth Scroll Initializer */}
      <SmoothScroll />

      {/* Persistent Glassmorphic Navbar */}
      <Navbar />

      {/* Premium Trailing Cursor */}
      <CustomCursor active={!isLoading} />



      <Backdrop />

      {/* HTML Content Overlay */}
      <div className="relative z-10 w-full">
        {/* Hero Section */}
        <Hero startAnimation={!isLoading && ready} />

        {/* About Section */}
        <About />

        {/* Professional Timeline Section */}
        <Timeline />

        {/* Skills Section */}
        <Skills />

        {/* Stacking Projects Section */}
        <Projects />

        {/* Certifications Section (Temporarily hidden)
        <Certifications />
        */}

        {/* Contact Form Section */}
        <Contact />

        <Footer />
      </div>
    </main>
  );
}
