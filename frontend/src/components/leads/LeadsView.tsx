"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Edit3,
  ExternalLink,
  Filter,
  Gauge,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Save,
  Search,
  ShieldAlert,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";
import { campaignService } from "@/services/campaign.service";
import { listingService } from "@/services/listing.service";
import { Button } from "@/components/ui/Button";
import {
  getListingShortlist,
  isListingShortlisted,
  type DiscoveredListing,
  type DiscoveryCampaign,
  type DiscoverySourceType,
  type UpdateListingPayload,
} from "@/types/campaign-listing";
import type { PaginationMeta } from "@/utils/pagination";

interface ListingFeedback {
  type: "success" | "error";
  message: string;
}

type ListingActionType = "enrich" | "audit" | "save";

interface ActiveListingAction {
  listingId: string;
  type: ListingActionType;
}

interface EditDraft {
  businessName: string;
  websiteUrl: string;
  email: string;
  phone: string;
  address: string;
}

const SOURCE_OPTIONS: Array<{
  value: "" | DiscoverySourceType;
  label: string;
}> = [
  { value: "", label: "All Sources" },
  { value: "SEARCH_ENGINE", label: "Search Engine" },
  { value: "BUSINESS_DIRECTORY", label: "Directory" },
  { value: "MANUAL", label: "Manual" },
];

