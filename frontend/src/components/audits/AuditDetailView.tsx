"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  CheckCircle2,
  ExternalLink,
  Gauge,
  Globe,
  Loader2,
  Maximize2,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Terminal,
  X,
  XCircle,
} from "lucide-react";
import { listingService } from "@/services/listing.service";
import { Button } from "@/components/ui/Button";
import {
  canRunPlaywrightSnapshot,
  getListingShortlist,
  isListingShortlisted,
  type DiscoveredListing,
  type LighthouseAuditSummary,
  type ListingPlaywrightSnapshotResponse,
  type PlaywrightSnapshotSummary,
} from "@/types/campaign-listing";

interface AuditDetailViewProps {
  listingId: string;
}

interface ActionFeedback {
  type: "success" | "error";
  message: string;
}

type ViewportKey = "desktop" | "mobile";

interface ScreenshotPreviewState {
  urls: Record<ViewportKey, string | null>;
  loading: boolean;
  error: string | null;
}

const EMPTY_SCREENSHOT_URLS: Record<ViewportKey, string | null> = {
  desktop: null,
  mobile: null,
};

function revokeScreenshotUrls(urls: Record<ViewportKey, string | null>) {
  if (urls.desktop) {
    URL.revokeObjectURL(urls.desktop);
  }
  if (urls.mobile) {
    URL.revokeObjectURL(urls.mobile);
  }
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

function formatMs(ms: number | null | undefined): string {
  if (ms === null || ms === undefined || Number.isNaN(ms)) {
    return "—";
  }
  return `${Math.round(ms)} ms`;
}

function formatBytes(bytes: number | null | undefined): string {
  if (bytes === null || bytes === undefined || Number.isNaN(bytes)) {
    return "—";
  }
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function AuditDetailView({ listingId }: AuditDetailViewProps) {
  const [listing, setListing] = useState<DiscoveredListing | null>(null);
  const [auditPayload, setAuditPayload] = useState<Record<
    string,
    unknown
  > | null>(null);
  const [snapshotResponse, setSnapshotResponse] =
    useState<ListingPlaywrightSnapshotResponse | null>(null);

  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [auditing, setAuditing] = useState<boolean>(false);
  const [snapshotting, setSnapshotting] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<ActionFeedback | null>(null);

  const [screenshotState, setScreenshotState] =
    useState<ScreenshotPreviewState>({
      urls: EMPTY_SCREENSHOT_URLS,
      loading: false,
      error: null,
    });
  const [lightboxViewport, setLightboxViewport] = useState<ViewportKey | null>(
    null,
  );

  const isBusy = auditing || snapshotting;

  const fetchReportData = useCallback(async () => {
    setLoading(true);
    setLoadError(null);

    try {
      const serviceWithOptionalAuditDetails =
        listingService as typeof listingService & {
          getAuditDetails?: (
            id: string,
          ) => Promise<{ data: Record<string, unknown> }>;
        };

      const [listingRes, auditRes, snapshotRes] = await Promise.allSettled([
        listingService.findOne(listingId),
        serviceWithOptionalAuditDetails.getAuditDetails
          ? serviceWithOptionalAuditDetails.getAuditDetails(listingId)
          : Promise.reject(new Error("getAuditDetails not defined")),
        listingService.getPlaywrightSnapshot(listingId),
      ]);

      if (listingRes.status === "fulfilled") {
        setListing(listingRes.value.data);
      } else {
        throw listingRes.reason;
      }

      if (auditRes.status === "fulfilled") {
        setAuditPayload(auditRes.value.data);
      } else {
        setAuditPayload(null);
      }

      if (snapshotRes.status === "fulfilled") {
        setSnapshotResponse(snapshotRes.value.data);
      } else {
        setSnapshotResponse(null);
      }
    } catch (error) {
      setLoadError(getErrorMessage(error, "Failed to load audit report."));
    } finally {
      setLoading(false);
    }
  }, [listingId]);

  useEffect(() => {
    void fetchReportData();
  }, [fetchReportData]);

  const lh: LighthouseAuditSummary | undefined =
    (auditPayload?.lighthouse as LighthouseAuditSummary | undefined) ??
    listing?.rawPayload?.lighthouse;

  const snapshot: PlaywrightSnapshotSummary | undefined =
    snapshotResponse?.playwrightSnapshot ??
    (auditPayload?.playwrightSnapshot as
      | PlaywrightSnapshotSummary
      | undefined) ??
    listing?.rawPayload?.playwrightSnapshot;

  const desktopKey = snapshot?.screenshots?.desktop?.objectKey ?? null;
  const mobileKey = snapshot?.screenshots?.mobile?.objectKey ?? null;
  const snapshotAuditedAt = snapshot?.auditedAt ?? null;

  useEffect(() => {
    let cancelled = false;
    const createdUrls: Record<ViewportKey, string | null> = {
      desktop: null,
      mobile: null,
    };

    if (!listingId || (!desktopKey && !mobileKey)) {
      setScreenshotState((prev) => {
        revokeScreenshotUrls(prev.urls);
        return {
          urls: EMPTY_SCREENSHOT_URLS,
          loading: false,
          error: null,
        };
      });
      return;
    }

    setScreenshotState((prev) => ({
      urls: prev.urls,
      loading: true,
      error: null,
    }));

    const loadBlobs = async () => {
      try {
        const [desktopRes, mobileRes] = await Promise.all([
          desktopKey
            ? listingService.getPlaywrightScreenshotBlob(listingId, "desktop")
            : Promise.resolve(null),
          mobileKey
            ? listingService.getPlaywrightScreenshotBlob(listingId, "mobile")
            : Promise.resolve(null),
        ]);

        if (desktopRes?.data) {
          createdUrls.desktop = URL.createObjectURL(desktopRes.data);
        }
        if (mobileRes?.data) {
          createdUrls.mobile = URL.createObjectURL(mobileRes.data);
        }

        if (cancelled) {
          revokeScreenshotUrls(createdUrls);
          return;
        }

        setScreenshotState((prev) => {
          revokeScreenshotUrls(prev.urls);
          return {
            urls: {
              desktop: createdUrls.desktop,
              mobile: createdUrls.mobile,
            },
            loading: false,
            error: null,
          };
        });
      } catch (error) {
        revokeScreenshotUrls(createdUrls);
        if (cancelled) return;

        setScreenshotState((prev) => {
          revokeScreenshotUrls(prev.urls);
          return {
            urls: EMPTY_SCREENSHOT_URLS,
            loading: false,
            error: getErrorMessage(
              error,
              "Failed to load Playwright screenshot previews.",
            ),
          };
        });
      }
    };

    void loadBlobs();

    return () => {
      cancelled = true;
    };
  }, [listingId, desktopKey, mobileKey, snapshotAuditedAt]);

  useEffect(() => {
    return () => {
      setScreenshotState((prev) => {
        revokeScreenshotUrls(prev.urls);
        return {
          urls: EMPTY_SCREENSHOT_URLS,
          loading: false,
          error: null,
        };
      });
    };
  }, []);

  const handleRunLighthouse = async () => {
    if (!listing) return;
    setAuditing(true);
    setFeedback(null);
    try {
      const { data } = await listingService.audit(listing.id);
      if (data.listing) {
        setListing(data.listing);
      }
      await fetchReportData();
      const lhResult = data.lighthouse ?? data.listing?.rawPayload?.lighthouse;
      setFeedback({
        type: lhResult?.error ? "error" : "success",
        message: lhResult?.error
          ? `Lighthouse audit error: ${lhResult.error}`
          : `Lighthouse audit updated · Perf ${formatScore(lhResult?.performanceScore)} · SEO ${formatScore(lhResult?.seoScore)} · A11y ${formatScore(lhResult?.accessibilityScore)} · Best Practices ${formatScore(lhResult?.bestPracticesScore)}.`,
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
    setLightboxViewport(null);
    try {
      const { data: updated } = await listingService.auditPlaywright(
        listing.id,
      );
      setListing(updated);
      await fetchReportData();
      const snap = updated.rawPayload?.playwrightSnapshot;
      setFeedback({
        type: snap?.error ? "error" : "success",
        message: snap?.error
          ? `Snapshot error: ${snap.error}`
          : `Playwright snapshot captured in ${snap?.durationMs ?? 0}ms.`,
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
        Loading audit report...
      </div>
    );
  }

  if (loadError || !listing) {
    return (
      <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-8 space-y-4">
        <div className="flex items-center gap-2 text-red-300 text-sm">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{loadError || "Audit report not found."}</span>
        </div>
        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            variant="secondary"
            onClick={() => void fetchReportData()}
          >
            Retry
          </Button>
          <Link href="/dashboard/audits">
            <Button type="button" variant="secondary">
              Back to Audits
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const shortlistMeta = getListingShortlist(listing);
  const shortlisted = isListingShortlisted(listing);
  const canSnapshot = canRunPlaywrightSnapshot(listing);

  const consoleErrors = snapshot?.runtimeIssues?.consoleErrors ?? [];
  const pageErrors = snapshot?.runtimeIssues?.pageErrors ?? [];
  const failedRequests = snapshot?.runtimeIssues?.failedRequests ?? [];
  const layout = snapshot?.mediaAndLayout;
  const contactSignals = snapshot?.contactSignals;

  const activeLightboxUrl = lightboxViewport
    ? screenshotState.urls[lightboxViewport]
    : null;

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <section className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <Link
                href={`/dashboard/leads/${listing.id}`}
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Lead Details
              </Link>
              <span>·</span>
              <Link
                href="/dashboard/audits"
                className="hover:text-white transition-colors"
              >
                All Audits
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl font-semibold text-white">
                Audit Report · {listing.businessName}
              </h1>

              {shortlisted ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full border bg-amber-950/60 text-amber-300 border-amber-700/60">
                  <Sparkles className="w-3 h-3" />
                  Shortlisted
                  {shortlistMeta?.categories?.length
                    ? ` (${shortlistMeta.categories.join(", ")})`
                    : ""}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full border bg-zinc-900 text-zinc-400 border-zinc-700">
                  Not Shortlisted
                </span>
              )}
            </div>

            {listing.websiteUrl && (
              <a
                href={listing.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300 underline underline-offset-2"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{listing.normalizedDomain || listing.websiteUrl}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="secondary"
              disabled={isBusy || loading}
              onClick={() => void fetchReportData()}
            >
              <RefreshCw
                className={`w-4 h-4 mr-1.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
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
                  {lh ? "Re-Run Lighthouse" : "Run Lighthouse"}
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="secondary"
              disabled={isBusy || !canSnapshot}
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
                  {snapshot ? "Re-Capture Snapshot" : "Capture Snapshot"}
                </>
              )}
            </Button>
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

      {/* Lighthouse Scores & Core Web Vitals */}
      <section className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-white flex items-center gap-2">
            <Gauge className="w-4 h-4 text-zinc-400" />
            Lighthouse Audit
          </h2>
          {lh?.auditedAt && (
            <span className="text-xs text-zinc-400">
              Audited: {new Date(lh.auditedAt).toLocaleString()}
            </span>
          )}
        </div>

        {lh?.error ? (
          <div className="text-xs text-red-300 bg-red-950/40 border border-red-800/70 rounded-lg p-3">
            {lh.error}
          </div>
        ) : lh ? (
          <div className="space-y-3">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: "Performance", value: lh.performanceScore },
                { label: "SEO", value: lh.seoScore },
                { label: "Accessibility", value: lh.accessibilityScore },
                { label: "Best Practices", value: lh.bestPracticesScore },
              ].map((metric) => (
                <div
                  key={metric.label}
                  className="bg-zinc-950 border border-zinc-800 rounded-lg p-4"
                >
                  <p className="text-xs text-zinc-400">{metric.label}</p>
                  <p className="text-xl font-semibold text-white mt-1">
                    {formatScore(metric.value)}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3">
                <span className="text-zinc-400 block">
                  First Contentful Paint
                </span>
                <span className="text-white font-medium mt-0.5 block">
                  {formatMs(lh.firstContentfulPaintMs)}
                </span>
              </div>
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3">
                <span className="text-zinc-400 block">
                  Largest Contentful Paint
                </span>
                <span className="text-white font-medium mt-0.5 block">
                  {formatMs(lh.largestContentfulPaintMs)}
                </span>
              </div>
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3">
                <span className="text-zinc-400 block">Total Blocking Time</span>
                <span className="text-white font-medium mt-0.5 block">
                  {formatMs(lh.totalBlockingTimeMs)}
                </span>
              </div>
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3">
                <span className="text-zinc-400 block">
                  Cumulative Layout Shift
                </span>
                <span className="text-white font-medium mt-0.5 block">
                  {lh.cumulativeLayoutShift !== null &&
                  lh.cumulativeLayoutShift !== undefined
                    ? lh.cumulativeLayoutShift.toFixed(3)
                    : "—"}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-xs text-zinc-400">
            No Lighthouse results available for this listing yet.
          </p>
        )}
      </section>

      {/* Playwright Snapshot: DOM, Layout & Contact Signals */}
      <section className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-white flex items-center gap-2">
            <Camera className="w-4 h-4 text-zinc-400" />
            Playwright Snapshot & Inspection
          </h2>
          {snapshot && (
            <span className="text-xs text-zinc-400">
              HTTP {snapshot.statusCode ?? "—"} · {snapshot.durationMs}ms
              {snapshot.finalUrl ? ` · ${snapshot.finalUrl}` : ""}
            </span>
          )}
        </div>

        {snapshot?.error ? (
          <div className="text-xs text-red-300 bg-red-950/40 border border-red-800/70 rounded-lg p-3">
            {snapshot.error}
          </div>
        ) : !snapshot ? (
          <p className="text-xs text-zinc-400">
            No Playwright snapshot captured yet.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
              {/* DOM & SEO */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 space-y-2">
                <h3 className="font-semibold text-zinc-200 uppercase tracking-wider text-[11px]">
                  DOM & Metadata
                </h3>
                <p className="text-zinc-300">
                  <span className="text-zinc-500">Title:</span>{" "}
                  {snapshot.title || "—"}
                </p>
                <p className="text-zinc-300">
                  <span className="text-zinc-500">Meta Description:</span>{" "}
                  {snapshot.metaDescription || "Missing"}
                </p>
                <p className="text-zinc-300">
                  <span className="text-zinc-500">H1 Count:</span>{" "}
                  {snapshot.h1?.length ?? 0}
                  {snapshot.h1?.[0] ? ` (${snapshot.h1[0]})` : ""}
                </p>
                <p className="text-zinc-300">
                  <span className="text-zinc-500">CTA Links:</span>{" "}
                  {snapshot.ctaLinks?.length ?? 0}
                </p>
              </div>

              {/* Layout & Media */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 space-y-2">
                <h3 className="font-semibold text-zinc-200 uppercase tracking-wider text-[11px]">
                  Layout & Media
                </h3>
                <p className="text-zinc-300">
                  <span className="text-zinc-500">Desktop Overflow:</span>{" "}
                  {layout?.desktopHorizontalOverflowPx ?? 0}px
                </p>
                <p className="text-zinc-300">
                  <span className="text-zinc-500">Mobile Overflow:</span>{" "}
                  {layout?.mobileHorizontalOverflowPx ?? 0}px
                </p>
                <p className="text-zinc-300">
                  <span className="text-zinc-500">Images:</span>{" "}
                  {layout?.totalImages ?? 0} total ·{" "}
                  <span className="text-white font-medium">
                    {layout?.brokenImageCount ?? 0} broken
                  </span>
                </p>
              </div>

              {/* Contact & Conversion Signals */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 space-y-2">
                <h3 className="font-semibold text-zinc-200 uppercase tracking-wider text-[11px]">
                  Contact & Booking Signals
                </h3>
                {[
                  {
                    label: "Contact / Booking Path",
                    ok: contactSignals?.hasContactOrBookingPath,
                  },
                  {
                    label: "Booking / Quote Keyword",
                    ok: contactSignals?.hasBookingOrQuoteKeyword,
                  },
                  { label: "Phone Link (tel:)", ok: contactSignals?.hasTel },
                  {
                    label: "Email Link (mailto:)",
                    ok: contactSignals?.hasMailto,
                  },
                ].map((sig) => (
                  <div
                    key={sig.label}
                    className="flex items-center justify-between text-zinc-300"
                  >
                    <span>{sig.label}</span>
                    {sig.ok ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-zinc-600" />
                    )}
                  </div>
                ))}
                <p className="text-zinc-300 pt-1 border-t border-zinc-800">
                  <span className="text-zinc-500">Forms Detected:</span>{" "}
                  {contactSignals?.formCount ?? 0}
                </p>
              </div>
            </div>

            {/* Stored Screenshots & Live Previews */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <h3 className="font-semibold text-zinc-200 uppercase tracking-wider text-[11px]">
                  Captured Screenshots
                </h3>
                {screenshotState.loading && (
                  <span className="inline-flex items-center gap-1.5 text-zinc-400">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Loading previews...
                  </span>
                )}
              </div>

              {screenshotState.error && (
                <div className="text-xs text-red-300 bg-red-950/30 border border-red-900/60 rounded-lg p-3">
                  {screenshotState.error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {(["desktop", "mobile"] as const).map((viewport) => {
                  const shot = snapshot.screenshots?.[viewport];
                  const previewUrl = screenshotState.urls[viewport];

                  return (
                    <div
                      key={viewport}
                      className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-white capitalize">
                          {viewport} Screenshot{" "}
                          <span className="font-normal text-zinc-400">
                            ({viewport === "desktop" ? "1440px" : "390px"})
                          </span>
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-zinc-400">
                            {formatBytes(shot?.sizeBytes)}
                          </span>
                          {previewUrl && (
                            <button
                              type="button"
                              onClick={() => setLightboxViewport(viewport)}
                              className="inline-flex items-center gap-1 text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded px-2 py-0.5 text-[11px] transition-colors"
                            >
                              <Maximize2 className="w-3 h-3" />
                              Inspect
                            </button>
                          )}
                        </div>
                      </div>

                      {previewUrl ? (
                        <div className="border border-zinc-800 rounded-md overflow-hidden bg-black/60 max-h-96 overflow-y-auto">
                          <img
                            src={previewUrl}
                            alt={`${viewport} Playwright capture for ${listing.businessName}`}
                            onClick={() => setLightboxViewport(viewport)}
                            className={`w-full h-auto block cursor-zoom-in ${
                              viewport === "mobile"
                                ? "max-w-[320px] mx-auto"
                                : ""
                            }`}
                          />
                        </div>
                      ) : screenshotState.loading && shot?.objectKey ? (
                        <div className="h-44 border border-zinc-800/80 rounded-md bg-zinc-900/40 flex items-center justify-center text-zinc-400 gap-2">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Fetching {viewport} PNG...</span>
                        </div>
                      ) : (
                        <div className="h-32 border border-dashed border-zinc-800 rounded-md flex items-center justify-center text-zinc-500">
                          No {viewport} image preview available
                        </div>
                      )}

                      <div className="space-y-1 pt-1 border-t border-zinc-800/80">
                        <p className="text-zinc-400 break-all">
                          Bucket: {shot?.bucket ?? "—"} · Key:{" "}
                          {shot?.objectKey ?? "Not stored"}
                        </p>
                        {shot?.capturedAt && (
                          <p className="text-zinc-500">
                            Captured:{" "}
                            {new Date(shot.capturedAt).toLocaleString()}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </section>

      {/* Full-Height Screenshot Lightbox */}
      {lightboxViewport && activeLightboxUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex flex-col p-4 sm:p-6"
          onClick={() => setLightboxViewport(null)}
        >
          <div
            className="flex items-center justify-between text-white pb-3 border-b border-zinc-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-sm font-medium capitalize">
              {listing.businessName} · {lightboxViewport} Capture (
              {lightboxViewport === "desktop" ? "1440px" : "390px"})
            </div>
            <button
              type="button"
              onClick={() => setLightboxViewport(null)}
              className="inline-flex items-center gap-1 text-xs text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-700 rounded-md px-2.5 py-1.5"
            >
              <X className="w-4 h-4" />
              Close
            </button>
          </div>
          <div
            className="flex-1 overflow-auto pt-4 flex justify-center items-start"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightboxUrl}
              alt={`${lightboxViewport} full capture for ${listing.businessName}`}
              className={`h-auto rounded-md border border-zinc-700 ${
                lightboxViewport === "mobile"
                  ? "w-full max-w-105"
                  : "w-full max-w-6xl"
              }`}
            />
          </div>
        </div>
      )}
    </div>
  );
}
