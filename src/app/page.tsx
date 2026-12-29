import {
  ArrowDownRight,
  ArrowRight,
  Briefcase,
  Calendar,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  EDUCATION,
  EXPERIENCE,
  IMPACT_HIGHLIGHTS,
  SITE_CONFIG,
  SKILL_GROUPS,
  SOCIAL_LINKS,
} from "@/data/portfolio";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SocialIcon } from "@/components/SocialIcon";

const SKILL_ICONS = [Layers, Server, Wrench] as const;

export default function Home() {
  const currentYear = new Date().getFullYear();

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Hero Section */}
        <section
          id="about"
          aria-labelledby="hero-heading"
          className="relative overflow-hidden py-16 sm:py-24 lg:py-28"
        >
          {/* Subtle engineering grid background */}
          <div
            aria-hidden="true"
            className="hero-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_60%,transparent_100%)]"
          />
          {/* Soft ambient emerald glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[38rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-400/10"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Primary Hero Copy */}
              <div className="lg:col-span-8">
                <div className="inline-flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/90 px-3 py-1 font-mono text-xs font-medium text-zinc-700 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
                    <MapPin
                      className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    {SITE_CONFIG.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400"
                      aria-hidden="true"
                    />
                    {SITE_CONFIG.yearsExperience} years experience
                  </span>
                </div>

                <p className="mt-7 font-mono text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  {SITE_CONFIG.name}
                </p>

                <h1
                  id="hero-heading"
                  className="mt-2.5 text-4xl font-bold leading-[1.1] tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-5xl lg:text-[3.5rem]"
                >
                  {SITE_CONFIG.headline}
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
                  {SITE_CONFIG.bio}
                </p>

                {/* CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 dark:bg-emerald-400 dark:text-zinc-950 dark:hover:bg-emerald-300"
                  >
                    <span>View Projects</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                  >
                    <span>Get in Touch</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                {/* Social Icon Links */}
                <div className="mt-8 flex flex-wrap items-center gap-2.5">
                  <span className="mr-1 font-mono text-xs text-zinc-500 dark:text-zinc-500">
                    Connect:
                  </span>
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.name} (${social.handle})`}
                      title={social.name}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-all duration-150 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-700 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-emerald-400/40 dark:hover:text-emerald-400"
                    >
                      <SocialIcon platform={social.platform} className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Compact Engineering Snapshot Card */}
              <aside
                aria-label="Profile highlights"
                className="rounded-xl border border-zinc-200 bg-white/90 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800/90 dark:bg-zinc-900/60 lg:col-span-4 lg:mt-4"
              >
                <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    <Sparkles
                      className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    At a Glance
                  </span>
                  <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                    v2026
                  </span>
                </div>

                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Core Stack
                    </dt>
                    <dd className="mt-1 font-medium text-zinc-900 dark:text-zinc-100">
                      React · Next.js · TypeScript · Tailwind CSS
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Cloud & Workflow
                    </dt>
                    <dd className="mt-1 font-medium text-zinc-900 dark:text-zinc-100">
                      AWS · GCP · Firebase · Docker · WorkOS
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Industries
                    </dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {SITE_CONFIG.sectors.map((sector) => (
                        <span
                          key={sector}
                          className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300"
                        >
                          {sector}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Status
                    </dt>
                    <dd className="mt-1 text-zinc-700 dark:text-zinc-300">
                      {SITE_CONFIG.availability}
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        {/* Impact Highlights Strip */}
        <section
          aria-label="Impact highlights"
          className="border-t border-zinc-200/80 bg-zinc-100/60 py-10 dark:border-zinc-800/80 dark:bg-zinc-900/30 sm:py-12"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
              {IMPACT_HIGHLIGHTS.map((metric) => (
                <div
                  key={`${metric.value}-${metric.context}`}
                  className="flex flex-col rounded-xl border border-zinc-200/90 bg-white p-4 transition-colors hover:border-emerald-500/35 dark:border-zinc-800/90 dark:bg-zinc-900/70 dark:hover:border-emerald-400/35"
                >
                  <span className="font-mono text-2xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400 sm:text-[1.75rem]">
                    {metric.value}
                  </span>
                  <span className="mt-1.5 text-sm font-medium leading-snug text-zinc-900 dark:text-zinc-100">
                    {metric.label}
                  </span>
                  <span className="mt-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {metric.context}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <ProjectsSection />

        {/* Work Experience Timeline */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="border-t border-zinc-200/80 py-20 dark:border-zinc-800/80 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                Career
              </p>
              <h2
                id="experience-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-4xl"
              >
                Work Experience
              </h2>
              <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
                Frontend, full-stack, and mobile engineering roles spanning
                startups, agencies, and enterprise teams.
              </p>
            </div>

            <ol className="relative mt-12 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-px before:bg-zinc-200 dark:before:bg-zinc-800 sm:space-y-8 sm:before:left-[15px]">
              {EXPERIENCE.map((item) => (
                <li
                  key={`${item.company}-${item.period}`}
                  className="relative pl-9 sm:pl-12"
                >
                  {/* Timeline marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 left-1 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:left-[7px] ${
                      item.current
                        ? "border-emerald-500 bg-emerald-500/20 dark:border-emerald-400 dark:bg-emerald-400/20"
                        : "border-zinc-300 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950"
                    }`}
                  >
                    {item.current && (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                    )}
                  </span>

                  <article className="rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-zinc-900/50 dark:hover:border-zinc-700 sm:p-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                            {item.company}
                          </span>
                          <span
                            aria-hidden="true"
                            className="text-zinc-300 dark:text-zinc-700"
                          >
                            •
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                            {item.location}
                          </span>
                        </p>
                      </div>

                      <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-300">
                        <Calendar className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                        {item.period}
                      </span>
                    </div>

                    {/* Bullets */}
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/70 dark:bg-emerald-400/70"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Badges */}
                    <ul
                      aria-label={`${item.company} technologies`}
                      className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-4 dark:border-zinc-800/80"
                    >
                      {item.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-400"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Skills & Education Section */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="border-t border-zinc-200/80 bg-zinc-100/50 py-20 dark:border-zinc-800/80 dark:bg-zinc-900/20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                Capabilities
              </p>
              <h2
                id="skills-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-4xl"
              >
                Skills &amp; Education
              </h2>
              <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
                Core technologies and tools I use to architect, build, and ship
                maintainable applications.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {SKILL_GROUPS.map((group, index) => {
                const Icon = SKILL_ICONS[index] ?? Layers;
                return (
                  <div
                    key={group.title}
                    className="flex flex-col rounded-xl border border-zinc-200 bg-white p-6 transition-colors hover:border-emerald-500/35 dark:border-zinc-800/90 dark:bg-zinc-900/60 dark:hover:border-emerald-400/35"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      {group.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-200"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Education Card */}
            <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800/90 dark:bg-zinc-900/60">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-emerald-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-emerald-400">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                      Education
                    </p>
                    <h3 className="mt-0.5 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
                      {EDUCATION.institution}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {EDUCATION.degree} · {EDUCATION.location}
                    </p>
                  </div>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-300">
                  <Calendar className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                  {EDUCATION.period}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="border-t border-zinc-200/80 py-20 dark:border-zinc-800/80 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800/90 dark:bg-zinc-900/60 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                    Contact
                  </p>
                  <h2
                    id="contact-heading"
                    className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-4xl"
                  >
                    Let&apos;s build something fast and reliable.
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Interested in collaborating on a React or Next.js product,
                    leading a frontend architecture initiative, or discussing a
                    senior engineering role? Feel free to reach out directly.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 dark:bg-emerald-400 dark:text-zinc-950 dark:hover:bg-emerald-300"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Send Email</span>
                    </a>
                    <CopyEmailButton email={SITE_CONFIG.email} />
                  </div>
                </div>

                {/* Contact Details */}
                <div className="space-y-4 lg:col-span-5">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-3.5 rounded-xl border border-zinc-200 bg-zinc-50 p-4 transition-colors hover:border-emerald-500/40 dark:border-zinc-800 dark:bg-zinc-950/70 dark:hover:border-emerald-400/40"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-emerald-400">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        Email
                      </p>
                      <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
                        {SITE_CONFIG.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex items-center gap-3.5 rounded-xl border border-zinc-200 bg-zinc-50 p-4 transition-colors hover:border-emerald-500/40 dark:border-zinc-800 dark:bg-zinc-950/70 dark:hover:border-emerald-400/40"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-emerald-400">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        Phone
                      </p>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                        {SITE_CONFIG.phone}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-emerald-400">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        Location
                      </p>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                        {SITE_CONFIG.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links Row */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-6 dark:border-zinc-800">
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  Find me online
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-emerald-500/40 hover:text-emerald-700 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300 dark:hover:border-emerald-400/40 dark:hover:text-emerald-400"
                    >
                      <SocialIcon
                        platform={social.platform}
                        className="h-3.5 w-3.5"
                      />
                      <span>{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200/80 py-8 dark:border-zinc-800/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {currentYear} {SITE_CONFIG.name}. Built with Next.js, TypeScript
            &amp; Tailwind CSS.
          </p>
          <a
            href="#top"
            className="font-mono transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
