"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { authService, getApiErrorMessage } from "@/services/auth.service";

interface LogoutButtonProps {
  redirectTo?: string;
  variant?: "primary" | "secondary" | "outline" | "danger" | "gradient";
  className?: string;
}

export function LogoutButton({
  redirectTo = "/login",
  variant = "outline",
  className = "",
}: LogoutButtonProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogout = async () => {
    setError(null);
    setIsLoading(true);
    try {
      await authService.logout();
      router.push(redirectTo);
      router.refresh();
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to log out."));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full sm:w-auto">
      <Button
        type="button"
        variant={variant}
        isLoading={isLoading}
        onClick={handleLogout}
        className={`w-full sm:w-auto ${className}`}
      >
        Log Out
      </Button>
      {error && (
        <p role="alert" className="mt-1 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
