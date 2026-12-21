"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Filter,
  Gauge,
  Globe,
  Loader2,
  Mail,
  Phone,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { campaignService } from "@/services/campaign.service";
import { listingService } from "@/services/listing.service";
import {
  outreachService,
  userEmailConfigService,
} from "@/services/outreach.service";
import type {
  BatchAuditResponse,
  ManualPsiAuditPayload,
} from "@/types/campaign-listing";
import type { OutreachDraft, UserEmailConfiguration } from "@/types/outreach";
import { Button } from "@/components/ui/Button";
import { ManualPsiModal } from "@/components/audits/ManualPsiModal";
import { SmtpSettingsModal } from "@/components/outreach/SmtpSettingsModal";
import {
  getListingShortlist,
  isListingShortlisted,
  type DiscoveredListing,
  type DiscoveryCampaign,
} from "@/types/campaign-listing";
import type { PaginationMeta } from "@/utils/pagination";
import { extractAxiosError } from "@/utils/api-error";

const MAX_OUTREACH_SELECTION = 15;

interface AuditFeedback {
  type: "success" | "error";
  message: string;
}

type ActivePageBatchType = "lighthouse" | "playwright" | null;

function formatScore(score: number | null | undefined): string {
  if (score === null || score === undefined || Number.isNaN(score)) {
    return "—";
  }
  return `${Math.round(score)}`;
}

