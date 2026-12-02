import type { PaginationMeta, PaginationQueryParams } from "@/utils/pagination";

export type OrganizationStatus = "ACTIVE" | "INACTIVE";
export type OrganizationRole = "OWNER" | "MEMBER";
export type MembershipStatus = "PENDING" | "ACCEPTED" | "REJECTED";

export interface CurrentUserMembership {
  id: string;
  role: OrganizationRole;
  status: MembershipStatus;
}

export interface OrganizationSummary {
  id: string;
  name: string;
  slug: string;
  status: OrganizationStatus;
  createdAt: string;
  updatedAt?: string;
  memberCount: number;
  currentUserMembership?: CurrentUserMembership | null;
}

export interface OrganizationMemberUser {
  id: string;
  name?: string | null;
  email: string;
  avatarUrl?: string | null;
}

export interface OrganizationMemberItem {
  id: string;
  userId: string;
  role: OrganizationRole;
  status: MembershipStatus;
  createdAt: string;
  user: OrganizationMemberUser;
}

export interface OrganizationDetail extends OrganizationSummary {
  members?: OrganizationMemberItem[];
}

export interface MyMembershipResponse {
  membership: {
    id: string;
    role: OrganizationRole;
    status: MembershipStatus;
    organization: {
      id: string;
      name: string;
      slug: string;
      status: OrganizationStatus;
    };
  } | null;
}

export interface PaginatedOrganizationsResponse {
  organizations: OrganizationSummary[];
  pagination: PaginationMeta;
}

export interface PaginatedJoinRequestsResponse {
  requests: OrganizationMemberItem[];
  pagination: PaginationMeta;
}

export interface JoinRequestsQuery extends PaginationQueryParams {
  status?: MembershipStatus;
}

export interface CreateOrganizationPayload {
  name: string;
  slug?: string;
}

export interface UpdateOrganizationPayload {
  name?: string;
  slug?: string;
}

export interface ReviewJoinRequestPayload {
  status: Extract<MembershipStatus, "ACCEPTED" | "REJECTED">;
}

export interface TransferOwnershipPayload {
  targetMemberId: string;
}

export interface OrganizationActionResponse {
  message?: string;
  organization?: OrganizationDetail;
  organizations?: OrganizationSummary[];
  membership?: OrganizationMemberItem;
  newOwnerMembership?: OrganizationMemberItem;
  previousOwnerMembership?: OrganizationMemberItem;
}
