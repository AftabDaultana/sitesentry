"use client";

import { useState, SyntheticEvent } from "react";
import { useRouter } from "next/navigation";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { authService, getApiErrorMessage } from "@/services/auth.service";
import { useAuth } from "@/hooks/useAuth";

type AuthMode = "login" | "register" | "forgot-password";

interface AuthFormProps {
  redirectTo?: string;
  onForgotPasswordSuccess?: (email: string) => void;
}

export function AuthForm({
  redirectTo = "/dashboard",
  onForgotPasswordSuccess,
}: AuthFormProps) {
  const router = useRouter();

  const [mode, setMode] = useState<AuthMode>("login");

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [organizationName, setOrganizationName] = useState("");

  const { refreshUser } = useAuth();

  const [errors, setErrors] = useState<{
    email?: string;
    name?: string;
    password?: string;
    organizationName?: string;
  }>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const resetFeedback = () => {
    setErrors({});
    setServerError(null);
    setStatusMessage(null);
  };

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    resetFeedback();
  };

  const validate = (): boolean => {
    const nextErrors: typeof errors = {};
    const trimmedEmail = email.trim();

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
      if (!organizationName.trim()) {
        nextErrors.organizationName = "Organization name is required";
      }
      if (!password) {
        nextErrors.password = "Password is required";
      } else if (password.length < 8) {
        nextErrors.password = "Password must be at least 8 characters";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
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
        router.push(redirectTo);
        router.refresh();
      } else if (mode === "register") {
        await authService.register({
          name: name.trim(),
          email: trimmedEmail,
          password,
          organizationName: organizationName.trim(),
        });
        await refreshUser();
        router.push(redirectTo);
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
          mode === "forgot-password"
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
      subtitle: "Get started with your organization workspace",
    },
    "forgot-password": {
      title: "Forgot your password?",
      subtitle: "Enter your email to receive a one-time verification code",
    },
  };

  return (
    <div className="w-full max-w-md mx-auto">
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

              <Input
                id="auth-organization"
                label="Organization Name"
                type="text"
                placeholder="My Company"
                value={organizationName}
                onChange={(e) => setOrganizationName(e.target.value)}
                error={errors.organizationName}
                autoComplete="organization"
              />
            </>
          )}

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

          <div className="pt-1 sm:pt-2">
            <Button type="submit" variant="gradient" isLoading={isLoading}>
              {mode === "login" && "Sign In"}
              {mode === "register" && "Create Account"}
              {mode === "forgot-password" && "Send OTP"}
            </Button>
          </div>
        </form>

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
