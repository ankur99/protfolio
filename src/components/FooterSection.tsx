"use client";

import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";
import { BarcodeMark } from "./BarcodeMark";
import { CopyEmailButton } from "./CopyEmailButton";
import { Magnetic } from "./Magnetic";
import { useSmoothScroll } from "./MotionProvider";
import { EditorialReveal, MaskedLine } from "./Reveal";
import { SocialIcon } from "./SocialIcon";

interface FooterSectionProps {
  currentYear: number;
}

export function FooterSection({ currentYear }: FooterSectionProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-paper pt-20 pb-10 sm:pt-28 lg:pt-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Top Statement CTA */}
        <div className="border-b border-rule pb-12 sm:pb-16">
          <p className="font-mono text-[11px] tracking-[0.16em] text-accent-text uppercase">
            04 / Contact — Get in Touch
          </p>

          <h2
            id="contact-heading"
            className="mt-4 font-display text-[clamp(3rem,9vw,7.8rem)] leading-[0.88] tracking-[-0.04em] text-ink"
          >
            <MaskedLine>Let&apos;s build</MaskedLine>
            <MaskedLine delay={0.1}>
              something <em className="italic text-accent-text">lasting</em>.
            </MaskedLine>
          </h2>

          {/* Oversized Interactive Email + Copy Action */}
          <EditorialReveal delay={0.18} className="mt-10 sm:mt-12">
            <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                data-cursor="MAIL"
                className="editorial-link group inline-flex max-w-full items-center gap-3 font-display text-[clamp(1.75rem,4.8vw,3.6rem)] leading-tight tracking-[-0.025em] text-ink break-all transition-colors hover:text-accent-text sm:break-normal"
              >
                <span>{SITE_CONFIG.email}</span>
                <ArrowUpRight
                  className="hidden h-7 w-7 shrink-0 text-accent-text transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 sm:inline-block lg:h-9 lg:w-9"
                  aria-hidden="true"
                />
              </a>

              <div className="flex flex-wrap items-center gap-3">
                <CopyEmailButton
                  email={SITE_CONFIG.email}
                  label="Copy email"
                  variant="pill"
                />
                <Magnetic>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-surface-invert px-5 py-2 font-mono text-[11px] font-medium tracking-[0.1em] text-ink-invert uppercase transition-opacity hover:opacity-90"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send Mail</span>
                  </a>
                </Magnetic>
              </div>
            </div>
          </EditorialReveal>
        </div>

        {/* Contact Metadata & Socials Grid */}
        <div className="grid grid-cols-1 divide-y divide-rule border-b border-rule md:grid-cols-12 md:divide-x md:divide-y-0">
          {/* Direct Details */}
          <div className="grid grid-cols-1 gap-6 py-8 sm:grid-cols-2 md:col-span-6 md:pr-8">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                <Phone className="h-3 w-3 text-accent-text" aria-hidden="true" />
                Telephone
              </p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="editorial-link mt-2 inline-block font-mono text-sm text-ink hover:text-accent-text"
              >
                {SITE_CONFIG.phone}
              </a>
            </div>

            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                <MapPin className="h-3 w-3 text-accent-text" aria-hidden="true" />
                Location
              </p>
              <p className="mt-2 font-mono text-sm text-ink">
                {SITE_CONFIG.location}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                {SITE_CONFIG.availability}
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="py-8 md:col-span-6 md:pl-8">
            <p className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
              Elsewhere Online
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <Magnetic key={social.platform} strength={0.2}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN"
                    className="group inline-flex items-center gap-2 rounded-full border border-rule px-4 py-2 font-mono text-[11px] tracking-[0.06em] text-ink uppercase transition-colors hover:border-ink hover:bg-surface-invert hover:text-ink-invert"
                  >
                    <SocialIcon
                      platform={social.platform}
                      className="h-3.5 w-3.5"
                    />
                    <span>{social.name}</span>
                    <ArrowUpRight
                      className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Edition Colophon Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex flex-wrap items-end gap-6">
            <BarcodeMark
              className="h-6 w-auto text-ink/80"
              label={`© ${currentYear} ${SITE_CONFIG.name.toUpperCase()}`}
            />
            <p className="font-mono text-[10px] tracking-[0.08em] text-ink-muted uppercase">
              Built with Next.js, TypeScript, Tailwind CSS &amp; Lenis
            </p>
          </div>

          <Magnetic strength={0.22}>
            <button
              type="button"
              onClick={() => scrollTo("#top")}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-rule-strong px-4 py-2 font-mono text-[11px] tracking-[0.1em] text-ink uppercase transition-colors hover:border-ink hover:bg-surface-invert hover:text-ink-invert"
            >
              <span>Back to top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
