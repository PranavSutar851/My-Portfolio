import { Cpu, Server } from "lucide-react";

const groups = [
  {
    title: "Generative AI, ML & Edge",
    index: "01",
    color: "text-cyan-300",
    icon: Cpu,
    skills: [
      "LLMs",
      "Retrieval-Augmented Generation (RAG)",
      "LangChain",
      "Prompt Engineering",
      "AI Agents",
      "Semantic Search",
      "FAISS",
      "Scikit-Learn",
      "PyTorch",
      "TensorFlow",
      "TensorFlow Lite",
      "OpenCV",
      "Anomaly Detection",
      "Signal Processing",
      "Pandas",
      "ESP32",
    ],
  },
  {
    title: "Backend, Data & Infra",
    index: "02",
    color: "text-violet-300",
    icon: Server,
    skills: [
      "Python",
      "FastAPI",
      "Flask",
      "Node.js",
      "React",
      "MongoDB",
      "MySQL",
      "REST APIs",
      "Pytest",
      "Git",
      "GitHub",
      "Docker",
      "AWS",
    ],
  },
];

export function TechnicalArsenal() {
  return (
    <section
      id="stack"
      className="scroll-mt-16 border-b border-white/[0.07] px-5 py-24 sm:px-8 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid gap-5 sm:grid-cols-[120px_1fr] sm:gap-8">
          <div className="flex items-center gap-3 pt-1 font-mono text-[10px] tracking-[0.14em] text-neutral-600">
            <span className="text-cyan-400">02</span>
            <span className="h-px w-8 bg-white/10" />
            TOOLKIT
          </div>
          <div>
            <h2 className="max-w-2xl text-3xl font-medium tracking-tight text-white sm:text-4xl">
              Technical arsenal.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-neutral-500">
              A practical toolkit for shipping intelligent systems—from first
              experiment to edge deployment.
            </p>
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {groups.map((group) => {
            const Icon = group.icon;
            return (
              <article
                key={group.index}
                className="rounded-2xl border border-white/[0.08] bg-neutral-900/40 p-6 sm:p-8"
              >
                <div className="mb-7 flex items-center justify-between border-b border-white/[0.07] pb-5">
                  <div>
                    <p
                      className={`font-mono text-[10px] tracking-[0.15em] ${group.color}`}
                    >
                      DISCIPLINE / {group.index}
                    </p>
                    <h3 className="mt-2 text-lg font-medium text-white">
                      {group.title}
                    </h3>
                  </div>
                  <Icon aria-hidden="true" className="size-4 text-neutral-600" />
                </div>
                <ul className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-white/[0.08] bg-neutral-950/70 px-3 py-2 text-xs text-neutral-400 transition hover:border-cyan-400/25 hover:text-neutral-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
