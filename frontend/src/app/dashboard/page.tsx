"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { organizationService } from "@/services/organization.service";
import { Button } from "@/components/ui/Button";
import { CountUpNumber } from "@/components/ui/CountUpNumber";

interface ModuleCard {
  title: string;
  description: string;
  href: string;
  cta: string;
}

interface OrgStats {
  activeCampaigns: number;
  discoveredLeads: number;
  completedAudits: number;
}

type ServiceModule = Record<string, unknown>;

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

async function tryImportService(
  modulePath: string,
): Promise<ServiceModule | null> {
  try {
    const dynamicImport = new Function(
      "specifier",
      "return import(specifier);",
    ) as (specifier: string) => Promise<ServiceModule>;

    return await dynamicImport(modulePath);
  } catch {
    return null;
  }
}

function extractCount(payload: unknown): number {
  if (!payload || typeof payload !== "object") return 0;

  const record = payload as Record<string, unknown>;
  const nested =
    record.data && typeof record.data === "object"
      ? (record.data as Record<string, unknown>)
      : record;

  if (Array.isArray(nested)) return nested.length;
  if (Array.isArray(nested.items)) return nested.items.length;
  if (Array.isArray(record.data)) return record.data.length;

  for (const key of [
    "total",
    "count",
    "activeCampaigns",
    "leadsCount",
    "auditsCount",
  ]) {
    if (typeof nested[key] === "number") return nested[key] as number;
    if (typeof record[key] === "number") return record[key] as number;
  }

  return 0;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const displayName = user?.name || user?.email || "there";

  const [stats, setStats] = useState<OrgStats>({
    activeCampaigns: 0,
    discoveredLeads: 0,
    completedAudits: 0,
  });
  const [isLoadingStats, setIsLoadingStats] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const loadOrgStats = async () => {
      if (!user?.id) {
        setStats({
          activeCampaigns: 0,
          discoveredLeads: 0,
          completedAudits: 0,
        });
        setIsLoadingStats(false);
        return;
      }

      setIsLoadingStats(true);

      try {
        const membershipRes = await organizationService.getMyMembership();
        const membershipData = membershipRes?.data as
          | {
              membership?: { status?: string; organizationId?: string } | null;
              data?: {
                membership?: {
                  status?: string;
                  organizationId?: string;
                } | null;
              };
            }
          | undefined;

        const membership =
          membershipData?.membership ??
          membershipData?.data?.membership ??
          null;

        if (!membership || membership.status !== "ACCEPTED") {
          if (!cancelled) {
            setStats({
              activeCampaigns: 0,
              discoveredLeads: 0,
              completedAudits: 0,
            });
          }
          return;
        }

        const fetchCount = async (
          modulePath: string,
          keys: string[],
        ): Promise<number> => {
          const mod = await tryImportService(modulePath);
          if (!mod) return 0;

          const service = Object.values(mod).find(
            (val): val is Record<string, unknown> =>
              Boolean(val && typeof val === "object"),
          );
          if (!service) return 0;

          for (const key of keys) {
            const fn = service[key];
            if (typeof fn === "function") {
              const res = await (fn as () => Promise<{ data?: unknown }>)();
              return extractCount(res?.data ?? res);
            }
          }
          return 0;
        };

        const [activeCampaigns, discoveredLeads, completedAudits] =
          await Promise.all([
            fetchCount("@/services/campaign.service", [
              "getAll",
              "list",
              "getCampaigns",
            ]),
            fetchCount("@/services/lead.service", [
              "getAll",
              "list",
              "getLeads",
            ]),
            fetchCount("@/services/audit.service", [
              "getAll",
              "list",
              "getAudits",
            ]),
          ]);

        if (!cancelled) {
          setStats({
            activeCampaigns,
            discoveredLeads,
            completedAudits,
          });
        }
      } catch {
        if (!cancelled) {
          setStats({
            activeCampaigns: 0,
            discoveredLeads: 0,
            completedAudits: 0,
          });
        }
      } finally {
        if (!cancelled) {
          setIsLoadingStats(false);
        }
      }
    };

    void loadOrgStats();

    return () => {
      cancelled = true;
    };
  }, [user?.id]);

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
          <p className="text-2xl font-bold text-white mt-2 tabular-nums">
            <CountUpNumber value={stats.activeCampaigns} />
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            {isLoadingStats
              ? "Syncing organization counts..."
              : stats.activeCampaigns > 0
                ? "Active in your organization"
                : "No campaigns created yet"}
          </p>
        </div>

        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-5">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Discovered Leads
          </p>
          <p className="text-2xl font-bold text-white mt-2 tabular-nums">
            <CountUpNumber value={stats.discoveredLeads} />
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            {isLoadingStats
              ? "Syncing organization counts..."
              : stats.discoveredLeads > 0
                ? "Captured for your organization"
                : "Awaiting campaign runs"}
          </p>
        </div>

        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-5">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Completed Audits
          </p>
          <p className="text-2xl font-bold text-white mt-2 tabular-nums">
            <CountUpNumber value={stats.completedAudits} />
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            {isLoadingStats
              ? "Syncing organization counts..."
              : stats.completedAudits > 0
                ? "Reports ready to inspect"
                : "Ready for first scan"}
          </p>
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
