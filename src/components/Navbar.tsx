"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const MotionLink = motion.create(Link);

export default function Navbar() {
  const pathname = usePathname();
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
    { name: "About", href: "/about" },
    { name: "Experience", href: "/experience" },
    { name: "Skills", href: "/skills" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 w-full z-40 pointer-events-none transition-all duration-300"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="w-full flex justify-center py-4 px-4 sm:px-8 md:px-12">
          {/* Main Nav Container - Morphs to floating pill on scroll */}
          <motion.div
            className={`w-full max-w-6xl flex justify-between items-center pointer-events-auto transition-all duration-500 ease-out ${
              isScrolled
                ? "bg-neutral-950/85 border border-white/10 backdrop-blur-md py-2 pl-5 pr-2 sm:pl-7 lg:pr-2.5 rounded-full shadow-2xl mt-1 sm:mt-2 max-w-[95%] sm:max-w-4xl"
                : "bg-transparent py-2 sm:py-4 px-0 border-b border-transparent rounded-none mt-0"
            }`}
          >
            <Logo />

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-8 text-[15px] text-neutral-300">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={pathname.startsWith(link.href) ? "page" : undefined}
                  className="hover:text-white aria-[current=page]:text-[#f3c567] py-2.5 transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA Button */}
            <div className="hidden lg:block">
              <Link
                href="/contact"
                className="block rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
              >
                Let&apos;s talk
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex lg:hidden items-center justify-center w-11 h-11 rounded-full bg-neutral-900/60 border border-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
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
              className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <nav className="flex flex-col items-center gap-[min(1rem,2svh)] font-display text-[clamp(1.75rem,min(10vw,8.5svh),3rem)] font-medium leading-tight tracking-tight text-[#f1ede4]">
              {navLinks.map((link, idx) => (
                <MotionLink
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-current={pathname.startsWith(link.href) ? "page" : undefined}
                  className="hover:text-[#f3c567] aria-[current=page]:text-[#f3c567] transition-colors py-1 text-center"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.35 }}
                >
                  {link.name}
                </MotionLink>
              ))}
              
              <MotionLink
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 rounded-full bg-[#f1ede4] px-8 py-3.5 font-sans text-base font-semibold tracking-normal text-black"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.08, duration: 0.35 }}
              >
                Let&apos;s talk
              </MotionLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
