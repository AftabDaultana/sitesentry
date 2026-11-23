"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";

interface ModuleCard {
  title: string;
  description: string;
  href: string;
  cta: string;
}

const MODULE_CARDS: ModuleCard[] = [
  {
    title: "Discovery Campaigns",
    description:
      "Configure target niches, locations, and search parameters to discover prospect websites.",
    href: "/dashboard/campaigns",
    cta: "View Campaigns",
  },
  {
    title: "Leads Pipeline",
    description:
      "Review captured leads, contact details, opportunity scores, and outreach status.",
    href: "/dashboard/leads",
    cta: "View Leads",
  },
  {
    title: "Website Audits",
    description:
      "Inspect performance metrics, technical issues, screenshots, and audit reports.",
    href: "/dashboard/audits",
    cta: "View Audits",
  },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const displayName = user?.name || user?.email || "there";

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Welcome back, {displayName}
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Monitor discovery campaigns, qualified leads, and website audits
            from one workspace.
          </p>
        </div>

        <Link href="/dashboard/campaigns">
          <Button type="button" variant="primary">
            New Campaign
          </Button>
        </Link>
      </section>

      {/* Summary Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-5">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Active Campaigns
          </p>
          <p className="text-2xl font-bold text-white mt-2">0</p>
          <p className="text-xs text-zinc-500 mt-1">No campaigns created yet</p>
        </div>

        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-5">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Discovered Leads
          </p>
          <p className="text-2xl font-bold text-white mt-2">0</p>
          <p className="text-xs text-zinc-500 mt-1">Awaiting campaign runs</p>
        </div>

        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-5">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Completed Audits
          </p>
          <p className="text-2xl font-bold text-white mt-2">0</p>
          <p className="text-xs text-zinc-500 mt-1">Ready for first scan</p>
        </div>
      </section>

      {/* Core Modules */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {MODULE_CARDS.map((card) => (
          <div
            key={card.href}
            className="bg-[#0d0d0d] border border-zinc-700 hover:border-zinc-500 transition-colors rounded-xl p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <h3 className="text-base font-semibold text-white">
                {card.title}
              </h3>
              <p className="text-sm text-zinc-400 mt-1.5">{card.description}</p>
            </div>

            <div>
              <Link href={card.href}>
                <Button type="button" variant="secondary">
                  {card.cta}
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
