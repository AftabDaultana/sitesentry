"use client";

import React from "react";
import { X } from "lucide-react";
import type {
  DiscoveredListing,
  DiscoveryCampaign,
} from "@/types/campaign-listing";
import { ListingForm, type ListingFormSubmitValues } from "./ListingForm";

interface ListingFormModalProps {
  isOpen: boolean;
  listing: DiscoveredListing | null;
  campaigns: DiscoveryCampaign[];
  defaultCampaignId?: string;
  submitting?: boolean;
  error?: string | null;
  onClose: () => void;
  onSubmit: (values: ListingFormSubmitValues) => Promise<void> | void;
}

export function ListingFormModal({
  isOpen,
  listing,
  campaigns,
  defaultCampaignId,
  submitting = false,
  error = null,
  onClose,
  onSubmit,
}: ListingFormModalProps) {
  if (!isOpen) return null;

  const isEdit = Boolean(listing);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="listing-modal-title"
    >
      <div className="w-full max-w-2xl rounded-xl border border-zinc-700 bg-[#0d0d0d] p-6 text-white shadow-2xl space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <h2
              id="listing-modal-title"
              className="text-base font-semibold text-white"
            >
              {isEdit ? "Edit Lead Record" : "Add Lead Manually"}
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              {isEdit
                ? "Update business details or contact metadata for this lead."
                : "Create a manual lead record inside a campaign for enrichment and audits."}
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

        <ListingForm
          key={listing?.id ?? "create"}
          listing={listing}
          campaigns={campaigns}
          defaultCampaignId={defaultCampaignId}
          submitting={submitting}
          serverError={error}
          onSubmit={onSubmit}
          onCancel={onClose}
        />
      </div>
    </div>
  );
}
