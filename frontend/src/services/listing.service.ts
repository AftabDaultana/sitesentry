import { api } from "./api";
import type {
  DiscoveredListing,
  ListingLighthouseResponse,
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
};
