"use client";

import { useState, SyntheticEvent } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { authService, getApiErrorMessage } from "@/services/auth.service";

interface VerifyOTPFormProps {
  email?: string;
  onSuccess?: () => void;
  onBack?: () => void;
}

export function VerifyOTPForm({
  email,
  onSuccess,
  onBack,
}: VerifyOTPFormProps) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(undefined);
    setServerError(null);

    const trimmedOtp = otp.trim();
    if (!trimmedOtp) {
      setError("Please enter the OTP sent to your email.");
      return;
    }
    if (!/^\d{4,8}$/.test(trimmedOtp)) {
      setError("Please enter a valid numeric OTP.");
      return;
    }

    setIsLoading(true);
    try {
      await authService.verifyOtp({ otp: trimmedOtp });
      onSuccess?.();
    } catch (err) {
      setServerError(getApiErrorMessage(err, "Invalid or expired OTP."));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto rounded-2xl border border-gray-800 bg-[#111111]/90 p-5 sm:p-7 md:p-8 shadow-2xl backdrop-blur-md">
      <div className="mb-5 sm:mb-6 text-center">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          Verify OTP
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm text-gray-400">
          {email
            ? `Enter the verification code sent to ${email}`
            : "Enter the verification code sent to your email address"}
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

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          id="verify-otp"
          label="One-Time Password (OTP)"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="123456"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\s+/g, ""))}
          error={error}
          className="tracking-[0.25em] text-center font-semibold text-base sm:text-lg"
        />

        <div className="pt-1 sm:pt-2">
          <Button type="submit" variant="gradient" isLoading={isLoading}>
            Verify OTP
          </Button>
        </div>
      </form>

      {onBack && (
        <div className="mt-5 border-t border-gray-800/80 pt-4 text-center sm:text-left">
          <Button
            type="button"
            variant="outline"
            onClick={onBack}
            className="w-auto border-0 bg-transparent px-0 py-0 text-xs sm:text-sm font-medium text-gray-400 hover:bg-transparent hover:text-white focus:ring-0 focus:ring-offset-0 cursor-pointer"
          >
            ← Change email / Resend OTP
          </Button>
        </div>
      )}
    </div>
  );
}
