import { api } from "./api";
import type { AuthUser } from "@/hooks/useAuth";
import type { PaginationMeta, PaginationQueryParams } from "@/utils/pagination";

export interface UserProfileRecord extends AuthUser {
  isEmailVerified: boolean;
  createdAt?: string;
  updatedAt?: string;
  memberships?: Array<{
    role: string;
    createdAt: string;
    organization: {
      id: string;
      name: string;
      slug: string;
      createdAt: string;
      updatedAt: string;
    };
  }>;
}

export interface UpdateProfilePayload {
  name?: string;
  avatar?: File | undefined;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

export interface UsersListResponse {
  users: UserProfileRecord[];
  pagination: PaginationMeta;
}

export interface UserActionResponse {
  message?: string;
  user?: UserProfileRecord;
  updatedUser?: UserProfileRecord;
  users?: UserProfileRecord[];
}

export const userService = {
  getProfile: () => api.get<{ user: UserProfileRecord }>("/users/profile"),

  updateProfile: (payload: UpdateProfilePayload) => {
    const formData = new FormData();
    if (payload.name !== undefined) {
      formData.append("name", payload.name);
    }
    if (payload.avatar) {
      formData.append("avatar", payload.avatar);
    }

    return api.patch<UserActionResponse>("/users/profile", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  changePassword: (payload: ChangePasswordPayload) =>
    api.patch<UserActionResponse>("/users/change-password", payload),

  getAllUsers: (params?: PaginationQueryParams) =>
    api.get<UsersListResponse>("/users/users", { params }),

  getUserById: (id: string) =>
    api.get<{ user: UserProfileRecord }>(`/users/${id}`),

  toggleUserStatus: (id: string) =>
    api.patch<UserActionResponse>(`/users/${id}/status`),
};
