"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GraduationCap, Minus, Plus } from "lucide-react";
import { EDUCATION, EXPERIENCE } from "@/data/portfolio";
import { EditorialReveal, MaskedLine } from "./Reveal";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function ExperienceSection() {
  const [expandedSet, setExpandedSet] = useState<Set<number>>(
    () => new Set([0])
  );

  const toggleItem = (index: number) => {
    setExpandedSet((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const allExpanded = expandedSet.size === EXPERIENCE.length;

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedSet(new Set([0]));
    } else {
      setExpandedSet(new Set(EXPERIENCE.map((_, i) => i)));
    }
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-rule py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Column: Index, Oversized Title & Education */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-[11px] tracking-[0.16em] text-accent-text uppercase">
                02 / Experience
              </p>
              <h2
                id="experience-heading"
                className="mt-3 font-display text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[0.94] tracking-[-0.035em] text-ink"
              >
                <MaskedLine>Career</MaskedLine>
                <MaskedLine delay={0.08}>
                  <em className="italic">timeline</em>
                </MaskedLine>
              </h2>

              <EditorialReveal delay={0.14}>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-secondary sm:text-base">
                  Seven roles spanning startups, agencies, and enterprise teams
                  — building scalable frontend systems, real-time dashboards,
                  and mobile-first web experiences.
                </p>

                <button
                  type="button"
                  onClick={toggleAll}
                  className="editorial-link mt-5 inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-accent-text uppercase"
                >
                  {allExpanded ? "Collapse roles" : "Expand all roles"}
                </button>
              </EditorialReveal>

              {/* Education Card */}
              <EditorialReveal
                delay={0.2}
                className="mt-10 border border-rule bg-paper-elevated/60 p-5 sm:p-6"
              >
                <div className="flex items-center justify-between border-b border-rule pb-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                    <GraduationCap
                      className="h-3.5 w-3.5 text-accent-text"
                      aria-hidden="true"
                    />
                    Education
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.08em] text-ink-muted">
                    {EDUCATION.period}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl leading-tight tracking-[-0.02em] text-ink">
                  {EDUCATION.institution}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink-secondary">
                  {EDUCATION.degree}
                </p>
                <p className="mt-1 font-mono text-[11px] text-ink-muted">
                  {EDUCATION.location}
                </p>
              </EditorialReveal>
            </div>
          </div>

          {/* Right Column: Interactive Editorial Timeline Accordion */}
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
              <span>{EXPERIENCE.length} Positions · 2017 — 2026</span>
              <span className="hidden sm:inline">Click to expand</span>
            </div>

            <ol className="divide-y divide-rule border-t border-b border-rule">
              {EXPERIENCE.map((item, idx) => {
                const isOpen = expandedSet.has(idx);
                const panelId = `experience-panel-${idx}`;

                return (
                  <li key={`${item.company}-${item.period}`}>
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="group grid w-full cursor-pointer grid-cols-12 items-start gap-3 py-5 text-left transition-colors duration-200 hover:bg-paper-elevated/45 sm:items-center sm:gap-4 sm:px-3 sm:py-6"
                    >
                      {/* Index */}
                      <span className="col-span-2 pt-1 font-mono text-[11px] text-accent-text sm:col-span-1 sm:pt-0">
                        {(idx + 1).toString().padStart(2, "0")}
                      </span>

                      {/* Role & Company */}
                      <div className="col-span-8 sm:col-span-7">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <h3 className="font-display text-2xl leading-[1.05] tracking-[-0.02em] text-ink transition-colors group-hover:text-accent-text sm:text-[1.95rem]">
                            {item.company}
                          </h3>
                          {item.current && (
                            <span className="inline-flex items-center gap-1 border border-accent/60 bg-accent/12 px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] text-accent-text uppercase">
                              <span className="h-1.5 w-1.5 rounded-full bg-accent-text" />
                              Latest
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-ink-secondary">
                          {item.role}
                          <span className="mx-2 text-rule-strong">·</span>
                          <span className="font-mono text-[11px] text-ink-muted">
                            {item.location}
                          </span>
                        </p>
                      </div>

                      {/* Period */}
                      <span className="hidden font-mono text-[11px] tracking-[0.04em] text-ink-muted sm:col-span-3 sm:block sm:text-right">
                        {item.period}
                      </span>

                      {/* Toggle icon */}
                      <span className="col-span-2 flex justify-end pt-1 sm:col-span-1 sm:pt-0">
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                            isOpen
                              ? "border-ink bg-surface-invert text-ink-invert"
                              : "border-rule text-ink-muted group-hover:border-ink group-hover:text-ink"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </span>
                      </span>

                      {/* Mobile Period line */}
                      <span className="col-span-10 col-start-3 font-mono text-[10px] tracking-[0.08em] text-ink-muted sm:hidden">
                        {item.period}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="grid grid-cols-12 pb-6 sm:px-3 sm:pb-7">
                            <div className="col-span-12 space-y-5 sm:col-span-11 sm:col-start-2">
                              <ul className="space-y-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
                                {item.bullets.map((bullet, bulletIdx) => (
                                  <li key={bulletIdx} className="flex gap-3">
                                    <span
                                      aria-hidden="true"
                                      className="mt-2 h-1 w-3 shrink-0 bg-accent"
                                    />
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>

                              <ul
                                aria-label={`${item.company} technologies`}
                                className="flex flex-wrap gap-1.5 border-t border-rule pt-4"
                              >
                                {item.technologies.map((tech) => (
                                  <li
                                    key={tech}
                                    className="border border-rule bg-paper-elevated/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] text-ink-secondary"
                                  >
                                    {tech}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
