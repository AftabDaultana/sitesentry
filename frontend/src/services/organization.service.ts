import { api } from "./api";
import { PaginationQueryParams } from "@/utils/pagination";
import type {
  CreateOrganizationPayload,
  JoinRequestsQuery,
  MyMembershipResponse,
  OrganizationActionResponse,
  OrganizationDetail,
  OrganizationMemberItem,
  PaginatedJoinRequestsResponse,
  PaginatedOrganizationsResponse,
  ReviewJoinRequestPayload,
  TransferOwnershipPayload,
  UpdateOrganizationPayload,
} from "@/types/organization";

export interface OrganizationStats {
  organizationId: string;
  totalCampaigns: number;
  activeCampaigns: number;
  discoveredLeads: number;
  completedAudits: number;
}

export const organizationService = {
  create: (payload: CreateOrganizationPayload) => {
    return api.post<OrganizationDetail>("/organizations", payload);
  },

  findAll: (params?: PaginationQueryParams) =>
    api.get<PaginatedOrganizationsResponse>("/organizations", { params }),

  getMyMembership: () => api.get<MyMembershipResponse>("/organizations/me"),

  findAllForAdmin: (params?: PaginationQueryParams) =>
    api.get<PaginatedOrganizationsResponse>("/organizations/admin/all", {
      params,
    }),

  getAdminOrganizationById(id: string) {
    return api.get<OrganizationDetail>(`/organizations/${id}/admin`);
  },

  findOne: (id: string) => api.get<OrganizationDetail>(`/organizations/${id}`),

  getStats: (id: string) =>
    api.get<OrganizationStats>(`/organizations/${id}/stats`),

  getJoinRequests: (id: string, params?: JoinRequestsQuery) =>
    api.get<PaginatedJoinRequestsResponse>(
      `/organizations/${id}/join-requests`,
      { params },
    ),

  update: (id: string, payload: UpdateOrganizationPayload) =>
    api.patch<OrganizationDetail>(`/organizations/${id}`, payload),

  toggleStatus: (id: string) =>
    api.patch<OrganizationActionResponse>(`/organizations/${id}/status`),

  requestToJoin: (id: string) =>
    api.post<OrganizationMemberItem>(`/organizations/${id}/join`),

  leaveOrganization: (id: string) =>
    api.post<OrganizationActionResponse>(`/organizations/${id}/leave`),

  reviewJoinRequest: (
    id: string,
    memberId: string,
    payload: ReviewJoinRequestPayload,
  ) =>
    api.patch<OrganizationMemberItem>(
      `/organizations/${id}/members/${memberId}/review`,
      payload,
    ),

  toggleMemberRole: (id: string, memberId: string) =>
    api.patch<OrganizationMemberItem>(
      `/organizations/${id}/members/${memberId}/role`,
    ),

  removeMember: (id: string, memberId: string) =>
    api.delete<OrganizationActionResponse>(
      `/organizations/${id}/members/${memberId}`,
    ),

  transferOwnership: (id: string, payload: TransferOwnershipPayload) =>
    api.post<OrganizationActionResponse>(
      `/organizations/${id}/transfer-ownership`,
      payload,
    ),
};
