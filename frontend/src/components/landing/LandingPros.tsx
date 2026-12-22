"use client";

import {
  CheckCircle2,
  Lock,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

const PROS = [
  {
    icon: Monitor,
    title: "Desktop & Mobile Proof",
    description:
      "Playwright snapshots show prospects the exact layout or friction points you spotted.",
  },
  {
    icon: CheckCircle2,
    title: "Lighthouse Diagnostics",
    description:
      "Back every cold email with verifiable performance, accessibility, and SEO scores.",
  },
  {
    icon: RefreshCw,
    title: "In-Place Regeneration",
    description:
      "Refresh follow-up drafts without cluttering your inbox with duplicate records.",
  },
  {
    icon: Lock,
    title: "Bulletproof Reply Lockout",
    description:
      "Once a prospect replies, follow-up generation and sending are locked immediately.",
  },
  {
    icon: ShieldCheck,
    title: "Multi-Tenant Workspaces",
    description:
      "Owner, member, and platform-admin boundaries enforced across every organization route.",
  },
  {
    icon: Smartphone,
    title: "One Connected Loop",
    description:
      "No CSV juggling between scrapers, audit tools, mail senders, and reply spreadsheets.",
  },
];

export function LandingPros() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
          Why SiteSentry
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Built for Controlled, Proof-Backed Outbound
        </h2>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROS.map((pro) => {
          const Icon = pro.icon;
          return (
            <div
              key={pro.title}
              className="rounded-xl border border-zinc-800 bg-[#111111] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-700"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-emerald-400">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <h3 className="text-base font-semibold text-white">
                  {pro.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {pro.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
