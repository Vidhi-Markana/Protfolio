"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Milestone {
  year: string;
  role: string;
  company: string;
  desc: string;
}

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  const milestones: Milestone[] = [
    {
      year: "2021 - 2022",
      role: "Higher Secondary Education",
      company: "Bhakti International School",
      desc: "Science stream with focus on Physics and Mathematics. Completed with an overall score of 85%.",
    },
    {
      year: "2022 - 2026",
      role: "B.Tech in Computer Engineering",
      company: "Pacific School of Engineering",
      desc: "Focusing on software development, data structures, cloud systems, and machine learning. Maintained a cumulative CGPA of 8.01.",
    },
    {
      year: "2024",
      role: "SAP Certification & Emerging Tech",
      company: "Code Unnati",
      desc: "Specialized training and certification programs in AI, Machine Learning, Internet of Things (IoT), and Computer Vision.",
    },
    {
      year: "2024",
      role: "AI/ML Internship",
      company: "Spark to Idea Company",
      desc: "Gained hands-on professional experience working on dataset compilation, model training, parameter tuning, and AI integration pipelines.",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Animate the vertical progress line height based on scroll
      gsap.fromTo(
        progressLineRef.current,
        { height: "0%" },
        {
          height: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      );

      // 2. Animate timeline cards reveal
      const cards = gsap.utils.toArray(".timeline-card-wrapper") as HTMLElement[];
      cards.forEach((card) => {
        const isLeft = card.classList.contains("timeline-left");
        gsap.fromTo(
          card.querySelector(".timeline-card"),
          {
            opacity: 0,
            x: isLeft ? -50 : 50,
            scale: 0.95,
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Animate node points
        gsap.fromTo(
          card.querySelector(".timeline-node"),
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: "back.out(2)",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="timeline"
      className="relative z-10 w-full py-20 sm:py-24 md:py-32 px-3.5 xs:px-4 sm:px-8 md:px-12 lg:px-24 bg-transparent overflow-hidden"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Title */}
        <div className="flex flex-col items-center text-center gap-2 sm:gap-3 mb-16 sm:mb-24">
          <span className="text-[8.5px] xs:text-[9px] sm:text-[10px] font-mono tracking-[0.3em] text-neutral-500 uppercase">
            02 / EXPERIENCE
          </span>
          <h2 className="text-3xl xs:text-4xl md:text-5xl font-display font-bold tracking-tight text-white leading-tight">
            Professional <span className="text-neutral-500">Timeline</span>
          </h2>
        </div>

        {/* Timeline body */}
        <div className="relative w-full flex flex-col items-stretch">
          {/* Central Track Line */}
          <div className="timeline-line" />
          
          {/* Animated Progress Line */}
          <div ref={progressLineRef} className="timeline-progress-line" />

          {/* Milestones mapped */}
          {milestones.map((ms, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={index}
                className={`timeline-card-wrapper relative min-h-[160px] sm:min-h-[180px] flex flex-col md:flex-row items-center w-full mb-8 sm:mb-12 md:mb-16 last:mb-0 ${
                  isEven ? "timeline-left" : "timeline-right md:flex-row-reverse"
                }`}
              >
                {/* Desktop spacing on opposite side */}
                <div className="hidden md:block w-1/2" />

                {/* Vertical Line Anchor Point */}
                <div className="timeline-node absolute left-[20px] md:left-1/2 transform -translate-x-[6px] md:-translate-x-[6px] w-3.5 h-3.5 rounded-full bg-black border-[3px] border-neutral-600 z-10 group-hover:border-amber-500 transition-colors duration-300" />

                {/* Milestone Card */}
                <div className="w-full md:w-1/2 pl-10 xs:pl-12 md:pl-0 md:px-12 flex justify-start isEven:justify-end">
                  <div className="timeline-card w-full max-w-lg glass-panel p-4 xs:p-5 sm:p-6 rounded-xl relative shadow-lg group">
                    {/* Glowing highlight indicator */}
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-neutral-800 group-hover:bg-amber-500 rounded-l-xl transition-colors duration-400" />
                    
                    <div className="flex flex-col gap-1.5 sm:gap-2">
                      <span className="text-[11px] xs:text-xs font-mono text-gold-accent font-bold tracking-wider">
                        {ms.year}
                      </span>
                      <h3 className="text-base xs:text-lg font-display font-bold text-white tracking-wide">
                        {ms.role}
                      </h3>
                      <span className="text-[11px] xs:text-xs text-neutral-400 font-mono">
                        {ms.company}
                      </span>
                      <p className="text-neutral-400 text-xs sm:text-[13px] md:text-sm leading-relaxed mt-1 sm:mt-2">
                        {ms.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
