"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  Cpu,
  Layers3,
  ScanLine,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

type Category = "GenAI & RAG" | "Edge & CV" | "Full-Stack";
type Project = {
  title: string;
  subtitle: string;
  category: Category;
  badge: string;
  stack: string[];
  highlights: string[];
  visual: string;
  icon: typeof Layers3;
};

const projects: Project[] = [
  {
    title: "OmniSpec AI",
    subtitle: "Enterprise Multimodal Maintenance Engine",
    category: "GenAI & RAG",
    badge: ">93% Fault Recall",
    stack: [
      "Python",
      "FastAPI",
      "LangChain",
      "FAISS",
      "PyTorch / TF",
      "Docker",
    ],
    highlights: [
      "Dockerized FastAPI microservice with endpoints for sensor anomaly detection, computer vision defect inspection, and question answering over technical manuals.",
      "LangChain + FAISS RAG pipeline with custom chunking, vector embeddings, and exponential backoff retries.",
      "Scikit-Learn imbalanced fault classification with >93% recall; MobileNetV2 with INT8 TensorFlow Lite quantization for edge deployment.",
      "Pytest suite with unittest.mock covering API endpoints and simulated LLM failures.",
    ],
    visual: "from-cyan-500/20 via-blue-500/5 to-neutral-950",
    icon: Layers3,
  },
  {
    title: "Edge AI Vibration Anomaly Detector",
    subtitle: "Micro-Turbine Embedded ML System",
    category: "Edge & CV",
    badge: "ESP32 + FFT",
    stack: ["Python", "ESP32", "FFT Signal Processing", "Embedded ML"],
    highlights: [
      "System architecture with hardware block diagrams and 3D circuit models integrating vibration sensors with edge units.",
      "Local ESP32 inference on high-frequency accelerometer streams using FFT feature extraction.",
      "Detects early rotor imbalance and bearing faults with lower inference latency and bandwidth use.",
    ],
    visual: "from-emerald-500/15 via-cyan-500/5 to-neutral-950",
    icon: Cpu,
  },
  {
    title: "Generative AI Document Assistant",
    subtitle: "Semantic Search & Enterprise Summarization",
    category: "GenAI & RAG",
    badge: "RAG + Vector Search",
    stack: ["Python", "LangChain", "LLMs", "Vector Databases"],
    highlights: [
      "RAG application answers questions over complex enterprise documents.",
      "Summarizes long-form content using vector-database semantic search.",
      "Designed to cut manual review time and make document knowledge easier to explore.",
    ],
    visual: "from-violet-500/15 via-cyan-500/5 to-neutral-950",
    icon: ScanLine,
  },
  {
    title: "Automated Digital Credentialing Platform",
    subtitle: "Verifiable Certificates & Badges",
    category: "Full-Stack",
    badge: "Flask + OpenCV + MongoDB",
    stack: ["Python", "Flask", "OpenCV", "MongoDB"],
    highlights: [
      "Flask and MongoDB system automating digital certificate and badge workflows.",
      "OpenCV image processing supports certificate and badge generation.",
      "Automates generation, distribution, and validation without manual data entry.",
    ],
    visual: "from-amber-500/15 via-cyan-500/5 to-neutral-950",
    icon: Layers3,
  },
];

const filters = ["All", "GenAI & RAG", "Edge & CV", "Full-Stack"] as const;
type Filter = (typeof filters)[number];

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const shown =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelected(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selected]);

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-b border-white/[0.07] px-5 py-24 sm:px-8 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          number="01"
          eyebrow="SELECTED WORK"
          title="Projects with a point of view."
          description="From retrieval systems to edge inference—built to solve problems beyond the notebook."
        />
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects"
        >
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={`rounded-full border px-4 py-2 text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                filter === item
                  ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-200"
                  : "border-white/[0.08] text-neutral-500 hover:border-white/20 hover:text-neutral-200"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <motion.div layout className="grid gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {shown.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.button
                  layout
                  key={project.title}
                  type="button"
                  onClick={(event) => {
                    lastTriggerRef.current = event.currentTarget;
                    setSelected(project);
                  }}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.24, delay: index * 0.04 }}
                  className={`group relative min-h-[310px] overflow-hidden rounded-2xl border border-white/[0.08] bg-neutral-900/50 p-6 text-left transition hover:-translate-y-1 hover:border-cyan-400/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:p-8 ${
                    index === 0 && filter === "All"
                      ? "md:col-span-2 md:min-h-[365px]"
                      : ""
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.visual} opacity-70 transition group-hover:opacity-100`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.12]"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,.3) .7px, transparent .7px)",
                      backgroundSize: "16px 16px",
                    }}
                  />
                  <div className="relative flex h-full min-h-[260px] flex-col justify-between gap-8">
                    <div className="flex items-start justify-between gap-4">
                      <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 font-mono text-[10px] text-neutral-300">
                        {project.badge}
                      </span>
                      <span className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-black/20 text-cyan-300">
                        <Icon className="size-4" />
                      </span>
                    </div>
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                      <div className="max-w-xl">
                        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300/80">
                          {project.category}
                        </p>
                        <h3 className="text-2xl font-medium tracking-tight text-white sm:text-3xl">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm text-neutral-400">
                          {project.subtitle}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.stack.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-white/[0.07] bg-black/20 px-2.5 py-1 font-mono text-[10px] text-neutral-400"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs text-neutral-400 transition group-hover:text-cyan-300">
                        Explore architecture <ArrowUpRight className="size-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
        <p className="mt-5 font-mono text-[10px] text-neutral-600">
          SELECT A PROJECT TO VIEW DETAILS{" "}
          <ChevronDown className="ml-1 inline size-3" />
        </p>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelected(null);
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-white/10 bg-neutral-900 p-6 shadow-2xl sm:rounded-2xl sm:p-8"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 18, opacity: 0 }}
            >
              <div className="mb-8 flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300">
                    {selected.category} / {selected.badge}
                  </span>
                  <h2
                    id="project-dialog-title"
                    className="mt-3 text-2xl font-medium text-white sm:text-3xl"
                  >
                    {selected.title}
                  </h2>
                  <p className="mt-2 text-sm text-neutral-400">
                    {selected.subtitle}
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-white/10 p-2 text-neutral-400 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <X className="size-4" />
                </button>
              </div>
              <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                Architecture &amp; highlights
              </h3>
              <ul className="space-y-3">
                {selected.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-sm leading-6 text-neutral-300"
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-400" />
                    {highlight}
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-white/[0.08] pt-5">
                <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                  Technology
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-neutral-950 px-3 py-1.5 font-mono text-[11px] text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-5">
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-cyan-300 transition hover:text-cyan-200"
                >
                  Browse repositories on GitHub
                  <ArrowUpRight className="size-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-white/10 px-4 py-1.5 text-xs text-neutral-300 transition hover:border-white/25 hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function SectionHeading({
  number,
  eyebrow,
  title,
  description,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-10 grid gap-5 sm:grid-cols-[120px_1fr] sm:gap-8">
      <div className="flex items-center gap-3 pt-1 font-mono text-[10px] tracking-[0.14em] text-neutral-600">
        <span className="text-cyan-400">{number}</span>
        <span className="h-px w-8 bg-white/10" />
        {eyebrow}
      </div>
      <div>
        <h2 className="max-w-2xl text-3xl font-medium tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-7 text-neutral-500">
          {description}
        </p>
      </div>
    </div>
  );
}
