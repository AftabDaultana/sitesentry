"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";

export function LandingCta() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#111111] px-6 py-12 text-center sm:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.08),transparent_60%)]"
        />
        <div className="relative z-10">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Start generating leads from technical site audits today.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-zinc-400">
            Create your organization workspace, connect your SMTP/IMAP inbox,
            and turn real audit proof into conversations.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href={isAuthenticated ? "/dashboard" : "/auth"}>
              <Button
                type="button"
                variant="gradient"
                className="w-auto px-6 py-3 text-base cursor-pointer"
              >
                {isAuthenticated ? "Go to Dashboard" : "Sign Up Now"}
              </Button>
            </Link>
            {!isAuthenticated && (
              <Link href="/auth">
                <Button
                  type="button"
                  variant="outline"
                  className="w-auto border-zinc-700 px-6 py-3 text-base cursor-pointer"
                >
                  Log In
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
