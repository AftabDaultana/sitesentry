import { api } from "./api";
import type {
  BatchAuditResponse,
  CreateListingPayload,
  DiscoveredListing,
  ListingLighthouseResponse,
  ListingPlaywrightSnapshotResponse,
  ManualPsiAuditPayload,
  ManualPsiAuditResponse,
  PaginatedListingsResponse,
  QueryListingsParams,
  SingleAuditResult,
  SingleEnrichmentResult,
  UpdateListingPayload,
} from "@/types/campaign-listing";

export const listingService = {
  findAll: (params?: QueryListingsParams) =>
    api.get<PaginatedListingsResponse>("/listings", {
      params: params
        ? {
            ...params,
            ...(params.shortlistedOnly !== undefined
              ? { shortlistedOnly: String(params.shortlistedOnly) }
              : {}),
          }
        : undefined,
    }),

  findOne: (id: string) => api.get<DiscoveredListing>(`/listings/${id}`),

  create: (payload: CreateListingPayload) =>
    api.post<DiscoveredListing>("/listings", payload),

  update: (id: string, payload: UpdateListingPayload) =>
    api.patch<DiscoveredListing>(`/listings/${id}`, payload),

  enrich: (id: string) =>
    api.post<SingleEnrichmentResult>(`/listings/${id}/enrich`),

  audit: (id: string) =>
    api.post<SingleAuditResult>(`/listings/${id}/audit`, undefined, {
      timeout: 0,
    }),

  getLighthouse: (id: string) =>
    api.get<ListingLighthouseResponse>(`/listings/${id}/lighthouse`),

  auditPlaywright: (id: string) =>
    api.post<DiscoveredListing>(`/listings/${id}/playwright-audit`, undefined, {
      timeout: 0,
    }),

  getPlaywrightSnapshot: (id: string) =>
    api.get<ListingPlaywrightSnapshotResponse>(
      `/listings/${id}/playwright-snapshot`,
    ),
  getAuditDetails: (id: string) =>
    api.get<Record<string, unknown>>(`/listings/${id}/audit`),
  getPlaywrightScreenshotBlob: (id: string, viewport: "desktop" | "mobile") =>
    api.get<Blob>(
      `/listings/${id}/playwright-snapshot/screenshot/${viewport}`,
      {
        responseType: "blob",
      },
    ),
  async runBatchLighthouse(listingIds: string[]): Promise<BatchAuditResponse> {
    const response = await api.post<BatchAuditResponse>(
      "/listings/batch/lighthouse",
      { listingIds: listingIds.slice(0, 15) },
    );
    return response.data;
  },

  async runBatchPlaywright(listingIds: string[]): Promise<BatchAuditResponse> {
    const response = await api.post<BatchAuditResponse>(
      "/listings/batch/playwright",
      { listingIds: listingIds.slice(0, 15) },
    );
    return response.data;
  },

  injectManualPsi: (id: string, payload: ManualPsiAuditPayload) =>
    api.patch<ManualPsiAuditResponse>(`/listings/${id}/manual-psi`, payload),
};
