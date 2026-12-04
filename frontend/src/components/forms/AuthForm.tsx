"use client";

import { useState, useEffect, ChangeEvent, SyntheticEvent } from "react";
import { useRouter } from "next/navigation";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { authService, getApiErrorMessage } from "@/services/auth.service";
import { organizationService } from "@/services/organization.service";
import type { MyMembershipResponse } from "@/types/organization";
import { useAuth } from "@/hooks/useAuth";

type AuthMode = "login" | "register" | "verify-otp" | "forgot-password";

interface AuthFormProps {
  redirectTo?: string;
  onForgotPasswordSuccess?: (email: string) => void;
}

type MembershipPayload =
  | MyMembershipResponse
  | { data?: MyMembershipResponse | null };

function unwrapMembership(
  payload: MembershipPayload | null | undefined,
): MyMembershipResponse["membership"] {
  if (!payload) return null;
  if ("membership" in payload && payload.membership !== undefined) {
    return payload.membership;
  }
  if ("data" in payload && payload.data && "membership" in payload.data) {
    return payload.data.membership ?? null;
  }
  return null;
}

const MAX_AVATAR_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function AuthForm({
  redirectTo = "/dashboard",
  onForgotPasswordSuccess,
}: AuthFormProps) {
  const router = useRouter();
  const { refreshUser } = useAuth();

  const [mode, setMode] = useState<AuthMode>("login");

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreviewUrl, setAvatarPreviewUrl] = useState<string | null>(null);

  const [otp, setOtp] = useState("");
  const [verifyEmailToken, setVerifyEmailToken] = useState<string | null>(null);

  const [errors, setErrors] = useState<{
    email?: string;
    name?: string;
    password?: string;
    avatar?: string;
    otp?: string;
  }>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isResendingOtp, setIsResendingOtp] = useState(false);

  useEffect(() => {
    return () => {
      if (avatarPreviewUrl) {
        URL.revokeObjectURL(avatarPreviewUrl);
      }
    };
  }, [avatarPreviewUrl]);

  const resetFeedback = () => {
    setErrors({});
    setServerError(null);
    setStatusMessage(null);
  };

  const clearAvatarSelection = () => {
    if (avatarPreviewUrl) {
      URL.revokeObjectURL(avatarPreviewUrl);
    }
    setAvatarFile(null);
    setAvatarPreviewUrl(null);
    setErrors((prev) => ({ ...prev, avatar: undefined }));
  };

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    resetFeedback();
  };

  const resolvePostAuthDestination = async (): Promise<string> => {
    if (redirectTo !== "/dashboard") {
      return redirectTo;
    }

    try {
      const res = await organizationService.getMyMembership();
      const membership = unwrapMembership(res.data as MembershipPayload);

      if (membership?.status === "ACCEPTED") {
        return "/dashboard/";
      }

      if (membership?.status === "PENDING") {
        return "/dashboard/my-organization";
      }

      return "/dashboard/join-or-create-organization";
    } catch {
      return redirectTo;
    }
  };

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setErrors((prev) => ({ ...prev, avatar: undefined }));
    setServerError(null);

    if (!file) {
      clearAvatarSelection();
      return;
    }

    if (!file.type.startsWith("image/")) {
      e.target.value = "";
      setErrors((prev) => ({
        ...prev,
        avatar: "Please select a valid image file (PNG, JPG, WEBP)",
      }));
      return;
    }

    if (file.size > MAX_AVATAR_SIZE_BYTES) {
      e.target.value = "";
      setErrors((prev) => ({
        ...prev,
        avatar: "Profile picture must be 5 MB or smaller",
      }));
      return;
    }

    if (avatarPreviewUrl) {
      URL.revokeObjectURL(avatarPreviewUrl);
    }

    setAvatarFile(file);
    setAvatarPreviewUrl(URL.createObjectURL(file));
  };

  const validate = (): boolean => {
    const nextErrors: typeof errors = {};
    const trimmedEmail = email.trim();

    if (mode === "verify-otp") {
      const cleanedOtp = otp.trim();
      if (!cleanedOtp) {
        nextErrors.otp = "Verification code is required";
      } else if (!/^\d{4,8}$/.test(cleanedOtp)) {
        nextErrors.otp = "Enter a valid numeric verification code";
      }
      setErrors(nextErrors);
      return Object.keys(nextErrors).length === 0;
    }

    if (!trimmedEmail) {
      nextErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address";
    }

    if (mode === "login") {
      if (!password) {
        nextErrors.password = "Password is required";
      }
    }

    if (mode === "register") {
      if (!name.trim()) {
        nextErrors.name = "Full name is required";
      }
      if (!password) {
        nextErrors.password = "Password is required";
      } else if (password.length < 8) {
        nextErrors.password = "Password must be at least 8 characters";
      }
      if (errors.avatar) {
        nextErrors.avatar = errors.avatar;
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleResendOtp = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setServerError("Missing email address to resend OTP.");
      return;
    }

    resetFeedback();
    setIsResendingOtp(true);

    try {
      const { data } = await authService.resendEmailOtp({
        email: trimmedEmail,
      });
      if (data?.verifyEmailToken) {
        setVerifyEmailToken(data.verifyEmailToken);
      }
      setStatusMessage(
        data?.message ?? "A new verification code has been sent to your email.",
      );
    } catch (err) {
      setServerError(
        getApiErrorMessage(err, "Could not resend OTP. Please try again."),
      );
    } finally {
      setIsResendingOtp(false);
    }
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    resetFeedback();
    if (!validate()) return;

    setIsLoading(true);
    const trimmedEmail = email.trim();

    try {
      if (mode === "login") {
        await authService.login({
          email: trimmedEmail,
          password,
        });
        await refreshUser();
        const destination = await resolvePostAuthDestination();
        router.push(destination);
        router.refresh();
      } else if (mode === "register") {
        const { data } = await authService.register({
          name: name.trim(),
          email: trimmedEmail,
          password,
          avatar: avatarFile,
        });

        if (data?.verifyEmailToken) {
          setVerifyEmailToken(data.verifyEmailToken);
        }

        setOtp("");
        setMode("verify-otp");
        setStatusMessage(
          data?.message ??
            `We sent a verification code to ${trimmedEmail}. Enter it below to activate your account.`,
        );
      } else if (mode === "verify-otp") {
        await authService.verifyEmailOtp({
          otp: otp.trim(),
          verifyEmailToken: verifyEmailToken ?? undefined,
        });
        await refreshUser();
        const destination = await resolvePostAuthDestination();
        router.push(destination);
        router.refresh();
      } else if (mode === "forgot-password") {
        await authService.forgotPassword({
          email: trimmedEmail,
        });
        setStatusMessage(
          "If an account exists for this email, a verification OTP has been sent.",
        );
        onForgotPasswordSuccess?.(trimmedEmail);
      }
    } catch (err) {
      setServerError(
        getApiErrorMessage(
          err,
          mode === "verify-otp"
            ? "OTP verification failed. Please check the code and try again."
            : mode === "forgot-password"
              ? "Could not process password reset request"
              : "Authentication failed. Please check your details.",
        ),
      );
    } finally {
      setIsLoading(false);
    }
  };

  const headerCopy: Record<AuthMode, { title: string; subtitle: string }> = {
    login: {
      title: "Welcome back!",
      subtitle: "Sign in to your account to continue",
    },
    register: {
      title: "Create your account!",
      subtitle: "Register your account and verify your email to get started",
    },
    "verify-otp": {
      title: "Verify your email",
      subtitle: `Enter the one-time code sent to ${email.trim() || "your email"}`,
    },
    "forgot-password": {
      title: "Forgot your password?",
      subtitle: "Enter your email to receive a one-time verification code",
    },
  };

  const showTopTabs = mode === "login" || mode === "register";

  return (
    <div className="w-full max-w-md mx-auto">
      {showTopTabs && (
        <div
          role="tablist"
          aria-label="Authentication mode"
          className="mb-4 grid grid-cols-2 gap-1.5 rounded-xl border border-gray-800 bg-[#111111]/90 p-1.5 backdrop-blur-md"
        >
          <Button
            type="button"
            role="tab"
            aria-selected={mode === "login"}
            variant={mode === "login" ? "gradient" : "secondary"}
            onClick={() => switchMode("login")}
            className={`py-2 px-3 text-xs sm:text-sm cursor-pointer ${
              mode === "login"
                ? "shadow-md shadow-purple-500/20"
                : "bg-transparent text-gray-400 hover:bg-gray-800/60 hover:text-white"
            }`}
          >
            Login
          </Button>

          <Button
            type="button"
            role="tab"
            aria-selected={mode === "register"}
            variant={mode === "register" ? "gradient" : "secondary"}
            onClick={() => switchMode("register")}
            className={`py-2 px-3 text-xs sm:text-sm cursor-pointer ${
              mode === "register"
                ? "shadow-md shadow-purple-500/20"
                : "bg-transparent text-gray-400 hover:text-white hover:bg-gray-800/60"
            }`}
          >
            Register
          </Button>
        </div>
      )}

      <div className="rounded-2xl border border-gray-800 bg-[#111111]/90 p-5 sm:p-7 md:p-8 shadow-2xl backdrop-blur-md">
        <div className="mb-5 sm:mb-6 text-center">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            {headerCopy[mode].title}
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-gray-400">
            {headerCopy[mode].subtitle}
          </p>
        </div>

        {serverError && (
          <div
            role="alert"
            className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-red-400"
          >
            {serverError}
          </div>
        )}

        {statusMessage && (
          <div
            role="status"
            className="mb-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-emerald-300"
          >
            {statusMessage}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-3.5 sm:space-y-4"
        >
          {mode === "register" && (
            <>
              <div>
                <label
                  htmlFor="auth-avatar"
                  className="mb-1.5 block text-xs sm:text-sm font-medium text-gray-200"
                >
                  Profile Picture{" "}
                  <span className="text-gray-400 font-normal">(optional)</span>
                </label>

                <div className="flex items-center gap-3.5">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-gray-700 bg-gray-900 flex items-center justify-center">
                    {avatarPreviewUrl ? (
                      <img
                        src={avatarPreviewUrl}
                        alt="Selected profile preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-medium text-gray-400">
                        Avatar
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <input
                      id="auth-avatar"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleAvatarChange}
                      className="block w-full text-xs text-gray-300 file:mr-3 file:rounded-lg file:border file:border-gray-700 file:bg-gray-800/90 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-gray-100 hover:file:bg-gray-700 cursor-pointer"
                    />
                    {avatarFile && (
                      <div className="mt-1 flex items-center justify-between gap-2 text-xs text-gray-400">
                        <span className="truncate">{avatarFile.name}</span>
                        <button
                          type="button"
                          onClick={clearAvatarSelection}
                          className="shrink-0 text-purple-400 hover:text-purple-300 underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {errors.avatar && (
                  <p role="alert" className="mt-1.5 text-xs text-red-400">
                    {errors.avatar}
                  </p>
                )}
              </div>

              <Input
                id="auth-name"
                label="Full Name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={errors.name}
                autoComplete="name"
              />
            </>
          )}

          {mode !== "verify-otp" && (
            <Input
              id="auth-email"
              label="Email Address"
              type="email"
              placeholder="example@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              autoComplete="email"
            />
          )}

          {(mode === "login" || mode === "register") && (
            <div>
              <Input
                id="auth-password"
                label="Password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
              />

              {mode === "login" && (
                <div className="mt-2 flex justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => switchMode("forgot-password")}
                    className="w-auto border-0 bg-transparent px-0 py-0 text-xs sm:text-sm font-medium text-purple-400 hover:bg-transparent hover:text-purple-300 underline-offset-4 hover:underline focus:ring-0 focus:ring-offset-0 cursor-pointer"
                  >
                    Forgot password?
                  </Button>
                </div>
              )}
            </div>
          )}

          {mode === "verify-otp" && (
            <div className="space-y-3">
              <Input
                id="auth-otp"
                label="Verification Code (OTP)"
                type="text"
                inputMode="numeric"
                placeholder="123456"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\s+/g, ""))}
                error={errors.otp}
                autoComplete="one-time-code"
              />

              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="text-gray-400">Didn&apos;t get the code?</span>
                <Button
                  type="button"
                  variant="outline"
                  isLoading={isResendingOtp}
                  onClick={handleResendOtp}
                  className="w-auto border-0 bg-transparent px-0 py-0 text-xs sm:text-sm font-medium text-purple-400 hover:bg-transparent hover:text-purple-300 underline-offset-4 hover:underline focus:ring-0 focus:ring-offset-0 cursor-pointer"
                >
                  Resend OTP
                </Button>
              </div>
            </div>
          )}

          <div className="pt-1 sm:pt-2">
            <Button type="submit" variant="gradient" isLoading={isLoading}>
              {mode === "login" && "Sign In"}
              {mode === "register" && "Create Account"}
              {mode === "verify-otp" && "Verify & Continue"}
              {mode === "forgot-password" && "Send OTP"}
            </Button>
          </div>
        </form>

        {mode === "verify-otp" && (
          <div className="mt-5 flex items-center justify-between border-t border-gray-800/80 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => switchMode("register")}
              className="w-auto border-0 bg-transparent px-0 py-0 text-xs sm:text-sm font-medium text-gray-400 hover:bg-transparent hover:text-white focus:ring-0 focus:ring-offset-0 cursor-pointer"
            >
              ← Edit Registration Details
            </Button>
          </div>
        )}

        {mode === "forgot-password" && (
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-gray-800/80 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => switchMode("login")}
              className="w-auto border-0 bg-transparent px-0 py-0 text-xs sm:text-sm font-medium text-gray-400 hover:bg-transparent hover:text-white focus:ring-0 focus:ring-offset-0 cursor-pointer"
            >
              ← Back to Login
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
