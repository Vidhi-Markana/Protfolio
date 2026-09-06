"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Send, ArrowUp, Github, Linkedin, Mail, Instagram, Phone, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch("https://formsubmit.co/ajax/vidhimarkana@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: `[Portfolio Inquiry] ${formData.subject}`,
          message: formData.message,
          _template: "table",
        }),
      });

      const data = await response.json();

      if (response.ok && data.success !== "false") {
        setIsSent(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
        formRef.current?.reset();
        setTimeout(() => setIsSent(false), 7000);
      } else {
        throw new Error(data.message || "Failed to send message via form service.");
      }
    } catch {
      // Fallback: trigger direct mailto if formsubmit service is unavailable
      setErrorMsg("Network service issue. Click below to send directly via your email client.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleMailtoFallback = () => {
    const subject = encodeURIComponent(formData.subject || "Project Inquiry");
    const body = encodeURIComponent(
      `Hi Vidhi,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:vidhimarkana@gmail.com?subject=${subject}&body=${body}`;
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-reveal",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="contact"
      className="relative z-10 w-full pt-20 sm:pt-28 md:pt-32 pb-8 sm:pb-12 px-3.5 xs:px-4 sm:px-8 md:px-12 lg:px-24 bg-transparent flex flex-col justify-between"
    >
      <div className="max-w-6xl mx-auto w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start mb-16 sm:mb-24">
        
        {/* Left Column: Socials and CTA copy */}
        <div className="contact-reveal lg:col-span-5 flex flex-col gap-4 sm:gap-6">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]"></span>
            <span className="text-[8.5px] xs:text-[9px] sm:text-[10px] font-mono tracking-[0.3em] text-neutral-500 uppercase">
              GET IN TOUCH
            </span>
          </div>

          <h2 className="text-3xl xs:text-4xl md:text-5xl font-display font-bold tracking-tight text-white leading-tight">
            Let&apos;s build <br />
            <span className="text-neutral-500">something great.</span>
          </h2>

          <p className="text-neutral-400 font-sans text-xs xs:text-sm md:text-base leading-relaxed">
            I am currently open to contracting opportunities, collaborative development ventures, or technical engineering roles. If you have an application to scale or an AI / IoT project to deploy, get in touch.
          </p>

          {/* Contact Methods list */}
          <div className="flex flex-col gap-3 sm:gap-4 mt-2 sm:mt-4 font-mono text-xs text-neutral-400">
            <a
              href="mailto:vidhimarkana@gmail.com"
              className="flex items-center gap-2.5 sm:gap-3 hover:text-white transition-colors py-1"
            >
              <Mail className="w-4 h-4 text-neutral-500 flex-shrink-0" />
              <span className="truncate">vidhimarkana@gmail.com</span>
            </a>
            <a
              href="tel:+919687428216"
              className="flex items-center gap-2.5 sm:gap-3 hover:text-white transition-colors py-1"
            >
              <Phone className="w-4 h-4 text-neutral-500 flex-shrink-0" />
              <span>+91 9687428216</span>
            </a>
            <a
              href="https://linkedin.com/in/vidhi-markana"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 sm:gap-3 hover:text-white transition-colors py-1"
            >
              <Linkedin className="w-4 h-4 text-neutral-500 flex-shrink-0" />
              <span className="truncate">linkedin.com/in/vidhi-markana</span>
            </a>
          </div>

          {/* Social icons row */}
          <div className="flex gap-2.5 sm:gap-3 mt-2 sm:mt-4">
            <a
              href="https://github.com/Vidhi-Markana"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full glass-panel hover:bg-white hover:text-black hover:border-white transition-all duration-300"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/vidhi-markana"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full glass-panel hover:bg-white hover:text-black hover:border-white transition-all duration-300"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/vidhu_markana06"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full glass-panel hover:bg-white hover:text-black hover:border-white transition-all duration-300"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Working Contact Form */}
        <div className="contact-reveal lg:col-span-7 w-full">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="w-full glass-panel p-4 xs:p-5 sm:p-6 md:p-8 rounded-2xl border border-white/5 shadow-2xl flex flex-col gap-4 sm:gap-5 relative overflow-hidden"
          >
            {/* Success notification overlay */}
            {isSent && (
              <div className="absolute inset-0 bg-neutral-950/98 flex flex-col items-center justify-center text-center p-6 z-20 backdrop-blur-md animate-fade-in">
                <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-3 sm:mb-4 text-emerald-400">
                  <CheckCircle2 className="w-6 h-6 sm:w-8 sm:h-8" />
                </span>
                <h4 className="text-lg sm:text-xl font-display font-bold text-white mb-2">Message Delivered!</h4>
                <p className="text-neutral-400 text-xs sm:text-sm max-w-sm mb-4">
                  Thank you for reaching out. Your message has been routed to Vidhi&apos;s primary inbox. You will receive a response shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSent(false)}
                  className="px-5 py-2 rounded-full border border-white/10 hover:border-white/30 text-xs font-mono text-neutral-300 hover:text-white uppercase transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            )}

            {/* Error fallback alert */}
            {errorMsg && (
              <div className="p-3 sm:p-3.5 rounded-xl border border-rose-500/30 bg-rose-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-rose-300">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
                <button
                  type="button"
                  onClick={handleMailtoFallback}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-[10px] sm:text-[11px] font-mono font-bold text-white uppercase whitespace-nowrap transition-all"
                >
                  Open in Mail App ↗
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="flex flex-col gap-1 sm:gap-1.5">
                <label className="text-[9.5px] xs:text-[10px] font-mono text-neutral-500 uppercase tracking-widest pl-1">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter Your Name"
                  className="w-full bg-neutral-950/40 border border-white/5 focus:border-amber-500/50 rounded-lg p-2.5 xs:p-3 text-xs md:text-sm text-white focus:outline-none transition-all"
                />
              </div>

              <div className="flex flex-col gap-1 sm:gap-1.5">
                <label className="text-[9.5px] xs:text-[10px] font-mono text-neutral-500 uppercase tracking-widest pl-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter Your Email Address"
                  className="w-full bg-neutral-950/40 border border-white/5 focus:border-amber-500/50 rounded-lg p-2.5 xs:p-3 text-xs md:text-sm text-white focus:outline-none transition-all"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1 sm:gap-1.5">
              <label className="text-[9.5px] xs:text-[10px] font-mono text-neutral-500 uppercase tracking-widest pl-1">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project Collaboration / Opportunity"
                className="w-full bg-neutral-950/40 border border-white/5 focus:border-amber-500/50 rounded-lg p-2.5 xs:p-3 text-xs md:text-sm text-white focus:outline-none transition-all"
              />
            </div>

            <div className="flex flex-col gap-1 sm:gap-1.5">
              <label className="text-[9.5px] xs:text-[10px] font-mono text-neutral-500 uppercase tracking-widest pl-1">
                Your Message
              </label>
              <textarea
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your project goals, technical requirements, or role details..."
                className="w-full bg-neutral-950/40 border border-white/5 focus:border-amber-500/50 rounded-lg p-2.5 xs:p-3 text-xs md:text-sm text-white focus:outline-none transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`mt-1 sm:mt-2 flex items-center justify-center gap-2.5 w-full sm:w-auto sm:self-end px-6 sm:px-7 py-3 sm:py-3.5 bg-white text-black hover:bg-neutral-200 text-xs font-mono font-bold tracking-widest uppercase rounded-full transition-all duration-300 cursor-pointer ${
                isSubmitting ? "opacity-75 cursor-wait" : "hover:scale-[1.02]"
              }`}
            >
              {isSubmitting ? (
                <>
                  <span>SENDING...</span>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                </>
              ) : (
                <>
                  <span>SEND MESSAGE</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        </div>

      </div>

      {/* Footer boundary */}
      <footer className="max-w-6xl mx-auto w-full border-t border-neutral-900 pt-6 sm:pt-8 mt-8 sm:mt-12 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6">
        <div className="flex flex-col items-center sm:items-start gap-0.5 sm:gap-1 text-center sm:text-left">
          <span className="text-xs font-display font-bold tracking-widest text-white uppercase">
            VM.
          </span>
          <span className="text-[8.5px] xs:text-[9px] font-mono text-neutral-600 tracking-wider">
            © {new Date().getFullYear()} VIDHI MARKANA. SOFTWARE ENGINEER PORTFOLIO.
          </span>
        </div>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="group flex items-center gap-2 text-[9px] xs:text-[10px] font-mono text-neutral-500 hover:text-white uppercase tracking-widest transition-colors py-1.5 px-3 rounded-full border border-neutral-900 hover:border-neutral-800 bg-neutral-950/40 cursor-pointer"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </footer>
    </section>
  );
}
