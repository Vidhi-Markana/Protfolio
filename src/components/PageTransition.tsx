"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAnimate } from "framer-motion";
import { MONOGRAM } from "@/lib/monogram";
import { setPageReady } from "@/lib/pageReady";

const sweep = [0.76, 0, 0.24, 1] as const;
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Plays between pages: a dark panel rises, the VM line draws itself, the page changes behind
 * it, and the panel lifts away. Lives in the root layout so it survives the page change.
 * Back and forward buttons, new tabs and reduced motion skip it.
 */
export default function PageTransition() {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const router = useRouter();
  const pathname = usePathname();
  const arrive = useRef<(() => void) | null>(null);

  // The new page has rendered
  useEffect(() => {
    arrive.current?.();
  }, [pathname]);

  useEffect(() => {
    let busy = false;

    const go = async (href: string) => {
      busy = true;
      setPageReady(false);
      router.prefetch(href);
      const arrived = new Promise<boolean>((resolve) => {
        arrive.current = () => resolve(true);
      });

      scope.current.style.visibility = "visible";
      animate(".pt-line", { pathLength: 0, opacity: 0 }, { duration: 0 });
      animate(".pt-mark", { y: 0 }, { duration: 0 });
      animate(".pt-back", { y: ["100%", "0%"] }, { duration: 0.36, ease: sweep });
      const covered = animate(".pt-front", { y: ["100%", "0%"] }, { duration: 0.36, ease: sweep, delay: 0.04 });
      animate(".pt-line", { opacity: 1 }, { duration: 0.1, delay: 0.14 });
      const drawn = animate(".pt-line", { pathLength: [0, 1] }, { duration: 0.5, ease: [0.5, 0, 0.2, 1], delay: 0.14 });

      await covered;
      router.push(href);
      const [inTime] = await Promise.all([Promise.race([arrived, wait(10000).then(() => false)]), drawn]);
      arrive.current = null;
      if (!inTime) {
        window.location.href = href; // the router is stuck: load the page the ordinary way
        return;
      }

      // The front lifts first and the mark lags behind it, the same move as the opening screen
      animate(".pt-mark", { y: "45vh" }, { duration: 0.52, ease: sweep });
      animate(".pt-front", { y: "-100%" }, { duration: 0.52, ease: sweep });
      const lifted = animate(".pt-back", { y: "-100%" }, { duration: 0.52, ease: sweep, delay: 0.06 });
      setTimeout(() => setPageReady(true), 180);
      await lifted;
      scope.current.style.visibility = "hidden";
      busy = false;
    };

    // Capture phase: runs before next/link, which then leaves the click alone
    const handleClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      if (!busy) go(url.pathname + url.search + url.hash);
    };

    window.addEventListener("click", handleClick, true);
    return () => window.removeEventListener("click", handleClick, true);
  }, [animate, router, scope]);

  return (
    <div ref={scope} aria-hidden="true" className="fixed inset-0 z-[9000] overflow-hidden" style={{ visibility: "hidden" }}>
      <div className="pt-back absolute inset-0 bg-[#2a2113] will-change-transform" />
      <div className="pt-front absolute inset-0 overflow-hidden bg-[#0a0a0b] will-change-transform">
        <div className="pt-mark flex h-full w-full items-center justify-center">
          <svg viewBox="0 0 44 24" fill="none" className="w-[min(44vw,260px)] overflow-visible">
            <path
              className="pt-line"
              d={MONOGRAM}
              stroke="#f1ede4"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
