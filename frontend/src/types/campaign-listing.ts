import type { PaginationMeta, PaginationQueryParams } from "@/utils/pagination";

export type DiscoverySourceType =
  | "SEARCH_ENGINE"
  | "BUSINESS_DIRECTORY"
  | "MANUAL";

export type CampaignStatus = "DRAFT" | "RUNNING" | "COMPLETED" | "FAILED";

export type ShortlistCategory =
  | "seo"
  | "performance"
  | "accessibility"
  | "best_practices";

export interface CreateListingPayload {
  campaignId: string;
  businessName: string;
  websiteUrl?: string;
  email?: string;
  phone?: string;
  address?: string;
}

export interface ListingShortlistSummary {
  isShortlisted: boolean;
  categories: ShortlistCategory[];
  thresholds?: {
    seo?: number;
    performance?: number;
    accessibility?: number;
    bestPractices?: number;
  };
  evaluatedAt?: string;
}

export interface EnrichmentSummary {
  email: string | null;
  phone: string | null;
  pageTitle: string | null;
  hasHttps: boolean;
  hasViewport: boolean;
  hasMetaDescription: boolean;
  hasForm: boolean;
  checkedContactPage: boolean;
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

export interface SnapshotScreenshotRef {
  viewport: "desktop" | "mobile";
  bucket: string;
  objectKey: string;
  contentType: "image/png";
  sizeBytes: number;
  capturedAt: string;
}

export interface PlaywrightSnapshotSummary {
  url: string;
  finalUrl: string;
  statusCode: number | null;
  title?: string | null;
  metaDescription?: string | null;
  h1?: string[];
  headings?: Array<{ level: string; text: string }>;
  ctaLinks?: Array<{ text: string; href: string }>;
  contactSignals?: {
    hasMailto: boolean;
    hasTel: boolean;
    hasContactOrBookingPath: boolean;
    formCount: number;
    hasBookingOrQuoteKeyword: boolean;
  };
  mediaAndLayout?: {
    totalImages: number;
    brokenImageCount: number;
    brokenImageSrcs: string[];
    desktopHorizontalOverflowPx: number;
    mobileHorizontalOverflowPx: number;
  };
  runtimeIssues?: {
    consoleErrors: string[];
    pageErrors: string[];
    failedRequests: Array<{
      url: string;
      status: number;
      resourceType: string;
    }>;
  };
  screenshots?: {
    desktop?: SnapshotScreenshotRef;
    mobile?: SnapshotScreenshotRef;
  };
  textExcerpt?: string;
  error?: string;
  auditedAt: string;
  durationMs: number;
}

export interface ListingRawPayload {
  enrichment?: EnrichmentSummary;
  shortlist?: ListingShortlistSummary;
  lighthouse?: LighthouseAuditSummary;
  playwrightSnapshot?: PlaywrightSnapshotSummary;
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
}

export interface BatchAuditResult {
  campaignId: string;
  totalListings: number;
  audited: number;
  skipped: number;
  failed: number;
  shortlisted: number;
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
  shortlist?: ListingShortlistSummary | null;
}

export interface ListingLighthouseResponse {
  listingId: string;
  businessName: string;
  websiteUrl: string | null;
  isShortlisted: boolean;
  shortlist: ListingShortlistSummary | null;
  audited: boolean;
  lighthouse: LighthouseAuditSummary | null;
}

export interface CampaignLighthouseItem {
  listingId: string;
  businessName: string;
  websiteUrl: string | null;
  email: string | null;
  phone: string | null;
  isShortlisted: boolean;
  shortlist: ListingShortlistSummary | null;
  audited: boolean;
  lighthouse: LighthouseAuditSummary | null;
}

export interface CampaignLighthouseResponse {
  campaignId: string;
  totalListings: number;
  auditedCount: number;
  unauditedCount: number;
  failedCount: number;
  shortlistedCount?: number;
  avgPerformanceScore: number | null;
  avgAccessibilityScore: number | null;
  avgBestPracticesScore: number | null;
  avgSeoScore: number | null;
  items: CampaignLighthouseItem[];
}

export interface ListingPlaywrightSnapshotResponse {
  listingId: string;
  businessName: string;
  websiteUrl: string | null;
  isShortlisted: boolean;
  shortlist: ListingShortlistSummary | null;
  playwrightSnapshot: PlaywrightSnapshotSummary | null;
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
  shortlist?: ListingShortlistSummary | null;
}

export interface BatchAuditResponse {
  totalListings: number;
  audited: number;
  skipped: number;
  failed: number;
  shortlisted: number;
  avgPerformanceScore: number | null;
}

export interface BatchAuditItemResult {
  listingId: string;
  businessName: string;
  status: "completed" | "skipped" | "failed";
  reason?: string;
}

export interface BatchAuditResponse {
  totalRequested: number;
  eligibleCount: number;
  completedCount: number;
  skippedCount: number;
  failedCount: number;
  results: BatchAuditItemResult[];
}

export function getListingShortlist(
  listing: Pick<DiscoveredListing, "rawPayload"> | null | undefined,
): ListingShortlistSummary | null {
  const shortlist = listing?.rawPayload?.shortlist;
  if (!shortlist || typeof shortlist !== "object") {
    return null;
  }
  return shortlist;
}

export function isListingShortlisted(
  listing: Pick<DiscoveredListing, "rawPayload"> | null | undefined,
): boolean {
  return getListingShortlist(listing)?.isShortlisted === true;
}

export function canRunPlaywrightSnapshot(
  listing: Pick<DiscoveredListing, "websiteUrl"> | null | undefined,
): boolean {
  return Boolean(listing?.websiteUrl?.trim());
}

export interface ManualPsiAuditPayload {
  performanceScore: number;
  seoScore: number;
  accessibilityScore: number;
  bestPracticesScore: number;
  notes?: string;
}

export interface ManualPsiAuditResponse {
  listing: DiscoveredListing;
  lighthouse: {
    performanceScore: number | null;
    seoScore: number | null;
    accessibilityScore: number | null;
    bestPracticesScore: number | null;
    error?: string | null;
    source?: "MANUAL_PSI";
  };
}
