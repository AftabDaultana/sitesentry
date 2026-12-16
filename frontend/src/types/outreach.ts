export interface UserEmailConfiguration {
  id: string;
  userId: string;
  fromName: string | null;
  fromEmail: string;
  replyToEmail: string | null;
  host: string;
  port: number;
  secure: boolean;
  username: string;
  hasSecret: boolean;
  isVerified: boolean;
  lastVerifiedAt: string | null;
  dailySendLimit: number;
  createdAt: string;
  updatedAt: string;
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

export type OutreachDraftStatus = "DRAFT" | "READY" | "SENT" | "FAILED";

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
