"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";

interface LogoutButtonProps {
  redirectTo?: string;
  variant?: "primary" | "secondary" | "outline" | "danger" | "gradient";
  className?: string;
}

export function LogoutButton({
  redirectTo = "/",
  variant = "outline",
  className = "",
}: LogoutButtonProps) {
  const router = useRouter();
  const { logout } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await logout();
      router.push(redirectTo);
      router.refresh();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      type="button"
      variant={variant}
      isLoading={isLoading}
      onClick={handleLogout}
      className={`w-full sm:w-auto cursor-pointer ${className}`}
    >
      Log Out
    </Button>
  );
}