function getScoreClasses(score: number | null | undefined): string {
  if (score === null || score === undefined || Number.isNaN(score)) {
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

interface DraftsModalProps {
  isOpen: boolean;
  onClose: () => void;
  drafts: OutreachDraft[];
  onDraftsChange: React.Dispatch<React.SetStateAction<OutreachDraft[]>>;
  smtpConfig: UserEmailConfiguration | null;
  onOpenSmtp: () => void;
}

function OutreachDraftsModal({
  isOpen,
  onClose,
  drafts,
  onDraftsChange,
  smtpConfig,
  onOpenSmtp,
}: DraftsModalProps) {
  const [selectedDraftId, setSelectedDraftId] = useState<string | null>(
    drafts[0]?.id ?? null,
  );
  const [recipientEmail, setRecipientEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [sendingId, setSendingId] = useState<string | null>(null);
  const [regeneratingId, setRegeneratingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [modalFeedback, setModalFeedback] = useState<AuditFeedback | null>(
    null,
  );

  const activeDraft = useMemo(
    () => drafts.find((d) => d.id === selectedDraftId) ?? drafts[0] ?? null,
    [drafts, selectedDraftId],
  );

  useEffect(() => {
    if (!isOpen) return;
    if (drafts.length > 0 && !drafts.some((d) => d.id === selectedDraftId)) {
      setSelectedDraftId(drafts[0].id);
    }
  }, [isOpen, drafts, selectedDraftId]);

  useEffect(() => {
    if (activeDraft) {
      setRecipientEmail(activeDraft.recipientEmail);
      setSubject(activeDraft.subject);
      setBody(activeDraft.body);
      setModalFeedback(null);
    }
  }, [activeDraft]);

  if (!isOpen) return null;

  const handleSaveDraft = async () => {
    if (!activeDraft) return;
    setSavingId(activeDraft.id);
    setModalFeedback(null);
    try {
      const updated = await outreachService.updateDraft(activeDraft.id, {
        recipientEmail: recipientEmail.trim(),
        subject: subject.trim(),
        body,
      });
      onDraftsChange((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item)),
      );
      setModalFeedback({
        type: "success",
        message: "Draft changes saved.",
      });
    } catch (error) {
      setModalFeedback({
        type: "error",
        message: extractAxiosError(error, "Failed to save draft."),
      });
    } finally {
      setSavingId(null);
    }
  };

  const handleRegenerate = async () => {
    if (!activeDraft) return;
    setRegeneratingId(activeDraft.id);
    setModalFeedback(null);
    try {
      const response = await outreachService.generateDrafts({
        listingIds: [activeDraft.discoveredListingId],
      });
      const freshDraft = response.drafts[0];
      if (freshDraft) {
        onDraftsChange((prev) =>
          prev.map((item) =>
            item.discoveredListingId === freshDraft.discoveredListingId
              ? freshDraft
              : item,
          ),
        );
        setSelectedDraftId(freshDraft.id);
        setRecipientEmail(freshDraft.recipientEmail);
        setSubject(freshDraft.subject);
        setBody(freshDraft.body);
      }

      if (response.errors.length > 0 && !freshDraft) {
        setModalFeedback({
          type: "error",
          message: response.errors[0].reason || "Failed to regenerate draft.",
        });
      } else {
        setModalFeedback({
          type: "success",
          message: "Draft regenerated with latest audit findings.",
        });
      }
    } catch (error) {
      setModalFeedback({
        type: "error",
        message: extractAxiosError(error, "Failed to regenerate draft."),
      });
    } finally {
      setRegeneratingId(null);
    }
  };

  const handleSendDraft = async (draftToSend: OutreachDraft) => {
    setSendingId(draftToSend.id);
    setModalFeedback(null);
    try {
      const response = await outreachService.sendDrafts([draftToSend.id]);
      const result = response.results.find((r) => r.draftId === draftToSend.id);
      const nextStatus = result?.status ?? draftToSend.status;

      onDraftsChange((prev) =>
        prev.map((item) =>
          item.id === draftToSend.id
            ? {
                ...item,
                status: nextStatus,
                messageId: result?.messageId ?? item.messageId,
                errorMessage: result?.errorMessage ?? null,
                sentAt:
                  nextStatus === "SENT"
                    ? new Date().toISOString()
                    : item.sentAt,
              }
            : item,
        ),
      );

      if (response.failedCount > 0 || result?.status === "FAILED") {
        setModalFeedback({
          type: "error",
          message:
            result?.errorMessage || "Failed to send outreach email via SMTP.",
        });
      } else {
        setModalFeedback({
          type: "success",
          message: `Sent outreach email to ${recipientEmail || draftToSend.recipientEmail}.`,
        });
      }
    } catch (error) {
      setModalFeedback({
        type: "error",
        message: extractAxiosError(error, "Failed to send outreach email."),
      });
    } finally {
      setSendingId(null);
    }
  };

  const handleDeleteDraft = async (draftId: string) => {
    setDeletingId(draftId);
    setModalFeedback(null);
    try {
      await outreachService.deleteDraft(draftId);
      onDraftsChange((prev) => prev.filter((item) => item.id !== draftId));
      setModalFeedback({
        type: "success",
        message: "Draft deleted.",
      });
    } catch (error) {
      setModalFeedback({
        type: "error",
        message: extractAxiosError(error, "Failed to delete draft."),
      });
    } finally {
      setDeletingId(null);
    }
  };

  const isBusy =
    savingId !== null ||
    sendingId !== null ||
    regeneratingId !== null ||
    deletingId !== null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="outreach-drafts-modal-title"
    >
      <div className="w-full max-w-4xl bg-[#0d0d0d] border border-zinc-700 rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-zinc-300" />
            <div>
              <h2
                id="outreach-drafts-modal-title"
                className="text-base font-semibold text-white"
              >
                Outreach Drafts ({drafts.length})
              </h2>
              <p className="text-xs text-zinc-400">
                Review, edit, regenerate, or send AI-generated audit pitches.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!smtpConfig?.isVerified && (
              <Button
                type="button"
                variant="secondary"
                onClick={onOpenSmtp}
                className="w-auto! text-xs px-3 py-1.5"
              >
                <Mail className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
                Configure SMTP
              </Button>
            )}
            <button
              type="button"
              onClick={onClose}
              disabled={isBusy}
              aria-label="Close outreach drafts modal"
              className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-900 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Left Draft List */}
          <div className="md:col-span-4 space-y-2 border-b md:border-b-0 md:border-r border-zinc-800 pb-4 md:pb-0 md:pr-4">
            {drafts.map((draft) => {
              const isSelected = activeDraft?.id === draft.id;
              return (
                <button
                  key={draft.id}
                  type="button"
                  onClick={() => setSelectedDraftId(draft.id)}
                  className={`w-full text-left p-3 rounded-lg border transition-colors ${
                    isSelected
                      ? "bg-zinc-900 border-zinc-600 text-white"
                      : "bg-zinc-950/60 border-zinc-800 text-zinc-300 hover:border-zinc-700"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold truncate">
                      {draft.discoveredListing?.businessName ||
                        draft.recipientEmail ||
                        "Draft"}
                    </span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full border shrink-0 ${
                        draft.status === "SENT"
                          ? "bg-emerald-950/60 text-emerald-300 border-emerald-700/60"
                          : draft.status === "FAILED"
                            ? "bg-red-950/60 text-red-300 border-red-700/60"
                            : "bg-zinc-900 text-zinc-300 border-zinc-700"
                      }`}
                    >
                      {draft.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 truncate mt-1">
                    {draft.recipientEmail || "No recipient email"}
                  </p>
                  <p className="text-[11px] text-zinc-500 truncate mt-0.5">
                    {draft.subject}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Editor */}
          <div className="md:col-span-8 space-y-4">
            {modalFeedback && (
              <div
                className={`text-xs rounded-lg px-3.5 py-2.5 border ${
                  modalFeedback.type === "success"
                    ? "bg-emerald-950/40 border-emerald-800/70 text-emerald-300"
                    : "bg-red-950/40 border-red-800/70 text-red-300"
                }`}
              >
                {modalFeedback.message}
              </div>
            )}

            {activeDraft ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Recipient Email
                    </label>
                    <input
                      type="email"
                      value={recipientEmail}
                      onChange={(e) => setRecipientEmail(e.target.value)}
                      className="w-full h-9.5 bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 text-sm text-white"
                    />
                  </div>
                  <div className="flex items-end justify-between text-xs text-zinc-400 pb-2">
                    <span>Status: {activeDraft.status}</span>
                    {activeDraft.discoveredListing?.normalizedDomain && (
                      <span className="truncate max-w-40">
                        {activeDraft.discoveredListing.normalizedDomain}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full h-9.5 bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Email Body
                  </label>
                  <textarea
                    rows={10}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg p-3 text-sm text-white leading-relaxed"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-zinc-800">
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="secondary"
                      disabled={isBusy}
                      onClick={() => void handleRegenerate()}
                      className="w-auto!"
                    >
                      {regeneratingId === activeDraft.id ? (
                        <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                      ) : (
                        <Sparkles className="w-4 h-4 mr-1.5" />
                      )}
                      Regenerate
                    </Button>

                    <Button
                      type="button"
                      variant="secondary"
                      disabled={isBusy}
                      onClick={() => void handleDeleteDraft(activeDraft.id)}
                      className="w-auto! px-3"
                      title="Delete draft"
                    >
                      {deletingId === activeDraft.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4 text-red-400" />
                      )}
                    </Button>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Button
                      type="button"
                      variant="secondary"
                      disabled={isBusy}
                      onClick={() => void handleSaveDraft()}
                      className="w-auto!"
                    >
                      {savingId === activeDraft.id ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        "Save Draft"
                      )}
                    </Button>

                    <Button
                      type="button"
                      variant="primary"
                      disabled={
                        isBusy ||
                        !recipientEmail.trim() ||
                        !smtpConfig?.isVerified
                      }
                      title={
                        !smtpConfig?.isVerified
                          ? "Save and verify SMTP settings first"
                          : !recipientEmail.trim()
                            ? "Recipient email is missing"
                            : "Send email via configured SMTP"
                      }
                      onClick={() => void handleSendDraft(activeDraft)}
                      className="w-auto!"
                    >
                      {sendingId === activeDraft.id ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-1.5" />
                          {activeDraft.status === "SENT"
                            ? "Resend"
                            : "Send Email"}
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="py-12 text-center text-sm text-zinc-400">
                No drafts available. Select up to 15 listings on the current
                page and click <strong>Generate Drafts</strong>.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AuditsView() {
  const searchParams = useSearchParams();
  const initialCampaignId = searchParams.get("campaignId") ?? "";

  const [campaigns, setCampaigns] = useState<DiscoveryCampaign[]>([]);
  const [listings, setListings] = useState<DiscoveredListing[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);

  const [campaignId, setCampaignId] = useState<string>(initialCampaignId);
  const [shortlistedOnly, setShortlistedOnly] = useState<boolean>(false);
  const [auditedOnly, setAuditedOnly] = useState<boolean>(false);
  const [forceBatchAudit, setForceBatchAudit] = useState<boolean>(false);
  const [searchInput, setSearchInput] = useState<string>("");
  const [appliedSearch, setAppliedSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const limit = 15;

  const [selectedListingIds, setSelectedListingIds] = useState<string[]>([]);
  const [generatingDrafts, setGeneratingDrafts] = useState<boolean>(false);
  const [drafts, setDrafts] = useState<OutreachDraft[]>([]);
  const [draftsModalOpen, setDraftsModalOpen] = useState<boolean>(false);
  const [smtpModalOpen, setSmtpModalOpen] = useState<boolean>(false);
  const [smtpConfig, setSmtpConfig] = useState<UserEmailConfiguration | null>(
    null,
  );

  const [psiModalListing, setPsiModalListing] =
    useState<DiscoveredListing | null>(null);
  const [psiSubmitting, setPsiSubmitting] = useState<boolean>(false);
  const [psiError, setPsiError] = useState<string | null>(null);

  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [auditingListingId, setAuditingListingId] = useState<string | null>(
    null,
  );
  const [snapshottingListingId, setSnapshottingListingId] = useState<
    string | null
  >(null);
  const [batchAuditing, setBatchAuditing] = useState<boolean>(false);
  const [activePageBatch, setActivePageBatch] =
    useState<ActivePageBatchType>(null);
  const [pageBatchReport, setPageBatchReport] = useState<{
    type: "lighthouse" | "playwright";
    data: BatchAuditResponse;
  } | null>(null);
  const [batchBanner, setBatchBanner] = useState<AuditFeedback | null>(null);
  const [feedbackById, setFeedbackById] = useState<
    Record<string, AuditFeedback>
  >({});

  const isAnyActionRunning =
    auditingListingId !== null ||
    snapshottingListingId !== null ||
    batchAuditing ||
    activePageBatch !== null ||
    generatingDrafts ||
    psiSubmitting;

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
      } catch {
        // Ignore non-blocking campaign list load errors
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    void (async () => {
      try {
        const [existingSmtp, existingDrafts] = await Promise.all([
          userEmailConfigService.getMine(),
          outreachService.listDrafts(),
        ]);
        if (!mounted) return;
        setSmtpConfig(existingSmtp);
        if (Array.isArray(existingDrafts)) {
          setDrafts(existingDrafts);
        }
      } catch {
        // Non-blocking on initial mount
      }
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
      setLoadError(extractAxiosError(error, "Failed to load audit listings."));
    } finally {
      setLoading(false);
    }
  }, [page, limit, campaignId, shortlistedOnly, appliedSearch]);

  useEffect(() => {
    void fetchListings();
  }, [fetchListings]);

  const visibleListings = useMemo(() => {
    if (!auditedOnly) return listings;
    return listings.filter((item) => Boolean(item.rawPayload?.lighthouse));
  }, [listings, auditedOnly]);

  const currentPageSlice = useMemo(
    () => visibleListings.slice(0, MAX_OUTREACH_SELECTION),
    [visibleListings],
  );

  // Keep selection strictly scoped to current-page items and capped at 15
  useEffect(() => {
    const allowedIds = new Set(currentPageSlice.map((item) => item.id));
    setSelectedListingIds((prev) =>
      prev.filter((id) => allowedIds.has(id)).slice(0, MAX_OUTREACH_SELECTION),
    );
  }, [currentPageSlice]);

  const selectedSet = useMemo(
    () => new Set(selectedListingIds),
    [selectedListingIds],
  );

  const toggleListingSelection = (listingId: string) => {
    if (isAnyActionRunning) return;
    setSelectedListingIds((prev) => {
      if (prev.includes(listingId)) {
        return prev.filter((id) => id !== listingId);
      }
      if (prev.length >= MAX_OUTREACH_SELECTION) {
        setBatchBanner({
          type: "error",
          message: `You can select up to ${MAX_OUTREACH_SELECTION} listings per page for outreach generation.`,
        });
        return prev;
      }
      return [...prev, listingId];
    });
  };

  const handleSelectCurrentPage = () => {
    if (isAnyActionRunning) return;
    const ids = currentPageSlice
      .slice(0, MAX_OUTREACH_SELECTION)
      .map((item) => item.id);
    setSelectedListingIds(ids);
  };

  const handleClearSelection = () => {
    if (isAnyActionRunning) return;
    setSelectedListingIds([]);
  };

  const handleGenerateDrafts = async () => {
    if (selectedListingIds.length === 0 || isAnyActionRunning) return;

    const cappedIds = selectedListingIds.slice(0, MAX_OUTREACH_SELECTION);
    setGeneratingDrafts(true);
    setBatchBanner(null);

    try {
      const response = await outreachService.generateDrafts({
        listingIds: cappedIds,
      });

      if (response.drafts.length > 0) {
        setDrafts((prev) => {
          const byId = new Map(prev.map((d) => [d.id, d]));
          for (const item of response.drafts) {
            byId.set(item.id, item);
          }
          return Array.from(byId.values());
        });
      }

      const errorSummary =
        response.errors.length > 0
          ? ` (${response.errors.length} skipped/failed: ${response.errors
              .map((e) => e.reason)
              .join("; ")})`
          : "";

      setBatchBanner({
        type:
          response.generatedCount === 0 && response.errors.length > 0
            ? "error"
            : "success",
        message: `Generated ${response.generatedCount} outreach ${
          response.generatedCount === 1 ? "draft" : "drafts"
        } from ${cappedIds.length} selected ${
          cappedIds.length === 1 ? "listing" : "listings"
        }${errorSummary}.`,
      });

      if (response.drafts.length > 0) {
        setDraftsModalOpen(true);
      }
    } catch (error) {
      setBatchBanner({
        type: "error",
        message: extractAxiosError(
          error,
          "Failed to generate outreach drafts.",
        ),
      });
    } finally {
      setGeneratingDrafts(false);
    }
  };

  const setListingFeedback = (listingId: string, feedback: AuditFeedback) => {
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
    setShortlistedOnly(false);
    setAuditedOnly(false);
    setSearchInput("");
    setAppliedSearch("");
    setBatchBanner(null);
    setPageBatchReport(null);
    setPage(1);
  };

  const openManualPsiModal = (listing: DiscoveredListing) => {
    if (isAnyActionRunning) return;
    setPsiError(null);
    setPsiModalListing(listing);
  };

  const closeManualPsiModal = () => {
    if (psiSubmitting) return;
    setPsiError(null);
    setPsiModalListing(null);
  };

  const handleManualPsiSubmit = async (
    listingId: string,
    payload: ManualPsiAuditPayload,
  ) => {
    setPsiSubmitting(true);
    setPsiError(null);
    try {
      const { data } = await listingService.injectManualPsi(listingId, payload);
      if (data.listing) {
        replaceListingInState(data.listing);
      }

      const shortlistMeta = getListingShortlist(data.listing);
      const shortlistText = shortlistMeta?.isShortlisted
        ? ` · Shortlisted (${shortlistMeta.categories.join(", ")})`
        : "";

      setListingFeedback(listingId, {
        type: "success",
        message: `Manual PSI saved · Perf ${formatScore(
          payload.performanceScore,
        )}/100 · SEO ${formatScore(payload.seoScore)}/100 · A11y ${formatScore(
          payload.accessibilityScore,
        )}/100 · Best Practices ${formatScore(
          payload.bestPracticesScore,
        )}/100${shortlistText}.`,
      });

      setPsiModalListing(null);
    } catch (error) {
      setPsiError(
        extractAxiosError(error, "Failed to save manual PSI report."),
      );
    } finally {
      setPsiSubmitting(false);
    }
  };

  const handleSingleAudit = async (listing: DiscoveredListing) => {
    setAuditingListingId(listing.id);
    try {
      const { data } = await listingService.audit(listing.id);
      if (data.listing) {
        replaceListingInState(data.listing);
      }

      const lh = data.lighthouse ?? data.listing?.rawPayload?.lighthouse;
      if (lh?.error) {
        setListingFeedback(listing.id, {
          type: "error",
          message: `Lighthouse audit recorded an error: ${lh.error}`,
        });
      } else {
        const shortlistMeta =
          data.shortlist ?? getListingShortlist(data.listing);
        const shortlistText = shortlistMeta?.isShortlisted
          ? ` · Shortlisted (${shortlistMeta.categories.join(", ")})`
          : "";

        setListingFeedback(listing.id, {
          type: "success",
          message: `Audit completed · Perf ${formatScore(
            lh?.performanceScore,
          )}/100 · SEO ${formatScore(lh?.seoScore)}/100 · A11y ${formatScore(
            lh?.accessibilityScore,
          )}/100 · Best Practices ${formatScore(lh?.bestPracticesScore)}/100${shortlistText}.`,
        });
      }
    } catch (error) {
      setListingFeedback(listing.id, {
        type: "error",
        message: extractAxiosError(error, "Lighthouse audit failed."),
      });
    } finally {
      setAuditingListingId(null);
    }
  };

  const handlePlaywrightSnapshot = async (listing: DiscoveredListing) => {
    setSnapshottingListingId(listing.id);
    try {
      const { data: updatedListing } = await listingService.auditPlaywright(
        listing.id,
      );
      replaceListingInState(updatedListing);

      const snap = updatedListing.rawPayload?.playwrightSnapshot;
      if (snap?.error) {
        setListingFeedback(listing.id, {
          type: "error",
          message: `Playwright snapshot error: ${snap.error}`,
        });
      } else {
        const desktopKey = snap?.screenshots?.desktop?.objectKey;
        const mobileKey = snap?.screenshots?.mobile?.objectKey;
        const shotsSummary =
          desktopKey || mobileKey
            ? ` · Screenshots saved (${[
                desktopKey ? "desktop" : null,
                mobileKey ? "mobile" : null,
              ]
                .filter(Boolean)
                .join(", ")})`
            : "";

        setListingFeedback(listing.id, {
          type: "success",
          message: `Playwright snapshot captured in ${snap?.durationMs ?? 0}ms · Overflow D:${snap?.mediaAndLayout?.desktopHorizontalOverflowPx ?? 0}px / M:${snap?.mediaAndLayout?.mobileHorizontalOverflowPx ?? 0}px · Broken imgs: ${snap?.mediaAndLayout?.brokenImageCount ?? 0}${shotsSummary}.`,
        });
      }
    } catch (error) {
      setListingFeedback(listing.id, {
        type: "error",
        message: extractAxiosError(error, "Playwright snapshot audit failed."),
      });
    } finally {
      setSnapshottingListingId(null);
    }
  };

  const handleBatchCampaignAudit = async () => {
    if (!campaignId) return;

    setBatchAuditing(true);
    setBatchBanner(null);
    try {
      const { data } = await campaignService.audit(campaignId, forceBatchAudit);
      const shortlistedText =
        typeof data.shortlisted === "number"
          ? ` · ${data.shortlisted} shortlisted`
          : "";
      const avgText =
        data.avgPerformanceScore !== null &&
        data.avgPerformanceScore !== undefined
          ? ` · Avg performance ${Math.round(data.avgPerformanceScore)}/100`
          : "";

      setBatchBanner({
        type: "success",
        message: `Batch audit finished: ${data.audited}/${data.totalListings} audited (${data.skipped} skipped, ${data.failed} failed)${shortlistedText}${avgText}.`,
      });

      await fetchListings();
    } catch (error) {
      setBatchBanner({
        type: "error",
        message: extractAxiosError(error, "Batch campaign audit failed."),
      });
    } finally {
      setBatchAuditing(false);
    }
  };

  const pageListingIds = useMemo(
    () => currentPageSlice.map((item) => item.id),
    [currentPageSlice],
  );

  const shortlistedOnPageCount = useMemo(
    () => currentPageSlice.filter((item) => isListingShortlisted(item)).length,
    [currentPageSlice],
  );

  const handlePageBatchAudit = async (type: "lighthouse" | "playwright") => {
    if (pageListingIds.length === 0 || isAnyActionRunning) return;

    setActivePageBatch(type);
    setBatchBanner(null);
    setPageBatchReport(null);

    try {
      const report =
        type === "lighthouse"
          ? await listingService.runBatchLighthouse(pageListingIds)
          : await listingService.runBatchPlaywright(pageListingIds);

      setPageBatchReport({ type, data: report });
      setBatchBanner({
        type:
          report.failedCount > 0 && report.completedCount === 0
            ? "error"
            : "success",
        message: `${
          type === "lighthouse" ? "Page Lighthouse" : "Page Playwright"
        } batch finished (${report.totalRequested} on page): ${report.completedCount} completed, ${report.skippedCount} skipped, ${report.failedCount} failed.`,
      });

      await fetchListings();
    } catch (error) {
      setBatchBanner({
        type: "error",
        message: extractAxiosError(
          error,
          type === "lighthouse"
            ? "Page Lighthouse batch failed."
            : "Page Playwright batch failed.",
        ),
      });
    } finally {
      setActivePageBatch(null);
    }
  };

  const pageStats = useMemo(() => {
    const auditedItems = listings.filter((item) =>
      Boolean(item.rawPayload?.lighthouse),
    );
    const errorItems = auditedItems.filter((item) =>
      Boolean(item.rawPayload?.lighthouse?.error),
    );
    const validPerfScores = auditedItems
      .map((item) => item.rawPayload?.lighthouse?.performanceScore)
      .filter(
        (score): score is number =>
          typeof score === "number" && !Number.isNaN(score),
      );

    const avgPerf =
      validPerfScores.length > 0
        ? Math.round(
            validPerfScores.reduce((acc, v) => acc + v, 0) /
              validPerfScores.length,
          )
        : null;

    return {
      auditedCount: auditedItems.length,
      errorCount: errorItems.length,
      avgPerf,
    };
  }, [listings]);

  const hasActiveFilters =
    Boolean(campaignId) ||
    shortlistedOnly ||
    auditedOnly ||
    Boolean(appliedSearch);

  const totalCount = pagination?.total ?? listings.length;
  const totalPages = Math.max(1, pagination?.totalPages ?? 1);
  const currentPage = pagination?.page ?? page;

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Gauge className="w-5 h-5 text-zinc-300" />
            <h1 className="text-xl font-semibold text-white">
              Lighthouse Audits
            </h1>
          </div>
          <p className="text-sm text-zinc-400 mt-1">
            Run page-level or campaign-wide Lighthouse scans, inject manual PSI
            reports, capture Playwright snapshots, and generate outreach drafts
            for up to {MAX_OUTREACH_SELECTION} selected listings on this page.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="secondary"
            onClick={() => void fetchListings()}
            disabled={loading || isAnyActionRunning}
          >
            <RefreshCw
              className={`w-4 h-4 mr-1.5 ${loading ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>

          <Button
            type="button"
            variant="primary"
            disabled={isAnyActionRunning || pageListingIds.length === 0}
            onClick={() => void handlePageBatchAudit("lighthouse")}
            title="Run Lighthouse audits sequentially for listings on the current page (up to 15)"
          >
            {activePageBatch === "lighthouse" ? (
              <>
                <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                Batch Lighthouse ({pageListingIds.length})...
              </>
            ) : (
              <>
                <Gauge className="w-4 h-4 mr-1.5" />
                Batch Lighthouse ({pageListingIds.length})
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="secondary"
            disabled={isAnyActionRunning || pageListingIds.length === 0}
            onClick={() => void handlePageBatchAudit("playwright")}
            title="Run Playwright snapshots sequentially for shortlisted listings on the current page (up to 15)"
          >
            {activePageBatch === "playwright" ? (
              <>
                <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                Batch Playwright ({shortlistedOnPageCount})...
              </>
            ) : (
              <>
                <Camera className="w-4 h-4 mr-1.5" />
                Batch Playwright ({shortlistedOnPageCount})
              </>
            )}
          </Button>

          {campaignId && (
            <Button
              type="button"
              variant="secondary"
              disabled={isAnyActionRunning}
              onClick={() => void handleBatchCampaignAudit()}
            >
              {batchAuditing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                  Campaign Batch...
                </>
              ) : (
                <>
                  <Gauge className="w-4 h-4 mr-1.5" />
                  Audit Campaign
                </>
              )}
            </Button>
          )}

          {drafts.length > 0 && (
            <Button
              type="button"
              variant="secondary"
              disabled={isAnyActionRunning}
              onClick={() => setDraftsModalOpen(true)}
            >
              <FileText className="w-4 h-4 mr-1.5" />
              Drafts ({drafts.length})
            </Button>
          )}

          <Link href="/dashboard/leads">
            <Button type="button" variant="secondary">
              Leads
            </Button>
          </Link>
          <Link href="/dashboard/campaigns">
            <Button type="button" variant="secondary">
              Campaigns
            </Button>
          </Link>
        </div>
      </section>

      {/* Current-Page Outreach Selection Bar (Max 15) */}
      {!loading && currentPageSlice.length > 0 && (
        <section className="bg-[#0d0d0d] border border-zinc-700 rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-semibold text-white">
              Selected on Page: {selectedListingIds.length} /{" "}
              {MAX_OUTREACH_SELECTION}
            </span>
            <span className="text-zinc-400">
              ({currentPageSlice.length} available on current page)
            </span>
            {!smtpConfig?.isVerified && (
              <button
                type="button"
                onClick={() => setSmtpModalOpen(true)}
                className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 underline underline-offset-2"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                SMTP not verified yet
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              disabled={
                isAnyActionRunning ||
                selectedListingIds.length ===
                  Math.min(currentPageSlice.length, MAX_OUTREACH_SELECTION)
              }
              onClick={handleSelectCurrentPage}
              className="w-auto! text-xs px-3 py-1.5"
            >
              Select Page (
              {Math.min(currentPageSlice.length, MAX_OUTREACH_SELECTION)})
            </Button>

            {selectedListingIds.length > 0 && (
              <Button
                type="button"
                variant="secondary"
                disabled={isAnyActionRunning}
                onClick={handleClearSelection}
                className="w-auto! text-xs px-3 py-1.5"
              >
                Clear
              </Button>
            )}

            <Button
              type="button"
              variant="primary"
              disabled={isAnyActionRunning || selectedListingIds.length === 0}
              onClick={() => void handleGenerateDrafts()}
              className="w-auto! text-xs px-4 py-1.5"
            >
              {generatingDrafts ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                  Generating Drafts...
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                  Generate Drafts ({selectedListingIds.length})
                </>
              )}
            </Button>
          </div>
        </section>
      )}

      {/* Batch Audit Status Banner & Per-Item Breakdown */}
      {batchBanner && (
        <div
          className={`text-xs rounded-xl px-4 py-3 border space-y-2 ${
            batchBanner.type === "success"
              ? "bg-emerald-950/40 border-emerald-800/70 text-emerald-300"
              : "bg-red-950/40 border-red-800/70 text-red-300"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <span>{batchBanner.message}</span>
            <button
              type="button"
              onClick={() => {
                setBatchBanner(null);
                setPageBatchReport(null);
              }}
              className="text-[11px] opacity-80 hover:opacity-100 underline underline-offset-2"
            >
              Dismiss
            </button>
          </div>

          {pageBatchReport &&
            pageBatchReport.data.results.some(
              (item) => item.status !== "completed",
            ) && (
              <ul className="space-y-1 pt-1 border-t border-current/15 text-[11px] opacity-90">
                {pageBatchReport.data.results
                  .filter((item) => item.status !== "completed")
                  .map((item) => (
                    <li key={item.listingId}>
                      <span className="font-medium">{item.businessName}</span> —{" "}
                      {item.status}
                      {item.reason ? ` (${item.reason})` : ""}
                    </li>
                  ))}
              </ul>
            )}
        </div>
      )}

      {/* Summary Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-4">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Matching Listings
          </p>
          <p className="text-2xl font-bold text-white mt-1.5">{totalCount}</p>
        </div>

        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-4">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Audited on Page
          </p>
          <p className="text-2xl font-bold text-white mt-1.5">
            {pageStats.auditedCount}{" "}
            <span className="text-xs font-normal text-zinc-400">
              / {listings.length}
            </span>
          </p>
        </div>

        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-4">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Avg Performance (Page)
          </p>
          <p className="text-2xl font-bold text-white mt-1.5">
            {pageStats.avgPerf !== null ? `${pageStats.avgPerf}/100` : "—"}
          </p>
        </div>

        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-4">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Audit Errors (Page)
          </p>
          <p className="text-2xl font-bold text-white mt-1.5">
            {pageStats.errorCount}
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-medium text-zinc-300 uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5 text-zinc-400" />
            <span>Filter Audit Targets</span>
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
                setBatchBanner(null);
                setPageBatchReport(null);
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

          {/* Audited Only Toggle */}
          <div className="md:col-span-2">
            <button
              type="button"
              onClick={() => setAuditedOnly((prev) => !prev)}
              className={`w-full h-full min-h-9.5 rounded-lg border px-3 py-2 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
                auditedOnly
                  ? "bg-emerald-950/60 border-emerald-600 text-emerald-200"
                  : "bg-zinc-950 border-zinc-700 text-zinc-300 hover:border-zinc-500"
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Audited Only</span>
            </button>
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
              <span>Shortlisted</span>
            </button>
          </div>
        </div>

        {campaignId && (
          <div className="flex items-center justify-between pt-1 border-t border-zinc-800/80 text-xs text-zinc-400">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={forceBatchAudit}
                onChange={(e) => setForceBatchAudit(e.target.checked)}
                className="rounded border-zinc-700 bg-zinc-900"
              />
              <span>
                Force re-audit already scanned sites during campaign batch
              </span>
            </label>
            <span className="text-zinc-500">
              Long Chrome runs stay open without client timeout
            </span>
          </div>
        )}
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

      {/* Audit Targets List */}
      {loading ? (
        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-10 flex items-center justify-center text-zinc-400 text-sm gap-2">
          <Loader2 className="w-4 h-4 animate-spin" />
          Loading audit targets...
        </div>
      ) : visibleListings.length === 0 ? (
        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-medium text-white">
            No websites match the current audit view
          </p>
          <p className="text-sm text-zinc-400 max-w-md mx-auto">
            {hasActiveFilters
              ? "Try resetting filters or disabling Audited Only to scan new targets."
              : "Discover or add listings with website URLs first."}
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
            <Link href="/dashboard/leads">
              <Button type="button" variant="primary">
                Go to Leads
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleListings.map((listing) => {
            const lh = listing.rawPayload?.lighthouse;
            const enrichment = listing.rawPayload?.enrichment;
            const snapshot = listing.rawPayload?.playwrightSnapshot;
            const shortlistMeta = getListingShortlist(listing);
            const shortlisted = isListingShortlisted(listing);
            const canSnapshotSingle = Boolean(listing.websiteUrl);
            const hasAudit = Boolean(lh);
            const hasAuditError = Boolean(lh?.error);
            const isAuditingThis = auditingListingId === listing.id;
            const isSnapshottingThis = snapshottingListingId === listing.id;
            const isSavingPsiThis =
              psiSubmitting && psiModalListing?.id === listing.id;
            const isSelected = selectedSet.has(listing.id);
            const selectionCapReached =
              !isSelected &&
              selectedListingIds.length >= MAX_OUTREACH_SELECTION;
            const feedback = feedbackById[listing.id];

            const effectiveEmail = listing.email || enrichment?.email || null;
            const effectivePhone = listing.phone || enrichment?.phone || null;

            return (
              <div
                key={listing.id}
                className={`bg-[#0d0d0d] border transition-colors rounded-xl p-5 space-y-4 ${
                  isSelected
                    ? "border-sky-600/80"
                    : "border-zinc-700 hover:border-zinc-600"
                }`}
              >
                <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      disabled={isAnyActionRunning || selectionCapReached}
                      onChange={() => toggleListingSelection(listing.id)}
                      aria-label={`Select ${listing.businessName} for outreach`}
                      className="mt-1 h-4 w-4 shrink-0 rounded border-zinc-600 bg-zinc-900 accent-sky-500 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                    />

                    <div className="space-y-2.5 min-w-0 flex-1">
                      {/* Title + Badges */}
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold text-white">
                          <Link
                            href={`/dashboard/audits/${listing.id}`}
                            className="hover:text-sky-400 transition-colors"
                          >
                            {listing.businessName}
                          </Link>
                        </h3>

                        {listing.campaign?.name && (
                          <span className="text-[11px] text-zinc-400 bg-zinc-900 border border-zinc-800 px-2.5 py-0.5 rounded-full">
                            {listing.campaign.name}
                          </span>
                        )}

                        {shortlisted && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full border bg-amber-950/60 text-amber-300 border-amber-700/60">
                            <Sparkles className="w-3 h-3" />
                            Shortlisted
                            {shortlistMeta?.categories?.length
                              ? ` (${shortlistMeta.categories.join(", ")})`
                              : ""}
                          </span>
                        )}

                        {snapshot && !snapshot.error && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full border bg-sky-950/60 text-sky-300 border-sky-700/60">
                            <Camera className="w-3 h-3" />
                            Snapshot Captured
                          </span>
                        )}

                        {!hasAudit ? (
                          <span className="text-[11px] text-zinc-400 bg-zinc-900 border border-zinc-700 px-2.5 py-0.5 rounded-full">
                            Not Audited Yet
                          </span>
                        ) : hasAuditError ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full border bg-red-950/60 text-red-300 border-red-700/60">
                            <AlertTriangle className="w-3 h-3" />
                            Audit Failed
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full border bg-emerald-950/60 text-emerald-300 border-emerald-700/60">
                            <CheckCircle2 className="w-3 h-3" />
                            Audited
                          </span>
                        )}
                      </div>

                      {/* Domain + Contact Meta */}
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
                            No website URL (cannot audit)
                          </span>
                        )}

                        {effectiveEmail && (
                          <span className="inline-flex items-center gap-1.5 text-zinc-400">
                            <Mail className="w-3.5 h-3.5 text-zinc-500" />
                            <span>{effectiveEmail}</span>
                          </span>
                        )}

                        {effectivePhone && (
                          <span className="inline-flex items-center gap-1.5 text-zinc-400">
                            <Phone className="w-3.5 h-3.5 text-zinc-500" />
                            <span>{effectivePhone}</span>
                          </span>
                        )}
                      </div>

                      {/* Lighthouse Category Scores or Error */}
                      {hasAudit && !hasAuditError && lh && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 max-w-2xl">
                          <div
                            className={`rounded-lg border px-3 py-2 ${getScoreClasses(
                              lh.performanceScore,
                            )}`}
                          >
                            <p className="text-[10px] uppercase tracking-wider opacity-80">
                              Performance
                            </p>
                            <p className="text-sm font-bold mt-0.5">
                              {formatScore(lh.performanceScore)}
                              <span className="text-[11px] font-normal opacity-75">
                                /100
                              </span>
                            </p>
                          </div>

                          <div
                            className={`rounded-lg border px-3 py-2 ${getScoreClasses(
                              lh.seoScore,
                            )}`}
                          >
                            <p className="text-[10px] uppercase tracking-wider opacity-80">
                              SEO
                            </p>
                            <p className="text-sm font-bold mt-0.5">
                              {formatScore(lh.seoScore)}
                              <span className="text-[11px] font-normal opacity-75">
                                /100
                              </span>
                            </p>
                          </div>

                          <div
                            className={`rounded-lg border px-3 py-2 ${getScoreClasses(
                              lh.accessibilityScore,
                            )}`}
                          >
                            <p className="text-[10px] uppercase tracking-wider opacity-80">
                              Accessibility
                            </p>
                            <p className="text-sm font-bold mt-0.5">
                              {formatScore(lh.accessibilityScore)}
                              <span className="text-[11px] font-normal opacity-75">
                                /100
                              </span>
                            </p>
                          </div>

                          <div
                            className={`rounded-lg border px-3 py-2 ${getScoreClasses(
                              lh.bestPracticesScore,
                            )}`}
                          >
                            <p className="text-[10px] uppercase tracking-wider opacity-80">
                              Best Practices
                            </p>
                            <p className="text-sm font-bold mt-0.5">
                              {formatScore(lh.bestPracticesScore)}
                              <span className="text-[11px] font-normal opacity-75">
                                /100
                              </span>
                            </p>
                          </div>
                        </div>
                      )}

                      {hasAuditError && lh?.error && (
                        <div className="text-xs text-red-300 bg-red-950/40 border border-red-800/60 rounded-lg px-3 py-2 max-w-2xl">
                          {lh.error}
                        </div>
                      )}

                      {/* Playwright Snapshot Summary */}
                      {snapshot && !snapshot.error && (
                        <div className="bg-zinc-950/80 border border-zinc-800 rounded-lg p-3 max-w-2xl space-y-1.5 text-xs text-zinc-300">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-medium text-sky-300">
                              Playwright Snapshot
                            </span>
                            <span className="text-[11px] text-zinc-400">
                              HTTP {snapshot.statusCode ?? "—"} ·{" "}
                              {snapshot.durationMs}ms
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-zinc-400">
                            <span>
                              Forms: {snapshot.contactSignals?.formCount ?? 0}
                            </span>
                            <span>
                              Broken imgs:{" "}
                              {snapshot.mediaAndLayout?.brokenImageCount ?? 0}
                            </span>
                            <span>
                              Overflow D:{" "}
                              {snapshot.mediaAndLayout
                                ?.desktopHorizontalOverflowPx ?? 0}
                              px / M:{" "}
                              {snapshot.mediaAndLayout
                                ?.mobileHorizontalOverflowPx ?? 0}
                              px
                            </span>
                            {snapshot.screenshots?.desktop?.objectKey && (
                              <span className="text-zinc-300">
                                Desktop PNG:{" "}
                                {snapshot.screenshots.desktop.objectKey}
                              </span>
                            )}
                            {snapshot.screenshots?.mobile?.objectKey && (
                              <span className="text-zinc-300">
                                Mobile PNG:{" "}
                                {snapshot.screenshots.mobile.objectKey}
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Single Audit, Manual PSI & Snapshot Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      variant={hasAudit ? "secondary" : "primary"}
                      disabled={isAnyActionRunning || !listing.websiteUrl}
                      onClick={() => void handleSingleAudit(listing)}
                    >
                      {isAuditingThis ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                          Running Audit...
                        </>
                      ) : hasAudit ? (
                        <>
                          <RotateCcw className="w-4 h-4 mr-1.5" />
                          Re-Audit
                        </>
                      ) : (
                        <>
                          <Gauge className="w-4 h-4 mr-1.5" />
                          Run Audit
                        </>
                      )}
                    </Button>

                    <Button
                      type="button"
                      variant="secondary"
                      disabled={isAnyActionRunning}
                      title="Inject manual PageSpeed Insights scores and recompute shortlisting"
                      onClick={() => openManualPsiModal(listing)}
                    >
                      {isSavingPsiThis ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                          Saving PSI...
                        </>
                      ) : (
                        <>
                          <FileText className="w-4 h-4 mr-1.5" />
                          Manual PSI
                        </>
                      )}
                    </Button>

                    <Button
                      type="button"
                      variant="secondary"
                      disabled={isAnyActionRunning || !canSnapshotSingle}
                      title={
                        !listing.websiteUrl
                          ? "Listing has no website URL"
                          : "Capture Playwright DOM snapshot & MinIO screenshots"
                      }
                      onClick={() => void handlePlaywrightSnapshot(listing)}
                    >
                      {isSnapshottingThis ? (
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
                {totalCount} {totalCount === 1 ? "listing" : "listings"})
              </p>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  disabled={currentPage <= 1 || loading || isAnyActionRunning}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  disabled={
                    currentPage >= totalPages || loading || isAnyActionRunning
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

      <ManualPsiModal
        isOpen={Boolean(psiModalListing)}
        listing={psiModalListing}
        submitting={psiSubmitting}
        error={psiError}
        onClose={closeManualPsiModal}
        onSubmit={handleManualPsiSubmit}
      />

      <OutreachDraftsModal
        isOpen={draftsModalOpen}
        onClose={() => setDraftsModalOpen(false)}
        drafts={drafts}
        onDraftsChange={setDrafts}
        smtpConfig={smtpConfig}
        onOpenSmtp={() => setSmtpModalOpen(true)}
      />

      <SmtpSettingsModal
        isOpen={smtpModalOpen}
        onClose={() => setSmtpModalOpen(false)}
        onSaved={(updated) => setSmtpConfig(updated)}
      />
    </div>
  );
}
