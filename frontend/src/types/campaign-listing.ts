import type { PaginationMeta, PaginationQueryParams } from "@/utils/pagination";

export type DiscoverySourceType =
  | "SEARCH_ENGINE"
  | "BUSINESS_DIRECTORY"
  | "MANUAL";

export type CampaignStatus = "DRAFT" | "RUNNING" | "COMPLETED" | "FAILED";

export interface EnrichmentSummary {
  email: string | null;
  phone: string | null;
  pageTitle: string | null;
  hasHttps: boolean;
  hasViewport: boolean;
  hasMetaDescription: boolean;
  hasForm: boolean;
  checkedContactPage: boolean;
  shortlistCandidate: boolean;
}

export interface LighthouseAuditSummary {
  auditedAt: string;
  finalUrl: string | null;
  performanceScore: number | null;
  accessibilityScore: number | null;
  bestPracticesScore: number | null;
  seoScore: number | null;
  firstContentfulPaintMs: number | null;
  largestContentfulPaintMs: number | null;
  cumulativeLayoutShift: number | null;
  totalBlockingTimeMs: number | null;
  error?: string;
}

export interface ListingRawPayload {
  enrichment?: EnrichmentSummary;
  lighthouse?: LighthouseAuditSummary;
  [key: string]: unknown;
}

export interface DiscoveryCampaign {
  id: string;
  organizationId: string;
  name: string;
  query: string;
  location: string | null;
  niche: string | null;
  maxResults: number;
  status?: CampaignStatus;
  createdAt: string;
  updatedAt: string;
  _count?: {
    discoveredListings?: number;
  };
}

export interface CreateCampaignPayload {
  name: string;
  query: string;
  location?: string;
  niche?: string;
  maxResults?: number;
}

export interface RunCampaignResult {
  campaignId?: string;
  campaign?: DiscoveryCampaign;
  discoveredCount?: number;
  savedCount?: number;
  skippedCount?: number;
  message?: string;
  [key: string]: unknown;
}

export interface BatchEnrichmentResult {
  campaignId: string;
  totalListings: number;
  processed: number;
  skipped: number;
  emailsFound: number;
  phonesFound: number;
  shortlistCandidates: number;
}

export interface BatchAuditResult {
  campaignId: string;
  totalListings: number;
  audited: number;
  skipped: number;
  failed: number;
  avgPerformanceScore: number | null;
}

export interface DiscoveredListing {
  id: string;
  organizationId: string;
  campaignId: string;
  businessName: string;
  websiteUrl: string | null;
  normalizedDomain: string | null;
  sourceType: DiscoverySourceType;
  sourceName: string | null;
  directoryUrl: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  rating: number | null;
  reviewCount: number | null;
  rawPayload: ListingRawPayload | null;
  createdAt: string;
  updatedAt: string;
  campaign?: {
    id: string;
    name: string;
    query: string;
    location: string | null;
    niche: string | null;
  };
}

export interface QueryListingsParams extends PaginationQueryParams {
  campaignId?: string;
  sourceType?: DiscoverySourceType;
  shortlistedOnly?: boolean;
  search?: string;
}

export interface PaginatedListingsResponse {
  items: DiscoveredListing[];
  pagination: PaginationMeta;
}

export interface UpdateListingPayload {
  businessName?: string;
  websiteUrl?: string | null;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
}

export interface SingleEnrichmentResult {
  listing: DiscoveredListing;
  enrichment: EnrichmentSummary;
}

export interface SingleAuditResult {
  listing: DiscoveredListing;
  lighthouse: LighthouseAuditSummary;
}

export interface ListingLighthouseResponse {
  listingId: string;
  businessName: string;
  websiteUrl: string | null;
  shortlistCandidate: boolean;
  audited: boolean;
  lighthouse: LighthouseAuditSummary | null;
}

export interface CampaignLighthouseItem {
  listingId: string;
  businessName: string;
  websiteUrl: string | null;
  email: string | null;
  phone: string | null;
  shortlistCandidate: boolean;
  audited: boolean;
  lighthouse: LighthouseAuditSummary | null;
}

export interface CampaignLighthouseResponse {
  campaignId: string;
  totalListings: number;
  auditedCount: number;
  unauditedCount: number;
  failedCount: number;
  avgPerformanceScore: number | null;
  avgAccessibilityScore: number | null;
  avgBestPracticesScore: number | null;
  avgSeoScore: number | null;
  items: CampaignLighthouseItem[];
}

export interface QueryCampaignsParams extends PaginationQueryParams {}

export interface PaginatedCampaignsResponse {
  items: DiscoveryCampaign[];
  pagination: PaginationMeta;
}

export interface LighthouseAuditScores {
  performanceScore: number | null;
  seoScore: number | null;
  accessibilityScore: number | null;
  bestPracticesScore: number | null;
  auditedAt?: string | null;
  error?: string | null;
}

export interface SingleAuditResponse {
  listing: DiscoveredListing;
  lighthouse: LighthouseAuditScores;
}

export interface BatchAuditResponse {
  totalListings: number;
  audited: number;
  skipped: number;
  failed: number;
  avgPerformanceScore: number | null;
}
