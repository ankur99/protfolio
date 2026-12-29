import fs from "node:fs";
import path from "node:path";
import { ExperienceSection } from "@/components/ExperienceSection";
import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { PROJECTS } from "@/data/portfolio";

function resolveProjectImages(): Record<string, string | null> {
  const publicDir = path.join(process.cwd(), "public");
  const resolved: Record<string, string | null> = {};

  for (const project of PROJECTS) {
    const base = project.image.replace(/\.(png|webp|jpe?g)$/i, "");
    const candidates = [project.image, `${base}.webp`, `${base}.png`, `${base}.jpg`];

    const found = candidates.find((candidate) =>
      fs.existsSync(path.join(publicDir, candidate.replace(/^\/+/, "")))
    );
    resolved[project.id] = found ?? null;
  }

  return resolved;
}

export default function Home() {
  const currentYear = new Date().getFullYear();
  const imageMap = resolveProjectImages();

  return (
    <div id="top" className="flex min-h-screen flex-col bg-paper text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:rounded-full focus:bg-surface-invert focus:px-5 focus:py-2.5 focus:font-mono focus:text-xs focus:tracking-wider focus:text-ink-invert focus:uppercase focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <ProjectsSection imageMap={imageMap} />
        <ExperienceSection />
        <SkillsSection />
      </main>

      <FooterSection currentYear={currentYear} />
    </div>
  );
}
