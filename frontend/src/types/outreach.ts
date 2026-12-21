export type OutreachDraftStatus = "DRAFT" | "SENT" | "FAILED" | "REPLIED";

export type FollowUpStatus = "PENDING" | "SENT" | "FAILED" | "CANCELLED";

export interface UserEmailConfiguration {
  id: string;
  fromName?: string | null;
  fromEmail: string;
  replyToEmail?: string | null;
  host: string;
  port: number;
  secure: boolean;
  username: string;
  hasSecret?: boolean;
  dailySendLimit: number;
  isVerified: boolean;
  lastVerifiedAt?: string | null;

  imapHost?: string | null;
  imapPort?: number | null;
  imapSecure?: boolean | null;
  imapUser?: string | null;
  hasImapSecret?: boolean;
  lastReplySyncAt?: string | null;
}

export interface UpsertUserEmailConfigurationPayload {
  fromName?: string;
  fromEmail: string;
  replyToEmail?: string;
  host: string;
  port: number;
  secure?: boolean;
  username: string;
  secret?: string;
  dailySendLimit?: number;
}

export interface VerifyEmailConfigurationResponse {
  verified: boolean;
  verifiedAt: string | null;
  message: string;
}

export interface OutreachDraftListingSummary {
  id: string;
  businessName: string;
  websiteUrl: string | null;
  normalizedDomain: string | null;
}

export interface OutreachDraftAuditSummary {
  keyFindings?: string[];
  primaryAngle?: string;
}

export interface OutreachDraft {
  id: string;
  userId: string;
  discoveredListingId: string;
  recipientEmail: string;
  recipientName: string | null;
  subject: string;
  body: string;
  auditSummary: OutreachDraftAuditSummary | null;
  status: OutreachDraftStatus;
  sentAt: string | null;
  messageId: string | null;
  errorMessage: string | null;
  createdAt: string;
  updatedAt: string;
  discoveredListing?: OutreachDraftListingSummary;
}

export interface GenerateOutreachDraftsPayload {
  listingIds: string[];
  tone?: string;
  customNote?: string;
}

export interface GenerateOutreachDraftsError {
  listingId: string;
  reason: string;
}

export interface GenerateOutreachDraftsResponse {
  generatedCount: number;
  drafts: OutreachDraft[];
  errors: GenerateOutreachDraftsError[];
}

export interface UpdateOutreachDraftPayload {
  recipientEmail?: string;
  recipientName?: string;
  subject?: string;
  body?: string;
  status?: "DRAFT" | "READY";
}

export interface SendOutreachDraftResultItem {
  draftId: string;
  status: OutreachDraftStatus;
  messageId?: string;
  errorMessage?: string;
}

export interface SendOutreachDraftsResponse {
  sentCount: number;
  failedCount: number;
  results: SendOutreachDraftResultItem[];
}

export interface OutreachFollowUp {
  id: string;
  outreachDraftId: string;
  discoveredListingId: string;
  stepNumber: number;
  subject: string;
  body: string;
  status: FollowUpStatus;
  scheduledAt: string | null;
  sentAt: string | null;
  errorMessage: string | null;
  createdAt: string;
}

export interface OutreachReply {
  id: string;
  outreachDraftId: string;
  discoveredListingId?: string;
  fromEmail: string;
  subject: string | null;
  bodyText: string;
  snippet?: string;
  messageId: string | null;
  inReplyTo?: string | null;
  receivedAt: string;
}

export interface ImapSyncResponse {
  syncedCount: number;
  matchedDraftIds?: string[];
  repliedDraftIds: string[];
  lastReplySyncAt: string;
}

export interface ImapConfigPayload {
  imapHost: string;
  imapPort: number;
  imapSecure: boolean;
  imapUser?: string;
  imapPassword?: string;
}

export interface GenerateFollowUpPayload {
  stepNumber?: number;
  delayDays?: number;
}

export interface SendFollowUpResponse {
  followUp: OutreachFollowUp;
  status: FollowUpStatus;
  messageId?: string | null;
  errorMessage?: string | null;
}

export interface CancelFollowUpResponse {
  followUp: OutreachFollowUp;
  cancelled: boolean;
}
