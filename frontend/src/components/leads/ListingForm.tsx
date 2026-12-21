"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type {
  DiscoveredListing,
  DiscoveryCampaign,
} from "@/types/campaign-listing";

export interface ListingFormSubmitValues {
  campaignId?: string;
  businessName: string;
  websiteUrl: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
}

interface ListingFormProps {
  listing?: DiscoveredListing | null;
  campaigns: DiscoveryCampaign[];
  defaultCampaignId?: string;
  submitting?: boolean;
  serverError?: string | null;
  onSubmit: (values: ListingFormSubmitValues) => Promise<void> | void;
  onCancel: () => void;
}

export function ListingForm({
  listing,
  campaigns,
  defaultCampaignId = "",
  submitting = false,
  serverError = null,
  onSubmit,
  onCancel,
}: ListingFormProps) {
  const isEdit = Boolean(listing);

  const [campaignId, setCampaignId] = useState<string>("");
  const [businessName, setBusinessName] = useState<string>("");
  const [websiteUrl, setWebsiteUrl] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setValidationError(null);
    if (listing) {
      setCampaignId(listing.campaignId);
      setBusinessName(listing.businessName ?? "");
      setWebsiteUrl(listing.websiteUrl ?? "");
      setEmail(listing.email ?? "");
      setPhone(listing.phone ?? "");
      setAddress(listing.address ?? "");
    } else {
      setCampaignId(defaultCampaignId || campaigns[0]?.id || "");
      setBusinessName("");
      setWebsiteUrl("");
      setEmail("");
      setPhone("");
      setAddress("");
    }
  }, [listing, campaigns, defaultCampaignId]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError(null);

    const trimmedName = businessName.trim();
    if (!trimmedName) {
      setValidationError("Business name is required.");
      return;
    }

    if (!isEdit && !campaignId) {
      setValidationError("Please select a campaign.");
      return;
    }

    await onSubmit({
      ...(!isEdit ? { campaignId } : {}),
      businessName: trimmedName,
      websiteUrl: websiteUrl.trim() || null,
      email: email.trim().toLowerCase() || null,
      phone: phone.trim() || null,
      address: address.trim() || null,
    });
  };

  const errorMessage = validationError || serverError;

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
      {!isEdit && (
        <div>
          <label className="block text-xs text-zinc-400 mb-1">Campaign *</label>
          <select
            value={campaignId}
            onChange={(e) => setCampaignId(e.target.value)}
            disabled={submitting}
            className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
          >
            <option value="">Select a campaign</option>
            {campaigns.map((camp) => (
              <option key={camp.id} value={camp.id}>
                {camp.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-zinc-400 mb-1">
            Business Name *
          </label>
          <input
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            disabled={submitting}
            placeholder="e.g. Gulberg Dental Clinic"
            className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1">
            Website URL
          </label>
          <input
            type="text"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            disabled={submitting}
            placeholder="https://example.com or example.com"
            className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={submitting}
            placeholder="contact@example.com"
            className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1">Phone</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            disabled={submitting}
            placeholder="+92 300 0000000"
            className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs text-zinc-400 mb-1">Address</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            disabled={submitting}
            placeholder="Street, area, city"
            className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-white"
          />
        </div>
      </div>

      {errorMessage && (
        <div className="text-xs rounded-lg px-3.5 py-2.5 border bg-red-950/40 border-red-800/70 text-red-300">
          {errorMessage}
        </div>
      )}

      <div className="flex items-center justify-end gap-2 pt-1">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={submitting}
        >
          Cancel
        </Button>
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
              {isEdit ? "Saving..." : "Creating..."}
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-1.5" />
              {isEdit ? "Save Changes" : "Add Lead"}
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
