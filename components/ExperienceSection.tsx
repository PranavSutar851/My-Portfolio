import {
  ArrowUpRight,
  BriefcaseBusiness,
  Download,
  FileText,
  GraduationCap,
  Trophy,
} from "lucide-react";
import type { ResumeInfo } from "@/lib/resume";
import { SITE_CONFIG } from "@/lib/site";

const experiences = [
  {
    kind: "VIRTUAL SIMULATION",
    icon: BriefcaseBusiness,
    title: "Data Analytics Job Simulation",
    org: "Tata Group (Tata iQ) via Forage",
    location: "Virtual",
    date: "Oct 2026",
    detail:
      "Used GenAI tools for EDA, proposed a no-code delinquency-risk modeling framework, and designed an agentic AI collections strategy addressing ethical AI and regulatory compliance.",
  },
  {
    kind: "LEADERSHIP",
    icon: Trophy,
    title: "Sponsorship & PR Head",
    org: "SAAM Committee, ViMEET",
    location: "Panvel",
    date: "Jul 2026 – Aug 2026",
    detail:
      "Led sponsorship outreach and stakeholder communication for departmental events. As former Co-Technical Head, mentored peers and coordinated technical platform building; received appreciation certificates and a digital badge.",
  },
  {
    kind: "INTERNSHIP",
    icon: BriefcaseBusiness,
    title: "Web Development Intern",
    org: "Ganishka Enterprises",
    location: "Panvel",
    date: "Oct 2025 – Jan 2026",
    detail:
      "Developed a web-based ERP system streamlining daily operations for students, employees, and administration, including automated certificate generation, receipt processing, and attendance tracking.",
  },
  {
    kind: "INTERNATIONAL FELLOWSHIP",
    icon: GraduationCap,
    title: "Undergraduate Fellow & Project Contributor",
    org: "UNWE Sofia, Bulgaria & The Edge",
    location: "Sofia, Bulgaria",
    date: "Jul 2025 – Aug 2025 · Grade A",
    detail:
      "Completed an intensive international fellowship with an A grade and worked with The Edge to design and develop an Information Management System using AI tools to optimize data workflows.",
  },
];

export function ExperienceSection({ resume }: { resume: ResumeInfo | null }) {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-b border-white/[0.07] px-5 py-24 sm:px-8 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid gap-5 sm:grid-cols-[120px_1fr] sm:gap-8">
          <div className="flex items-center gap-3 pt-1 font-mono text-[10px] tracking-[0.14em] text-neutral-600">
            <span className="text-cyan-400">03</span>
            <span className="h-px w-8 bg-white/10" />
            JOURNEY
          </div>
          <div>
            <h2 className="max-w-2xl text-3xl font-medium tracking-tight text-white sm:text-4xl">
              Experience &amp; leadership.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-neutral-500">
              Experiences that connect engineering, initiative, and impact.
            </p>
          </div>
        </div>
        <div className="ml-2 border-l border-white/[0.09]">
          {experiences.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group relative grid gap-4 pb-10 pl-7 last:pb-0 sm:grid-cols-[190px_1fr] sm:gap-9 sm:pl-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-1.5 size-2.5 rounded-full border border-cyan-400/60 bg-neutral-950 transition group-hover:bg-cyan-400"
                />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-cyan-300/80">
                    {item.kind}
                  </p>
                  <p className="mt-2 text-xs text-neutral-500">{item.date}</p>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-neutral-900/30 p-5 transition hover:border-white/[0.13] sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-base font-medium text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-400">
                        {item.org} <span className="text-neutral-700">·</span>{" "}
                        {item.location}
                      </p>
                    </div>
                    <Icon
                      aria-hidden="true"
                      className="mt-1 size-4 shrink-0 text-neutral-600"
                    />
                  </div>
                  <p className="mt-4 text-sm leading-7 text-neutral-500">
                    {item.detail}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div
          id="resume"
          className="mt-14 flex flex-col justify-between gap-5 rounded-2xl border border-white/[0.08] bg-neutral-900/45 p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
              <FileText className="size-5" />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300/80">
                CURRICULUM VITAE · PDF
              </p>
              <h3 className="mt-1.5 text-lg font-medium text-white">
                Resume &amp; academic profile
              </h3>
              <p className="mt-1 text-sm text-neutral-400">
                {resume
                  ? `Ready to view or download (${resume.fileName}).`
                  : "Full PDF resume available on request via email."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {resume ? (
              <>
                <a
                  href={resume.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-xs font-medium text-neutral-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  View PDF <ArrowUpRight className="size-3.5" />
                </a>
                <a
                  href={resume.href}
                  download={resume.fileName}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full bg-cyan-400 px-4 text-xs font-medium text-neutral-950 transition hover:bg-cyan-300"
                >
                  <Download className="size-3.5" /> Download PDF
                </a>
              </>
            ) : (
              <a
                href={`mailto:${SITE_CONFIG.email}?subject=Resume%20Request%20-%20Pranav%20Sutar`}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 text-xs font-medium text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-400/15"
              >
                Request Resume (PDF) <ArrowUpRight className="size-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
