"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Inbox,
  Loader2,
  Mail,
  RefreshCw,
  Search,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SmtpSettingsModal } from "@/components/outreach/SmtpSettingsModal";
import {
  outreachService,
  userEmailConfigService,
} from "@/services/outreach.service";
import type {
  ImapSyncResponse,
  OutreachDraft,
  OutreachFollowUp,
  OutreachReply,
  UserEmailConfiguration,
} from "@/types/outreach";
import { extractAxiosError } from "@/utils/api-error";

type InboxFilter = "REPLIED" | "SENT" | "ALL";

interface ThreadItem {
  draft: OutreachDraft;
  replies: OutreachReply[];
  latestActivityAt: string;
}

function formatPktDateTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return "—";
  return new Intl.DateTimeFormat("en-PK", {
    timeZone: "Asia/Karachi",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(parsed);
}

function getReplyBody(reply: OutreachReply): string {
  const body = reply.bodyText ?? reply.snippet ?? "";
  return body.trim() || "(No message body)";
}

function sortRepliesDesc(replies: OutreachReply[]): OutreachReply[] {
  return [...replies].sort(
    (a, b) =>
      new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime(),
  );
}

function isEditableFollowUp(status: string | null | undefined): boolean {
  const key = (status ?? "").toUpperCase();
  return key === "PENDING" || key === "DRAFT" || key === "READY";
}

function StatusBadge({ status }: { status: OutreachDraft["status"] }) {
  const styles: Record<OutreachDraft["status"], string> = {
    REPLIED: "bg-sky-950/70 text-sky-300 border-sky-700/70",
    SENT: "bg-emerald-950/60 text-emerald-300 border-emerald-700/60",
    FAILED: "bg-red-950/60 text-red-300 border-red-700/60",
    DRAFT: "bg-zinc-900 text-zinc-300 border-zinc-700",
  };

  return (
    <span
      className={`text-[10px] font-medium px-2 py-0.5 rounded-full border shrink-0 ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function FollowUpStatusBadge({ status }: { status: string }) {
  const key = (status ?? "").toUpperCase();
  const styles: Record<string, string> = {
    PENDING: "bg-amber-950/60 text-amber-300 border-amber-700/60",
    DRAFT: "bg-amber-950/60 text-amber-300 border-amber-700/60",
    READY: "bg-amber-950/60 text-amber-300 border-amber-700/60",
    SENT: "bg-emerald-950/60 text-emerald-300 border-emerald-700/60",
    FAILED: "bg-red-950/60 text-red-300 border-red-700/60",
    CANCELLED: "bg-zinc-900 text-zinc-400 border-zinc-700",
  };

  return (
    <span
      className={`text-[10px] font-medium px-2 py-0.5 rounded-full border shrink-0 ${
        styles[key] ?? "bg-zinc-900 text-zinc-300 border-zinc-700"
      }`}
    >
      {key || "UNKNOWN"}
    </span>
  );
}

export function InboxView() {
  const [drafts, setDrafts] = useState<OutreachDraft[]>([]);
  const [repliesByDraftId, setRepliesByDraftId] = useState<
    Record<string, OutreachReply[]>
  >({});
  const [followUpsByDraftId, setFollowUpsByDraftId] = useState<
    Record<string, OutreachFollowUp[]>
  >({});
  const [selectedDraftId, setSelectedDraftId] = useState<string | null>(null);

  const [filter, setFilter] = useState<InboxFilter>("REPLIED");
  const [search, setSearch] = useState("");

  const [smtpConfig, setSmtpConfig] = useState<UserEmailConfiguration | null>(
    null,
  );
  const [smtpModalOpen, setSmtpModalOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [loadingThreadReplies, setLoadingThreadReplies] = useState(false);
  const [loadingFollowUps, setLoadingFollowUps] = useState(false);
  const [generatingFollowUp, setGeneratingFollowUp] = useState(false);
  const [busyFollowUpId, setBusyFollowUpId] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [syncBanner, setSyncBanner] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const loadRepliesForDrafts = useCallback(async (items: OutreachDraft[]) => {
    const candidates = items.filter(
      (d) => d.status === "REPLIED" || d.status === "SENT",
    );
    if (candidates.length === 0) {
      setRepliesByDraftId({});
      return;
    }

    const entries = await Promise.all(
      candidates.map(async (draft) => {
        try {
          const replies = await outreachService.listReplies(draft.id);
          return [
            draft.id,
            Array.isArray(replies) ? sortRepliesDesc(replies) : [],
          ] as const;
        } catch {
          return [draft.id, []] as const;
        }
      }),
    );

    setRepliesByDraftId(Object.fromEntries(entries));
  }, []);

  const fetchInbox = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [config, allDrafts] = await Promise.all([
        userEmailConfigService.getMine(),
        outreachService.listDrafts(),
      ]);

      setSmtpConfig(config);
      const list = Array.isArray(allDrafts) ? allDrafts : [];
      setDrafts(list);
      await loadRepliesForDrafts(list);
    } catch (err) {
      setError(extractAxiosError(err, "Failed to load outreach inbox."));
    } finally {
      setLoading(false);
    }
  }, [loadRepliesForDrafts]);

  useEffect(() => {
    void fetchInbox();
  }, [fetchInbox]);

  const threads = useMemo<ThreadItem[]>(() => {
    return drafts
      .filter((d) => d.status !== "DRAFT")
      .map((draft) => {
        const replies = sortRepliesDesc(repliesByDraftId[draft.id] ?? []);
        const latestReplyAt = replies[0]?.receivedAt;
        const latestActivityAt =
          latestReplyAt || draft.sentAt || draft.updatedAt || draft.createdAt;
        return { draft, replies, latestActivityAt };
      })
      .sort(
        (a, b) =>
          new Date(b.latestActivityAt).getTime() -
          new Date(a.latestActivityAt).getTime(),
      );
  }, [drafts, repliesByDraftId]);

  const filteredThreads = useMemo(() => {
    const q = search.trim().toLowerCase();
    return threads.filter(({ draft, replies }) => {
      if (filter === "REPLIED" && draft.status !== "REPLIED") return false;
      if (filter === "SENT" && draft.status !== "SENT") return false;
      if (!q) return true;

      const haystack = [
        draft.discoveredListing?.businessName,
        draft.discoveredListing?.normalizedDomain,
        draft.recipientEmail,
        draft.subject,
        ...replies.map(
          (r) => `${r.fromEmail} ${r.subject ?? ""} ${getReplyBody(r)}`,
        ),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [threads, filter, search]);

  useEffect(() => {
    if (filteredThreads.length === 0) {
      setSelectedDraftId(null);
      return;
    }
    if (!filteredThreads.some((t) => t.draft.id === selectedDraftId)) {
      setSelectedDraftId(filteredThreads[0].draft.id);
    }
  }, [filteredThreads, selectedDraftId]);

  const activeThread = useMemo(
    () =>
      filteredThreads.find((t) => t.draft.id === selectedDraftId) ??
      filteredThreads[0] ??
      null,
    [filteredThreads, selectedDraftId],
  );

  useEffect(() => {
    if (!activeThread) return;
    const draftId = activeThread.draft.id;
    let mounted = true;
    setLoadingThreadReplies(true);
    setLoadingFollowUps(true);

    void (async () => {
      try {
        const [freshReplies, freshFollowUps] = await Promise.all([
          outreachService.listReplies(draftId),
          outreachService.listFollowUps(draftId),
        ]);
        if (!mounted) return;
        setRepliesByDraftId((prev) => ({
          ...prev,
          [draftId]: Array.isArray(freshReplies)
            ? sortRepliesDesc(freshReplies)
            : [],
        }));
        setFollowUpsByDraftId((prev) => ({
          ...prev,
          [draftId]: Array.isArray(freshFollowUps) ? freshFollowUps : [],
        }));
      } catch {
        // Keep existing cached replies and follow-ups
      } finally {
        if (mounted) {
          setLoadingThreadReplies(false);
          setLoadingFollowUps(false);
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, [activeThread?.draft.id]);

  const activeFollowUps = useMemo(
    () =>
      activeThread ? (followUpsByDraftId[activeThread.draft.id] ?? []) : [],
    [activeThread, followUpsByDraftId],
  );

  const hasPendingFollowUp = useMemo(
    () => activeFollowUps.some((f) => isEditableFollowUp(f.status)),
    [activeFollowUps],
  );

  const handleGenerateFollowUp = async () => {
    if (!activeThread || activeThread.draft.status === "REPLIED") return;
    const draftId = activeThread.draft.id;
    const isRegenerating = hasPendingFollowUp;
    setGeneratingFollowUp(true);
    setSyncBanner(null);
    try {
      await outreachService.generateFollowUp(draftId, {
        stepNumber: activeFollowUps.length + 1,
      });
      const freshFollowUps = await outreachService.listFollowUps(draftId);
      setFollowUpsByDraftId((prev) => ({
        ...prev,
        [draftId]: Array.isArray(freshFollowUps) ? freshFollowUps : [],
      }));
      setSyncBanner({
        type: "success",
        message: isRegenerating
          ? "Follow-up draft regenerated."
          : "Follow-up draft generated.",
      });
    } catch (err) {
      setSyncBanner({
        type: "error",
        message: extractAxiosError(err, "Failed to generate follow-up."),
      });
    } finally {
      setGeneratingFollowUp(false);
    }
  };

  const handleSendFollowUp = async (followUpId: string) => {
    if (!activeThread || activeThread.draft.status === "REPLIED") return;
    const draftId = activeThread.draft.id;
    setBusyFollowUpId(followUpId);
    setSyncBanner(null);
    try {
      const res = await outreachService.sendFollowUp(followUpId);
      const item = res.results?.[0];
      const freshFollowUps = await outreachService.listFollowUps(draftId);
      setFollowUpsByDraftId((prev) => ({
        ...prev,
        [draftId]: Array.isArray(freshFollowUps) ? freshFollowUps : [],
      }));

      if (res.sentCount > 0 || item?.status === "SENT") {
        setSyncBanner({
          type: "success",
          message: "Follow-up email sent successfully.",
        });
      } else {
        setSyncBanner({
          type: "error",
          message: item?.errorMessage || "Follow-up failed to send.",
        });
      }
    } catch (err) {
      setSyncBanner({
        type: "error",
        message: extractAxiosError(err, "Failed to send follow-up."),
      });
    } finally {
      setBusyFollowUpId(null);
    }
  };

  const handleCancelFollowUp = async (followUpId: string) => {
    if (!activeThread) return;
    const draftId = activeThread.draft.id;
    setBusyFollowUpId(followUpId);
    setSyncBanner(null);
    try {
      await outreachService.deleteFollowUp(followUpId);
      setFollowUpsByDraftId((prev) => ({
        ...prev,
        [draftId]: (prev[draftId] ?? []).filter((f) => f.id !== followUpId),
      }));
      setSyncBanner({
        type: "success",
        message: "Follow-up draft removed.",
      });
    } catch (err) {
      setSyncBanner({
        type: "error",
        message: extractAxiosError(err, "Failed to remove follow-up draft."),
      });
    } finally {
      setBusyFollowUpId(null);
    }
  };

  const handleSyncReplies = async () => {
    setSyncing(true);
    setSyncBanner(null);
    try {
      const result: ImapSyncResponse = await outreachService.syncReplies();
      const repliedIds = result.repliedDraftIds ?? result.matchedDraftIds ?? [];

      setSmtpConfig((prev) =>
        prev
          ? {
              ...prev,
              lastReplySyncAt: result.lastReplySyncAt ?? prev.lastReplySyncAt,
            }
          : prev,
      );
      await fetchInbox();
      if (repliedIds.length > 0) {
        setSelectedDraftId(repliedIds[0]);
        setFilter("REPLIED");
      }
      setSyncBanner({
        type: "success",
        message: `Synced ${result.syncedCount} inbound ${
          result.syncedCount === 1 ? "reply" : "replies"
        } · ${repliedIds.length} thread(s) marked REPLIED.`,
      });
    } catch (err) {
      setSyncBanner({
        type: "error",
        message: extractAxiosError(err, "IMAP reply sync failed."),
      });
    } finally {
      setSyncing(false);
    }
  };

  const repliedCount = threads.filter(
    (t) => t.draft.status === "REPLIED",
  ).length;
  const sentCount = threads.filter((t) => t.draft.status === "SENT").length;
  const imapConfigured = Boolean(smtpConfig?.imapHost);

  return (
    <div className="space-y-5">
      {/* Header */}
      <section className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Inbox className="w-5 h-5 text-sky-400" />
            <h1 className="text-xl font-semibold text-white">Outreach Inbox</h1>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Monitor inbound lead replies, confirm REPLIED lockouts before
            enabling follow-ups, and run IMAP sync.
            {smtpConfig?.lastReplySyncAt && (
              <span className="text-zinc-300 ml-2">
                Last sync: {formatPktDateTime(smtpConfig.lastReplySyncAt)} PKT
              </span>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="secondary"
            disabled={loading || syncing}
            onClick={() => void fetchInbox()}
          >
            <RefreshCw
              className={`w-4 h-4 mr-1.5 ${loading ? "animate-spin" : ""}`}
            />
            Reload
          </Button>

          <Button
            type="button"
            variant="secondary"
            disabled={syncing}
            onClick={() => setSmtpModalOpen(true)}
          >
            <Settings className="w-4 h-4 mr-1.5" />
            IMAP / SMTP
          </Button>

          <Button
            type="button"
            variant="primary"
            disabled={syncing || !imapConfigured}
            title={
              imapConfigured
                ? "Poll IMAP inbox for new lead replies"
                : "Configure IMAP host in SMTP / IMAP settings first"
            }
            onClick={() => void handleSyncReplies()}
          >
            {syncing ? (
              <>
                <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                Syncing...
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 mr-1.5" />
                Sync Replies
              </>
            )}
          </Button>
        </div>
      </section>

      {!imapConfigured && !loading && (
        <div className="bg-amber-950/35 border border-amber-800/70 text-amber-200 text-xs rounded-xl px-4 py-3 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            IMAP host is not configured yet. Add it in IMAP / SMTP settings to
            poll inbound replies automatically.
          </span>
          <button
            type="button"
            onClick={() => setSmtpModalOpen(true)}
            className="underline underline-offset-2 font-medium hover:text-white shrink-0"
          >
            Configure IMAP
          </button>
        </div>
      )}

      {syncBanner && (
        <div
          className={`text-xs rounded-xl px-4 py-3 border flex items-center justify-between gap-3 ${
            syncBanner.type === "success"
              ? "bg-emerald-950/40 border-emerald-800/70 text-emerald-300"
              : "bg-red-950/40 border-red-800/70 text-red-300"
          }`}
        >
          <span>{syncBanner.message}</span>
          <button
            type="button"
            onClick={() => setSyncBanner(null)}
            className="underline underline-offset-2 text-[11px]"
          >
            Dismiss
          </button>
        </div>
      )}

      {error && (
        <div className="bg-red-950/50 border border-red-800 text-red-300 text-sm rounded-xl p-4 flex items-center justify-between gap-4">
          <span>{error}</span>
          <Button
            type="button"
            variant="secondary"
            onClick={() => void fetchInbox()}
          >
            Retry
          </Button>
        </div>
      )}

      {/* Two-Pane Inbox */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-135">
        {/* Left Thread List */}
        <div className="lg:col-span-5 bg-[#0d0d0d] border border-zinc-700 rounded-xl flex flex-col overflow-hidden">
          <div className="p-3.5 border-b border-zinc-800 space-y-3">
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: "REPLIED", label: `Replied (${repliedCount})` },
                  { id: "SENT", label: `Sent (${sentCount})` },
                  { id: "ALL", label: `All (${threads.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    filter === tab.id
                      ? "bg-zinc-800 border-zinc-600 text-white"
                      : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by business, email, subject, or reply..."
                className="w-full h-9 bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none rounded-lg pl-8 pr-3 text-xs text-white placeholder:text-zinc-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-zinc-800/80">
            {loading ? (
              <div className="p-8 flex items-center justify-center gap-2 text-xs text-zinc-400">
                <Loader2 className="w-4 h-4 animate-spin" />
                Loading threads...
              </div>
            ) : filteredThreads.length === 0 ? (
              <div className="p-8 text-center text-xs text-zinc-400">
                No outreach threads match this filter.
              </div>
            ) : (
              filteredThreads.map(({ draft, replies, latestActivityAt }) => {
                const isSelected = activeThread?.draft.id === draft.id;
                const latestReply = replies[0];

                return (
                  <button
                    key={draft.id}
                    type="button"
                    onClick={() => setSelectedDraftId(draft.id)}
                    className={`w-full text-left p-3.5 transition-colors space-y-1 ${
                      isSelected ? "bg-zinc-900" : "hover:bg-zinc-950/80"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white truncate">
                        {draft.discoveredListing?.businessName ||
                          draft.recipientEmail}
                      </span>
                      <StatusBadge status={draft.status} />
                    </div>
                    <p className="text-[11px] text-zinc-400 truncate">
                      {draft.subject}
                    </p>
                    <p className="text-[11px] text-zinc-500 truncate">
                      {latestReply
                        ? `Reply: ${getReplyBody(latestReply)}`
                        : draft.recipientEmail}
                    </p>
                    <p className="text-[10px] text-zinc-500">
                      {formatPktDateTime(latestActivityAt)} PKT
                    </p>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Conversation Pane */}
        <div className="lg:col-span-7 bg-[#0d0d0d] border border-zinc-700 rounded-xl p-5 flex flex-col">
          {!activeThread ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-zinc-400 text-sm gap-2">
              <Mail className="w-6 h-6 text-zinc-600" />
              <p>
                Select a sent or replied thread to inspect the conversation.
              </p>
            </div>
          ) : (
            <div className="space-y-5 flex-1 overflow-y-auto">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-800 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-semibold text-white">
                      {activeThread.draft.discoveredListing?.businessName ||
                        activeThread.draft.recipientEmail}
                    </h2>
                    <StatusBadge status={activeThread.draft.status} />
                  </div>
                  <p className="text-xs text-zinc-400">
                    To: {activeThread.draft.recipientEmail} · Subject:{" "}
                    <span className="text-zinc-200">
                      {activeThread.draft.subject}
                    </span>
                  </p>
                </div>

                <Link
                  href={`/dashboard/audits/${activeThread.draft.discoveredListingId}`}
                  className="inline-flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 underline underline-offset-2"
                >
                  Open Audit
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>

              {activeThread.draft.status === "REPLIED" && (
                <div className="bg-sky-950/35 border border-sky-800/70 text-sky-200 text-xs rounded-lg px-3.5 py-2.5 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-sky-400" />
                  Follow-ups are automatically locked for this lead because an
                  inbound reply was matched.
                </div>
              )}

              {/* Inbound Replies */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Inbound Replies ({activeThread.replies.length})
                  </h3>
                  {loadingThreadReplies && (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-zinc-400" />
                  )}
                </div>

                {activeThread.replies.length === 0 ? (
                  <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 text-xs text-zinc-400">
                    No inbound replies recorded for this thread yet.
                  </div>
                ) : (
                  activeThread.replies.map((reply) => (
                    <div
                      key={reply.id}
                      className="bg-sky-950/20 border border-sky-800/50 rounded-lg p-4 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-sky-200">
                          {reply.fromEmail}
                        </span>
                        <span className="text-[11px] text-zinc-400">
                          {formatPktDateTime(reply.receivedAt)} PKT
                        </span>
                      </div>
                      <p className="text-xs font-medium text-white">
                        {reply.subject ?? "(No subject)"}
                      </p>
                      <p className="text-xs text-zinc-300 whitespace-pre-wrap leading-relaxed">
                        {getReplyBody(reply)}
                      </p>
                    </div>
                  ))
                )}
              </div>

              {/* Original Sent Pitch */}
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Original Outreach Pitch
                </h3>
                <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 text-xs text-zinc-300 whitespace-pre-wrap leading-relaxed">
                  {activeThread.draft.body}
                </div>
              </div>

              {/* Follow-Ups */}
              <div className="space-y-2.5 pt-2 border-t border-zinc-800">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Follow-Ups ({activeFollowUps.length})
                    </h3>
                    {loadingFollowUps && (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-zinc-400" />
                    )}
                  </div>

                  <Button
                    type="button"
                    variant="secondary"
                    disabled={
                      activeThread.draft.status === "REPLIED" ||
                      generatingFollowUp
                    }
                    onClick={() => void handleGenerateFollowUp()}
                  >
                    {generatingFollowUp ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                        {hasPendingFollowUp
                          ? "Regenerating..."
                          : "Generating..."}
                      </>
                    ) : hasPendingFollowUp ? (
                      "Regenerate Follow-Up"
                    ) : (
                      "Generate Follow-Up"
                    )}
                  </Button>
                </div>

                {activeFollowUps.length === 0 ? (
                  <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 text-xs text-zinc-400">
                    No follow-ups generated for this draft yet.
                  </div>
                ) : (
                  activeFollowUps.map((followUp) => {
                    const isPending = isEditableFollowUp(followUp.status);
                    const isBusy = busyFollowUpId === followUp.id;
                    const isLocked = activeThread.draft.status === "REPLIED";

                    return (
                      <div
                        key={followUp.id}
                        className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-white">
                            Step #{followUp.stepNumber}: {followUp.subject}
                          </span>
                          <FollowUpStatusBadge status={followUp.status} />
                        </div>

                        <p className="text-xs text-zinc-300 whitespace-pre-wrap leading-relaxed">
                          {followUp.body}
                        </p>

                        {followUp.errorMessage && (
                          <p className="text-[11px] text-red-400">
                            {followUp.errorMessage}
                          </p>
                        )}

                        {followUp.sentAt && (
                          <p className="text-[10px] text-zinc-500">
                            Sent: {formatPktDateTime(followUp.sentAt)} PKT
                          </p>
                        )}

                        {isPending && (
                          <div className="flex items-center gap-2 pt-1">
                            <Button
                              type="button"
                              variant="primary"
                              disabled={isLocked || isBusy}
                              onClick={() =>
                                void handleSendFollowUp(followUp.id)
                              }
                            >
                              {isBusy ? "Sending..." : "Send Now"}
                            </Button>
                            <Button
                              type="button"
                              variant="secondary"
                              disabled={isBusy}
                              onClick={() =>
                                void handleCancelFollowUp(followUp.id)
                              }
                            >
                              Cancel
                            </Button>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <SmtpSettingsModal
        isOpen={smtpModalOpen}
        onClose={() => setSmtpModalOpen(false)}
        onSaved={(updated) => setSmtpConfig(updated)}
      />
    </div>
  );
}
