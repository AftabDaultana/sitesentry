"use client";

import { Mail, Sparkles, Users, Zap } from "lucide-react";

const VALUE_CARDS = [
  {
    icon: Zap,
    title: "Automated Audits",
    description:
      "Run Lighthouse diagnostics alongside Playwright snapshots on demand.",
  },
  {
    icon: Sparkles,
    title: "AI Outreach Drafting",
    description:
      "Generate personalized pitches anchored directly in each prospect's real audit findings.",
  },
  {
    icon: Mail,
    title: "Inbox & Reply Tracking",
    description:
      "Send over SMTP, sync replies via IMAP, and lock follow-ups the moment a lead responds.",
  },
  {
    icon: Users,
    title: "Team Workspaces",
    description:
      "Collaborate inside organizations with role-based access, join reviews, and clean handoffs.",
  },
];

export function LandingValueStrip() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {VALUE_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="group rounded-xl border border-zinc-800 bg-[#111111] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-zinc-700 hover:shadow-xl hover:shadow-black/50"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-emerald-400">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-base font-semibold text-white">
                {card.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
