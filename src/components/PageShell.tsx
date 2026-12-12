"use client";

import { useEffect } from "react";
import CustomCursor from "./CustomCursor";
import Footer from "./Footer";
import Navbar from "./Navbar";
import SmoothScroll from "./SmoothScroll";
import { markIntroSeen } from "@/lib/intro";

/** Frame shared by every page except the home page. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  useEffect(markIntroSeen, []);

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#09090b] text-white selection:bg-white selection:text-black">
      <SmoothScroll />
      <Navbar />
      <CustomCursor />
      {children}
      <Footer />
    </main>
  );
}
