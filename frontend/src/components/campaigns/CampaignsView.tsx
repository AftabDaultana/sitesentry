"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  Gauge,
  Loader2,
  MapPin,
  Play,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Tag,
} from "lucide-react";
import { campaignService } from "@/services/campaign.service";
import { Button } from "@/components/ui/Button";
import type {
  CampaignStatus,
  CreateCampaignPayload,
  DiscoveryCampaign,
} from "@/types/campaign-listing";
import type { PaginationMeta } from "@/utils/pagination";

interface CampaignFeedback {
  type: "success" | "error";
  message: string;
}

type ActiveActionType = "run" | "enrich" | "audit";

interface ActiveAction {
  campaignId: string;
  type: ActiveActionType;
}

const STATUS_BADGE_STYLES: Record<CampaignStatus, string> = {
  DRAFT: "bg-zinc-800 text-zinc-300 border-zinc-700",
  RUNNING: "bg-amber-950/60 text-amber-300 border-amber-700/60",
  COMPLETED: "bg-emerald-950/60 text-emerald-300 border-emerald-700/60",
  FAILED: "bg-red-950/60 text-red-300 border-red-700/60",
};

function getErrorMessage(error: unknown, fallback: string): string {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error &&
    typeof (error as { response?: { data?: { message?: unknown } } }).response
      ?.data?.message === "string"
  ) {
    return (error as { response: { data: { message: string } } }).response.data
      .message;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error &&
    Array.isArray(
      (error as { response?: { data?: { message?: unknown } } }).response?.data
        ?.message,
    )
  ) {
    return (
      error as { response: { data: { message: string[] } } }
    ).response.data.message.join(", ");
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}

