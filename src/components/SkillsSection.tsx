"use client";

import { SKILL_GROUPS } from "@/data/portfolio";
import { EditorialReveal, MaskedLine } from "./Reveal";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-rule bg-paper-elevated/35 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section header */}
        <div className="grid grid-cols-1 gap-6 border-b border-rule pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.16em] text-accent-text uppercase">
              03 / Capabilities
            </p>
            <h2
              id="skills-heading"
              className="mt-3 font-display text-[clamp(2.6rem,5.5vw,4.5rem)] leading-[0.94] tracking-[-0.035em] text-ink"
            >
              <MaskedLine>
                Skills &amp; <em className="italic">craft</em>
              </MaskedLine>
            </h2>
          </div>

          <EditorialReveal delay={0.1} className="lg:col-span-5 lg:text-right">
            <p className="max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base lg:ml-auto">
              Core technologies, cloud infrastructure, and developer tools I use
              to architect, build, and ship resilient web products.
            </p>
          </EditorialReveal>
        </div>

        {/* Architectural Hairline-Bordered 3-Column Grid */}
        <div className="mt-0 grid grid-cols-1 divide-y divide-rule border-r border-b border-l border-rule md:grid-cols-3 md:divide-x md:divide-y-0">
          {SKILL_GROUPS.map((group, idx) => (
            <EditorialReveal
              key={group.title}
              delay={idx * 0.08}
              className="group flex flex-col justify-between p-6 transition-colors duration-300 hover:bg-paper-main/45 sm:p-8 lg:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-rule pb-4">
                  <span className="font-mono text-xs text-accent-text">
                    {(idx + 1).toString().padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                    {group.items.length} Tools
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl leading-tight tracking-[-0.02em] text-ink">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {group.description}
                </p>

                <ul className="mt-7 divide-y divide-rule border-t border-b border-rule">
                  {group.items.map((skill, sIdx) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between py-2.5 text-sm text-ink transition-all duration-200 hover:pl-2 hover:text-accent-text"
                    >
                      <span className="font-medium">{skill}</span>
                      <span className="font-mono text-[10px] text-ink-muted">
                        {(sIdx + 1).toString().padStart(2, "0")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
