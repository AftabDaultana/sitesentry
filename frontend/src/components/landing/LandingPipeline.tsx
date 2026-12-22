"use client";

import { Lock, RefreshCw } from "lucide-react";

const PIPELINE_STEPS = [
  {
    step: "Stage 01",
    title: "Discover & Audit",
    description:
      "Find reachable business listings and capture Lighthouse + Playwright proof.",
    badge: "Score: 68/100",
    badgeClass: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  },
  {
    step: "Stage 02",
    title: "Draft Pitch",
    description:
      "Turn concrete speed, SEO, and UX bottlenecks into tailored outreach copy.",
    badge: "AI Context",
    badgeClass: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    step: "Stage 03",
    title: "Send via SMTP",
    description:
      "Dispatch from your own mailbox with daily send caps and full error visibility.",
    badge: "Quota Guard",
    badgeClass: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  },
  {
    step: "Stage 04",
    title: "Follow Up & Lock",
    description:
      "Regenerate unsent drafts in place and auto-lock the thread on REPLIED.",
    badge: "Auto-Lockout",
    badgeClass: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  },
];

function HorizontalLink({
  variant = "cyan",
}: {
  variant?: "cyan" | "emerald";
}) {
  const lineClass =
    variant === "emerald"
      ? "from-emerald-500/50 via-emerald-400 to-emerald-500/50"
      : "from-cyan-500/50 via-sky-400 to-emerald-400/70";
  const dotClass =
    variant === "emerald"
      ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]"
      : "bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]";

  return (
    <div
      aria-hidden="true"
      className="hidden lg:flex items-center justify-center w-9 shrink-0"
    >
      <span className={`h-2 w-2 rounded-full ${dotClass}`} />
      <span className={`h-0.5 flex-1 bg-linear-to-r ${lineClass}`} />
      <span className={`h-2 w-2 rounded-full ${dotClass}`} />
    </div>
  );
}

function VerticalLink() {
  return (
    <div
      aria-hidden="true"
      className="flex lg:hidden flex-col items-center justify-center h-7"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
      <span className="w-0.5 flex-1 bg-linear-to-b from-cyan-400/80 to-emerald-400/80" />
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
    </div>
  );
}

export function LandingPipeline() {
  return (
    <section
      id="pipeline"
      className="scroll-mt-20 border-y border-zinc-800/80 bg-[#0d0d0d]/80 py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Workflow
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            The Automated Audit-to-Lead Pipeline
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-zinc-400">
            From discovered domain to locked reply thread in four controlled
            stages.
          </p>
        </div>

        <div className="mt-12 flex flex-col lg:flex-row lg:items-stretch">
          {PIPELINE_STEPS.map((item, index) => {
            const isLast = index === PIPELINE_STEPS.length - 1;

            return (
              <div
                key={item.step}
                className="flex flex-col lg:flex-row lg:items-center flex-1 min-w-0"
              >
                <div className="relative flex w-full flex-col justify-between rounded-xl border border-zinc-800 bg-[#111111] p-5 transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:border-zinc-600 hover:bg-[#141414] hover:shadow-2xl hover:shadow-black/60 hover:z-10">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      {item.step}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5">
                    <span
                      className={`inline-flex rounded-md border px-2.5 py-1 text-xs font-medium ${item.badgeClass}`}
                    >
                      {item.badge}
                    </span>
                  </div>
                </div>

                {!isLast && (
                  <>
                    <VerticalLink />
                    <HorizontalLink
                      variant={
                        index === PIPELINE_STEPS.length - 2 ? "emerald" : "cyan"
                      }
                    />
                  </>
                )}
              </div>
            );
          })}

          <div className="hidden xl:flex items-center shrink-0">
            <div className="relative h-36 w-12" aria-hidden="true">
              <svg
                viewBox="0 0 48 144"
                fill="none"
                className="h-full w-full overflow-visible"
              >
                <path
                  d="M4 72 C 24 72, 20 22, 44 22"
                  stroke="#34D399"
                  strokeWidth="2"
                />
                <path d="M4 72 L 44 72" stroke="#34D399" strokeWidth="2" />
                <path
                  d="M4 72 C 24 72, 20 122, 44 122"
                  stroke="#FB7185"
                  strokeWidth="2"
                />
                <circle cx="4" cy="72" r="3.5" fill="#F97316" />
                <circle cx="44" cy="22" r="3" fill="#34D399" />
                <circle cx="44" cy="72" r="3" fill="#34D399" />
                <circle cx="44" cy="122" r="3" fill="#FB7185" />
              </svg>
            </div>

            <div className="flex flex-col gap-3 w-52">
              <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                <RefreshCw className="h-3.5 w-3.5 shrink-0" />
                <span>In-place draft regen</span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-zinc-700 bg-[#111111] px-3 py-1.5 text-xs font-medium text-zinc-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>IMAP reply sync</span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300">
                <Lock className="h-3.5 w-3.5 shrink-0" />
                <span>Strict reply lockout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
