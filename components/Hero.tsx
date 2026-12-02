"use client";

import { trackClick } from "@/lib/analytics";
import { Reveal } from "./Reveal";

export function Hero() {
  function handleScrollToProjects() {
    trackClick("scroll_to_projects", { placement: "hero" });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("projects")?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
    });
  }

  return (
    <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 md:pt-10">
      <Reveal>
        <p className="mb-2 text-sm text-muted">
          Product manager ·{" "}
          <span className="font-accent text-[1.5rem] leading-none text-foreground">
            learning
          </span>
        </p>
        <h1 className="display-heading max-w-4xl text-foreground">
          Hi, I&apos;m Nat — I build tools that make learning{" "}
          <span className="inline-block whitespace-nowrap">
            <span className="relative inline-block font-accent text-[1.2em] font-normal leading-none">
              <span
                aria-hidden
                className="absolute inset-x-[-0.06em] bottom-[0.12em] -z-10 h-[0.38em] rounded-full bg-peach"
              />
              easier
            </span>
            .
          </span>
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground sm:text-lg">
          It started with a kid I tutor at a volunteering centre in Singapore.
          Fractions had no pictures, so I made visual maths, then number
          practice, then sight words.
        </p>
        <button
          onClick={handleScrollToProjects}
          className="mt-5 inline-flex items-center gap-1 rounded-full bg-peach px-6 py-3 text-base font-medium text-foreground shadow-soft transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          See what I&apos;ve built ↓
        </button>
      </Reveal>
    </section>
  );
}
