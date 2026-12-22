"use client";

import Link from "next/link";
import { ArrowRight, Lock, Sparkles } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";

export function LandingHero() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24 lg:pb-28">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 text-sm font-medium text-emerald-300">
            <Sparkles className="h-4 w-4" />
            <span>Lead Discovery · Audits · Controlled Outreach</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
            Convert Website Audits Into High-Value B2B Leads.
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
            SiteSentry finds businesses with fixable web issues, captures
            Lighthouse and Playwright proof, drafts personalized pitches, and
            tracks replies in one dark-mode workspace.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link href={isAuthenticated ? "/dashboard" : "/auth"}>
              <Button
                type="button"
                variant="gradient"
                className="w-auto px-6 py-3 text-base cursor-pointer"
              >
                {isAuthenticated ? "Open Dashboard" : "Sign Up Now"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <a href="#pipeline">
              <Button
                type="button"
                variant="outline"
                className="w-auto border-zinc-700 px-6 py-3 text-base cursor-pointer"
              >
                See How It Works
              </Button>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6" style={{ perspective: "1200px" }}>
          <div className="relative mx-auto max-w-lg transition-transform duration-500 ease-out hover:rotate-x-0 hover:rotate-y-0 lg:rotate-y-[-8deg] lg:rotate-x-[4deg]">
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-3xl bg-linear-to-tr from-emerald-500/15 via-purple-500/10 to-blue-500/15 blur-2xl"
            />

            <div className="rounded-2xl border border-zinc-800 bg-[#111111] shadow-2xl shadow-black/70 overflow-hidden">
              <div className="flex items-center gap-1.5 border-b border-zinc-800 bg-zinc-900/70 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-3 rounded bg-zinc-800 px-2.5 py-0.5 text-xs text-zinc-400">
                  sitesentry / audit-preview
                </span>
              </div>

              <div className="space-y-4 p-5">
                <div className="flex items-center justify-between">
                  <div className="space-y-1.5">
                    <div className="h-3 w-28 rounded bg-zinc-700" />
                    <div className="h-2 w-44 rounded bg-zinc-800" />
                  </div>
                  <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
                    Playwright Captured
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-1">
                  {[
                    { label: "Perf", score: 98 },
                    { label: "SEO", score: 92 },
                    { label: "A11y", score: 85 },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-zinc-800 bg-[#0a0a0a] p-3 text-center"
                    >
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-emerald-400/80 text-base font-bold text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.2)]">
                        {item.score}
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-zinc-400">
                        {item.label}: {item.score}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-3.5">
                  <p className="text-sm font-medium text-zinc-200">
                    AI Follow-Up Draft Ready
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    &ldquo;Noticed mobile layout shift on your service
                    page—attached the quick Playwright capture and 2
                    fixes.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -right-3 top-14 hidden rounded-lg border border-amber-500/30 bg-[#14120c]/95 px-3 py-1.5 text-xs font-medium text-amber-300 shadow-xl backdrop-blur-sm sm:block">
              Mobile CLS Warning: 0.32s
            </div>

            <div className="absolute -bottom-4 left-4 right-4 sm:left-auto sm:-right-4 sm:w-auto flex items-center gap-2 rounded-lg border border-rose-500/30 bg-[#180d0f]/95 px-3.5 py-2 text-xs font-medium text-rose-300 shadow-xl backdrop-blur-sm">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              <span>Reply Detected · Outbox Locked</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
