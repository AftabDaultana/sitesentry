"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  Camera,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  Gauge,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  RotateCcw,
  Save,
  Sparkles,
} from "lucide-react";
import { listingService } from "@/services/listing.service";
import { Button } from "@/components/ui/Button";
import {
  canRunPlaywrightSnapshot,
  getListingShortlist,
  isListingShortlisted,
  type DiscoveredListing,
  type UpdateListingPayload,
} from "@/types/campaign-listing";

interface ListingDetailViewProps {
  listingId: string;
}

interface ActionFeedback {
  type: "success" | "error";
  message: string;
}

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

function formatScore(score: number | null | undefined): string {
  if (score === null || score === undefined || Number.isNaN(score)) {
    return "—";
  }
  return `${Math.round(score)}/100`;
}

export function LeadDetailView({ listingId }: ListingDetailViewProps) {
  const [listing, setListing] = useState<DiscoveredListing | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [formState, setFormState] = useState<UpdateListingPayload>({
    businessName: "",
    websiteUrl: "",
    email: "",
    phone: "",
    address: "",
  });
  const [saving, setSaving] = useState<boolean>(false);
  const [enriching, setEnriching] = useState<boolean>(false);
  const [auditing, setAuditing] = useState<boolean>(false);
  const [snapshotting, setSnapshotting] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<ActionFeedback | null>(null);

  const isBusy = saving || enriching || auditing || snapshotting;

  const hydrateForm = useCallback((item: DiscoveredListing) => {
    setFormState({
      businessName: item.businessName ?? "",
      websiteUrl: item.websiteUrl ?? "",
      email: item.email ?? "",
      phone: item.phone ?? "",
      address: item.address ?? "",
    });
  }, []);

  const fetchListing = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const { data } = await listingService.findOne(listingId);
      setListing(data);
      hydrateForm(data);
    } catch (error) {
      setLoadError(getErrorMessage(error, "Failed to load listing details."));
    } finally {
      setLoading(false);
    }
  }, [listingId, hydrateForm]);

  useEffect(() => {
    void fetchListing();
  }, [fetchListing]);

  const handleSaveDetails = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!listing) return;

    setSaving(true);
    setFeedback(null);
    try {
      const { data } = await listingService.update(listing.id, {
        businessName: formState.businessName?.trim() || undefined,
        websiteUrl: formState.websiteUrl?.trim() || null,
        email: formState.email?.trim() || null,
        phone: formState.phone?.trim() || null,
        address: formState.address?.trim() || null,
      });
      setListing(data);
      hydrateForm(data);
      setFeedback({
        type: "success",
        message: "Listing details updated.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: getErrorMessage(error, "Failed to update listing."),
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEnrich = async () => {
    if (!listing) return;
    setEnriching(true);
    setFeedback(null);
    try {
      const { data } = await listingService.enrich(listing.id);
      if (data.listing) {
        setListing(data.listing);
        hydrateForm(data.listing);
      } else {
        await fetchListing();
      }
      setFeedback({
        type: "success",
        message: "Listing enrichment completed.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: getErrorMessage(error, "Enrichment failed."),
      });
    } finally {
      setEnriching(false);
    }
  };

  const handleRunLighthouse = async () => {
    if (!listing) return;
    setAuditing(true);
    setFeedback(null);
    try {
      const { data } = await listingService.audit(listing.id);
      if (data.listing) {
        setListing(data.listing);
        hydrateForm(data.listing);
      } else {
        await fetchListing();
      }
      const lh = data.lighthouse ?? data.listing?.rawPayload?.lighthouse;
      setFeedback({
        type: lh?.error ? "error" : "success",
        message: lh?.error
          ? `Lighthouse audit error: ${lh.error}`
          : `Lighthouse audit completed · Perf ${formatScore(lh?.performanceScore)} · SEO ${formatScore(lh?.seoScore)} · A11y ${formatScore(lh?.accessibilityScore)} · Best Practices ${formatScore(lh?.bestPracticesScore)}.`,
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: getErrorMessage(error, "Lighthouse audit failed."),
      });
    } finally {
      setAuditing(false);
    }
  };

  const handleRunSnapshot = async () => {
    if (!listing) return;
    setSnapshotting(true);
    setFeedback(null);
    try {
      const { data: updated } = await listingService.auditPlaywright(
        listing.id,
      );
      setListing(updated);
      hydrateForm(updated);
      const snap = updated.rawPayload?.playwrightSnapshot;
      setFeedback({
        type: snap?.error ? "error" : "success",
        message: snap?.error
          ? `Snapshot error: ${snap.error}`
          : `Playwright snapshot captured in ${snap?.durationMs ?? 0}ms · Overflow D:${snap?.mediaAndLayout?.desktopHorizontalOverflowPx ?? 0}px / M:${snap?.mediaAndLayout?.mobileHorizontalOverflowPx ?? 0}px · Broken imgs: ${snap?.mediaAndLayout?.brokenImageCount ?? 0}.`,
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: getErrorMessage(error, "Playwright snapshot failed."),
      });
    } finally {
      setSnapshotting(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-10 flex items-center justify-center text-zinc-400 text-sm gap-2">
        <Loader2 className="w-4 h-4 animate-spin" />
        Loading listing details...
      </div>
    );
  }

  if (loadError || !listing) {
    return (
      <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-8 space-y-4">
        <div className="flex items-center gap-2 text-red-300 text-sm">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{loadError || "Listing not found."}</span>
        </div>
        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            variant="secondary"
            onClick={() => void fetchListing()}
          >
            Retry
          </Button>
          <Link href="/dashboard/leads">
            <Button type="button" variant="secondary">
              Back to Leads
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const lh = listing.rawPayload?.lighthouse;
  const enrichment = listing.rawPayload?.enrichment;
  const snapshot = listing.rawPayload?.playwrightSnapshot;
  const shortlistMeta = getListingShortlist(listing);
  const shortlisted = isListingShortlisted(listing);
  const canSnapshot = canRunPlaywrightSnapshot(listing);

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <section className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <Link
                href="/dashboard/leads"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Leads
              </Link>
              <span>·</span>
              <span>Listing ID: {listing.id}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl font-semibold text-white">
                {listing.businessName}
              </h1>

              {shortlisted && (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full border bg-amber-950/60 text-amber-300 border-amber-700/60">
                  <Sparkles className="w-3 h-3" />
                  Shortlisted
                  {shortlistMeta?.categories?.length
                    ? ` (${shortlistMeta.categories.join(", ")})`
                    : ""}
                </span>
              )}

              {lh && !lh.error && (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full border bg-emerald-950/60 text-emerald-300 border-emerald-700/60">
                  <CheckCircle2 className="w-3 h-3" />
                  Lighthouse Audited
                </span>
              )}

              {snapshot && !snapshot.error && (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full border bg-sky-950/60 text-sky-300 border-sky-700/60">
                  <Camera className="w-3 h-3" />
                  Snapshot Ready
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-zinc-300 pt-0.5">
              {listing.websiteUrl ? (
                <a
                  href={listing.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 underline underline-offset-2"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{listing.normalizedDomain || listing.websiteUrl}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-zinc-500">
                  <Globe className="w-3.5 h-3.5" />
                  No website URL
                </span>
              )}

              {listing.campaign?.name && (
                <span className="inline-flex items-center gap-1.5 text-zinc-400">
                  <Building2 className="w-3.5 h-3.5 text-zinc-500" />
                  Campaign: {listing.campaign.name}
                </span>
              )}

              {(listing.email || enrichment?.email) && (
                <span className="inline-flex items-center gap-1.5 text-zinc-400">
                  <Mail className="w-3.5 h-3.5 text-zinc-500" />
                  {listing.email || enrichment?.email}
                </span>
              )}

              {(listing.phone || enrichment?.phone) && (
                <span className="inline-flex items-center gap-1.5 text-zinc-400">
                  <Phone className="w-3.5 h-3.5 text-zinc-500" />
                  {listing.phone || enrichment?.phone}
                </span>
              )}

              {listing.address && (
                <span className="inline-flex items-center gap-1.5 text-zinc-400">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                  {listing.address}
                </span>
              )}
            </div>
          </div>

          {/* Pipeline & Report Actions */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="secondary"
              disabled={isBusy || loading}
              onClick={() => void fetchListing()}
            >
              <RefreshCw
                className={`w-4 h-4 mr-1.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </Button>

            <Button
              type="button"
              variant="secondary"
              disabled={isBusy || !listing.websiteUrl}
              onClick={() => void handleEnrich()}
            >
              {enriching ? (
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
              variant="primary"
              disabled={isBusy || !listing.websiteUrl}
              onClick={() => void handleRunLighthouse()}
            >
              {auditing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                  Auditing...
                </>
              ) : (
                <>
                  {lh ? (
                    <RotateCcw className="w-4 h-4 mr-1.5" />
                  ) : (
                    <Gauge className="w-4 h-4 mr-1.5" />
                  )}
                  {lh ? "Re-Audit" : "Run Audit"}
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="secondary"
              disabled={isBusy || !canSnapshot}
              title={
                !listing.websiteUrl
                  ? "No website URL available"
                  : !shortlisted
                    ? "Listing must be shortlisted by Lighthouse first"
                    : "Capture Playwright snapshot"
              }
              onClick={() => void handleRunSnapshot()}
            >
              {snapshotting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                  Snapshotting...
                </>
              ) : (
                <>
                  <Camera className="w-4 h-4 mr-1.5" />
                  {snapshot ? "Re-Snapshot" : "Snapshot"}
                </>
              )}
            </Button>

            <Link href={`/dashboard/audits/${listing.id}`}>
              <Button type="button" variant="secondary">
                <FileSpreadsheet className="w-4 h-4 mr-1.5" />
                Audit Report
              </Button>
            </Link>
          </div>
        </div>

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
      </section>

      {/* Audit & Snapshot Summary Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Lighthouse Summary
            </h2>
            <Gauge className="w-4 h-4 text-zinc-400" />
          </div>
          {lh && !lh.error ? (
            <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                <span className="text-zinc-400 block">Performance</span>
                <span className="text-white font-semibold text-sm">
                  {formatScore(lh.performanceScore)}
                </span>
              </div>
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                <span className="text-zinc-400 block">SEO</span>
                <span className="text-white font-semibold text-sm">
                  {formatScore(lh.seoScore)}
                </span>
              </div>
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                <span className="text-zinc-400 block">Accessibility</span>
                <span className="text-white font-semibold text-sm">
                  {formatScore(lh.accessibilityScore)}
                </span>
              </div>
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
                <span className="text-zinc-400 block">Best Practices</span>
                <span className="text-white font-semibold text-sm">
                  {formatScore(lh.bestPracticesScore)}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-xs text-zinc-400 pt-1">
              {lh?.error
                ? `Last audit error: ${lh.error}`
                : "No Lighthouse audit recorded yet."}
            </p>
          )}
        </div>

        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Playwright Snapshot
            </h2>
            <Camera className="w-4 h-4 text-zinc-400" />
          </div>
          {snapshot && !snapshot.error ? (
            <div className="space-y-1.5 text-xs text-zinc-300 pt-1">
              <p>
                Status:{" "}
                <span className="text-white font-medium">
                  HTTP {snapshot.statusCode ?? "—"}
                </span>{" "}
                · Duration:{" "}
                <span className="text-white font-medium">
                  {snapshot.durationMs}ms
                </span>
              </p>
              <p>
                Overflow:{" "}
                <span className="text-white font-medium">
                  D:{snapshot.mediaAndLayout?.desktopHorizontalOverflowPx ?? 0}
                  px / M:
                  {snapshot.mediaAndLayout?.mobileHorizontalOverflowPx ?? 0}px
                </span>{" "}
                · Broken imgs:{" "}
                <span className="text-white font-medium">
                  {snapshot.mediaAndLayout?.brokenImageCount ?? 0}
                </span>
              </p>
              <p className="text-[11px] text-zinc-400 truncate">
                Desktop: {snapshot.screenshots?.desktop?.objectKey ?? "none"}
              </p>
              <p className="text-[11px] text-zinc-400 truncate">
                Mobile: {snapshot.screenshots?.mobile?.objectKey ?? "none"}
              </p>
            </div>
          ) : (
            <p className="text-xs text-zinc-400 pt-1">
              {snapshot?.error
                ? `Last snapshot error: ${snapshot.error}`
                : canSnapshot
                  ? "Shortlisted and ready for Playwright snapshot."
                  : "Available after Lighthouse shortlists this listing."}
            </p>
          )}
        </div>

        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Full Report & Signals
            </h2>
            <FileSpreadsheet className="w-4 h-4 text-zinc-400" />
          </div>
          <p className="text-xs text-zinc-400 pt-1">
            Inspect DOM headings, contact/booking signals, console/page errors,
            and stored snapshot artifacts in the dedicated report view.
          </p>
          <div className="pt-2">
            <Link href={`/dashboard/audits/${listing.id}`}>
              <Button type="button" variant="secondary" className="w-full">
                Open Single Audit Report
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Editable Listing Metadata Form */}
      <form
        onSubmit={(e) => void handleSaveDetails(e)}
        className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-white">
              Business & Contact Information
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Update core lead details saved via PATCH /listings/:id.
            </p>
          </div>

          <Button type="submit" variant="primary" disabled={isBusy}>
            {saving ? (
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-zinc-300">
              Business Name
            </label>
            <input
              type="text"
              required
              value={formState.businessName ?? ""}
              onChange={(e) =>
                setFormState((prev) => ({
                  ...prev,
                  businessName: e.target.value,
                }))
              }
              className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-zinc-300">
              Website URL
            </label>
            <input
              type="text"
              value={formState.websiteUrl ?? ""}
              onChange={(e) =>
                setFormState((prev) => ({
                  ...prev,
                  websiteUrl: e.target.value,
                }))
              }
              placeholder="https://example.com"
              className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-zinc-300">
              Email
            </label>
            <input
              type="email"
              value={formState.email ?? ""}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="contact@example.com"
              className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-zinc-300">
              Phone
            </label>
            <input
              type="text"
              value={formState.phone ?? ""}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, phone: e.target.value }))
              }
              placeholder="+61 ..."
              className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
            />
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label className="block text-xs font-medium text-zinc-300">
              Address
            </label>
            <input
              type="text"
              value={formState.address ?? ""}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, address: e.target.value }))
              }
              placeholder="Street, suburb, city"
              className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
            />
          </div>
        </div>
      </form>
    </div>
  );
}
