import { isAxiosError } from "axios";
import { api } from "./api";

export interface RegisterPayload {
  email: string;
  password: string;
  name: string;
  organizationName: string;
  avatar?: File | null;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface ForgotPasswrodPayload {
  email: string;
}

export interface VerifyOtpPayload {
  otp: string;
}

export interface VerifyEmailOtpPayload {
  otp: string;
  verifyEmailToken?: string;
}

export interface ResendEmailOtpPayload {
  email: string;
}

export interface ResetPasswordPayload {
  password: string;
  confirmPassword: string;
}

export interface AuthActionResponse {
  message?: string;
  verifyEmailToken?: string;
}

export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong, Please try again.",
): string {
  if (isAxiosError(error)) {
    const data = error.response?.data as
      | { message?: string | string[]; error?: string }
      | undefined;

    if (Array.isArray(data?.message)) {
      return data.message.join(", ");
    }

    return data?.message || data?.error || error.message || fallback;
  }

  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
}

export const authService = {
  register: (payload: RegisterPayload) => {
    const formData = new FormData();
    formData.append("name", payload.name);
    formData.append("email", payload.email);
    formData.append("password", payload.password);
    formData.append("organizationName", payload.organizationName);
    if (payload.avatar) {
      formData.append("avatar", payload.avatar);
    }

    return api.post<AuthActionResponse>("/auth/register", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  login: (payload: LoginPayload) => api.post("/auth/login", payload),
  me: () => api.get("/auth/me"),
  logout: () => api.post("/auth/logout"),
  refresh: () => api.post("/auth/refresh"),
  forgotPassword: (payload: ForgotPasswrodPayload) =>
    api.post("/auth/forgot-password", payload),
  verifyOtp: (payload: VerifyOtpPayload) =>
    api.post("/auth/verify-otp", payload),
  verifyEmailOtp: (payload: VerifyEmailOtpPayload) =>
    api.post<AuthActionResponse>("/users/verify-otp", payload),
  resendEmailOtp: (payload: ResendEmailOtpPayload) =>
    api.post<AuthActionResponse>("/users/resend-otp", payload),
  resetPasswrod: (payload: ResetPasswordPayload) =>
    api.post("/auth/reset-password", payload),
};
