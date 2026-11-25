"use client";

import { useState, useEffect, useRef, SyntheticEvent } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { authService, getApiErrorMessage } from "@/services/auth.service";

interface ResetPasswordFormProps {
  loginRedirectTo?: string;
  onSuccess?: () => void;
}

export function ResetPasswordForm({
  loginRedirectTo = "/login",
  onSuccess,
}: ResetPasswordFormProps) {
  const router = useRouter();
  const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<{
    password?: string;
    confirmPassword?: string;
  }>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const validate = (): boolean => {
    const nextErrors: typeof errors = {};

    if (!password) {
      nextErrors.password = "New password is required.";
    } else if (password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your new password.";
    } else if (password !== confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    setSuccessMessage(null);
    if (!validate()) return;

    setIsLoading(true);
    try {
      await authService.resetPasswrod({
        password,
        confirmPassword,
      });
      setSuccessMessage(
        "Your password has been reset. All previous sessions have been signed out.",
      );
      onSuccess?.();
      redirectTimerRef.current = setTimeout(() => {
        router.push(loginRedirectTo);
        router.refresh();
      }, 1200);
    } catch (err) {
      setServerError(
        getApiErrorMessage(
          err,
          "Failed to reset password. Your reset session may have expired.",
        ),
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto rounded-2xl border border-gray-800 bg-[#111111]/90 p-5 sm:p-7 md:p-8 shadow-2xl backdrop-blur-md">
      <div className="mb-5 sm:mb-6 text-center">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          Reset Password
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm text-gray-400">
          Choose a strong new password for your account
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

      {successMessage && (
        <div
          role="status"
          className="mb-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-emerald-300"
        >
          {successMessage}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-3.5 sm:space-y-4"
      >
        <Input
          id="reset-password"
          label="New Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          autoComplete="new-password"
        />

        <Input
          id="reset-confirm-password"
          label="Confirm New Password"
          type="password"
          placeholder="••••••••"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        <div className="pt-1 sm:pt-2">
          <Button type="submit" variant="gradient" isLoading={isLoading}>
            Update Password
          </Button>
        </div>
      </form>
    </div>
  );
}
