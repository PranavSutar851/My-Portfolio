"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Copy, FileText, MapPin } from "lucide-react";
import { motion } from "motion/react";
import type { ResumeInfo } from "@/lib/resume";
import { SITE_CONFIG } from "@/lib/site";

const navItems = [
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#field-notes", label: "Notes" },
] as const;

export function Hero({ resume }: { resume: ResumeInfo | null }) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  }

  return (
    <section
      id="home"
      className="relative isolate min-h-[90vh] overflow-hidden border-b border-white/[0.07]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_32%,rgba(8,145,178,0.13),transparent_38%),linear-gradient(to_bottom,transparent_75%,rgba(8,145,178,0.035))]"
      />
      <div className="mx-auto flex min-h-[90vh] max-w-6xl flex-col px-5 pb-16 pt-6 sm:px-8 lg:px-10">
        <header>
          <nav
            className="flex items-center justify-between gap-4"
            aria-label="Main navigation"
          >
            <a
              href="#home"
              className="font-mono text-sm font-semibold tracking-tight text-white"
            >
              PS<span className="text-cyan-400">.</span>
            </a>
            <div className="hidden items-center gap-8 text-xs text-neutral-400 sm:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  className="transition hover:text-white"
                  href={item.href}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="rounded-full border border-white/10 px-4 py-2 text-xs text-neutral-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              Let&apos;s talk <ArrowUpRight className="ml-1 inline size-3.5" />
            </a>
          </nav>

          <div
            className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.06] pt-3 text-xs text-neutral-400 sm:hidden"
            aria-label="Quick section links"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                className="transition hover:text-white"
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </div>
        </header>

        <div className="grid flex-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-sm border border-cyan-300/35 bg-cyan-300/[0.06] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-200">
              <span className="size-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]" />
              Open to AI &amp; GenAI jobs
            </div>
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-400">
              AI &amp; ML Engineer <span className="text-cyan-300">/</span> Builder
            </p>
            <h1 className="max-w-4xl text-[clamp(3.6rem,10vw,8.4rem)] font-black uppercase leading-[0.79] tracking-[-0.085em] text-white">
              Pranav
              <br />
              <span className="text-neutral-500">Sutar.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-neutral-200 sm:text-xl">
              AI &amp; ML Engineer <span className="text-cyan-300">—</span>{" "}
              <span className="text-neutral-400">
                RAG Pipelines, FastAPI Microservices &amp; Edge ML
              </span>
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-neutral-400 sm:text-base sm:leading-8">
              Computer Science Engineering (AI &amp; ML) student building Python
              generative AI and machine learning applications—from LangChain and
              FAISS retrieval pipelines to Dockerized FastAPI services and ESP32
              vibration anomaly detection. Seeking AI Developer or Generative AI
              jobs.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-cyan-400 px-5 text-sm font-medium text-neutral-950 transition hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
              >
                <span aria-live="polite">
                  {copied ? "Email copied" : "Copy email"}
                </span>
                {copied ? (
                  <Check className="size-4" />
                ) : (
                  <Copy className="size-4 transition group-hover:scale-110" />
                )}
              </button>
              <a
                href={
                  resume
                    ? resume.href
                    : `mailto:${SITE_CONFIG.email}?subject=Resume%20Request%20-%20Pranav%20Sutar`
                }
                target={resume ? "_blank" : undefined}
                rel={resume ? "noreferrer" : undefined}
                aria-label={
                  resume
                    ? "View resume PDF (opens in a new tab)"
                    : "Request resume PDF via email"
                }
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-neutral-900/60 px-4 text-sm font-medium text-neutral-200 transition hover:border-cyan-400/50 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <FileText className="size-4 text-cyan-300" />
                <span>Resume</span>
              </a>
              <a
                aria-label="Pranav Sutar on GitHub (opens in a new tab)"
                target="_blank"
                rel="noreferrer"
                href={SITE_CONFIG.githubUrl}
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/10 text-neutral-300 transition hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-4"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                  />
                </svg>
              </a>
              <a
                aria-label="Pranav Sutar on LinkedIn (opens in a new tab)"
                target="_blank"
                rel="noreferrer"
                href={SITE_CONFIG.linkedinUrl}
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/10 text-neutral-300 transition hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-4"
                >
                  <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.96V9h2.97v9.45ZM6.45 7.71a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12 10.74h-2.97v-4.6c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.68H9.19V9h2.85v1.29h.04c.4-.75 1.37-1.54 2.82-1.54 3.01 0 3.56 1.98 3.56 4.56v5.14Z" />
                </svg>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="ml-1 text-xs text-neutral-400 transition hover:text-cyan-300"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div className="rounded-2xl border border-white/[0.09] bg-neutral-900/70 p-5 shadow-2xl shadow-cyan-950/20 backdrop-blur sm:p-6">
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                  Current coordinates
                </span>
                <span className="font-mono text-[10px] text-cyan-300">
                  19.0330° N
                </span>
              </div>
              <div className="relative my-7 flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[radial-gradient(circle_at_50%_50%,rgba(8,145,178,0.18),transparent_55%),linear-gradient(135deg,#171717,#0a0a0a)]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                  }}
                />
                <div className="relative flex size-56 items-center justify-center rounded-full border border-cyan-200/35 bg-[radial-gradient(circle_at_35%_30%,rgba(165,243,252,0.18),rgba(8,145,178,0.04)_38%,transparent_68%)] shadow-[0_0_80px_rgba(8,145,178,0.12)] sm:size-64">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-cyan-300/25"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-[18%] inset-y-0 rounded-[50%] border border-cyan-300/30"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 inset-y-[18%] rounded-[50%] border border-cyan-300/25"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-[5%] inset-y-[32%] rounded-[50%] border border-cyan-300/20"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-[5%] inset-y-[32%] rounded-[50%] border border-cyan-300/20 [transform:rotate(90deg)]"
                  />
                  <span className="relative z-10 font-mono text-[2.4rem] font-semibold tracking-[-0.12em] text-white">
                    PS<span className="text-cyan-300">.</span>
                  </span>
                  <span className="absolute right-[17%] top-[23%] size-2 rounded-full bg-cyan-200 shadow-[0_0_18px_#67e8f9]" />
                </div>
                <div className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-400">
                  Wireframe / 001
                </div>
                <div className="absolute right-4 top-4 size-1.5 rounded-full bg-cyan-300" />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="flex items-center gap-1.5 text-sm text-neutral-200">
                    <MapPin className="size-3.5 text-cyan-400" />{" "}
                    {SITE_CONFIG.location}
                  </p>
                  <p className="mt-1.5 pl-5 text-xs text-neutral-500">
                    University of Mumbai · 2023—2027
                  </p>
                </div>
                <span className="font-mono text-[10px] text-neutral-600">
                  AI / ML
                </span>
              </div>
            </div>
            <a
              href="#projects"
              className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 transition hover:text-cyan-300"
            >
              <ArrowDown className="size-3.5" /> Explore selected work
            </a>
          </motion.div>
        </div>
        <div className="flex items-center justify-between border-t border-white/[0.07] pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-600">
          <span>Computer Science · AI &amp; ML</span>
          <span>
            Panvel, India <span className="text-cyan-500">↗</span>
          </span>
        </div>
      </div>
    </section>
  );
}
