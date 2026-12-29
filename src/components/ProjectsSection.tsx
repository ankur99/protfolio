"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";
import { useSmoothScroll } from "./MotionProvider";
import { ProjectMedia } from "./ProjectMedia";
import { EditorialReveal, MaskedLine } from "./Reveal";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface ProjectsSectionProps {
  imageMap: Record<string, string | null>;
}

export function ProjectsSection({ imageMap }: ProjectsSectionProps) {
  const { pause, resume } = useSmoothScroll();
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    pause();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      } else if (event.key === "ArrowRight") {
        const idx = PROJECTS.findIndex((p) => p.id === activeProject.id);
        setActiveProject(PROJECTS[(idx + 1) % PROJECTS.length]);
      } else if (event.key === "ArrowLeft") {
        const idx = PROJECTS.findIndex((p) => p.id === activeProject.id);
        setActiveProject(
          PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      resume();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject, pause, resume]);

  const activeIndex = activeProject
    ? PROJECTS.findIndex((p) => p.id === activeProject.id)
    : -1;

  const goPrev = () => {
    if (activeIndex < 0) return;
    setActiveProject(
      PROJECTS[(activeIndex - 1 + PROJECTS.length) % PROJECTS.length]
    );
  };

  const goNext = () => {
    if (activeIndex < 0) return;
    setActiveProject(PROJECTS[(activeIndex + 1) % PROJECTS.length]);
  };

  const [leadProject, ...secondaryProjects] = PROJECTS;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-rule py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-rule pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.16em] text-accent-text uppercase">
              01 / Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.92] tracking-[-0.035em] text-ink"
            >
              <MaskedLine>
                Featured <em className="italic">projects</em>
              </MaskedLine>
            </h2>
          </div>

          <EditorialReveal delay={0.1} className="lg:col-span-5 lg:text-right">
            <p className="max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base lg:ml-auto">
              Three curated production builds spanning geospatial weather
              visualization, consumer travel booking, and luxury hospitality.
            </p>
            <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
              03 Curated Works · Live Production
            </p>
          </EditorialReveal>
        </div>

        {/* 01 — Lead Full-Width Asymmetric Spread */}
        {leadProject && (
          <EditorialReveal delay={0.08} className="mt-10 border-b border-rule pb-12 sm:mt-12 lg:pb-16">
            <article className="group grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-7">
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.12em] uppercase">
                  <span className="text-accent-text">01 / Featured Release</span>
                  {leadProject.highlight && (
                    <span className="text-ink-muted">{leadProject.highlight}</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(leadProject)}
                  data-cursor="VIEW"
                  aria-label={`Open case study for ${leadProject.title}`}
                  className="block w-full cursor-pointer overflow-hidden border border-rule bg-paper-elevated text-left transition-colors duration-300 group-hover:border-ink-muted"
                >
                  <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                    <ProjectMedia
                      id={leadProject.id}
                      src={imageMap[leadProject.id]}
                      alt={leadProject.imageAlt}
                    />
                  </div>
                </button>
              </div>

              <div className="flex flex-col lg:col-span-5">
                <p className="font-mono text-[11px] tracking-[0.1em] text-ink-muted uppercase">
                  {leadProject.role} @ {leadProject.company}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveProject(leadProject)}
                  data-cursor="VIEW"
                  className="mt-3 cursor-pointer text-left"
                >
                  <h3 className="font-display text-5xl leading-[0.95] tracking-[-0.03em] text-ink transition-colors group-hover:text-accent-text sm:text-6xl">
                    {leadProject.title}
                  </h3>
                </button>

                <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                  {leadProject.description}
                </p>

                <ul
                  aria-label={`${leadProject.title} tech stack`}
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {leadProject.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-rule bg-paper-elevated/70 px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-rule pt-5">
                  <button
                    type="button"
                    onClick={() => setActiveProject(leadProject)}
                    data-cursor="VIEW"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-surface-invert px-5 py-2.5 font-mono text-[11px] font-medium tracking-[0.1em] text-ink-invert uppercase transition-opacity hover:opacity-90"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {leadProject.links?.[0] && (
                    <a
                      href={leadProject.links[0].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="OPEN"
                      className="editorial-link inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] text-accent-text uppercase"
                    >
                      <span>{leadProject.links[0].label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </EditorialReveal>
        )}

        {/* 02 & 03 — Balanced Two-Column Editorial Spread */}
        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-8 lg:gap-12">
          {secondaryProjects.map((project, idx) => {
            const number = (idx + 2).toString().padStart(2, "0");

            return (
              <EditorialReveal key={project.id} delay={0.1 + idx * 0.08}>
                <article className="group flex h-full flex-col">
                  <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.12em] uppercase">
                    <span className="text-accent-text">
                      {number} / {project.company}
                    </span>
                    {project.highlight && (
                      <span className="text-ink-muted">{project.highlight}</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    data-cursor="VIEW"
                    aria-label={`Open case study for ${project.title}`}
                    className="block w-full cursor-pointer overflow-hidden border border-rule bg-paper-elevated text-left transition-colors duration-300 group-hover:border-ink-muted"
                  >
                    <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                      <ProjectMedia
                        id={project.id}
                        src={imageMap[project.id]}
                        alt={project.imageAlt}
                      />
                    </div>
                  </button>

                  <div className="mt-5 flex flex-1 flex-col">
                    <p className="font-mono text-[10px] tracking-[0.1em] text-ink-muted uppercase">
                      {project.role} @ {project.company}
                    </p>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      data-cursor="VIEW"
                      className="mt-2 cursor-pointer text-left"
                    >
                      <h3 className="font-display text-4xl leading-[1.0] tracking-[-0.025em] text-ink transition-colors group-hover:text-accent-text sm:text-[2.75rem]">
                        {project.title}
                      </h3>
                    </button>

                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
                      {project.description}
                    </p>

                    <ul
                      aria-label={`${project.title} tech stack`}
                      className="mt-5 flex flex-wrap gap-1.5"
                    >
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="border border-rule bg-paper-elevated/70 px-2.5 py-1 font-mono text-[10px] text-ink-secondary"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        data-cursor="VIEW"
                        className="editorial-link inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] text-ink uppercase"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {project.links?.[0] && (
                        <a
                          href={project.links[0].href}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="OPEN"
                          className="editorial-link inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.1em] text-accent-text uppercase"
                        >
                          <span>{project.links[0].label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>

      {/* Slide-Over Case Study Drawer */}
      <AnimatePresence>
        {activeProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="fixed inset-0 z-[70] flex justify-end"
          >
            {/* Backdrop */}
            <motion.button
              type="button"
              aria-label="Close case study drawer"
              onClick={() => setActiveProject(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="absolute inset-0 cursor-pointer bg-black/55 backdrop-blur-[2px]"
            />

            {/* Drawer Panel */}
            <motion.aside
              data-lenis-prevent
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-rule bg-paper shadow-2xl"
            >
              {/* Sticky drawer header */}
              <div className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between border-b border-rule bg-paper/95 px-5 backdrop-blur-sm sm:px-7">
                <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                  <span className="text-accent-text">
                    Case {(activeIndex + 1).toString().padStart(2, "0")}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>{PROJECTS.length.toString().padStart(2, "0")}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close case study"
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-rule px-3 font-mono text-[10px] tracking-[0.1em] text-ink uppercase transition-colors hover:border-ink"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 p-5 sm:p-7">
                <p className="font-mono text-[11px] tracking-[0.14em] text-accent-text uppercase">
                  {activeProject.role} @ {activeProject.company}
                </p>

                <h3
                  id="case-study-title"
                  className="mt-2 font-display text-4xl leading-[0.98] tracking-[-0.03em] text-ink sm:text-5xl"
                >
                  {activeProject.title}
                </h3>

                {/* Screenshot / Fallback Preview */}
                <div className="mt-6 overflow-hidden border border-rule bg-paper-elevated">
                  <ProjectMedia
                    id={activeProject.id}
                    src={imageMap[activeProject.id]}
                    alt={activeProject.imageAlt}
                  />
                </div>

                {/* Key Metadata Grid */}
                <dl className="mt-6 grid grid-cols-2 divide-x divide-rule border-t border-b border-rule py-4 sm:grid-cols-3">
                  <div className="pr-3">
                    <dt className="font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                      Role
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-ink">
                      {activeProject.role}
                    </dd>
                  </div>
                  <div className="px-3">
                    <dt className="font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                      Company
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-ink">
                      {activeProject.company}
                    </dd>
                  </div>
                  <div className="col-span-2 mt-3 border-t border-rule pt-3 sm:col-span-1 sm:mt-0 sm:border-t-0 sm:pt-0 sm:pl-3">
                    <dt className="font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                      Highlight
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-medium text-accent-text">
                      {activeProject.highlight ?? "Production Release"}
                    </dd>
                  </div>
                </dl>

                {/* Overview */}
                <div className="mt-6">
                  <h4 className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                    Overview &amp; Highlights
                  </h4>
                  <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
                    {activeProject.description}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="mt-6">
                  <h4 className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                    Technology Stack
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {activeProject.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-rule bg-paper-elevated px-3 py-1 font-mono text-xs text-ink"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Live Links */}
                {activeProject.links && activeProject.links.length > 0 && (
                  <div className="mt-7 flex flex-wrap gap-3">
                    {activeProject.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="OPEN"
                        className="inline-flex items-center gap-2 rounded-full bg-surface-invert px-5 py-2.5 font-mono text-[11px] font-medium tracking-[0.1em] text-ink-invert uppercase transition-opacity hover:opacity-90"
                      >
                        <span>Visit {link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Drawer Footer Prev/Next Navigation */}
              <div className="sticky bottom-0 flex items-center justify-between border-t border-rule bg-paper px-5 py-3.5 sm:px-7">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-ink-secondary uppercase transition-colors hover:text-ink"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-ink-secondary uppercase transition-colors hover:text-ink"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
