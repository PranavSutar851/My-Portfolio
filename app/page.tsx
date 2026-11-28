import { ArrowUpRight } from "lucide-react";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ProjectStackShowcase } from "@/components/ProjectStackShowcase";
import { TechnicalArsenal } from "@/components/TechnicalArsenal";
import { getResumeInfo } from "@/lib/resume";
import { SITE_CONFIG } from "@/lib/site";

export default function Page() {
  const resume = getResumeInfo();

  return (
    <main className="min-h-screen overflow-x-clip bg-neutral-950 text-neutral-100 selection:bg-cyan-400/25 selection:text-cyan-100">
      <Hero resume={resume} />
      <ProjectsSection />
      <TechnicalArsenal />
      <ExperienceSection resume={resume} />
      <ProjectStackShowcase />
      <footer className="px-5 py-10 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <a
              href="#home"
              className="font-mono text-sm font-semibold text-white transition hover:text-cyan-300"
            >
              PS<span className="text-cyan-400">.</span>
            </a>
            <p className="text-xs text-neutral-500">
              Built in {SITE_CONFIG.location} · &copy; {new Date().getFullYear()} {SITE_CONFIG.name}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs text-neutral-400">
            {resume && (
              <a
                href={resume.href}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-cyan-300"
              >
                Resume (PDF)
              </a>
            )}
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-300"
            >
              GitHub
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-300"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-1 text-neutral-300 transition hover:text-cyan-300"
            >
              Get in touch <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
