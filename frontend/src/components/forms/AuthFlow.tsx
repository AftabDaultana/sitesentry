"use client";

import { useState } from "react";
import { AuthForm } from "./AuthForm";
import { VerifyOTPForm } from "./VerifyOtpForm";
import { ResetPasswordForm } from "./ResetPasswordForm";
import { Button } from "@/components/ui/Button";

type FlowStep = "auth" | "verify-otp" | "reset-password";

interface AuthFlowProps {
  redirectTo?: string;
  loginRedirectTo?: string;
}

export function AuthFlow({
  redirectTo = "/dashboard",
  loginRedirectTo = "/login",
}: AuthFlowProps) {
  const [step, setStep] = useState<FlowStep>("auth");
  const [resetEmail, setResetEmail] = useState<string>("");

  const handleForgotPasswordSuccess = (email: string) => {
    setResetEmail(email);
    setStep("verify-otp");
  };

  const handleOtpVerified = () => {
    setStep("reset-password");
  };

  const handleResetComplete = () => {
    setResetEmail("");
    setStep("auth");
  };

  const handleStartOver = () => {
    setResetEmail("");
    setStep("auth");
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {step !== "auth" && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gray-800 bg-[#111111]/80 px-3.5 py-2.5 text-xs sm:text-sm text-gray-300 backdrop-blur-md">
          <div className="min-w-0">
            <span className="font-medium text-purple-400">
              {step === "verify-otp"
                ? "Step 2 of 3: Verify OTP"
                : "Step 3 of 3: New Password"}
            </span>
            {resetEmail && step === "verify-otp" && (
              <p className="truncate text-xs text-gray-400">{resetEmail}</p>
            )}
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={handleStartOver}
            className="w-auto border-0 bg-transparent px-0 py-0 text-xs font-medium text-gray-400 hover:bg-transparent hover:text-white focus:ring-0 focus:ring-offset-0 cursor-pointer"
          >
            Start over
          </Button>
        </div>
      )}

      {step === "auth" && (
        <AuthForm
          redirectTo={redirectTo}
          onForgotPasswordSuccess={handleForgotPasswordSuccess}
        />
      )}

      {step === "verify-otp" && (
        <VerifyOTPForm onSuccess={handleOtpVerified} onBack={handleStartOver} />
      )}

      {step === "reset-password" && (
        <ResetPasswordForm
          loginRedirectTo={loginRedirectTo}
          onSuccess={handleResetComplete}
        />
      )}
    </div>
  );
}
