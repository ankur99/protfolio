"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";
import { useSmoothScroll } from "./MotionProvider";
import { ThemeToggle } from "./ThemeToggle";

const HEADER_NAV = [
  { index: "01", label: "Work", href: "#projects" },
  { index: "02", label: "Experience", href: "#experience" },
  { index: "03", label: "About", href: "#about" },
  { index: "04", label: "Contact", href: "#contact" },
] as const;

function formatIST(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

export function Navbar() {
  const { scrollTo, pause, resume } = useSmoothScroll();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#about");
  const [scrolled, setScrolled] = useState(false);
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => setIstTime(formatIST(new Date()));
    const raf = window.requestAnimationFrame(updateClock);
    const id = window.setInterval(updateClock, 1000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["about", "projects", "experience", "skills", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target.id;
        if (!topId) return;
        setActiveSection(topId === "skills" ? "#experience" : `#${topId}`);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      pause();
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMobileOpen(false);
      };
      window.addEventListener("keydown", onKey);
      return () => {
        resume();
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKey);
      };
    }
  }, [mobileOpen, pause, resume]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 h-14 border-b transition-colors duration-300 ${
          scrolled
            ? "border-rule bg-paper/92 backdrop-blur-md"
            : "border-rule/70 bg-paper/80 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Minimal wordmark */}
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, "#top")}
            className="group inline-flex items-baseline gap-1 whitespace-nowrap font-mono text-[11px] font-semibold tracking-[0.16em] text-ink uppercase"
          >
            <span className="hidden sm:inline">{SITE_CONFIG.name}</span>
            <span className="sm:hidden">ANKUR</span>
            <span
              aria-hidden="true"
              className="text-accent-text transition-transform duration-200 group-hover:scale-125"
            >
              .
            </span>
          </a>

          {/* Center: Live status + IST clock (desktop) */}
          <div className="hidden items-center gap-2.5 font-mono text-[11px] tracking-[0.08em] text-ink-muted uppercase lg:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-text" />
            </span>
            <span>New Delhi, IN</span>
            <span aria-hidden="true" className="text-rule-strong">
              /
            </span>
            <time
              className="tabular-nums text-ink-secondary"
              suppressHydrationWarning
              aria-label="Current local time in New Delhi, India"
            >
              {istTime ? `${istTime} IST` : "--:--:-- IST"}
            </time>
          </div>

          {/* Right: Nav links + Edition toggle */}
          <div className="flex items-center gap-4 md:gap-6">
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-5 md:flex lg:gap-6"
            >
              {HEADER_NAV.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    data-active={isActive ? "true" : "false"}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`editorial-link whitespace-nowrap font-mono text-[11px] tracking-[0.08em] uppercase transition-colors ${
                      isActive
                        ? "text-ink"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-overlay-menu"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-rule text-ink transition-colors hover:border-ink md:hidden"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen animated mobile overlay menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-overlay-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            data-lenis-prevent
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-paper px-5 pt-20 pb-8 md:hidden"
          >
            <div>
              <div className="flex items-center justify-between border-b border-rule pb-3 font-mono text-[11px] tracking-[0.1em] text-ink-muted uppercase">
                <span>Index — Contents</span>
                <span className="tabular-nums" suppressHydrationWarning>
                  {istTime ? `${istTime} IST` : "--:--:-- IST"}
                </span>
              </div>

              <nav aria-label="Mobile navigation" className="mt-4">
                <ul className="divide-y divide-rule">
                  {HEADER_NAV.map((item, idx) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.08 + idx * 0.06,
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className="group flex items-baseline justify-between py-4"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs text-accent-text">
                            {item.index}
                          </span>
                          <span className="font-display text-5xl tracking-[-0.03em] text-ink transition-colors group-hover:text-accent-text">
                            {item.label}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="h-5 w-5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                          aria-hidden="true"
                        />
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="space-y-5 border-t border-rule pt-5">
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                  Direct Contact
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-1 block font-display text-2xl tracking-[-0.02em] text-ink underline decoration-rule-strong underline-offset-4"
                >
                  {SITE_CONFIG.email}
                </a>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  {SITE_CONFIG.location} · {SITE_CONFIG.phone}
                </p>
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs tracking-[0.08em] text-ink-secondary uppercase hover:text-accent-text"
                  >
                    {social.name} ↗
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
