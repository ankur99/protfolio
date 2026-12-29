"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { IMPACT_HIGHLIGHTS, SITE_CONFIG } from "@/data/portfolio";
import { BarcodeMark } from "./BarcodeMark";
import { Magnetic } from "./Magnetic";
import { useSmoothScroll } from "./MotionProvider";
import { EditorialReveal, MaskedLine } from "./Reveal";

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-between pt-14"
    >
      {/* Top Editorial Dateline Rule Strip */}
      <div className="border-b border-rule">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase sm:text-[11px]">
            <span className="inline-flex items-center gap-2 text-ink-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-text" />
              {SITE_CONFIG.availability}
            </span>
            <span aria-hidden="true" className="hidden text-rule-strong sm:inline">
              |
            </span>
            <span className="hidden sm:inline">
              Edition 2026 — Frontend &amp; UI Engineering
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase sm:text-[11px]">
            <span>{SITE_CONFIG.yearsExperience} Years Experience</span>
            <span aria-hidden="true" className="hidden text-rule-strong md:inline">
              |
            </span>
            <span className="hidden md:inline">
              {SITE_CONFIG.sectors.join(" · ")}
            </span>
          </div>
        </div>
      </div>

      {/* Main Monumental Masthead Statement */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Oversized Edge-to-Edge Editorial Headline */}
          <div className="lg:col-span-12">
            <p className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-accent-text uppercase sm:mb-4">
              <span>Vol. 05</span>
              <span aria-hidden="true" className="inline-block h-px w-8 bg-accent" />
              <span>{SITE_CONFIG.name}</span>
            </p>

            <h1
              id="hero-heading"
              className="font-display text-[clamp(3.35rem,11.2vw,9.8rem)] leading-[0.88] tracking-[-0.04em] text-ink"
            >
              <MaskedLine immediate delay={0.04}>
                <span>Frontend</span>{" "}
                <em className="italic text-accent-text">&amp; UI</em>
              </MaskedLine>
              <MaskedLine immediate delay={0.14}>
                <span className="sm:pl-[0.35em]">Developer</span>
                <span className="text-accent-text">.</span>
              </MaskedLine>
            </h1>
          </div>
        </div>

        {/* Hairline Sub-Grid: Positioning Copy + CTAs + Barcode */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-rule pt-7 sm:mt-12 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pt-8">
          <EditorialReveal immediate delay={0.26} className="lg:col-span-6">
            <p className="max-w-xl text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]">
              {SITE_CONFIG.bio}
            </p>
          </EditorialReveal>

          <EditorialReveal
            immediate
            delay={0.34}
            className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between lg:col-span-6 lg:flex-col lg:items-end lg:justify-between"
          >
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#projects"
                  data-cursor="SCROLL"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#projects");
                  }}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-surface-invert px-6 py-3 font-mono text-[11px] font-medium tracking-[0.1em] text-ink-invert uppercase transition-opacity hover:opacity-90"
                >
                  <span>Selected Work</span>
                  <ArrowDown
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#contact");
                  }}
                  className="group inline-flex items-center gap-2 rounded-full border border-rule-strong px-6 py-3 font-mono text-[11px] font-medium tracking-[0.1em] text-ink uppercase transition-colors hover:border-ink hover:bg-paper-elevated"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Magnetic>
            </div>

            <div className="hidden items-center gap-6 sm:flex">
              <BarcodeMark
                className="h-6 w-auto text-ink/85"
                label="DEL · IN · 2026"
              />
              <button
                type="button"
                onClick={() => scrollTo("#projects")}
                className="group inline-flex cursor-pointer items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase transition-colors hover:text-ink"
              >
                <span>Scroll to explore</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-rule transition-colors group-hover:border-ink">
                  <ArrowDown
                    className="h-3 w-3 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </div>
          </EditorialReveal>
        </div>
      </div>

      {/* Bottom Integrated Impact Strip (Hairline 5-Column Grid) */}
      <div className="border-t border-b border-rule bg-paper-elevated/45">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-2 divide-y divide-rule sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
            {IMPACT_HIGHLIGHTS.map((metric, idx) => (
              <EditorialReveal
                key={`${metric.value}-${metric.context}`}
                immediate
                delay={0.38 + idx * 0.05}
                y={12}
                className={`group px-4 py-5 transition-colors hover:bg-paper-main/55 sm:px-6 lg:px-7 ${
                  idx % 2 === 1 ? "border-l border-rule sm:border-l-0" : ""
                } ${
                  idx === 4 ? "col-span-2 sm:col-span-1 lg:col-span-1" : ""
                } ${idx % 3 !== 0 ? "sm:border-l sm:border-rule lg:border-l-0" : ""}`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-4xl leading-none tracking-[-0.03em] text-ink transition-colors group-hover:text-accent-text sm:text-[2.75rem]">
                    {metric.value}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-ink-muted">
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-2 text-xs font-medium leading-snug text-ink-secondary sm:text-[13px]">
                  {metric.label}
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.04em] text-ink-muted">
                  {metric.context}
                </p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
