"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Inbox,
  Loader2,
  Mail,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { userEmailConfigService } from "@/services/outreach.service";
import type { UserEmailConfiguration } from "@/types/outreach";
import { extractAxiosError } from "@/utils/api-error";

interface SmtpSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved?: (config: UserEmailConfiguration | null) => void;
}

function formatSyncTimestamp(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat("en-PK", {
    timeZone: "Asia/Karachi",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(parsed);
}

export function SmtpSettingsModal({
  isOpen,
  onClose,
  onSaved,
}: SmtpSettingsModalProps) {
  const [config, setConfig] = useState<UserEmailConfiguration | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);
  const [savingImap, setSavingImap] = useState<boolean>(false);
  const [verifying, setVerifying] = useState<boolean>(false);
  const [deleting, setDeleting] = useState<boolean>(false);

  const [fromName, setFromName] = useState("");
  const [fromEmail, setFromEmail] = useState("");
  const [replyToEmail, setReplyToEmail] = useState("");
  const [host, setHost] = useState("");
  const [secure, setSecure] = useState(false);
  const [username, setUsername] = useState("");
  const [secret, setSecret] = useState("");
  const [dailySendLimit, setDailySendLimit] = useState("30");

  const [imapHost, setImapHost] = useState("");
  const [imapPort, setImapPort] = useState("993");
  const [imapSecure, setImapSecure] = useState(true);
  const [imapUser, setImapUser] = useState("");
  const [imapPassword, setImapPassword] = useState("");

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const resolvedPort = secure ? 465 : 587;

  const resetFormFields = (existing: UserEmailConfiguration | null) => {
    if (existing) {
      setFromName(existing.fromName ?? "");
      setFromEmail(existing.fromEmail);
      setReplyToEmail(existing.replyToEmail ?? "");
      setHost(existing.host);
      setSecure(
        existing.port === 465
          ? true
          : existing.port === 587
            ? false
            : existing.secure,
      );
      setUsername(existing.username);
      setSecret("");
      setDailySendLimit(String(existing.dailySendLimit));

      setImapHost(existing.imapHost ?? "");
      setImapPort(String(existing.imapPort ?? 993));
      setImapSecure(existing.imapSecure ?? true);
      setImapUser(existing.imapUser ?? "");
      setImapPassword("");
    } else {
      setFromName("");
      setFromEmail("");
      setReplyToEmail("");
      setHost("");
      setSecure(false);
      setUsername("");
      setSecret("");
      setDailySendLimit("30");

      setImapHost("");
      setImapPort("993");
      setImapSecure(true);
      setImapUser("");
      setImapPassword("");
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    let mounted = true;
    setLoading(true);
    setFeedback(null);

    void (async () => {
      try {
        const existing = await userEmailConfigService.getMine();
        if (!mounted) return;
        setConfig(existing);
        resetFormFields(existing);
      } catch (error) {
        if (mounted) {
          setFeedback({
            type: "error",
            message: extractAxiosError(
              error,
              "Failed to load SMTP configuration.",
            ),
          });
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const isBusy = loading || saving || savingImap || verifying || deleting;
  const formattedLastSync = formatSyncTimestamp(config?.lastReplySyncAt);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    const parsedLimit = Number(dailySendLimit);

    if (!config && !secret.trim()) {
      setFeedback({
        type: "error",
        message: "SMTP password or app password is required.",
      });
      return;
    }

    setSaving(true);
    try {
      const saved = await userEmailConfigService.upsertMine({
        ...(fromName.trim() ? { fromName: fromName.trim() } : {}),
        fromEmail: fromEmail.trim(),
        ...(replyToEmail.trim() ? { replyToEmail: replyToEmail.trim() } : {}),
        host: host.trim(),
        port: resolvedPort,
        secure,
        username: username.trim(),
        ...(secret.trim() ? { secret: secret.trim() } : {}),
        ...(Number.isInteger(parsedLimit) && parsedLimit >= 1
          ? { dailySendLimit: parsedLimit }
          : {}),
      });

      setConfig(saved);
      setSecret("");
      onSaved?.(saved);
      setFeedback({
        type: "success",
        message: saved.isVerified
          ? "SMTP settings saved."
          : "SMTP settings saved. Click Verify Connection to test credentials.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: extractAxiosError(error, "Failed to save SMTP settings."),
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveImap = async () => {
    setFeedback(null);

    const parsedImapPort = Number(imapPort);
    if (!imapHost.trim()) {
      setFeedback({
        type: "error",
        message: "IMAP host is required to enable reply polling.",
      });
      return;
    }
    if (
      !Number.isInteger(parsedImapPort) ||
      parsedImapPort < 1 ||
      parsedImapPort > 65535
    ) {
      setFeedback({
        type: "error",
        message: "IMAP port must be a valid port between 1 and 65535.",
      });
      return;
    }

    setSavingImap(true);
    try {
      const updated = await userEmailConfigService.updateImap({
        imapHost: imapHost.trim(),
        imapPort: parsedImapPort,
        imapSecure,
        ...(imapUser.trim() ? { imapUser: imapUser.trim() } : {}),
        ...(imapPassword.trim() ? { imapPassword: imapPassword.trim() } : {}),
      });

      setConfig(updated);
      setImapPassword("");
      onSaved?.(updated);
      setFeedback({
        type: "success",
        message: "IMAP reply-sync settings saved.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: extractAxiosError(error, "Failed to save IMAP settings."),
      });
    } finally {
      setSavingImap(false);
    }
  };

  const handleVerify = async () => {
    setFeedback(null);
    setVerifying(true);
    try {
      const res = await userEmailConfigService.verifyMine();
      setConfig((prev) =>
        prev
          ? {
              ...prev,
              isVerified: res.verified,
              lastVerifiedAt: res.verifiedAt,
            }
          : prev,
      );
      setFeedback({
        type: res.verified ? "success" : "error",
        message: res.message,
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: extractAxiosError(error, "SMTP verification failed."),
      });
    } finally {
      setVerifying(false);
    }
  };

  const handleDelete = async () => {
    setFeedback(null);
    setDeleting(true);
    try {
      await userEmailConfigService.removeMine();
      setConfig(null);
      resetFormFields(null);
      onSaved?.(null);
      setFeedback({
        type: "success",
        message: "SMTP configuration removed.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: extractAxiosError(error, "Failed to remove SMTP settings."),
      });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="smtp-modal-title"
    >
      <div className="w-full max-w-2xl bg-[#0d0d0d] border border-zinc-700 rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Mail className="w-5 h-5 text-zinc-300" />
            <div>
              <h2
                id="smtp-modal-title"
                className="text-base font-semibold text-white"
              >
                SMTP & IMAP Email Configuration
              </h2>
              <p className="text-xs text-zinc-400">
                Configure outbound SMTP sending and inbound IMAP reply polling.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {config && (
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full border ${
                  config.isVerified
                    ? "bg-emerald-950/60 text-emerald-300 border-emerald-700/60"
                    : "bg-amber-950/60 text-amber-300 border-amber-700/60"
                }`}
              >
                {config.isVerified ? (
                  <>
                    <CheckCircle2 className="w-3 h-3" />
                    Verified
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3 h-3" />
                    Unverified
                  </>
                )}
              </span>
            )}

            <button
              type="button"
              onClick={onClose}
              disabled={isBusy}
              aria-label="Close SMTP settings modal"
              className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-900 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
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

          {loading ? (
            <div className="py-10 flex items-center justify-center gap-2 text-sm text-zinc-400">
              <Loader2 className="w-4 h-4 animate-spin" />
              Loading email configuration...
            </div>
          ) : (
            <div className="space-y-6">
              <form
                id="smtp-settings-form"
                onSubmit={handleSave}
                className="space-y-4"
              >
                {/* Sender Identity */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      From Name
                    </label>
                    <input
                      type="text"
                      value={fromName}
                      onChange={(e) => setFromName(e.target.value)}
                      placeholder="Aftab from A.F Tech Hub"
                      className="w-full h-9.5 bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      From Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={fromEmail}
                      onChange={(e) => setFromEmail(e.target.value)}
                      placeholder="outreach@aftechhub.com"
                      className="w-full h-9.5 bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Reply-To Email
                    </label>
                    <input
                      type="email"
                      value={replyToEmail}
                      onChange={(e) => setReplyToEmail(e.target.value)}
                      placeholder="hello@aftechhub.com"
                      className="w-full h-9.5 bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Daily Send Limit
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={500}
                      value={dailySendLimit}
                      onChange={(e) => setDailySendLimit(e.target.value)}
                      className="w-full h-9.5 bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>
                </div>

                {/* SMTP Server */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 pt-1">
                  <div className="sm:col-span-7">
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      SMTP Host <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={host}
                      onChange={(e) => setHost(e.target.value)}
                      placeholder="smtp.hostinger.com"
                      className="w-full h-9.5 bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>

                  <div className="sm:col-span-5">
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Security / Port
                    </label>
                    <label className="w-full h-9.5 bg-zinc-950 border border-zinc-700 rounded-lg px-3 flex items-center justify-between gap-2 text-xs text-zinc-300 cursor-pointer select-none">
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={secure}
                          onChange={(e) => setSecure(e.target.checked)}
                          className="rounded border-zinc-700 bg-zinc-900"
                        />
                        <span>SSL/TLS</span>
                      </span>
                      <span className="text-zinc-400 font-mono">
                        Port {resolvedPort}
                      </span>
                    </label>
                  </div>
                </div>

                {/* SMTP Credentials */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      SMTP Username <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="outreach@aftechhub.com"
                      className="w-full h-9.5 bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      {config?.hasSecret
                        ? "New Password / App Password (optional)"
                        : "Password / App Password"}{" "}
                      {!config?.hasSecret && (
                        <span className="text-red-400">*</span>
                      )}
                    </label>
                    <input
                      type="password"
                      required={!config?.hasSecret}
                      value={secret}
                      onChange={(e) => setSecret(e.target.value)}
                      placeholder={
                        config?.hasSecret
                          ? "•••••••••••••••• (leave blank to keep)"
                          : "Enter SMTP password"
                      }
                      className="w-full h-9.5 bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>
                </div>
              </form>

              {/* IMAP Reply-Sync Section */}
              <div className="border-t border-zinc-800 pt-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Inbox className="w-4 h-4 text-sky-400" />
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        IMAP Reply Polling
                      </h3>
                      <p className="text-xs text-zinc-400">
                        Syncs inbound replies to mark drafts REPLIED and pause
                        follow-ups.
                      </p>
                    </div>
                  </div>
                  {formattedLastSync && (
                    <span className="text-[11px] text-zinc-400">
                      Last synced: {formattedLastSync} PKT
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                  <div className="sm:col-span-6">
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      IMAP Host
                    </label>
                    <input
                      type="text"
                      value={imapHost}
                      onChange={(e) => setImapHost(e.target.value)}
                      placeholder="imap.hostinger.com"
                      className="w-full h-9.5 bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      IMAP Port
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={65535}
                      value={imapPort}
                      onChange={(e) => setImapPort(e.target.value)}
                      className="w-full h-9.5 bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      TLS
                    </label>
                    <label className="w-full h-9.5 bg-zinc-950 border border-zinc-700 rounded-lg px-3 flex items-center gap-2 text-xs text-zinc-300 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={imapSecure}
                        onChange={(e) => setImapSecure(e.target.checked)}
                        className="rounded border-zinc-700 bg-zinc-900"
                      />
                      <span>IMAP SSL/TLS</span>
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      IMAP Username Override (optional)
                    </label>
                    <input
                      type="text"
                      value={imapUser}
                      onChange={(e) => setImapUser(e.target.value)}
                      placeholder={username || "Defaults to SMTP username"}
                      className="w-full h-9.5 bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      IMAP Password Override (optional)
                    </label>
                    <input
                      type="password"
                      value={imapPassword}
                      onChange={(e) => setImapPassword(e.target.value)}
                      placeholder="Leave blank to reuse SMTP secret"
                      className="w-full h-9.5 bg-zinc-950 border border-zinc-700 focus:border-zinc-500 focus:outline-none rounded-lg px-3 text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={isBusy || !config}
                    title={
                      !config
                        ? "Save SMTP settings first to initialize the email config record"
                        : "Save IMAP reply-sync settings"
                    }
                    onClick={() => void handleSaveImap()}
                    className="w-auto! whitespace-nowrap px-4"
                  >
                    {savingImap ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                        Saving IMAP...
                      </>
                    ) : (
                      <>
                        <Inbox className="w-4 h-4 mr-1.5" />
                        Save IMAP Settings
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {config && (
              <>
                <Button
                  type="button"
                  variant="secondary"
                  disabled={isBusy}
                  onClick={() => void handleVerify()}
                  className="w-auto! whitespace-nowrap px-4"
                >
                  {verifying ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4 mr-1.5" />
                      Verify Connection
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="secondary"
                  disabled={isBusy}
                  onClick={() => void handleDelete()}
                  title="Remove saved SMTP configuration"
                  className="w-auto! px-3 shrink-0"
                >
                  {deleting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4 text-red-400" />
                  )}
                </Button>
              </>
            )}
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <Button
              type="button"
              variant="secondary"
              disabled={isBusy}
              onClick={onClose}
              className="w-auto! whitespace-nowrap px-4"
            >
              Close
            </Button>
            <Button
              type="submit"
              form="smtp-settings-form"
              variant="primary"
              disabled={isBusy}
              className="w-auto! whitespace-nowrap px-5"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save SMTP Settings"
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
