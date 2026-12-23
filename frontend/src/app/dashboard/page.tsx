"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import {
  organizationService,
  type OrganizationStats,
} from "@/services/organization.service";
import { api } from "@/services/api";
import { Button } from "@/components/ui/Button";
import { CountUpNumber } from "@/components/ui/CountUpNumber";

interface ModuleCard {
  title: string;
  description: string;
  href: string;
  cta: string;
}

interface MembershipRecord {
  status?: string;
  organizationId?: string;
  organization?: {
    id?: string;
  } | null;
}

interface MembershipPayload {
  membership?: MembershipRecord | null;
  data?: {
    membership?: MembershipRecord | null;
  };
}

interface CampaignItem {
  resultsCount?: number;
  _count?: {
    discoveredListings?: number;
  };
}

interface CampaignsPayload {
  items?: CampaignItem[];
  pagination?: {
    total?: number;
  };
  data?: {
    items?: CampaignItem[];
    pagination?: {
      total?: number;
    };
  };
}

const EMPTY_STATS: OrganizationStats = {
  organizationId: "",
  totalCampaigns: 0,
  activeCampaigns: 0,
  discoveredLeads: 0,
  completedAudits: 0,
};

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

function unwrap<T>(raw: unknown): T | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const record = raw as Record<string, unknown>;
  if ("data" in record && record.data && typeof record.data === "object") {
    return record.data as T;
  }
  return raw as T;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const displayName = user?.name || user?.email || "there";

  const [stats, setStats] = useState<OrganizationStats>(EMPTY_STATS);
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadOrgStats = async () => {
      if (!user?.id) {
        setStats(EMPTY_STATS);
        setStatsError(null);
        setIsLoadingStats(false);
        return;
      }

      setIsLoadingStats(true);
      setStatsError(null);

      try {
        const membershipRes = await organizationService.getMyMembership();
        const membershipRoot = unwrap<MembershipPayload>(membershipRes?.data);
        const membership =
          membershipRoot?.membership ??
          membershipRoot?.data?.membership ??
          null;

        const orgId =
          membership?.organizationId ?? membership?.organization?.id ?? "";

        if (!orgId || membership?.status !== "ACCEPTED") {
          if (!cancelled) {
            setStats(EMPTY_STATS);
          }
          return;
        }

        try {
          const statsRes = await organizationService.getStats(orgId);
          const statsRoot = unwrap<OrganizationStats>(statsRes?.data);

          if (statsRoot && typeof statsRoot.totalCampaigns === "number") {
            if (!cancelled) {
              setStats({
                organizationId: statsRoot.organizationId ?? orgId,
                totalCampaigns: statsRoot.totalCampaigns ?? 0,
                activeCampaigns: statsRoot.activeCampaigns ?? 0,
                discoveredLeads: statsRoot.discoveredLeads ?? 0,
                completedAudits: statsRoot.completedAudits ?? 0,
              });
            }
            return;
          }
        } catch {
          // Fall back to /campaigns if /organizations/:id/stats is not live yet
        }

        const campaignsRes = await api.get<CampaignsPayload>("/campaigns", {
          params: { organizationId: orgId },
        });
        const campaignsRoot = unwrap<CampaignsPayload>(campaignsRes?.data);
        const items = Array.isArray(campaignsRoot?.items)
          ? campaignsRoot.items
          : [];

        const totalCampaigns =
          typeof campaignsRoot?.pagination?.total === "number"
            ? campaignsRoot.pagination.total
            : items.length;

        const discoveredLeads = items.reduce(
          (sum, c) =>
            sum + (c._count?.discoveredListings ?? c.resultsCount ?? 0),
          0,
        );

        if (!cancelled) {
          setStats({
            organizationId: orgId,
            totalCampaigns,
            activeCampaigns: 0,
            discoveredLeads,
            completedAudits: 0,
          });
        }
      } catch (err) {
        if (!cancelled) {
          setStats(EMPTY_STATS);
          setStatsError("Unable to sync organization counts right now.");
          if (process.env.NODE_ENV === "development") {
            console.error("[DashboardPage] loadOrgStats error:", err);
          }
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

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-5">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Total Campaigns
          </p>
          <p className="text-2xl font-bold text-white mt-2 tabular-nums">
            <CountUpNumber value={stats.totalCampaigns} />
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            {statsError
              ? statsError
              : isLoadingStats
                ? "Syncing organization counts..."
                : stats.totalCampaigns > 0
                  ? `${stats.activeCampaigns} active in your organization`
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
            {statsError
              ? statsError
              : isLoadingStats
                ? "Syncing organization counts..."
                : stats.discoveredLeads > 0
                  ? "Captured across campaigns"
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
            {statsError
              ? statsError
              : isLoadingStats
                ? "Syncing organization counts..."
                : stats.completedAudits > 0
                  ? "Listings with audit data"
                  : "No completed audits yet"}
          </p>
        </div>
      </section>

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