export function CampaignsView() {
  const [campaigns, setCampaigns] = useState<DiscoveryCampaign[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [page, setPage] = useState(1);
  const limit = 10;

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [niche, setNiche] = useState("");
  const [maxResults, setMaxResults] = useState("20");

  const [activeAction, setActiveAction] = useState<ActiveAction | null>(null);
  const [feedbackById, setFeedbackById] = useState<
    Record<string, CampaignFeedback>
  >({});

  const fetchCampaigns = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const { data } = await campaignService.findAll({ page, limit });
      setCampaigns(Array.isArray(data.items) ? data.items : []);
      setPagination(data.pagination ?? null);
    } catch (error) {
      setLoadError(
        getErrorMessage(error, "Failed to load discovery campaigns."),
      );
    } finally {
      setLoading(false);
    }
  }, [page, limit]);

  useEffect(() => {
    void fetchCampaigns();
  }, [fetchCampaigns]);

  const setCampaignFeedback = (
    campaignId: string,
    feedback: CampaignFeedback,
  ) => {
    setFeedbackById((prev) => ({
      ...prev,
      [campaignId]: feedback,
    }));
  };

  const handleCreateCampaign = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = name.trim();
    const trimmedQuery = query.trim();
    if (!trimmedName || !trimmedQuery) {
      setFormError("Campaign name and search query are required.");
      return;
    }

    const parsedMax = Number(maxResults);
    const payload: CreateCampaignPayload = {
      name: trimmedName,
      query: trimmedQuery,
      ...(location.trim() ? { location: location.trim() } : {}),
      ...(niche.trim() ? { niche: niche.trim() } : {}),
      ...(Number.isFinite(parsedMax) && parsedMax > 0
        ? { maxResults: Math.min(Math.floor(parsedMax), 100) }
        : {}),
    };

    setCreating(true);
    try {
      await campaignService.create(payload);
      setName("");
      setQuery("");
      setLocation("");
      setNiche("");
      setMaxResults("20");
      setShowCreateForm(false);
      if (page !== 1) {
        setPage(1);
      } else {
        await fetchCampaigns();
      }
    } catch (error) {
      setFormError(getErrorMessage(error, "Failed to create campaign."));
    } finally {
      setCreating(false);
    }
  };

  const handleRunCampaign = async (campaign: DiscoveryCampaign) => {
    setActiveAction({ campaignId: campaign.id, type: "run" });
    try {
      const { data } = await campaignService.run(campaign.id);
      const saved =
        typeof data.savedCount === "number" ? data.savedCount : undefined;
      const discovered =
        typeof data.discoveredCount === "number"
          ? data.discoveredCount
          : undefined;

      const summaryParts: string[] = [];
      if (discovered !== undefined) summaryParts.push(`${discovered} found`);
      if (saved !== undefined) summaryParts.push(`${saved} saved`);

      setCampaignFeedback(campaign.id, {
        type: "success",
        message:
          data.message ||
          (summaryParts.length > 0
            ? `Discovery complete (${summaryParts.join(", ")}).`
            : "Campaign discovery run completed."),
      });

      await fetchCampaigns();
    } catch (error) {
      setCampaignFeedback(campaign.id, {
        type: "error",
        message: getErrorMessage(error, "Campaign discovery run failed."),
      });
    } finally {
      setActiveAction(null);
    }
  };

  const handleBatchEnrich = async (campaign: DiscoveryCampaign) => {
    setActiveAction({ campaignId: campaign.id, type: "enrich" });
    try {
      const { data } = await campaignService.enrich(campaign.id, false);
      setCampaignFeedback(campaign.id, {
        type: "success",
        message: `Enriched ${data.processed}/${data.totalListings} listings · ${data.emailsFound} emails, ${data.phonesFound} phones found.`,
      });
    } catch (error) {
      setCampaignFeedback(campaign.id, {
        type: "error",
        message: getErrorMessage(error, "Batch enrichment failed."),
      });
    } finally {
      setActiveAction(null);
    }
  };

  const handleBatchAudit = async (campaign: DiscoveryCampaign) => {
    setActiveAction({ campaignId: campaign.id, type: "audit" });
    try {
      const { data } = await campaignService.audit(campaign.id, false);
      const shortlistedLabel =
        typeof data.shortlisted === "number"
          ? ` · ${data.shortlisted} shortlisted`
          : "";
      const avgLabel =
        data.avgPerformanceScore !== null
          ? ` · avg performance ${Math.round(data.avgPerformanceScore)}/100`
          : "";
      setCampaignFeedback(campaign.id, {
        type: "success",
        message: `Audited ${data.audited}/${data.totalListings} sites (${data.skipped} skipped, ${data.failed} failed)${shortlistedLabel}${avgLabel}.`,
      });
    } catch (error) {
      setCampaignFeedback(campaign.id, {
        type: "error",
        message: getErrorMessage(error, "Batch Lighthouse audit failed."),
      });
    } finally {
      setActiveAction(null);
    }
  };

  const totalCampaigns = pagination?.total ?? campaigns.length;
  const totalPages = pagination?.totalPages ?? 1;
  const pageLeads = campaigns.reduce(
    (sum, item) => sum + (item._count?.discoveredListings ?? 0),
    0,
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-zinc-300 shrink-0" />
            <h1 className="text-xl font-semibold text-white">
              Discovery Campaigns
            </h1>
          </div>
          <p className="text-sm text-zinc-400 mt-1">
            Target local niches, discover prospect websites, enrich contact
            metadata, and batch-run Lighthouse audits.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            type="button"
            variant="secondary"
            onClick={() => void fetchCampaigns()}
            disabled={loading || activeAction !== null}
            className="w-auto! whitespace-nowrap shrink-0"
          >
            <RefreshCw
              className={`w-4 h-4 mr-1.5 shrink-0 ${loading ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={() => {
              setShowCreateForm((prev) => !prev);
              setFormError(null);
            }}
            className="w-auto! whitespace-nowrap shrink-0 px-4"
          >
            <Plus className="w-4 h-4 mr-1.5 shrink-0" />
            <span>{showCreateForm ? "Close Form" : "New Campaign"}</span>
          </Button>
        </div>
      </section>

      {/* Summary Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-4">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Total Campaigns
          </p>
          <p className="text-2xl font-bold text-white mt-1.5">
            {totalCampaigns}
          </p>
        </div>
        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-4">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Listings on Page
          </p>
          <p className="text-2xl font-bold text-white mt-1.5">{pageLeads}</p>
        </div>
        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
              Pipeline Shortcuts
            </p>
            <p className="text-xs text-zinc-400 mt-1.5">
              Inspect enriched leads & Lighthouse scores
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/dashboard/leads">
              <Button type="button" variant="secondary">
                Leads
              </Button>
            </Link>
            <Link href="/dashboard/audits">
              <Button type="button" variant="secondary">
                Audits
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Create Campaign Form */}
      {showCreateForm && (
        <form
          onSubmit={handleCreateCampaign}
          className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">
              Create Discovery Campaign
            </h2>
            <span className="text-xs text-zinc-500">
              Scoped to your active organization
            </span>
          </div>

          {formError && (
            <div className="bg-red-950/50 border border-red-800 text-red-300 text-sm rounded-lg px-4 py-2.5">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Campaign Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Adelaide NDIS Providers"
                required
                className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3.5 py-2 text-sm text-white placeholder:text-zinc-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Search Query *
              </label>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., NDIS disability support services"
                required
                className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3.5 py-2 text-sm text-white placeholder:text-zinc-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Target Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Adelaide SA, Australia"
                className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3.5 py-2 text-sm text-white placeholder:text-zinc-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Niche / Vertical
                </label>
                <input
                  type="text"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  placeholder="e.g., Healthcare"
                  className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3.5 py-2 text-sm text-white placeholder:text-zinc-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Max Results
                </label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={maxResults}
                  onChange={(e) => setMaxResults(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3.5 py-2 text-sm text-white placeholder:text-zinc-500"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setShowCreateForm(false)}
              disabled={creating}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={creating}>
              {creating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Campaign"
              )}
            </Button>
          </div>
        </form>
      )}

      {/* Load Error */}
      {loadError && (
        <div className="bg-red-950/50 border border-red-800 text-red-300 text-sm rounded-xl p-4 flex items-center justify-between gap-4">
          <span>{loadError}</span>
          <Button
            type="button"
            variant="secondary"
            onClick={() => void fetchCampaigns()}
          >
            Retry
          </Button>
        </div>
      )}

      {/* Campaign List */}
      {loading ? (
        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-10 flex items-center justify-center text-zinc-400 text-sm gap-2">
          <Loader2 className="w-4 h-4 animate-spin" />
          Loading campaigns...
        </div>
      ) : campaigns.length === 0 ? (
        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-medium text-white">
            No discovery campaigns yet
          </p>
          <p className="text-sm text-zinc-400 max-w-md mx-auto">
            Create a campaign with a search query and target city to start
            capturing local business domains.
          </p>
          <div className="pt-1">
            <Button
              type="button"
              variant="primary"
              onClick={() => setShowCreateForm(true)}
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Create First Campaign
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {campaigns.map((campaign) => {
            const status = campaign.status ?? "DRAFT";
            const badgeStyle =
              STATUS_BADGE_STYLES[status] ??
              "bg-zinc-800 text-zinc-300 border-zinc-700";
            const isBusy = activeAction?.campaignId === campaign.id;
            const runningThis = isBusy && activeAction?.type === "run";
            const enrichingThis = isBusy && activeAction?.type === "enrich";
            const auditingThis = isBusy && activeAction?.type === "audit";
            const feedback = feedbackById[campaign.id];
            const listingCount = campaign._count?.discoveredListings ?? 0;

            return (
              <div
                key={campaign.id}
                className="bg-[#0d0d0d] border border-zinc-700 hover:border-zinc-600 transition-colors rounded-xl p-5 space-y-4"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-base font-semibold text-white">
                        {campaign.name}
                      </h3>
                      <span
                        className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${badgeStyle}`}
                      >
                        {status}
                      </span>
                      <span className="text-xs text-zinc-400 bg-zinc-900 border border-zinc-800 px-2.5 py-0.5 rounded-full">
                        {listingCount}{" "}
                        {listingCount === 1 ? "listing" : "listings"}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Search className="w-3.5 h-3.5 text-zinc-500" />
                        <span className="text-zinc-300">{campaign.query}</span>
                      </span>

                      {campaign.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                          <span>{campaign.location}</span>
                        </span>
                      )}

                      {campaign.niche && (
                        <span className="inline-flex items-center gap-1.5">
                          <Tag className="w-3.5 h-3.5 text-zinc-500" />
                          <span>{campaign.niche}</span>
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-zinc-500" />
                        <span>Max {campaign.maxResults} results</span>
                      </span>
                    </div>
                  </div>

                  {/* Pipeline Actions */}
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      variant="primary"
                      disabled={activeAction !== null}
                      onClick={() => void handleRunCampaign(campaign)}
                    >
                      {runningThis ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                          Discovering...
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 mr-1.5" />
                          Run Discovery
                        </>
                      )}
                    </Button>

                    <Button
                      type="button"
                      variant="secondary"
                      disabled={activeAction !== null || listingCount === 0}
                      onClick={() => void handleBatchEnrich(campaign)}
                    >
                      {enrichingThis ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                          Enriching...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 mr-1.5" />
                          Enrich Sites
                        </>
                      )}
                    </Button>

                    <Button
                      type="button"
                      variant="secondary"
                      disabled={activeAction !== null || listingCount === 0}
                      onClick={() => void handleBatchAudit(campaign)}
                    >
                      {auditingThis ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                          Auditing...
                        </>
                      ) : (
                        <>
                          <Gauge className="w-4 h-4 mr-1.5" />
                          Run Audits
                        </>
                      )}
                    </Button>

                    <Link
                      href={`/dashboard/leads?campaignId=${encodeURIComponent(
                        campaign.id,
                      )}`}
                    >
                      <Button type="button" variant="secondary">
                        <span>Leads</span>
                        <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                      </Button>
                    </Link>

                    <Link
                      href={`/dashboard/audits?campaignId=${encodeURIComponent(
                        campaign.id,
                      )}`}
                    >
                      <Button type="button" variant="secondary">
                        <span>Audits</span>
                        <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Inline Action Result Banner */}
                {feedback && (
                  <div
                    className={`text-xs rounded-lg px-3.5 py-2.5 border ${
                      feedback.type === "success"
                        ? "bg-emerald-950/40 border-emerald-800/70 text-emerald-300"
                        : "bg-red-950/40 border-red-800/70 text-red-300"
                    }`}
                  >
                    {feedback.message}
                  </div>
                )}
              </div>
            );
          })}

          {/* Pagination Footer */}
          {pagination && totalPages > 1 && (
            <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl px-5 py-3.5 flex items-center justify-between gap-4">
              <p className="text-xs text-zinc-400">
                Page <span className="text-white font-medium">{page}</span> of{" "}
                <span className="text-white font-medium">{totalPages}</span> (
                {totalCampaigns} campaigns)
              </p>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  disabled={page <= 1 || loading || activeAction !== null}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  disabled={
                    page >= totalPages || loading || activeAction !== null
                  }
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
