"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#timeline" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 w-full z-40 pointer-events-none transition-all duration-300"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="w-full flex justify-center py-4 px-6 md:px-12">
          {/* Main Nav Container - Morphs to floating pill on scroll */}
          <motion.div
            className={`w-full max-w-6xl flex justify-between items-center pointer-events-auto transition-all duration-500 ease-out ${
              isScrolled
                ? "bg-neutral-950/85 border border-white/10 backdrop-blur-md py-2.5 sm:py-3 px-4 sm:px-6 md:px-8 rounded-full shadow-2xl mt-1 sm:mt-2 max-w-[95%] sm:max-w-4xl"
                : "bg-transparent py-4 sm:py-6 px-0 border-b border-transparent rounded-none mt-0"
            }`}
          >
            {/* Logo */}
            <a
              href="#"
              className="text-xs sm:text-sm font-display tracking-widest font-bold text-white uppercase flex items-center gap-1.5 hover:opacity-80 transition-opacity"
            >
              VM.
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]"></span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-mono tracking-wider text-neutral-400 uppercase">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-white transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Desktop CTA Button */}
            <div className="hidden md:block">
              <a
                href="#contact"
                className="px-3.5 sm:px-4 py-1.5 sm:py-2 border border-white/10 hover:border-amber-500/50 hover:bg-amber-500/10 rounded-full text-[10px] font-mono tracking-widest text-neutral-300 hover:text-white uppercase transition-all duration-300 hover:scale-105 bg-neutral-950/60 shadow-sm"
              >
                Let&apos;s Talk
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex md:hidden items-center justify-center w-9 h-9 rounded-full bg-neutral-900/60 border border-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </motion.div>
        </div>
      </motion.header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 w-full h-[100dvh] bg-neutral-950/95 backdrop-blur-xl z-50 flex flex-col items-center justify-center p-6 pointer-events-auto"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {/* Close button inside modal */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
              className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <nav className="flex flex-col items-center gap-6 sm:gap-8 text-base sm:text-lg font-display tracking-widest text-neutral-400 uppercase">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-amber-400 transition-colors py-1 text-center"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.35 }}
                >
                  {link.name}
                </motion.a>
              ))}
              
              <motion.a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 px-8 py-3 border border-amber-500/40 bg-amber-500/10 rounded-full text-xs font-mono tracking-widest text-amber-400 uppercase font-bold shadow-lg shadow-amber-500/10"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.08, duration: 0.35 }}
              >
                Let&apos;s Talk
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
