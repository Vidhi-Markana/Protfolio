import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TimelineList from "./TimelineList";
import { work } from "@/data/experience";

export default function Timeline() {
  return (
    <section id="timeline" className="relative z-10 w-full px-4 py-24 sm:px-8 sm:py-32 md:px-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-16 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:mb-24 sm:text-7xl">
          Experience
        </h2>

        <TimelineList items={work} />

        <div className="mt-16 pl-9 md:pl-[284px]">
          <Link
            href="/experience"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-opacity duration-300 hover:opacity-85"
          >
            Full experience and education
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
