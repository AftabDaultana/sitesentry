import { isAxiosError } from "axios";
import { api } from "./api";

export interface RegisterPayload {
  eamil: string;
  password: string;
  name: string;
  organizationName: string;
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

export interface ResetPasswordPayload {
  password: string;
  confirmPassword: string;
}

export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong, Please try again.",
): string {
  if (isAxiosError(error)) {
    const data = error.response?.data as
      | { message: string; error: string }
      | undefined;
    return data?.message || data?.error || error.message || fallback;
  }

  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
}

export const authService = {
  register: (payload: RegisterPayload) => api.post("/auth/register", payload),
  login: (payload: LoginPayload) => api.post("/auth/login", payload),
  me: () => api.get("/auth/me"),
  logout: () => api.post("/auth/logout"),
  refresh: () => api.post("/auth/refresh"),
  forgotPassword: (payload: ForgotPasswrodPayload) =>
    api.post("/auth/forgot-password", payload),
  verifyOtp: (payload: VerifyOtpPayload) =>
    api.post("/auth/verify-otp", payload),
  resetPasswrod: (payload: ResetPasswordPayload) =>
    api.post("/auth/reset-password", payload),
};
