import { api } from "./api";
import type {
  CreateCampaignPayload,
  BatchAuditResult,
  BatchEnrichmentResult,
  CampaignLighthouseResponse,
  DiscoveryCampaign,
  RunCampaignResult,
  PaginatedCampaignsResponse,
  QueryCampaignsParams,
} from "@/types/campaign-listing";

export const campaignService = {
  create: (payload: CreateCampaignPayload) =>
    api.post<DiscoveryCampaign>("/campaigns", payload),

  findAll: (params?: QueryCampaignsParams) =>
    api.get<PaginatedCampaignsResponse>("/campaigns", { params }),

  findOne: (id: string) => api.get<DiscoveryCampaign>(`/campaigns/${id}`),

  run: (id: string) => api.post<RunCampaignResult>(`/campaigns/${id}/run`),

  enrich: (id: string, force = false) =>
    api.post<BatchEnrichmentResult>(`/campaigns/${id}/enrich`, undefined, {
      params: force ? { force: "true" } : undefined,
    }),

  audit: (id: string, force = false) =>
    api.post<BatchAuditResult>(`/campaigns/${id}/audit`, undefined, {
      params: force ? { force: "true" } : undefined,
      // Batch Lighthouse audits run sequentially across domains and can exceed default Axios timeouts
      timeout: 0,
    }),

  getLighthouse: (id: string) =>
    api.get<CampaignLighthouseResponse>(`/campaigns/${id}/lighthouse`),
};
