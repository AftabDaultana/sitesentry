"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { LogoutButton } from "@/components/ui/LogoutButton";

export function LandingHeader() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#111111]/40 backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo href="/" size="lg" />

        <div className="flex items-center gap-3">
          {isLoading ? (
            <div className="flex items-center gap-2.5" aria-hidden="true">
              <div className="h-9 w-20 animate-pulse rounded-lg bg-zinc-800/80" />
              <div className="h-9 w-28 animate-pulse rounded-lg bg-zinc-800/80" />
            </div>
          ) : isAuthenticated ? (
            <>
              <Link href="/dashboard">
                <Button
                  type="button"
                  variant="gradient"
                  className="w-auto px-4 py-2 text-sm sm:text-base cursor-pointer"
                >
                  Dashboard
                </Button>
              </Link>
              <LogoutButton
                redirectTo="/"
                variant="outline"
                className="w-auto px-4 py-2 text-sm sm:text-base"
              />
            </>
          ) : (
            <>
              <Link href="/auth">
                <Button
                  type="button"
                  variant="outline"
                  className="w-auto px-4 py-2 text-sm sm:text-base border-white/15 bg-white/5 hover:bg-white/10 cursor-pointer"
                >
                  Log In
                </Button>
              </Link>
              <Link href="/auth">
                <Button
                  type="button"
                  variant="gradient"
                  className="w-auto px-4 py-2 text-sm sm:text-base cursor-pointer"
                >
                  Sign Up Now
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
