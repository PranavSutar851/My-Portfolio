"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, CornerDownLeft } from "lucide-react";

const cards = [
  {
    num: "01",
    title: "Retrieval, with context.",
    project: "OmniSpec AI",
    description:
      "LangChain + FAISS turns technical manuals into a useful, grounded answer layer for maintenance teams.",
    tag: "GENAI / RAG",
    tint: "from-cyan-400/15",
  },
  {
    num: "02",
    title: "Intelligence at the edge.",
    project: "Micro-Turbine Detector",
    description:
      "FFT features and local ESP32 inference move vibration anomaly detection closer to the sensor.",
    tag: "EDGE / EMBEDDED ML",
    tint: "from-emerald-400/15",
  },
  {
    num: "03",
    title: "Documents, understood.",
    project: "Document Assistant",
    description:
      "Semantic search and generative summaries make enterprise document collections easier to navigate.",
    tag: "GENAI / SEARCH",
    tint: "from-violet-400/15",
  },
  {
    num: "04",
    title: "Credentials, automated.",
    project: "Digital Credentialing",
    description:
      "A Flask, OpenCV, and MongoDB workflow for generating, distributing, and validating digital badges.",
    tag: "FULL-STACK / CV",
    tint: "from-amber-400/15",
  },
];

export function ProjectStackShowcase() {
  const [active, setActive] = useState(0);
  const move = (delta: number) =>
    setActive((current) => (current + delta + cards.length) % cards.length);

  return (
    <section
      id="field-notes"
      className="scroll-mt-16 border-b border-white/[0.07] px-5 py-24 sm:px-8 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid gap-5 sm:grid-cols-[120px_1fr] sm:gap-8">
          <div className="flex items-center gap-3 pt-1 font-mono text-[10px] tracking-[0.14em] text-neutral-600">
            <span className="text-cyan-400">04</span>
            <span className="h-px w-8 bg-white/10" />
            FIELD NOTES
          </div>
          <div>
            <h2 className="max-w-2xl text-3xl font-medium tracking-tight text-white sm:text-4xl">
              One idea at a time.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-neutral-500">
              A closer look at the systems behind the work. Use the controls or
              arrow keys to switch.
            </p>
          </div>
        </div>
        <div
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") move(1);
            if (event.key === "ArrowLeft") move(-1);
          }}
          tabIndex={0}
          aria-label="Project card switcher. Use left and right arrow keys."
          className="grid gap-6 rounded-2xl border border-white/[0.08] bg-neutral-900/35 p-5 outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:grid-cols-[1fr_240px] sm:p-8"
        >
          <div
            aria-live="polite"
            className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-xl border border-white/[0.07] bg-neutral-950 p-6 sm:min-h-[300px]"
          >
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-gradient-to-br ${cards[active].tint} via-transparent to-transparent`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="relative max-w-lg text-center"
              >
                <p className="font-mono text-[10px] tracking-[0.2em] text-cyan-300">
                  {cards[active].tag}
                </p>
                <p className="mt-5 font-mono text-xs text-neutral-600">
                  {cards[active].num} / 04
                </p>
                <h3 className="mt-3 text-2xl font-medium tracking-tight text-white sm:text-4xl">
                  {cards[active].title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-neutral-400">
                  {cards[active].description}
                </p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                  {cards[active].project}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex flex-col justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-600">
                Project index
              </p>
              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-1">
                {cards.map((card, index) => (
                  <button
                    key={card.num}
                    type="button"
                    aria-label={`Show ${card.project}`}
                    aria-pressed={active === index}
                    onClick={() => setActive(index)}
                    className={`flex min-h-10 items-center justify-center rounded-lg border px-3 text-xs transition sm:justify-between ${
                      active === index
                        ? "border-cyan-400/30 bg-cyan-400/[0.07] text-cyan-200"
                        : "border-white/[0.06] text-neutral-500 hover:border-white/15 hover:text-neutral-200"
                    }`}
                  >
                    <span className="hidden sm:inline">{card.project}</span>
                    <span className="font-mono">{card.num}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-5">
              <span className="hidden items-center gap-1.5 font-mono text-[9px] text-neutral-600 sm:flex">
                <CornerDownLeft className="size-3" /> ← → TO NAVIGATE
              </span>
              <div className="ml-auto flex gap-2">
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={() => move(-1)}
                  className="flex size-10 items-center justify-center rounded-full border border-white/10 text-neutral-300 transition hover:border-cyan-400/30 hover:text-cyan-300"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  onClick={() => move(1)}
                  className="flex size-10 items-center justify-center rounded-full border border-white/10 text-neutral-300 transition hover:border-cyan-400/30 hover:text-cyan-300"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
