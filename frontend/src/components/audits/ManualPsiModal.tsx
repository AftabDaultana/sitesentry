"use client";

import React, { useEffect, useState } from "react";
import { Gauge, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type {
  DiscoveredListing,
  ManualPsiAuditPayload,
} from "@/types/campaign-listing";

interface ManualPsiModalProps {
  isOpen: boolean;
  listing: DiscoveredListing | null;
  submitting?: boolean;
  error?: string | null;
  onClose: () => void;
  onSubmit: (
    listingId: string,
    payload: ManualPsiAuditPayload,
  ) => Promise<void> | void;
}

function clampScoreInput(raw: string): number | null {
  if (raw.trim() === "") return null;
  const parsed = Number(raw);
  if (Number.isNaN(parsed)) return null;
  return parsed;
}

export function ManualPsiModal({
  isOpen,
  listing,
  submitting = false,
  error = null,
  onClose,
  onSubmit,
}: ManualPsiModalProps) {
  const [performanceScore, setPerformanceScore] = useState("50");
  const [seoScore, setSeoScore] = useState("70");
  const [accessibilityScore, setAccessibilityScore] = useState("75");
  const [bestPracticesScore, setBestPracticesScore] = useState("75");
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || !listing) return;
    const lh = listing.rawPayload?.lighthouse;
    setValidationError(null);
    setPerformanceScore(
      lh?.performanceScore != null
        ? String(Math.round(lh.performanceScore))
        : "",
    );
    setSeoScore(lh?.seoScore != null ? String(Math.round(lh.seoScore)) : "");
    setAccessibilityScore(
      lh?.accessibilityScore != null
        ? String(Math.round(lh.accessibilityScore))
        : "",
    );
    setBestPracticesScore(
      lh?.bestPracticesScore != null
        ? String(Math.round(lh.bestPracticesScore))
        : "",
    );
  }, [isOpen, listing]);

  if (!isOpen || !listing) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError(null);

    const scores = [
      { label: "Performance", val: clampScoreInput(performanceScore) },
      { label: "SEO", val: clampScoreInput(seoScore) },
      { label: "Accessibility", val: clampScoreInput(accessibilityScore) },
      { label: "Best Practices", val: clampScoreInput(bestPracticesScore) },
    ];

    for (const item of scores) {
      if (item.val === null || item.val < 0 || item.val > 100) {
        setValidationError(`${item.label} score must be between 0 and 100.`);
        return;
      }
    }

    await onSubmit(listing.id, {
      performanceScore: scores[0].val!,
      seoScore: scores[1].val!,
      accessibilityScore: scores[2].val!,
      bestPracticesScore: scores[3].val!,
    });
  };

  const displayError = validationError || error;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="manual-psi-title"
    >
      <div className="w-full max-w-lg rounded-xl border border-zinc-700 bg-[#0d0d0d] p-6 text-white shadow-2xl space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <h2 id="manual-psi-title" className="text-base font-semibold">
              Manual PSI Report
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              {listing.businessName} · Clears prior audit errors and recomputes
              shortlisting.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close modal"
            className="text-zinc-400 hover:text-white disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-zinc-400 mb-1">
                Performance (0–100) *
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={performanceScore}
                onChange={(e) => setPerformanceScore(e.target.value)}
                disabled={submitting}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1">
                SEO (0–100) *
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={seoScore}
                onChange={(e) => setSeoScore(e.target.value)}
                disabled={submitting}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1">
                Accessibility (0–100) *
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={accessibilityScore}
                onChange={(e) => setAccessibilityScore(e.target.value)}
                disabled={submitting}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1">
                Best Practices (0–100) *
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={bestPracticesScore}
                onChange={(e) => setBestPracticesScore(e.target.value)}
                disabled={submitting}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          {displayError && (
            <div className="text-xs rounded-lg px-3.5 py-2.5 border bg-red-950/40 border-red-800/70 text-red-300">
              {displayError}
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                  Saving PSI...
                </>
              ) : (
                <>
                  <Gauge className="w-4 h-4 mr-1.5" />
                  Save PSI Report
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