const SOURCE_BADGE_STYLES: Record<DiscoverySourceType, string> = {
  SEARCH_ENGINE: "bg-sky-950/60 text-sky-300 border-sky-700/60",
  BUSINESS_DIRECTORY: "bg-violet-950/60 text-violet-300 border-violet-700/60",
  MANUAL: "bg-zinc-800 text-zinc-300 border-zinc-700",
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

function getScoreBadgeClasses(score: number | null): string {
  if (score === null) {
    return "bg-zinc-900 text-zinc-400 border-zinc-700";
  }
  if (score >= 85) {
    return "bg-emerald-950/60 text-emerald-300 border-emerald-700/60";
  }
  if (score >= 50) {
    return "bg-amber-950/60 text-amber-300 border-amber-700/60";
  }
  return "bg-red-950/60 text-red-300 border-red-700/60";
}

export function LeadsView() {
  const searchParams = useSearchParams();
  const initialCampaignId = searchParams.get("campaignId") ?? "";

  const [campaigns, setCampaigns] = useState<DiscoveryCampaign[]>([]);
  const [listings, setListings] = useState<DiscoveredListing[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);

  const [campaignId, setCampaignId] = useState<string>(initialCampaignId);
  const [sourceType, setSourceType] = useState<"" | DiscoverySourceType>("");
  const [shortlistedOnly, setShortlistedOnly] = useState<boolean>(false);
  const [searchInput, setSearchInput] = useState<string>("");
  const [appliedSearch, setAppliedSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const limit = 20;

  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [activeAction, setActiveAction] = useState<ActiveListingAction | null>(
    null,
  );
  const [feedbackById, setFeedbackById] = useState<
    Record<string, ListingFeedback>
  >({});

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<EditDraft>({
    businessName: "",
    websiteUrl: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    const paramCampaignId = searchParams.get("campaignId") ?? "";
    setCampaignId(paramCampaignId);
    setPage(1);
  }, [searchParams]);

  useEffect(() => {
    let mounted = true;
    void (async () => {
      try {
        const { data } = await campaignService.findAll({ page: 1, limit: 100 });
        if (!mounted) return;
        if (Array.isArray(data)) {
          setCampaigns(data);
        } else if (data && Array.isArray(data.items)) {
          setCampaigns(data.items);
        }
      } catch {}
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const fetchListings = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const { data } = await listingService.findAll({
        page,
        limit,
        ...(campaignId ? { campaignId } : {}),
        ...(sourceType ? { sourceType } : {}),
        ...(shortlistedOnly ? { shortlistedOnly: true } : {}),
        ...(appliedSearch ? { search: appliedSearch } : {}),
      });

      const rawData = data as unknown as {
        items?: DiscoveredListing[];
        meta?: PaginationMeta;
        pagination?: PaginationMeta;
      };

      setListings(Array.isArray(rawData.items) ? rawData.items : []);
      setPagination(rawData.meta ?? rawData.pagination ?? null);
    } catch (error) {
      setLoadError(getErrorMessage(error, "Failed to load discovered leads."));
    } finally {
      setLoading(false);
    }
  }, [page, limit, campaignId, sourceType, shortlistedOnly, appliedSearch]);

  useEffect(() => {
    void fetchListings();
  }, [fetchListings]);

  const setListingFeedback = (listingId: string, feedback: ListingFeedback) => {
    setFeedbackById((prev) => ({
      ...prev,
      [listingId]: feedback,
    }));
  };

  const replaceListingInState = (updated: DiscoveredListing) => {
    setListings((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item)),
    );
  };

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPage(1);
    setAppliedSearch(searchInput.trim());
  };

  const handleClearFilters = () => {
    setCampaignId("");
    setSourceType("");
    setShortlistedOnly(false);
    setSearchInput("");
    setAppliedSearch("");
    setPage(1);
  };

  const handleSingleEnrich = async (listing: DiscoveredListing) => {
    setActiveAction({ listingId: listing.id, type: "enrich" });
    try {
      const { data } = await listingService.enrich(listing.id);
      replaceListingInState(data.listing);

      const foundItems: string[] = [];
      if (data.enrichment.email) foundItems.push(data.enrichment.email);
      if (data.enrichment.phone) foundItems.push(data.enrichment.phone);

      setListingFeedback(listing.id, {
        type: "success",
        message:
          foundItems.length > 0
            ? `Enrichment complete (${foundItems.join(" · ")}). Run Lighthouse audit to evaluate shortlisting.`
            : "Enrichment complete (no new contacts found). Run Lighthouse audit to evaluate shortlisting.",
      });
    } catch (error) {
      setListingFeedback(listing.id, {
        type: "error",
        message: getErrorMessage(error, "Listing enrichment failed."),
      });
    } finally {
      setActiveAction(null);
    }
  };

  const handleSingleAudit = async (listing: DiscoveredListing) => {
    setActiveAction({ listingId: listing.id, type: "audit" });
    try {
      const { data } = await listingService.audit(listing.id);
      replaceListingInState(data.listing);

      if (data.lighthouse.error) {
        setListingFeedback(listing.id, {
          type: "error",
          message: `Audit recorded with error: ${data.lighthouse.error}`,
        });
      } else {
        const fmt = (score: number | null) =>
          score !== null ? `${Math.round(score)}/100` : "—";
        const shortlistMeta = getListingShortlist(data.listing);
        const shortlistLabel = shortlistMeta?.isShortlisted
          ? ` · Shortlisted (${shortlistMeta.categories.join(", ")})`
          : "";

        setListingFeedback(listing.id, {
          type: "success",
          message: `Lighthouse audit complete · Perf ${fmt(
            data.lighthouse.performanceScore,
          )} · SEO ${fmt(data.lighthouse.seoScore)} · A11y ${fmt(
            data.lighthouse.accessibilityScore,
          )} · Best Practices ${fmt(data.lighthouse.bestPracticesScore)}${shortlistLabel}.`,
        });
      }
    } catch (error) {
      setListingFeedback(listing.id, {
        type: "error",
        message: getErrorMessage(error, "Lighthouse audit failed."),
      });
    } finally {
      setActiveAction(null);
    }
  };

  const startEditing = (listing: DiscoveredListing) => {
    setEditingId(listing.id);
    setEditDraft({
      businessName: listing.businessName,
      websiteUrl: listing.websiteUrl ?? "",
      email: listing.email ?? "",
      phone: listing.phone ?? "",
      address: listing.address ?? "",
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
  };

  const handleSaveEdit = async (listing: DiscoveredListing) => {
    const trimmedName = editDraft.businessName.trim();
    if (!trimmedName) {
      setListingFeedback(listing.id, {
        type: "error",
        message: "Business name cannot be empty.",
      });
      return;
    }

    const payload: UpdateListingPayload = {
      businessName: trimmedName,
      websiteUrl: editDraft.websiteUrl.trim() || null,
      email: editDraft.email.trim() || null,
      phone: editDraft.phone.trim() || null,
      address: editDraft.address.trim() || null,
    };

    setActiveAction({ listingId: listing.id, type: "save" });
    try {
      const { data } = await listingService.update(listing.id, payload);
      replaceListingInState(data);
      setEditingId(null);
      setListingFeedback(listing.id, {
        type: "success",
        message: "Lead contact details updated.",
      });
    } catch (error) {
      setListingFeedback(listing.id, {
        type: "error",
        message: getErrorMessage(error, "Failed to update listing."),
      });
    } finally {
      setActiveAction(null);
    }
  };

  const hasActiveFilters =
    Boolean(campaignId) ||
    Boolean(sourceType) ||
    shortlistedOnly ||
    Boolean(appliedSearch);

  const totalCount = pagination?.total ?? listings.length;
  const totalPages = Math.max(1, pagination?.totalPages ?? 1);
  const currentPage = pagination?.page ?? page;

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-zinc-300" />
            <h1 className="text-xl font-semibold text-white">Leads Pipeline</h1>
          </div>
          <p className="text-sm text-zinc-400 mt-1">
            Filter discovered businesses, enrich missing contact metadata, edit
            lead records, and trigger targeted Lighthouse scans.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            variant="secondary"
            onClick={() => void fetchListings()}
            disabled={loading || activeAction !== null}
          >
            <RefreshCw
              className={`w-4 h-4 mr-1.5 ${loading ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
          <Link href="/dashboard/campaigns">
            <Button type="button" variant="primary">
              Campaigns
            </Button>
          </Link>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-medium text-zinc-300 uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5 text-zinc-400" />
            <span>Filter & Search ({totalCount} total)</span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="text-xs text-zinc-400 hover:text-white underline underline-offset-4"
            >
              Reset all filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <form
            onSubmit={handleSearchSubmit}
            className="md:col-span-5 flex items-center gap-2 min-w-0"
          >
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search business, domain, or email..."
                className="w-full h-9.5 bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg pl-9 pr-8 text-sm text-white placeholder:text-zinc-500"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    if (appliedSearch) {
                      setAppliedSearch("");
                      setPage(1);
                    }
                  }}
                  aria-label="Clear search"
                  className="text-zinc-500 hover:text-zinc-300 absolute right-2.5 top-1/2 -translate-y-1/2"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <Button
              type="submit"
              variant="secondary"
              className="w-auto! shrink-0 h-9.5 px-3.5 whitespace-nowrap"
            >
              Search
            </Button>
          </form>

          {/* Campaign Select */}
          <div className="md:col-span-3">
            <select
              value={campaignId}
              onChange={(e) => {
                setCampaignId(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by campaign"
              className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
            >
              <option value="">All Campaigns</option>
              {campaigns.map((camp) => (
                <option key={camp.id} value={camp.id}>
                  {camp.name}
                </option>
              ))}
            </select>
          </div>

          {/* Source Select */}
          <div className="md:col-span-2">
            <select
              value={sourceType}
              onChange={(e) => {
                setSourceType(e.target.value as "" | DiscoverySourceType);
                setPage(1);
              }}
              aria-label="Filter by source type"
              className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
            >
              {SOURCE_OPTIONS.map((opt) => (
                <option key={opt.label} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Shortlist Toggle */}
          <div className="md:col-span-2">
            <button
              type="button"
              onClick={() => {
                setShortlistedOnly((prev) => !prev);
                setPage(1);
              }}
              className={`w-full h-full min-h-9.5 rounded-lg border px-3 py-2 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
                shortlistedOnly
                  ? "bg-amber-950/60 border-amber-600 text-amber-200"
                  : "bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-zinc-500"
              }`}
            >
              <Star
                className={`w-3.5 h-3.5 ${
                  shortlistedOnly ? "fill-amber-400 text-amber-400" : ""
                }`}
              />
              <span>Shortlisted Only</span>
            </button>
          </div>
        </div>
      </section>

      {/* Error State */}
      {loadError && (
        <div className="bg-red-950/50 border border-red-800 text-red-300 text-sm rounded-xl p-4 flex items-center justify-between gap-4">
          <span>{loadError}</span>
          <Button
            type="button"
            variant="secondary"
            onClick={() => void fetchListings()}
          >
            Retry
          </Button>
        </div>
      )}

      {/* Listings Feed */}
      {loading ? (
        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-10 flex items-center justify-center text-zinc-400 text-sm gap-2">
          <Loader2 className="w-4 h-4 animate-spin" />
          Loading leads...
        </div>
      ) : listings.length === 0 ? (
        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-medium text-white">
            No matching leads found
          </p>
          <p className="text-sm text-zinc-400 max-w-md mx-auto">
            {hasActiveFilters
              ? "Try clearing active filters or switching off the shortlist filter."
              : "Run a discovery campaign first to populate prospect websites here."}
          </p>
          <div className="pt-1 flex items-center justify-center gap-2.5">
            {hasActiveFilters && (
              <Button
                type="button"
                variant="secondary"
                onClick={handleClearFilters}
              >
                Clear Filters
              </Button>
            )}
            <Link href="/dashboard/campaigns">
              <Button type="button" variant="primary" className="w-auto">
                Go to Campaigns
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {listings.map((listing) => {
            const enrichment = listing.rawPayload?.enrichment;
            const lighthouse = listing.rawPayload?.lighthouse;
            const shortlistMeta = getListingShortlist(listing);
            const isShortlisted = isListingShortlisted(listing);
            const isEditing = editingId === listing.id;
            const isBusy = activeAction?.listingId === listing.id;
            const enrichingThis = isBusy && activeAction?.type === "enrich";
            const auditingThis = isBusy && activeAction?.type === "audit";
            const savingThis = isBusy && activeAction?.type === "save";
            const feedback = feedbackById[listing.id];

            const effectiveEmail = listing.email || enrichment?.email || null;
            const effectivePhone = listing.phone || enrichment?.phone || null;

            return (
              <div
                key={listing.id}
                className="bg-[#0d0d0d] border border-zinc-700 hover:border-zinc-600 transition-colors rounded-xl p-5 space-y-4"
              >
                {isEditing ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-white">
                        Edit Lead Record
                      </h3>
                      <button
                        type="button"
                        onClick={cancelEditing}
                        className="text-zinc-400 hover:text-white"
                        aria-label="Cancel editing"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">
                          Business Name *
                        </label>
                        <input
                          type="text"
                          value={editDraft.businessName}
                          onChange={(e) =>
                            setEditDraft((prev) => ({
                              ...prev,
                              businessName: e.target.value,
                            }))
                          }
                          className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">
                          Website URL
                        </label>
                        <input
                          type="text"
                          value={editDraft.websiteUrl}
                          onChange={(e) =>
                            setEditDraft((prev) => ({
                              ...prev,
                              websiteUrl: e.target.value,
                            }))
                          }
                          placeholder="https://example.com"
                          className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">
                          Email
                        </label>
                        <input
                          type="email"
                          value={editDraft.email}
                          onChange={(e) =>
                            setEditDraft((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                          placeholder="contact@example.com"
                          className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">
                          Phone
                        </label>
                        <input
                          type="text"
                          value={editDraft.phone}
                          onChange={(e) =>
                            setEditDraft((prev) => ({
                              ...prev,
                              phone: e.target.value,
                            }))
                          }
                          placeholder="+61 ..."
                          className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-xs text-zinc-400 mb-1">
                          Address
                        </label>
                        <input
                          type="text"
                          value={editDraft.address}
                          onChange={(e) =>
                            setEditDraft((prev) => ({
                              ...prev,
                              address: e.target.value,
                            }))
                          }
                          className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2">
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={cancelEditing}
                        disabled={savingThis}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="button"
                        variant="primary"
                        disabled={savingThis}
                        onClick={() => void handleSaveEdit(listing)}
                      >
                        {savingThis ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="w-4 h-4 mr-1.5" />
                            Save Changes
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-4">
                    {/* Left Column: Core Business Info & Signals */}
                    <div className="space-y-2.5 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold text-white">
                          <Link
                            href={`/dashboard/leads/${listing.id}`}
                            className="hover:text-sky-400 hover:underline underline-offset-4 transition-colors"
                          >
                            {listing.businessName}
                          </Link>
                        </h3>

                        <span
                          className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                            SOURCE_BADGE_STYLES[listing.sourceType] ??
                            "bg-zinc-800 text-zinc-300 border-zinc-700"
                          }`}
                        >
                          {listing.sourceName || listing.sourceType}
                        </span>

                        {isShortlisted && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full border bg-amber-950/60 text-amber-300 border-amber-700/60">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            Shortlisted
                            {shortlistMeta?.categories?.length
                              ? ` (${shortlistMeta.categories.join(", ")})`
                              : ""}
                          </span>
                        )}

                        {listing.campaign?.name && (
                          <span className="text-[11px] text-zinc-400 bg-zinc-900 border border-zinc-800 px-2.5 py-0.5 rounded-full">
                            {listing.campaign.name}
                          </span>
                        )}
                      </div>

                      {/* Website, Email, Phone, Address */}
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-zinc-300">
                        {listing.websiteUrl ? (
                          <a
                            href={listing.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 underline underline-offset-2"
                          >
                            <Globe className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate max-w-65">
                              {listing.normalizedDomain || listing.websiteUrl}
                            </span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-zinc-500">
                            <Globe className="w-3.5 h-3.5" />
                            No website URL
                          </span>
                        )}

                        <span className="inline-flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-zinc-500" />
                          {effectiveEmail ? (
                            <a
                              href={`mailto:${effectiveEmail}`}
                              className="hover:text-white"
                            >
                              {effectiveEmail}
                            </a>
                          ) : (
                            <span className="text-zinc-500">No email</span>
                          )}
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-zinc-500" />
                          {effectivePhone ? (
                            <span>{effectivePhone}</span>
                          ) : (
                            <span className="text-zinc-500">No phone</span>
                          )}
                        </span>

                        {listing.address && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                            <span>{listing.address}</span>
                          </span>
                        )}
                      </div>

                      {/* Enrichment & Lighthouse Signal Pills */}
                      {(enrichment || lighthouse) && (
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          {enrichment && (
                            <>
                              <span
                                className={`inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded border ${
                                  enrichment.hasHttps
                                    ? "bg-emerald-950/40 text-emerald-300 border-emerald-800/60"
                                    : "bg-red-950/40 text-red-300 border-red-800/60"
                                }`}
                              >
                                {enrichment.hasHttps ? (
                                  <CheckCircle2 className="w-3 h-3" />
                                ) : (
                                  <ShieldAlert className="w-3 h-3" />
                                )}
                                {enrichment.hasHttps ? "HTTPS" : "No HTTPS"}
                              </span>

                              <span
                                className={`text-[11px] px-2 py-0.5 rounded border ${
                                  enrichment.hasViewport
                                    ? "bg-zinc-900 text-zinc-300 border-zinc-700"
                                    : "bg-amber-950/40 text-amber-300 border-amber-800/60"
                                }`}
                              >
                                {enrichment.hasViewport
                                  ? "Mobile Viewport"
                                  : "Missing Viewport"}
                              </span>

                              <span
                                className={`text-[11px] px-2 py-0.5 rounded border ${
                                  enrichment.hasMetaDescription
                                    ? "bg-zinc-900 text-zinc-300 border-zinc-700"
                                    : "bg-amber-950/40 text-amber-300 border-amber-800/60"
                                }`}
                              >
                                {enrichment.hasMetaDescription
                                  ? "Meta Description"
                                  : "Missing Meta"}
                              </span>

                              <span
                                className={`text-[11px] px-2 py-0.5 rounded border ${
                                  enrichment.hasForm
                                    ? "bg-zinc-900 text-zinc-300 border-zinc-700"
                                    : "bg-amber-950/40 text-amber-300 border-amber-800/60"
                                }`}
                              >
                                {enrichment.hasForm
                                  ? "Lead Form Found"
                                  : "No Lead Form"}
                              </span>
                            </>
                          )}

                          {lighthouse && !lighthouse.error && (
                            <>
                              <span
                                className={`text-[11px] font-medium px-2 py-0.5 rounded border ${getScoreBadgeClasses(
                                  lighthouse.performanceScore,
                                )}`}
                              >
                                Perf:{" "}
                                {lighthouse.performanceScore !== null
                                  ? Math.round(lighthouse.performanceScore)
                                  : "—"}
                              </span>
                              <span
                                className={`text-[11px] font-medium px-2 py-0.5 rounded border ${getScoreBadgeClasses(
                                  lighthouse.seoScore,
                                )}`}
                              >
                                SEO:{" "}
                                {lighthouse.seoScore !== null
                                  ? Math.round(lighthouse.seoScore)
                                  : "—"}
                              </span>
                              <span
                                className={`text-[11px] font-medium px-2 py-0.5 rounded border ${getScoreBadgeClasses(
                                  lighthouse.accessibilityScore,
                                )}`}
                              >
                                A11y:{" "}
                                {lighthouse.accessibilityScore !== null
                                  ? Math.round(lighthouse.accessibilityScore)
                                  : "—"}
                              </span>
                            </>
                          )}

                          {lighthouse?.error && (
                            <span className="text-[11px] px-2 py-0.5 rounded border bg-red-950/40 text-red-300 border-red-800/60">
                              Audit error: {lighthouse.error}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Right Column: Actions */}
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <Button
                        type="button"
                        variant="secondary"
                        disabled={activeAction !== null || !listing.websiteUrl}
                        onClick={() => void handleSingleEnrich(listing)}
                      >
                        {enrichingThis ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                            Enriching...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 mr-1.5" />
                            Enrich
                          </>
                        )}
                      </Button>

                      <Button
                        type="button"
                        variant="secondary"
                        disabled={activeAction !== null || !listing.websiteUrl}
                        onClick={() => void handleSingleAudit(listing)}
                      >
                        {auditingThis ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                            Auditing...
                          </>
                        ) : (
                          <>
                            <Gauge className="w-4 h-4 mr-1.5" />
                            Audit
                          </>
                        )}
                      </Button>

                      <Button
                        type="button"
                        variant="secondary"
                        disabled={activeAction !== null}
                        onClick={() => startEditing(listing)}
                      >
                        <Edit3 className="w-4 h-4 mr-1.5" />
                        Edit
                      </Button>
                    </div>
                  </div>
                )}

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
          {totalCount > 0 && (
            <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl px-5 py-3.5 flex items-center justify-between gap-4">
              <p className="text-xs text-zinc-400">
                Page{" "}
                <span className="text-white font-medium">{currentPage}</span> of{" "}
                <span className="text-white font-medium">{totalPages}</span> (
                {totalCount} {totalCount === 1 ? "lead" : "leads"})
              </p>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  disabled={
                    currentPage <= 1 || loading || activeAction !== null
                  }
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  disabled={
                    currentPage >= totalPages ||
                    loading ||
                    activeAction !== null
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
